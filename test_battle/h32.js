const { chromium } = require('playwright');
const fs = require('fs');
const HARN = fs.readFileSync(__dirname + '/harness.js', 'utf8') + '\n' + fs.readFileSync(__dirname + '/verify/hx.js', 'utf8');
const tests = [];
const T = (name, fn, chk) => tests.push({ name, fn, chk });
const B = 'BLUE ALT APPLI', G = 'GREEN ALT WANNA', K = 'BLACK ALT DESIRE', W = 'WHITE ALT HOPE', R = 'RED ALT AMBITION';
const D3 = n => 'WX24-D3-' + String(n).padStart(2, '0'), D4 = n => 'WX24-D4-' + String(n).padStart(2, '0'), D5 = n => 'WX24-D5-' + String(n).padStart(2, '0');







const X=(s,n)=>"WXDi-D0"+s+"-"+(s===2?String(n):String(n).padStart(3,"0"));
const NO=`var NO=(p,sp)=>sp.k==="yn"?false:sp.k==="opt"?0:window.__defAsk(p,sp);`;
// D01
T('D01-006 タウィル=ハウリング：8000以下バニッシュ、1枚引き1枚捨て', `T.base(); var o=T.put(1,T.V1,"signi",0); var u=T.put(0,"${X(1,6)}","lrig",0); T.q=[]; await T.en(u); return [T.zone(o), S.P[0].trash.length];`, r=>r[0]==="ener"&&r[1]===1);
T('D01-009 ウムル=ドロー：2枚引く', `T.base(); var u=T.put(0,"${X(1,9)}","lrig",0); await T.en(u); return S.P[0].hand.length;`, r=>r===2);
T('D01-012 カメロパル：エナのクラス3種で+4000', `T.base(); var u=T.put(0,"${X(1,12)}","signi",0); var a=power(u); ["WX24-P1-051","WX24-P1-072","WX24-P1-079"].forEach(id=>T.put(0,id,"ener")); return [a, power(u)];`, r=>r[0]===3000&&r[1]===7000);
T('D01-015 トビエル：アタック時他のシグニ+5000', `T.base(); var u=T.put(0,"${X(1,15)}","signi",0); var v=T.put(0,T.V2,"signi",1); T.q=[]; await T.au(u,0,{u:u,p:0}); return power(v);`, r=>r===15000);
T('D01-021 複成：エナの緑シグニを手札', `T.base(); var e=T.put(0,"WX24-D4-11","ener"); var u=T.put(0,"${X(1,21)}","hand"); T.q=[]; await T.us(u); return T.zone(e);`, r=>r==="hand");
// D02
T('D02-020 勇気ちひろ：＜バーチャル＞3体で+5000', `T.base(); var u=T.put(0,"${X(2,20)}","signi",0); var a=power(u); T.put(0,"WXDi-CP01-033","signi",1); T.put(0,"WXDi-CP01-034","signi",2); return [a, power(u)];`, r=>r[0]===3000&&r[1]===8000);
T('D02-024 樋口楓：中央の＜バーチャル＞+3000', `T.base(); T.put(0,"${X(2,24)}","signi",0); var v=T.put(0,"WXDi-CP01-033","signi",1); return power(v);`, r=>r===5000);
T('D02-029 ワンダー・ランド：黒シグニ回収', `T.base(); var t=T.put(0,"WX24-D5-11","trash"); var u=T.put(0,"${X(2,29)}","hand"); T.q=[]; await T.us(u); return T.zone(t);`, r=>r==="hand");
// D03
T('D03-006 アキノ＊グー：Lv2以下を手札', `T.base(); var o=T.put(1,T.V2,"signi",0); var u=T.put(0,"${X(3,6)}","lrig",0); T.q=[]; await T.en(u); return T.zone(o);`, r=>r==="hand");
T('D03-010 レイ＊無我斬：2枚引きランダム2枚捨て', `T.base(); T.hand(1,T.V2,3); var u=T.put(0,"${X(3,10)}","lrig",0); await T.en(u); return [S.P[0].hand.length, S.P[1].hand.length];`, r=>r[0]===2&&r[1]===1);
T('D03-012 ローメイル：《無》で3000以下をバニッシュ', `T.base(); T.ener(0,T.V1,1); var o=T.put(1,T.V1,"signi",0); T.setPow(o,3000); var u=T.put(0,"${X(3,12)}","signi",0); T.q=[]; await T.en(u); return T.zone(o);`, r=>r==="ener");
T('D03-015 カグツチ：自ターンシグニ+2000', `T.base(); var u=T.put(0,"${X(3,15)}","signi",0); return power(u);`, r=>r===12000);
T('D03-021 轟音の炎球：8000以下をバニッシュ', `T.base(); var o=T.put(1,T.V1,"signi",0); var u=T.put(0,"${X(3,21)}","hand"); T.q=[]; await T.us(u); return T.zone(o);`, r=>r==="ener");
// D04
T('D04-006 DJ.LOVIT-SCRATCH：10000以下をバニッシュ', `T.base(); var o=T.put(1,T.V2,"signi",0); var u=T.put(0,"${X(4,6)}","lrig",0); T.q=[]; await T.en(u); return T.zone(o);`, r=>r==="ener");
T('D04-009 VJ.WOLF-CUE：7000以上をバニッシュ', `T.base(); var o=T.put(1,T.V2,"signi",0); var u=T.put(0,"${X(4,9)}","lrig",0); T.q=[]; await T.en(u); return T.zone(o);`, r=>r==="ener");
T('D04-013 ミカエル：左右にいれば中央+α', `T.base(); T.put(0,"${X(4,13)}","signi",0); var v=T.put(0,T.V2,"signi",1); return power(v)>10000;`, r=>r===true);
T('D04-016 Cヤンデリア：トラッシュにスペルで強化', `T.base(); var u=T.put(0,"${X(4,16)}","signi",0); var a=power(u); T.put(0,"${X(4,21)}","trash"); return power(u)>a;`, r=>r===true);
T('D04-021 グッド・ディグ：シグニ2枚まで手札', `T.base(); S.P[0].deck.push(mk(T.V2,0)); S.P[0].deck.push(mk(T.V2,0)); var u=T.put(0,"${X(4,21)}","hand"); var h=S.P[0].hand.length; T.q=[]; await T.us(u); return S.P[0].hand.length-h;`, r=>r===2);
// D05
T('D05-009 バン=クレッシェンド：【エナチャージ2】', `T.base(); var u=T.put(0,"${X(5,9)}","lrig",0); await T.en(u); return S.P[0].ener.length;`, r=>r===2);
T('D05-014 スクリュー・カーミラ：凍結＋デッキ2枚', `T.base(); var o=T.put(1,T.V2,"signi",0); var u=T.put(0,"${X(5,14)}","signi",0); T.q=[]; await T.en(u); return [!!C(o).frozen, S.P[0].trash.length];`, r=>r[0]&&r[1]===2);
T('D05-016 シンパチ：《青》で1枚引く', `T.base(); T.ener(0,"WX24-D3-11",1); var u=T.put(0,"${X(5,16)}","signi",0); T.q=[]; await T.en(u); return S.P[0].hand.length;`, r=>r===1);
T('D05-021 RANDOM BAD：1枚引き対戦相手1枚捨て', `T.base(); T.hand(1,T.V2,2); var u=T.put(0,"${X(5,21)}","hand"); var h=S.P[0].hand.length; await T.us(u); return [S.P[0].hand.length-h, S.P[1].hand.length];`, r=>r[0]===1&&r[1]===1);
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
