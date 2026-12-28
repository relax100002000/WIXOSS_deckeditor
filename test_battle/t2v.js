const { chromium } = require('playwright');
const fs = require('fs');
const HARN = fs.readFileSync(__dirname + '/harness.js', 'utf8');
const tests = [];
const T = (name, fn, chk) => tests.push({ name, fn, chk });
const B = 'BLUE ALT APPLI', G = 'GREEN ALT WANNA', K = 'BLACK ALT DESIRE', W = 'WHITE ALT HOPE', R = 'RED ALT AMBITION';
const D3 = n => 'WX24-D3-' + String(n).padStart(2, '0'), D4 = n => 'WX24-D4-' + String(n).padStart(2, '0'), D5 = n => 'WX24-D5-' + String(n).padStart(2, '0');







const p=n=>'WX24-P1-'+String(n).padStart(3,'0');
const base=`T.start("${K}","${B}"); T.lrig(0,"WXDi-P05-007"); T.lrig(1,"WX24-D5-04");`;
T('【シュート】：バトルでバニッシュした相手はトラッシュ', `${base} var a=T.put(0,"${p(51)}","signi",0); var b=T.put(0,"${p(52)}","signi",1); FXL.giveKw(a,"シュート",null,0); var d=T.put(1,"WX24-D5-15","signi",2); S.phase="SIGNI"; T.q=[]; await T.atk(a); return T.zone(d);`, r => r === 'trash');
T('ダンプカー：赤のシグニ3体の上に【ライズ】', `T.start("${R}","${B}"); T.lrig(0,"WXDi-P05-007"); T.lrig(1,"WX24-D5-04"); var x=[0,1,2].map(z=>T.put(0,"${p(58)}","signi",z)); var u=T.put(0,"${p(43)}","hand"); var e=canPlaySigni(0,u,1); await T.play(0,u,1); return [e, T.zone(u), underOf(u).length, signiOf(0).length];`, r => r[0] === '' && r[1] === 'signi' && r[2] === 3 && r[3] === 1);
T('月日の巫女：ホープ→次にバトルでバニッシュしたシグニをアップ', `T.start("${W}","${B}"); T.lrig(0,"${p(11)}"); T.lrig(1,"WX24-D5-04"); var a=T.put(0,"${p(51)}","signi",0); var d=T.put(1,"WX24-D5-15","signi",2); await T.act(center(0),0); S.phase="SIGNI"; await T.atk(a); return [T.zone(d), C(a).down, fxLost(a)];`, r => r[0] !== 'signi' && r[1] === false && r[2] === true);
T('溶岩の波乗：手札2枚以下で【アサシン】', `${base} var g=T.put(0,"${p(58)}","signi",0); var u=T.put(0,"${p(64)}","check"); await T.run(0, async()=>{ await FX["溶岩の波乗"].use(ctxFor(u)); }); var a1=hasAssassin(g); T.hand(0,"WX24-D5-15",3); return [a1, hasAssassin(g)];`, r => r[0] === true && r[1] === false);
T('緑姫・手腕：対戦相手は中央のシグニでアタックできない', `${base} var j=T.put(0,"${p(38)}","lrig",0); await T.enter(j); var m=T.put(1,"WX24-D5-15","signi",1); var s=T.put(1,"WX24-D5-15","signi",0); return [cantAttack(m), cantAttack(s)];`, r => r[0] === true && r[1] === false);
T('鏡花炎月③：クラッシュしたライフのLBは発動しない', `${base} T.hand(0,"WX24-D5-15",3); var u=T.put(0,"${p(3)}","check"); var t=topOf(S.P[1].life); T.q=[2,3,undefined]; await T.run(0, async()=>{ await FX["鏡花炎月"].use(ctxFor(u)); }); return [S.P[1].life.length, S.P[0].hand.length];`, r => r[0] === 6 && r[1] === 0);
T('蒼魔 フルカス：効果で場からトラッシュに置かれたら1枚引く', `${base} var f=T.put(0,"${p(67)}","signi",0); var h=S.P[0].hand.length; await T.run(0, async()=>{ FXL.trash(f,null); }); return S.P[0].hand.length-h;`, r => r === 1);
T('挟界の閻魔 ウリス：レベル2以下の悪魔がトラッシュ→より高いレベルの悪魔を出す', `T.start("${K}","${B}"); T.lrig(0,"${p(15)}"); T.lrig(1,"WX24-D5-04"); var f=T.put(0,"${p(79)}","signi",0); var hi=T.put(0,"${p(82)}","trash"); await T.run(0, async()=>{ FXL.trash(f,null); }); return T.zone(hi);`, r => r === 'signi');
T('追憶浸火（リコレクト）：対象がアタックしたら《無》でバニッシュ', `${base} for (var i=0;i<4;i++) T.put(0,"${p(30)}","ltrash"); var u=T.put(0,"${p(4)}","check"); var d=T.put(1,"WX24-D5-15","signi",0); T.ener(0,"WX24-D5-15",2); S.tp=1; T.q=[[],undefined]; await T.run(0, async()=>{ await FX["追憶浸火"].use(ctxFor(u)); }); S.phase="SIGNI"; await T.atk(d); return T.zone(d);`, r => r !== 'signi');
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
