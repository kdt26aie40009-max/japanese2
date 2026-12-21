/**
 * 教材データの索引。レベル → ステージ → 問題 を一列に並べ、ID で引けるようにする。
 * 起動時にデータの書き間違いもチェックする（コンソールに警告）。
 */
(function () {
  'use strict';

  const CHOICE_TYPES = ['choice', 'fill', 'reply', 'picture'];

  // 00939c8 の無記名教材専用。行内の順序は凍結した旧番号。現教材から再生成しない。
  const legacy = {
    'L1-s1-p': 'q56z9k.1i460yq crfk22.171ufmq k8thcf.1nnxnyv',
    'L1-s1-t': 'mtd20w.2nc12y 1cdq25q.1y0z2xy 1pxa02c.h7zfmq 1ofgot.1fcdxh9 15embpd.xcfqb3',
    'L1-s4-p': '15czpmn.85255l 1reop2y.1ytafo6 phk9uy.2ej2ze omxwdl.11aws4n',
    'L1-s4-t': '1o6x3qy.1gnsxs k5cd2a.1jppaco 1h67xwv.1890pdx 1rd8b2.1e12dhi 1t0ge9s.6ska5u 1j66l0v.lhi60z 9dwh5t.1doulkf',
    'L1-s5-p': '1xta86.1301gxw sr4gsp.wtwgl1 aqxzm3.1r081b9',
    'L1-s5-t': '1lcx7xy.ofbgp8 m3es11.1x95n0d ssvof6.2jyeju 3isicc.112k2qe wsn8gi.13fb51y 1j51ha2.giho3e u5li1l.uk1lv3',
    'L1-s6-p': 'yj5b19.1d3y9kv 1esbk9h.f32lvb 1mhwhn3.19zcknv',
    'L1-s6-t': '1v1x7cr.xvgbq9 1sjvz07.rbruht 1kedqvt.1migpb5 8wx9er.gfxp5x zptg1i.1veoemm vfy1fz.z3p3lf 17slpt1.akz1yn',
    'L1-s7-p': '1dq4wb6.1r2lzy8 1dqqv0l.1jo2n5 16i4wfo.9o3ci',
    'L1-s7-t': '14mw5vu.rabvus jx59yj.10mebv1 pwgr50.gsdbhs pp2ddk.1xahobe 57wrjd.py9gpr 1id3qa1.cu5xu9 90r5iq.50jzmy 1lwz0fh.1onstwv',
    'L1-s3-p': 'ocmqks.x1oxvo j1xwd9.sjgh8x 1b5jbqc.2bnea4',
    'L1-s3-t': '1h5sy6g.pc8k2s afmev1.hv3w0p uyqoja.2i31rq 1i2jlec.4brr8i 1cbuts8.tflpss',
    'L1-s8-p': 'y5xn7c.s6afvm 1z010mo.18cy8w celqiq.17fak3o awnsbd.67htij',
    'L1-s8-t': '1m7fynl.108c4s1 1sj5e9r.6pnpt1 g87t9i.tqykwo 1x9lg3j.1jynjjn 6bwssk.1np05ss 1tnp9o5.1j4f5zd 1fuovxv.emy497 1l8grw6.k8dd58',
    'L1-s2-p': 's3q950.1e3c6q6 4re9gv.1hp3t4h 1acuhyq.hpzdz0',
    'L1-s2-t': '7aqrgn.y9xfwx 1jy200y.1s0cnu2 gztn2d.106yxzv d97qer.26v5wx 1j4xy38.1k7t2zu',
    'L1-s9-p': '8bvpwb.13rmcup 1xenjp0.iswply 17rysrw.1xmmzqi ge1yfd.epwu0x',
    'L1-s9-t': 'v03z7p.tn7i7r jjthe6.1p5z6t4 174ff63.1xj1po9 a4q2uf.qoh88x 4eqlyc.1i39mfo 4oenxp.3po5t3 1jqhqf7.2cftqn',
    'L1-s10-p': '9sve40.1do2ubg 187pwfn.182marx 1nats6n.98210l mnjkjt.kb8uo9',
    'L1-s10-t': 'vjfs3j.podgq7 a7bsqn.tclwf3 17hedfy.sp0sr4 1qvgvl.1uo1qr 1ljv1hf.18btuod 50hj6z.1ey35r uwu3xa.974r6 1h5hlgz.50m6k5',
    'L2-s1-p': '1rnndzj.1ah37ov 6ntq5v.mpxoz5 ge7ans.prshdm',
    'L2-s1-t': '1ptyf54.114gz3e unosop.1se5i0z bqiye8.txge20 1y5yjww.6rfgs2 1d7jvni.e1wkbk',
    'L2-s3-p': '1gf41wi.fitpwe 16triq6.bm60zw 16igdnm.7uep8g',
    'L2-s3-t': '19xpdup.1ok4h4f 11dkt1r.1gtwzfh xa4z3n.1z0f5c9 hxeu1p.1q8jaon 480w8s.14ez09s',
    'L2-s4-p': 'jehs4x.1chkznh ff2yxo.17myxnw m6dth7.h1lfyh',
    'L2-s4-t': '1u3bxgj.np56c5 g36nf.hcash9 1daivek.1yo7u02 1t9varb.dxwvnd jbg9e.4uh97w uvzwk0.ah0xue ztenm9.1egiv8n',
    'L2-s5-p': 'we059j.2iosx ml7ea5.qesbfp 1watzqy.1tlddbo b18514.qfmtzi',
    'L2-s5-t': '15mb2pq.13h6tj2 xh2l4d.2o65jh z78zec.1xilvec fq8jrx.c56sc5 1gta3fv.83aox1 1okb224.1mxqozs sk3xpo.5f8q1o q5zezx.kybkqr',
    'L2-s2-p': '3bv9qs.1pu0rz2 fbq27e.xuduo0 1e3w0qn.ue7hi9',
    'L2-s2-t': 'hlfb6s.rklvgu y8pobc.19t3z04 1ghdiks.1oz5vru 1qwfdoz.fjs98j 1008rf2.zgox94',
    'L2-s6-p': '36md60.2j6yj4 1jlkxon.v9x2s5 v5gxih.1j4bxi7 wpemb1.1y2kty9',
    'L2-s6-t': '1argj1c.1dsdqtw 1e5u56x.1melxgx l66m61.a8pxxj 15obnqh.vvzgcz 14ndmrn.18pp1cn m6pjp1.g203d7 6uy8cf.1mixqdb qvd2a6.14iw340',
    'L2-s7-p': '1b6cazj.1ybr0w5 bnczy4.1v82k02 1ewb7u3.f8gavt',
    'L2-s7-t': '1kn41v0.2mq50g 150b2pt.11dba09 32j070.1s70tt0 1ypjr5f.tki61n 9rlssz.wkinwv 10i46si.1d8ba70 1f3qs1t.18nqmmn',
    'L2-s8-p': '15hrk7r.bd8v3r stha7c.rk07hc prad15.12b046b',
    'L2-s8-t': 'i2enpl.hbq2r9 1nm9fzm.j4pu7o h872pf.iwqud3 10yinfx.1nsncfz f4lt1v.7o9zlj 1yzkgsh.awj07x 4rooc.g304t2 1ysx299.1psbpp7',
    'L2-s9-p': '9ut9hu.1tj3ba2 zqgm3n.13o9jc1 95t5v3.1dgahxj',
    'L2-s9-t': 'w2xjdb.1to4eon 1i8op7h.16g27t 1u9r49b.180fidj 6mcm74.1kssxoe tnjxro.obav6m heaj3b.1b9wyct r5nzmw.lf384u',
    'L3-s1-p': 'tmmlhz.sgpm4r 108mltu.114d8do 1og0349.18eoz29',
    'L3-s1-t': '1hxln2r.13ig6z 1ueos25.98gmvb aagf55.sstxb5 g25qvo.2777c2 k7meq6.1g9dmr2',
    'L3-s3-p': 'hyzrbf.zx87rv 859pp4.1thulg2 1xqfatw.1rs36ti 195vuz1.wvdr13',
    'L3-s3-t': '15tio4u.155is5c 2ysqln.1hh2usb fdbedn.5zrrl7 1cvlnf8.l0ctco 1vfc2bt.qd0hf5 zb606a.2m4svu',
    'L3-s2-p': '4goxas.y48vp0 eu25ul.aq8ql5 168hw36.771mne',
    'L3-s2-t': 's79ps1.k0h8cf 19sw2i9.1tp2jxv q7h8iz.1w2f493 7l2tg1.17ew6l1 13d8ytb.1qm0ig7',
    'L3-s4-p': 'vce9ci.14xgmf0 1cxw2li.m94ov2 1t4owyo.4q4qum',
    'L3-s4-t': '1m38ujq.6vtgd2 19w3gm1.4ea9p1 1vkelv6.5izueu 124v1zp.11ua2ax jyzv5w.x9h4zi 173pby1.e4d69',
    'L3-s5-p': '12xdoep.1k8zx57 1ts43j5.op9ivx bfgfhl.1ye2wq7',
    'L3-s5-t': 'w6iaro.vd08sg jg10xx.11djgxf 1p0dhqr.1bjhn1b 1bc0t5a.50eyzk 66i1zq.18zzzmk 1307n57.qqh5nb',
    'L3-s6-p': 'l5zg0x.1dmqy3f hg8pkb.lmkwed afewaw.5ua6js',
    'L3-s6-t': 'w0kbin.2zwu33 zcssvm.qsbd7g 12txtj0.bsgjyy 3lfsey.oi1acm 9a3pl.qwjgi1 d046xo.tnzoys',
    'L3-s7-p': '1avnwii.qfyc62 1xc5n7t.nuulwp 1h6c771.stqicx',
    'L3-s7-t': 'qkeqoq.9qg6u4 tki54r.1ttgmrt hnowqe.1xjhr28 88t20g.1mwjzlm 1w1t5aw.rwdnx2 1bysbdp.1hbwhop',
    'L3-s8-p': '1cqbun1.1yuos83 dc6iis.1n9gymg 1ddhpwr.1kqif6n',
    'L3-s8-t': 'kbdnpq.1uwxmu6 1hpylo1.tiyur 1kde0j4.1fam62k 1twrc2x.16j91s3 gpcak7.ibzv9d 1n00pot.16456i9',
    'L3-s9-p': 'azing2.19snlvk d2il1d.8el75d 1nsvwbc.168lha0',
    'L3-s9-t': '2v96ti.mmg4ws 14trus.11b53d0 11lijef.u606ah 12zqqzv.1187yx 1bktz5o.irskhy 1u4zh0a.eshu',
    'L3-s10-p': '18r6him.osup16 ht3qy0.vzfnx0 11xo6fo.1l0d70i',
    'L3-s10-t': 'nqgv9u.1pm5jl0 18978lo.ekecey 6364us.863ru6 1lqxirf.1scfr7r 31hn05.zvz9s3 eprjau.1uarl4s',
    'L4-s1-p': '1b7a7hz.117uycd npfxjv.hlfuur zhjnln.so9hut',
    'L4-s1-t': '10028i5.1q5unup 5sl5l1.zrgust 1y4t3id.1vmsa8z bss1om.1m7ww7g pipyij.1d8yh79',
    'L4-s3-p': 'z072s7.xhfsr9 1g0erwd.y4z08h 14xjrha.qkcb18',
    'L4-s3-t': 's83zid.1wtfpfl 19e3xzx.10yhgch 1ggb8p1.9s1gwd cisrss.jvqd12 1owrh.iebkuj 1ljx11n.dinlp1',
    'L4-s4-p': '19zamen.1c1w9kn 1j7qge5.cjtfwv 1g8n4rg.himme4',
    'L4-s4-t': 'w37x6z.pzi5l9 egwu3w.kwtkni 171j1yq.dt1y4i um039g.ghui26 i480yn.1bcador 4lvtgv.1qxnre9',
    'L4-s5-p': 'yg31t0.1l1ycdu hjmuhq.7v8jxo 6n4cfp.du8r9d',
    'L4-s5-t': 'uev7fi.1ne3toc a3z3jq.1wug3he q2tqxj.o6d6ip 14d6qwk.aefrts vwbfrj.13qfp33 r4f1ol.hkbsxh',
    'L4-s6-p': '1cmywo4.15arjlw 1mjzez5.dts4h9 7nw979.1u9k3ot',
    'L4-s6-t': '1rckx1o.1yug9bc yjnvlq.zn7ay wlkjt5.o632rd 1d8921m.14gvtvs nkrahc.1q98zya 1ry31o8.1avy8ne',
    'L4-s7-p': '2gsfve.c9m67e 18dbobn.1gdcwd3 1w4a5is.1h6v2ei',
    'L4-s7-t': '1ugo208.1rs77tk 1sfv18v.z4f6ed 1wff94a.trpogo 1rtjhaj.1o8r2k3 gwiytq.kre6xo zka1kp.wqbuid',
    'L4-s2-p': '12i4j12.zikx06 st4xt6.aivwbm 119s0jt.1au4n3x',
    'L4-s2-t': 'yeok2n.k2d98f 42gbt0.1r2qnby 180gaji.pwgmsq 13r5dcx.1fsu1nn n671o2.16fw3hs',
    'L4-s8-p': 'f2xlsa.rzufhm 9bgs17.15xsacx 1304igp.16o8yk5',
    'L4-s8-t': '4s10zb.b2iyh5 1l0br0v.11z9fxp 74474z.153l1ft yi906k.8etoa hvrz5d.1984ntz 11kmju2.zrp48k',
    'L4-s9-p': '1gpsa6f.szb449 14z1rpb.1cp3eyt b7wdeg.1dg7ojq',
    'L4-s9-t': 'ujnqev.i9ngav 1dddeej.1h12lcf u5xxta.1dy7nme sayrbz.spjqkt zcczu0.p2djsk 4r75ko.160588k',
    'L4-s10-p': 'ylh5jf.1hm4pjl cy8a0a.1igxyj0 1y0ltam.jv3vb0 nlocx9.lyb937',
    'L4-s10-t': '9bh5kt.1h2qolp kxggfw.oexmwy orxy22.u6svne 11rzlwl.1cjomjj irmk2f.a0sgh5 1fhf8zo.d0c6ks',
    'L5-s1-p': '15w701z.18r0wyl dytcic.iif3ka 5vt7cq.10g03c2',
    'L5-s1-t': 't0puez.1i89irp 1hamsvv.lvxw0f febjsa.bolzgw g2cak9.y4tgx5 1rkt3q8.17gh1z2',
    'L5-s2-p': 'zmr5fe.h63k6s dkulo7.1r84iah 1qv0snr.zn8cn',
    'L5-s2-t': 'ouv75c.naiqzc 1wdbr0g.1xzifou 9sqeso.1bzpuui vesg5j.tdatm7 1we3tpm.1tk8mq6',
    'L5-s3-p': 'sat674.15l47g0 hues3z.oe1h3p 1bm0w8z.dj982d 1weoth5.ijc9v9',
    'L5-s3-t': 'yuoo8l.1l3jaf1 1ao4zvy.1rls7lm 1crfchx.14nxsnr 1c21mnu.1kysc0y j1yw5z.403eon m7obdr.1hq0tyr',
    'L5-s4-p': '1mgkb1n.113qwh5 1ipr3zu.17ep876 1cu8lvb.qqquhf 19gh4h6.43ztbk',
    'L5-s4-t': '16qxqg.n8zs7q mfj8p4.1u8orcy xonvv8.i1f0r8 12mubgm.1lf6v3g 2f84m4.1326b3a 1kvj2hf.1hs2dln',
    'L5-s5-p': 'c79t90.50du9e 1te733a.oyvik6 id1atw.qhk8vc',
    'L5-s5-t': '1ymvxc0.19rbr74 q02yh2.kvxdzu vbfgg8.19a047m 1f0w962.971v62 1866ioy.1p8vz3m 9mn2vp.1991aut',
    'L5-s6-p': 'r9cop6.1mohnlg 1sk2uj2.c0etha 1wf1dn7.1r4tphr 1twv75t.1q3tpi9',
    'L5-s6-t': '1ne8urx.h1bw0n 1b51h2w.1juv8j2 1h4qf08.uva5fi ig0dz6.1ruoyde e9jyky.un9qkm exrp9h.1if5pkl',
    'L5-s7-p': '1jmlp5p.wyhf2f 9nrw6z.1onr6f7 dp67sd.16yhemd 1dpv25c.f7q1uu',
    'L5-s7-t': '16yj6pe.dq0qeg 5obf9b.1jugb5f iueoh5.g9lvlv 7bq3m.12725mo xy4arc.v706ai aale1v.awho19',
    'L5-s8-p': '1wbhrzb.wrxnc7 ybpga0.1je7xy 19svleq.5gcap2 15bw0va.di7z38',
    'L5-s8-t': '1i1pwny.1wts56i d11icb.18ks78v 1g8byyp.5b5kxf nd3bfy.eyi8eu 1mx058t.1mlldmr 17y3ofn.xms0kf',
    'L5-s9-p': 'o4mlyh.6gfnbz 2nrz03.2chm7f quns8z.19cj6al 4iwtd1.6c3qv1',
    'L5-s9-t': 'latqz6.1x34092 aein98.3pt8fi 1b933tr.641fe3 90m7b3.5zo46x 1gi12vn.7d72j1 1nsslnf.bvgmdx',
    'L5-s10-p': 'bahu0s.1x7qruu 17h4wxo.1ekleu0 1mqd6zy.71e74o 198sk8n.1tmuu0t',
    'L5-s10-t': 'r7ncet.1e1h5s5 7ht66w.8r3vrq 1nqa706.1cr84k8 1qe1vsm.16auh1w 1q05z2h.1s5xkfh 13kdmds.alt4wa',
    'L6-s1-p': 'f2gk7k.1k8kx9s 15t0vxg.1v03v06 p4mnna.19te2v4',
    'L6-s1-t': '1vywlvt.lz7lvl 7tk4ug.wvmfnw 1dj01oj.lnut97 lc8rd6.1xp46j0 1pww1jl.104ogtx',
    'L6-s2-p': 'y3bk8h.1ypazd 1qyyqtj.lako07 yga1ld.1gldcpl',
    'L6-s2-t': '1o5s0aa.11n12xm 1kgt5cq.o39x5c 1fugpvo.166fzuu 1m7nyyj.1azbnfv s3r1s9.19mcdd7',
    'L6-s3-p': 'cwcu1i.16iw5tm 1wnbvoi.15fpu9o 1epuj21.aald8p',
    'L6-s3-t': 'nhvgcq.1g6kj8 8nbmow.1lpu622 1t7qn2b.1lfemh3 19r56zc.1actw7i otm58s.1gde1o0 ep7cw6.z3r32u',
    'L6-s4-p': '1o3rtjp.97ys8x f0qxx5.x99w39 1j4x0u9.1nzuga9',
    'L6-s4-t': '8ae85n.1rrtwod 1tuqjmr.163gguv 9i6lrt.56dxd t9ry0a.1pzquae 1xvyhz6.1oextoo nab2u0.qtlvd6',
    'L6-s5-p': '4xvimf.1k1ez01 1o4eyjr.f05pq3 rb1yz0.fv162q lkdqvk.15hm66',
    'L6-s5-t': 'vfx4w8.1kozg6e 1dr5uqj.x1e309 ozl97w.qgs96k 1pq4ess.17yyn8a 1p4ntfw.xgeacq wzl16o.1iss2c6',
    'L6-s6-p': '52e1i1.oopyll 1t95r8x.1be7lip 1lwe1hz.rktmzb',
    'L6-s6-t': 'fq95mp.1joj567 1iirbqo.ck2mb6 fsmc1r.1jfq409 e51fwy.19rif78 1is4b2q.1bjj16a 16itayg.1sc4j6u',
    'L6-s7-p': '1g33a76.1hshs24 xlh7bk.1gs4nhy 13o4veq.10ibwf4',
    'L6-s7-t': '93sbsy.1kpk8xy 1nuo0wq.j3gkgm y3xtjh.tkrl59 3wca68.ctrvxw 5olv9p.1p8jb4b 1e5on72.12eo1pw',
    'L6-s8-p': 'w0wnfy.hyrkwo 1o384gb.ucq87f 1vlivp6.nd4s7a',
    'L6-s8-t': '13noahf.zuwwfx 1of9qrz.d8npfp vpf15u.1crywlu 95se2b.1l5pfop zb6nsd.bcazy9 diayvd.12ojj99',
    'L6-s9-p': '1tlfz01.itdx3d 1g1783c.ehr7r8 l3lpvf.6yenlv 1edawt2.gff4o0',
    'L6-s9-t': '1ng7jtu.1v377dc 1fbsbmb.1jwsf2d lcg0fn.3cgwe7 1f3lu5h.fs7kd1 aqqaj9.rmfpgn c9yn5v.ebu61h',
    'L6-s10-p': '1hqjthh.1i2m0lv j92w18.vyrjru 2kzsp6.101kc20 zm2h1v.16lfiat',
    'L6-s10-t': 'rt6gh4.17278fq 16zrv2t.vvkizf 1go9t03.11ysotp 1r1qtqf.tp2r8v l01779.lg8w7v fgvm6b.ocpfyl',
    'L7-s3-p': 'jij0iw.p8a048 fzvx1p.lfbtp5 gd3kfn.1wf17bz 1g5j1mb.1j3p9bt',
    'L7-s3-t': 'aog974.ctla8a ifty7g.lp8dqw 71iebs.14j6o5s 8eaycf.hqldwh df7cd4.irimy0 1rmo83b.8mjjlz',
    'L7-s1-p': 'jw7a4y.ucl2k0 nsz2do.1rjazus vawiqd.1de3mvh',
    'L7-s1-t': 'ctel9g.r0jftm crtebi.edcgj4 12emkgb.w5vm7d zwk7k5.1skpx85 26e9p7.dm8h6j',
    'L7-s4-p': '2khut3.akm3t3 1hvljau.1bcpw5i 25qcwv.26n9g3 c6qar1.sa70rr',
    'L7-s4-t': 'ud4hip.buco9z 1ohaeji.sni0c2 1il6lpn.z5r07z 99jbg6.1twoazc i7nim4.1oa9jgu 1e6u0x4.1ddio34',
    'L7-s5-p': 'qh6wh6.vvyx90 8uosk7.1awjaq3 3eceb5.1c2vc23',
    'L7-s5-t': 'bsuyhl.12qyrur o3hb3m.1noj3vs 14bjihw.1v329im klhvdy.1wqtkbe poubec.1vu5mfg 125o2dr.133hbob',
    'L7-s6-p': '1tkdiyx.868ap5 rzq00j.19x6tnr 1ajolzf.zjf9tb',
    'L7-s6-t': '1a5tqr1.66fm71 o75uuh.wpr5nx cisyxp.16ulg8j qlptio.a0p0bm 19lj03b.1kwfdx9 1m1zp7n.1g6r1zp',
    'L7-s7-p': '1p8nr4s.bgudxa iq3rk6.syj7qs bfy0tj.1fsrv4d',
    'L7-s7-t': '1is3fa8.7okq7y 1s2bkth.rdek5h 1vl8e8w.yognky fhkdur.1otdgot 1408wpd.17djmzp z7t453.kfdavp',
    'L7-s8-p': '1e3kht4.1emf5xk 18syxj7.1arr1ur 1wmjsak.brf0u8 uicnty.11kpewe',
    'L7-s8-t': 'yjiv01.1187w6z u6we7g.1eqa5q0 1eak3he.1vcodmk 9i9e8j.1tq6jkp 7dmtj3.2ner23 14f3mcy.kjgl64',
    'L7-s9-p': '1nkiibx.18exoil 1ni9vk7.1cdx6w3 8ih7d7.91caul eg0ydb.1nglgh3',
    'L7-s9-t': '1mrkl4n.ep14iz mt1rdm.1vu973q ipn6y1.1yye9q1 wi5d07.1tsjrqr 1evd4ak.1ydgy90 19g6gtj.13fbljp',
    'L7-s2-p': 'c9xs6u.r32agm 705sh1.ezic23 15vdvjw.1mmuj22',
    'L7-s2-t': '1ujpkzu.leinqo n4l0ou.1delr0o 1sihaxn.1t8sepl 10iymxd.1kgbyir sddbr5.3wqzjj',
    'L7-s10-p': 'rtxacm.1doakh6 gbm21t.168pe9l fsi92t.1cngaw3',
    'L7-s10-t': 'dxk8k8.gw0a4e 17uh7ia.26r25m ic326g.1yw0q3w 1veldvm.xm4smq 15q2xlt.uiiaof 1ah06sl.qnvjpv',
    'L8-s1-p': '1nb2hg.owz4ay xax8xk.195vmf6 bu0k5.7436cv 7zg6il.cv45yt',
    'L8-s1-t': '1stvxs9.14pirc7 3c9vd2.rjdrra 1ha7ipm.104vfao nsfkhv.1nez6rn 1buc171.1d1sjtl 1vtiy7i.ckf3hm',
    'L8-s2-p': '1hpgn0t.14c8zjn 15pku5m.19rh2bg 1dkx8oq.1jrhvge 1i5nx25.qt8su9',
    'L8-s2-t': 'wdlfij.1v0swnx emefnl.pyfzu3 11kwvuj.bzh0vd 13xdk05.1kwn577 qvkeh5.1qpp4q3 72szy8.1tukgmu',
    'L8-s3-p': '1mc5crw.vs3st0 1lkhk6y.jwxtwk pgj89k.l4ama6',
    'L8-s3-t': 'kv9n1y.1mf3m7g 1ibge60.1orsrse 1g6pygi.izg9bo 1joo2iw.uknvs hp1j3f.1pw7gxf rlth78.1fml0k4',
    'L8-s4-p': '278xfk.55xlx8 ahyypv.1aphfl7 1pyhohu.cum8v0',
    'L8-s4-t': 'o1smtz.12ek3ej vpl4ki.69sgam 1gar6il.uumq05 1n17r9u.h3zze2 1tvx8ys.x0c81k 77xgn1.90ytl3',
    'L8-s5-p': '16fv6uq.19oblhc 15a97tk.1vc86fe e67pi9.e2tufx',
    'L8-s5-t': 'yplg4m.7397nc e7ad6v.1dp4zz 1y3xbv7.13uyj4n c176f1.1nk05ll 1unmugl.8e6bbl 1bworp3.qqh6yj',
    'L8-s6-p': '17i0h6i.v6x8vy alj73q.oupyge 1a8qp82.53g1vy',
    'L8-s6-t': 'zni5yg.1lyjehi 1o9qdo1.1d53nmv 1by4t9q.1bl6dhq 9u77ga.1s71jha 1vwtkpy.lcp6f0 nie7iu.12t244y',
    'L8-s7-p': 'fyj7cl.1m4ckjj tfoup9.un2dgr lwjdgs.1nnseu0',
    'L8-s7-t': 'g9afbr.7bj6jr 1p35och.l97p0t 6hbzsi.g4d5p4 13uxpdn.7ci7zn 144zfoz.jduax7 1ck6lxu.pbms9q',
    'L8-s8-p': '2z2jsj.8razhr kwx7p8.nrnrf6 1ohuj9i.1412v00',
    'L8-s8-t': 'a9qzlr.bkboh3 108mw4v.31fgpt 88gxi9.1qx3ih 4jm3qj.jt7p79 f6s27m.1xxkvsc 1owk5mj.7f1s9r',
    'L8-s9-p': '1rbiawx.1fitw8p cvt5pt.1qk5sdx cfxuzl.1bffowv',
    'L8-s9-t': 'cj2y9h.b43lpj 5n48pd.6nv6a5 6uqwab.a737k3 1mgjl7k.1b3ludg lx3rch.1tgzqtj 1jc3tcw.1poq0do',
    'L9-s1-p': 'xkkjpg.15q4ib4 6bhttx.1fdb52j epj80x.acbxuz q6ii2f.pzp2f9',
    'L9-s1-t': 'sad8so.1wkzv5m 1lph6h4.164a86i 16yex1s.iqfrfo ubqy2o.12qulg 1oalqdh.1w5u7nn euteo3.52v62v ziv02.15i2vi0',
    'L9-s2-p': '1xpkf7i.1eucl9g p1y00k.13ohd0 1lc44il.acfj4f',
    'L9-s2-t': '40ct6c.2o65g mubifc.zzc00q ugrje9.1xz6g47 1bd282q.16yf6jg v53vez.1iz4nxd f5be6w.175gg40 wkyf4z.1lop8k7',
    'L9-s3-p': 'ugsogd.fpqb4v 1mw7pow.uimr4m 5kelu9.1bn0krx',
    'L9-s3-t': '1i2qd4y.14qs1gq o2blb6.1qaipu4 1vm7m5y.1e5qo4s pym649.19wc3b9 n9pmlr.1rcbv31 15wd7xf.iiwsa7 1hx94c7.li37g3',
    'L9-s4-p': '13gxh6v.1f820nv 91ox2c.17vz53k 15w5f8f.gndx5d',
    'L9-s4-t': '1erymbc.g4jspo 1ho8twh.1qs7izv 1uqoo8h.1lzcyxl y5fdd0.r22bvc czrodi.539ema 999hy6.4xz1em',
    'L9-s5-p': '1qkn1cs.1duwoje rp52sh.v3khon 12c0j3g.18lq4l6',
    'L9-s5-t': 'mfddm7.1xczrxv pc3xei.84v5yc i9seer.16fztm9 9bd8l0.bix22u 1aiuiad.sg55wb wxh6oa.t7a9b2',
    'L9-s6-p': '13iuetm.k0fid6 1wihcwd.1rsw2l7 p9hpxd.fpssgx',
    'L9-s6-t': '14j04il.iiibmf 1mokvdj.184zqq5 3i6jie.1o7gwb8 14cstt.gb10oj 19r6ojy.1kduafa hwx2eb.y97ztp 1um6i8e.n23r74',
    'L9-s7-p': '1a4s80k.mju92o uxobr6.pef6si 1tetzna.75ss1i',
    'L9-s7-t': '1332d1q.9igb1u o0mxl7.5ugsaz 17wfhtg.6v4wko 19nbls0.wnu2p4 1j44wv7.189nb29 17cbj8m.rudv5q',
    'L9-s8-p': 'y1p3kc.1vrhkf2 30pms0.ibcywo 1bylm4i.rawf4u',
    'L9-s8-t': '7ar2a6.2uwwz8 lto9jc.laxaic 6hhum.1bm425k pxo6mu.t0a8e4 1hkegyx.1cw1pjn 1v62dyq.12kueuy 1snm3xu.zhikoo',
    'L9-s9-p': '1pcvdr7.2cnccj 1klv44o.1sshy0k v7wem7.1vzcf6r',
    'L9-s9-t': 'gvp4s8.1lii3wm 1je6h8v.g8vgs5 1lsbrca.nlcdcy 19uv2pb.1p4pmrx n84b3e.im5jyo 536o3f.12v9p3p 41nubf.xkt7i7',
    'L10-s1-p': '11rw604.1sszw06 1mgfalf.pqeq5l 1jphwmg.1euoa5w',
    'L10-s1-t': 't2y0es.yf7xeu 1cayiop.2ajfdx 17h2gc5.1g7s71l 86l4vm.1kcs0x4 114lnmk.7976c0 33hog1.pbdgx 1mjqvgs.18hjwew',
    'L10-s2-p': 'bbqnq5.1tpqthj 1i6ldc0.1ckvkya fvbsf2.o7wb8',
    'L10-s2-t': 'x30jkc.1kyqy28 1duipx0.zk6r5c 1j2tfs2.1df082a 24cmln.10xr0yb 119ynqh.fx224x 1t5oqke.lg42eq 1ej3o38.l10hmo',
    'L10-s3-p': '6g2n3q.t4jpw4 19py7qv.kip0el 1463an2.1unvysy',
    'L10-s3-t': 'euse6x.sg26bz 198k9tm.1229jb4 69hpr.1il54xp 1ab5zxh.1qfe439 1omc3dw.1anc736 1bfs1g3.17dv9e7',
    'L10-s4-p': 'slgg3b.wp79xx 1h0yyar.13raegz 1p4w2pt.1h3h4lx',
    'L10-s4-t': '2d2532.1n9y9wq 1slj9o5.1yvzcld 1tz2qho.11toomm lsffcq.cpozxq gyamn4.1oubkkq 1rjzymm.1mjo8be mk3d99.9fjjvp',
    'L10-s5-p': 'o4d42k.zlhcss 9znchi.1nfdbs6 5wcdbn.142vg7t',
    'L10-s5-t': 'q0u75h.11f9sfp 1fcxfi6.16ht2o0 qkwn8u.1bjwk5u 1tgvf63.112kev7 198b7g4.19nv2ni 212hxa.dat3ai tal1e4.1etj0py',
    'L10-s6-p': '1f2ulmw.1osq7n0 oizgrt.jn1xtl fvsiuy.15ix6b8',
    'L10-s6-t': '11uiqwp.1qkhpf3 wuw7mx.1dxeqqd l4marr.bk2l1n 1tw5ti9.15k5n5b k17vuu.1fs2mwc ai3gvs.15bl1nk m00irx.7q9slf',
    'L10-s7-p': 'yzuxsj.1cy0nst jfrqom.1xgxej2 xdaf1v.o2jjsf',
    'L10-s7-t': '1x0573m.1sz58me 1i73554.l9n4q2 raiatr.gn8b4p 19hxf53.12ps2vb y95q0g.1ooukfe 1fjdjd3.1bt8mfn',
    'L10-s8-p': '1769pc5.1pg8wu9 m1y0p9.1dgjl89 nbhvv.mggjnb',
    'L10-s8-t': '1m3dqfv.17noabj ibgc62.l2pzec 1hftwb.1lhngwn 9zb85c.15chyla 15qrnk7.1ipibvn 5b3oet.kbopfj 16vkfmh.sh151b',
    'L10-s9-p': 'hn5nd3.16i24jf 1gjitqt.1ftll1z 1muqtu5.1cssabv',
    'L10-s9-t': '55lwss.1aw2qls 1bv8heb.330n3f 1woo5na.jnfehq 1mi1tyz.nhdgbn 1mr5qw6.1k0b8ve 13egc51.2b8pqx',
  };

  // 発行・廃止時に教材と一緒に更新。承認版との比較は tests/qid-history.js。
  const issuedThrough = 0;
  const retired = new Set([]);

  function legacyId(q, prefix) {
    const body = { ...q };
    delete body.id;
    delete body.stageKey;
    delete body.levelId;
    const text = JSON.stringify(body);
    let a = 2166136261, b = 5381;
    for (let i = 0; i < text.length; i++) {
      const c = text.charCodeAt(i);
      a = Math.imul(a ^ c, 16777619);
      b = Math.imul(b, 33) ^ c;
    }
    const key = (a >>> 0).toString(36) + '.' + (b >>> 0).toString(36);
    const keys = (legacy[prefix] || '').split(' ');
    const index = keys.indexOf(key);
    return index < 0 || index !== keys.lastIndexOf(key) ? null : prefix + (index + 1);
  }

  const Content = {
    idHistory() { return { issuedThrough, retired: [...retired] }; },
    stages: [],      // [{ level, stage }]（学習順）
    questions: {},   // { id: question }
    problems: [],    // データの不備

    build() {
      Content.stages = [];
      Content.questions = {};
      Content.problems = [];
      let invalidIds = false;

      IJC.data.levels.forEach((level) => {
        (level.stages || []).forEach((stage) => {
          stage.key = `${level.id}-${stage.id}`;
          stage.levelId = level.id;
          Content.stages.push({ level, stage });

          ['practice', 'test'].forEach((sec) => {
            (stage[sec] || []).forEach((q, i) => {
              const prefix = stage.key + '-' + sec[0];
              if (!('id' in q)) q.id = legacyId(q, prefix);
              const match = typeof q.id === 'string' && /^(L\d+-s\d+-[pt])([1-9]\d*)$/.exec(q.id);
              const known = match && legacy[match[1]] && Number(match[2]) <= legacy[match[1]].split(' ').length;
              if (retired.has(q.id) || (!known && !(typeof q.id === 'string' && /^q-(?!00000000)\d{8}$/.test(q.id)))) {
                Content.problems.push(`invalid id at ${stage.key}/${sec}/${i + 1}`);
                invalidIds = true;
                return;
              }
              q.levelId = level.id;
              q.stageKey = stage.key;
              if (Content.questions[q.id]) {
                Content.problems.push(`duplicate id ${q.id}`);
                invalidIds = true;
                return;
              }
              Content.questions[q.id] = q;
              Content.validate(q);
            });
          });
        });
      });

      Content.problems.forEach((p) => console.warn('[content]', p));
      if (invalidIds) {
        Content.questions = {};
        Content.stages = [];
      }
      return !invalidIds;
    },

    validate(q) {
      const where = q.id;
      if (q.type === 'order') {
        if (!Array.isArray(q.answer) || q.answer.length < 2) Content.problems.push(`${where}: order needs answer[]`);
        return;
      }
      if (!CHOICE_TYPES.includes(q.type)) {
        Content.problems.push(`${where}: unknown type ${q.type}`);
        return;
      }
      if (!Array.isArray(q.choices) || q.choices.length < 2) Content.problems.push(`${where}: needs choices`);
      else if (!q.choices.includes(q.answer)) Content.problems.push(`${where}: answer not in choices`);
      if (new Set(q.choices || []).size !== (q.choices || []).length) Content.problems.push(`${where}: duplicate choices`);
    },

    level(id) {
      return IJC.data.levels.find((l) => l.id === id) || null;
    },

    stage(levelId, stageId) {
      return Content.stages.find((s) => s.level.id === levelId && s.stage.id === stageId) || null;
    },

    stageByKey(key) {
      return Content.stages.find((s) => s.stage.key === key) || null;
    },

    stageIndex(key) {
      return Content.stages.findIndex((s) => s.stage.key === key);
    },

    /** 正しい答え（表示用の文字列） */
    // Keep grading keys stable when displaying translated meanings.
    choiceText(q, key) {
      return q.choiceLabels?.[key]?.[IJC.i18n.meaningLang] || key;
    },
    explanationText(q) {
      return q.explainTranslations?.[IJC.i18n.lang] || q.explain || '';
    },
    answerText(q) {
      return Array.isArray(q.answer) ? q.answer.join('') : Content.choiceText(q, q.answer);
    }
  };

  IJC.Content = Content;
})();
