const { chromium } = require('playwright');
const fs = require('fs');
const HARN = fs.readFileSync(__dirname + '/harness.js', 'utf8');
const tests = [];
const T = (name, fn, chk) => tests.push({ name, fn, chk });
const B = 'BLUE ALT APPLI', G = 'GREEN ALT WANNA', K = 'BLACK ALT DESIRE', W = 'WHITE ALT HOPE', R = 'RED ALT AMBITION';
const D3 = n => 'WX24-D3-' + String(n).padStart(2, '0'), D4 = n => 'WX24-D4-' + String(n).padStart(2, '0'), D5 = n => 'WX24-D5-' + String(n).padStart(2, '0');







const p=n=>'WX26-CP1-'+String(n).padStart(3,'0');
T('プリンセス・ジール レベル3：エナの【歌のカケラ】（日村みかん）を使用する', `T.start("${R}","${K}"); T.lrig(0,"${p(32)}"); T.lrig(1,"WX24-D5-04"); var o=T.put(1,"WX24-D5-15","signi",0); var m=T.put(0,"${p(69)}","ener"); await T.act(center(0),0); return [T.zone(m), T.zone(o)];`, r => r[0] === 'trash' && r[1] === 'ener');
T('プリンセス・ジール レベル3（ゲーム1回）：下のカード3枚でバニッシュとエナ2枚トラッシュ', `T.start("${R}","${K}"); T.put(0,"WX24-D2-02","lrig",1); T.put(0,"WX24-D2-03","lrig",1); T.put(0,"WX24-D2-04","lrig",1); T.lrig(0,"${p(32)}"); T.lrig(1,"WX24-D5-04"); var o=T.put(1,"WX24-D5-15","signi",0); T.ener(1,"WX24-D5-11",3); var lt=S.P[0].ltrash.length; await T.act(center(0),1); return [T.zone(o), S.P[1].ener.length, S.P[0].ltrash.length-lt];`, r => r[0] === 'ener' && r[1] === 2 && r[2] === 3);
T('風花りり(ちびキャラ)→花の騎士ピュリティ：＜プリオケ＞の効果で出たので相手のシグニは能力を失う', `T.start("${W}","${K}"); T.lrig(0,"WX24-D1-04"); T.lrig(1,"WX24-D5-04"); var o=T.put(1,"WX24-D5-15","signi",0); var r=T.put(0,"${p(63)}","signi",0); var pu=T.hand(0,"${p(45)}",1)[0]; T.q=[]; await T.act(r,0); return [T.zone(pu), fxLost(o)];`, r => r[0] === 'signi' && r[1] === true);
T('花の騎士ピュリティ：手札から普通に出した場合は能力を失わせない', `T.start("${W}","${K}"); T.lrig(0,"WX24-D1-04"); T.lrig(1,"WX24-D5-04"); var o=T.put(1,"WX24-D5-15","signi",0); var pu=T.put(0,"${p(45)}","signi",0); await T.enter(pu); return fxLost(o);`, r => r === false);
T('プリンセス・ヴィオラ&ネージュ：相手ターンに対戦相手の効果で離れる代わりに《無》', `T.start("${K}","${B}"); T.lrig(0,"WX24-D5-04"); T.lrig(1,"WX24-D5-04"); var v=T.put(0,"${p(47)}","signi",0); var a=T.put(0,"${p(99)}","signi",1); T.ener(0,"WX24-D5-11",1); S.tp=1; T.q=[true]; await T.run(1, async()=>{ FXL.banish(a, center(1)); }); return [T.zone(a), modsOf(v,"violaOff").length];`, r => r[0] === 'signi' && r[1] === 1);
T('FUTURE SESSION（リコレクト）：①と②の2つを選ぶ', `T.start("${W}","${K}"); T.lrig(0,"WX24-D1-04"); T.lrig(1,"WX24-D5-04"); for (var i=0;i<4;i++) T.put(0,"WX24-P1-018","ltrash"); T.ener(0,"WX24-D1-11",1); var a=T.put(0,"${p(1)}","ldeck"); var h=S.P[0].hand.length; T.q=[undefined,0,0]; await T.use(0,a); await new Promise(r=>setTimeout(r,80)); await T.wait(); return [S.P[0].sBarrier, S.P[0].hand.length-h, T.lastLog(10)];`, r => r[0] === 1 && r[1] >= 1);
T('古海える【歌のカケラ】：ターン終了時、対戦相手は自分のシグニ2体をトラッシュ', `T.start("${W}","${K}"); T.lrig(0,"${p(28)}"); T.lrig(1,"WX24-D5-04"); T.put(1,"WX24-D5-15","signi",0); T.put(1,"WX24-D5-15","signi",1); T.put(1,"WX24-D5-15","signi",2); T.put(0,"${p(60)}","ener"); await T.act(center(0),0); await T.phase("END"); return signiOf(1).length;`, r => r === 1);
T('力を貸して!：このターンもう使用できない', `T.start("${W}","${K}"); T.lrig(0,"WX24-D1-04"); T.lrig(1,"WX24-D5-04"); var a=T.put(0,"${p(101)}","hand"); var c=ctxFor(a); var ok1=FX["力を貸して!"].useCond(c); await T.run(0, async()=>{ await FX["力を貸して!"].use(c); }); return [ok1, FX["力を貸して!"].useCond(c)];`, r => r[0] === true && r[1] === false);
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
