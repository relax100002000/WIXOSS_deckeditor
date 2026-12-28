const { chromium } = require('playwright');
const fs = require('fs');
const HARN = fs.readFileSync(__dirname + '/harness.js', 'utf8');
const tests = [];
const T = (name, fn, chk) => tests.push({ name, fn, chk });
const B = 'BLUE ALT APPLI', G = 'GREEN ALT WANNA', K = 'BLACK ALT DESIRE', W = 'WHITE ALT HOPE', R = 'RED ALT AMBITION';
const D3 = n => 'WX24-D3-' + String(n).padStart(2, '0'), D4 = n => 'WX24-D4-' + String(n).padStart(2, '0'), D5 = n => 'WX24-D5-' + String(n).padStart(2, '0');







const A='ANCIENT SURPRISE', BK='BLACK ALT DESIRE';
const setAS=`T.put(0,"WXDi-P04-029","lrig",0); T.put(0,"WXDi-P04-028","lrig",1); T.put(0,"WXDi-P04-030","lrig",2);`;
const setKyuru=`T.put(1,"WXDi-P05-021","lrig",0); T.put(1,"WXDi-P05-014","lrig",1); T.put(1,"WXDi-P05-027","lrig",2);`;
const base=`T.start("${A}","${BK}"); ${setAS} ${setKyuru}`;
T('カットイン：永遠♡不滅①で《世界逆流》を打ち消し（両方除外）', `${base} var pc=T.put(0,"WXDi-P04-002","ldeck"); var ei=T.put(1,"WXDi-P05-006","ldeck"); T.ener(0,"WX24-D5-11",1); S.phase="MAIN"; T.q=[undefined,0,0]; await T.use(0,pc); return [locate(pc), locate(ei), (S.P[0].pa||[]).length];`, r => r[0] === null && r[1] === null && r[2] === 0);
T('カットイン：②を選ぶと《世界逆流》は処理される', `${base} var pc=T.put(0,"WXDi-P04-002","ldeck"); var ei=T.put(1,"WXDi-P05-006","ldeck"); T.ener(0,"WX24-D5-11",1); S.phase="MAIN"; var h=S.P[1].hand.length; T.q=[undefined,0,1]; await T.use(0,pc); return [(S.P[0].pa||[]).length, S.P[1].hand.length-h];`, r => r[0] === 1 && r[1] === 1);
T('カットイン：使用しないを選べる', `${base} var pc=T.put(0,"WXDi-P04-002","ldeck"); var ei=T.put(1,"WXDi-P05-006","ldeck"); T.ener(0,"WX24-D5-11",1); S.phase="MAIN"; T.q=[undefined,1]; await T.use(0,pc); return [(S.P[0].pa||[]).length, T.zone(ei)];`, r => r[0] === 1 && r[1] === 'ldeck');
T('リトルジョン：ロビンフッドがアタックする代わりに他のシグニを裏向き→能力でエナへ', `T.start("${A}","${BK}"); T.lrig(0,"WXDi-P05-007"); T.lrig(1,"WX24-D5-04"); var rb=T.put(0,"WXDi-P01-040","signi",1); var lj=T.put(0,"WXDi-P05-069","signi",0); var x=T.put(0,"WX24-D5-15","signi",2); var o=T.put(1,"WX24-D5-15","signi",0); T.ener(0,"WXDi-P05-074",2); S.phase="SIGNI"; T.q=[(q,s)=>[lj,x]]; await T.atk(rb); var z=T.zone(o); await T.phase("END"); return [z, T.zone(lj), T.zone(x)];`, r => r[0] === 'ener' && r[1] === 'signi' && r[2] === 'signi');
T('手動：上に重ねる・下に置く・裏向き表示', `T.start("${A}","${BK}"); T.lrig(0,"WXDi-P05-007"); var a=T.put(0,"WX24-D5-15","signi",0), b=T.put(0,"WX24-D5-11","signi",1); var h=T.hand(0,"WX24-D5-20")[0]; S.P[0].signi[1]=[h].concat(S.P[0].signi[1]); S.P[0].hand.splice(S.P[0].hand.indexOf(h),1); faceDownSigni(a); var shown=fdAt(0,0); return [topOf(S.P[0].signi[1])===b, S.P[0].signi[1].length, shown.length, !!fdFind(a)];`, r => r[0] && r[1] === 2 && r[2] === 1 && r[3]);
T('手動メニュー：裏向きカードの表示・メニュー、重ねる／下に置く項目', `T.start("${A}","${BK}"); T.lrig(0,"WXDi-P05-007"); var a=T.put(0,"WX24-D5-15","signi",0), b=T.put(0,"WX24-D5-11","signi",1); faceDownSigni(a); render(); var el=document.querySelector('#board [data-uid="'+a+'"]'); cardMenu(a,10,10); var t1=document.getElementById("ctx").innerText; hideCtx(); var h=T.hand(0,"WX24-D5-20")[0]; cardMenu(h,10,10); var t2=document.getElementById("ctx").innerText; hideCtx(); cardMenu(b,10,10); var t3=document.getElementById("ctx").innerText; hideCtx(); return [!!el, /表向きにする/.test(t1), /上に重ねる/.test(t2) && /下に置く/.test(t2), /裏向きにする/.test(t3)];`, r => r.every(x=>x));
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
