const { chromium } = require('playwright');
const fs = require('fs');
const HARN = fs.readFileSync(__dirname + '/harness.js', 'utf8');
const tests = [];
const T = (name, fn, chk) => tests.push({ name, fn, chk });
const B = 'BLUE ALT APPLI', G = 'GREEN ALT WANNA', K = 'BLACK ALT DESIRE', W = 'WHITE ALT HOPE', R = 'RED ALT AMBITION';
const D3 = n => 'WX24-D3-' + String(n).padStart(2, '0'), D4 = n => 'WX24-D4-' + String(n).padStart(2, '0'), D5 = n => 'WX24-D5-' + String(n).padStart(2, '0');







const p=n=>'SPDi43-'+String(n).padStart(2,'0');
T('ゆかゆか 永遠♡不滅☆宣言：対戦相手のシグニの【自】は《無》を支払わないかぎり何もしない', `T.start("${W}","${G}"); T.lrig(0,"${p(1)}"); T.lrig(1,"WX24-D4-04"); var w=T.put(1,"WX26-P2-097","signi",0); S.P[0].yukaTax=S.turn+1; S.tp=1; var b=power(w); T.q=[]; await T.run(1, async()=>{ fire("turnEnd",{p:1}); }); return [power(w)-b, /何もしない/.test(T.lastLog(6).join())];`, r => r[0] === 0 && r[1] === true);
T('轟炎 花代・爾転：グロウフェイズをスキップ', `T.start("${R}","${W}"); T.lrig(0,"SP38-008"); T.lrig(1,"WX24-D1-04"); enterPhase("GROW"); return S.phase;`, r => r === 'MAIN');
T('白熱する黒白：ライフ1枚以下なら裏返して《REV：アンコーリング》を場に出し、ターン終了後も戻らない', `T.start("${W}","${K}"); T.lrig(0,"WX24-D1-04"); T.lrig(1,"WX24-D5-04"); while (S.P[0].life.length>1) moveTo(S.P[0].life[0],{p:0,zone:"trash"}); T.ener(0,"WX24-D1-11",2); var sp=T.hand(0,"PR-Di017A",1)[0]; T.q=[]; await T.use(0,sp); await new Promise(r=>setTimeout(r,80)); await T.wait(); var z1=T.zone(sp), id1=C(sp).id; await T.phase("END"); await new Promise(r=>setTimeout(r,80)); await T.wait(); return [z1, id1, T.zone(sp), C(sp).id];`, r => r[0] === 'signi' && r[1] === 'PR-Di017B' && r[3] === 'PR-Di017B');
T('MC.LION バイブスMAX：あなたの効果で手札に移動したときアップ', `T.start("${W}","${K}"); T.lrig(0,"${p(11)}"); T.lrig(1,"WX24-D5-04"); var ce=center(0); T.q=[]; await T.act(ce,1); C(ce).down=true; var x=T.put(0,"WX24-D1-11","trash"); await T.run(0, async()=>{ FXL.toHand(x); }); return [T.zone(x), C(ce).down];`, r => r[0] === 'hand' && r[1] === false);
T('プリンセス・ネージュ(サークルオブライフ)：手札のシグニは【ガード】できず、場のシグニは能力を失う', `T.start("${W}","${K}"); T.lrig(0,"SPDi47-01"); T.lrig(1,"WX24-D5-04"); for (var i=0;i<4;i++) T.put(0,"WX24-D1-05","ltrash"); var o=T.put(1,"WX24-D5-15","signi",0); var o2=T.put(1,"WX24-D5-15","signi",1); var g=S.P[1].hand.filter(x=>hasGuard(CR(x)))[0] || T.hand(1,"WX24-D5-10",1)[0]; T.q=[[o]]; await T.act(center(0),1); return [T.zone(o), fxLost(o2), canGuardU(g)];`, r => r[0] === 'hand' && r[1] === true && r[2] === false);
T('プリンセス・ヴィオラ(サークルオブライフ)：このターン対戦相手のシグニはバニッシュでゲームから除外', `T.start("${K}","${W}"); T.lrig(0,"WX24-D5-04"); T.lrig(1,"WX24-D1-04"); var o=T.put(1,"WX24-D1-19","signi",0); S.P[1].banRemove=S.turn; await T.run(0, async()=>{ FXL.banish(o, null); }); return T.zone(o);`, r => r !== 'ener' && r !== 'signi');
T('大罠 Yリコーダーガン：【アサシン(レベル2以下)】', `T.start("${W}","${K}"); T.lrig(0,"WX24-D1-04"); T.lrig(1,"WX24-D5-04"); var y=T.put(0,"${p(6)}","signi",0); FXL.giveKw(y,"アサシン",{lvMax:2},0); var o=T.put(1,"WX24-D5-15","signi",2); var a=hasAssassin(y); moveTo(o,{p:1,zone:"trash"}); var o2=T.put(1,"WX24-D5-19","signi",2); return [curLv(o)<=2 ? a : !a, hasAssassin(y) === (curLv(o2)<=2)];`, r => r[0] === true && r[1] === true);
T('MC.LION《ダウン》でダウンしたとき《コードハート Lオンプアンプ》が誘発', `T.start("${W}","${K}"); T.lrig(0,"${p(11)}"); T.lrig(1,"WX24-D5-04"); T.put(0,"${p(17)}","signi",0); T.put(1,"WX24-D5-15","signi",0); T.q=[]; await T.act(center(0),0); return /ダウンしたとき/.test(T.lastLog(10).join());`, r => r === true);
T('VOGUE3-EXTREME ムジカ：アタックフェイズの間、対戦相手の中央のシグニ－5000', `T.start("${K}","${W}"); T.lrig(0,"${p(14)}"); T.lrig(1,"WX24-D1-04"); var o=T.put(1,"WX24-D1-19","signi",1); var b=power(o); S.phase="SIGNI"; var a=power(o); S.phase="MAIN"; return [b-a, power(o)-b];`, r => r[0] === 5000 && r[1] === 0);
T('飛躍する蓄積：エクシード4を支払えば2つ選ぶ', `T.start("${W}","${K}"); T.lrig(0,"WX24-D1-04"); T.lrig(1,"WX24-D5-04"); var ce=center(0); for (var i=0;i<4;i++){ var x=T.put(0,"WX24-D1-02","ldeck"); var st=S.P[0].lrig[1]; detach(x); st.unshift(x); } var sp=FX["飛躍する蓄積"]; var c=ctxFor(T.put(0,"PR-Di013","hand")); c.extra=true; T.q=[0,0]; await T.run(0, async()=>{ await sp.use(c); }); return modsOf(ce,"gain").length;`, r => r === 2);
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
