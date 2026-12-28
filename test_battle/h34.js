const { chromium } = require('playwright');
const fs = require('fs');
const HARN = fs.readFileSync(__dirname + '/harness.js', 'utf8') + '\n' + fs.readFileSync(__dirname + '/verify/hx.js', 'utf8');
const tests = [];
const T = (name, fn, chk) => tests.push({ name, fn, chk });
const B = 'BLUE ALT APPLI', G = 'GREEN ALT WANNA', K = 'BLACK ALT DESIRE', W = 'WHITE ALT HOPE', R = 'RED ALT AMBITION';
const D3 = n => 'WX24-D3-' + String(n).padStart(2, '0'), D4 = n => 'WX24-D4-' + String(n).padStart(2, '0'), D5 = n => 'WX24-D5-' + String(n).padStart(2, '0');







const X=(s,n)=>'WX24-D'+s+'-'+String(n).padStart(2,'0');
const RC=`for (var i=0;i<4;i++) T.put(0,"WX24-D1-05","ltrash");`;
// D1
T('D1-06 ロココアド・バウンダリー：8000以下を手札', `T.base(); var o=T.put(1,T.V1,"signi",0); var u=T.put(0,"${X(1,6)}","hand"); T.q=[]; await T.us(u); return T.zone(o);`, r=>r==="hand");
T('D1-08 ネオバロック・ディフェンス：合計2体アタックできない', `T.base(); var o=T.put(1,T.V2,"signi",0); var u=T.put(0,"${X(1,8)}","hand"); T.q=[[o,center(1)]]; await T.us(u); S.tp=1; return [cantAttack(o), cantAttack(center(1))];`, r=>r[0]&&r[1]);
T('D1-09 ドロー・エンハンス：2枚引く＋リミットアッパー', `T.base(); var u=T.put(0,"${X(1,9)}","hand"); var h=S.P[0].hand.length; await T.us(u); return [S.P[0].hand.length-h, !!S.P[0].limitUpper];`, r=>r[0]===2&&r[1]);
T('D1-10 ミラクル・チャージング：3枚引く', `T.base(); var u=T.put(0,"${X(1,10)}","hand"); var h=S.P[0].hand.length; T.q=[0]; await T.us(u); return S.P[0].hand.length-h;`, r=>r===3);
T('D1-15 フランベル：白のシグニ+2000', `T.base(); T.put(0,"${X(1,15)}","signi",0); var v=T.put(0,"WX24-D1-11","signi",1); return power(v);`, r=>r===5000);
T('D1-19 カリバン：《白》《ダウン》で8000以下を手札', `T.base(); var u=T.put(0,"${X(1,19)}","signi",0); T.ener(0,"WX24-D1-11",1); var o=T.put(1,T.V1,"signi",0); T.q=[]; await T.ac(u,0); return T.zone(o);`, r=>r==="hand");
T('D1-20 大装 ローメイル：相手ターンシグニ+3000', `T.base(); var u=T.put(0,"${X(1,20)}","signi",0); S.tp=1; return power(u);`, r=>r===15000);
// D2
T('D2-05 断炎轢断：ライフ1枚クラッシュ', `T.base(); var l=S.P[1].life.length; var u=T.put(0,"${X(2,5)}","hand"); await T.us(u); return l-S.P[1].life.length;`, r=>r===1);
T('D2-08 炎盾両面：2体アタックできない', `T.base(); var a=T.put(1,T.V2,"signi",0), b=T.put(1,T.V2,"signi",1); var u=T.put(0,"${X(2,8)}","hand"); T.q=[[a,b]]; await T.us(u); return [cantAttack(a), cantAttack(b)];`, r=>r[0]&&r[1]);
T('D2-12 ルリル：他の宝石がなければ1枚捨てる', `T.base(); T.hand(0,T.V1,1); var u=T.put(0,"${X(2,12)}","signi",0); T.q=[]; await T.en(u); return S.P[0].hand.length;`, r=>r===0);
T('D2-19 シルバン：対戦相手のシグニがバニッシュされたら【エナチャージ1】', `T.base(); var u=T.put(0,"${X(2,19)}","signi",0); await T.au(u,0,{u:T.put(1,T.V1,"ener"),p:1}); return S.P[0].ener.length;`, r=>r===1);
T('D2-20 ヴォルカノ：《赤》《赤》で12000以下をバニッシュ', `T.base(); T.ener(0,"WX24-D2-11",2); var o=T.put(1,T.V2,"signi",0); T.setPow(o,12000); var u=T.put(0,"${X(2,20)}","signi",0); T.q=[]; await T.en(u); return T.zone(o);`, r=>r==="ener");
T('D2-25 轟音の炎柱：8000以下をバニッシュ', `T.base(); var o=T.put(1,T.V1,"signi",0); var u=T.put(0,"${X(2,25)}","hand"); T.q=[]; await T.us(u); return T.zone(o);`, r=>r==="ener");
// D3
T('D3-05 クール・スラップ：デッキ下＋ランダム捨て', `T.base(); var o=T.put(1,T.V2,"signi",0); T.hand(1,T.V2,2); var u=T.put(0,"${X(3,5)}","hand"); T.q=[]; await T.us(u); return [T.zone(o), S.P[1].hand.length];`, r=>r[0]==="deck"&&r[1]===1);
T('D3-08 ドント・ムーブ・オン：合計2体ダウン', `T.base(); var o=T.put(1,T.V2,"signi",0); var u=T.put(0,"${X(3,8)}","hand"); T.q=[[o,center(1)]]; await T.us(u); return [C(o).down, C(center(1)).down];`, r=>r[0]&&r[1]);
T('D3-19 Dレス：《青》《青》《ダウン》で8000以下をデッキ下', `T.base(); var u=T.put(0,"${X(3,19)}","signi",0); T.ener(0,"WX24-D3-11",2); var o=T.put(1,T.V1,"signi",0); T.q=[]; await T.ac(u,0); return T.zone(o);`, r=>r==="deck");
T('D3-20 Rミネ：アタックフェイズ開始時1枚捨てさせる', `T.base(); var u=T.put(0,"${X(3,20)}","signi",0); T.hand(1,T.V2,2); await T.au(u,0,{p:0}); return S.P[1].hand.length;`, r=>r===1);
T('D3-25 TOO BADLY：1枚引き1枚捨てさせる', `T.base(); T.hand(1,T.V2,2); var u=T.put(0,"${X(3,25)}","hand"); var h=S.P[0].hand.length; await T.us(u); return [S.P[0].hand.length-h, S.P[1].hand.length];`, r=>r[0]===1&&r[1]===1);
// D4
T('D4-05 再四再五：10000以上をバニッシュ', `T.base(); var o=T.put(1,T.V2,"signi",0); var u=T.put(0,"${X(4,5)}","hand"); T.q=[[o],[]]; await T.us(u); return T.zone(o);`, r=>r==="ener");
T('D4-07 付洋雷同：8000以下をエナ', `T.base(); var o=T.put(1,T.V1,"signi",0); var u=T.put(0,"${X(4,7)}","hand"); T.q=[]; await T.us(u); return T.zone(o);`, r=>r==="ener");
T('D4-19 ビグタット：アタックフェイズ開始時【エナチャージ1】', `T.base(); var u=T.put(0,"${X(4,19)}","signi",0); await T.au(u,0,{p:0}); return S.P[0].ener.length;`, r=>r===1);
T('D4-20 セイリュ：《緑》《緑》で【ランサー】', `T.base(); T.ener(0,"WX24-D4-11",2); var u=T.put(0,"${X(4,20)}","signi",0); T.q=[]; await T.en(u); return kwsOf(u).some(k=>k.kw==="ランサー");`, r=>r===true);
T('D4-23 コンテンポラ：相手ターン【シャドウ】×2', `T.base(); var u=T.put(0,"${X(4,23)}","signi",0); S.tp=1; return kwsOf(u).filter(k=>k.kw==="シャドウ").length;`, r=>r===2);
// D5
T('D5-04 無間地獄の閻魔 ウリス：《黒》で－10000', `T.base("BLACK ALT DESIRE","WHITE ALT HOPE","${X(5,4)}"); T.ener(0,"WX24-D5-11",1); var o=T.put(1,T.V2,"signi",0); T.setPow(o,20000); T.q=[]; await T.ac(center(0),0); return power(o);`, r=>r===10000);
T('D5-05 ダーク・ウィップ：このターン効果の－が2倍', `T.base(); var o=T.put(1,T.V2,"signi",0); T.setPow(o,20000); var u=T.put(0,"${X(5,5)}","hand"); await T.us(u); FXL.pow(o,-3000,0); return power(o);`, r=>r===14000);
T('D5-07 サウザンドアイ・パニッシュ：－8000', `T.base(); var o=T.put(1,T.V2,"signi",0); T.setPow(o,20000); var u=T.put(0,"${X(5,7)}","hand"); T.q=[]; await T.us(u); return power(o);`, r=>r===12000);
T('D5-11 コオニ：黒を捨てて－3000', `T.base(); T.hand(0,"WX24-D5-11",1); var o=T.put(1,T.V2,"signi",0); var u=T.put(0,"${X(5,11)}","signi",0); T.q=[]; await T.en(u); return power(o)<=7000;`, r=>r===true);
T('D5-15 コスモ：アタック時対戦相手デッキ2枚', `T.base(); var u=T.put(0,"${X(5,15)}","signi",0); await T.au(u,0,{u:u,p:0}); return S.P[1].trash.length>=2;`, r=>r===true);
T('D5-18 アガレス：デッキ2枚トラッシュで+2000', `T.base(); var u=T.put(0,"${X(5,18)}","signi",0); T.q=[]; await T.ac(u,0); return [power(u), S.P[0].trash.length];`, r=>r[0]===10000&&r[1]===2);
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
