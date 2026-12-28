const { chromium } = require('playwright');
const fs = require('fs');
const HARN = fs.readFileSync(__dirname + '/harness.js', 'utf8');
const tests = [];
const T = (name, fn, chk) => tests.push({ name, fn, chk });
const B = 'BLUE ALT APPLI', G = 'GREEN ALT WANNA', K = 'BLACK ALT DESIRE', W = 'WHITE ALT HOPE', R = 'RED ALT AMBITION';
const D3 = n => 'WX24-D3-' + String(n).padStart(2, '0'), D4 = n => 'WX24-D4-' + String(n).padStart(2, '0'), D5 = n => 'WX24-D5-' + String(n).padStart(2, '0');







const p=n=>'WX24-P3-'+String(n).padStart(3,'0');
const base=`T.start("${K}","${B}"); T.lrig(0,"WXDi-P05-007"); T.lrig(1,"WX24-D5-04");`;
T('【マジックボックス】：設置→ファイヤートーチ②で開けてバニッシュ', `T.start("${R}","${B}"); T.lrig(0,"WXDi-P05-007"); T.lrig(1,"WX24-D5-04"); var f=T.put(0,"${p(66)}","signi",0); var m=T.put(0,"WX24-D5-15","deck"); T.q=[0]; await T.run(0, async()=>{ await setMB(0,m); }); var a=mbAt(0,0)===m; var d=T.put(1,"WX24-P3-059","signi",1); T.q=[1,[d],true]; S.phase="SIGNI"; await T.atk(f); return [a, mbAt(0,0), T.zone(m), T.zone(d)];`, r => r[0] === true && r[1] == null && r[2] === 'trash' && r[3] !== 'signi');
T('ちより 第三章：＜トリック＞の【マジックボックス】を表向きにしてシグニに', `T.start("${R}","${B}"); T.lrig(0,"${p(18)}"); T.lrig(1,"WX24-D5-04"); var m=T.put(0,"${p(67)}","deck"); T.q=[1]; await T.run(0, async()=>{ await setMB(0,m); }); T.q=[]; await T.run(0, async()=>{ fire("mainStart",{p:0}); }); return T.zone(m);`, r => r === 'signi');
T('勇気爆熱：リミット+1、手札3枚以下でルリグからダメージを受けない', `T.start("${R}","${B}"); T.lrig(0,"WXDi-P05-007"); T.lrig(1,"WX24-D5-04"); var a=limitOf(0); var u=T.put(0,"${p(3)}","check"); await T.run(0, async()=>{ await FX["勇気爆熱"].use(ctxFor(u)); }); var b=limitOf(0); var L=S.P[0].life.length; await T.run(1, async()=>{ await damageA(0,1,center(1)); }); return [b-a, S.P[0].life.length===L, actsOf(center(0)).some(x=>x===PACT.yuukiAct)];`, r => r[0] === 1 && r[1] === true && r[2] === true);
T('ブルー・オーバードライブ：ダメージの代わりに手札を捨てる', `T.start("${B}","${K}"); T.lrig(0,"WXDi-P05-007"); T.lrig(1,"WX24-D5-04"); var u=T.put(0,"${p(5)}","check"); await T.run(0, async()=>{ await FX["ブルー・オーバードライブ"].use(ctxFor(u)); }); T.hand(0,"WX24-D5-15",1); var L=S.P[0].life.length; T.q=[true]; await T.run(1, async()=>{ await damageA(0,1,null); }); return [S.P[0].life.length===L, S.P[0].hand.length, modsOf(center(0),"blueOD").length];`, r => r[0] === true && r[1] === 0 && r[2] === 0);
T('ダーク・ブルーム：リフレッシュでライフがトラッシュに行かない', `${base} var u=T.put(0,"${p(9)}","check"); await T.run(0, async()=>{ await FX["ダーク・ブルーム"].use(ctxFor(u)); }); var L=S.P[0].life.length; S.P[0].trash=S.P[0].deck.splice(0); checkRefresh(0); return [S.P[0].life.length===L, modsOf(center(0),"darkBloom").length];`, r => r[0] === true && r[1] === 0);
T('リメンバー・ミー：《ガード》を捨ててコスト軽減', `T.start("${W}","${B}"); T.lrig(0,"WXDi-P05-007"); T.lrig(1,"WX24-D5-04"); var w=T.put(0,"${p(2)}","ldeck"); var g=T.put(0,"WX24-D1-23","hand"); T.ener(0,"WX24-D1-11",3); for (var i=0;i<4;i++) T.put(0,"WX24-P1-018","ltrash"); var o=T.put(1,"WX24-D5-15","signi",0); S.phase="ARTS1"; T.q=[[g]]; await T.use(0,w); await new Promise(r=>setTimeout(r,80)); await T.wait(); return [T.zone(w), cantAttack(o)];`, r => r[0] === 'ltrash' && r[1] === true);
T('アストロジ：次の対戦相手のアタックフェイズ、そのレベルのシグニはアタックできない', `T.start("${W}","${B}"); T.lrig(0,"${p(14)}"); T.lrig(1,"WX24-D5-04"); T.put(0,"WX24-D5-15","deck"); await T.act(center(0),0); var lv=lvOf(CR(S.P[0].astro)); var o=T.put(1,"WX24-D5-15","signi",0); S.turn++; S.tp=1; await T.run(1, async()=>{ fire("atkStart",{p:1}); }); return [T.zone(o), cantAttack(o), lv];`, r => r[1] === true);
T('ママ勇者：バニッシュするとレベル+1、パワー+5000', `T.start("${R}","${B}"); T.lrig(0,"${p(18)}"); T.lrig(1,"WX24-D5-04"); await T.act(center(0),0); var z=signiOf(0)[0]; var a=T.pw(z); var d=T.put(1,"WX24-D5-15","signi",2-locate(z).slot); S.phase="SIGNI"; await T.atk(z); return [T.zone(d), curLv(z), T.pw(z)-a];`, r => r[1] === 2 && r[2] === 5000);
T('リクエスト：LBを持たないカードもライフバースト', `${base} S.P[0].request=S.turn+1; var t=T.put(0,"WX24-D5-15","life"); var h=S.P[0].hand.length; T.q=[true,true]; await T.run(1, async()=>{ await crashA(0,1,null); }); return S.P[0].hand.length-h;`, r => r >= 1);
T('栄耀栄華：対戦相手の効果でトラッシュに置かれたカードを手札に', `T.start("${G}","${B}"); T.lrig(0,"WXDi-P05-007"); T.lrig(1,"WX24-D5-04"); var u=T.put(0,"${p(7)}","check"); await T.run(0, async()=>{ await FX["栄耀栄華"].use(ctxFor(u)); }); var x=T.put(0,"WX24-D5-15","hand"); S.tp=1; T.q=[[x],true,0]; await T.run(1, async()=>{ await oppDiscardG({p:1,o:0},1); }); return T.zone(x);`, r => r === 'hand');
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
