const { chromium } = require('playwright');
const fs = require('fs');
const HARN = fs.readFileSync(__dirname + '/harness.js', 'utf8');
const tests = [];
const T = (name, fn, chk) => tests.push({ name, fn, chk });
const B = 'BLUE ALT APPLI', G = 'GREEN ALT WANNA', K = 'BLACK ALT DESIRE', W = 'WHITE ALT HOPE', R = 'RED ALT AMBITION';
const D3 = n => 'WX24-D3-' + String(n).padStart(2, '0'), D4 = n => 'WX24-D4-' + String(n).padStart(2, '0'), D5 = n => 'WX24-D5-' + String(n).padStart(2, '0');







const A='ANCIENT SURPRISE', BK='BLACK ALT DESIRE';
const p=n=>'WXDi-CP01-'+String(n).padStart(3,'0');
const base=`T.start("${A}","${BK}"); T.lrig(0,"WXDi-P05-007"); T.lrig(1,"WX24-D5-04");`;
T('コラボライバー：呼んでコラボ（とこ）', `${base} var l=T.put(0,"${p(7)}","lrig",1); await T.run(0, async()=>{ await FX["【センター】とこ レベル3'"].enter(ctxFor(l)); }); var n=S.P[0].livers; var s=T.put(1,"WX24-D5-15","signi",0); var b=T.pw(s); await T.act(l,0); return [n, S.P[0].livers, T.zone(s)];`, r => r[0] === 2 && r[1] === 1 && r[2] === 'ener');
T('リレーピース使用でMoon Light Nightの条件', `${base} var a=T.put(0,"${p(1)}","ldeck"); [0,2].forEach(z=>T.put(0,"WX24-D5-04","lrig",z)); var m=T.put(0,"${p(2)}","ldeck"); var c1=FX["世怜音女学院 Moon Light Night"].useCond(ctxFor(m)); S.P[0].relayUsed=true; return [c1, FX["世怜音女学院 Moon Light Night"].useCond(ctxFor(m))];`, r => r[0] === false);
T('フレン：《フレン・スラッシュ》の使用コスト－《無》×3', `${base} T.put(0,"${p(27)}","signi",0); return contList().filter(e=>e.t==="spellDisc").map(e=>e.name+e.v);`, r => r[0] === 'フレン・スラッシュ3');
T('レイン・パターソン：対戦相手のターン、代わりにバニッシュ', `T.start("${BK}","${A}"); T.lrig(0,"WX24-D5-04"); T.lrig(1,"WXDi-P05-007"); var x=T.put(1,"WX24-D5-15","signi",0); var r=T.put(1,"${p(32)}","signi",1); T.q=[true]; await T.run(0, async()=>{ FXL.banish(x,null); }); return [T.zone(x), T.zone(r)];`, r => r[0] === 'signi' && r[1] === 'ener');
T('隠蔽：アタックでクラッシュされる代わりにデッキ5枚トラッシュ', `${base} var l=T.put(0,"${p(23)}","lrig",0); addMod(l,{k:"inpei",exp:S.turn}); var s=T.put(1,"WX24-D5-15","signi",0); var lf=S.P[0].life.length, tr=S.P[0].trash.length; T.q=[true]; await T.run(1, async()=>{ S.atkDmg=true; try { await damageA(0,1,s); } finally { S.atkDmg=false; } }); return [lf-S.P[0].life.length, S.P[0].trash.length-tr];`, r => r[0] === 0 && r[1] === 5);
T('健屋花那：対戦相手のレベル2以下の効果でバニッシュされない', `T.start("${BK}","${A}"); T.lrig(0,"WX24-D5-04"); T.lrig(1,"WXDi-P05-007"); var x=T.put(1,"WX24-D5-15","signi",0); addMod(x,{k:"noBanLow",exp:S.turn}); var src=T.put(0,"${p(33)}","signi",0); await T.run(0, async()=>{ FXL.banish(x,src); }); return T.zone(x);`, r => r === 'signi');
T('町田ちま：一番下がバーチャルなら+5000', `${base} var u=T.put(0,"${p(33)}","signi",0); var b=T.put(0,"${p(45)}","deck"); S.P[0].deck.unshift(S.P[0].deck.pop()); var w=T.pw(u); await T.run(0, async()=>{ await FX["コード2434 町田ちま"].enter(ctxFor(u)); }); return T.pw(u)-w;`, r => r === 5000);
T('リゼ：《無》とコラボライバーでガード', `${base} var l=T.put(1,"${p(5)}","lrig",1); S.P[1].livers=1; T.ener(1,"WX24-D5-15",2); var a=center(0); var lf=S.P[1].life.length; T.q=[0]; attackLrig(a); for (var w=0; w<200 && FXBUSY; w++) await new Promise(r=>setTimeout(r,20)); return [S.P[1].livers, lf-S.P[1].life.length];`, r => r[0] === 0 && r[1] === 0);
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
