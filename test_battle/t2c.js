const { chromium } = require('playwright');
const fs = require('fs');
const HARN = fs.readFileSync(__dirname + '/harness.js', 'utf8');
const tests = [];
const T = (name, fn, chk) => tests.push({ name, fn, chk });
const B = 'BLUE ALT APPLI', G = 'GREEN ALT WANNA', K = 'BLACK ALT DESIRE', W = 'WHITE ALT HOPE', R = 'RED ALT AMBITION';
const D3 = n => 'WX24-D3-' + String(n).padStart(2, '0'), D4 = n => 'WX24-D4-' + String(n).padStart(2, '0'), D5 = n => 'WX24-D5-' + String(n).padStart(2, '0');







const A='ANCIENT SURPRISE', BK='BLACK ALT DESIRE';
const p=n=>'WXDi-P02-'+String(n).padStart(3,'0');
const base=`T.start("${A}","${BK}"); T.lrig(0,"WXDi-D01-004"); T.lrig(1,"WX24-D5-04");`;
T('ゼノ・クラスタ：相手の効果で手札が捨てられていれば3枚', `${base} T.grow(0,0,"WXDi-D01-006"); T.grow(0,2,"WXDi-D01-009"); T.hand(0,"WX24-D5-11",2); await T.run(1, async()=>{ await oppDiscardG({p:1,o:0,self:null},1); }); var pc=T.put(0,"${p(5)}","ldeck"); S.phase="ARTS1"; var h=S.P[0].hand.length; T.q=[0]; await T.use(0,pc); return S.P[0].hand.length-h;`, r => r === 3);
T('ゼノ・クラスタ：コストの支払いでは数えない', `${base} T.grow(0,0,"WXDi-D01-006"); T.grow(0,2,"WXDi-D01-009"); T.ener(0,"WX24-D5-11",3); var s=T.hand(0,"WX24-D5-25")[0]; await T.use(0,s); var pc=T.put(0,"${p(5)}","ldeck"); S.phase="ARTS1"; var e=S.P[0].ener.length; T.q=[1]; await T.use(0,pc); return S.P[0].ener.length-e;`, r => r === 1);
T('ITTEN-TOPPA：①②の順（バニッシュしたシグニもエナから選べる）', `${base} T.grow(0,0,"WXDi-D01-006"); T.grow(0,2,"WXDi-D01-009"); var s=T.put(1,"WX24-D5-15","signi",0); var pc=T.put(0,"${p(2)}","ldeck"); T.ener(0,"WX24-D5-11",2); T.q=[undefined,0,0]; await T.use(0,pc); return {z:T.zone(s), en:S.P[1].ener.length};`, r => r.z === 'trash' && r.en === 0);
T('ファラリス：【ハーモニー】ルリグ2体、バトルでバニッシュ→10枚', `${base} var f=T.hand(0,"${p(46)}")[0]; await T.play(0,f,0); var ld=lrigsOf(0).filter(u=>C(u).down).length; var t=T.put(1,"WX24-D5-11","signi",2); S.phase="SIGNI"; C(f).down=false; var tr=S.P[1].trash.length; await T.atk(f); return {ld, dt:S.P[1].trash.length-tr};`, r => r.ld === 2 && r.dt >= 10);
T('ガミジン：自分のターンにデッキからトラッシュ→《黒》で－3000', `${base} var s=T.put(1,"WX24-D5-15","signi",0); T.put(0,"${p(82)}","deck"); T.ener(0,"WX24-D5-11",1); await T.run(0, async()=>{ FXL.mill(0,1,0); }); return T.pw(s);`, r => r === 5000);
T('Mo：正面にLv2以下が出たら両方トラッシュ', `T.start("${BK}","${A}"); T.lrig(0,"WX24-D5-04"); T.lrig(1,"WXDi-D01-004"); var m=T.put(1,"${p(83)}","signi",0); var s=T.hand(0,"WX24-D5-15")[0]; await T.play(0,s,2); return [T.zone(m), T.zone(s)];`, r => r[0] === 'trash' && r[1] === 'trash');
T('ホウオーザ：効果で相手エナ2枚以上トラッシュ→ターン終了時ドロー', `${base} var h=T.put(0,"${p(38)}","signi",0); T.ener(1,"WX24-D5-11",3); var hh=S.P[0].hand.length; await T.run(0, async()=>{ var c={p:0,o:1,self:h}; await FXC.oppEnerTrash(c); await FXC.oppEnerTrash(c); }); await T.phase("END"); return S.P[0].hand.length-hh;`, r => r === 1);
T('フェネック：基本パワーを対象のパワーに（あとで変わらない）', `${base} var f=T.put(0,"${p(79)}","signi",0); var t=T.put(1,"WX24-D5-20","signi",0); T.q=[(q,s)=>[t]]; await T.phase("ARTS1"); var p1=T.pw(f); FXL.pow(t,5000,1); return [p1, T.pw(f)];`, r => r[0] === 12000 && r[1] === 12000);
T('ダッキ：自分の効果でトラッシュ→エナチャージ、相手の効果では発動しない', `${base} T.put(0,"${p(37)}","signi",0); var a=T.put(0,"WX24-D5-11","signi",1), b=T.put(0,"WX24-D5-11","signi",2); var e=S.P[0].ener.length; await T.run(1, async()=>{ FXL.trash(a,1); }); var d1=S.P[0].ener.length-e; await T.run(0, async()=>{ FXL.trash(b,null); }); return [d1, S.P[0].ener.length-e];`, r => r[0] === 0 && r[1] === 1);
T('ヤエキリ：【ガード】したとき1枚引く', `T.start("${BK}","${A}"); T.lrig(0,"WX24-D5-04"); T.lrig(1,"WXDi-D01-004"); T.put(1,"${p(35)}","signi",0); T.hand(1,"WX24-D5-26",1); S.phase="LRIG"; var h=S.P[1].hand.length; await T.atkL(); return S.P[1].hand.length-h;`, r => r === 0);
T('蒼黒GAIA：捨てたシグニのレベル合計と等しく回収', `${base} T.grow(0,0,"WXDi-D01-009"); T.grow(0,2,"WXDi-D07-006"); T.hand(1,"WX24-D5-15",2); T.put(0,"WX24-D5-20","trash"); T.put(0,"WX24-D5-14","trash"); var pc=T.put(0,"${p(3)}","ldeck"); T.ener(0,"WX24-D5-11",3); T.q=[undefined,(q,s)=>s.uids.filter(u=>lvOf(CR(u))===3||lvOf(CR(u))===1)]; var h=S.P[0].hand.length; await T.use(0,pc); return S.P[0].hand.length-h;`, r => r === 2);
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
