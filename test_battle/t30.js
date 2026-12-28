const { chromium } = require('playwright');
const fs = require('fs');
const HARN = fs.readFileSync(__dirname + '/harness.js', 'utf8');
const tests = [];
const T = (name, fn, chk) => tests.push({ name, fn, chk });
const B = 'BLUE ALT APPLI', G = 'GREEN ALT WANNA', K = 'BLACK ALT DESIRE', W = 'WHITE ALT HOPE', R = 'RED ALT AMBITION';
const D3 = n => 'WX24-D3-' + String(n).padStart(2, '0'), D4 = n => 'WX24-D4-' + String(n).padStart(2, '0'), D5 = n => 'WX24-D5-' + String(n).padStart(2, '0');







const p=n=>'WX25-CP1-'+String(n).padStart(3,'0');
const base=`T.start("${K}","${B}"); T.lrig(0,"WXDi-P05-007"); T.lrig(1,"WX24-D5-04");`;
T('括號付き名：浦和ハナコ(水着)は専用の効果、一之瀬アスナは従来どおり', `${base} var h=T.put(0,"WXDi-CP02-027","hand"); var a=T.put(0,"WXDi-CP02-031","hand"); return [fxName(h), (fxDef(h).enter||[]).length, fxName(a)];`, r => r[0] === '浦和ハナコ(水着)' && r[1] === 3 && r[2] === '一之瀬アスナ');
T('鰐渕アカリ(正月)：《給食推進車両》を下に置くとレベル+1・パワー+10000', `${base} var u=T.put(0,"${p(83)}","signi",0); T.hand(0,"${p(50)}",1); T.q=[]; await T.act(u,0); var un=underCards(u); return [un.length, un.length&&C(un[0]).isCraft, curLv(u), T.pw(u)];`, r => r[0] === 1 && r[1] === true && r[2] === 2 && r[3] === 12000);
T('鰐渕アカリ(正月)：センタールリグがレベル1ならルール処理でトラッシュ、車両は除外', `T.start("${K}","${B}"); T.lrig(0,"WX24-D5-02"); T.lrig(1,"WX24-D5-04"); var lv=centerLv(0); var u=T.put(0,"${p(83)}","signi",0); T.hand(0,"${p(50)}",1); T.q=[]; await T.act(u,0); return [lv, T.zone(u), (S.P[0].removed||[]).some(function(x){ return CR(x)[NAME]==="給食推進車両"; })];`, r => r[0] === 1 && r[1] === 'trash' && r[2] === true);
T('鰐渕アカリ(正月)：レベル変動でリミットを超えたらルール処理でトラッシュ', `${base} var lim=limitOf(0); var u=T.put(0,"${p(83)}","signi",0); var x=T.put(0,"${p(40)}","signi",1); var need=lim-1-3; var y=T.put(0, need>=3?"${p(40)}":need===2?"${p(81)}":"${p(72)}","signi",2); var s0=fieldLvSum(0,-1); T.hand(0,"${p(50)}",1); T.q=[]; await T.act(u,0); return [lim, s0, T.zone(u), T.zone(x)];`, r => r[1] === r[0] && r[2] === 'trash' && r[3] === 'signi');
T('鬼方カヨコ(ドレス)：【アサシン(パワー5000以下)】', `${base} var o=T.put(1,"WX24-D5-15","signi",2); var o2=T.put(1,"WX24-D5-15","signi",1); var k=T.put(0,"${p(90)}","signi",0); T.put(0,"${p(50)}","signi",2); T.ener(0,"WX24-D5-15",1); T.q=[(p,sp)=>sp.k==="pay"?S.P[0].ener.slice(0,1):window.__defAsk(p,sp)]; await T.enter(k); var f=frontOf(k); var a=hasAssassin(k); FXL.pow(f,-5000,0); return [a, hasAssassin(k)];`, r => r[0] === false && r[1] === true);
T('天童アリス(メイド)：＜ブルアカ＞2枚捨て《青》でデッキの一番下', `T.start("${B}","${K}"); T.lrig(0,"WXDi-P05-007"); T.lrig(1,"WX24-D5-04"); var u=T.put(0,"${p(41)}","signi",0); var o=T.put(1,"WX24-D5-15","signi",0); T.hand(0,"${p(50)}",2); T.ener(0,"WX24-D3-11",1); T.q=[(p,sp)=>sp.k==="yn"?true:window.__defAsk(p,sp),(p,sp)=>sp.k==="yn"?true:window.__defAsk(p,sp),(p,sp)=>sp.k==="yn"?true:window.__defAsk(p,sp),(p,sp)=>sp.k==="yn"?true:window.__defAsk(p,sp),(p,sp)=>sp.k==="yn"?true:window.__defAsk(p,sp)]; await T.run(0, async()=>{ fire("atkStart",{p:0}); }); return T.zone(o);`, r => r === 'deck');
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
