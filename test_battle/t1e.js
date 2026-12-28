const { chromium } = require('playwright');
const fs = require('fs');
const HARN = fs.readFileSync(__dirname + '/harness.js', 'utf8');
const tests = [];
const T = (name, fn, chk) => tests.push({ name, fn, chk });
const B = 'BLUE ALT APPLI', G = 'GREEN ALT WANNA', K = 'BLACK ALT DESIRE', W = 'WHITE ALT HOPE', R = 'RED ALT AMBITION';
const D3 = n => 'WX24-D3-' + String(n).padStart(2, '0'), D4 = n => 'WX24-D4-' + String(n).padStart(2, '0'), D5 = n => 'WX24-D5-' + String(n).padStart(2, '0');




const BA='ブルーアーカイブ', BK='BLACK ALT DESIRE';
const c=n=>'WX25-CD1-'+String(n).padStart(2,'0');
T('物語の幕開け：絆獲得→ツクヨ+4000', `T.start("${BA}","${BK}"); T.lrig(0,"${c(4)}"); var t=T.put(0,"${c(12)}","signi",0); var p0=T.pw(t); var a=S.P[0].ldeck.find(u=>cname(u)==="物語の幕開け");
	var f=(p,s)=>s.k==="opt"?s.opts.indexOf("大野ツクヨ"):[]; T.q=[f,f,f]; await T.use(0,a); return {p0, p1:T.pw(t), b:S.P[0].bonds};`, r => r.p0 === 3000 && r.p1 === 7000);
T('ホシノ（ルリグ）：絆起でエナからシグニ3枚＋全体+3000', `T.start("${BA}","${BK}"); var l=T.lrig(0,"${c(4)}"); S.P[0].bonds=[CR(l)[NAME]]; T.ener(0,"${c(11)}",3); await T.act(l,2); return signiOf(0).map(T.pw);`, r => r.length === 3 && r.every(x => x === 6000));
T('Lv0ルリグ《小鳥遊ホシノ(水着)》はシグニの能力を持たない', `T.start("${BA}","${BK}"); var e=S.P[0].ener.length; S.phase="MAIN"; await T.phase("ARTS1"); return {de:S.P[0].ener.length-e, center:cname(center(0))};`, r => r.de === 0);
T('ミチル：効果でエナに置かれたターン→バニッシュ', `T.start("${BA}","${BK}"); T.lrig(0,"${c(4)}"); T.lrig(1,"WX24-D5-04"); T.put(0,"${c(13)}","signi",0); var s=T.put(1,"WX24-D5-11","signi",0); T.ener(0,"${c(11)}",1); var x=T.put(0,"${c(12)}","signi",1);
	await T.run(1, async ()=>{ FXL.banish(x,null); }); await T.phase("ARTS1"); return T.zone(s);`, r => r === 'ener');
T('セリカ：絆＋ランサーでクラッシュ→エナチャージ', `T.start("${BA}","${BK}"); T.lrig(0,"${c(4)}"); T.lrig(1,"WX24-D5-04"); var se=T.put(0,"${c(14)}","signi",0); S.P[0].bonds=["黒見セリカ"]; T.ener(0,"${c(11)}",1); var f=T.put(1,"WX24-D5-11","signi",2); S.P[1].life.forEach(u=>S.cards[u].id="WX24-D5-11");
	await T.phase("ARTS1"); S.phase="SIGNI"; var e=S.P[0].ener.length; var l=S.P[1].life.length; await T.atk(se); return {dl:l-S.P[1].life.length, de:S.P[0].ener.length-e};`, r => r.dl === 1 && r.de === 1);
