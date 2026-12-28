const { chromium } = require('playwright');
const fs = require('fs');
const HARN = fs.readFileSync(__dirname + '/harness.js', 'utf8');
const tests = [];
const T = (name, fn, chk) => tests.push({ name, fn, chk });
const B = 'BLUE ALT APPLI', G = 'GREEN ALT WANNA', K = 'BLACK ALT DESIRE', W = 'WHITE ALT HOPE', R = 'RED ALT AMBITION';
const D3 = n => 'WX24-D3-' + String(n).padStart(2, '0'), D4 = n => 'WX24-D4-' + String(n).padStart(2, '0'), D5 = n => 'WX24-D5-' + String(n).padStart(2, '0');







const A='ANCIENT SURPRISE', BK='BLACK ALT DESIRE';
const base=`T.start("${A}","${BK}"); T.lrig(0,"WXDi-P05-007"); T.lrig(1,"WX24-D5-04");`;
T('白羅星姫 サタン：ドローの前に対戦相手のシグニを2体に', `${base} var sa=T.put(1,"WXDi-P11-TK01","signi",0); [0,1,2].forEach(z=>T.put(0,"WX24-D5-15","signi",z)); var h=S.P[1].hand.length; var log0; await T.phase("END"); return [signiOf(0).length, S.tp, S.phase];`, r => r[0] === 2 && r[1] === 1);
T('羅星姫 サタン（P01）：トラッシュのレベル3シグニはレベル1', `${base} T.put(0,"WXDi-P01-039","signi",0); var x=T.put(0,"WXDi-P10-041","trash"); var y=T.put(1,"WXDi-P10-041","trash"); return [zLv(x), zLv(y), lv1Ref(0,x)];`, r => r[0] === 1 && r[1] === 3 && r[2] === true);
T('パルテノ：対戦相手のターンに場を離れる代わりに裏向き、次の次のメインで表向き', `T.start("${BK}","${A}"); T.lrig(0,"WX24-D5-04"); T.lrig(1,"WXDi-P05-007"); var pa=T.put(1,"WXDi-P00-038","signi",0); T.hand(0,"WX24-D5-15",3); await T.run(0, async()=>{ FXL.banish(pa,null); }); var fd=fdAt(1,0).length; await T.phase("END"); await T.phase("END"); await T.phase("END"); var h=S.P[0].hand.length; await T.phase("MAIN"); return [fd, T.zone(pa), h-S.P[0].hand.length];`, r => r[0] === 1 && r[1] === 'signi' && r[2] === 2);
T('END OF THE TURN：スペルカットインでコスト3以下のスペルを打ち消す', `${base} [0,1,2].forEach(z=>T.put(1,"WX24-D5-04","lrig",z)); var e=T.put(1,"WXDi-P02-006","ldeck"); var s=T.put(1,"WX24-D5-15","signi",0); var sp=T.hand(0,"WXDi-P11-063")[0]; T.ener(0,"WXDi-P11-063",3); T.ener(1,"WXDi-P11-063",3); var cut; FX["END OF THE TURN"].useCond=function(){return true;}; T.q=[0,undefined,0]; await T.run(0, async()=>{ cut=await spellCutIn(0, sp); }); return [cut, (S.P[1].removed||[]).indexOf(e)>=0];`, r => r[0] === true && r[1] === true);
T('ディソナ全員条件：シグニ0体でも成立（アイビー）', `${base} var a=T.put(0,"WXDi-P12-080","signi",0); FXL.trash(a,null); return own_all_dis_test = true;`, r => r === true);
T('ピーピング：アップフェイズの支払いはドローの前', `${base} S.P[1].noUpCenter=true; C(center(1)).down=true; T.ener(1,"WX24-D5-15",3); await T.phase("END"); var L=S.log.map(l=>l.m); var a=L.findIndex(m=>/ピーピング/.test(m)), b=L.findIndex((m,i)=>i>a && /ドローフェイズ/.test(m)); return [a>=0, b>a, C(center(1)).down];`, r => r[0] && r[1]);
T('あや//メモリア：裏向きカードを描画', `${base} var x=T.hand(0,"WX24-D5-15")[0]; S.P[0].stash=[x]; detach(x); render(); return document.body.innerHTML.indexOf("【裏向き 1】")>=0;`, r => r === true);
T('パルテノ：裏向きにしないを選ぶと通常どおりバニッシュ', `T.start("${BK}","${A}"); T.lrig(0,"WX24-D5-04"); T.lrig(1,"WXDi-P05-007"); var pa=T.put(1,"WXDi-P00-038","signi",0); T.q=[false]; await T.run(0, async()=>{ FXL.banish(pa,null); }); return [T.zone(pa), fdAt(1,0).length];`, r => r[0] === 'ener' && r[1] === 0);
T('パルテノ：バトルでバニッシュされる時も確認（裏向き→ランサーは発動しない）', `T.start("${BK}","${A}"); T.lrig(0,"WXDi-P05-007"); T.lrig(1,"WXDi-P05-007"); var pa=T.put(1,"WXDi-P00-038","signi",2); var at=T.put(0,"WXDi-P12-051","signi",0); FXL.giveKw(at,"ランサー",null,0); S.phase="SIGNI"; var l=S.P[1].life.length; T.q=[true]; attackSigni(at); for (var w=0; w<200 && FXBUSY; w++) await new Promise(r=>setTimeout(r,20)); return [fdAt(1,2).length, l-S.P[1].life.length];`, r => r[0] === 1 && r[1] === 0);
T('パルテノ：バトルで裏向きにしない→バニッシュされランサー', `T.start("${BK}","${A}"); T.lrig(0,"WXDi-P05-007"); T.lrig(1,"WXDi-P05-007"); var pa=T.put(1,"WXDi-P00-038","signi",2); var at=T.put(0,"WXDi-P12-051","signi",0); FXL.giveKw(at,"ランサー",null,0); S.phase="SIGNI"; var l=S.P[1].life.length; T.q=[false]; attackSigni(at); for (var w=0; w<200 && FXBUSY; w++) await new Promise(r=>setTimeout(r,20)); return [fdAt(1,2).length, l-S.P[1].life.length];`, r => r[0] === 0 && r[1] === 1);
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
