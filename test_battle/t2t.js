const { chromium } = require('playwright');
const fs = require('fs');
const HARN = fs.readFileSync(__dirname + '/harness.js', 'utf8');
const tests = [];
const T = (name, fn, chk) => tests.push({ name, fn, chk });
const B = 'BLUE ALT APPLI', G = 'GREEN ALT WANNA', K = 'BLACK ALT DESIRE', W = 'WHITE ALT HOPE', R = 'RED ALT AMBITION';
const D3 = n => 'WX24-D3-' + String(n).padStart(2, '0'), D4 = n => 'WX24-D4-' + String(n).padStart(2, '0'), D5 = n => 'WX24-D5-' + String(n).padStart(2, '0');







const p=n=>'WXDi-P15-'+String(n).padStart(3,'0');
const base=`T.start("${K}","${B}"); T.lrig(0,"WXDi-P05-007"); T.lrig(1,"WX24-D5-04");`;
T('【ゲート】：置く→LOVIT +3000', `${base} var l=T.put(0,"${p(57)}","signi",0); var a=T.pw(l); T.q=[0]; await T.run(0, async()=>{ await placeGate(0); }); return [S.P[0].gates[0], T.pw(l)-a];`, r => r[0] === true && r[1] === 3000);
T('アルフォウジェラシー：次の相手ターン、12000以上を出せない', `${base} var j=T.put(0,"${p(39)}","lrig",0); T.q=[undefined,[]]; await T.enter(j); S.turn++; S.tp=1; var u=T.put(1,"${p(57)}","hand"); var ok; await T.run(1, async()=>{ ok=await fxPutField(u,1); }); return [ok, T.zone(u)];`, r => r[0] === false && r[1] === 'hand');
T('アルフォウソーンアイビー：ダメージの代わりにデッキ3枚トラッシュ', `${base} var j=T.put(0,"${p(41)}","lrig",0); T.q=[false,false]; await T.enter(j); var d=S.P[0].deck.length, ok=dmgShield(0,null); return [ok, d-S.P[0].deck.length];`, r => r[0] === true && r[1] === 3);
T('大罠 あや：コインを支払ったとき＜闘争派＞を場に出す', `${base} var a=T.put(0,"${p(55)}","signi",0); var m=T.put(0,"${p(68)}","signi",1); var t=T.put(0,"${p(72)}","trash"); S.P[0].coins=3; await T.act(m,0); return [T.zone(t), S.P[0].coins];`, r => r[0] === 'signi' && r[1] === 1);
T('解放者リル：トラッシュのライズシグニを条件を満たして出す', `T.start("${R}","${B}"); T.lrig(0,"${p(6)}"); T.lrig(1,"WX24-D5-04"); var y=T.put(0,"${p(60)}","signi",0); var m=T.put(0,"${p(49)}","trash"); T.ener(0,"${p(63)}",2); await T.act(S.P[0].lrig[1][S.P[0].lrig[1].length-1],0); var L=locate(m); return [T.zone(m), L&&L.idx];`, r => r[0] === 'signi' && r[1] === 1);
T('シモン・バール：効果で出すときもトラッシュの＜解放派＞を下に', `T.start("${R}","${B}"); T.lrig(0,"${p(6)}"); T.lrig(1,"WX24-D5-04"); var y=T.put(0,"${p(60)}","trash"); var s=T.put(0,"${p(48)}","trash"); T.q=[undefined,false]; var ok; await T.run(0, async()=>{ ok=await fxPutField(s,0); }); return [ok, T.zone(y), underCards(s).length];`, r => r[0] === true && r[1] === 'signi' && r[2] === 1);
T('メル：場を離れたとき下にあったシグニをダウン状態で出す', `T.start("${R}","${B}"); T.lrig(0,"${p(6)}"); T.lrig(1,"WX24-D5-04"); var y=T.put(0,"${p(60)}","signi",0); var m=T.put(0,"${p(49)}","signi",0); T.ener(0,"${p(63)}",2); await T.run(1, async()=>{ FXL.bounce(m); }); return [T.zone(m), T.zone(y), C(y).down];`, r => r[0] === 'hand' && r[1] === 'signi' && r[2] === true);
T('幻竜 遊月：上の＜解放派＞が自動能力を得る', `${base} var y=T.put(0,"${p(60)}","signi",0); var d=T.put(0,"${p(62)}","signi",0); return gainedOf(d).some(k=>String(k).indexOf("yuzukiEner")===0);`, r => r === true);
T('中罠 デジロック：相手ターン、白のシグニは相手の効果で能力を失わない', `T.start("${W}","${B}"); T.lrig(0,"WXDi-P05-007"); T.lrig(1,"WX24-D5-04"); var g=T.put(0,"${p(85)}","signi",0); S.tp=1; FXL.lose(g,1); return fxLost(g);`, r => r === false);
T('リメンバ・リストレイント：対戦相手の【起】コスト＋《無》', `${base} var j=T.put(0,"${p(33)}","lrig",0); await T.enter(j); var u=T.put(1,"${p(85)}","signi",0); return actCost(u,{e:{}})["無"];`, r => r === 1);
T('オープン・ゲート：【ゲート】のあるゾーンに出す', `${base} S.P[0].gates=[false,true,false]; var x=T.put(0,"${p(76)}","deck"); var u=T.put(0,"${p(79)}","check"); await T.run(0, async()=>{ await FX["オープン・ゲート"].use(ctxFor(u)); }); var L=locate(x); return [T.zone(x), L&&L.slot];`, r => r[0] === 'signi' && r[1] === 1);
T('パワーオブストラグル：③④を選ぶ', `${base} var s=T.put(0,"${p(72)}","signi",0); var a=T.pw(s), d=S.P[1].deck.length; var u=T.put(0,"${p(2)}","check"); T.q=[2,2,undefined]; await T.run(0, async()=>{ await FX["パワーオブストラグル"].use(ctxFor(u)); }); return [d-S.P[1].deck.length, T.pw(s)-a];`, r => r[0] === 10 && r[1] === 10000);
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
