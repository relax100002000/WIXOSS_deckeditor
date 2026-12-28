const { chromium } = require('playwright');
const fs = require('fs');
const HARN = fs.readFileSync(__dirname + '/harness.js', 'utf8') + '\n' + fs.readFileSync(__dirname + '/verify/hx.js', 'utf8');
const tests = [];
const T = (name, fn, chk) => tests.push({ name, fn, chk });
const B = 'BLUE ALT APPLI', G = 'GREEN ALT WANNA', K = 'BLACK ALT DESIRE', W = 'WHITE ALT HOPE', R = 'RED ALT AMBITION';
const D3 = n => 'WX24-D3-' + String(n).padStart(2, '0'), D4 = n => 'WX24-D4-' + String(n).padStart(2, '0'), D5 = n => 'WX24-D5-' + String(n).padStart(2, '0');







const D=n=>'WXDi-P10-'+String(n).padStart(3,'0');
const SG=(n,z)=>`T.put(0,"${D(n)}","signi",${z})`;
// ピース
T('003 ライク・ア・フレンズ：対戦相手が手札・シグニ・エナを1枚ずつ失う', `T.base(); T.hand(1,T.V2,2); var o=T.put(1,T.V2,"signi",0); T.ener(1,T.V1,2); var u=T.put(0,"${D(3)}","hand"); T.q=[]; await T.us(u); return [S.P[1].hand.length, T.zone(o), S.P[1].ener.length];`, r=>r[0]===1&&r[1]==="trash"&&r[2]===1);
// ルリグ
T('005 リメンバ・ディナー：アタック時ダウンし凍結', `T.base("WHITE ALT HOPE","BLACK ALT DESIRE","${D(5)}"); var o=T.put(1,T.V2,"signi",0); T.q=[]; await T.au(center(0),0,{u:center(0),p:0}); return [C(o).down, !!C(o).frozen];`, r=>r[0]&&r[1]);
T('006 花代・参：【出】バニッシュ、ライフをクラッシュして2枚引く', `T.base("RED ALT AMBITION","WHITE ALT HOPE","${D(6)}"); var o=T.put(1,T.V2,"signi",0); T.setPow(o,30000); T.q=[]; await T.en(center(0)); var l=S.P[0].life.length; T.q=[]; await T.ac(center(0),0); return [T.zone(o), l-S.P[0].life.length, S.P[0].hand.length];`, r=>r[0]==="ener"&&r[1]===1&&r[2]===2);
T('007 ミルルン・セツナ：対戦相手のスペルコスト+《無》', `T.base("BLUE ALT APPLI","WHITE ALT HOPE","${D(7)}"); return !!fxDef(center(0)).cont || !!fxDef(center(0)).spellTax;`, r=>r===true);
T('008 参上 緑姫：【出】手札3枚までエナ、《緑》で+5000', `T.base("GREEN ALT WANNA","WHITE ALT HOPE","${D(8)}"); T.hand(0,T.V1,3); T.q=[(p,sp)=>sp.uids?sp.uids.slice(0,3):window.__defAsk(p,sp)]; await T.en(center(0)); var s=T.put(0,T.V2,"signi",0); T.q=[[s]]; await T.ac(center(0),0); return [S.P[0].hand.length, power(s)];`, r=>r[0]===0&&r[1]===15000);
T('009 掌握の冥者 ハナレ：【出】このターン自分の効果の－が2倍', `T.base("BLACK ALT DESIRE","WHITE ALT HOPE","${D(9)}"); var o=T.put(1,T.V2,"signi",0); T.setPow(o,20000); T.q=[]; await T.en(center(0)); FXL.pow(o,-3000,0); return power(o);`, r=>r===14000);
// アシスト
T('023 遊月・ガーネット：5000以下バニッシュ＋共通しない色のエナトラッシュ', `T.base(); var o=T.put(1,T.V1,"signi",0); var e=T.put(1,"WX24-D2-11","ener"); var u=T.put(0,"${D(23)}","lrig",0); T.q=[]; await T.en(u); return [T.zone(o), T.zone(e)];`, r=>r[0]==="ener"&&r[1]==="trash");
T('024 遊月・ルビー：10000以下をバニッシュ', `T.base(); var o=T.put(1,T.V2,"signi",0); var u=T.put(0,"${D(24)}","lrig",0); T.q=[]; await T.en(u); return T.zone(o);`, r=>r==="ener");
T('027 遊月・ルベライト：バニッシュ', `T.base(); var o=T.put(1,T.V2,"signi",0); T.setPow(o,30000); var u=T.put(0,"${D(27)}","lrig",0); T.q=[(p,sp)=>sp.k==="yn"?false:window.__defAsk(p,sp)]; await T.en(u); return T.zone(o);`, r=>r==="ener");
T('028 ウリス・スケアー：レベル1バニッシュ＋デッキ4枚', `T.base(); var o=T.put(1,T.V1,"signi",0); var u=T.put(0,"${D(28)}","lrig",0); T.q=[]; await T.en(u); return [T.zone(o), S.P[1].trash.length];`, r=>r[0]==="ener"&&r[1]===4);
T('031 ウリス・ブラッディ：トラッシュから場に', `T.base(); var t=T.put(0,T.V2,"trash"); var u=T.put(0,"${D(31)}","lrig",0); T.q=[]; await T.en(u); return T.zone(t);`, r=>r==="signi");
T('032 ウリス・アフリクト：トラッシュ1枚につき－1000', `T.base(); for (var i=0;i<6;i++) T.put(0,T.V1,"trash"); var o=T.put(1,T.V2,"signi",0); var u=T.put(0,"${D(32)}","lrig",0); T.q=[(p,sp)=>sp.k==="yn"?false:window.__defAsk(p,sp)]; await T.en(u); return power(o);`, r=>r===4000);
// シグニ
T('033 真中らぁら：相手ターン他の＜プリパラ＞+2000', `T.base(); ${SG(33,0)}; var v=${SG(45,1)}; S.tp=1; return power(v);`, r=>r===5000);
T('038 紫京院ひびき：2枚引き、＜プリパラ＞1枚か手札2枚捨て', `T.base(); var u=${SG(38,0)}; T.q=[]; await T.au(u,0,{p:0}); return S.P[0].hand.length<=1;`, r=>r===true);
T('039 リッチレーサー：対戦相手のアタックフェイズ開始時1枚引く', `T.base(); var u=${SG(39,0)}; await T.au(u,0,{p:1}); return S.P[0].hand.length;`, r=>r===1);
T('040 エルドラ//メモリア：【シャドウ(下のシグニと同じレベル)】', `T.base(); var u=${SG(40,0)}; T.under(u,T.V2); var o=T.put(1,T.V2,"signi",0), o2=T.put(1,"WX24-D1-19","signi",1); return [canTarget(o,u), canTarget(o2,u)];`, r=>r[0]===false&&r[1]===true);
T('044 ムジカ//メモリア：アタックフェイズ中正面－2000', `T.base(); ${SG(44,0)}; var o=T.put(1,T.V2,"signi",2); S.phase="SIGNI"; return power(o);`, r=>r===8000);
T('046 アルテミス：相手ターンLv2以下の効果でバニッシュされない', `T.base(); var u=${SG(46,0)}; return !!fxDef(u);`, r=>r===true);
T('048 南みれぃ：《無》で＜プリパラ＞1枚手札', `T.base(); T.ener(0,T.V1,1); S.P[0].deck.push(mk("${D(45)}",0)); var u=${SG(48,0)}; T.q=[]; await T.en(u); return S.P[0].hand.length;`, r=>r===1);
T('051 ガァルル：《ダウン》で2000以下をバニッシュ', `T.base(); var u=${SG(51,0)}; var o=T.put(1,T.V1,"signi",0); T.setPow(o,2000); T.q=[]; await T.ac(u,0); return [T.zone(o), C(u).down];`, r=>r[0]==="ener"&&r[1]===true);
T('053 Hットカーペット：スペルを捨てて+10000', `T.base(); T.hand(0,"${D(50)}",1); var u=${SG(53,0)}; T.q=[]; await T.en(u); return power(u);`, r=>r===13000);
T('054 白玉みかん：シグニがアタックしたら+2000（＜プリパラ＞は増加）', `T.base(); var u=${SG(54,0)}; var v=T.put(0,T.V2,"signi",1); await T.au(u,0,{u:v,p:0}); return power(v);`, r=>r===12000);
T('058 緑風ふわり：【出】1枚引き1枚捨て', `T.base(); var u=${SG(58,0)}; T.q=[]; await T.en(u); return [S.P[0].hand.length, S.P[0].trash.length];`, r=>r[0]===0&&r[1]===1);
T('059 サイトウ：対戦相手に凍結シグニがあれば+4000', `T.base(); var u=${SG(59,0)}; var a=power(u); var o=T.put(1,T.V2,"signi",0); C(o).frozen=true; return [a, power(u)];`, r=>r[0]===3000&&r[1]===7000);
T('062 アロス・ピルルク//メモリア：手札3枚捨ててレベル2以下をバニッシュ', `T.base(); T.hand(0,T.V1,3); var o=T.put(1,T.V2,"signi",0); var u=${SG(62,0)}; T.q=[]; await T.en(u); return T.zone(o);`, r=>r==="ener");
T('063 INVESTIGATE：3枚から1枚手札', `T.base(); var u=T.put(0,"${D(63)}","hand"); var h=S.P[0].hand.length; T.q=[]; await T.us(u); return S.P[0].hand.length-h;`, r=>r===1);
T('064 太陽ペッパー：エナに＜プリパラ＞で+5000', `T.base(); var u=${SG(64,0)}; var a=power(u); T.put(0,"${D(45)}","ener"); return [a, power(u)];`, r=>r[0]===3000&&r[1]===8000);
T('065 マンドラゴラ：＜悪魔＞をトラッシュして1枚引く', `T.base(); var u=${SG(65,0)}; T.ener(0,T.V1,1); T.put(0,"WX24-P1-079","signi",1); T.q=[]; await T.ac(u,0); return S.P[0].hand.length;`, r=>r===1);
T('066 メル//メモリア：【出】+3000', `T.base(); var u=${SG(66,0)}; T.q=[]; await T.en(u); return power(u);`, r=>r===6000);
T('067 月川ちり：他の＜プリパラ＞がいれば+2000', `T.base(); var u=${SG(67,0)}; var a=power(u); ${SG(45,1)}; return [a, power(u)];`, r=>r[0]===8000&&r[1]===10000);
T('069 真中のん：ターン終了時【エナチャージ1】', `T.base(); var u=${SG(69,0)}; await T.au(u,0,{p:0}); return S.P[0].ener.length;`, r=>r===1);
T('070 枝折：共通しない色のシグニ2枚をエナ', `T.base(); var a=T.put(0,"WX24-D1-11","trash"), b=T.put(0,"WX24-D5-11","trash"); var u=T.put(0,"${D(70)}","hand"); T.q=[[a,b]]; await T.us(u); return [T.zone(a),T.zone(b)];`, r=>r[0]==="ener"&&r[1]==="ener");
T('074 ドロシー：トラッシュ＜プリパラ＞5枚で+4000', `T.base(); var u=${SG(74,0)}; var a=power(u); for (var i=0;i<5;i++) T.put(0,"${D(45)}","trash"); return [a, power(u)];`, r=>r[0]===8000&&r[1]===12000);
T('076 東堂シオン：トラッシュ＜プリパラ＞1枚につき－1000', `T.base(); var u=${SG(76,0)}; T.ener(0,T.V1,1); for (var i=0;i<4;i++) T.put(0,"${D(45)}","trash"); var o=T.put(1,T.V2,"signi",0); T.q=[]; await T.ac(u,0); return power(o);`, r=>r===6000);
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
