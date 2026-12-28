const { chromium } = require('playwright');
const fs = require('fs');
const HARN = fs.readFileSync(__dirname + '/harness.js', 'utf8');
const tests = [];
const T = (name, fn, chk) => tests.push({ name, fn, chk });
const B = 'BLUE ALT APPLI', G = 'GREEN ALT WANNA', K = 'BLACK ALT DESIRE', W = 'WHITE ALT HOPE', R = 'RED ALT AMBITION';
const D3 = n => 'WX24-D3-' + String(n).padStart(2, '0'), D4 = n => 'WX24-D4-' + String(n).padStart(2, '0'), D5 = n => 'WX24-D5-' + String(n).padStart(2, '0');







const p=n=>'WX24-P2-'+String(n).padStart(3,'0');
const base=`T.start("${K}","${B}"); T.lrig(0,"WXDi-P05-007"); T.lrig(1,"WX24-D5-04");`;
T('グレイブ・イブニング：指定したシグニゾーンは後から置いたシグニも－5000', `${base} var u=T.put(0,"${p(39)}","check"); T.q=[1,[]]; await T.run(0, async()=>{ await FX["グレイブ・イブニング"].use(ctxFor(u)); }); var s=T.put(1,"WX24-D5-15","signi",1); return [T.pw(s), parseInt(CR(s)[POWER],10)];`, r => r[1] - r[0] === 5000);
T('ホワイト・ウィッシュ：ルリグデッキの白アーツでコスト《白×3》減る', `T.start("${W}","${B}"); T.lrig(0,"WXDi-P05-007"); T.lrig(1,"WX24-D5-04"); var w=T.put(0,"${p(2)}","ldeck"); var a=T.put(0,"WX24-P1-018","ldeck"); S.phase="ARTS1"; T.q=[[a]]; var o=T.put(1,"WX24-D5-15","signi",0); await T.use(0,w); return [T.zone(w), T.zone(a)];`, r => r[0] === 'ltrash' && r[1] === 'ltrash');
T('カレイドスコープ：アシストのグロウでルリグタイプ無視', `${base} var a=T.put(0,"WXDi-P15-031","lrig",0); var b=T.put(0,"WX24-P2-044","ldeck"); var n0=growCandidates(0,0).indexOf(b); S.P[0].kaleido=S.turn; return [n0, growCandidates(0,0).indexOf(b)>=0];`, r => r[1] === true);
T('ブラック・ウィッシュ：他のシグニ2体をトラッシュしないとアタックできない', `${base} var x=T.put(1,"WX24-D5-15","signi",0); addMod(x,{k:"bwish",exp:S.turn}); var ok1; await T.run(1, async()=>{ ok1=await payAtkTax(x); }); var y=T.put(1,"WX24-D5-15","signi",1), z=T.put(1,"WX24-D5-15","signi",2); var ok2; await T.run(1, async()=>{ ok2=await payAtkTax(x); }); return [ok1, ok2, T.zone(y), T.zone(z)];`, r => r[0] === false && r[1] === true && r[2] === 'trash' && r[3] === 'trash');
T('BUNNY CHARGE：アタックフェイズ終了時に＜遊具＞を出す', `${base} var u=T.put(0,"${p(80)}","check"); T.hand(0,"WX24-D5-15",1); var t=T.put(0,"${p(74)}","hand"); T.q=[[S.P[0].hand.find(x=>x!==t)]]; await T.run(0, async()=>{ await FX["BUNNY CHARGE"].use(ctxFor(u)); }); S.phase="LRIG"; await T.phase("END"); return T.zone(t);`, r => r === 'signi');
T('凶魔姫 ハデス：効果で離れたら発動、パワー0のバニッシュでは発動しない', `${base} var h=T.put(0,"${p(58)}","signi",0); var t0=S.P[0].trash.length; await T.run(1, async()=>{ FXL.bounce(h); }); var a=S.P[0].trash.length-t0; var h2=T.put(0,"${p(58)}","signi",1); FXL.pow(h2,-20000,1); var t1=S.P[0].trash.length; await T.run(1, async()=>{ ruleCheck(); }); return [a>=2, S.P[0].trash.length-t1];`, r => r[0] === true && r[1] === 0);
T('羅闘植 ローザリ：エナのレベル2の＜植物＞と入れ替え', `T.start("${G}","${B}"); T.lrig(0,"WX24-D4-04"); T.lrig(1,"WX24-D5-04"); var r=T.put(0,"${p(82)}","signi",0); var y=T.put(0,"${p(84)}","ener"); await T.run(0, async()=>{ fire("mainStart",{p:0}); }); return [T.zone(r), T.zone(y)];`, r => r[0] === 'ener' && r[1] === 'signi');
T('参式 一衣：エナの＜植物＞でガード', `T.start("${G}","${B}"); T.lrig(0,"WXDi-P05-007"); T.lrig(1,"${p(26)}"); T.ener(1,"${p(81)}",1); var L=S.P[1].life.length; S.phase="LRIG"; T.q=[0]; await T.atkL(); return [S.P[1].life.length===L, S.P[1].ener.length];`, r => r[0] === true && r[1] === 0);
T('満月の使徒 小湊るう子：夢限の理で全部デッキに戻し6枚', `T.start("${W}","${B}"); T.lrig(0,"${p(14)}"); T.lrig(1,"WX24-D5-04"); T.put(0,"WX24-D5-15","signi",0); T.hand(1,"WX24-D5-15",3); await T.act(center(0),0); return [S.P[0].hand.length, S.P[1].hand.length, signiOf(0).length];`, r => r[0] === 6 && r[1] === 6 && r[2] === 0);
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
