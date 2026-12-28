const { chromium } = require('playwright');
const fs = require('fs');
const HARN = fs.readFileSync(__dirname + '/harness.js', 'utf8') + '\n' + fs.readFileSync(__dirname + '/verify/hx.js', 'utf8');
const tests = [];
const T = (name, fn, chk) => tests.push({ name, fn, chk });
const B = 'BLUE ALT APPLI', G = 'GREEN ALT WANNA', K = 'BLACK ALT DESIRE', W = 'WHITE ALT HOPE', R = 'RED ALT AMBITION';
const D3 = n => 'WX24-D3-' + String(n).padStart(2, '0'), D4 = n => 'WX24-D4-' + String(n).padStart(2, '0'), D5 = n => 'WX24-D5-' + String(n).padStart(2, '0');







const D=n=>'WXDi-P03-'+String(n).padStart(3,'0');
const SG=(n,z)=>`T.put(0,"${D(n)}","signi",${z})`;
T('011 ヒラナ＊ドッカン：8000以下をバニッシュ', `T.base(); var o=T.put(1,T.V1,"signi",0); var u=T.put(0,"${D(11)}","lrig",0); T.q=[(p,sp)=>sp.k==="yn"?false:window.__defAsk(p,sp)]; await T.en(u); return T.zone(o);`, r=>r==="ener");
T('012 ヒラナ＊スタンプ：12000以下をバニッシュ', `T.base(); var o=T.put(1,T.V2,"signi",0); T.setPow(o,12000); var u=T.put(0,"${D(12)}","lrig",0); T.q=[]; await T.en(u); return T.zone(o);`, r=>r==="ener");
T('013 レイ＊神威：ダウン', `T.base(); var o=T.put(1,T.V2,"signi",0); var u=T.put(0,"${D(13)}","lrig",0); T.q=[]; await T.en(u); return C(o).down;`, r=>r===true);
T('024 ノヴァ=アウト：2体能力を失う', `T.base(); var a=T.put(1,T.V2,"signi",0), b=T.put(1,T.V2,"signi",1); var u=T.put(0,"${D(24)}","lrig",0); T.q=[[a,b]]; await T.en(u); return [fxLost(a), fxLost(b)];`, r=>r[0]&&r[1]);
T('025 タマゴ=シンバルロール：2枚引く', `T.base(); var u=T.put(0,"${D(25)}","lrig",0); var NO=(p,sp)=>sp.k==="yn"?false:sp.k==="opt"?0:window.__defAsk(p,sp); T.q=[NO,NO,NO]; await T.en(u); return S.P[0].hand.length;`, r=>r===2);
T('033 ムジカ//ストンピング：バニッシュ', `T.base(); var o=T.put(1,T.V2,"signi",0); T.setPow(o,30000); var u=T.put(0,"${D(33)}","lrig",0); T.q=[]; await T.en(u); return T.zone(o);`, r=>r==="ener");
T('034 ムジカ//パワーボム：能力なしで2体場に', `T.base(); var a=T.put(0,T.V2,"trash"), b=T.put(0,T.V2,"trash"); var u=T.put(0,"${D(34)}","lrig",0); T.q=[[a,b]]; await T.en(u); return [T.zone(a), T.zone(b), fxLost(a)];`, r=>r[0]==="signi"&&r[1]==="signi"&&r[2]===true);
T('037 シロナクジ：手札差1枚につき+1000', `T.base(); var u=${SG(37,0)}; T.hand(0,T.V1,3); return power(u);`, r=>r===13000);
T('044 サーベルタイガー：他のシグニ+3000', `T.base(); ${SG(44,0)}; var v=T.put(0,T.V2,"signi",1); return power(v);`, r=>r===13000);
T('047 アグライア：＜天使＞2枚捨てて3枚引く', `T.base(); var u=${SG(47,0)}; T.hand(0,"WX24-P2-059",2); T.q=[]; await T.au(u,0,{u:u,p:0}); return S.P[0].hand.length;`, r=>r===3);
T('049 タイポ：相手ターン、エナにLv1で+4000', `T.base(); var u=${SG(49,0)}; T.put(0,T.V1,"ener"); var a=power(u); S.tp=1; return [a, power(u)];`, r=>r[0]===3000&&r[1]===7000);
T('050 イシキリマル：相手ターン+4000', `T.base(); var u=${SG(50,0)}; S.tp=1; return power(u);`, r=>r===12000);
T('056 ルベライト：対戦相手のシグニの対象になったらそれをバニッシュ', `T.base(); var u=${SG(56,0)}; var o=T.put(1,T.V2,"signi",0); T.q=[]; await T.au(u,0,{u:u,p:0,by:1,src:o}); return T.zone(o);`, r=>r==="ener");
T('066 ハイドラス：トラッシュにLv1が2枚で+4000', `T.base(); var u=${SG(66,0)}; var a=power(u); T.put(0,T.V1,"trash"); T.put(0,T.V1,"trash"); return [a, power(u)];`, r=>r[0]===3000&&r[1]===7000);
T('067 アパタイト：対象になったら1枚引く', `T.base(); var u=${SG(67,0)}; await T.au(u,0,{u:u,p:0,by:1}); return S.P[0].hand.length;`, r=>r===1);
T('068 プリモーラ：相手ターン終了時凍結', `T.base(); var u=${SG(68,0)}; var o=T.put(1,T.V2,"signi",0); T.q=[]; await T.au(u,0,{p:1}); return !!C(o).frozen;`, r=>r===true);
T('075 オランウータン：他のシグニ+5000', `T.base(); var v=T.put(0,T.V2,"signi",1); var u=${SG(75,0)}; T.q=[]; await T.en(u); return power(v);`, r=>r===15000);
T('076 チュリン：中央に出たら【エナチャージ1】', `T.base(); var u=${SG(76,1)}; await T.en(u); return S.P[0].ener.length;`, r=>r===1);
T('079 カミソリウオ：手札4枚以上で+3000', `T.base(); var u=${SG(79,0)}; var a=power(u); T.hand(0,T.V1,4); return [a, power(u)];`, r=>r[0]===10000&&r[1]===13000);
T('082 Pa：＜原子＞2枚捨てて－8000', `T.base(); T.hand(0,"WX25-P1-081",2); var o=T.put(1,T.V2,"signi",0); T.setPow(o,20000); var u=${SG(82,0)}; T.q=[]; await T.en(u); return power(o);`, r=>r===12000);
T('087 イゾウ：【出】－2000', `T.base(); var o=T.put(1,T.V2,"signi",0); var u=${SG(87,0)}; T.q=[]; await T.en(u); return power(o);`, r=>r===8000);
T('063 永劫の影響：8000以下をバニッシュ', `T.base(); var o=T.put(1,T.V1,"signi",0); var u=T.put(0,"${D(63)}","hand"); T.q=[]; await T.us(u); return T.zone(o);`, r=>r==="ener");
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
