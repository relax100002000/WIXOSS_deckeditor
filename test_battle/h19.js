const { chromium } = require('playwright');
const fs = require('fs');
const HARN = fs.readFileSync(__dirname + '/harness.js', 'utf8') + '\n' + fs.readFileSync(__dirname + '/verify/hx.js', 'utf8');
const tests = [];
const T = (name, fn, chk) => tests.push({ name, fn, chk });
const B = 'BLUE ALT APPLI', G = 'GREEN ALT WANNA', K = 'BLACK ALT DESIRE', W = 'WHITE ALT HOPE', R = 'RED ALT AMBITION';
const D3 = n => 'WX24-D3-' + String(n).padStart(2, '0'), D4 = n => 'WX24-D4-' + String(n).padStart(2, '0'), D5 = n => 'WX24-D5-' + String(n).padStart(2, '0');







const D=n=>'WXDi-P12-'+String(n).padStart(3,'0');
const SG=(n,z)=>`T.put(0,"${D(n)}","signi",${z})`;
// ピース
T('004 ディソナンス：ディソナ2枚まで回収', `T.base(); var a=T.put(0,"${D(57)}","trash"), b=T.put(0,"${D(58)}","trash"); var u=T.put(0,"${D(4)}","hand"); T.q=[[a,b]]; await T.us(u); return [T.zone(a),T.zone(b)];`, r=>r[0]==="hand"&&r[1]==="hand");
T('002 アンバランス・ダンス：ディソナ3体なら全バニッシュ', `T.base(); ${SG(56,0)}; ${SG(57,1)}; ${SG(58,2)}; var a=T.put(1,T.V2,"signi",0), b=T.put(1,T.V2,"signi",1); var u=T.put(0,"${D(2)}","hand"); T.q=[]; await T.us(u); return [T.zone(a),T.zone(b)];`, r=>r[0]!=="signi"&&r[1]!=="signi");
// ルリグ
T('010 残黒の巫女 タマヨリヒメ：場のディソナは黒を得る', `T.base("BLACK ALT DESIRE","WHITE ALT HOPE","${D(10)}"); var s=${SG(56,0)}; return [hasColor(s,"黒"), hasColor(s,"白")];`, r=>r[0]===true&&r[1]===true);
T('006 未開の巫女 ユキ：ディソナ2体以上で①レベル1を手札', `T.base("WHITE ALT HOPE","BLACK ALT DESIRE","${D(6)}"); ${SG(56,0)}; ${SG(57,1)}; var o=T.put(1,T.V1,"signi",0); T.q=[0]; var ok=await T.auc(center(0),0,{p:0}); return [ok, T.zone(o)];`, r=>r[0]===true&&r[1]==="hand");
T('006 ユキ：ディソナ1体では発動しない', `T.base("WHITE ALT HOPE","BLACK ALT DESIRE","${D(6)}"); ${SG(56,0)}; return await T.auc(center(0),0,{p:0});`, r=>r===false);
// アシスト
T('027 レイラ・ザ・バニッシュ：10000以下をバニッシュ', `T.base(); var o=T.put(1,T.V2,"signi",0); var u=T.put(0,"${D(27)}","lrig",0); T.q=[]; await T.en(u); return T.zone(o);`, r=>r==="ener");
T('028 レイラ・ザ・ファング：手札3枚捨ててクラッシュ', `T.base(); T.hand(0,T.V1,3); var l=S.P[1].life.length; var u=T.put(0,"${D(28)}","lrig",0); T.q=[]; await T.en(u); return l-S.P[1].life.length;`, r=>r===1);
T('029 レイラ・ザ・轟健：【アサシン】と【ダブルクラッシュ】', `T.base(); var s=T.put(0,T.V2,"signi",0); var u=T.put(0,"${D(29)}","lrig",0); T.q=[]; await T.en(u); return [kwsOf(s).some(k=>k.kw==="アサシン"), kwsOf(s).some(k=>k.kw==="ダブルクラッシュ")];`, r=>r[0]&&r[1]);
T('033 エルドラ!エクスクラメーション!：2枚引く', `T.base(); var u=T.put(0,"${D(33)}","lrig",0); await T.en(u); return S.P[0].hand.length;`, r=>r===2);
T('037 エルドラ!ストーン!：デッキ下', `T.base(); var o=T.put(1,T.V2,"signi",0); var u=T.put(0,"${D(37)}","lrig",0); T.q=[]; await T.en(u); return T.zone(o);`, r=>r==="deck");
T('040 アイヤイ キネティックトランプ：【エナチャージ1】＋シグニ回収', `T.base(); var e=T.put(0,T.V2,"ener"); var u=T.put(0,"${D(40)}","lrig",0); T.q=[[e],[e]]; await T.en(u); return [S.P[0].ener.length, T.zone(e)];`, r=>r[0]===1&&r[1]==="hand");
T('042 アイヤイ ハイドアンドアタック：エナから場に', `T.base(); var e=T.put(0,T.V2,"ener"); var u=T.put(0,"${D(42)}","lrig",0); T.q=[]; await T.en(u); return T.zone(e);`, r=>r==="signi");
T('043 アイヤイ ブレイキング：次のダメージを受けない', `T.base(); var u=T.put(0,"${D(43)}","lrig",0); T.q=[]; await T.en(u); return (S.P[0].shields||[]).length;`, r=>r===1);
// シグニ
T('044 ドーナ//ディソナ：相手ターン他のディソナ+3000', `T.base(); ${SG(44,0)}; var v=${SG(57,1)}; S.tp=1; return power(v);`, r=>r===6000);
T('049 タマゴ//ディソナ：アタック時1枚捨てて2枚引く', `T.base(); var u=${SG(49,0)}; T.hand(0,T.V1,1); T.q=[]; await T.au(u,0,{u:u,p:0}); return S.P[0].hand.length;`, r=>r===2);
T('051 バン//ディソナ：エナにディソナ3枚で+3000と【シャドウ(レベル3以上)】', `T.base(); var u=${SG(51,0)}; for (var i=0;i<3;i++) T.put(0,"${D(57)}","ener"); var o=T.put(1,"WX24-D1-19","signi",0); return [power(u), canTarget(o,u)];`, r=>r[0]===15000&&r[1]===false);
T('054 デストロ//ディソナ：黒のシグニ1体につき－1000', `T.base(); var u=${SG(54,0)}; T.put(0,"WX24-D5-11","signi",1); var o=T.put(1,T.V2,"signi",0); T.q=[]; await T.au(u,0,{p:0}); return power(o);`, r=>r===8000);
T('057 ノヴァ//ディソナ：一番上がディソナなら+5000', `T.base(); var u=${SG(57,0)}; S.P[0].deck.push(mk("${D(58)}",0)); await T.au(u,0,{p:0}); return power(u);`, r=>r===8000);
T('058 ペイラビ//ディソナ：【出】能力を失う', `T.base(); var o=T.put(1,T.V2,"signi",0); var u=${SG(58,0)}; T.q=[]; await T.en(u); return fxLost(o);`, r=>r===true);
T('060 ギロチン//ディソナ：《無》で+5000', `T.base(); T.ener(0,T.V1,1); var u=${SG(60,0)}; T.q=[]; await T.en(u); return power(u);`, r=>r===13000);
T('061 ゆきめ//ディソナ：自身をトラッシュして2枚引く', `T.base(); var u=${SG(61,0)}; T.q=[]; await T.au(u,0,{p:0}); return [T.zone(u), S.P[0].hand.length];`, r=>r[0]==="trash"&&r[1]===2);
T('062 ニュー・プロブレム：ディソナ2枚まで手札', `T.base(); S.P[0].deck.push(mk("${D(57)}",0)); S.P[0].deck.push(mk("${D(58)}",0)); var u=T.put(0,"${D(62)}","hand"); var h=S.P[0].hand.length; T.q=[]; await T.us(u); return S.P[0].hand.length-h;`, r=>r===2);
T('064 アノウズ//ディソナ：ディソナがアタックしたら+5000', `T.base(); var u=${SG(64,0)}; var v=${SG(57,1)}; await T.au(u,0,{u:v,p:0}); return power(v);`, r=>r===8000);
T('065 バクチク//ディソナ：ディソナを捨てて5000以下をバニッシュ', `T.base(); T.hand(0,"${D(57)}",1); var o=T.put(1,T.V1,"signi",0); var u=${SG(65,0)}; T.q=[]; await T.en(u); return T.zone(o);`, r=>r==="ener");
T('071 マチャフラ//ディソナ：ディソナを捨てて1枚引く', `T.base(); T.hand(0,"${D(57)}",1); var u=${SG(71,0)}; T.q=[]; await T.en(u); return S.P[0].hand.length;`, r=>r===1);
T('077 ウゴクエ//ディソナ：【シャドウ(パワー3000以下)】', `T.base(); var u=${SG(77,0)}; var o=T.put(1,T.V1,"signi",0); T.setPow(o,3000); var o2=T.put(1,T.V2,"signi",1); return [canTarget(o,u), canTarget(o2,u)];`, r=>r[0]===false&&r[1]===true);
T('079 アト//ディソナ：中央なら+4000', `T.base(); var u=${SG(79,1)}; return power(u);`, r=>r===12000);
T('080 アイビー//ディソナ：全部ディソナなら【エナチャージ1】', `T.base(); var u=${SG(80,0)}; var ok=await T.auc(u,0,{p:0}); return [ok, S.P[0].ener.length];`, r=>r[0]===true&&r[1]===1);
T('081 マッドグ//ディソナ：アタック時【エナチャージ1】', `T.base(); var u=${SG(81,0)}; await T.au(u,0,{u:u,p:0}); return S.P[0].ener.length;`, r=>r===1);
T('083 ムジカ//ディソナ：エナのディソナで－3000', `T.base(); T.put(0,"${D(57)}","ener"); var o=T.put(1,T.V2,"signi",0); var u=${SG(83,0)}; T.q=[]; await T.en(u); return power(o);`, r=>r===7000);
T('084 まほまほ//ディソナ：アタック時デッキ2枚', `T.base(); var u=${SG(84,0)}; await T.au(u,0,{u:u,p:0}); return S.P[1].trash.length;`, r=>r===2);
T('085 サルノテ//ディソナ：トラッシュにディソナ3枚で+5000', `T.base(); var u=${SG(85,0)}; var a=power(u); for (var i=0;i<3;i++) T.put(0,"${D(57)}","trash"); return [a, power(u)];`, r=>r[0]===2000&&r[1]===7000);
T('086 ツヴァイ=ハナレ//ディソナ：他のディソナ1体につき－1000', `T.base(); var u=${SG(86,0)}; ${SG(57,1)}; ${SG(58,2)}; var o=T.put(1,T.V2,"signi",0); T.q=[]; await T.au(u,0,{p:0}); return power(o);`, r=>r===8000);
T('088 オリゼル//ディソナ：アタック時デッキ6枚', `T.base(); var u=${SG(88,0)}; await T.au(u,0,{u:u,p:0}); return S.P[1].trash.length;`, r=>r===6);
T('089 ブラック・オーラ：ディソナ1体につき－1000', `T.base(); ${SG(57,0)}; ${SG(58,1)}; var o=T.put(1,T.V2,"signi",0); var u=T.put(0,"${D(89)}","hand"); T.q=[]; await T.us(u); return power(o);`, r=>r===8000);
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
