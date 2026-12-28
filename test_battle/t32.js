const { chromium } = require('playwright');
const fs = require('fs');
const HARN = fs.readFileSync(__dirname + '/harness.js', 'utf8');
const tests = [];
const T = (name, fn, chk) => tests.push({ name, fn, chk });
const B = 'BLUE ALT APPLI', G = 'GREEN ALT WANNA', K = 'BLACK ALT DESIRE', W = 'WHITE ALT HOPE', R = 'RED ALT AMBITION';
const D3 = n => 'WX24-D3-' + String(n).padStart(2, '0'), D4 = n => 'WX24-D4-' + String(n).padStart(2, '0'), D5 = n => 'WX24-D5-' + String(n).padStart(2, '0');







const p=n=>'WX25-P2-'+String(n).padStart(3,'0');
const base=`T.start("${K}","${B}"); T.lrig(0,"WXDi-P05-007"); T.lrig(1,"WX24-D5-04");`;
T('ララ・ルー"Craft"：レゾナ1枚をルリグデッキに加える', `T.start("${R}","${K}"); T.lrig(1,"WX24-D5-04"); var l=T.put(0,"${p(17)}","lrig",1); var n=S.P[0].ldeck.length; T.q=[1]; await T.enter(l); var x=S.P[0].ldeck[S.P[0].ldeck.length-1]; return [fxName(l), S.P[0].ldeck.length-n, CR(x)[NAME], resonaN(x)];`, r => r[1] === 1 && r[2] === 'コードヒート ウィクロンジャーロボ' && r[3] === 3);
T('スター・ダスト：対戦相手の【ガード】に《無》追加、ルリグバリアを得る【起】', `T.start("${W}","${K}"); T.lrig(0,"WX24-D1-04"); T.lrig(1,"WX24-D5-04"); var a=T.put(0,"${p(1)}","ldeck"); await T.use(0,a); await new Promise(r=>setTimeout(r,80)); await T.wait(); return [guardTax(1), actsOf(center(0)).some(function(x){ return /スター・ダスト/.test(x.label); })];`, r => r[0] === 1 && r[1] === true);
T('夢幻泡影：パワー12000以上のシグニによってダメージを受けない', `${base} S.P[0].noDmg12k=S.turn; var o=T.put(1,"WX24-D5-15","signi",0); FXL.pow(o,5000,1); var L=S.P[0].life.length; await T.run(1, async()=>{ await damageA(0,1,o); }); return [T.pw(o), L-S.P[0].life.length];`, r => r[0] >= 12000 && r[1] === 0);
T('羅輝石 スフェーン：対戦相手の効果で離れる代わりに《緑》《無》でこの能力を失う', `T.start("${G}","${K}"); T.lrig(0,"WX24-D4-04"); T.lrig(1,"WX24-D5-04"); var sp=T.put(0,"${p(59)}","signi",0); var g=T.put(0,"WX24-D4-12","signi",1); T.ener(0,"WX24-D4-11",2); S.tp=1; T.q=[true]; await T.run(1, async()=>{ FXL.bounce(g); }); return [T.zone(g), modsOf(sp,"sphOff").length, S.P[0].ener.length];`, r => r[0] === 'signi' && r[1] === 1 && r[2] === 0);
T('ウィクロンジャーロボ：対戦相手の効果で離れる代わりにダウン（1回）', `${base} var x=mk("WX25-P2-TK04",0); S.P[0].signi[0].push(x); C(x).isCraft=true; await T.run(1, async()=>{ FXL.banish(x, center(1)); }); var z1=T.zone(x), d1=C(x).down; await T.run(1, async()=>{ FXL.bounce(x); }); return [z1, d1, T.zone(x)];`, r => r[0] === 'signi' && r[1] === true && r[2] === null);
T('幻蟲 ヒグラシ②：【チャーム】付きならマイナス3倍', `${base} var o=T.put(1,"WX24-D5-15","signi",0); var ch=T.put(1,"WX24-D5-11","trash"); attachCharm(ch,o); var h=T.put(0,"${p(103)}","signi",1); T.ener(0,"${p(98)}",1); T.q=[true,[o],1]; await T.enter(h); var b=T.pw(o); await T.run(0, async()=>{ FXL.pow(o,-2000,0); }); return [b-T.pw(o), T.lastLog(6), modsOf(o,"triMinus").length];`, r => r[0] === 6000);
T('蒼穹将姫 ニヴルヘイム：対戦相手はドローフェイズに1枚まで', `${base} var x=mk("WX25-P2-TK05",0); S.P[0].signi[0].push(x); return drawLimitReasons(1).length;`, r => r >= 1);
T('ソウイ=スリー ワンサイド：対戦相手が分けた束を捨てさせる', `T.start("${B}","${K}"); T.lrig(0,"${p(22)}"); T.lrig(1,"WX24-D5-04"); var h=T.hand(1,"WX24-D5-11",4); T.q=[[h[0]],1]; await T.act(center(0),0); return [S.P[1].hand.filter(function(x){ return h.indexOf(x)>=0; }).length, T.zone(h[0])];`, r => r[0] === 1 && r[1] === 'hand');
T('コードハート Cメラ：相手ターンに対戦相手の効果で手札に加わると1枚捨てる', `${base} T.put(0,"${p(63)}","signi",0); S.tp=1; S.phase="MAIN"; var h0=S.P[1].hand.length; await T.run(1, async()=>{ FXL.draw(1,2); }); return S.P[1].hand.length-h0;`, r => r === 1);
T('トライデント・サンダー（リコレクト）：表記と異なるパワーのシグニでアタックできない', `${base} var o=T.put(1,"WX24-D5-15","signi",0); var o2=T.put(1,"WX24-D5-15","signi",1); S.P[1].tridentT=S.turn; FXL.pow(o,1000,1); return [cantAttack(o), cantAttack(o2)];`, r => r[0] === true && r[1] === false);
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
