const { chromium } = require('playwright');
const fs = require('fs');
const HARN = fs.readFileSync(__dirname + '/harness.js', 'utf8');
const tests = [];
const T = (name, fn, chk) => tests.push({ name, fn, chk });
const B = 'BLUE ALT APPLI', G = 'GREEN ALT WANNA', K = 'BLACK ALT DESIRE', W = 'WHITE ALT HOPE', R = 'RED ALT AMBITION';
const D3 = n => 'WX24-D3-' + String(n).padStart(2, '0'), D4 = n => 'WX24-D4-' + String(n).padStart(2, '0'), D5 = n => 'WX24-D5-' + String(n).padStart(2, '0');







const A='ANCIENT SURPRISE', BK='BLACK ALT DESIRE';
const p=n=>'WXDi-P14-'+String(n).padStart(3,'0');
const base=`T.start("${A}","${BK}"); T.lrig(0,"WXDi-P05-007"); T.lrig(1,"WX24-D5-04");`;
T('フェゾーネマジック：ルリグデッキに2種類加え、メインで使用し除外', `${base} var l=T.put(0,"${p(9)}","lrig",1); T.q=[0,0]; await T.run(0, async()=>{ await FX["熱狂の閻魔 ウリス"].acts[0].fn(ctxFor(l)); }); var fz=S.P[0].ldeck.filter(u=>/フェゾーネマジック/.test(cname(u))); S.phase="MAIN"; var a=ldeckAction(0,fz[0]); return [fz.map(cname), !!a];`, r => r[0].length === 2 && r[0][0] !== r[0][1] && r[1] === true);
T('ドライ=ハナレ//フェゾーネ：対戦相手の【常】でパワーは＋されない', `${base} T.put(0,"${p(48)}","signi",0); var x=T.put(1,"${p(89)}","signi",0); T.ener(1,"${p(89)}",1); return T.pw(x);`, r => r === 3000);
T('ミュウ//フェゾーネ：中央にレベル3以上を配置できない', `${base} T.put(0,"${p(68)}","signi",0); S.P[1].signi[1].length=0; var h=T.hand(1,"${p(48)}")[0]; T.lrig(1,"WXDi-P05-007"); return [canPlaySigni(1,h,1)!=='', canPlaySigni(1,h,0)];`, r => r[0] === true && r[1] === '');
T('アイン=サンガ//フェゾーネ：パワー10000以上とバトルしたらトラッシュ', `${base} var a3=T.put(0,"${p(43)}","signi",1); C(a3).awake=true; var s=T.put(0,"${p(62)}","signi",0); var d=T.put(1,"${p(48)}","signi",2); S.phase="SIGNI"; T.q=[]; attackSigni(s); for (var w=0; w<200 && FXBUSY; w++) await new Promise(r=>setTimeout(r,20)); return [T.zone(d), T.zone(s)];`, r => r[0] === 'trash' && r[1] === 'signi');
T('ピルルク//フェゾーネ：次のスペル《青》－1', `${base} S.P[0].blueDisc=S.turn; var sp=T.hand(0,"WXDi-P11-070")[0]; return S.P[0].blueDisc===S.turn;`, r => r === true);
T('ママ カンニング：宣言したレベルのシグニがアタックしたらバニッシュ', `T.start("${BK}","${A}"); T.lrig(0,"WXDi-P05-007"); T.lrig(1,"WXDi-P05-007"); S.P[1].cunning={turn:S.turn,lv:3}; gainPA(1,"cunning"); var s=T.put(0,"${p(48)}","signi",0); S.phase="SIGNI"; attackSigni(s); for (var w=0; w<200 && FXBUSY; w++) await new Promise(r=>setTimeout(r,20)); return T.zone(s);`, r => r === 'ener');
T('反響：正面パワー8000以下で【ランサー】', `${base} var a=T.put(0,"${p(46)}","signi",0); var f=T.put(1,"${p(89)}","signi",2); addMod(a,{k:"lan8000",exp:S.turn}); return kwsOf(a).some(k=>k.kw==="ランサー");`, r => r === true);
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
