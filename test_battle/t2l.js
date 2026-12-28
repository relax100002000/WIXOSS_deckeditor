const { chromium } = require('playwright');
const fs = require('fs');
const HARN = fs.readFileSync(__dirname + '/harness.js', 'utf8');
const tests = [];
const T = (name, fn, chk) => tests.push({ name, fn, chk });
const B = 'BLUE ALT APPLI', G = 'GREEN ALT WANNA', K = 'BLACK ALT DESIRE', W = 'WHITE ALT HOPE', R = 'RED ALT AMBITION';
const D3 = n => 'WX24-D3-' + String(n).padStart(2, '0'), D4 = n => 'WX24-D4-' + String(n).padStart(2, '0'), D5 = n => 'WX24-D5-' + String(n).padStart(2, '0');







const A='ANCIENT SURPRISE', BK='BLACK ALT DESIRE';
const p=n=>'WXDi-P10-'+String(n).padStart(3,'0');
const base=`T.start("${A}","${BK}"); T.lrig(0,"WXDi-P05-007"); T.lrig(1,"WX24-D5-04");`;
T('ハナレ：あなたの効果の－が2倍', `${base} var s=T.put(1,"WX24-D5-15","signi",0); var h=T.put(0,"${p(9)}","lrig",1); await T.run(0, async()=>{ await FX["掌握の冥者 ハナレ"].enter(ctxFor(h)); FXL.pow(s,-2000,0); }); return T.pw(s);`, r => r === 4000);
T('ハナレ：パワー0以下のバニッシュはトラッシュへ', `${base} var s=T.put(1,"WX24-D5-15","signi",0); S.P[0].zeroTrash=S.turn; await T.run(0, async()=>{ FXL.pow(s,-9000,0); }); return T.zone(s);`, r => r === 'trash');
T('アルテミス：相手ターン、相手のレベル2以下の効果でバニッシュされない', `T.start("${BK}","${A}"); T.lrig(0,"WX24-D5-04"); T.lrig(1,"WXDi-P05-007"); var a=T.put(1,"${p(46)}","signi",0); var src=T.put(0,"WX24-D5-15","signi",2); await T.run(0, async()=>{ FXL.banish(a,src); }); return T.zone(a);`, r => r === 'signi');
T('小装 リル//メモリア：選んだシグニの代わりにバニッシュ（相手ターン）', `T.start("${BK}","${A}"); T.lrig(0,"WX24-D5-04"); T.lrig(1,"WXDi-P05-007"); var x=T.put(1,"WX24-D5-15","signi",0); var l=T.put(1,"${p(52)}","signi",1); C(l).lirPick=x; await T.run(0, async()=>{ FXL.banish(x,null); }); return [T.zone(x), T.zone(l)];`, r => r[0] === 'signi' && r[1] !== 'signi');
T('レッドベリル：正面のパワー10000以上で【アサシン】', `${base} var a=T.put(0,"WX24-D5-15","signi",0); addMod(a,{k:"assassin10k",exp:S.turn}); var f=T.put(1,"WX24-D5-11","signi",2); var a1=hasAssassin(a); FXL.pow(f,10000,1); return [a1, hasAssassin(a)];`, r => r[0] === false && r[1] === true);
T('ミルルン・セツナ：対戦相手のスペルコスト+1', `${base} T.put(1,"${p(7)}","lrig",1); return [spellTax(0), spellTax(1)];`, r => r[0] === 1 && r[1] === 0);
T('リッチレーサー：捨てられたら手札1枚捨てて、ターン終了時に《青》《無》で場に出す', `${base} var r=T.hand(0,"${p(39)}")[0]; T.hand(0,"WX24-D5-11",1); T.ener(0,"WXDi-P05-062",2); T.q=[(q,s)=>[r],(q,s)=>s.uids.slice(0,1)]; await T.run(0, async()=>{ await fxDiscard(0,1,null,"t"); }); await T.phase("END"); return T.zone(r);`, r => r === 'signi');
T('凶美 アルフォウ：対戦相手のシグニはアタックフェイズ開始時に自分のデッキをトラッシュ', `T.start("${BK}","${A}"); T.lrig(0,"WX24-D5-04"); T.lrig(1,"WXDi-P05-007"); T.put(1,"${p(72)}","signi",0); var s=T.put(0,"WX24-D5-15","signi",0); var d=S.P[0].deck.length; await T.phase("ARTS1"); return d-S.P[0].deck.length;`, r => r >= 1);
T('ユキ//メモリア：裏向きで置き、次のメインフェイズ開始時に表向き（+5000）', `${base} T.put(0,"${p(34)}","signi",0); T.put(0,"WX24-D5-15","deck"); T.q=[undefined,undefined,2]; await T.phase("ARTS1"); var fd=(S.P[0].fd||[]).length; await T.phase("END"); await T.phase("END"); T.q=[true]; await T.phase("MAIN"); var t=topOf(S.P[0].signi[2]); return [fd, t!=null && T.pw(t)-parseInt(CR(t)[POWER],10)];`, r => r[0] === 1 && r[1] === 5000);
T('ミルルン・セツナ：コスト合計4以下のスペルを無料で使用', `${base} var m=T.put(0,"${p(7)}","lrig",1); T.put(0,"WXDi-P05-052","deck"); var s=T.put(1,"WX24-D5-15","signi",0); var h=S.P[0].hand.length; T.q=[(q,x)=>x.uids.slice(0,1),(q,x)=>[]]; await T.act(m,1); return S.P[0].trash.some(u=>cname(u)==="ゲット・ヴォルグ");`, r => r === true);
T('タナバタ：アタックフェイズに下のカードでエナコストを支払う（1ターン3つまで）', `${base} var t=T.put(0,"${p(41)}","signi",0); var u=[]; for(var i=0;i<4;i++){ var x=T.put(0,"${p(41)}","deck"); u.push(x); moveTo(x,{p:0,zone:"signi",slot:0,pos:"bottom"}); C(x).up=true; } S.P[0].ener.length=0; var m=canAfford(0,{"緑":1}); S.phase="ARTS1"; var r=[]; await T.run(0, async()=>{ r.push(await fxPay(0,{"緑":2},"t")); r.push(await fxPay(0,{"緑":1},"t")); r.push(canAfford(0,{"緑":1})); }); return [m, r, underOf(t).length, S.P[0].trash.length];`, r => r[0] === false && r[1][0] === true && r[1][1] === true && r[1][2] === false && r[2] === 1 && r[3] === 3);
T('タナバタ：エナと併用、エナ優先', `${base} var t=T.put(0,"${p(41)}","signi",0); var x=T.put(0,"${p(41)}","deck"); moveTo(x,{p:0,zone:"signi",slot:0,pos:"bottom"}); C(x).up=true; S.P[0].ener.length=0; T.ener(0,"${p(41)}",1); S.phase="ARTS1"; var dbg=[fxName(t), S.tp, S.phase, colorsU(x), underOf(t).length, tanaRest(0), tanaCards(0).length, S.P[0].signi[0].length, S.P[0].ener.length]; console.log("DBG"+JSON.stringify(dbg)); var a=autoPick(0,{"緑":1}).map(u=>T.zone(u)); var b=autoPick(0,{"緑":2}).length; return [a, b, dbg];`, r => r[0][0] === 'ener' && r[1] === 2);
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
