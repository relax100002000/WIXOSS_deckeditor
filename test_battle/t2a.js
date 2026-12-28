const { chromium } = require('playwright');
const fs = require('fs');
const HARN = fs.readFileSync(__dirname + '/harness.js', 'utf8');
const tests = [];
const T = (name, fn, chk) => tests.push({ name, fn, chk });
const B = 'BLUE ALT APPLI', G = 'GREEN ALT WANNA', K = 'BLACK ALT DESIRE', W = 'WHITE ALT HOPE', R = 'RED ALT AMBITION';
const D3 = n => 'WX24-D3-' + String(n).padStart(2, '0'), D4 = n => 'WX24-D4-' + String(n).padStart(2, '0'), D5 = n => 'WX24-D5-' + String(n).padStart(2, '0');





const A='ANCIENT SURPRISE', N='にじさんじ ver.さんばか', BK='BLACK ALT DESIRE', GR='GREEN ALT WANNA';
const p=n=>'WXDi-P00-'+String(n).padStart(3,'0');
T('ウムル=トレ：ゾーンを消す（出せない・ターン終了で戻る）', `T.start("${A}","${BK}"); T.lrig(0,"${p(15)}"); T.lrig(1,"WX24-D5-04"); var s=T.put(1,"WX24-D5-19","signi",1); var u=T.lrig(0,"${p(15)}"); T.q=[1]; await T.enter(u);
	var h=T.put(1,"WX24-D5-11","hand"); var e=canPlaySigni(1,h,1); await T.phase("END"); return {z:T.zone(s), e:!!e, ok:zoneOK(1,1)};`, r => r.z === 'trash' && r.e && r.ok);
T('タウィル=バースト：レベル合計がセンターのレベル以下', `T.start("${A}","${BK}"); T.lrig(0,"WXDi-D01-004"); T.lrig(1,"WX24-D5-04"); var a=T.put(1,"WX24-D5-19","signi",0), b=T.put(1,"WX24-D5-15","signi",1), c=T.put(1,"WX24-D5-11","signi",2);
	var u=T.grow(0,0,"${p(12)}"); T.q=[(q,s)=>s.uids, (q,s)=>[b,c]]; await T.enter(u); return [T.zone(a),T.zone(b),T.zone(c)];`, r => r[0] === 'signi' && r[1] === 'ener' && r[2] === 'ener');
T('カウンター・アルケミー：ランサーを失い新たに得られない', `T.start("${A}","${GR}"); T.lrig(0,"WXDi-D01-004"); T.lrig(1,"WX24-D4-04"); var s=T.put(1,"WX24-D4-15","signi",0); FXL.giveKw(s,"ランサー",null,1);
	T.grow(0,0,"WXDi-D01-006"); T.grow(0,2,"WXDi-D08-006".replace("D08","D01").replace("006","009")); T.put(0,"WXDi-D02-04L","lrig",1); var pc=T.put(0,"${p(2)}","ldeck"); T.ener(0,"WX24-D1-11",2); await T.use(0,pc); FXL.giveKw(s,"ランサー",null,1); return hasKw(s,"ランサー");`, r => r === false);
T('ウムル=クリアー：手札0でも1枚引く、相手は捨てた数-1', `T.start("${A}","${BK}"); T.lrig(0,"WXDi-D01-004"); T.hand(1,"WX24-D5-11",3); var u=T.grow(0,2,"${p(18)}"); T.q=[(q,s)=>s.k==="opt"?0:false]; await T.enter(u); return [S.P[0].hand.length, S.P[1].hand.length];`, r => r[0] === 1 && r[1] === 2);
T('アト=リペアー：異なるクラス7枚なければ何もしない', `T.start("${A}","${BK}"); T.lrig(0,"WXDi-D01-004"); for (var i=0;i<7;i++) T.put(0,"WX24-D5-19","trash"); var l=S.P[0].life.length; var u=T.grow(0,2,"${p(23)}"); await T.enter(u); return S.P[0].life.length-l;`, r => r === 0);
T('鈴原るる：チーム常 リフレッシュでライフが減らない', `T.start("${N}","${BK}"); T.put(0,"WXDi-D02-04L","lrig",1); T.put(0,"WXDi-D02-07LT","lrig",0); T.put(0,"WXDi-D02-10LA","lrig",2); T.put(0,"${p(41)}","signi",0); var l=S.P[0].life.length; S.P[0].deck.splice(0); T.put(0,"WX24-D5-11","trash"); checkRefresh(0); return S.P[0].life.length-l;`, r => r === 0);
T('ヒュプノス：凍結シグニをバトルでバニッシュ→捨てさせる', `T.start("${A}","${BK}"); T.lrig(0,"WXDi-D01-004"); T.lrig(1,"WX24-D5-04"); var h=T.put(0,"${p(61)}","signi",0); var f=T.put(1,"WX24-D5-11","signi",2); C(f).frozen=true; T.hand(1,"WX24-D5-11",2); S.phase="SIGNI"; await T.atk(h); return S.P[1].hand.length;`, r => r === 1);
T('ソラサー：入れ替え→デッキの一番上を下へ／ミズドケイ移動で捨てさせる', `T.start("${A}","${BK}"); T.lrig(0,"WXDi-D01-004"); T.lrig(1,"WX24-D5-04"); var m=T.put(0,"${p(59)}","signi",0); T.hand(1,"WX24-D5-11",2); var t=topOf(S.P[1].deck); var s=T.hand(0,"${p(63)}")[0]; await T.play(0,s,2); return {mz:locate(m).slot, oh:S.P[1].hand.length, bot:S.P[1].deck[0]===t};`, r => r.mz === 2 && r.oh === 1 && r.bot);
T('ホタルマル：自ターン隣+3000', `T.start("${A}","${BK}"); T.lrig(0,"WXDi-D01-004"); var h=T.put(0,"${p(53)}","signi",0), a=T.put(0,"WX24-D5-11","signi",1), b=T.put(0,"WX24-D5-11","signi",2); return [T.pw(a), T.pw(b)];`, r => r[0] === 5000 && r[1] === 2000);
T('ビュレト：常時能力でプラスされた後のパワーより低い', `T.start("${A}","${BK}"); T.lrig(0,"WXDi-D01-004"); T.lrig(1,"WX24-D5-04"); T.put(0,"${p(53)}","signi",0); var f=T.put(1,"WX24-D5-14","signi",0); T.ener(0,"WX24-D2-11",2); var b=T.hand(0,"${p(51)}")[0]; await T.play(0,b,1); return T.zone(f);`, r => r === 'ener');
T('アト=リマインド：共通クラスのシグニをエナに→エナチャージ', `T.start("${A}","${BK}"); T.lrig(0,"WXDi-D01-004"); T.lrig(1,"WX24-D5-04"); T.put(0,"WX24-D5-19","signi",0); var f=T.put(1,"WX24-D5-15","signi",0); var e=S.P[0].ener.length; var u=T.grow(0,2,"${p(21)}"); T.q=[(q,s)=>s.k==="opt"?1:s.uids.slice(0,1)]; await T.enter(u); return {z:T.zone(f), de:S.P[0].ener.length-e};`, r => r.z === 'ener' && r.de === 1);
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
