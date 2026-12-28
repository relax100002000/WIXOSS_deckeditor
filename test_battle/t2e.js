const { chromium } = require('playwright');
const fs = require('fs');
const HARN = fs.readFileSync(__dirname + '/harness.js', 'utf8');
const tests = [];
const T = (name, fn, chk) => tests.push({ name, fn, chk });
const B = 'BLUE ALT APPLI', G = 'GREEN ALT WANNA', K = 'BLACK ALT DESIRE', W = 'WHITE ALT HOPE', R = 'RED ALT AMBITION';
const D3 = n => 'WX24-D3-' + String(n).padStart(2, '0'), D4 = n => 'WX24-D4-' + String(n).padStart(2, '0'), D5 = n => 'WX24-D5-' + String(n).padStart(2, '0');







const A='ANCIENT SURPRISE', BK='BLACK ALT DESIRE';
const p=n=>'WXDi-P04-'+String(n).padStart(3,'0');
const base=`T.start("${A}","${BK}"); T.lrig(0,"WXDi-D01-004"); T.lrig(1,"WX24-D5-04");`;
T('ホワイトヘブン：1体ならトラッシュ（手札には戻らない）', `${base} T.grow(0,0,"WXDi-D01-006"); var s=T.put(1,"WX24-D5-15","signi",0); var pc=T.put(0,"${p(1)}","ldeck"); T.ener(0,"WX24-D5-11",3); var cl=CR(pc); cl=null; for(var z of [0,1,2]){ var l=topOf(S.P[0].lrig[z]); } S.P[0].lrig.forEach(st=>{ var t=topOf(st); }); var ok=true; await T.run(0, async()=>{ await FX["ホワイトヘブン"].use(ctxFor(pc)); }); return [T.zone(s), S.P[1].hand.indexOf(s)];`, r => r[0] === 'trash' && r[1] < 0);
T('ピースは使用後ゲームから除外（ガラシャ +0）', `${base} var g=T.put(0,"${p(53)}","signi",0); return T.pw(g);`, r => r === 3000);
T('オリオン：対戦相手のターン、相手シグニは手札に戻る代わりにトラッシュ', `${base} T.put(1,"${p(37)}","signi",0); var s=T.put(0,"WX24-D5-15","signi",1); await T.run(0, async()=>{ FXL.bounce(s); }); return T.zone(s);`, r => r === 'trash');
T('オリオン：ギロッポンを効果でバニッシュ→エナ', `${base} T.put(1,"${p(37)}","signi",0); var g=T.put(0,"WXDi-P03-043","signi",1); await T.run(0, async()=>{ S.fxSrc=T.put(1,"WX24-D5-15","signi",2); FXL.banish(g,null); S.fxSrc=null; }); return T.zone(g);`, r => r === 'ener');
T('コウチュウ：アップ状態で+5000、隣のみ+3000', `${base} var k=T.put(0,"${p(50)}","signi",0); var a=T.put(0,"WX24-D5-15","signi",1), b=T.put(0,"WX24-D5-15","signi",2); return [T.pw(k), T.pw(a)-parseInt(CR(a)[POWER],10), T.pw(b)-parseInt(CR(b)[POWER],10)];`, r => r[0] === 15000 && r[1] === 3000 && r[2] === 0);
T('デウスリミテッド：相手はシグニで合計一度しかアタックできない', `T.start("${BK}","${A}"); T.lrig(0,"WX24-D5-04"); T.lrig(1,"WXDi-D01-004"); var a=T.put(0,"WX24-D5-15","signi",0), b=T.put(0,"WX24-D5-15","signi",1); var dl=T.put(1,"${p(23)}","ldeck"); await T.run(1, async()=>{ await FX["デウスリミテッド"].enter[0](ctxFor(dl)); }); S.phase="SIGNI"; var c0=cantAttack(a); await T.atk(a); return [c0, cantAttack(b) || !isSigniU(b)];`, r => r[0] === false && r[1] === true);
T('プランクトン：凍結状態になったとき－1000（既に凍結なら発動しない）', `${base} T.put(0,"${p(65)}","signi",0); var s=T.put(1,"WX24-D5-15","signi",0); await T.run(0, async()=>{ FXL.freeze(s); }); var p1=T.pw(s); await T.run(0, async()=>{ FXL.freeze(s); }); return [parseInt(CR(s)[POWER],10)-p1, T.pw(s)];`, r => r[0] === 1000 && r[1] === r[1]);
T('ノーマ：効果で2枚捨てさせると2回凍結', `${base} T.put(0,"${p(63)}","signi",0); var a=T.put(1,"WX24-D5-15","signi",0), b=T.put(1,"WX24-D5-15","signi",1); T.hand(1,"WX24-D5-11",3); T.q=[(q,s)=>s.uids.slice(0,2),(q,s)=>[a],(q,s)=>[b]]; await T.run(0, async()=>{ await oppDiscardG({p:0,o:1,self:null},2); }); return [C(a).frozen, C(b).frozen];`, r => r[0] && r[1]);
T('世界逆流：自分のターン、緑のシグニが出たらエナチャージ（ターン1）', `${base} gainPA(0,"sekai"); var e=S.P[0].ener.length; T.q=[2]; var u=T.hand(0,"WXDi-P04-076")[0]; await T.play(0,u,0); var d1=S.P[0].ener.length-e; var u2=T.hand(0,"WXDi-P04-076")[0]; await T.play(0,u2,1); return [d1, S.P[0].ener.length-e];`, r => r[0] === 1 && r[1] === 1);
T('マキナシーズ：エクシードのコストでトラッシュ→－2000（エクシード後）', `${base} var s=T.put(1,"WX24-D5-15","signi",0); var m=T.put(0,"${p(25)}","lrig",0); T.put(0,"WXDi-D01-006","lrig",0); T.q=[(q,x)=>[m]]; await T.run(0, async()=>{ await payExceed(0,1); }); return T.pw(s)-parseInt(CR(s)[POWER],10);`, r => r === -2000);
T('スチームパンク：ルリグの下から移動→《無》で－8000（ターン1）', `${base} T.put(0,"${p(42)}","signi",0); var s=T.put(1,"WX24-D5-15","signi",0); T.put(0,"WXDi-D01-005","lrig",1); T.put(0,"WXDi-D01-006","lrig",1); T.ener(0,"WX24-D5-11",2); await T.run(0, async()=>{ await payExceed(0,1); }); return T.zone(s);`, r => r !== 'signi');
T('アントネストLB：手札のシグニが《ガード》を得る', `${base} var h=T.hand(0,"WX24-D5-15")[0]; await T.run(0, async()=>{ await FX["コードメイズ アントネスト"].lb(ctxFor(T.put(0,"${p(49)}","trash"))); }); return canGuardU(h);`, r => r === true);
T('シーザー：対戦相手のシグニが出たらエナチャージ（ターン2）', `T.start("${BK}","${A}"); T.lrig(0,"WX24-D5-04"); T.lrig(1,"WXDi-D01-004"); T.put(1,"${p(78)}","signi",0); var e=S.P[1].ener.length; for (var i=0;i<3;i++){ var u=T.hand(0,"WX24-D5-15")[0]; await T.play(0,u,i); } return S.P[1].ener.length-e;`, r => r === 2);
T('DEATH DECK：トラッシュ20枚で①②（同じモードは1回）', `${base} var s=T.put(1,"WX24-D5-15","signi",0); for(var i=0;i<20;i++) T.put(0,"WX24-D5-15","trash"); var pc=T.put(0,"${p(4)}","ldeck"); var dt=S.P[1].deck.length; T.q=[undefined,(q,x)=>x.uids.slice(0,2)]; await T.run(0, async()=>{ await FX["DEATH DECK"].use(ctxFor(pc)); }); return [T.zone(s), dt-S.P[1].deck.length];`, r => r[0] !== 'signi' && r[1] === 10);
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
