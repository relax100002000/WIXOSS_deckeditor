const { chromium } = require('playwright');
const fs = require('fs');
const HARN = fs.readFileSync(__dirname + '/harness.js', 'utf8');
const tests = [];
const T = (name, fn, chk) => tests.push({ name, fn, chk });
const B = 'BLUE ALT APPLI', G = 'GREEN ALT WANNA', K = 'BLACK ALT DESIRE', W = 'WHITE ALT HOPE', R = 'RED ALT AMBITION';
const D3 = n => 'WX24-D3-' + String(n).padStart(2, '0'), D4 = n => 'WX24-D4-' + String(n).padStart(2, '0'), D5 = n => 'WX24-D5-' + String(n).padStart(2, '0');







const p=n=>'WXDi-P16-'+String(n).padStart(3,'0');
const base=`T.start("${K}","${B}"); T.lrig(0,"WXDi-P05-007"); T.lrig(1,"WX24-D5-04");`;
T('NEXT GATE：裏返してウトゥルスにグロウ、下1枚ルリグトラッシュ・相手シグニ除外', `T.start("${W}","${B}"); T.lrig(0,"WXDi-P05-007"); T.lrig(0,"${p(8)}"); T.lrig(1,"WX24-D5-04"); var o=T.put(1,"WX24-D5-15","signi",0); S.flags.grew=false; var u=T.put(0,"WXDi-P16-001A","check"); await T.run(0, async()=>{ await FX["NEXT GATE"].use(ctxFor(u)); }); return [C(center(0)).id, S.P[0].lrig[1].length, T.zone(o)];`, r => r[0] === 'WXDi-P16-001B' && r[1] === 3 && r[2] === null);
T('純白の防壁：白のルリグ3体で《白》×3減る', `T.start("${W}","${B}"); T.lrig(0,"${p(8)}"); T.put(0,"${p(32)}","lrig",0); T.put(0,"${p(33)}","lrig",2); T.lrig(1,"WX24-D5-04"); var u=T.put(0,"${p(3)}","check"); return JSON.stringify(FX["純白の防壁"].costMod(ctxFor(u),{"白":3,"無":1}));`, r => r === '{"無":1}');
T('ブラック・サプライズ：自分の効果のマイナス2倍・バニッシュはトラッシュ', `${base} var o=T.put(1,"WX24-D5-15","signi",0); var a=T.pw(o); var u=T.put(0,"${p(7)}","check"); await T.run(0, async()=>{ await FX["ブラック・サプライズ"].use(ctxFor(u)); FXL.pow(o,-1000,0); }); var d=a-T.pw(o); await T.run(0, async()=>{ FXL.banish(o, null); }); return [d, T.zone(o)];`, r => r[0] === 2000 && r[1] === 'trash');
T('D-(A)LIVE!!：相手の効果でデッキはトラッシュに移動しない', `${base} S.P[0].dalive=S.turn+1; S.turn++; S.tp=1; var n=S.P[0].deck.length; await T.run(1, async()=>{ FXL.mill(0,3,1); }); return n-S.P[0].deck.length;`, r => r === 0);
T('アザエラ「無敵の盾」：このターン敗北しない', `${base} var j=T.put(0,"${p(41)}","lrig",0); var l=S.P[0].life.length; await T.enter(j); lose(0,"テスト"); return [S.winner, l-S.P[0].life.length];`, r => r[0] == null && r[1] === 1);
T('幻蟲 ミュウ//ディソナ：相手のレベル2以下の【出】は発動しない', `${base} T.put(0,"${p(84)}","signi",0); var j=T.put(1,"${p(80)}","hand"); T.hand(1,"WX24-D5-15",1); await T.run(1, async()=>{ await fxPutField(j,1); }); return T.lastLog(6).some(m=>m.indexOf("発動しない")>=0);`, r => r === true);
T('L・マイク：チーム3体でなければ色を失う', `${base} var m=T.put(0,"${p(86)}","ener"); return colorsU(m).length;`, r => r === 0);
T('羅星姫 サシェ//ディソナ：《白》《無》《無》で相手のリミット－1', `${base} T.put(0,"${p(47)}","signi",0); T.ener(0,"${p(61)}",3); var a=limitOf(1); await T.run(0, async()=>{ fire("atkStart",{p:0}); }); return a-limitOf(1);`, r => r === 1);
T('導きを集う ガブリエラ：ライフ2枚以下ならインビンシブル・ストーリーのコスト減', `T.start("${W}","${B}"); T.lrig(0,"${p(9)}"); T.lrig(1,"WX24-D5-04"); S.P[0].life.splice(2); var g=center(0); await T.act(g,0); var z=S.P[0].ldeck.find(x=>C(x).id==="WXDi-P16-TK01"); return [!!z, z&&C(z).costDisc===S.turn];`, r => r[0] === true && r[1] === true);
T('収斂せし扉 アト=トレ：エナと手札合計5枚以上でライフ+1', `T.start("${G}","${B}"); T.lrig(0,"${p(12)}"); T.lrig(1,"WX24-D5-04"); T.ener(0,"WX24-D5-15",3); T.hand(0,"WX24-D5-15",2); var l=S.P[0].life.length; await T.act(center(0),1); return [S.P[0].life.length-l, S.P[0].ener.length, S.P[0].hand.length];`, r => r[0] === 1 && r[1] === 0 && r[2] === 0);
T('混天 A・アロー：チームでルリグアタック、相手が何もしなければクラッシュ', `T.start("${R}","${B}"); T.lrig(0,"${p(10)}"); T.put(0,"${p(37)}","lrig",0); T.put(0,"${p(42)}","lrig",2); T.lrig(1,"WX24-D5-04"); T.put(0,"${p(88)}","signi",0); var l=S.P[1].life.length; T.q=[3]; await T.run(0, async()=>{ fire("attack",{u:center(0),p:0,lrig:true}); }); return [colorsU(signiOf(0)[0]).length>0, l-S.P[1].life.length];`, r => r[0] === true && r[1] === 1);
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
