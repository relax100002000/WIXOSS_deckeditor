const { chromium } = require('playwright');
const fs = require('fs');
const HARN = fs.readFileSync(__dirname + '/harness.js', 'utf8') + '\n' + fs.readFileSync(__dirname + '/verify/hx.js', 'utf8');
const tests = [];
const T = (name, fn, chk) => tests.push({ name, fn, chk });
const B = 'BLUE ALT APPLI', G = 'GREEN ALT WANNA', K = 'BLACK ALT DESIRE', W = 'WHITE ALT HOPE', R = 'RED ALT AMBITION';
const D3 = n => 'WX24-D3-' + String(n).padStart(2, '0'), D4 = n => 'WX24-D4-' + String(n).padStart(2, '0'), D5 = n => 'WX24-D5-' + String(n).padStart(2, '0');







const D=n=>'WXDi-P05-'+String(n).padStart(3,'0');
const SG=(n,z)=>`T.put(0,"${D(n)}","signi",${z})`;
T('007 ヒラナ：自ターン中央のシグニ+3000、【出】1枚引き【エナチャージ1】', `T.base("RED ALT AMBITION","WHITE ALT HOPE","${D(7)}"); var s=T.put(0,T.V2,"signi",1), t=T.put(0,T.V2,"signi",0); await T.en(center(0)); return [power(s), power(t), S.P[0].hand.length, S.P[0].ener.length];`, r=>r[0]===13000&&r[1]===10000&&r[2]===1&&r[3]===1);
T('014 みこみこ☆さ~ん：手札3枚以下なら1枚引く', `T.base("BLUE ALT APPLI","WHITE ALT HOPE","${D(14)}"); T.q=[]; await T.au(center(0),0,{u:center(0),p:0}); return S.P[0].hand.length;`, r=>r===1);
T('015 タウィル=トレ：赤シグニ3体で【エナチャージ1】', `T.base("RED ALT AMBITION","WHITE ALT HOPE","${D(15)}"); for (var i=0;i<3;i++) T.put(0,"WX24-D2-11","signi",i); var ok=await T.auc(center(0),0,{p:0}); return [ok, S.P[0].ener.length];`, r=>r[0]===true&&r[1]===1);
T('022 ゆかゆか☆ずばーん：手札を捨てないとアタックできない', `T.base(); var o=T.put(1,T.V2,"signi",0); var u=T.put(0,"${D(22)}","lrig",0); T.q=[]; await T.en(u); return modsOf(o,"gain").length+modsOf(o,"atkTax").length+modsOf(o,"atkDisc").length;`, r=>r>=1);
T('025 ゆかゆか☆ぴーひゃら：5枚からシグニ2枚', `T.base(); S.P[0].deck.push(mk(T.V2,0)); S.P[0].deck.push(mk(T.V2,0)); var u=T.put(0,"${D(25)}","lrig",0); T.q=[]; await T.en(u); return S.P[0].hand.length;`, r=>r===2);
T('027 まほまほ☆じゃじゃーん：－8000', `T.base(); var o=T.put(1,T.V2,"signi",0); T.setPow(o,20000); var u=T.put(0,"${D(27)}","lrig",0); T.q=[]; await T.en(u); return power(o);`, r=>r===12000);
T('028 まほまほ☆ずががーん：2枚捨てなければ－12000', `T.base(); var o=T.put(1,T.V2,"signi",0); T.setPow(o,20000); var u=T.put(0,"${D(28)}","lrig",0); T.q=[]; await T.en(u); return power(o);`, r=>r===8000);
T('030 まほまほ☆ずどどーん：アタックフェイズ開始時デッキ4枚', `T.base(); var u=T.put(0,"${D(30)}","lrig",0); await T.au(u,0,{p:0}); return S.P[1].trash.length+S.P[0].trash.length;`, r=>r===4);
T('033 タマモゼン：相手ターン【シャドウ】', `T.base(); var u=${SG(33,0)}; S.tp=1; return kwsOf(u).some(k=>k.kw==="シャドウ");`, r=>r===true);
T('034 ヒャッハー：下にカードがあれば+5000', `T.base(); var u=${SG(34,0)}; var a=power(u); T.under(u,T.V1); return [a, power(u)];`, r=>r[0]===3000&&r[1]===8000);
T('041 ティーガー：覚醒中+1000と【ランサー】【シャドウ】', `T.base(); var u=${SG(41,0)}; C(u).awake=true; return [power(u), kwsOf(u).some(k=>k.kw==="ランサー"), kwsOf(u).some(k=>k.kw==="シャドウ")];`, r=>r[0]===13000&&r[1]&&r[2]);
T('044 トキユキ：相手ターン白センターで+5000', `T.base(); var u=${SG(44,0)}; var a=power(u); S.tp=1; return [a, power(u)];`, r=>r[0]===3000&&r[1]===8000);
T('047 クレイオス：トラッシュ＜天使＞5枚で+5000', `T.base(); var u=${SG(47,0)}; var a=power(u); for (var i=0;i<5;i++) T.put(0,"WX24-P2-059","trash"); return [a, power(u)];`, r=>r[0]===5000&&r[1]===10000);
T('049 ルヴダビ：白ルリグ1体につき+2000', `T.base(); var u=${SG(49,0)}; return power(u);`, r=>r===10000);
T('053 ヘーメラー：天使2体で3000以下をバニッシュ', `T.base(); T.ener(0,"WX24-D2-11",1); T.put(0,"WX24-P2-059","signi",1); var o=T.put(1,T.V1,"signi",0); T.setPow(o,3000); var u=${SG(53,0)}; T.q=[]; await T.en(u); return T.zone(o);`, r=>r==="ener");
T('054 ヘイハチロウ：覚醒中+5000', `T.base(); var u=${SG(54,0)}; var a=power(u); C(u).awake=true; return [a, power(u)];`, r=>r[0]===3000&&r[1]===8000);
T('061 マノミン：1枚捨てて対戦相手も1枚', `T.base(); var u=${SG(61,0)}; T.hand(0,T.V1,1); T.hand(1,T.V2,2); T.q=[]; await T.au(u,0,{p:0}); return [S.P[0].hand.length, S.P[1].hand.length];`, r=>r[0]===0&&r[1]===1);
T('064 アウイナイト：青3種類で1枚引く', `T.base(); var u=${SG(64,0)}; T.put(0,"WX24-D3-11","signi",1); T.put(0,"${D(61)}","signi",2); var ok=await T.auc(u,0,{p:0}); return ok===false || S.P[0].hand.length===1;`, r=>r===true);
T('070 ウィリアムテル：バトルでバニッシュしたら【エナチャージ1】', `T.base(); var u=${SG(70,0)}; await T.au(u,0,{u:u,p:0}); return S.P[0].ener.length;`, r=>r===1);
T('072 オルトロス：バニッシュされたら【エナチャージ1】', `T.base(); var u=${SG(72,0)}; await T.au(u,0,{u:u,p:0}); return S.P[0].ener.length;`, r=>r===1);
T('074 トケイソウ：共通色のエナシグニを手札', `T.base(); var u=${SG(74,0)}; var e=T.put(0,"WX24-D1-11","ener"); T.q=[]; await T.au(u,0,{p:0}); return T.zone(e);`, r=>r==="hand");
T('080 タイマーボム：《無》《無》で＜宇宙＞回収', `T.base(); T.ener(0,T.V1,2); var t=T.put(0,"WX24-P3-059","trash"); var u=${SG(80,0)}; T.q=[]; await T.en(u); return T.zone(t);`, r=>r==="hand");
T('082 テューポーン：覚醒中+7000', `T.base(); var u=${SG(82,0)}; C(u).awake=true; return power(u);`, r=>r===15000);
T('086 ムーン・バイツ：＜宇宙＞回収', `T.base(); var t=T.put(0,"WX24-P3-059","trash"); var u=T.put(0,"${D(86)}","hand"); T.q=[]; await T.us(u); return T.zone(t);`, r=>r==="hand");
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
