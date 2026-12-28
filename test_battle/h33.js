const { chromium } = require('playwright');
const fs = require('fs');
const HARN = fs.readFileSync(__dirname + '/harness.js', 'utf8') + '\n' + fs.readFileSync(__dirname + '/verify/hx.js', 'utf8');
const tests = [];
const T = (name, fn, chk) => tests.push({ name, fn, chk });
const B = 'BLUE ALT APPLI', G = 'GREEN ALT WANNA', K = 'BLACK ALT DESIRE', W = 'WHITE ALT HOPE', R = 'RED ALT AMBITION';
const D3 = n => 'WX24-D3-' + String(n).padStart(2, '0'), D4 = n => 'WX24-D4-' + String(n).padStart(2, '0'), D5 = n => 'WX24-D5-' + String(n).padStart(2, '0');







const X=(s,n)=>'WXDi-D0'+s+'-'+(typeof n==="string"?n:String(n).padStart(3,'0'));
// D06
T('D06-006 マドカ//フロート：1枚捨てて3枚引く', `T.base(); T.hand(0,T.V1,1); var u=T.put(0,"${X(6,6)}","lrig",0); T.q=[]; await T.en(u); return S.P[0].hand.length;`, r=>r===3);
T('D06-007 マドカ//ダブ：ダウン＋1枚引く', `T.base(); var o=T.put(1,T.V2,"signi",0); var u=T.put(0,"${X(6,7)}","lrig",0); T.q=[[o],(p,sp)=>sp.k==="yn"?false:window.__defAsk(p,sp)]; await T.en(u); return [C(o).down, S.P[0].hand.length];`, r=>r[0]===true&&r[1]===1);
T('D06-009 サンガ//エアー：Lv2以下に【ランサー】', `T.base(); var s=T.put(0,T.V2,"signi",0); var u=T.put(0,"${X(6,9)}","lrig",0); T.q=[]; await T.en(u); return kwsOf(s).some(k=>k.kw==="ランサー");`, r=>r===true);
T('D06-017 アンナ・ミラージュ：《無》で－8000', `T.base(); T.ener(0,T.V1,1); var o=T.put(1,T.V2,"signi",0); T.setPow(o,20000); var u=T.put(0,"${X(6,17)}","signi",0); T.q=[]; await T.en(u); return power(o);`, r=>r===12000);
T('D06-021 ダウナー・サウンド：－6000', `T.base(); var o=T.put(1,T.V2,"signi",0); T.setPow(o,20000); var u=T.put(0,"${X(6,21)}","hand"); T.q=[]; await T.us(u); return power(o);`, r=>r===14000);
// D07
T('D07-006 デウスドライブ：Lv2以下をバニッシュ', `T.base(); var o=T.put(1,T.V2,"signi",0); var u=T.put(0,"${X(7,6)}","lrig",0); T.q=[]; await T.en(u); return T.zone(o);`, r=>r==="ener");
T('D07-010 マキナスマッシュ：－12000', `T.base(); var o=T.put(1,T.V2,"signi",0); T.setPow(o,20000); var u=T.put(0,"${X(7,10)}","lrig",0); var NO=(p,sp)=>sp.k==="yn"?false:sp.k==="opt"?0:window.__defAsk(p,sp); T.q=[[o],NO,NO]; await T.en(u); return power(o);`, r=>r===8000);
T('D07-014 バフォメット：トラッシュ5枚で+4000', `T.base(); var u=T.put(0,"${X(7,14)}","signi",0); var a=power(u); for (var i=0;i<5;i++) T.put(0,T.V1,"trash"); return [a, power(u)];`, r=>r[0]===3000&&r[1]===7000);
T('D07-018 オニオコゼ：捨てた枚数引く', `T.base(); T.hand(0,T.V1,2); var u=T.put(0,"${X(7,18)}","signi",0); T.q=[(p,sp)=>sp.uids?sp.uids.slice(0,2):window.__defAsk(p,sp)]; await T.en(u); return S.P[0].hand.length;`, r=>r===2);
T('D07-022 荘厳の絶火：12000以下をバニッシュ', `T.base(); var o=T.put(1,T.V2,"signi",0); T.setPow(o,12000); var u=T.put(0,"${X(7,22)}","hand"); T.q=[]; await T.us(u); return T.zone(o);`, r=>r==="ener");
// D08
T('D08-006 花代・椿：8000以下バニッシュ、1枚引き1枚捨て', `T.base(); var o=T.put(1,T.V1,"signi",0); var u=T.put(0,"${X(8,6)}","lrig",0); T.q=[]; await T.en(u); return [T.zone(o), S.P[0].trash.length];`, r=>r[0]==="ener"&&r[1]===1);
T('D08-009 緑姫・芽生：【エナチャージ2】', `T.base(); var u=T.put(0,"${X(8,9)}","lrig",0); await T.en(u); return S.P[0].ener.length;`, r=>r===2);
T('D08-019 アークアテナ：＜アーム＞がいればアップ', `T.base(); var u=T.put(0,"${X(8,19)}","signi",0); C(u).down=true; T.put(0,"WX24-P1-051","signi",1); var ok=await T.auc(u,0,{p:0}); return [ok, C(u).down];`, r=>r[0]===true&&r[1]===false);
T('D08-022 ゲット・ビッグバイブル：シグニ2枚まで手札', `T.base(); S.P[0].deck.push(mk(T.V2,0)); S.P[0].deck.push(mk(T.V2,0)); var u=T.put(0,"${X(8,22)}","hand"); var h=S.P[0].hand.length; T.q=[]; await T.us(u); return S.P[0].hand.length-h;`, r=>r===2);
// D09（再録）
T('D09-H06 タマ・おおごえ（再録）：10000以下を手札', `T.base(); var o=T.put(1,T.V2,"signi",0); var u=T.put(0,"${X(9,"H06")}","lrig",0); T.q=[]; await T.en(u); return T.zone(o);`, r=>r==="hand");
T('D09-P06 ドーナ『応援してね!』（再録）：Lv1を手札＋コイン2', `T.base(); var o=T.put(1,T.V1,"signi",0); var c0=S.P[0].coins||0; var u=T.put(0,"${X(9,"P06")}","lrig",0); T.q=[]; await T.en(u); return [T.zone(o), (S.P[0].coins||0)-c0];`, r=>r[0]==="hand"&&r[1]===2);
T('D09-P19 アウドムラ（再録）：ドロー以外で引いたらすべて+1000', `T.base(); var u=T.put(0,"${X(9,"P19")}","signi",0); await T.au(u,0,{p:0}); return power(u);`, r=>r===4000);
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
