const { chromium } = require('playwright');
const fs = require('fs');
const HARN = fs.readFileSync(__dirname + '/harness.js', 'utf8') + '\n' + fs.readFileSync(__dirname + '/verify/hx.js', 'utf8');
const tests = [];
const T = (name, fn, chk) => tests.push({ name, fn, chk });
const B = 'BLUE ALT APPLI', G = 'GREEN ALT WANNA', K = 'BLACK ALT DESIRE', W = 'WHITE ALT HOPE', R = 'RED ALT AMBITION';
const D3 = n => 'WX24-D3-' + String(n).padStart(2, '0'), D4 = n => 'WX24-D4-' + String(n).padStart(2, '0'), D5 = n => 'WX24-D5-' + String(n).padStart(2, '0');







const D=n=>'WXDi-P15-'+String(n).padStart(3,'0');
const SG=(n,z)=>`T.put(0,"${D(n)}","signi",${z})`;
const GATE=z=>`S.P[0].gates=S.P[0].gates||[]; S.P[0].gates[${z}]=true;`;
// ルリグ
T('006 解放者リル：【出】バニッシュ', `T.base("RED ALT AMBITION","WHITE ALT HOPE","${D(6)}"); var o=T.put(1,T.V2,"signi",0); T.setPow(o,30000); T.q=[]; await T.en(center(0)); return T.zone(o);`, r=>r==="ener");
T('007 エルドラ×マークν：【出】2枚引く、下に2枚以上で起動可', `T.base("BLUE ALT APPLI","WHITE ALT HOPE","${D(7)}"); await T.en(center(0)); return S.P[0].hand.length;`, r=>r===2);
T('008 カーニバル #T#：【出】トラッシュの＜闘争派＞2枚をエナ', `T.base("GREEN ALT WANNA","WHITE ALT HOPE","${D(8)}"); var a=T.put(0,"${D(68)}","trash"), b=T.put(0,"${D(72)}","trash"); T.q=[[a,b]]; await T.en(center(0)); return [T.zone(a),T.zone(b)];`, r=>r[0]==="ener"&&r[1]==="ener");
T('009 闘争者グズ子：【出】3枚トラッシュ、＜闘争派＞を回収', `T.base("BLACK ALT DESIRE","WHITE ALT HOPE","${D(9)}"); var a=T.put(0,"${D(72)}","trash"); T.q=[[a]]; await T.en(center(0)); return T.zone(a);`, r=>r==="hand");
T('010 MC.LION-3rd：【出】＜防衛派＞を場に', `T.base("WHITE ALT HOPE","BLACK ALT DESIRE","${D(10)}"); S.P[0].deck.push(mk("${D(76)}",0)); T.q=[]; await T.en(center(0)); return signiOf(0).length;`, r=>r===1);
T('011 Dr.タマゴ：【出】ルリグ凍結、＜防衛派＞ダウンで1枚引く', `T.base("BLUE ALT APPLI","WHITE ALT HOPE","${D(11)}"); T.q=[]; await T.en(center(0)); var s=${SG(76,0)}; T.q=[(p,sp)=>sp.k==="opt"?0:window.__defAsk(p,sp),(p,sp)=>sp.k==="opt"?0:window.__defAsk(p,sp)]; await T.ac(center(0),0); return [!!C(center(1)).frozen, C(s).down, S.P[0].hand.length];`, r=>r[0]&&r[1]&&r[2]===1);
// アシスト
T('032 リメンバ・オミノス：レベル1をトラッシュ', `T.base(); var o=T.put(1,T.V1,"signi",0); var u=T.put(0,"${D(32)}","lrig",0); T.q=[]; await T.en(u); return T.zone(o);`, r=>r==="trash");
T('035 リメンバ・プロフェシー：2体アタックできない', `T.base(); var a=T.put(1,T.V2,"signi",0), b=T.put(1,T.V2,"signi",1); var u=T.put(0,"${D(35)}","lrig",0); T.q=[[a,b]]; await T.en(u); return [cantAttack(a), cantAttack(b)];`, r=>r[0]&&r[1]);
T('037 アルフォウソード：レベル2以下をバニッシュ', `T.base(); var o=T.put(1,T.V2,"signi",0); var u=T.put(0,"${D(37)}","lrig",0); T.q=[]; await T.en(u); return T.zone(o);`, r=>r==="ener");
T('038 アルフォウアイスバーグ：対戦相手デッキ8枚', `T.base(); var u=T.put(0,"${D(38)}","lrig",0); await T.en(u); return S.P[1].trash.length;`, r=>r===8);
T('039 アルフォウジェラシー：トラッシュから場に', `T.base(); var t=T.put(0,T.V2,"trash"); var u=T.put(0,"${D(39)}","lrig",0); T.q=[]; await T.en(u); return T.zone(t);`, r=>r==="signi");
T('040 アルフォウスプラッシュ：バニッシュ', `T.base(); var o=T.put(1,T.V2,"signi",0); var u=T.put(0,"${D(40)}","lrig",0); T.q=[]; await T.en(u); return T.zone(o);`, r=>r==="ener");
T('045 ハナレ//ミリオンダガー：－8000', `T.base(); var o=T.put(1,T.V2,"signi",0); T.setPow(o,20000); var u=T.put(0,"${D(45)}","lrig",0); T.q=[]; await T.en(u); return power(o);`, r=>r===12000);
T('046 ハナレ//フォービドゥンファング：－12000', `T.base(); var o=T.put(1,T.V2,"signi",0); T.setPow(o,20000); var u=T.put(0,"${D(46)}","lrig",0); T.q=[]; await T.en(u); return power(o);`, r=>r===8000);
// シグニ
T('051 花代//THE DOOR：下にカードがあるシグニ1体につき－1000', `T.base(); var u=${SG(51,0)}; T.under(u,"${D(60)}"); var v=${SG(60,1)}; T.under(v,"${D(61)}"); var o=T.put(1,T.V2,"signi",0); T.q=[]; await T.au(u,0,{p:0}); return power(o);`, r=>r===8000);
T('053 ナナシ//THE DOOR：【エナチャージ1】、コイン支払いで追加', `T.base(); var u=${SG(53,0)}; tf(0).coinPaid=1; await T.au(u,0,{p:0}); return S.P[0].ener.length;`, r=>r===2);
T('057 LOVIT//THE DOOR：ゲートで+3000、相手ターン【シャドウ】', `T.base(); var u=${SG(57,0)}; ${GATE(0)} S.tp=1; var o=T.put(1,T.V2,"signi",0); return [power(u), canTarget(o,u)];`, r=>r[0]===15000&&r[1]===false);
T('058 コスチュム//THE DOOR：ゲートがあるゾーンのシグニに【シャドウ(スペル)】', `T.base(); ${SG(58,0)}; var v=T.put(0,T.V2,"signi",1); ${GATE(1)} var w=T.put(0,T.V2,"signi",2); var sp=T.put(1,"WXDi-P15-067","hand"); var o=T.put(1,T.V2,"signi",0); return [canTarget(sp,v), canTarget(sp,w), canTarget(o,v)];`, r=>r[0]===false&&r[1]===true&&r[2]===true);
T('059 ノヴァ//THE DOOR：ゲートがあれば2枚引き1枚捨て', `T.base(); var u=${SG(59,0)}; ${GATE(2)} var ok=await T.auc(u,0,{p:0}); return [ok, S.P[0].hand.length];`, r=>r[0]===true&&r[1]===1);
T('060 遊月//THE DOOR：下にカードがあれば+4000', `T.base(); var u=${SG(60,0)}; var a=power(u); var v=${SG(61,1)}; T.under(v,"${D(64)}"); return [a, power(u)];`, r=>r[0]===3000&&r[1]===7000);
T('061 サシェ//THE DOOR：＜解放派＞を捨てて5000以下をバニッシュ', `T.base(); T.hand(0,"${D(64)}",1); var o=T.put(1,T.V1,"signi",0); var u=${SG(61,0)}; T.q=[]; await T.en(u); return T.zone(o);`, r=>r==="ener");
T('063 解放の弾丸：下にカードのある＜解放派＞に【アサシン】', `T.base(); var s=${SG(60,0)}; T.under(s,"${D(61)}"); var u=T.put(0,"${D(63)}","hand"); T.q=[]; await T.us(u); return kwsOf(s).some(k=>k.kw==="アサシン");`, r=>r===true);
T('065 緑子//THE DOOR：＜解放派＞2枚捨てて2枚引く', `T.base(); T.hand(0,"${D(64)}",2); var u=${SG(65,0)}; T.q=[(p,sp)=>sp.uids?sp.uids.slice(0,2):window.__defAsk(p,sp)]; await T.en(u); return S.P[0].hand.length;`, r=>r===2);
T('067 INSPIRATION：2枚引く', `T.base(); var u=T.put(0,"${D(67)}","hand"); var h=S.P[0].hand.length; T.q=[(p,sp)=>sp.k==="yn"?false:window.__defAsk(p,sp)]; await T.us(u); return S.P[0].hand.length-h;`, r=>r===2);
T('068 ミルルン//THE DOOR：コイン2枚以上でアタック時【エナチャージ1】', `T.base(); var u=${SG(68,0)}; tf(0).coinPaid=2; var ok=await T.auc(u,0,{u:u,p:0}); return [ok, S.P[0].ener.length];`, r=>r[0]===true&&r[1]===1);
T('068 ミルルン//THE DOOR：コイン1枚では発動しない', `T.base(); var u=${SG(68,0)}; tf(0).coinPaid=1; return await T.auc(u,0,{u:u,p:0});`, r=>r===false);
T('073 まほまほ//THE DOOR：コイン1枚以上でデッキ3枚', `T.base(); var u=${SG(73,0)}; tf(0).coinPaid=1; var ok=await T.auc(u,0,{u:u,p:0}); return [ok, S.P[1].trash.length];`, r=>r[0]===true&&r[1]===3);
T('075 デス・デストロイ：ベットで－7000', `T.base(); var o=T.put(1,T.V2,"signi",0); var u=T.put(0,"${D(75)}","hand"); var c=ctxFor(u); c.extra=true; T.q=[]; await T.run(0, async()=>{ await fxDef(u).use(c); }); await T.wait(); return power(o);`, r=>r===3000);
T('075 デス・デストロイ：ベットなしは－2000', `T.base(); var o=T.put(1,T.V2,"signi",0); var u=T.put(0,"${D(75)}","hand"); T.q=[]; await T.us(u); return power(o);`, r=>r===8000);
T('077 エクス//THE DOOR：ゲートで+10000', `T.base(); var u=${SG(77,0)}; ${GATE(0)} return power(u);`, r=>r===13000);
T('079 オープン・ゲート：ゲートのあるゾーンにシグニを出す', `T.base(); ${GATE(1)} S.P[0].deck.push(mk(T.V2,0)); var u=T.put(0,"${D(79)}","hand"); T.q=[]; await T.us(u); var L=signiOf(0).map(x=>locate(x).slot); return L;`, r=>r.length===1&&r[0]===1);
T('081 レイ//THE DOOR：ゲートがあるゾーンで【自】1枚引く', `T.base(); var u=${SG(81,0)}; ${GATE(0)} var g=gainedOf(u).length; return g>=1;`, r=>r===true);
T('085 デジロック：《ダウン》で+5000', `T.base(); var u=${SG(85,0)}; T.q=[]; await T.ac(u,0); return power(u);`, r=>r===13000);
T('086 Aトドア：トラッシュにスペル3枚で+4000', `T.base(); var u=${SG(86,0)}; var a=power(u); for (var i=0;i<3;i++) T.put(0,"${D(67)}","trash"); return [a, power(u)];`, r=>r[0]===8000&&r[1]===12000);
T('087 カエンビン：センタールリグのレベルが同じなら《無》で5000以下', `T.base(); var u=${SG(87,0)}; T.ener(0,T.V1,1); var o=T.put(1,T.V1,"signi",0); T.q=[]; var ok=await T.auc(u,0,{u:u,p:0}); return [ok, T.zone(o)];`, r=>r[0]===true&&r[1]==="ener");
T('091 ラブラドライト：対戦相手が効果で引いたとき1枚引く', `T.base(); var u=${SG(91,0)}; var ok=await T.auc(u,0,{p:1,eff:true,n:1}); return [ok, S.P[0].hand.length];`, r=>r[1]===1);
T('093 ギリシャガメ：他の＜地獣＞+3000', `T.base(); var v=T.put(0,"WX24-P1-072","signi",1); var u=${SG(93,0)}; T.q=[]; await T.en(u); return power(v);`, r=>r===5000);
T('094 アユモド：手札6枚以上で【エナチャージ1】', `T.base(); var u=${SG(94,0)}; T.hand(0,T.V1,6); var ok=await T.auc(u,0,{u:u,p:0}); return [ok, S.P[0].ener.length];`, r=>r[0]===true&&r[1]===1);
T('096 ツキヨタケ：自身をトラッシュして－2000', `T.base(); var u=${SG(96,0)}; var o=T.put(1,T.V2,"signi",0); T.q=[]; await T.ac(u,0); return [T.zone(u), power(o)];`, r=>r[0]==="trash"&&r[1]===8000);
T('097 デモゴーン：他の＜悪魔＞をトラッシュして－3000', `T.base(); T.put(0,"WX24-P1-079","signi",1); var o=T.put(1,T.V2,"signi",0); var u=${SG(97,0)}; T.q=[]; await T.en(u); return power(o);`, r=>r===7000);
T('098 アオトラ：黒のシグニはアタック時デッキ1枚トラッシュを得る', `T.base(); ${SG(98,0)}; var b=T.put(0,"WX24-D5-11","signi",1); var w=T.put(0,"WX24-D1-11","signi",2); return [gainedOf(b).length>0, gainedOf(w).length>0];`, r=>r[0]===true&&r[1]===false);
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
