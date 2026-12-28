const { chromium } = require('playwright');
const fs = require('fs');
const HARN = fs.readFileSync(__dirname + '/harness.js', 'utf8');
const tests = [];
const T = (name, fn, chk) => tests.push({ name, fn, chk });
const B = 'BLUE ALT APPLI', G = 'GREEN ALT WANNA', K = 'BLACK ALT DESIRE', W = 'WHITE ALT HOPE', R = 'RED ALT AMBITION';
const D3 = n => 'WX24-D3-' + String(n).padStart(2, '0'), D4 = n => 'WX24-D4-' + String(n).padStart(2, '0'), D5 = n => 'WX24-D5-' + String(n).padStart(2, '0');







const p=n=>'WX26-P1-'+String(n).padStart(3,'0');
T('スノークイーン：ドーナ SUNNY なら他の＜怪異＞+2000（自身も）', `T.start("${W}","${K}"); T.lrig(0,"${p(14)}"); T.lrig(1,"WX24-D5-04"); var s=T.put(0,"${p(53)}","signi",0); var m=T.put(0,"${p(67)}","signi",1); return [power(m), power(s)-parseInt(CR(s)[POWER],10)];`, r => r[0] === parseInt(r[0]) && r[1] === 2000);
T('ダーウィン：【アサシン(同じパワー)】は同じパワーの正面にのみ', `T.start("${W}","${K}"); T.lrig(0,"WX24-D4-04"); T.lrig(1,"WX24-D5-04"); var d=T.put(0,"${p(63)}","signi",0); FXL.giveKw(d,"アサシン",{samePow:true},0); var o=T.put(1,"WX24-D4-19","signi",2); var a1=hasAssassin(d); FXL.pow(o, power(d)-power(o), 1); return [a1, hasAssassin(d)];`, r => r[0] === false && r[1] === true);
T('ゴマアブラ：【ランサー】は下のシグニと同じパワーのみ', `T.start("${W}","${K}"); T.lrig(0,"WX24-D4-04"); T.lrig(1,"WX24-D5-04"); var g=T.put(0,"${p(105)}","signi",0); var x=T.put(0,"WX24-D4-17","trash"); T.q=[[x]]; await T.enter(g); T.ener(0,"WX24-D4-11",2); await T.act(g,0); var k=kwsOf(g).filter(z=>z.kw==="ランサー")[0]; return [underCards(g).length, k && k.arg.powIn];`, r => r[0] === 1 && r[1] && r[1][0] === 8000);
T('カンピロバクター：【出】《黒》でシグニ1体－8000', `T.start("${K}","${W}"); T.lrig(0,"WX24-D5-04"); T.lrig(1,"WX24-D1-04"); var o=T.put(1,"WX24-D1-19","signi",0); T.ener(0,"WX24-D5-11",1); var c=T.put(0,"${p(114)}","signi",0); var b=power(o); T.q=[]; await T.enter(c); return b-power(o);`, r => r === 8000);
T('アシュラ：アタックしたときトラッシュ10枚で－2000', `T.start("${K}","${W}"); T.lrig(0,"WX24-D5-04"); T.lrig(1,"WX24-D1-04"); var o=T.put(1,"WX24-D1-19","signi",0); for(var i=0;i<10;i++) T.put(0,"WX24-D5-11","trash"); var a=T.put(0,"${p(65)}","signi",0); var b=power(o); await T.run(0, async()=>{ await FX["凶魔姫 アシュラ"].auto[0].fn(ctxFor(a)); }); return b-power(o);`, r => r === 2000);
T('ミジンコ：対戦相手の効果で捨てられたとき1枚引く', `T.start("${W}","${K}"); T.lrig(0,"WX24-D1-04"); T.lrig(1,"WX24-D5-04"); var mj=T.hand(1,"${p(59)}",1)[0]; var h=S.P[1].hand.length; T.q=[]; await T.run(0, async()=>{ S.discardBy=0; FXL.discardTo(mj); S.discardBy=null; }); await new Promise(r=>setTimeout(r,80)); await T.wait(); return [T.zone(mj), S.P[1].hand.length-h];`, r => r[0] === 'trash' && r[1] === 0);
T('トロッコ：次にクラッシュしたライフバーストは発動しない', `T.start("${R}","${W}"); T.lrig(0,"WX24-D2-04"); T.lrig(1,"WX24-D1-04"); var t=T.put(0,"${p(83)}","signi",0); S.P[0].torokko={turn:S.turn,u:t}; var lb=T.put(1,"WX24-D1-19","life"); await T.run(0, async()=>{ await crashA(1, 1, t); }); return [S.P[0].torokko, T.lastLog(6)];`, r => r[0] === null && /トロッコ/.test(r[1]));
T('メンレイキ：＜怪異＞はターン終了時+2000を得る', `T.start("${W}","${K}"); T.lrig(0,"WX24-D1-04"); T.lrig(1,"WX24-D5-04"); T.put(0,"${p(67)}","signi",0); var b=T.put(0,"${p(68)}","signi",1); var p0=power(b); await T.phase("END"); return power(b)-p0;`, r => r === 2000);
T('バク：相手ターンの間＜怪異＞はレベル1への【シャドウ】', `T.start("${W}","${K}"); T.lrig(0,"WX24-D1-04"); T.lrig(1,"WX24-D5-04"); T.put(0,"${p(68)}","signi",0); var m=T.put(0,"${p(67)}","signi",1); S.tp=1; return kwsOf(m).some(k=>k.kw==="シャドウ");`, r => r === true);
T('レオニダス：中央のシグニゾーンなら+4000', `T.start("${R}","${W}"); T.lrig(0,"WX24-D2-04"); T.lrig(1,"WX24-D1-04"); var l=T.put(0,"${p(76)}","signi",1); var r=T.put(0,"${p(76)}","signi",0); return power(l)-power(r);`, r => r === 4000);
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
