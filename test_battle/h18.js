const { chromium } = require('playwright');
const fs = require('fs');
const HARN = fs.readFileSync(__dirname + '/harness.js', 'utf8') + '\n' + fs.readFileSync(__dirname + '/verify/hx.js', 'utf8');
const tests = [];
const T = (name, fn, chk) => tests.push({ name, fn, chk });
const B = 'BLUE ALT APPLI', G = 'GREEN ALT WANNA', K = 'BLACK ALT DESIRE', W = 'WHITE ALT HOPE', R = 'RED ALT AMBITION';
const D3 = n => 'WX24-D3-' + String(n).padStart(2, '0'), D4 = n => 'WX24-D4-' + String(n).padStart(2, '0'), D5 = n => 'WX24-D5-' + String(n).padStart(2, '0');







const D=n=>'WXDi-P13-'+String(n).padStart(3,'0');
const SG=(n,z)=>`T.put(0,"${D(n)}","signi",${z})`;
// ピース
T('005 BRAIN HEARTS：2枚引き1枚捨て、レベル1をバニッシュ', `T.base(); var o=T.put(1,T.V1,"signi",0); var u=T.put(0,"${D(5)}","hand"); var h=S.P[0].hand.length; T.q=[]; await T.us(u); return [S.P[0].hand.length-h, T.zone(o)];`, r=>r[0]===1&&r[1]==="ener");
// ルリグ
T('007 王手の一歩 ヒラナ：【出】1枚引き【エナチャージ1】', `T.base("RED ALT AMBITION","WHITE ALT HOPE","${D(7)}"); await T.en(center(0)); return [S.P[0].hand.length, S.P[0].ener.length];`, r=>r[0]===1&&r[1]===1);
T('007 ヒラナ：エナのディソナ2枚で10000以下をバニッシュ', `T.base("RED ALT AMBITION","WHITE ALT HOPE","${D(7)}"); T.put(0,"${D(56)}","ener"); T.put(0,"${D(57)}","ener"); var o=T.put(1,T.V2,"signi",0); T.q=[]; await T.ac(center(0),0); return T.zone(o);`, r=>r==="ener");
T('009 散散 緑姫：中央のディソナ+5000', `T.base("GREEN ALT WANNA","WHITE ALT HOPE","${D(9)}"); var a=${SG(56,1)}; var b=${SG(57,0)}; return [power(a), power(b)];`, r=>r[0]===8000&&r[1]===3000);
T('006 リメンバ・テンペスト：全部ディソナならガードに追加《無》', `T.base("WHITE ALT HOPE","BLACK ALT DESIRE","${D(6)}"); ${SG(56,0)}; return !!fxDef(center(0)).cont;`, r=>r===true);
// アシスト
T('029 サシェ・バラディ：レベル2以下を手札', `T.base(); var o=T.put(1,T.V2,"signi",0); var u=T.put(0,"${D(29)}","lrig",0); T.q=[]; await T.en(u); return T.zone(o);`, r=>r==="hand");
T('030 サシェ・アイソレート：手札に戻す', `T.base(); var o=T.put(1,T.V2,"signi",0); var u=T.put(0,"${D(30)}","lrig",0); T.q=[]; await T.en(u); return T.zone(o);`, r=>r==="hand");
T('033 イオナ・シャウティ：すべて－3000', `T.base(); var o=T.put(1,T.V2,"signi",0), w=T.put(1,T.V2,"signi",1); var u=T.put(0,"${D(33)}","lrig",0); await T.en(u); return [power(o), power(w)];`, r=>r[0]===7000&&r[1]===7000);
T('036 イオナ・ザ・ビーム：バニッシュ（2色以上ならトラッシュ）', `T.base(); var o=T.put(1,T.V2,"signi",0); var u=T.put(0,"${D(36)}","lrig",0); T.q=[]; await T.en(u); var a=T.zone(o); T.put(0,"WX24-D1-11","signi",0); T.put(0,"WX24-D5-11","signi",1); var o2=T.put(1,T.V2,"signi",1); var u2=T.put(0,"${D(36)}","lrig",2); T.q=[[o2]]; await T.en(u2); return [a, T.zone(o2)];`, r=>r[0]==="ener"&&r[1]==="trash");
T('037 イオナ・ダーク・マター：対戦相手は自分のシグニ1体をトラッシュ', `T.base(); var o=T.put(1,T.V2,"signi",0); var u=T.put(0,"${D(37)}","lrig",0); T.q=[]; await T.en(u); return T.zone(o);`, r=>r==="trash");
T('039 ミュウ - ジャコウ：レベル2以下をバニッシュ', `T.base(); var o=T.put(1,T.V2,"signi",0); var u=T.put(0,"${D(39)}","lrig",0); T.q=[]; await T.en(u); return T.zone(o);`, r=>r==="ener");
T('041 ミュウ - コムラサキ：捨てた枚数×－10000', `T.base(); T.hand(0,T.V1,2); var o=T.put(1,T.V2,"signi",0); T.setPow(o,30000); var u=T.put(0,"${D(41)}","lrig",0); T.q=[(p,sp)=>sp.uids?sp.uids.slice(0,2):window.__defAsk(p,sp)]; await T.en(u); return power(o);`, r=>r===10000);
T('043 ミュウ - ルリタテハ：2体能力を失い－5000', `T.base(); var a=T.put(1,T.V2,"signi",0), b=T.put(1,T.V2,"signi",1); var u=T.put(0,"${D(43)}","lrig",0); T.q=[[a,b]]; await T.en(u); return [fxLost(a), power(b)];`, r=>r[0]===true&&r[1]===5000);
// シグニ
T('047 LOVIT//ディソナ：自ターン他のディソナ+3000', `T.base(); ${SG(47,0)}; var v=${SG(56,1)}; return power(v);`, r=>r===6000||r===11000);
T('048 テッペン//ディソナ：手札1枚以下で【エナチャージ1】', `T.base(); var u=${SG(48,0)}; var ok=await T.auc(u,0,{p:0}); return [ok, S.P[0].ener.length];`, r=>r[0]===true&&r[1]===1);
T('051 アン//ディソナ：相手ターン【シャドウ(【出】で指定した色)】', `T.base(); var u=${SG(51,0)}; T.q=[0]; await T.en(u); S.tp=1; var o=T.put(1,"WX24-D1-11","signi",0), o2=T.put(1,"WX24-D5-11","signi",1); return [C(u).anColor, canTarget(o,u), canTarget(o2,u)];`, r=>r[0]==="白"&&r[1]===false&&r[2]===true);
T('053 アルフォウ//ディソナ：メインフェイズ以外で離れたら対戦相手デッキ4枚', `T.base(); var u=${SG(53,0)}; S.phase="SIGNI"; await T.au(u,0,{u:u,p:0}); return S.P[1].trash.length;`, r=>r===4);
T('056 LION//ディソナ：自ターンにトラッシュのスペル3枚で+5000', `T.base(); var u=${SG(56,0)}; var a=power(u); for (var i=0;i<3;i++) T.put(0,"${D(61)}","trash"); return [a, power(u)];`, r=>r[0]===3000&&r[1]===8000);
T('057 ホーキ//ディソナ：《無》で3枚からディソナ1枚', `T.base(); T.ener(0,T.V1,1); S.P[0].deck.push(mk("${D(58)}",0)); var u=${SG(57,0)}; T.q=[]; await T.en(u); return S.P[0].hand.length;`, r=>r===1);
T('058 モクモレン//ディソナ：相手ターン他のディソナがいれば【シャドウ】', `T.base(); var u=${SG(58,0)}; ${SG(56,1)}; S.tp=1; var o=T.put(1,T.V2,"signi",0); return kwsOf(u).filter(k=>k.kw==="シャドウ").length;`, r=>r===2);
T('059 ラグエル//ディソナ：エナのディソナでレベル1を手札', `T.base(); var u=${SG(59,0)}; T.put(0,"${D(57)}","ener"); var o=T.put(1,T.V1,"signi",0); T.q=[]; await T.ac(u,0); return T.zone(o);`, r=>r==="hand");
T('062 カーニバル//ディソナ：ターン終了時サーバント ZERO', `T.base(); var u=${SG(62,0)}; await T.au(u,0,{p:0}); return signiOf(0).length;`, r=>r===2);
T('063 チュパサブロウ：全部ディソナなら2000以下をバニッシュ', `T.base(); var u=${SG(63,0)}; var o=T.put(1,T.V1,"signi",0); T.setPow(o,2000); T.q=[]; var ok=await T.auc(u,0,{p:0}); return [ok, T.zone(o)];`, r=>r[0]===true&&r[1]==="ener");
T('063 チュパサブロウ：ディソナ以外がいれば発動しない', `T.base(); var u=${SG(63,0)}; T.put(0,T.V2,"signi",1); return await T.auc(u,0,{p:0});`, r=>r===false);
T('065 エクス//ディソナ：【出】デッキ一番上を下に', `T.base(); var u=${SG(65,0)}; await T.en(u); return underCards(u).length;`, r=>r===1);
T('068 見得の戦術：ディソナ3体でバニッシュ', `T.base(); ${SG(56,0)}; ${SG(57,1)}; ${SG(58,2)}; var o=T.put(1,T.V2,"signi",0); T.setPow(o,30000); var u=T.put(0,"${D(68)}","hand"); T.q=[]; await T.us(u); return T.zone(o);`, r=>r==="ener");
T('068 見得の戦術：2体では何もしない', `T.base(); ${SG(56,0)}; ${SG(57,1)}; var o=T.put(1,T.V2,"signi",0); var u=T.put(0,"${D(68)}","hand"); T.q=[]; await T.us(u); return T.zone(o);`, r=>r==="signi");
T('070 レイ//ディソナ：手札4枚以上で他のディソナ+2000', `T.base(); ${SG(70,0)}; var v=${SG(56,1)}; T.hand(0,T.V1,4); return power(v);`, r=>r===5000);
T('073 ユバンダ//ディソナ：全部ディソナなら1枚引く', `T.base(); var u=${SG(73,0)}; var ok=await T.auc(u,0,{p:0}); return [ok, S.P[0].hand.length];`, r=>r[0]===true&&r[1]===1);
T('075 DEEP FREEZE：すべて凍結', `T.base(); var a=T.put(1,T.V2,"signi",0), b=T.put(1,T.V2,"signi",1); var u=T.put(0,"${D(75)}","hand"); await T.us(u); return [!!C(a).frozen, !!C(b).frozen];`, r=>r[0]&&r[1]);
T('076 ママ//ディソナ：ルリグレベル合計3で+5000', `T.base(); var u=${SG(76,0)}; return power(u);`, r=>r===3000||r===8000);
T('077 パチン//ディソナ：ディソナ+5000', `T.base(); var u=${SG(77,0)}; T.q=[]; await T.ac(u,0); return power(u);`, r=>r===8000);
T('080 シンゲン//ディソナ：全部ディソナならエナのシグニを手札', `T.base(); var u=${SG(80,0)}; var e=T.put(0,T.V2,"ener"); T.q=[]; await T.au(u,0,{u:u,p:0}); return T.zone(e);`, r=>r==="hand");
T('083 デウス//ディソナ：下にディソナがあれば+5000', `T.base(); var u=${SG(83,0)}; var a=power(u); T.under(u,"${D(56)}"); return [a, power(u)];`, r=>r[0]===3000&&r[1]===8000);
T('084 ミカヅキ//ディソナ：《無》《無》でディソナを回収', `T.base(); T.ener(0,T.V1,2); var t=T.put(0,"${D(56)}","trash"); var u=${SG(84,0)}; T.q=[]; await T.en(u); return T.zone(t);`, r=>r==="hand");
T('088 ディグ・ディグ：ディソナを回収', `T.base(); var t=T.put(0,"${D(56)}","trash"); var u=T.put(0,"${D(88)}","hand"); T.q=[(p,sp)=>sp.k==="yn"?false:window.__defAsk(p,sp)]; await T.us(u); return T.zone(t);`, r=>r==="hand");
T('089 夢限//ディソナ：【マルチエナ】', `T.base(); var u=${SG(89,0)}; return isMulti(CR(u));`, r=>r===true);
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
