const { chromium } = require('playwright');
const fs = require('fs');
const HARN = fs.readFileSync(__dirname + '/harness.js', 'utf8');
const tests = [];
const T = (name, fn, chk) => tests.push({ name, fn, chk });
const B = 'BLUE ALT APPLI', G = 'GREEN ALT WANNA', K = 'BLACK ALT DESIRE', W = 'WHITE ALT HOPE', R = 'RED ALT AMBITION';
const D3 = n => 'WX24-D3-' + String(n).padStart(2, '0'), D4 = n => 'WX24-D4-' + String(n).padStart(2, '0'), D5 = n => 'WX24-D5-' + String(n).padStart(2, '0');






const A='ANCIENT SURPRISE', BK='BLACK ALT DESIRE', GR='GREEN ALT WANNA';
const p=n=>'WXDi-P01-'+String(n).padStart(3,'0');
const base=`T.start("${A}","${BK}"); T.lrig(0,"WXDi-D01-004"); T.lrig(1,"WX24-D5-04");`;
T('リーブラー：レベル1が2枚以上→このターン相手のバニッシュはトラッシュ（バニッシュ時の誘発あり）', `${base} var l=T.put(0,"${p(34)}","signi",0); for(var i=0;i<4;i++) T.put(0,"WX24-D5-11","deck"); T.ener(0,"WX24-D1-11",1); await T.act(l,0); var m=T.put(1,"WX24-D5-13","signi",0); await T.run(0, async()=>{ FXL.banish(m,l); }); return T.zone(m);`, r => r === 'trash');
T('ヴァサゴ：効果でトラッシュ→エナチャージ／ルール処理では発動しない', `${base} var v=T.put(0,"${p(71)}","signi",0); var e=S.P[0].ener.length; await T.run(1, async()=>{ FXL.trash(v,1); }); var d1=S.P[0].ener.length-e; var v2=T.put(0,"${p(71)}","signi",1); e=S.P[0].ener.length; await T.run(1, async()=>{ FXL.pow(v2,-9000,1); }); return [d1, S.P[0].ener.length-e];`, r => r[0] === 1 && r[1] === 1);
T('ウェカワ：効果でトラッシュ→トラッシュのLv2以下黒シグニをダウンで場に', `${base} var w=T.put(0,"${p(87)}","signi",0); T.put(0,"WX24-D5-15","trash"); T.ener(0,"WX24-D5-11",1); await T.run(1, async()=>{ FXL.trash(w,1); }); var s=signiOf(0)[0]; return {n:signiOf(0).length, d:s!=null&&C(s).down};`, r => r.n === 1 && r.d);
T('サタン：自ターン、対戦相手の効果でLv1はバニッシュされない', `T.start("${A}","${BK}"); T.lrig(1,"WXDi-D01-004"); T.lrig(0,"WX24-D5-04"); S.tp=1; T.put(1,"${p(39)}","signi",0); var s=T.put(1,"WX24-D5-11","signi",1); var src=T.put(0,"WX24-D5-19","signi",0); await T.run(1, async()=>{ FXL.banish(s, src); }); return T.zone(s);`, r => r === 'signi');
T('ロビンフッド：裏向き→ターン終了時に表向き（【出】は発動しない）', `${base} var r=T.put(0,"${p(40)}","signi",0); var a=T.put(0,"WX24-D5-12","signi",1); T.q=[(q,s)=>[a]]; await T.phase("ARTS1"); var gone=T.zone(a); var tr=S.P[0].trash.length; await T.phase("END"); return {gone, back:T.zone(a), slot:locate(a)&&locate(a).slot, dt:S.P[0].trash.length-tr};`, r => r.gone === null && r.back === 'signi' && r.slot === 1 && r.dt === 0);
T('ロビンフッド単独：アタックで相手のシグニを全部エナへ', `${base} var r=T.put(0,"${p(40)}","signi",0); T.ener(0,"WX24-D4-11",2); T.put(1,"WX24-D5-19","signi",0); T.put(1,"WX24-D5-11","signi",1); S.phase="SIGNI"; await T.atk(r); return signiOf(1).length;`, r => r === 0);
T('クイン：入れ替え（同時移動は1回）→－2000', `${base} T.put(0,"${p(41)}","signi",0); var a=T.put(1,"WX24-D5-19","signi",0), b=T.put(1,"WX24-D5-20","signi",1); await T.phase("ARTS1"); return {sa:locate(a).slot, sb:locate(b).slot, tot:T.pw(a)+T.pw(b)};`, r => r.sa === 1 && r.sb === 0 && r.tot === 20000);
T('キヨステイ LB：次にシグニがアタックしたとき無効', `T.start("${BK}","${A}"); T.lrig(0,"WX24-D5-04"); T.lrig(1,"WXDi-D01-004"); var a=T.put(0,"WX24-D5-19","signi",0); T.put(1,"${p(75)}","life"); S.phase="SIGNI"; await T.run(0, async()=>{ await crashA(1,1); }); var l=S.P[1].life.length; await T.atk(a); return S.P[1].life.length-l;`, r => r === 0);
T('アンダー・アトラクティブ：シグニの効果は2倍、スペルは等倍', `${base} var t=T.put(1,"WX24-D5-20","signi",0); T.ener(0,"WX24-D5-11",4); var sp=T.hand(0,"${p(88)}")[0]; await T.use(0,sp); var g=T.hand(0,"${p(81)}")[0]; await T.play(0,g,0); var p1=T.pw(t); var sp2=T.hand(0,"WX24-D5-25")[0]; await T.use(0,sp2); return [p1, T.pw(t)];`, r => r[0] === 8000 && r[1] === 1000);
T('マドカ//ブレイク：手札2枚未満ならデッキの下', `${base} var s=T.put(1,"WX24-D5-19","signi",0); T.hand(1,"WX24-D5-11",1); var u=T.grow(0,0,"${p(28)}"); await T.enter(u); return T.zone(s);`, r => r === 'deck');
T('ダークエナジェ：相手シグニのパワー0以下でエナチャージ（1回）', `${base} T.put(0,"${p(43)}","signi",0); var a=T.put(1,"WX24-D5-11","signi",0), b=T.put(1,"WX24-D5-11","signi",1); var e=S.P[0].ener.length; await T.run(0, async()=>{ FXL.pow(a,-5000,0); FXL.pow(b,-5000,0); }); return S.P[0].ener.length-e;`, r => r === 1);
T('メイドマリアン：自身をエナから回収', `${base} var m=T.put(0,"${p(70)}","signi",0); T.ener(0,"WX24-D5-11",1); T.q=[(q,s)=>s.k==="pick"?[m]:undefined]; await T.run(1, async()=>{ FXL.banish(m,null); }); return T.zone(m);`, r => r === 'hand');
T('ブラダマンテ：凍結シグニがターン終了時バニッシュ＋手札1枚捨て', `${base} var s=T.put(1,"WX24-D5-19","signi",0); C(s).frozen=true; T.hand(1,"WX24-D5-11",2); var b=T.hand(0,"${p(62)}")[0]; await T.play(0,b,0); await T.phase("END"); return {z:T.zone(s), h:S.P[1].hand.length};`, r => r.z === 'ener' && r.h === 3);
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
