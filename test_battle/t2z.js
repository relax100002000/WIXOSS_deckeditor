const { chromium } = require('playwright');
const fs = require('fs');
const HARN = fs.readFileSync(__dirname + '/harness.js', 'utf8');
const tests = [];
const T = (name, fn, chk) => tests.push({ name, fn, chk });
const B = 'BLUE ALT APPLI', G = 'GREEN ALT WANNA', K = 'BLACK ALT DESIRE', W = 'WHITE ALT HOPE', R = 'RED ALT AMBITION';
const D3 = n => 'WX24-D3-' + String(n).padStart(2, '0'), D4 = n => 'WX24-D4-' + String(n).padStart(2, '0'), D5 = n => 'WX24-D5-' + String(n).padStart(2, '0');







const p=n=>'WX25-CP1-'+String(n).padStart(3,'0');
const base=`T.start("${K}","${B}"); T.lrig(0,"WXDi-P05-007"); T.lrig(1,"WX24-D5-04");`;
T('秤アツコ：対戦相手の効果で離れる代わりに《白》でダウン', `T.start("${W}","${K}"); T.lrig(0,"WXDi-P05-007"); T.lrig(1,"WX24-D5-04"); var a=T.put(0,"${p(39)}","signi",0); var b=T.put(0,"${p(50)}","signi",1); T.ener(0,"WX24-D1-11",1); T.q=[true]; await T.run(1, async()=>{ FXL.bounce(b); }); return [T.zone(b), C(b).down];`, r => r[0] === 'signi' && r[1] === true);
T('白洲アズサ(水着)【絆出】：対戦相手のシグニは【常】能力を失う', `${base} var o=T.put(1,"WX24-P4-077","signi",0); T.ener(1,"WX24-P4-080",1); var a=T.pw(o); gainBondName(0,"白洲アズサ(水着)"); var z=T.put(0,"${p(38)}","signi",0); await T.enter(z); return [a-T.pw(o)];`, r => r[0] === 5000);
T('ニンジン作戦の後に（リコレクト）：エナに置かれる代わりにデッキの一番下', `${base} for (var i=0;i<4;i++) T.put(0,"WX24-P1-030","ltrash"); var o=T.put(1,"WX24-D5-15","signi",0); var u=T.put(0,"${p(3)}","check"); T.q=[[],[]]; await T.run(0, async()=>{ await FX["ニンジン作戦の後に"].use(ctxFor(u)); FXL.banish(o,null); }); return [T.zone(o), C(o).frozen];`, r => r[0] === 'deck');
T('月雪ミヤコ：次の対戦相手のターン、ルリグの【起】能力を使用できない', `T.start("${B}","${K}"); T.lrig(0,"${p(16)}"); T.lrig(1,"WX24-P2-022"); await T.act(center(0),0); S.turn++; S.tp=1; S.phase="MAIN"; return usableActs(center(1)).length;`, r => r === 0);
T('栗村アイリ：次の対戦相手のターン、中央のシグニは《無》が必要', `${base} var a=T.put(0,"${p(50)}","signi",0); T.put(0,"${p(51)}","signi",1); S.phase="SIGNI"; await T.atk(a); var m=T.put(1,"WX24-D5-15","signi",1); S.turn++; return atkTaxOf(m);`, r => r === 1);
T('佐城トモエ：対象のシグニは対戦相手にダメージを与えない', `${base} var x=T.put(0,"${p(51)}","signi",0); var t=T.put(0,"${p(74)}","signi",1); T.q=[[x]]; await T.enter(t); var L=S.P[1].life.length; S.phase="SIGNI"; await T.atk(x); return S.P[1].life.length===L;`, r => r === true);
T('丹花イブキ：対象のシグニの効果によるマイナスは2倍', `${base} T.hand(0,"${p(50)}",2); var x=T.put(0,"${p(84)}","signi",0); var i=T.put(0,"${p(89)}","signi",1); T.q=[S.P[0].hand.slice(-2),[x]]; await T.enter(i); var o=T.put(1,"WX24-D5-15","signi",0); var a=T.pw(o); await T.run(0, async()=>{ S.fxSrc=x; FXL.pow(o,-2000,0); S.fxSrc=null; }); return [a-T.pw(o), T.lastLog(12)];`, r => r[0] === 4000);
T('勘解由小路ユカリ：エナ3枚以上トラッシュで対戦相手のライフをエナへ', `T.start("${G}","${K}"); T.lrig(0,"${p(20)}"); T.lrig(1,"WX24-D5-04"); T.ener(0,"WX24-D5-15",3); var L=S.P[1].life.length; await T.act(center(0),0); return [L-S.P[1].life.length, S.P[0].ener.length];`, r => r[0] === 1 && r[1] === 0);
T('錠前サオリ：アタックでクラッシュしたら、終了時に《無》払わないかぎりダメージ', `T.start("${W}","${K}"); T.lrig(0,"${p(12)}"); T.lrig(1,"WX24-D5-04"); var a=T.put(0,"${p(50)}","signi",0); var L=S.P[1].life.length; S.phase="SIGNI"; T.q=[false,false]; await T.atk(a); return L-S.P[1].life.length;`, r => r === 2);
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
