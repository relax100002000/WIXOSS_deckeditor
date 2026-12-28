const { chromium } = require('playwright');
const fs = require('fs');
const HARN = fs.readFileSync(__dirname + '/harness.js', 'utf8') + '\n' + fs.readFileSync(__dirname + '/verify/hx.js', 'utf8');
const tests = [];
const T = (name, fn, chk) => tests.push({ name, fn, chk });
const B = 'BLUE ALT APPLI', G = 'GREEN ALT WANNA', K = 'BLACK ALT DESIRE', W = 'WHITE ALT HOPE', R = 'RED ALT AMBITION';
const D3 = n => 'WX24-D3-' + String(n).padStart(2, '0'), D4 = n => 'WX24-D4-' + String(n).padStart(2, '0'), D5 = n => 'WX24-D5-' + String(n).padStart(2, '0');







const D=n=>'WXDi-P09-'+String(n).padStart(3,'0');
const SG=(n,z)=>`T.put(0,"${D(n)}","signi",${z})`;
const BET=(n)=>`var c=ctxFor(u); c.extra=true; T.q=T.q||[]; await T.run(0, async()=>{ await fxDef(u).use(c); }); await new Promise(r=>setTimeout(r,30)); await T.wait();`;
// ピース
T('002 宇宙級母性：対戦相手のすべてのシグニをデッキ上', `T.base(); var a=T.put(1,T.V2,"signi",0), b=T.put(1,T.V2,"signi",1); var u=T.put(0,"${D(2)}","hand"); T.q=[]; await T.us(u); return [T.zone(a),T.zone(b)];`, r=>r[0]==="deck"&&r[1]==="deck");
T('004 カウントダウン・ヒールズ：宣言クラスのLv1・2・3を回収', `T.base(); var a=T.put(0,"WX24-P1-051","trash"), b=T.put(0,"WX24-P1-054","trash"), c=T.put(0,"WX24-P1-039","trash"); var u=T.put(0,"${D(4)}","hand"); T.q=[(p,sp)=>sp.k==="opt"?Math.max(0,sp.opts.indexOf("アーム")):window.__defAsk(p,sp)]; await T.us(u); return [a,b,c].filter(x=>T.zone(x)==="hand").length;`, r=>r===3);
// ルリグ
T('007 メル=チアーズ：【出】クラフト3枚をルリグデッキに', `T.base("GREEN ALT WANNA","WHITE ALT HOPE","${D(7)}"); var n=S.P[0].ldeck.length; await T.en(center(0)); return S.P[0].ldeck.length-n;`, r=>r===3);
T('009 ナナシ 其ノ参ノ踊LR：【出】ウィルス、アタックフェイズ中感染シグニ－3000', `T.base("BLACK ALT DESIRE","WHITE ALT HOPE","${D(9)}"); var o=T.put(1,T.V2,"signi",0); var o2=T.put(1,T.V2,"signi",1), o3=T.put(1,T.V2,"signi",2); T.q=[]; await T.en(center(0)); S.phase="SIGNI"; var inf=[o,o2,o3].filter(x=>infected(x)); var non=[o,o2,o3].filter(x=>!infected(x)); return [inf.length, inf.map(power), non.map(power)];`, r=>r[0]===1&&r[1][0]===7000&&r[2].every(x=>x===10000));
T('010 絶歌の駄姫 グズ子：【出】5枚から1枚トラッシュ', `T.base("BLACK ALT DESIRE","WHITE ALT HOPE","${D(10)}"); T.q=[]; await T.en(center(0)); return S.P[0].trash.length;`, r=>r===1);
// アシスト
T('028 ドーナ『応援してね!』：レベル1を手札＋コイン2', `T.base(); var o=T.put(1,T.V1,"signi",0); var c0=S.P[0].coins||0; var u=T.put(0,"${D(28)}","lrig",0); T.q=[]; await T.en(u); return [T.zone(o), (S.P[0].coins||0)-c0];`, r=>r[0]==="hand"&&r[1]===2);
T('029 ドーナ『いけいけ!』：8000以下を手札＋ガード回収', `T.base(); var o=T.put(1,T.V1,"signi",0); var g=T.put(0,"WXDi-P09-084","trash"); var u=T.put(0,"${D(29)}","lrig",0); T.q=[]; await T.en(u); return [T.zone(o), T.zone(g)];`, r=>r[0]==="hand"&&r[1]==="hand");
T('030 ドーナ『輝いてる!』：手札からシグニを場に', `T.base(); var h=T.put(0,T.V2,"hand"); var u=T.put(0,"${D(30)}","lrig",0); T.q=[[h]]; await T.en(u); return T.zone(h);`, r=>r==="signi");
T('032 あーやの出番!：5000以下をデッキ下', `T.base(); var o=T.put(1,T.V1,"signi",0); var u=T.put(0,"${D(32)}","lrig",0); T.q=[]; await T.en(u); return T.zone(o);`, r=>r==="deck");
T('033 あーやの踊りについてきてね!：1枚引く＋コイン2', `T.base(); var c0=S.P[0].coins||0; var u=T.put(0,"${D(33)}","lrig",0); await T.en(u); return [S.P[0].hand.length, (S.P[0].coins||0)-c0];`, r=>r[0]===1&&r[1]===2);
T('035 あーやの魅力にメロメロ!：2体ダウン', `T.base(); var a=T.put(1,T.V2,"signi",0), b=T.put(1,T.V2,"signi",1); var u=T.put(0,"${D(35)}","lrig",0); T.q=[[a,b]]; await T.en(u); return [C(a).down, C(b).down];`, r=>r[0]&&r[1]);
// シグニ
T('041 インディゴライト：トラッシュ＜宝石＞5枚で+3000', `T.base(); var u=${SG(41,0)}; var a=power(u); for (var i=0;i<5;i++) T.put(0,"WX24-P1-059","trash"); return [a, power(u)];`, r=>r[0]===12000&&r[1]===15000);
T('043 コンテンポラ：相手ターン【シャドウ】×2', `T.base(); var u=${SG(43,0)}; S.tp=1; return kwsOf(u).filter(k=>k.kw==="シャドウ").length;`, r=>r===2);
T('044 メル//メモリア：【出】デッキ2枚を下に', `T.base(); var u=${SG(44,0)}; await T.en(u); return underCards(u).length;`, r=>r===2);
T('046 ナナシ//メモリア：アタックフェイズ開始時デッキ一番上を下に', `T.base(); var u=${SG(46,0)}; await T.au(u,0,{p:0}); return underCards(u).length;`, r=>r===1);
T('048 ピルルクAPEX//メモリア：【シャドウ(スペル)】', `T.base(); var u=${SG(48,0)}; var sp=T.put(1,"${D(55)}","hand"); var o=T.put(1,T.V2,"signi",0); return [canTarget(sp,u), canTarget(o,u)];`, r=>r[0]===false);
T('049 キョウシュウ：相手ターン【シャドウ】', `T.base(); var u=${SG(49,0)}; S.tp=1; return kwsOf(u).some(k=>k.kw==="シャドウ");`, r=>r===true);
T('052 ゆかゆか//メモリア：《無》を払わないと対戦相手すべて能力を失う', `T.base(); var u=${SG(52,0)}; S.P[1].ener.length=0; var o=T.put(1,T.V2,"signi",0); await T.au(u,0,{p:0}); return fxLost(o);`, r=>r===true);
T('056 マタ・ハリ：コイン2で3000以下をバニッシュ', `T.base(); S.P[0].coins=2; var o=T.put(1,T.V1,"signi",0); T.setPow(o,3000); var u=${SG(56,0)}; T.q=[]; await T.en(u); return [T.zone(o), S.P[0].coins];`, r=>r[0]==="ener"&&r[1]===0);
T('059 キクノジョー：レベル1を捨てて5000以下をバニッシュ', `T.base(); var u=${SG(59,0)}; T.hand(0,T.V1,1); var o=T.put(1,T.V1,"signi",0); T.q=[]; await T.ac(u,0); return T.zone(o);`, r=>r==="ener");
T('061 ディアボロス：《赤》で10000以下をバニッシュ', `T.base(); var u=${SG(61,0)}; T.ener(0,"WX24-D2-11",1); var o=T.put(1,T.V2,"signi",0); T.q=[]; await T.au(u,0,{u:u,p:0}); return T.zone(o);`, r=>r==="ener");
T('064 ヴォランス：【出】対戦相手は2枚まで捨てて引き直せる', `T.base(); T.hand(1,T.V2,3); var u=${SG(64,0)}; T.q=[]; await T.en(u); return S.P[1].hand.length;`, r=>r===3);
T('068 富士葵：一番上がレベル1なら1枚引く', `T.base(); S.P[0].deck.push(mk("WX24-P1-051",0)); var u=${SG(68,0)}; await T.en(u); return S.P[0].hand.length;`, r=>r===1);
T('070 カスガノカミ：エナが2色以上で+4000', `T.base(); var u=${SG(70,0)}; var a=power(u); T.put(0,"WX24-D1-11","ener"); T.put(0,"WX24-D5-11","ener"); return [a, power(u)];`, r=>r[0]===3000&&r[1]===7000);
T('072 フレミング：ライフ5枚なら【エナチャージ1】', `T.base(); var u=${SG(72,0)}; S.P[0].life.length=5; await T.au(u,0,{p:0}); return [S.P[0].ener.length, S.P[0].hand.length];`, r=>r[0]===1&&r[1]===0);
T('072 フレミング：ライフ4枚なら1枚引く', `T.base(); var u=${SG(72,0)}; S.P[0].life.length=4; await T.au(u,0,{p:0}); return [S.P[0].ener.length, S.P[0].hand.length];`, r=>r[0]===0&&r[1]===1);
T('074 ウツボ：【出】+3000（手札5枚以上で+5000）', `T.base(); var s=T.put(0,T.V2,"signi",1); var u=${SG(74,0)}; T.q=[0,[s]]; await T.en(u); return power(s);`, r=>r===13000);
T('076 激食：ベットで【エナチャージ3】', `T.base(); var u=T.put(0,"${D(76)}","hand"); ${BET()} return S.P[0].ener.length;`, r=>r===3);
T('076 激食：ベットなしは【エナチャージ2】', `T.base(); var u=T.put(0,"${D(76)}","hand"); await T.us(u); return S.P[0].ener.length;`, r=>r===2);
T('077 ゲフィオン：《ダウン》でデッキ3枚', `T.base(); var u=${SG(77,0)}; T.q=[]; await T.ac(u,0); return S.P[0].trash.length;`, r=>r===3);
T('081 まほまほ//メモリア：捨てなければデッキ4枚', `T.base(); var u=${SG(81,0)}; await T.au(u,0,{u:u,p:0}); return S.P[1].trash.length;`, r=>r===4);
T('083 プリズン・プリーズ：ベットで－12000', `T.base(); var o=T.put(1,T.V2,"signi",0); T.setPow(o,20000); var u=T.put(0,"${D(83)}","hand"); ${BET()} return power(o);`, r=>r===8000);
T('TK01A ケチャチャ：アクセされているシグニ+10000', `T.base(); var s=T.put(0,T.V2,"signi",0); var a=mk("WXDi-P09-TK01A",0); attachAcce(a,s); return power(s);`, r=>r===20000);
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
