const { chromium } = require('playwright');
const fs = require('fs');
const HARN = fs.readFileSync(__dirname + '/harness.js', 'utf8');
const tests = [];
const T = (name, fn, chk) => tests.push({ name, fn, chk });
const B = 'BLUE ALT APPLI', G = 'GREEN ALT WANNA', K = 'BLACK ALT DESIRE', W = 'WHITE ALT HOPE', R = 'RED ALT AMBITION';
const D3 = n => 'WX24-D3-' + String(n).padStart(2, '0'), D4 = n => 'WX24-D4-' + String(n).padStart(2, '0'), D5 = n => 'WX24-D5-' + String(n).padStart(2, '0');







const p=n=>'WX25-P1-'+String(n).padStart(3,'0');
const base=`T.start("${K}","${B}"); T.lrig(0,"WXDi-P05-007"); T.lrig(1,"WX24-D5-04");`;
T('ブースト：シャボン・リフレクション（追加コストを支払うと手札に戻す）', `T.start("${W}","${K}"); T.lrig(0,"WX24-D1-04"); T.lrig(1,"WX24-D5-04"); var o=T.put(1,"WX24-D5-15","signi",0); T.ener(0,"WX24-D1-11",3); var a=T.put(0,"${p(2)}","ldeck"); S.phase="ARTS1"; await T.use(0,a); await new Promise(r=>setTimeout(r,80)); await T.wait(); return [T.zone(o), S.P[0].ener.length, T.zone(a), T.lastLog(6), T.asks];`, r => r[0] === 'hand' && r[1] === 0 && r[2] === 'ltrash');
T('クロス／ヘブン：ウスピー（左）とセイデル（右）', `T.start("${R}","${K}"); T.lrig(0,"WX24-D2-04"); T.lrig(1,"WX24-D5-04"); var u=T.put(0,"${p(72)}","signi",0); var s2=T.put(0,"${p(76)}","signi",1); C(s2).down=true; var o=T.put(1,"WX24-D5-11","signi",1); T.ener(1,"WX24-D5-11",3); var cr=[isCross(u), isCross(s2)]; S.phase="SIGNI"; await T.atk(u); return [cr, T.zone(o), S.P[1].ener.length, T.lastLog(14)];`, r => r[0][0] && r[0][1] && r[1] === 'ener' && r[2] === 4);
T('幻怪 ヤミノザンシ：正面にアタックしたシグニとバトルしない', `${base} var u=T.put(0,"WX24-D5-15","signi",0); var z=T.put(1,"WX25-P1-TK6","signi",2); C(z).isCraft=true; var L=S.P[1].life.length; S.phase="SIGNI"; await T.atk(u); return [T.zone(z), L-S.P[1].life.length];`, r => r[0] === 'signi' && r[1] === 1);
T('ヤミノ=Ⅲ ビギニング：ヤミノアーツ2種をルリグデッキへ、使用後は除外', `T.start("${K}","${B}"); T.lrig(0,"${p(34)}"); T.lrig(1,"WX24-D5-04"); var n0=S.P[0].ldeck.length; T.q=[3,0]; await T.act(center(0),0); var add=S.P[0].ldeck.slice(n0); var a=add.filter(function(x){ return CR(x)[NAME]==="闇気揚々"; })[0]; var x=T.put(0,"WX24-D5-15","signi",0); var b=T.pw(x); await T.use(0,a); return [add.map(function(x){ return CR(x)[NAME]; }), T.pw(x)-b, T.zone(a)];`, r => r[0].length === 2 && r[1] === 5000 && r[2] === null);
T('Calm before the gong：レベル1以上のアシストルリグでアタック', `${base} var as=T.put(0,"WX24-D5-02","lrig",0); S.P[0].assistAtk=S.turn; var L=S.P[1].life.length; S.phase="LRIG"; T.q=[[]]; attackLrig(as); await T.wait(); return [C(as).down, L-S.P[1].life.length];`, r => r[0] === true && r[1] === 1);
T('メル・バーサク：次の対戦相手のターン、アーツ・スペル・【起】を使用できない', `${base} var m=T.put(0,"${p(50)}","lrig",0); await T.enter(m); S.turn++; S.tp=1; S.phase="MAIN"; T.lrig(1,"WX24-D3-04"); return [S.P[1].noArtsTurn===S.turn, usableActs(center(1)).length];`, r => r[0] === true && r[1] === 0);
T('羅原闘姫 Ne：対戦相手の効果で手札に戻る代わりにバニッシュ', `T.start("${B}","${K}"); T.lrig(0,"WX24-D3-04"); T.lrig(1,"WX24-D5-04"); T.put(0,"${p(56)}","signi",0); var a=T.put(0,"${p(81)}","signi",1); T.q=[true]; var h=S.P[0].hand.length; await T.run(1, async()=>{ FXL.bounce(a); }); return [T.zone(a), S.P[0].hand.length-h];`, r => r[0] === 'ener' && r[1] === 1);
T('コードアンティーク パルテノ：＜古代兵器＞の効果でトラッシュに置かれたテキサハンマが場に出る', `T.start("${K}","${B}"); T.lrig(0,"WX24-D5-04"); T.lrig(1,"WX24-D5-04"); var h=T.put(0,"${p(99)}","deck"); var pt=T.put(0,"${p(61)}","signi",0); T.q=[]; await T.enter(pt); return T.zone(h);`, r => r === 'signi');
T('タウィル=トレ プライマル：ダメージの代わりに手札を1枚捨てる', `T.start("${W}","${K}"); T.lrig(0,"${p(14)}"); T.lrig(1,"WX24-D5-04"); T.hand(0,"WX24-D1-11",1); await T.act(center(0),1); var L=S.P[0].life.length, h=S.P[0].hand.length; T.q=[true]; await T.run(1, async()=>{ await damageA(0,1,center(1)); }); return [L-S.P[0].life.length, h-S.P[0].hand.length, modsOf(center(0),"tawil").length];`, r => r[0] === 0 && r[1] === 1 && r[2] === 0);
T('ミルルン・ケミストリー ハプニング：対戦相手のトラッシュのスペルを使用、持ち主のトラッシュへ', `T.start("${B}","${K}"); T.lrig(0,"${p(22)}"); T.lrig(1,"WX24-D5-04"); var sp=T.put(1,"WX24-D3-25","trash"); T.ener(0,"WX24-D3-11",2); T.q=[(pp,sp2)=>sp2.uids&&sp2.uids.indexOf(sp)>=0?[sp]:[],(pp,sp2)=>sp2.uids&&sp2.uids.indexOf(sp)>=0?[sp]:[]]; await T.act(center(0),1); var ok=(S.P[0].happening.uids||[]).indexOf(sp)>=0; var h=S.P[0].hand.length; await T.use(0,sp); await new Promise(r=>setTimeout(r,80)); await T.wait(); return [ok, T.zone(sp), C(sp).owner, S.P[0].hand.length-h, T.lastLog(6)];`, r => r[0] === true && r[1] === 'trash' && r[2] === 1 && r[3] >= 1);
T('バブルス・ボマー：センタールリグがエクシード能力を得る（何回でも）', `T.start("${W}","${K}"); T.put(0,"WX24-D1-02","lrig",1); T.put(0,"WX24-D1-03","lrig",1); var c=T.lrig(0,"WX24-D1-04"); T.lrig(1,"WX24-D5-04"); for (var i=0;i<4;i++) T.put(0,"WX24-P1-018","ltrash"); T.ener(0,"WX24-D1-11",1); var a=T.put(0,"${p(1)}","ldeck"); await T.use(0,a); await new Promise(r=>setTimeout(r,80)); await T.wait(); var n=actsOf(c).length; var o1=T.put(1,"WX24-D5-15","signi",0), o2=T.put(1,"WX24-D5-15","signi",1); var k=actsOf(c).findIndex(function(x){ return /12000以下を手札/.test(x.label); }); await T.act(c,k); await T.act(c,k); return [n, T.zone(o1), T.zone(o2)];`, r => r[0] >= 3 && r[1] === 'hand' && r[2] === 'hand');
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
