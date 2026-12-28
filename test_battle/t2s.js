const { chromium } = require('playwright');
const fs = require('fs');
const HARN = fs.readFileSync(__dirname + '/harness.js', 'utf8');
const tests = [];
const T = (name, fn, chk) => tests.push({ name, fn, chk });
const B = 'BLUE ALT APPLI', G = 'GREEN ALT WANNA', K = 'BLACK ALT DESIRE', W = 'WHITE ALT HOPE', R = 'RED ALT AMBITION';
const D3 = n => 'WX24-D3-' + String(n).padStart(2, '0'), D4 = n => 'WX24-D4-' + String(n).padStart(2, '0'), D5 = n => 'WX24-D5-' + String(n).padStart(2, '0');







const A='ANCIENT SURPRISE', BK='BLACK ALT DESIRE';
const p=n=>'WXDi-CP02-'+String(n).padStart(3,'0');
const base=`T.start("${A}","${BK}"); T.lrig(0,"WXDi-P05-007"); T.lrig(1,"WX24-D5-04");`;
T('連邦生徒会：公開した生徒との絆を獲得し、使用記録', `${base} var u=T.put(0,"${p(5)}","check"); var x=T.put(0,"${p(51)}","deck"); await T.run(0, async()=>{ await FX["連邦生徒会"].use(ctxFor(u)); }); return [hasBond(0,"歌住サクラコ"), T.zone(x)];`, r => r[0] === true && r[1] === 'hand');
T('ペロロ人形：対戦相手のアタックはペロロのゾーンへ、ダメージなし', `T.start("${BK}","${A}"); T.lrig(0,"WXDi-P05-007"); T.lrig(1,"WXDi-P05-007"); var pe=T.put(1,"${p("TK01A")}","signi",0); var at=T.put(0,"WX24-D5-15","signi",0); S.phase="SIGNI"; var lf=S.P[1].life.length; T.q=[true]; attackSigni(at); for (var w=0; w<200 && FXBUSY; w++) await new Promise(r=>setTimeout(r,20)); return [lf-S.P[1].life.length, T.zone(pe)];`, r => r[0] === 0 && r[1] === 'signi');
T('早瀬ユウカ：対戦相手の効果で＜ブルアカ＞が離れる代わりに手札2枚', `T.start("${BK}","${A}"); T.lrig(0,"WX24-D5-04"); T.lrig(1,"WXDi-P05-007"); var y=T.put(1,"${p(56)}","signi",0); var x=T.put(1,"${p(51)}","signi",1); T.hand(1,"WX24-D5-15",2); T.q=[true]; await T.run(0, async()=>{ FXL.bounce(x); }); return [T.zone(x), fxLost(y), S.P[1].hand.length];`, r => r[0] === 'signi' && r[1] === true && r[2] === 0);
T('絆常：パワー+4000', `${base} var k=T.put(0,"${p(69)}","signi",0); var a=T.pw(k); gainBondName(0,"杏山カズサ"); return T.pw(k)-a;`, r => r === 4000);
T('浦和ハナコ L2：あなたのシグニ+5000', `${base} var s=T.put(0,"WX24-D5-15","signi",0); var a=T.pw(s); var h=T.put(0,"${p(26)}","lrig",0); addMod(h,{k:"hanako",exp:S.turn}); return T.pw(s)-a;`, r => r === 5000);
T('ワカモ：ルリグアタックステップ開始時にクラッシュ', `${base} S.P[0].wakamo=S.turn; gainPA(0,"wakamo"); var lf=S.P[1].life.length; S.phase="SIGNI"; T.q=[false]; await T.phase("LRIG"); return lf-S.P[1].life.length;`, r => r === 1);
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
