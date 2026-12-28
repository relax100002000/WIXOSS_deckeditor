const { chromium } = require('playwright');
const fs = require('fs');
const HARN = fs.readFileSync(__dirname + '/harness.js', 'utf8');
const tests = [];
const T = (name, fn, chk) => tests.push({ name, fn, chk });
const B = 'BLUE ALT APPLI', G = 'GREEN ALT WANNA', K = 'BLACK ALT DESIRE', W = 'WHITE ALT HOPE', R = 'RED ALT AMBITION';
const D3 = n => 'WX24-D3-' + String(n).padStart(2, '0'), D4 = n => 'WX24-D4-' + String(n).padStart(2, '0'), D5 = n => 'WX24-D5-' + String(n).padStart(2, '0');







const A='ANCIENT SURPRISE', BK='BLACK ALT DESIRE';
const p=n=>'WXDi-P11-'+String(n).padStart(3,'0');
const base=`T.start("${A}","${BK}"); T.lrig(0,"WXDi-P05-007"); T.lrig(1,"WX24-D5-04");`;
T('クラフト：レゾナをルリグデッキに加え、【出現条件】で場に出し、離れると除外', `${base} var l=T.put(0,"${p(13)}","lrig",0); await T.run(0, async()=>{ await FX["悠久の使者 サシェ・クラフト"].enter(ctxFor(l)); }); var r=S.P[0].ldeck.filter(u=>C(u).id==="WXDi-P11-TK01")[0]; S.P[0].signi.forEach(s=>s.length=0); T.hand(0,"WX24-D5-15",2); S.phase="MAIN"; var a=ldeckAction(0,r); T.q=[(q,x)=>x.uids.slice(0,2)]; await T.run(0, async()=>{ await playResona(0,r); }); var z1=T.zone(r); await T.run(1, async()=>{ FXL.banish(r,null); }); return [!!a, z1, (S.P[0].removed||[]).indexOf(r)>=0];`, r => r[0] && r[1] === 'signi' && r[2] === true);
T('ミュウ=ブロッサム：【チャーム】を付け、付いたシグニは－3000', `${base} var l=T.put(0,"${p(9)}","lrig",1); var s=T.put(1,"WX24-D5-15","signi",0); var x=T.put(1,"WX24-D5-11","trash"); var b=T.pw(s); await T.act(l,0); return [hasCharm(s), b-T.pw(s), underCards(s).length];`, r => r[0] === true && r[1] === 3000 && r[2] === 0);
T('夢限 -Q-：リミットが9以上で《夢限 -A-》になり5枚引き【エナチャージ5】', `${base} var q=T.put(0,"${p("010A")}","lrig",1); C(q).limAdd=3; var s=T.put(0,"WX24-D5-15","signi",0); var h0=S.P[0].hand.length; await T.run(0, async()=>{ await FX["夢限 -Q-"].auto[0].fn(ctxFor(q)); }); return [C(q).id, (S.P[0].removed||[]).indexOf(s)>=0, S.P[0].hand.length, S.P[0].ener.length, limitOf(0)];`, r => r[0] === 'WXDi-P11-010B' && r[1] === true && r[2] === 5 && r[3] === 5 && r[4] === 9);
T('FLY ME TO THE FUTURE：直前のターンに2枚クラッシュでバニッシュ＋2枚引く', `${base} S.prevTf=[{lifeCrashN:2},{}]; var s=T.put(1,"WX24-D5-15","signi",0); var u=T.put(0,"${p(1)}","check"); var h=S.P[0].hand.length; T.q=[0]; await T.run(0, async()=>{ await FX["FLY ME TO THE FUTURE"].use(ctxFor(u)); }); return [T.zone(s), S.P[0].hand.length-h];`, r => r[0] === 'ener' && r[1] === 2);
T('アロス・ピルルク MIRA：捨てたシグニをチェックゾーンへ、ターン終了時トラッシュ', `${base} T.put(0,"${p(6)}","lrig",1); var x=T.hand(0,"WX24-D5-15")[0]; T.q=[(q,s)=>[x], true]; await T.run(0, async()=>{ await fxDiscard(0,1,null,"t"); }); var z=T.zone(x); await T.phase("END"); return [z, T.zone(x)];`, r => r[0] === 'check' && r[1] === 'trash');
T('パントマイム：対戦相手のターン、可能ならばこのシグニを対象にする', `T.start("${BK}","${A}"); T.lrig(0,"WX24-D5-04"); T.lrig(1,"WXDi-P05-007"); var a=T.put(1,"WX24-D5-15","signi",0); var m=T.put(1,"${p(40)}","signi",1); var src=T.put(0,"WX24-D5-15","signi",0); var got; await T.run(0, async()=>{ got=await fxTarget(src,0,[a,m],{}); }); return got;`, r => r.length === 1 && r[0] !== undefined);
T('ミュウ=ブロッサム：指定ゾーンは《無》×5を支払わないと配置できない', `${base} S.P[1].zoneTax={0:S.turn+1}; S.P[1].ener.length=0; var h=T.hand(1,"WX24-D5-15")[0]; return [canPlaySigni(1,h,0), canPlaySigni(1,h,1)];`, r => r[0] !== '' && r[1] === '');
T('サシェ・モティエ：シグニのアタックに《無》《無》', `${base} var s=T.put(0,"WX24-D5-15","signi",0); S.P[0].sigAtkTax=S.turn; return atkTaxOf(s);`, r => r === 2);
T('Jユークボックス：トラッシュにスペル2枚以上で－されない', `${base} var j=T.put(1,"${p(62)}","signi",0); T.put(1,"WXDi-P05-052","trash"); T.put(1,"WXDi-P05-052","trash"); var b=T.pw(j); await T.run(0, async()=>{ FXL.pow(j,-5000,0); }); return T.pw(j)-b;`, r => r === 0);
T('ウトゥルス：手札から出せない・効果でも出せない（儀の効果以外）', `${base} T.lrig(0,"WXDi-P05-007"); var h=T.hand(0,"${p(50)}")[0]; var e=canPlaySigni(0,h,0); var ok; await T.run(0, async()=>{ ok=await fxPutField(h,0); }); return [e!=='', ok];`, r => r[0] === true && r[1] === false);
T('マリトッツォ：エナチャージ2で2回+2000', `${base} var m=T.put(0,"${p(73)}","signi",0); var b=T.pw(m); await T.run(0, async()=>{ FXL.ener(0,2); }); return T.pw(m)-b;`, r => r === 4000);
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
