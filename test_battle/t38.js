const { chromium } = require('playwright');
const fs = require('fs');
const HARN = fs.readFileSync(__dirname + '/harness.js', 'utf8');
const tests = [];
const T = (name, fn, chk) => tests.push({ name, fn, chk });
const B = 'BLUE ALT APPLI', G = 'GREEN ALT WANNA', K = 'BLACK ALT DESIRE', W = 'WHITE ALT HOPE', R = 'RED ALT AMBITION';
const D3 = n => 'WX24-D3-' + String(n).padStart(2, '0'), D4 = n => 'WX24-D4-' + String(n).padStart(2, '0'), D5 = n => 'WX24-D5-' + String(n).padStart(2, '0');







const p=n=>'SPDi43-'+String(n).padStart(2,'0');
T('暗躍の喫茶：旧弾のトラッシュ検索（マキナウィングスラッシュ）でもレベル1のシグニとして選べる', `T.start("${K}","${W}"); T.lrig(0,"WX24-D5-04"); T.lrig(1,"WX24-D1-04"); var k=T.put(0,"WX26-P2-084","trash"); var m=T.put(0,"WXDi-D07-009","ldeck"); T.q=[[k]]; await T.run(0, async()=>{ await FX["マキナウィングスラッシュ"].enter[1](ctxFor(m)); }); return T.zone(k);`, r => r === 'hand');
T('プリンセス・ネージュ：このターン、トラッシュのシグニの能力も失う（ニホニンギョの【起】は使えない）', `T.start("${K}","${W}"); T.lrig(0,"WX24-D5-04"); T.lrig(1,"WX24-D1-04"); var n=T.put(1,"WX26-P2-065","trash"); var a=!!fxDef(n); S.P[1].neigeLose=S.turn; var b=!!fxDef(n); var f=T.put(1,"WX26-P2-065","signi",0); return [a,b,!!fxDef(f), fxLost(f)];`, r => r[0] === true && r[1] === false && r[2] === true && r[3] === true);
T('ゆかゆか：ルリグが場を離れていれば《無》の支払いは不要', `T.start("${W}","${G}"); T.lrig(0,"WX24-D1-04"); T.lrig(1,"WX24-D4-04"); var w=T.put(1,"WX26-P2-097","signi",0); S.P[0].yukaTax=S.turn+1; S.tp=1; var b=power(w); T.q=[]; await T.run(1, async()=>{ fire("turnEnd",{p:1}); }); return power(w)-b;`, r => r === 2000);
T('まほまほ：裏向きでルリグゾーンに置いた手札を盤面に表示、ターン終了時に戻る', `T.start("${K}","${W}"); T.lrig(0,"${p(2)}"); T.lrig(1,"WX24-D1-04"); T.hand(1,"WX24-D1-11",3); T.q=[]; await T.act(center(0),0); var n=(S.P[1].ransom||[]).length, h=S.P[1].hand.length; render(); var shown=document.querySelectorAll('.card').length>0; await T.phase("END"); await new Promise(r=>setTimeout(r,80)); await T.wait(); return [n,h,S.P[1].hand.length, shown, (S.P[1].ransom||[]).length];`, r => r[0] === 3 && r[1] === 0 && r[2] >= 3 && r[4] === 0);
T('カード名の宣言：入力式（候補は全カード名、対戦相手の場にないカード名も宣言できる）', `T.start("${W}","${K}"); T.lrig(0,"WX26-P2-015"); T.lrig(1,"WX24-D5-04"); var seen=null; T.q=[(pp,sp)=>{ seen=sp; return "幻水 ダツ"; }]; await T.act(center(0),0); var d=T.put(1,"WX24-D3-17","signi",0); return [seen && seen.k, seen && seen.names.length > 500, fxLost(d)];`, r => r[0] === 'name' && r[1] === true && r[2] === true);
T('バイブスMAX：別々の効果なら2回、1つの効果で複数枚なら1回', `T.start("${W}","${K}"); T.lrig(0,"${p(11)}"); T.lrig(1,"WX24-D5-04"); var ce=center(0); T.q=[]; await T.act(ce,1); var xs=[0,1,2].map(()=>T.put(0,"WX24-D1-11","trash")); C(ce).down=true; await T.run(0, async()=>{ FXL.toHand(xs[0]); FXL.toHand(xs[1]); }); var a=!C(ce).down; C(ce).down=true; await T.run(0, async()=>{ FXL.toHand(xs[2]); }); var b=!C(ce).down; C(ce).down=true; var y=T.put(0,"WX24-D1-12","trash"); await T.run(0, async()=>{ FXL.toHand(y); }); return [a,b,!C(ce).down];`, r => r[0] === true && r[1] === true && r[2] === false);
T('コードラビリンス Mミラーボ：対戦相手のシグニをゾーン指定で配置し直す', `T.start("${K}","${W}"); T.lrig(0,"WX24-D5-04"); T.lrig(1,"WX24-D1-04"); var o1=T.put(1,"WX24-D1-11","signi",0); var o2=T.put(1,"WX24-D1-19","signi",1); var m=T.put(0,"${p(20)}","signi",0); T.q=[2,0]; await T.enter(m); return [locate(o1).slot, locate(o2).slot, S.P[1].signi[1].length];`, r => r[0] === 2 && r[1] === 0 && r[2] === 0);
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
		try { r = await Promise.race([page.evaluate('(async()=>{' + t.fn + '})()'), new Promise((_, rj) => setTimeout(() => rj(new Error('TIMEOUT')), 15000))]); } catch (e) { err = e.message; }
		const errs = await page.evaluate('S ? T.errs() : []').catch(() => []);
		const good = !err && t.chk(r) && !errs.length;
		if (good) pass++; else { fail++; console.log('FAIL', t.name, JSON.stringify(r), err || '', errs.join(' | ')); const lg = await page.evaluate('T.lastLog(14)').catch(() => []); console.log('   ', lg.join(' / ')); }
	}
	console.log('pass', pass, 'fail', fail, 'pageerrors', perr.slice(0, 5));
	await browser.close();
})();
