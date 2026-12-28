const { chromium } = require('playwright');
const fs = require('fs');
const HARN = fs.readFileSync(__dirname + '/harness.js', 'utf8');
const tests = [];
const T = (name, fn, chk) => tests.push({ name, fn, chk });
const B = 'BLUE ALT APPLI', G = 'GREEN ALT WANNA', K = 'BLACK ALT DESIRE', W = 'WHITE ALT HOPE', R = 'RED ALT AMBITION';
const D3 = n => 'WX24-D3-' + String(n).padStart(2, '0'), D4 = n => 'WX24-D4-' + String(n).padStart(2, '0'), D5 = n => 'WX24-D5-' + String(n).padStart(2, '0');







const A='ANCIENT SURPRISE', BK='BLACK ALT DESIRE';
const p=n=>'WXDi-P06-'+String(n).padStart(3,'0');
const base=`T.start("${A}","${BK}"); T.lrig(0,"WXDi-P05-007"); T.lrig(1,"WX24-D5-04");`;
T('イノセント・ワンピース：センタールリグがアタックフェイズにも使える【起】（グロウ後も）', `${base} var pc=T.put(0,"${p(4)}","ldeck"); T.ener(0,"WX24-D5-11",1); await T.run(0, async()=>{ await FX["イノセント・ワンピース"].use(ctxFor(pc)); }); S.phase="ARTS1"; var ce=center(0); var n=usableActs(ce).length; T.put(0,"WXDi-P05-007","lrig",1); return [actsOf(center(0)).some(a=>/イノセント/.test(a.label)), n];`, r => r[0] && r[1] === 0);
T('Garden of Singularity：手札3枚で【ガード】', `T.start("${BK}","${A}"); T.lrig(0,"WX24-D5-04"); T.lrig(1,"WXDi-P05-007"); S.P[1].garden=true; S.P[1].hand.slice().forEach(u=>moveTo(u,{p:1,zone:"trash"})); T.hand(1,"WX24-D5-11",3); S.phase="LRIG"; var l=S.P[1].life.length; T.q=[0,(q,s)=>s.uids.slice(0,3)]; await T.atkL(); return [S.P[1].life.length-l, S.P[1].hand.length];`, r => r[0] === 0 && r[1] === 0);
T('ピーピング・フューチャー：相手のセンタールリグは《無》×3を払わないとアップしない', `${base} var ce=center(1); C(ce).down=true; S.P[1].noUpCenter=true; S.P[1].ener=[]; await T.phase("END"); return C(center(1)).down;`, r => r === true);
T('クーフーリン：トラッシュの＜武勇＞2枚を下に重ねて出す、バニッシュの代わり', `${base} T.put(0,"WXDi-P05-054","trash"); T.put(0,"WXDi-P05-054","trash"); T.ener(0,"WX24-D5-11",1); var k=T.hand(0,"${p(34)}")[0]; var e0=canPlaySigni(0,k,0); await T.play(0,k,0); var un=underOf(k).length; await T.run(1, async()=>{ FXL.banish(k,null); }); return [e0, un, T.zone(k), C(k).down, underOf(k).length];`, r => !r[0] && r[1] === 2 && r[2] === 'signi' && r[3] === true && r[4] === 1);
T('シヴァ：手札3枚以上捨てたら制限なくバニッシュ', `${base} var s=T.put(1,"WX24-D5-15","signi",0); FXL.pow(s,10000,1); T.hand(0,"WX24-D5-11",3); var sv=T.hand(0,"${p(35)}")[0]; await T.play(0,sv,1); return [T.zone(s), S.P[0].hand.length];`, r => r[0] !== 'signi' && r[1] === 0);
T('アン//メモリア：効果でエナから移動→エナチャージ（ターン1）', `${base} T.put(0,"${p(38)}","signi",0); T.ener(0,"WX24-D5-11",2); var e=S.P[0].ener.length; await T.run(0, async()=>{ FXL.toHand(S.P[0].ener[0]); FXL.toHand(S.P[0].ener[0]); }); return S.P[0].ener.length-e;`, r => r === -1);
T('イオナ//メモリア：正面のシグニは先にアタックしなければならない', `T.start("${BK}","${A}"); T.lrig(0,"WX24-D5-04"); T.lrig(1,"WXDi-P05-007"); T.put(1,"${p(42)}","signi",2); var f=T.put(0,"WX24-D5-15","signi",0), x=T.put(0,"WX24-D5-15","signi",1); S.phase="SIGNI"; attackSigni(x); await T.wait(); var a1=C(x).down; nextPhase(); await T.wait(); return [a1, S.phase, forcedAttackers(0).length];`, r => r[0] === false && r[1] === 'SIGNI' && r[2] === 1);
T('ララ・ルー：Lv1の上にライズ、相手の効果で能力を得ない', `${base} var b=T.put(0,"WX24-D5-11","signi",0); var l=T.hand(0,"${p(57)}")[0]; var e0=canPlaySigni(0,l,0); await T.play(0,l,0); await T.run(1, async()=>{ FXL.noAtk(l,1,"turn"); }); return [e0, cantAttack(l)];`, r => !r[0] && r[1] === false);
T('ミルルン：次のスペルの色コスト1つを《無》に', `${base} S.P[0].anyOneSpell=S.turn; var c2=spellAnyOne(0,{"白":1,"青":1}); return [c2["無"], S.P[0].anyOneSpell];`, r => r[0] === 1 && r[1] === null);
T('カラサワ：エクシードを支払ったら《黒》で－5000', `${base} T.put(0,"${p(78)}","signi",0); var s=T.put(1,"WX24-D5-15","signi",0); T.put(0,"WXDi-D01-006","lrig",0); T.put(0,"WXDi-P05-021","lrig",0); T.ener(0,"WX24-D5-15",1); await T.run(0, async()=>{ await payExceed(0,1); }); return T.pw(s)-parseInt(CR(s)[POWER],10);`, r => r === -5000);
T('キセキオコス バン：このターン中央のシグニは【ランサー】（あとから出ても）', `${base} var b=T.put(0,"${p(9)}","ldeck"); await T.run(0, async()=>{ await FX["キセキオコス バン"].enter(ctxFor(b)); }); var s=T.put(0,"WX24-D5-15","signi",1); return hasKw(s,"ランサー");`, r => r === true);
T('ゆかゆか☆どじゃーん：相手が払わなければターン終了時にルリグデッキへ', `${base} var y=T.put(0,"${p(23)}","lrig",0); S.P[1].ener=[]; S.P[1].hand.slice().forEach(u=>moveTo(u,{p:1,zone:"trash"})); await T.run(0, async()=>{ await FX["ゆかゆか☆どじゃーん"].enter[1](ctxFor(y)); }); await T.phase("END"); return T.zone(y);`, r => r === 'ldeck');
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
