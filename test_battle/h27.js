const { chromium } = require('playwright');
const fs = require('fs');
const HARN = fs.readFileSync(__dirname + '/harness.js', 'utf8') + '\n' + fs.readFileSync(__dirname + '/verify/hx.js', 'utf8');
const tests = [];
const T = (name, fn, chk) => tests.push({ name, fn, chk });
const B = 'BLUE ALT APPLI', G = 'GREEN ALT WANNA', K = 'BLACK ALT DESIRE', W = 'WHITE ALT HOPE', R = 'RED ALT AMBITION';
const D3 = n => 'WX24-D3-' + String(n).padStart(2, '0'), D4 = n => 'WX24-D4-' + String(n).padStart(2, '0'), D5 = n => 'WX24-D5-' + String(n).padStart(2, '0');







const D=n=>'WXDi-P04-'+String(n).padStart(3,'0');
const SG=(n,z)=>`T.put(0,"${D(n)}","signi",${z})`;
T('010 VOGUE3-EX マドカ：各プレイヤー1枚引き1枚捨て', `T.base("BLUE ALT APPLI","WHITE ALT HOPE","${D(10)}"); T.q=[]; await T.au(center(0),0,{p:0}); return [S.P[0].trash.length, S.P[1].trash.length];`, r=>r[0]===1&&r[1]===1);
T('017 エクスゲイザー：10000以下バニッシュ', `T.base(); var o=T.put(1,T.V2,"signi",0); var u=T.put(0,"${D(17)}","lrig",0); T.q=[]; await T.en(u); return T.zone(o);`, r=>r==="ener");
T('018 エクスエコー：赤を捨てて3枚引く', `T.base(); T.hand(0,"WX24-D2-11",1); var u=T.put(0,"${D(18)}","lrig",0); T.q=[]; await T.en(u); return S.P[0].hand.length;`, r=>r===3);
T('021 エクスステップアウト：2枚引く＋【アサシン】', `T.base(); var s=T.put(0,T.V2,"signi",0); var u=T.put(0,"${D(21)}","lrig",0); T.q=[0]; await T.en(u); return [S.P[0].hand.length, kwsOf(s).some(k=>k.kw==="アサシン")];`, r=>r[0]===2&&r[1]===true);
T('025 マキナシーズ：－7000', `T.base(); var o=T.put(1,T.V2,"signi",0); T.setPow(o,20000); var u=T.put(0,"${D(25)}","lrig",0); T.q=[]; await T.en(u); return power(o);`, r=>r===13000);
T('028 アト=トレ：アタックフェイズ開始時+5000', `T.base("GREEN ALT WANNA","WHITE ALT HOPE","${D(28)}"); var s=T.put(0,T.V2,"signi",0); T.q=[]; await T.au(center(0),0,{p:0}); return power(s);`, r=>r===15000);
T('030 ウムル=アウトサイダー：すべてダウン', `T.base(); var a=T.put(1,T.V2,"signi",0), b=T.put(1,T.V2,"signi",1); var u=T.put(0,"${D(30)}","lrig",0); await T.en(u); return [C(a).down, C(b).down];`, r=>r[0]&&r[1]);
T('036 コロンブス：ルリグデッキ1枚以下で+3000', `T.base(); var u=${SG(36,0)}; S.P[0].ldeck.length=0; return power(u);`, r=>r===15000);
T('040 イバラキドウジ：【ランサー】、《無》×3を払わないとトラッシュ', `T.base(); var u=${SG(40,0)}; var a=kwsOf(u).some(k=>k.kw==="ランサー"); S.P[0].ener.length=0; T.q=[]; await T.au(u,0,{p:0}); return [a, T.zone(u)];`, r=>r[0]===true&&r[1]==="trash");
T('046 レモンテトラ：ガードしたとき1枚引く', `T.base(); var u=${SG(46,0)}; await T.au(u,0,{p:0}); return S.P[0].hand.length;`, r=>r===1);
T('047 イシス：＜天使＞1枚手札に加えたら1枚捨てる', `T.base(); S.P[0].deck.push(mk("WX24-P2-059",0)); var u=${SG(47,0)}; T.q=[]; await T.en(u); return [S.P[0].hand.length, S.P[0].trash.length];`, r=>r[0]===0&&r[1]===1);
T('048 ギエン：中央なら【シャドウ(Lv3)】', `T.base(); var u=${SG(48,1)}; var o=T.put(1,"WX24-D1-19","signi",0); return canTarget(o,u);`, r=>r===false);
T('049 アントネスト：正面のシグニは能力を失う', `T.base(); var u=${SG(49,0)}; var o=T.put(1,T.V2,"signi",2); await T.au(u,0,{p:0}); return fxLost(o);`, r=>r===true);
T('050 コウチュウ：アップ状態で+5000', `T.base(); var u=${SG(50,0)}; var a=power(u); C(u).down=true; return [a, power(u)];`, r=>r[0]===15000&&r[1]===10000);
T('052 リバース・リターン：Lv2以下を手札＋ランダム捨て', `T.base(); var o=T.put(1,T.V2,"signi",0); T.hand(1,T.V2,2); var u=T.put(0,"${D(52)}","hand"); T.q=[]; await T.us(u); return [T.zone(o), S.P[1].hand.length];`, r=>r[0]==="hand"&&r[1]===2);
T('053 ガラシャ：ルリグトラッシュにカードで+4000', `T.base(); var u=${SG(53,0)}; var a=power(u); T.put(0,"WX24-D1-05","ltrash"); return [a, power(u)];`, r=>r[0]===3000&&r[1]===7000);
T('060 バティン：他の＜悪魔＞をトラッシュして8000以下をバニッシュ', `T.base(); var u=${SG(60,0)}; T.ener(0,T.V1,1); T.put(0,"WX24-P1-079","signi",1); var o=T.put(1,T.V1,"signi",0); T.q=[]; await T.ac(u,0); return T.zone(o);`, r=>r==="ener");
T('062 白日の轟雷：バニッシュ＋3枚から1枚', `T.base(); var o=T.put(1,T.V2,"signi",0); T.setPow(o,30000); var u=T.put(0,"${D(62)}","hand"); var h=S.P[0].hand.length; T.q=[]; await T.us(u); return [T.zone(o), S.P[0].hand.length-h];`, r=>r[0]==="ener"&&r[1]===1);
T('067 パレット団：各プレイヤー1枚引く', `T.base(); var u=${SG(67,0)}; await T.au(u,0,{p:0}); return [S.P[0].hand.length, S.P[1].hand.length];`, r=>r[0]===1&&r[1]===1);
T('075 レラジェ：基本パワー10000に', `T.base(); var o=T.put(1,T.V1,"signi",0); var u=${SG(75,0)}; T.q=[]; await T.en(u); return power(o);`, r=>r===10000);
T('076 ウシガエル：手札5枚以上で+5000', `T.base(); var u=${SG(76,0)}; var a=power(u); T.hand(0,T.V1,5); return [a, power(u)];`, r=>r[0]===5000&&r[1]===10000);
T('078 シーザー：対戦相手のシグニが出たら【エナチャージ1】', `T.base(); var u=${SG(78,0)}; await T.au(u,0,{u:T.put(1,T.V1,"signi",0),p:1}); return S.P[0].ener.length;`, r=>r===1);
T('083 ツヴァイ=ヒアリ：正面のレベル1につき－1000', `T.base(); ${SG(83,0)}; var o=T.put(1,T.V2,"signi",2); return power(o);`, r=>r===8000);
T('084 ドグー：アタック時－2000', `T.base(); var u=${SG(84,0)}; var o=T.put(1,T.V2,"signi",0); T.q=[]; await T.au(u,0,{u:u,p:0}); return power(o);`, r=>r===8000);
T('086 ブラック・パック：対戦相手－10000、自分+10000', `T.base(); var o=T.put(1,T.V2,"signi",0); T.setPow(o,20000); var s=T.put(0,T.V2,"signi",0); var u=T.put(0,"${D(86)}","hand"); T.q=[[o],[s]]; await T.us(u); return [power(o), power(s)];`, r=>r[0]===10000&&r[1]===20000);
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
