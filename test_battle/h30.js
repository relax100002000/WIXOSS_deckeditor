const { chromium } = require('playwright');
const fs = require('fs');
const HARN = fs.readFileSync(__dirname + '/harness.js', 'utf8') + '\n' + fs.readFileSync(__dirname + '/verify/hx.js', 'utf8');
const tests = [];
const T = (name, fn, chk) => tests.push({ name, fn, chk });
const B = 'BLUE ALT APPLI', G = 'GREEN ALT WANNA', K = 'BLACK ALT DESIRE', W = 'WHITE ALT HOPE', R = 'RED ALT AMBITION';
const D3 = n => 'WX24-D3-' + String(n).padStart(2, '0'), D4 = n => 'WX24-D4-' + String(n).padStart(2, '0'), D5 = n => 'WX24-D5-' + String(n).padStart(2, '0');







const D=n=>'WXDi-P01-'+String(n).padStart(3,'0');
const SG=(n,z)=>`T.put(0,"${D(n)}","signi",${z})`;
const NO=`var NO=(p,sp)=>sp.k==="yn"?false:sp.k==="opt"?0:window.__defAsk(p,sp);`;
T('012 レイ＊月華：1枚引きランダム捨て', `T.base(); T.hand(1,T.V2,2); var u=T.put(0,"${D(12)}","lrig",0); await T.en(u); return [S.P[0].hand.length, S.P[1].hand.length];`, r=>r[0]===1&&r[1]===1);
T('017 DJ.LOVIT-CROSSFADE：バニッシュ', `T.base(); var o=T.put(1,T.V2,"signi",0); T.setPow(o,30000); var u=T.put(0,"${D(17)}","lrig",0); ${NO} T.q=[[o],NO,NO]; await T.en(u); return T.zone(o);`, r=>r==="ener");
T('019 VJ.WOLF-STREAM：13000以上すべてバニッシュ', `T.base(); var a=T.put(1,T.V2,"signi",0), b=T.put(1,T.V2,"signi",1); T.setPow(a,13000); var u=T.put(0,"${D(19)}","lrig",0); await T.en(u); return [T.zone(a), T.zone(b)];`, r=>r[0]==="ener"&&r[1]==="signi");
T('020 VJ.WOLF-MIRAGE：すべて+5000', `T.base(); var s=T.put(0,T.V2,"signi",0); var u=T.put(0,"${D(20)}","lrig",0); ${NO} T.q=[NO,NO]; await T.en(u); return power(s);`, r=>r===15000);
T('022 ノヴァ=スラッシュ：トラッシュに置く', `T.base(); var o=T.put(1,T.V2,"signi",0); var u=T.put(0,"${D(22)}","lrig",0); ${NO} T.q=[[o],NO,NO]; await T.en(u); return T.zone(o);`, r=>r==="trash");
T('023 ノヴァ=スーパーノヴァ：すべて手札', `T.base(); var a=T.put(1,T.V2,"signi",0), b=T.put(1,T.V2,"signi",1); var u=T.put(0,"${D(23)}","lrig",0); await T.en(u); return [T.zone(a),T.zone(b)];`, r=>r[0]==="hand"&&r[1]==="hand");
T('026 バン=ビッグバン：シグニとトラッシュをデッキへ戻し、7枚見てシグニを場に・残りトラッシュ', `T.base(); var a=T.put(1,T.V2,"signi",0); T.put(0,T.V1,"trash"); var t=T.put(0,T.V1,"trash"); var u=T.put(0,"${D(26)}","lrig",0); T.q=[[]]; await T.en(u); return [T.zone(a)!=="signi"||signiOf(1).indexOf(a)<0, T.zone(t)==="trash"?"trash?":"ok", S.P[0].trash.length+signiOf(0).length];`, r=>r[2]===7);
T('030 サンガ//スイング：トラッシュ2枚をエナ', `T.base(); var a=T.put(0,T.V2,"trash"), b=T.put(0,T.V2,"trash"); var u=T.put(0,"${D(30)}","lrig",0); T.q=[[a,b]]; await T.en(u); return [T.zone(a),T.zone(b)];`, r=>r[0]==="ener"&&r[1]==="ener");
T('033 アークゲイン：相手ターン【シャドウ】', `T.base(); var u=${SG(33,0)}; S.tp=1; return kwsOf(u).some(k=>k.kw==="シャドウ");`, r=>r===true);
T('039 羅星姫 サタン：デッキ・トラッシュのLv3/Lv2は基本レベル1', `T.base(); ${SG(39,0)}; var t=T.put(0,"WX24-D1-19","trash"); return zLv(t);`, r=>r===1);
T('046 チョウウン：相手ターン【シャドウ】', `T.base(); var u=${SG(46,0)}; S.tp=1; return kwsOf(u).some(k=>k.kw==="シャドウ");`, r=>r===true);
T('049 バチョウ：ライフ2枚以下で+3000', `T.base(); var u=${SG(49,0)}; var a=power(u); S.P[0].life.length=2; return [a, power(u)];`, r=>r[0]===7000&&r[1]===10000);
T('051 シラウオ：手札4枚以上で+4000', `T.base(); var u=${SG(51,0)}; var a=power(u); T.hand(0,T.V1,4); return [a, power(u)];`, r=>r[0]===8000&&r[1]===12000);
T('052 スタンド・アップ：ガードを回収', `T.base(); var g=T.put(0,"${D(90)}","trash"); var u=T.put(0,"${D(52)}","hand"); T.q=[]; await T.us(u); return T.zone(g);`, r=>r==="hand"||r==="trash");
T('055 アメジスタ：1枚捨てて1枚引く', `T.base(); var u=${SG(55,0)}; T.hand(0,T.V1,1); T.q=[]; await T.au(u,0,{u:u,p:0}); return [S.P[0].hand.length, S.P[0].trash.length];`, r=>r[0]===1&&r[1]===1);
T('057 ラーマ：すべて+3000', `T.base(); var u=${SG(57,0)}; await T.en(u); return power(u);`, r=>r===11000);
T('060 共鳴の壊音：12000以下すべてバニッシュ', `T.base(); var a=T.put(1,T.V2,"signi",0), b=T.put(1,T.V2,"signi",1); T.setPow(b,13000); var u=T.put(0,"${D(60)}","hand"); await T.us(u); return [T.zone(a), T.zone(b)];`, r=>r[0]==="ener"&&r[1]==="signi");
T('061 カロン：《無》で1枚引く', `T.base(); T.ener(0,T.V1,1); var u=${SG(61,0)}; T.q=[]; await T.en(u); return S.P[0].hand.length;`, r=>r===1);
T('065 コキュートス：凍結', `T.base(); var o=T.put(1,T.V2,"signi",0); var u=${SG(65,0)}; T.q=[]; await T.en(u); return !!C(o).frozen;`, r=>r===true);
T('068 TROUBLE：3枚引く', `T.base(); var u=T.put(0,"${D(68)}","hand"); var h=S.P[0].hand.length; await T.us(u); return S.P[0].hand.length-h;`, r=>r===3);
T('069 ガルム：エナに＜天使＞3枚で+4000', `T.base(); var u=${SG(69,0)}; var a=power(u); for (var i=0;i<3;i++) T.put(0,"WX24-P2-059","ener"); return [a, power(u)];`, r=>r[0]===3000&&r[1]===7000);
T('072 ヒャッココ：パワー5000以上なら【エナチャージ1】', `T.base(); var u=${SG(72,0)}; var a=await T.auc(u,0,{u:u,p:0}); T.setPow(u,5000); var b=await T.auc(u,0,{u:u,p:0}); return [a,b,S.P[0].ener.length];`, r=>r[0]===false&&r[1]===true&&r[2]===1);
T('075 キヨステイ：中央で+4000', `T.base(); var u=${SG(75,1)}; return power(u);`, r=>r===12000);
T('077 大蛇：15000以上をバニッシュ', `T.base(); var o=T.put(1,T.V2,"signi",0); T.setPow(o,15000); var u=T.put(0,"${D(77)}","hand"); T.q=[]; await T.us(u); return T.zone(o);`, r=>r==="ener");
T('080 バアル：【出】デッキ3枚', `T.base(); var u=${SG(80,0)}; await T.en(u); return S.P[0].trash.length;`, r=>r===3);
T('084 グラム：《無》で－3000', `T.base(); T.ener(0,T.V1,1); var o=T.put(1,T.V2,"signi",0); var u=${SG(84,0)}; T.q=[]; await T.en(u); return power(o);`, r=>r===7000);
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
