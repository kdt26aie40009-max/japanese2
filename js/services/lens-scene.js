// One shot, same-origin assets only. Never pass camera data as a URL.
const root = new URL('../../vendor/lens/',self.location).href;
const local = self.fetch.bind(self);
self.fetch = resource=>{
  const url = new URL(resource.url || resource,self.location).href;
  if (!url.startsWith(root)) throw Error('Local assets only');
  return local(url.replace('/scene/onnx/','/scene/'));
};
self.onmessage = async ({data})=>{
  try {
    const {env,RawImage,pipeline} = await import('../../vendor/lens/transformers.min.js');
    env.allowRemoteModels=false;
    env.useBrowserCache=false;
    env.localModelPath=root;
    env.backends.onnx.wasm.wasmPaths=root;
    env.backends.onnx.wasm.numThreads=1;
    const classify=await pipeline('image-classification','scene',{local_files_only:true});
    const input=new RawImage(data.data,data.width,data.height,4);
    const [first,second]=await classify(input,{topk:2});
    postMessage(first.score>=.32 && first.score-second.score>=.13?first.label.split(',')[0]:'');
  } catch { postMessage(null); }
};
