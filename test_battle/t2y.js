const { chromium } = require('playwright');
const fs = require('fs');
const HARN = fs.readFileSync(__dirname + '/harness.js', 'utf8');
const tests = [];
const T = (name, fn, chk) => tests.push({ name, fn, chk });
const B = 'BLUE ALT APPLI', G = 'GREEN ALT WANNA', K = 'BLACK ALT DESIRE', W = 'WHITE ALT HOPE', R = 'RED ALT AMBITION';
const D3 = n => 'WX24-D3-' + String(n).padStart(2, '0'), D4 = n => 'WX24-D4-' + String(n).padStart(2, '0'), D5 = n => 'WX24-D5-' + String(n).padStart(2, '0');







const p=n=>'WX24-P4-'+String(n).padStart(3,'0');
const base=`T.start("${K}","${B}"); T.lrig(0,"WXDi-P05-007"); T.lrig(1,"WX24-D5-04");`;
T('レベル4ルリグ：ルリグトラッシュのレベル3と同じ名前として扱う', `T.start("${W}","${B}"); T.lrig(0,"${p(11)}"); T.put(0,"WX24-P1-011","ltrash"); T.lrig(1,"WX24-D5-04"); var e=T.put(0,"WX24-P1-039","signi",0); return T.pw(e)-12000;`, r => r === 3000);
T('レベル4ルリグ：レベル3の【自】能力を得る', `T.start("${B}","${K}"); T.lrig(0,"${p(17)}"); T.put(0,"WX24-P1-013","ltrash"); T.lrig(1,"WX24-D5-04"); var sp=T.put(0,"WX24-P1-071","trash"); var u=T.put(0,"WX24-P1-068","hand"); await T.run(0, async()=>{ await fxPutField(u,0); }); return T.zone(sp);`, r => r === 'hand');
T('クリスタル・ダスト：能力を持たないシグニは離れる場合トラッシュ', `${base} var o=T.put(1,"WX24-D5-15","signi",0); var u=T.put(0,"${p(2)}","check"); await T.run(0, async()=>{ await FX["クリスタル・ダスト"].use(ctxFor(u)); FXL.bounce(o); }); return T.zone(o);`, r => r === 'trash');
T('落葉帰根：シグニのクラッシュの代わりにデッキ10枚トラッシュ', `${base} var u=T.put(0,"${p(9)}","check"); await T.run(0, async()=>{ await FX["落葉帰根"].use(ctxFor(u)); }); var s=T.put(1,"WX24-D5-15","signi",0); var L=S.P[0].life.length; T.q=[true]; await T.run(1, async()=>{ await crashA(0,2,s); }); return S.P[0].life.length===L;`, r => r === true);
T('クロス・ソード：白と他の色を加えたら手札を捨ててガード', `T.start("${W}","${B}"); T.lrig(0,"WXDi-P05-007"); T.lrig(1,"WX24-D5-04"); var a=T.put(0,"WX24-P1-051","deck"); var b=T.put(0,"WX24-P1-058","deck"); var u=T.put(0,"${p(26)}","check"); T.q=[[b,a]]; await T.run(0, async()=>{ await FX["クロス・ソード"].use(ctxFor(u)); }); var x=T.put(0,"WX24-D5-15","hand"); return canGuardU(x);`, r => r === true);
T('フォース/メイデン イオナ：次のターン、そのシグニゾーンに配置できない', `T.start("${K}","${B}"); T.lrig(0,"${p(24)}"); T.lrig(1,"WX24-D5-04"); for (var i=0;i<4;i++) T.put(0,"WX24-P1-030","ltrash"); T.q=[1]; await T.act(center(0),0); var a=zoneOK(1,1); S.turn++; return [a, zoneOK(1,1), zoneOK(1,0)];`, r => r[0] === true && r[1] === false && r[2] === true);
T('轟砲 ハウザー：次にこのシグニの効果でバニッシュしたシグニはトラッシュ', `${base} var h=T.put(0,"${p(50)}","signi",0); await T.act(h,0); var o=T.put(1,"WX24-P3-059","signi",0); await T.run(0, async()=>{ FXL.banish(o,h); }); return T.zone(o);`, r => r === 'trash');
T('熾式 一衣：ダメージの代わりに《緑》《無》を支払う', `T.start("${G}","${B}"); T.lrig(0,"${p(21)}"); T.lrig(1,"WX24-D5-04"); for (var i=0;i<4;i++) T.put(0,"WX24-P1-030","ltrash"); T.ener(0,"WX24-D4-11",2); await T.act(center(0),0); var L=S.P[0].life.length; T.q=[true]; await T.run(1, async()=>{ await damageA(0,1,null); }); return [S.P[0].life.length===L, S.P[0].ener.length];`, r => r[0] === true && r[1] === 0);
T('ちより 最終章：あなたの効果でアタックは無効にならない', `${base} var s=T.put(0,"WX24-D5-15","signi",0); addMod(s,{k:"negAtk",once:true,self:true,exp:S.turn}); S.P[0].noSelfNeg=S.turn; var n; await T.run(0, async()=>{ n=await atkNegated(s); }); return n;`, r => r === false);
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
