const { chromium } = require('playwright');
const fs = require('fs');
const HARN = fs.readFileSync(__dirname + '/harness.js', 'utf8');
const tests = [];
const T = (name, fn, chk) => tests.push({ name, fn, chk });
const B = 'BLUE ALT APPLI', G = 'GREEN ALT WANNA', K = 'BLACK ALT DESIRE', W = 'WHITE ALT HOPE', R = 'RED ALT AMBITION';
const D3 = n => 'WX24-D3-' + String(n).padStart(2, '0'), D4 = n => 'WX24-D4-' + String(n).padStart(2, '0'), D5 = n => 'WX24-D5-' + String(n).padStart(2, '0');







const p=n=>'WX25-P3-'+String(n).padStart(3,'0');
const base=`T.start("${K}","${B}"); T.lrig(0,"WXDi-P05-007"); T.lrig(1,"WX24-D5-04");`;
T('ホーリー・スラッシュ：場の白のシグニ1体につき《白×1》減る', `T.start("${W}","${K}"); T.lrig(0,"WX24-D1-04"); T.lrig(1,"WX24-D5-04"); T.put(0,"WX24-D1-11","signi",0); T.put(0,"WX24-D1-11","signi",1); var a=T.put(0,"${p(39)}","ldeck"); return fxDef(a).costMod(ctxFor(a), parseCost(CR(a)[COST]));`, r => r['白'] === 1 && r['無'] === 2);
T('解明の巫女 ユキ トゥルース：指定ゾーンのシグニは能力を失う（新たに出たシグニも）', `T.start("${W}","${K}"); T.lrig(0,"${p(14)}"); T.lrig(1,"WX24-D5-04"); var o=T.put(1,"WX24-D5-15","signi",0); T.q=[0,2]; await T.act(center(0),0); var a=fxLost(o); var o2=T.put(1,"WX24-D5-15","signi",1); return [a, fxLost(o2), S.P[1].truthZ.until-S.turn];`, r => r[0] === true && r[1] === false && r[2] === 1);
T('炎転攻勢：シグニによるクラッシュの代わりに対戦相手のライフをクラッシュ', `${base} S.P[0].enten=S.turn; var o=T.put(1,"WX24-D5-15","signi",0); var a=S.P[0].life.length, b=S.P[1].life.length; T.q=[false,false]; await T.run(1, async()=>{ await crashA(0,1,o); }); return [a-S.P[0].life.length, b-S.P[1].life.length];`, r => r[0] === 0 && r[1] === 1);
T('ハナレ ルミナス：アタックでクラッシュされるライフはトラッシュへ', `T.start("${K}","${B}"); T.lrig(0,"${p(32)}"); T.lrig(1,"WX24-D5-04"); await T.act(center(0),0); var t=topOf(S.P[1].life); var u=T.put(0,"WX24-D5-15","signi",0); S.phase="SIGNI"; await T.atk(u); return T.zone(t);`, r => r === 'trash');
T('ワンデイ・ポリス①：ルリグからのダメージで敗北しない', `${base} S.P[0].life.splice(0); S.P[0].oneDayL=S.turn; await T.run(1, async()=>{ await damageA(0,1,center(1)); }); return S.winner;`, r => r == null);
T('真名の姫巫女 マユ：【グロウ】でルリグデッキの＜タマ＞をセンタールリグの下に置く', `T.start("${W}","${K}"); T.lrig(0,"WX24-D1-04"); T.lrig(1,"WX24-D5-04"); var m=T.put(0,"${p(15)}","ldeck"); var t=T.put(0,"WXDi-D08-004","ldeck"); var ok=growCandidates(0,1).indexOf(m)>=0; S.phase="GROW"; T.q=[]; doGrow(0,1,m); await T.wait(); await T.run(0, async()=>{}); var st=S.P[0].lrig[1]; return [ok, topOf(st)===m, st.slice(0,-1).some(function(x){ return lrigTypes(CR(x)).indexOf('タマ')>=0 && !/マユ/.test(CR(x)[NAME]); }) && st.length >= 3];`, r => r[0] && r[1] && r[2]);
T('ツヴァイ=ドクニン：パワー0以下でバニッシュされる場合トラッシュ', `${base} T.put(0,"${p(81)}","signi",0); var d=T.put(0,"${p(104)}","signi",1); var o=T.put(1,"WX24-D5-11","signi",0); await T.enter(d); await T.run(0, async()=>{ FXL.pow(o,-9000,0); }); return T.zone(o);`, r => r === 'trash');
T('羅菌 セレビシエ：＜微菌＞の【出】のコストで捨てられたとき対戦相手のシグニは能力を失う', `T.start("${R}","${K}"); T.lrig(0,"WX24-D2-04"); T.lrig(1,"WX24-D5-04"); var o=T.put(1,"WX24-D5-15","signi",0); var h=T.hand(0,"${p(71)}",1)[0]; var a=T.put(0,"${p(77)}","signi",0); T.q=[true,[h]]; await T.enter(a); return [T.zone(h), fxLost(o)];`, r => r[0] === 'trash' && r[1] === true);
T('虚幸の冥者 ハナレ：＜毒牙＞の効果でパワーが減ったとき対戦相手は手札を捨てる', `T.start("${K}","${B}"); T.lrig(0,"${p(32)}"); T.lrig(1,"WX24-D5-04"); var o=T.put(1,"WX24-D5-15","signi",0); T.hand(1,"WX24-D5-11",2); var h=S.P[1].hand.length; var d=T.put(0,"${p(106)}","signi",0); T.ener(0,"WX24-D5-11",1); T.q=[]; await T.enter(d); return [T.pw(o), h-S.P[1].hand.length];`, r => r[1] === 1);
T('ドライ=クレオパトラ：他の＜毒牙＞で減った値だけプラス（0未満は数えない）', `T.start("${K}","${B}"); T.lrig(0,"WX24-D5-04"); T.lrig(1,"WX24-D5-04"); var cl=T.put(0,"${p(62)}","signi",0); var o=T.put(1,"WX24-D5-12","signi",0); var b=T.pw(cl), ob=T.pw(o); var d=T.put(0,"${p(106)}","signi",1); T.ener(0,"WX24-D5-11",1); await T.enter(d); return [ob, T.pw(cl)-b];`, r => r[1] === Math.min(r[0], 8000));
T('コードメイズ テント：あなたの左右のシグニゾーンの＜迷宮＞+3000', `T.start("${G}","${K}"); T.lrig(0,"WX24-D4-04"); T.lrig(1,"WX24-D5-04"); var t=T.put(0,"${p(93)}","signi",0); var m=T.put(0,"${p(66)}","signi",2); var m2=T.put(0,"${p(66)}","signi",1); return [T.pw(t)-2000, T.pw(m)-3000, T.pw(m2)-3000];`, r => r[0] === 3000 && r[1] === 3000 && r[2] === 0);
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
