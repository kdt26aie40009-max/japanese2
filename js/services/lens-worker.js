// Optional model. Only an explicit install command may contact the model host.
const revision = '9c374f0b7aca709787cea97b047bfbbd1559d177';
const repo = 'Xenova/m2m100_418M';
const assets = new URL('../../vendor/lens/',self.location);
const storeName = 'jd-lens:'+assets.href+revision;
const hashes = {
  'config.json':'1dbdf77ddc7809acd4c54ccf0eab46f840b40174afb1b6f6de8787244e832938',
  'tokenizer_config.json':'bacfd4b9da25a61e01f17abe660465f616c9a1a3f5e23ab9ad3326c3788f2d9f',
  'tokenizer.json':'03d9e111731c2d71f39a2c2a88499743e4c251385d07f0384b4349a23ba54363',
  'generation_config.json':'722210dd0bee7bef4e8e7f9a8574d8c56a2dfff723d73f390ce67892740b9009',
  'onnx/encoder_model_quantized.onnx':'13a94e354a9140764eb81102d77d3ec6952d796e6f113c651eeb3c3443da0386',
  'onnx/decoder_model_merged_quantized.onnx':'007654bcabb6cea6fd3bde34ce933137b431330b3755781145d7b6906270b45a'
};
const path = file=>new URL(repo+'/'+file,assets).href;
const network = self.fetch.bind(self);
let translator;
async function install(cache) {
  for (const asset of ['transformers.min.js','ort-wasm-simd.wasm']) {
    const response=await network(assets.href+asset);
    if (!response.ok) throw Error('runtime');
    await response.arrayBuffer();
  }
  let count = 0;
  for (const [file,expected] of Object.entries(hashes)) {
    postMessage({progress:++count+' / 6'});
    if (await cache.match(path(file))) continue;
    const response = await network('https://huggingface.co/'+repo+'/resolve/'+revision+'/'+file,
      {credentials:'omit',referrerPolicy:'no-referrer',cache:'no-store'});
    if (!response.ok) throw Error('download');
    const bytes = await response.arrayBuffer();
    const digest = new Uint8Array(await crypto.subtle.digest('SHA-256',bytes));
    if (Array.from(digest,b=>b.toString(16).padStart(2,'0')).join('')!==expected) throw Error('file');
    await cache.put(path(file),new Response(bytes,{headers:{'Content-Length':String(bytes.byteLength)}}));
  }
}
async function load(cache) {
  self.fetch = async resource=>{
    const url = new URL(resource.url || resource,self.location);
    if (url.href===assets.href+'ort-wasm-simd.wasm') return network(url);
    return await cache.match(url) || new Response('',{status:404});
  };
  const {env,pipeline} = await import('../../vendor/lens/transformers.min.js');
  env.allowRemoteModels = false;
  env.useBrowserCache = false;
  env.localModelPath = assets.href;
  env.backends.onnx.wasm.wasmPaths = assets.href;
  env.backends.onnx.wasm.numThreads = 1;
  return pipeline('translation',repo,{quantized:true,local_files_only:true});
}
self.onmessage = async ({data})=>{
  try {
    if (data.action==='delete') {
      await caches.delete(storeName);
      postMessage({state:'empty'});
      return;
    }
    if (data.action==='status' && !await caches.has(storeName)) return postMessage({state:'empty'});
    const cache = await caches.open(storeName);
    if (data.action==='install') await install(cache);
    if (data.action==='translate') {
      const languages=['ja','en','zh','ko','vi','ne','id','my'];
      const from=data.from || 'ja';
      if (!languages.includes(from) || !languages.includes(data.lang) || from===data.lang) throw Error('pair');
      translator ||= load(cache);
      const engine = await translator;
      const result = [];
      for (const part of data.text.match(/[^。！？!?\n]*[。！？!?\n]+|[^。！？!?\n]+$/gu) || []) {
        if (!part.trim()) continue;
        let source=from, value=part.trim();
        const pivot=source!=='en' && data.lang!=='en' && [source,data.lang].some(l=>l==='my'||l==='ne');
        const route=pivot?['en',data.lang]:[data.lang];
        for (const target of route) {
          const [line] = await engine(value,{src_lang:source,tgt_lang:target,num_beams:1,
            no_repeat_ngram_size:3,max_new_tokens:Math.min(512,Math.max(64,part.length*5))});
          value=line.translation_text?.trim();
          if (!value || /(.{4,})\1{3}/u.test(value)) throw Error('unreliable');
          source=target;
        }
        result.push(value+(part.endsWith('\n')?'\n':' '));
      }
      return postMessage({value:result.join('').trim()});
    }
    const keys = new Set((await cache.keys()).map(req=>req.url));
    const ready = Object.keys(hashes).every(f=>keys.has(path(f)));
    postMessage({state:ready?'ready':keys.size?'partial':'empty'});
  } catch {
    postMessage({error:true});
  }
};
