const { chromium } = require('playwright');
const fs = require('fs');
const HARN = fs.readFileSync(__dirname + '/harness.js', 'utf8') + '\n' + fs.readFileSync(__dirname + '/verify/hx.js', 'utf8');
const tests = [];
const T = (name, fn, chk) => tests.push({ name, fn, chk });
const B = 'BLUE ALT APPLI', G = 'GREEN ALT WANNA', K = 'BLACK ALT DESIRE', W = 'WHITE ALT HOPE', R = 'RED ALT AMBITION';
const D3 = n => 'WX24-D3-' + String(n).padStart(2, '0'), D4 = n => 'WX24-D4-' + String(n).padStart(2, '0'), D5 = n => 'WX24-D5-' + String(n).padStart(2, '0');







const D=n=>'WXDi-P08-'+String(n).padStart(3,'0');
const SG=(n,z)=>`T.put(0,"${D(n)}","signi",${z})`;
T('006 リセット・メモリア：1枚引き、対戦相手すべて能力を失う', `T.base(); var o=T.put(1,T.V2,"signi",0); var u=T.put(0,"${D(6)}","hand"); var h=S.P[0].hand.length; await T.us(u); return [S.P[0].hand.length-h, fxLost(o)];`, r=>r[0]===1&&r[1]===true);
// ルリグ
T('007 ゆかゆか☆さ~ん：【出】手札に戻す', `T.base("WHITE ALT HOPE","BLACK ALT DESIRE","${D(7)}"); var o=T.put(1,T.V2,"signi",0); T.q=[]; await T.en(center(0)); return T.zone(o);`, r=>r==="hand");
T('007 ゆかゆか☆さ~ん：対戦相手のアタック時《無》を払えなければ能力を失う', `T.base("WHITE ALT HOPE","BLACK ALT DESIRE","${D(7)}"); var o=T.put(1,T.V2,"signi",0); S.P[1].ener.length=0; await T.au(center(0),0,{u:o,p:1}); return fxLost(o);`, r=>r===true);
T('009 アン=サード：【出】エナのシグニ2枚まで手札', `T.base("GREEN ALT WANNA","WHITE ALT HOPE","${D(9)}"); var a=T.put(0,T.V2,"ener"), b=T.put(0,T.V2,"ener"); T.q=[[a,b]]; await T.en(center(0)); return [T.zone(a),T.zone(b)];`, r=>r[0]==="hand"&&r[1]==="hand");
T('010 イオナ：【出】トラッシュから場に', `T.base("BLACK ALT DESIRE","WHITE ALT HOPE","${D(10)}"); var t=T.put(0,T.V2,"trash"); T.q=[]; await T.en(center(0)); return T.zone(t);`, r=>r==="signi");
// アシスト
T('022 タマ・おおごえ：10000以下を手札', `T.base(); var o=T.put(1,T.V2,"signi",0); var u=T.put(0,"${D(22)}","lrig",0); T.q=[]; await T.en(u); return T.zone(o);`, r=>r==="hand");
T('023 タマ・ばいぶる：7枚からシグニ1枚', `T.base(); S.P[0].deck.push(mk(T.V2,0)); var u=T.put(0,"${D(23)}","lrig",0); T.q=[]; await T.en(u); return S.P[0].hand.length;`, r=>r===1);
T('024 タマ・しーるど：アタックできない', `T.base(); var o=T.put(1,T.V2,"signi",0); var u=T.put(0,"${D(24)}","lrig",0); T.q=[(p,sp)=>sp.k==="yn"?false:window.__defAsk(p,sp)]; await T.en(u); return cantAttack(o);`, r=>r===true);
T('026 タマ・おーら：ルリグにアタック時アップの能力', `T.base(); var u=T.put(0,"${D(26)}","lrig",0); T.q=[[center(0)]]; await T.en(u); return modsOf(center(0),"gain").length;`, r=>r===1);
T('027 リル・一閃：レベル2以下をバニッシュ', `T.base(); var o=T.put(1,T.V2,"signi",0); var u=T.put(0,"${D(27)}","lrig",0); T.q=[]; await T.en(u); return T.zone(o);`, r=>r==="ener");
T('028 リル・炎舞：5000以下バニッシュ＋コイン2', `T.base(); var o=T.put(1,T.V1,"signi",0); var c0=S.P[0].coins||0; var u=T.put(0,"${D(28)}","lrig",0); T.q=[]; await T.en(u); return [T.zone(o), (S.P[0].coins||0)-c0];`, r=>r[0]==="ener"&&r[1]===2);
T('029 リル・抜刀：バニッシュ', `T.base(); var o=T.put(1,T.V2,"signi",0); T.setPow(o,30000); var u=T.put(0,"${D(29)}","lrig",0); T.q=[]; await T.en(u); return T.zone(o);`, r=>r==="ener");
T('031 リル・鼓舞：3枚引き、シグニを出しそれより低いパワーをバニッシュ', `T.base(); var h=T.put(0,"WX24-D1-19","hand"); var o=T.put(1,T.V2,"signi",0); var u=T.put(0,"${D(31)}","lrig",0); T.q=[[h]]; await T.en(u); return [T.zone(h), T.zone(o)];`, r=>r[0]==="signi"&&r[1]==="ener");
T('032 ピルルク/DRAW：2枚引く', `T.base(); var u=T.put(0,"${D(32)}","lrig",0); await T.en(u); return S.P[0].hand.length;`, r=>r===2);
T('033 ピルルク/SNIPE：ガードなしを捨てさせる', `T.base(); var h=T.put(1,T.V2,"hand"); var u=T.put(0,"${D(33)}","lrig",0); T.q=[]; await T.en(u); return T.zone(h);`, r=>r==="trash");
T('036 ピルルク/P-A：捨てさせ＋ルリグ凍結', `T.base(); var h=T.put(1,T.V2,"hand"); var u=T.put(0,"${D(36)}","lrig",0); T.q=[]; await T.en(u); return [T.zone(h), !!C(center(1)).frozen];`, r=>r[0]==="trash"&&r[1]===true);
// シグニ
T('037 大装 タマ//メモリア：覚醒中+2000と【シャドウ(レベル3以上)】', `T.base(); var u=${SG(37,0)}; var a=power(u); C(u).awake=true; var o=T.put(1,"WX24-D1-19","signi",0), o2=T.put(1,T.V2,"signi",1); return [a, power(u), canTarget(o,u), canTarget(o2,u)];`, r=>r[0]===12000&&r[1]===14000&&r[2]===false&&r[3]===true);
T('039 花代//メモリア：エナ0なら基本レベル3・パワー12000', `T.base(); var u=${SG(39,0)}; S.P[0].ener.length=0; var ok=await T.auc(u,0,{p:0}); return [ok, curLv(u), power(u)];`, r=>r[0]===true&&r[1]===3&&r[2]===12000);
T('042 タマゴ//メモリア：自ターン終了時1枚引く', `T.base(); var u=${SG(42,0)}; await T.au(u,0,{p:0}); return S.P[0].hand.length;`, r=>r===1);
T('045 アインシュタイン：レベル合計偶数で【エナチャージ1】', `T.base(); var u=${SG(45,0)}; T.put(0,T.V1,"signi",1); var ok=await T.auc(u,0,{p:0}); return [ok, S.P[0].ener.length];`, r=>r[0]===true&&r[1]===1);
T('045 アインシュタイン：奇数なら発動しない', `T.base(); var u=${SG(45,0)}; return await T.auc(u,0,{p:0});`, r=>r===false);
T('049 チョウコクトー：相手ターン【シャドウ】', `T.base(); var u=${SG(49,0)}; S.tp=1; return kwsOf(u).some(k=>k.kw==="シャドウ");`, r=>r===true);
T('055 オーバー・パシュート：レベル1を手札', `T.base(); var o=T.put(1,T.V1,"signi",0); var u=T.put(0,"${D(55)}","hand"); T.q=[]; await T.us(u); return T.zone(o);`, r=>r==="hand");
T('056 Pテトフライヤー：トラッシュにスペルで+4000', `T.base(); var u=${SG(56,0)}; var a=power(u); T.put(0,"${D(55)}","trash"); return [a, power(u)];`, r=>r[0]===3000&&r[1]===7000);
T('059 ガーネット：ダウン中+4000', `T.base(); var u=${SG(59,0)}; var a=power(u); C(u).down=true; return [a, power(u)];`, r=>r[0]===8000&&r[1]===12000);
T('064 カナロア：青のルリグ1体につき凍結', `T.base("BLUE ALT APPLI","WHITE ALT HOPE","WX24-D3-04"); var o=T.put(1,T.V2,"signi",0); var u=${SG(64,0)}; T.q=[]; await T.en(u); return !!C(o).frozen;`, r=>r===true);
T('065 レイ//メモリア：他の赤と＜宝石＞+2000', `T.base(); ${SG(65,0)}; var r=T.put(0,"WX24-D2-11","signi",1); return power(r)-parseInt(R("WX24-D2-11")[10]);`, r=>r===2000);
T('066 VO：ターン終了時バニッシュ', `T.base(); var u=${SG(66,0)}; var o=T.put(1,T.V2,"signi",0); T.setPow(o,30000); T.q=[]; await T.au(u,0,{p:0}); return T.zone(o);`, r=>r==="ener");
T('069 バン//メモリア：2枚捨てて【エナチャージ2】', `T.base(); T.hand(0,T.V1,2); var u=${SG(69,0)}; T.q=[(p,sp)=>sp.uids?sp.uids.slice(0,2):window.__defAsk(p,sp)]; await T.en(u); return S.P[0].ener.length;`, r=>r===2);
T('071 ハイビス：エナの色1種につき+1000', `T.base(); var u=${SG(71,0)}; T.put(0,"WX24-D1-11","ener"); T.put(0,"WX24-D5-11","ener"); return power(u);`, r=>r===10000);
T('073 マンモ：すべて+3000', `T.base(); var u=${SG(73,0)}; await T.au(u,0,{p:0}); return power(u);`, r=>r===13000);
T('074 量産①：エナの緑シグニを場に', `T.base(); var e=T.put(0,"WX24-D4-11","ener"); var u=T.put(0,"${D(74)}","hand"); T.q=[0]; await T.us(u); return T.zone(e);`, r=>r==="signi");
T('076 テツアレイ：覚醒シグニ+3000、ターン終了時覚醒', `T.base(); var u=${SG(76,0)}; await T.au(u,0,{p:0}); return [!!C(u).awake, power(u)];`, r=>r[0]===true&&r[1]===5000);
T('078 センベロ：場からトラッシュで【エナチャージ1】', `T.base(); var u=${SG(78,0)}; await T.au(u,0,{u:u,p:0}); return S.P[0].ener.length;`, r=>r===1);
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