T('シロコ：次のルリグ【起】の《無》減少（消費される）', `T.start("${BA}","${BK}"); var l=T.lrig(0,"${c(4)}"); T.put(0,"${c(11)}","signi",0); var s=T.hand(0,"${c(17)}")[0]; await T.play(0,s,1); var cost=actCost(l, actsOf(l)[0]); T.ener(0,"WX24-D4-11",1); await T.act(l,0); var cost2=actCost(l, actsOf(l)[1]); return {c1:JSON.stringify(cost), c2:JSON.stringify(cost2)};`, r => r.c1 === '{"緑":1}' && r.c2 === '{"緑":1,"無":1}');
T('シロコ 絆：基本パワー3000', `T.start("${BA}","${BK}"); T.lrig(0,"${c(4)}"); T.lrig(1,"WX24-D5-04"); T.put(0,"${c(17)}","signi",0); S.P[0].bonds=["砂狼シロコ(水着)"]; T.ener(0,"${c(11)}",1); var s=T.put(1,"WX24-D5-20","signi",0); await T.phase("ARTS1"); return T.pw(s);`, r => r === 3000);
T('イズナ：エナから絆起で場に／アサシン条件', `T.start("${BA}","${BK}"); T.lrig(0,"${c(4)}"); T.lrig(1,"WX24-D5-04"); var iz=T.put(0,"${c(18)}","ener"); S.P[0].bonds=["久田イズナ"]; var n=enerActsUsable(0).length;
	await T.run(0, async ()=>{ await FX["久田イズナ"].enerAct.fn(ctxFor(iz)); }); T.ener(0,"${c(11)}",2); await T.act(iz,0); var f=T.put(1,"WX24-D5-20","signi",2); var a1=hasAssassin(iz); return {n, z:T.zone(iz), a1};`, r => r.n === 1 && r.z === 'signi' && r.a1);
T('ツクヨ起動：ライフクラッシュ時エナチャージ', `T.start("${BA}","${BK}"); T.lrig(0,"${c(4)}"); var t=T.put(0,"${c(12)}","signi",0); await T.act(t,0); T.put(0,"${c(11)}","deck"); T.put(0,"WX24-D5-11","life"); var e=S.P[0].ener.length; await T.run(1, async()=>{ await crashA(0,1); }); return {p:T.pw(t), de:S.P[0].ener.length-e};`, r => r.p === 7000 && r.de === 2);
T('カエデ 絆：パワー8000以下のシグニの対象にならない', `T.start("${BK}","${BA}"); T.lrig(0,"WX24-D5-04"); T.lrig(1,"${c(4)}"); var k=T.put(1,"${c(11)}","signi",0); S.P[1].bonds=["勇美カエデ"]; var s8=T.put(0,"WX24-D5-15","signi",0), s12=T.put(0,"WX24-D5-20","signi",1); return [canTarget(s8,k), canTarget(s12,k)];`, r => !r[0] && r[1]);
T('227号温泉郷：緑ブルアカ加えたら手札Lv2以下を場に+ランサー', `T.start("${BA}","${BK}"); T.lrig(0,"${c(4)}"); for (var i=0;i<5;i++) T.put(0,"${c(14)}","deck"); var a=S.P[0].ldeck.find(u=>cname(u)==="227号温泉郷の運営記録!"); T.q=[(p,s)=>s.uids.slice(0,1)]; await T.use(0,a); var s=signiOf(0)[0]; return {n:signiOf(0).length, l:s!=null&&hasKw(s,"ランサー")};`, r => r.n === 1 && r.l);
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
		try { r = await page.evaluate('(async()=>{' + t.fn + '})()'); } catch (e) { err = e.message; }
		const errs = await page.evaluate('S ? T.errs() : []').catch(() => []);
		const good = !err && t.chk(r) && !errs.length;
		if (good) pass++; else { fail++; console.log('FAIL', t.name, JSON.stringify(r), err || '', errs.join(' | ')); const lg = await page.evaluate('T.lastLog(14)').catch(() => []); console.log('   ', lg.join(' / ')); }
	}
	console.log('pass', pass, 'fail', fail, 'pageerrors', perr.slice(0, 5));
	await browser.close();
})();
