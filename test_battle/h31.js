const { chromium } = require('playwright');
const fs = require('fs');
const HARN = fs.readFileSync(__dirname + '/harness.js', 'utf8') + '\n' + fs.readFileSync(__dirname + '/verify/hx.js', 'utf8');
const tests = [];
const T = (name, fn, chk) => tests.push({ name, fn, chk });
const B = 'BLUE ALT APPLI', G = 'GREEN ALT WANNA', K = 'BLACK ALT DESIRE', W = 'WHITE ALT HOPE', R = 'RED ALT AMBITION';
const D3 = n => 'WX24-D3-' + String(n).padStart(2, '0'), D4 = n => 'WX24-D4-' + String(n).padStart(2, '0'), D5 = n => 'WX24-D5-' + String(n).padStart(2, '0');







const D=n=>'WXDi-P00-'+String(n).padStart(3,'0');
const SG=(n,z)=>`T.put(0,"${D(n)}","signi",${z})`;
const NO=`var NO=(p,sp)=>sp.k==="yn"?false:sp.k==="opt"?0:window.__defAsk(p,sp);`;
T('016 ウムル=フリーズ：2体凍結＋1枚捨てさせる', `T.base(); var a=T.put(1,T.V2,"signi",0), b=T.put(1,T.V2,"signi",1); T.hand(1,T.V2,2); var u=T.put(0,"${D(16)}","lrig",0); T.q=[[a,b]]; await T.en(u); return [!!C(a).frozen, !!C(b).frozen, S.P[1].hand.length];`, r=>r[0]&&r[1]&&r[2]===1);
T('017 ウムル=ブレイク：凍結2体をバニッシュ', `T.base(); var a=T.put(1,T.V2,"signi",0), b=T.put(1,T.V2,"signi",1); C(a).frozen=true; C(b).frozen=true; var u=T.put(0,"${D(17)}","lrig",0); T.q=[[a,b]]; await T.en(u); return [T.zone(a), T.zone(b)];`, r=>r[0]==="ener"&&r[1]==="ener");
T('018 ウムル=クリアー：手札を捨てて+1枚引く', `T.base(); T.hand(0,T.V1,2); var u=T.put(0,"${D(18)}","lrig",0); T.q=[]; await T.en(u); return S.P[0].hand.length;`, r=>r===3);
T('019 アト=チャージ：【エナチャージ2】', `T.base(); var u=T.put(0,"${D(19)}","lrig",0); await T.en(u); return S.P[0].ener.length;`, r=>r===2);
T('020 アト=キラー：7000以上をバニッシュ', `T.base(); var o=T.put(1,T.V2,"signi",0); var u=T.put(0,"${D(20)}","lrig",0); T.q=[]; await T.en(u); return T.zone(o);`, r=>r==="ener");
T('027 アンジュ レベル1’：10000以下をトラッシュ', `T.base(); T.ener(0,T.V1,1); var o=T.put(1,T.V2,"signi",0); var u=T.put(0,"${D(27)}","lrig",0); T.q=[]; await T.en(u); return T.zone(o);`, r=>r==="trash");
T('030 とこ レベル1’：－8000', `T.base(); var o=T.put(1,T.V2,"signi",0); T.setPow(o,20000); var u=T.put(0,"${D(30)}","lrig",0); T.q=[]; await T.en(u); return power(o);`, r=>r===12000);
T('031 とこ レベル2’：－12000', `T.base(); var o=T.put(1,T.V2,"signi",0); T.setPow(o,20000); var u=T.put(0,"${D(31)}","lrig",0); ${NO} T.q=[[o],NO,NO]; await T.en(u); return power(o);`, r=>r===8000);
T('039 アミノサン：対戦相手の効果の－は+になる', `T.base(); var u=${SG(39,0)}; await T.run(1, async()=>{ FXL.pow(u,-3000,1); }); return power(u);`, r=>r===15000);
T('048 フレン・スラッシュ：手札に戻す', `T.base(); var o=T.put(1,T.V2,"signi",0); var u=T.put(0,"${D(48)}","hand"); T.q=[]; await T.us(u); return T.zone(o);`, r=>r==="hand");
T('049 エリース：アタック時赤+2000', `T.base(); var u=${SG(49,0)}; T.q=[[u]]; await T.au(u,0,{u:u,p:0}); return power(u);`, r=>r===5000);
T('050 イマガワ：自ターン+7000', `T.base(); var u=${SG(50,0)}; var a=power(u); S.tp=1; return [a, power(u)];`, r=>r[0]===10000&&r[1]===3000);
T('051 ビュレト：《赤》《無》でパワーの低いシグニをバニッシュ', `T.base(); T.ener(0,"WX24-D2-11",2); var o=T.put(1,T.V1,"signi",0); T.setPow(o,1000); var u=${SG(51,0)}; T.q=[]; await T.en(u); return T.zone(o);`, r=>r==="ener");
T('054 カリュドーン：【出】1枚捨てる、バニッシュで1枚引く', `T.base(); T.hand(0,T.V1,1); var u=${SG(54,0)}; T.q=[]; await T.en(u); return S.P[0].hand.length;`, r=>r===0);
T('057 開闢の打刻：13000以下をバニッシュ', `T.base(); var o=T.put(1,T.V2,"signi",0); T.setPow(o,13000); var u=T.put(0,"${D(57)}","hand"); T.q=[]; await T.us(u); return T.zone(o);`, r=>r==="ener");
T('058 ニョルズ：アタック時1枚引き1枚捨て', `T.base(); var u=${SG(58,0)}; T.q=[]; await T.au(u,0,{u:u,p:0}); return [S.P[0].hand.length, S.P[0].trash.length];`, r=>r[0]===0&&r[1]===1);
T('060 ネオンテトラ：凍結', `T.base(); var o=T.put(1,T.V2,"signi",0); var u=${SG(60,0)}; T.q=[]; await T.en(u); return !!C(o).frozen;`, r=>r===true);
T('064 カンネイ：手札4枚以上で+3000と【シャドウ】', `T.base(); var u=${SG(64,0)}; T.hand(0,T.V1,4); return [power(u), kwsOf(u).some(k=>k.kw==="シャドウ")];`, r=>r[0]===13000&&r[1]);
T('066 BLUE OPENER：Lv2以下をデッキ下', `T.base(); var o=T.put(1,T.V2,"signi",0); var u=T.put(0,"${D(66)}","hand"); T.q=[]; await T.us(u); return T.zone(o);`, r=>r==="deck");
T('071 ノコギリハギ：【出】【エナチャージ1】', `T.base(); var u=${SG(71,0)}; await T.en(u); return S.P[0].ener.length;`, r=>r===1);
T('072 奏創：エナに置く', `T.base(); var o=T.put(1,T.V2,"signi",0); var u=T.put(0,"${D(72)}","hand"); T.q=[]; await T.us(u); return T.zone(o);`, r=>r==="ener");
T('075 メリッサ：トラッシュ＜バーチャル＞5枚で+5000', `T.base(); var u=${SG(75,0)}; var a=power(u); for (var i=0;i<5;i++) T.put(0,"WXDi-CP01-033","trash"); return [a, power(u)];`, r=>r[0]===2000&&r[1]===7000);
T('080 ダークネス・イーター：－12000', `T.base(); var o=T.put(1,T.V2,"signi",0); T.setPow(o,20000); var u=T.put(0,"${D(80)}","hand"); T.q=[]; await T.us(u); return power(o);`, r=>r===8000);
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
