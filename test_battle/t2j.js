const { chromium } = require('playwright');
const fs = require('fs');
const HARN = fs.readFileSync(__dirname + '/harness.js', 'utf8');
const tests = [];
const T = (name, fn, chk) => tests.push({ name, fn, chk });
const B = 'BLUE ALT APPLI', G = 'GREEN ALT WANNA', K = 'BLACK ALT DESIRE', W = 'WHITE ALT HOPE', R = 'RED ALT AMBITION';
const D3 = n => 'WX24-D3-' + String(n).padStart(2, '0'), D4 = n => 'WX24-D4-' + String(n).padStart(2, '0'), D5 = n => 'WX24-D5-' + String(n).padStart(2, '0');







const A='ANCIENT SURPRISE', BK='BLACK ALT DESIRE';
const p=n=>'WXDi-P08-'+String(n).padStart(3,'0');
const base=`T.start("${A}","${BK}"); T.lrig(0,"WXDi-P05-007"); T.lrig(1,"WX24-D5-04");`;
T('ヒデヨシ：対戦相手のシグニの能力を下2枚で打ち消す', `${base} var a=T.put(1,"WX24-D5-11","signi",0), b=T.put(1,"WX24-D5-11","signi",0); var h=T.put(1,"${p(44)}","signi",0); var s=T.put(0,"WX24-D5-15","signi",1); T.q=[true]; var r; await T.run(0, async()=>{ r=await hideyoshiNegate(s); }); return [r, underOf(h).length];`, r => r[0] === true && r[1] === 0);
T('ヒデヨシ：対戦相手の効果で離れる代わりに下2枚トラッシュしダウン', `T.start("${BK}","${A}"); T.lrig(0,"WX24-D5-04"); T.lrig(1,"WXDi-P05-007"); var a=T.put(1,"WX24-D5-11","signi",0), b=T.put(1,"WX24-D5-11","signi",0); var h=T.put(1,"${p(44)}","signi",0); var src=T.put(0,"WX24-D5-15","signi",2); await T.run(0, async()=>{ S.fxSrc=src; FXL.bounce(h); S.fxSrc=null; }); return [T.zone(h), C(h).down];`, r => r[0] === 'signi' && r[1] === true);
T('エルドラ×マークν：ライフバーストなしのライフに【ライフバースト】', `T.start("${BK}","${A}"); T.lrig(0,"WX24-D5-04"); T.lrig(1,"${p(8)}"); var l=T.put(1,"WX24-D5-11","life"); var h=S.P[1].hand.length; T.q=[true,0]; await T.run(0, async()=>{ await crashA(1,1,null); }); return S.P[1].hand.length-h;`, r => r === 1);
T('アト//メモリア：トラッシュに置かれる代わりにデッキの一番下', `${base} var a=T.put(0,"${p(46)}","signi",0); T.q=[true,false]; await T.run(1, async()=>{ FXL.banish(a,null); }); return [T.zone(a), S.P[0].deck[0]===a];`, r => r[0] === 'deck' && r[1] === true);
T('ヘスチア：アタックによるダメージの代わりにトラッシュ', `T.start("${BK}","${A}"); T.lrig(0,"WX24-D5-04"); T.lrig(1,"WXDi-P05-007"); var h=T.put(1,"${p(54)}","signi",0); var a=T.put(0,"WX24-D5-15","signi",1); S.phase="SIGNI"; var l=S.P[1].life.length; T.q=[true]; await T.atk(a); return [S.P[1].life.length-l, T.zone(h)];`, r => r[0] === 0 && r[1] === 'trash');
T('イオナ：次の相手ターン、相手シグニは全員アタック義務、アタックしたものはターン終了時バニッシュ', `${base} var i=T.put(0,"${p(10)}","lrig",1); T.ener(0,"WX24-D5-15",2); await T.act(i,1); var s=T.put(1,"WX24-D5-15","signi",0); await T.phase("END"); await T.phase("SIGNI"); var f=forcedAttackers(1).length; await T.atk(s); await T.phase("END"); return [f, T.zone(s)];`, r => r[0] === 1 && r[1] !== 'signi');
T('リル・祈祷：選んだシグニ以外アタックできない', `T.start("${BK}","${A}"); T.lrig(0,"WX24-D5-04"); T.lrig(1,"WXDi-P05-007"); var a=T.put(0,"WX24-D5-15","signi",0), b=T.put(0,"WX24-D5-15","signi",1); var k=T.put(1,"${p(30)}","ldeck"); T.q=[(q,s)=>[a]]; await T.run(1, async()=>{ await FX["リル・祈祷"].enter[0](ctxFor(k)); }); return [cantAttack(a), cantAttack(b), forcedAttackers(0).length];`, r => r[0] === false && r[1] === true && r[2] === 1);
T('ワイト：自分の効果で捨てられたら《無》で回収', `${base} var w=T.hand(0,"${p(75)}")[0]; T.ener(0,"WX24-D5-11",1); T.q=[(q,s)=>[w]]; await T.run(0, async()=>{ await fxDiscard(0,1,null,"t"); }); return T.zone(w);`, r => r === 'hand');
T('ケバブ：手札から捨てて緑のシグニ+5000（手札の【起】）', `${base} var g=T.put(0,"WXDi-P05-074","signi",0); var k=T.hand(0,"${p(70)}")[0]; await T.run(0, async()=>{ await FX["コードイート ケバブ"].handAct.fn(ctxFor(k)); }); return [T.zone(k), T.pw(g)-parseInt(CR(g)[POWER],10)];`, r => r[0] === 'trash' && r[1] === 5000);
T('タマゴ//メモリア：【出】ダウンで+8000', `${base} var t=T.hand(0,"${p(42)}")[0]; T.q=[true]; await T.play(0,t,0); return [C(t).down, T.pw(t)];`, r => r[0] === true && r[1] === 20000);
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
