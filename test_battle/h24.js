const { chromium } = require('playwright');
const fs = require('fs');
const HARN = fs.readFileSync(__dirname + '/harness.js', 'utf8') + '\n' + fs.readFileSync(__dirname + '/verify/hx.js', 'utf8');
const tests = [];
const T = (name, fn, chk) => tests.push({ name, fn, chk });
const B = 'BLUE ALT APPLI', G = 'GREEN ALT WANNA', K = 'BLACK ALT DESIRE', W = 'WHITE ALT HOPE', R = 'RED ALT AMBITION';
const D3 = n => 'WX24-D3-' + String(n).padStart(2, '0'), D4 = n => 'WX24-D4-' + String(n).padStart(2, '0'), D5 = n => 'WX24-D5-' + String(n).padStart(2, '0');







const D=n=>'WXDi-P07-'+String(n).padStart(3,'0');
const SG=(n,z)=>`T.put(0,"${D(n)}","signi",${z})`;
const BET=`var c=ctxFor(u); c.extra=true; T.q=T.q||[]; await T.run(0, async()=>{ await fxDef(u).use(c); }); await new Promise(r=>setTimeout(r,30)); await T.wait();`;
T('006 発進!WIXOSSロボ：コイン5、以後得られない', `T.base(); var u=T.put(0,"${D(6)}","hand"); await T.us(u); var a=S.P[0].coins; gainCoin(0,1); return [a, S.P[0].coins];`, r=>r[0]===5&&r[1]===5);
T('009 ドーナ SUN：レベル3の白に「相手ターン【シャドウ】」', `T.base("WHITE ALT HOPE","BLACK ALT DESIRE","${D(9)}"); var s=T.put(0,"WX24-D1-19","signi",0); T.q=[]; await T.au(center(0),0,{p:0}); var a=kwsOf(s).some(k=>k.kw==="シャドウ"); S.tp=1; return [a, kwsOf(s).some(k=>k.kw==="シャドウ")];`, r=>r[0]===false&&r[1]===true);
T('022 みこみこ☆がっちゃん：レベル1をデッキ下', `T.base(); var o=T.put(1,T.V1,"signi",0); var u=T.put(0,"${D(22)}","lrig",0); T.q=[]; await T.en(u); return T.zone(o);`, r=>r==="deck");
T('023 みこみこ☆きらっきら：3枚引き2枚捨て', `T.base(); var u=T.put(0,"${D(23)}","lrig",0); T.q=[]; await T.en(u); return S.P[0].hand.length;`, r=>r===1);
T('024 みこみこ☆ばしーん：2体ダウン', `T.base(); var a=T.put(1,T.V2,"signi",0), b=T.put(1,T.V2,"signi",1); var u=T.put(0,"${D(24)}","lrig",0); T.q=[[a,b]]; await T.en(u); return [C(a).down, C(b).down];`, r=>r[0]&&r[1]);
T('025 みこみこ☆ずばしゃーん：デッキ下', `T.base(); var o=T.put(1,T.V2,"signi",0); var u=T.put(0,"${D(25)}","lrig",0); T.q=[]; await T.en(u); return T.zone(o);`, r=>r==="deck");
T('026 みこみこ☆ぽいぽい：アタックフェイズ開始時1枚捨てさせる', `T.base(); T.hand(1,T.V2,2); var u=T.put(0,"${D(26)}","lrig",0); await T.au(u,0,{p:0}); return S.P[1].hand.length;`, r=>r===1);
T('028 メル・バースト：7000以上をバニッシュ', `T.base(); var o=T.put(1,T.V2,"signi",0); var u=T.put(0,"${D(28)}","lrig",0); T.q=[]; await T.en(u); return T.zone(o);`, r=>r==="ener");
T('029 メル・リバイズ：トラッシュ2枚をエナ', `T.base(); var a=T.put(0,T.V2,"trash"), b=T.put(0,T.V2,"trash"); var u=T.put(0,"${D(29)}","lrig",0); T.q=[[a,b]]; await T.en(u); return [T.zone(a),T.zone(b)];`, r=>r[0]==="ener"&&r[1]==="ener");
T('032 メル・プレゼント：エナから場に', `T.base(); var e=T.put(0,T.V2,"ener"); var u=T.put(0,"${D(32)}","lrig",0); T.q=[]; await T.en(u); return T.zone(e);`, r=>r==="signi");
T('034 ナナシ・散布：－8000', `T.base(); var o=T.put(1,T.V2,"signi",0); T.setPow(o,20000); var u=T.put(0,"${D(34)}","lrig",0); T.q=[(p,sp)=>sp.k==="yn"?false:window.__defAsk(p,sp)]; await T.en(u); return power(o);`, r=>r===12000);
T('036 ナナシ・浄化：感染していればトラッシュ', `T.base(); var o=T.put(1,T.V2,"signi",0); S.P[1].virus=[true,false,false]; var u=T.put(0,"${D(36)}","lrig",0); T.q=[(p,sp)=>sp.k==="yn"?false:window.__defAsk(p,sp)]; await T.en(u); return [infected(o), T.zone(o)];`, r=>r[1]==="trash"||(!r[0]&&r[1]==="ener"));
T('037 ナナシ・施錠：－10000', `T.base(); var o=T.put(1,T.V2,"signi",0); T.setPow(o,20000); var u=T.put(0,"${D(37)}","lrig",0); T.q=[]; await T.en(u); return power(o);`, r=>r===10000);
// シグニ
T('040 ペガサス：レベル1がいれば1枚引く', `T.base(); var u=${SG(40,0)}; var a=await T.auc(u,0,{p:0}); T.put(0,T.V1,"signi",1); var b=await T.auc(u,0,{p:0}); return [a,b,S.P[0].hand.length];`, r=>r[0]===false&&r[1]===true&&r[2]===1);
T('042 サラブレッド：すべて+3000', `T.base(); var u=${SG(42,0)}; await T.au(u,0,{p:0}); return power(u);`, r=>r===15000);
T('050 夢限//メモリア：パワー∞、対戦相手の効果で移動しない', `T.base(); var u=${SG(50,0)}; return [power(u)===Infinity, isMulti(CR(u))];`, r=>r[0]&&r[1]);
T('052 ハイティ//メモリア：ライフがクラッシュされたら1枚引く', `T.base(); var u=${SG(52,0)}; await T.au(u,0,{p:0}); return S.P[0].hand.length;`, r=>r===1);
T('053 Dスペンサー：スペル公開で+5000', `T.base(); T.hand(0,"${D(59)}",1); var u=${SG(53,0)}; T.q=[(p,sp)=>sp.k==="yn"?true:window.__defAsk(p,sp)]; await T.en(u); return power(u);`, r=>r===8000);
T('054 タウィル//メモリア：トラッシュ＜天使＞7枚で+4000', `T.base(); var u=${SG(54,0)}; var a=power(u); for (var i=0;i<7;i++) T.put(0,"WX24-P2-059","trash"); return [a, power(u)];`, r=>r[0]===8000&&r[1]===12000);
T('056 ガクブチ：相手ターンアップ状態で+4000', `T.base(); var u=${SG(56,0)}; S.tp=1; return power(u);`, r=>r===12000);
T('057 ウナ：コイン2で1枚引く', `T.base(); S.P[0].coins=2; var u=${SG(57,0)}; T.q=[]; await T.en(u); return S.P[0].hand.length;`, r=>r===1);
T('062 ルリル：他の＜宝石＞がなければ手札1枚捨てる', `T.base(); T.hand(0,T.V1,1); var u=${SG(62,0)}; T.q=[]; await T.en(u); return S.P[0].hand.length;`, r=>r===0);
T('068 仮面の伝説：ベットで任意をバニッシュ', `T.base(); var o=T.put(1,T.V2,"signi",0); T.setPow(o,30000); var u=T.put(0,"${D(68)}","hand"); ${BET} return T.zone(o);`, r=>r==="ener");
T('068 仮面の伝説：ベットなしは8000以下のみ', `T.base(); var o=T.put(1,T.V2,"signi",0); var u=T.put(0,"${D(68)}","hand"); T.q=[]; await T.us(u); return T.zone(o);`, r=>r==="signi");
T('069 スキュラ：アタック時1枚捨てさせる', `T.base(); var u=${SG(69,0)}; T.hand(1,T.V2,2); await T.au(u,0,{u:u,p:0}); return S.P[1].hand.length;`, r=>r===1);
T('074 フジノハナ：コイン1で【エナチャージ1】', `T.base(); S.P[0].coins=1; var u=${SG(74,0)}; T.q=[]; await T.en(u); return S.P[0].ener.length;`, r=>r===1);
T('076 ハニトラ：アタックフェイズ開始時1枚捨てさせる', `T.base(); var u=${SG(76,0)}; T.hand(1,T.V2,2); await T.au(u,0,{p:0}); return S.P[1].hand.length;`, r=>r===1);
T('077 RECOVERY：ベットで3枚引き2枚捨て', `T.base(); var u=T.put(0,"${D(77)}","hand"); var h=S.P[0].hand.length; ${BET} return S.P[0].hand.length-h;`, r=>r===1);
T('079 グリーンルクボル：自身トラッシュで+5000', `T.base(); var u=${SG(79,0)}; var s=T.put(0,T.V2,"signi",1); T.q=[[s]]; await T.ac(u,0); return power(s);`, r=>r===15000);
T('085 ナイチール①：基本パワー5000と【ランサー】', `T.base(); var u=${SG(85,0)}; T.ener(0,"WX24-D4-11",2); T.q=[(p,sp)=>sp.k==="opt"?0:window.__defAsk(p,sp),(p,sp)=>sp.k==="opt"?0:window.__defAsk(p,sp)]; await T.ac(u,0); return [power(u), kwsOf(u).some(k=>k.kw==="ランサー")];`, r=>r[0]===5000&&r[1]===true);
T('086 演算：宣言×1000の基本パワー', `T.base(); var o=T.put(1,T.V2,"signi",0); var u=T.put(0,"${D(86)}","hand"); T.q=[[o],(p,sp)=>sp.opts?sp.opts.indexOf("2"):window.__defAsk(p,sp)]; await T.us(u); return power(o);`, r=>r===2000);
T('087 ベレニケ：トラッシュ10枚以上で+4000', `T.base(); var u=${SG(87,0)}; var a=power(u); for (var i=0;i<10;i++) T.put(0,T.V1,"trash"); return [a, power(u)];`, r=>r[0]===3000&&r[1]===7000);
T('093 サユラギ：デッキからトラッシュで+5000', `T.base(); var u=${SG(93,0)}; await T.au(u,0,{p:0,owner:0}); return power(u);`, r=>r===10000);
T('095 ブラック・メモリー①：Lv2以下を2枚まで場に', `T.base(); var a=T.put(0,T.V2,"trash"), b=T.put(0,T.V1,"trash"); var u=T.put(0,"${D(95)}","hand"); T.q=[0,[a,b]]; await T.us(u); return [T.zone(a),T.zone(b)];`, r=>r[0]==="signi"&&r[1]==="signi");
(async () => {
	const browser = await chromium.launch();
	const page = await browser.newPage();
	const perr = [];
	page.on('pageerror', e => perr.push(e.message));
	await page.goto('file://' + __dirname + '/../battle.html');
	await page.addScriptTag({ content: HARN });
	let pass = 0, fail = 0;
	for (const t of tests) {
		let r, err = null;
		try { r = await Promise.race([page.evaluate('(async()=>{' + t.fn + '})()'), new Promise((_, rj) => setTimeout(() => rj(new Error('TIMEOUT')), 15000))]); } catch (e) { err = e.message; }
		const errs = await page.evaluate('S ? T.errs() : []').catch(() => []);
		const good = !err && t.chk(r) && !errs.length;
		if (good) pass++; else { fail++; console.log('FAIL', t.name, JSON.stringify(r), err || '', errs.join(' | ')); const lg = await page.evaluate('T.lastLog(14)').catch(() => []); console.log('   ', lg.join(' / ')); }
	}
	console.log('pass', pass, 'fail', fail, 'pageerrors', perr.slice(0, 5));
	await browser.close();
})();
