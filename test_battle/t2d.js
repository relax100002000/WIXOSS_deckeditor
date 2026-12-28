const { chromium } = require('playwright');
const fs = require('fs');
const HARN = fs.readFileSync(__dirname + '/harness.js', 'utf8');
const tests = [];
const T = (name, fn, chk) => tests.push({ name, fn, chk });
const B = 'BLUE ALT APPLI', G = 'GREEN ALT WANNA', K = 'BLACK ALT DESIRE', W = 'WHITE ALT HOPE', R = 'RED ALT AMBITION';
const D3 = n => 'WX24-D3-' + String(n).padStart(2, '0'), D4 = n => 'WX24-D4-' + String(n).padStart(2, '0'), D5 = n => 'WX24-D5-' + String(n).padStart(2, '0');







const A='ANCIENT SURPRISE', BK='BLACK ALT DESIRE';
const p=n=>'WXDi-P03-'+String(n).padStart(3,'0');
const base=`T.start("${A}","${BK}"); T.lrig(0,"WXDi-D01-004"); T.lrig(1,"WX24-D5-04");`;
T('G-G-G：最初のグロウでエナチャージ1（2回目はなし）', `${base} S.P[0].ggg=true; S.phase="MAIN"; var e=S.P[0].ener.length; var g=T.put(0,"WXDi-D01-006","ldeck"); T.ener(0,"WX24-D5-11",3); e=S.P[0].ener.length; doGrow(0,1,g); await T.wait(); var d1=S.P[0].ener.length-e; var g2=T.put(0,"WXDi-D01-009","ldeck"); e=S.P[0].ener.length; var c2=costTotal(parseCost(CR(g2)[COST])); doGrow(0,1,g2); await T.wait(); return [d1+costTotal(parseCost(CR(g)[COST])), S.P[0].ener.length-e+c2];`, r => r[0] === 1 && r[1] === 0);
T('アキノ＊クラップ：対戦相手のターンに「バニッシュされない」', `T.start("${BK}","${A}"); T.lrig(0,"WX24-D5-04"); T.lrig(1,"WXDi-D01-004"); var s=T.put(1,"WX24-D5-15","signi",0); T.ener(1,"WX24-D5-11",2); var a=T.put(1,"${p(10)}","ldeck"); T.q=[undefined,undefined,(q,x)=>[s]]; await T.run(1, async()=>{ moveTo(a,{p:1,zone:"lrig",slot:0}); onEnterField(a,1,"ldeck"); }); await T.wait(); await T.run(0, async()=>{ FXL.banish(s,null); }); return T.zone(s);`, r => r === 'signi');
T('ヒラナ＊スタンプ：相手は1以上のエナコストを払えない', `T.start("${BK}","${A}"); T.lrig(0,"WX24-D5-04"); T.lrig(1,"WXDi-D01-004"); T.ener(1,"WX24-D5-11",5); var h=T.put(1,"${p(12)}","ldeck"); await T.run(1, async()=>{ moveTo(h,{p:1,zone:"lrig",slot:0}); onEnterField(h,1,"ldeck"); }); await T.wait(); return [S.P[0].noPay===S.turn, canAfford(0,{"無":1}), canAfford(0,{})];`, r => r[0] && !r[1] && r[2]);
T('ギロッポン：正面に配置しなければならない', `${base} T.put(0,"${p(43)}","signi",0); return [canPlaySigni(1, T.hand(1,"WX24-D5-15")[0], 0), canPlaySigni(1, T.hand(1,"WX24-D5-15")[0], 2)];`, r => typeof r[0] === 'string' && !r[1]);
T('ギロッポン：自分のターン、相手の効果で手札に戻らない／バニッシュは防げない', `${base} var g=T.put(0,"${p(43)}","signi",0); await T.run(1, async()=>{ S.fxSrc=null; FXL.bounce(g); }); var z1=T.zone(g); await T.run(1, async()=>{ FXL.banish(g,null); }); return [z1, T.zone(g)];`, r => r[0] === 'signi' && r[1] === 'ener');
T('エレナ：白ではないスペルは使用できない', `${base} T.put(1,"${p(52)}","signi",0); return contList().some(e=>e.t==="noSpellNonWhite");`, r => r === true);
T('ルベライト：相手シグニの対象になったら、そのシグニをバニッシュ', `${base} var rb=T.put(0,"${p(56)}","signi",0); var s=T.put(1,"WX24-D5-15","signi",0); await T.run(1, async()=>{ await fxTarget1(s,1,[rb],{title:"t"}); }); return T.zone(s);`, r => r === 'ener');
T('コッコ・ルピコ：中央でグロウコスト《無》1減', `${base} T.put(0,"${p(39)}","signi",1); return growDisc(0);`, r => r === 1);
T('ゴツトツコツ：場からエナ（バニッシュ）でエナ2枚以下ならエナチャージ', `${base} var g=T.put(0,"${p(73)}","signi",0); await T.run(1, async()=>{ FXL.banish(g,null); }); return S.P[0].ener.length;`, r => r === 2);
T('Uスレスボ：スペルが2枚トラッシュでも－2000は1回', `${base} T.put(0,"WXDi-P03-054","deck"); T.put(0,"WXDi-P03-054","deck"); var s=T.put(1,"WX24-D5-15","signi",0); var u=T.hand(0,"${p(83)}")[0]; var p0=T.pw(s); await T.play(0,u,0); return p0-T.pw(s);`, r => r === 2000);
T('3rdVerse：得た常時能力はあとから出たシグニにも+5000', `${base} var w=T.put(0,"${p(16)}","ldeck"); await T.run(0, async()=>{ moveTo(w,{p:0,zone:"lrig",slot:0}); onEnterField(w,0,"ldeck"); }); await T.wait(); var s=T.put(0,"WX24-D5-15","signi",2); return T.pw(s)-parseInt(CR(s)[POWER],10);`, r => r === 5000);
T('トビエイLB：相手が自分のシグニを選んでデッキの一番下へ', `${base} var s=T.put(1,"WX24-D5-15","signi",0); await T.run(0, async()=>{ await FX["幻水 トビエイ"].lb(ctxFor(T.put(0,"${p(69)}","trash"))); }); return T.zone(s);`, r => r === 'deck');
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
