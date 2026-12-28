const { chromium } = require('playwright');
const fs = require('fs');
const HARN = fs.readFileSync(__dirname + '/harness.js', 'utf8');
const tests = [];
const T = (name, fn, chk) => tests.push({ name, fn, chk });
const B = 'BLUE ALT APPLI', G = 'GREEN ALT WANNA', K = 'BLACK ALT DESIRE', W = 'WHITE ALT HOPE', R = 'RED ALT AMBITION';
const D3 = n => 'WX24-D3-' + String(n).padStart(2, '0'), D4 = n => 'WX24-D4-' + String(n).padStart(2, '0'), D5 = n => 'WX24-D5-' + String(n).padStart(2, '0');







const p=n=>'WX26-P2-'+String(n).padStart(3,'0');
T('闇夜宴灯②：アタックの間ライフクロスは合計2枚までしかクラッシュされない', `T.start("${R}","${W}"); T.lrig(0,"WX24-D2-04"); T.lrig(1,"WX24-D1-04"); S.P[0].crashCap={turn:S.turn,n:2}; S.phase="SIGNI"; var l=S.P[0].life.length; T.q=[]; await T.run(1, async()=>{ await crashA(0, 3, center(1)); }); return l-S.P[0].life.length;`, r => r === 2);
T('花丸満点②：次とその次のアタックを無効', `T.start("${G}","${W}"); T.lrig(0,"WX24-D4-04"); T.lrig(1,"WX24-D1-04"); var a=T.put(1,"WX24-D1-19","signi",0); S.P[0].hanamaru={turn:S.turn,n:2}; var r=[]; for (var i=0;i<3;i++) r.push(await atkNegated(a)); return r;`, r => r[0] === true && r[1] === true && r[2] === false);
T('陽炎の調 ゆきめ プレディクト：宣言したシグニは後から出ても能力を失う', `T.start("${W}","${K}"); T.lrig(0,"${p(15)}"); T.lrig(1,"WX24-D5-04"); var o=T.put(1,"WX24-D5-15","signi",0); var nmx=fullName(CR(o)); T.q=[(pp,sp)=>sp.k==="name"?nmx:undefined]; await T.act(center(0),0); var o2=T.put(1,"WX24-D5-15","signi",1); return [fxLost(o), fxLost(o2)];`, r => r[0] === true && r[1] === true);
T('聖将 リュウビ：宣言したカード名のシグニの対象にならない（＜武勇＞）', `T.start("${W}","${K}"); T.lrig(0,"WX24-D1-04"); T.lrig(1,"WX24-D5-04"); var b=T.put(0,"${p(67)}","signi",0); var o=T.put(1,"WX24-D5-15","signi",0); var nmx=fullName(CR(o)); T.q=[(pp,sp)=>sp.k==="name"?nmx:undefined]; await T.phase("END"); return [canTarget(o,b), S.P[0].shadowNames && S.P[0].shadowNames.length];`, r => r[0] === false && r[1] === 1);
T('紅将姫 アーサー：相手ターン、場を離れる代わりに下のカードをトラッシュ', `T.start("${R}","${K}"); T.lrig(0,"WX24-D2-04"); T.lrig(1,"WX24-D5-04"); T.put(0,"${p(57)}","signi",0); var s=T.put(0,"WX24-D2-19","signi",1); var un=T.put(0,"WX24-D2-11","signi",1); var st=S.P[0].signi[1]; st.splice(st.indexOf(un),1); st.unshift(un); S.tp=1; T.q=[true]; await T.run(1, async()=>{ FXL.banish(s, center(1)); }); return [T.zone(s), T.zone(un)];`, r => r[0] === 'signi' && r[1] === 'trash');
T('蒼天姫 ポセイドナ：リワト＝トレがいれば下のLv2以下＜天使＞の能力を得る', `T.start("${W}","${K}"); T.lrig(0,"${p(35)}"); T.lrig(1,"WX24-D5-04"); var po=T.put(0,"${p(60)}","signi",0); var x=T.put(0,"${p(97)}","trash"); T.q=[[x]]; await T.enter(po); return [underCards(po).length, gainedOf(po).some(k=>k.indexOf("inh~")===0)];`, r => r[0] === 1 && r[1] === true);
T('コードアクセル ブルドーザー：ライフ0ならバリアで置き換えられない', `T.start("${R}","${W}"); T.lrig(0,"WX24-D2-04"); T.lrig(1,"WX24-D1-04"); var b=T.put(0,"${p(58)}","signi",0); S.P[1].life.slice().forEach(u=>moveTo(u,{p:1,zone:"trash"})); S.P[1].sBarrier=1; await T.run(0, async()=>{ await damageA(1, 1, b); }); return [S.winner, S.P[1].sBarrier];`, r => r[0] === 0 && r[1] === 1);
T('羅星姫 Gインパクト：カーニバル TF、エナのレベル1シグニ3枚→6000以下をバニッシュ', `T.start("${R}","${W}"); T.lrig(0,"${p(19)}"); T.lrig(1,"WX24-D1-04"); var g=T.put(0,"${p(55)}","signi",0); T.ener(0,"WX24-D2-11",3); var o1=T.put(1,"WX24-D1-15","signi",0); var o2=T.put(1,"WX24-D1-11","signi",1); T.q=[]; await T.run(0, async()=>{ await FX["羅星姫 Gインパクト"].auto[0].fn(ctxFor(g)); }); return [T.zone(o1), T.zone(o2)];`, r => r[0] === 'signi' && r[1] === 'ener');
T('マルチ・エンハンス：エナゾーンのカードは【マルチエナ】', `T.start("${W}","${K}"); T.lrig(0,"WX24-D1-04"); T.lrig(1,"WX24-D5-04"); T.ener(0,"WX24-D1-11",1); var a=T.put(0,"${p(47)}","ldeck"); T.q=[]; await T.use(0,a); await new Promise(r=>setTimeout(r,80)); await T.wait(); T.ener(0,"WX24-D1-12",1); var e2=S.P[0].ener[S.P[0].ener.length-1]; return [enerInfo(e2).multi, !!S.P[0].limitUpper];`, r => r[0] === true && r[1] === true);
T('ブレード・ワールド エクシード2：能力を失った後も2回目のアタックで発動', `T.start("${W}","${K}"); T.lrig(0,"WX24-D1-04"); T.lrig(1,"WX24-D5-04"); var ce=center(0); FXL.gain(ce,"p2bladeUp#1",0); var n=0; for (var i=0;i<3;i++) { C(ce).down=true; await T.run(0, async()=>{ fire("attack",{u:ce,p:0,lrig:true}); }); if (!C(ce).down) n++; } return n;`, r => r === 2);
T('羅菌姫 エボラス：アタックフェイズ中、正面のシグニはバニッシュでトラッシュ', `T.start("${K}","${W}"); T.lrig(0,"WX24-D5-04"); T.lrig(1,"WX24-D1-04"); T.put(0,"${p(66)}","signi",0); var o=T.put(1,"WX24-D1-19","signi",2); S.phase="SIGNI"; await T.run(0, async()=>{ FXL.banish(o, null); }); return T.zone(o);`, r => r === 'trash');
T('暗躍の喫茶：トラッシュではレベル1のシグニとして扱える（羅星 ガリレオ）', `T.start("${R}","${W}"); T.lrig(0,"WX24-D2-04"); T.lrig(1,"WX24-D1-04"); var k=T.put(0,"${p(84)}","trash"); return lv1Ref(0,k);`, r => r === true);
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
