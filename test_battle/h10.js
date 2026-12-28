const { chromium } = require('playwright');
const fs = require('fs');
const HARN = fs.readFileSync(__dirname + '/harness.js', 'utf8') + '\n' + fs.readFileSync(__dirname + '/verify/hx.js', 'utf8');
const tests = [];
const T = (name, fn, chk) => tests.push({ name, fn, chk });
const B = 'BLUE ALT APPLI', G = 'GREEN ALT WANNA', K = 'BLACK ALT DESIRE', W = 'WHITE ALT HOPE', R = 'RED ALT AMBITION';
const D3 = n => 'WX24-D3-' + String(n).padStart(2, '0'), D4 = n => 'WX24-D4-' + String(n).padStart(2, '0'), D5 = n => 'WX24-D5-' + String(n).padStart(2, '0');







const P3=n=>'WX24-P3-'+String(n).padStart(3,'0'), TKA='WX24-P3-TK1A';
const SG=(n,z)=>`T.put(0,"${P3(n)}","signi",${z})`;
const RC=`for (var i=0;i<4;i++) T.put(0,"WX24-D1-05","ltrash");`;
// アーツ
T('001 クリスタル・エクスプロージョン：Lv2以上のセンタールリグのリミット+1と能力', `T.base("WHITE ALT HOPE","BLACK ALT DESIRE","WX24-D1-04"); var l0=limitOf(0); var u=T.put(0,"${P3(1)}","hand"); T.q=[]; await T.us(u); return [limitOf(0)-l0, modsOf(center(0),"gain").length+modsOf(center(0),"gainAct").length>0];`, r=>r[0]===1&&r[1]===true);
T('003 勇気爆熱：リミット+1', `T.base("RED ALT AMBITION","WHITE ALT HOPE","WX24-D2-04"); var l0=limitOf(0); var u=T.put(0,"${P3(3)}","hand"); T.q=[]; await T.us(u); return limitOf(0)-l0;`, r=>r===1);
T('004 不敗炎話：リコレクトでこのターン敗北しない', `T.base(); ${RC} var u=T.put(0,"${P3(4)}","hand"); await T.us(u); return S.P[0].noLose===S.turn || !!S.P[0].noLose;`, r=>r===true);
T('006 タイム・ダイバー・ダウン：リコレクトですべてダウン', `T.base(); ${RC} var a=T.put(1,T.V2,"signi",0), b=T.put(1,T.V2,"signi",1); var u=T.put(0,"${P3(6)}","hand"); await T.us(u); return [C(a).down, C(b).down];`, r=>r[0]&&r[1]);
T('009 ダーク・ブルーム：リミット+1', `T.base("BLACK ALT DESIRE","WHITE ALT HOPE","WX24-D5-04"); var l0=limitOf(0); var u=T.put(0,"${P3(9)}","hand"); T.q=[]; await T.us(u); return limitOf(0)-l0;`, r=>r===1);
T('031 フォーチュン・エンヴィジョン：8000以下を手札に', `T.base(); var o=T.put(1,T.V1,"signi",0); var u=T.put(0,"${P3(31)}","hand"); T.q=[]; await T.us(u); return T.zone(o);`, r=>r==="hand");
T('032 フォルトナ・ディフェンス②：【ランサー】持ちを手札に', `T.base(); var o=T.put(1,T.V2,"signi",0); FXL.giveKw(o,"ランサー",null,1); var o2=T.put(1,T.V2,"signi",1); var u=T.put(0,"${P3(32)}","hand"); var got=[]; T.q=[1,(p,sp)=>{ got=(sp.uids||[]).slice(); return window.__defAsk(p,sp); }]; await T.us(u); return [T.zone(o), got.indexOf(o2)<0];`, r=>r[0]==="hand"&&r[1]===true);
T('034 炎官鳥②：手札0なら任意のシグニをバニッシュ', `T.base(); var o=T.put(1,T.V2,"signi",0); T.setPow(o,20000); var u=T.put(0,"${P3(34)}","hand"); S.P[0].hand=[]; T.q=[1]; await T.us(u); return T.zone(o);`, r=>r==="ener");
T('035 トレジャー・フィッシュ：－10000', `T.base(); var o=T.put(1,T.V2,"signi",0); T.setPow(o,20000); var u=T.put(0,"${P3(35)}","hand"); T.q=[]; await T.us(u); return power(o);`, r=>r===10000);
T('037 一筆啓上：8000以下をエナ', `T.base(); var o=T.put(1,T.V1,"signi",0); var u=T.put(0,"${P3(37)}","hand"); T.q=[]; await T.us(u); return T.zone(o);`, r=>r==="ener");
T('038 日常茶飯②：ライフ0ならライフクロスに加える', `T.base(); S.P[0].life.length=0; var u=T.put(0,"${P3(38)}","hand"); T.q=[1]; await T.us(u); return S.P[0].life.length;`, r=>r===1);
T('038 日常茶飯①：次のダメージを受けない', `T.base(); var u=T.put(0,"${P3(38)}","hand"); T.q=[0]; await T.us(u); return (S.P[0].shields||[]).length;`, r=>r===1);
T('040 パープル・ストーム②：パワーが表記と異なるシグニをバニッシュ', `T.base(); var o=T.put(1,T.V2,"signi",0); T.setPow(o,12000); var o2=T.put(1,T.V2,"signi",1); var u=T.put(0,"${P3(40)}","hand"); var got=[]; T.q=[1,(p,sp)=>{ got=(sp.uids||[]).slice(); return window.__defAsk(p,sp); }]; await T.us(u); return [T.zone(o), got.indexOf(o2)<0];`, r=>r[0]!=="signi"&&r[1]===true);
T('041 リステージ・エンハンス：トラッシュから場に+3000＋リミットアッパー', `T.base(); var t=T.put(0,T.V2,"trash"); var u=T.put(0,"${P3(41)}","hand"); T.q=[]; await T.us(u); return [T.zone(t), power(t), !!S.P[0].limitUpper];`, r=>r[0]==="signi"&&r[1]===13000&&r[2]===true);
T('042 マルチ・チャージング：【エナチャージ3】', `T.base(); var u=T.put(0,"${P3(42)}","hand"); await T.us(u); return S.P[0].ener.length;`, r=>r===3);
T('045 アン - 扇ギ：2体の次のアタックを無効', `T.base(); var a=T.put(1,T.V2,"signi",0), b=T.put(1,T.V2,"signi",1); var u=T.put(0,"${P3(45)}","lrig",0); T.q=[[a,b]]; await T.en(u); return [modsOf(a,"negAtk").length, modsOf(b,"negAtk").length];`, r=>r[0]===1&&r[1]===1);
T('046 イオナ・クライシス：トラッシュから2体場に', `T.base(); var a=T.put(0,T.V2,"trash"), b=T.put(0,T.V2,"trash"); var u=T.put(0,"${P3(46)}","lrig",0); T.q=[[a,b]]; await T.en(u); return [T.zone(a),T.zone(b)];`, r=>r[0]==="signi"&&r[1]==="signi");
T('046 イオナ・クライシス：白と黒のシグニがあればすべて－5000', `T.base(); T.put(0,"WX24-D1-11","signi",0); T.put(0,"WX24-D5-11","signi",1); var o=T.put(1,T.V2,"signi",0); var u=T.put(0,"${P3(46)}","lrig",0); T.q=[[]]; await T.en(u); return power(o);`, r=>r===5000);
// ルリグ
T('014 リメンバ・ドウン：4枚から＜宇宙＞1枚手札', `T.base("WHITE ALT HOPE","BLACK ALT DESIRE","${P3(14)}"); S.P[0].deck.push(mk("${P3(59)}",0)); T.q=[]; await T.au(center(0),0,{p:0}); return S.P[0].hand.length;`, r=>r===1);
T('026 アン=サード：＜美巧＞を手札に戻し、そのレベル以下をエナ', `T.base("GREEN ALT WANNA","WHITE ALT HOPE","${P3(26)}"); var b=${SG(83,0)}; var o=T.put(1,T.V2,"signi",0); T.q=[]; await T.au(center(0),0,{p:0}); return [T.zone(b), T.zone(o)];`, r=>r[0]==="hand"&&r[1]==="ener");
T('030 黒想の花嫁 アルフォウ：＜悪魔＞の効果でトラッシュされたカードを手札かエナ', `T.base("BLACK ALT DESIRE","WHITE ALT HOPE","${P3(30)}"); var s=${SG(88,0)}; var x=T.put(0,T.V2,"trash"); S.fxSrc=s; var ok=await T.auc(center(0),0,{p:0,owner:0,cards:[x]}); S.fxSrc=null; return [ok, T.zone(x)!=="trash"];`, r=>r[1]===true);
// シグニ
T('048 ラジエル：ダウンした数以下のレベルを手札に', `T.base(); var u=${SG(48,0)}; T.put(0,"WX24-D1-11","signi",1); var o=T.put(1,T.V2,"signi",0); T.q=[]; await T.au(u,0,{p:0}); return T.zone(o);`, r=>r==="hand");
T('051 ヴリトラ：対象になったとき対戦相手エナ1枚トラッシュ', `T.base(); var u=${SG(51,0)}; T.ener(1,T.V1,2); var ok=await T.auc(u,0,{u:u,p:0,by:1}); return [ok, S.P[1].ener.length];`, r=>r[0]===true&&r[1]===1);
T('052 ナマコズ：ライフ1枚につき－2000', `T.base(); var u=${SG(52,0)}; return [S.P[0].life.length, power(u)];`, r=>r[1]===16000-2000*r[0]);
T('054 ヤマトタケル：アタックフェイズ開始時1枚捨てさせる、《ダウン》で1枚引く', `T.base(); var u=${SG(54,0)}; T.hand(1,T.V2,2); await T.au(u,0,{p:0}); var h=S.P[0].hand.length; T.q=[]; await T.ac(u,0); return [S.P[1].hand.length, S.P[0].hand.length-h];`, r=>r[0]===1&&r[1]===1);
T('055 スイボク：アン=サードがいれば＜美巧＞は【シャドウ(レベル3以上)】', `T.base("GREEN ALT WANNA","WHITE ALT HOPE","${P3(26)}"); var u=${SG(55,0)}; var v=${SG(83,1)}; var o=T.put(1,"WX24-D1-19","signi",0); return [canTarget(o,u), canTarget(o,v)];`, r=>r[0]===false&&r[1]===false);
T('056 フラスタ：エナ4枚以下で【エナチャージ1】、【出】エナのシグニを場に', `T.base(); var u=${SG(56,0)}; var e=S.P[0].ener.length; var ok=await T.auc(u,0,{p:0}); var x=T.put(0,T.V2,"ener"); T.q=[[x]]; await T.en(u); return [ok, T.zone(x)];`, r=>r[0]===true&&r[1]==="signi");
T('057 サユラギ：デッキ3枚トラッシュ', `T.base(); var u=${SG(57,0)}; var t=S.P[0].trash.length+S.P[1].trash.length; T.q=[]; await T.au(u,0,{p:0}); return S.P[0].trash.length+S.P[1].trash.length-t;`, r=>r===3);
T('058 バンリ：《黒》《黒》で正面のシグニは基本パワー0（ルール処理でバニッシュ）', `T.base(); var u=${SG(58,0)}; T.ener(0,"WX24-D5-11",2); var o=T.put(1,T.V2,"signi",2); var o2=T.put(1,T.V2,"signi",1); T.q=[]; await T.au(u,0,{u:u,p:0}); return [T.zone(o), power(o2)];`, r=>r[0]!=="signi"&&r[1]===10000);
T('058 バンリ：得た【常】なので、後から正面に出たシグニも基本パワー0', `T.base(); var u=${SG(58,0)}; T.ener(0,"WX24-D5-11",2); var o=T.put(1,T.V2,"signi",2); T.q=[]; await T.au(u,0,{u:u,p:0}); await T.run(0, async()=>{}); var n=T.put(1,"WX24-D1-19","signi",2); return power(n);`, r=>r===0);
T('058 バンリ：バンリが能力を失えば正面のパワーは戻る', `T.base(); var u=${SG(58,0)}; T.ener(0,"WX24-D5-11",2); T.q=[]; await T.au(u,0,{u:u,p:0}); addMod(u,{k:"lose",exp:S.turn}); var n=T.put(1,"WX24-D1-19","signi",2); return [fxLost(u), power(n)>0];`, r=>r[0]===true&&r[1]===true);
T('059 ブーテス：一番上がレベル1なら＜宇宙＞2体+4000', `T.base(); var u=${SG(59,0)}; S.P[0].deck.push(mk("${P3(60)}",0)); T.q=[]; await T.au(u,0,{p:0}); return power(u);`, r=>r===7000);
T('060 スペースデブリ：＜宇宙＞を捨てて3枚から1枚', `T.base(); T.hand(0,"${P3(59)}",1); var u=${SG(60,0)}; T.q=[]; await T.en(u); return S.P[0].hand.length;`, r=>r===1);
T('061 デッサンパン：《ダウン》で【シャドウ】', `T.base(); var u=${SG(61,0)}; T.q=[]; await T.ac(u,0); return kwsOf(u).some(k=>k.kw==="シャドウ");`, r=>r===true);
T('063 ルナカー：一番上と同じレベルの対戦相手は能力を失う', `T.base(); S.P[0].deck.push(mk(T.V2,0)); var o=T.put(1,T.V2,"signi",0); var u=${SG(63,0)}; await T.en(u); return fxLost(o);`, r=>r===true);
T('064 アバドン：【出】デッキ3枚、相手ターン悪魔5枚で+5000', `T.base(); var u=${SG(64,0)}; await T.en(u); for (var i=0;i<5;i++) T.put(0,"${P3(87)}","trash"); S.tp=1; return [S.P[0].trash.length>=8, power(u)];`, r=>r[0]&&r[1]===13000);
T('065 ゲット・タロット：＜宇宙＞2枚まで手札', `T.base(); S.P[0].deck.push(mk("${P3(59)}",0)); S.P[0].deck.push(mk("${P3(60)}",0)); var u=T.put(0,"${P3(65)}","hand"); var h=S.P[0].hand.length; T.q=[]; await T.us(u); return S.P[0].hand.length-h;`, r=>r===2);
T('067 カサマワシ：＜トリック＞を捨ててマジックボックス設置', `T.base(); var u=${SG(67,0)}; T.hand(0,"${P3(66)}",1); T.q=[]; await T.ac(u,0); return Object.keys(S.P[0].mbox||{}).filter(k=>S.P[0].mbox[k]!=null).length;`, r=>r===1);
T('066 ファイヤートーチ：MBがなければ発動しない', `T.base(); var u=${SG(66,0)}; return await T.auc(u,0,{u:u,p:0});`, r=>r===false);
T('068 デメキン：＜水獣＞を捨てて5000以下をバニッシュ', `T.base(); var u=${SG(68,0)}; T.hand(0,"${P3(73)}",1); var o=T.put(1,T.V1,"signi",0); T.q=[]; await T.au(u,0,{p:0}); return T.zone(o);`, r=>r==="ener");
T('071 トウロウ：エナの＜美巧＞で8000以下をバニッシュ', `T.base(); var u=${SG(71,0)}; T.put(0,"${P3(80)}","ener"); var o=T.put(1,T.V1,"signi",0); T.q=[]; await T.ac(u,0); return T.zone(o);`, r=>r==="ener");
T('073 ゴマフ：他の＜水獣＞がいれば1枚引く', `T.base(); var u=${SG(73,0)}; ${SG(77,1)}; var ok=await T.auc(u,0,{u:u,p:0}); return [ok, S.P[0].hand.length];`, r=>r[0]===true&&r[1]===1);
T('074 ラッコ：＜水獣＞2枚捨てて2枚引く', `T.base(); T.hand(0,"${P3(73)}",2); var u=${SG(74,0)}; T.q=[(p,sp)=>sp.uids?sp.uids.slice(0,2):window.__defAsk(p,sp)]; await T.en(u); return S.P[0].hand.length;`, r=>r===2);
T('075 マーメイド：＜悪魔＞3枚なら1枚引く', `T.base(); for (var i=0;i<3;i++) S.P[0].deck.push(mk("${P3(87)}",0)); var u=${SG(75,0)}; await T.en(u); return S.P[0].hand.length;`, r=>r===1);
T('077 マンボウ：ダウンして1枚引く', `T.base(); var u=${SG(77,0)}; T.q=[]; await T.au(u,0,{p:0}); return [C(u).down, S.P[0].hand.length];`, r=>r[0]===true&&r[1]===1);
T('079 SEA SPRAY：3枚引き、＜水獣＞を捨てなければ2枚捨てる', `T.base(); var u=T.put(0,"${P3(79)}","hand"); T.q=[]; await T.us(u); return S.P[0].hand.length;`, r=>r===2);
T('080 モネ：エナに＜美巧＞があれば+5000', `T.base(); var u=${SG(80,0)}; T.put(0,"${P3(81)}","ener"); var ok=await T.auc(u,0,{p:0}); return [ok, power(u)];`, r=>r[0]===true&&r[1]===8000);
T('080 モネ：エナに＜美巧＞がなければ発動しない', `T.base(); var u=${SG(80,0)}; var ok=await T.auc(u,0,{p:0}); return [ok, power(u)];`, r=>r[0]===false||r[1]===3000);
T('081 グレーズ：《ダウン》で＜美巧＞+5000', `T.base(); var u=${SG(81,0)}; T.q=[]; await T.ac(u,0); return power(u);`, r=>r===8000);
T('082 リトルグレイ：一番上がレベル1なら【エナチャージ1】', `T.base(); S.P[0].deck.push(mk("${P3(59)}",0)); var u=${SG(82,0)}; await T.en(u); return S.P[0].ener.length;`, r=>r===1);
T('083 エッチング：エナに＜美巧＞で+2000、5000以下をエナに', `T.base(); var u=${SG(83,0)}; T.put(0,"${P3(80)}","ener"); var p0=power(u); var o=T.put(1,T.V1,"signi",0); T.q=[]; await T.ac(u,0); return [p0, T.zone(o)];`, r=>r[0]===10000&&r[1]==="ener");
T('086 写本：エナの＜美巧＞を場に+2000', `T.base(); var e=T.put(0,"${P3(80)}","ener"); var u=T.put(0,"${P3(86)}","hand"); T.q=[]; await T.us(u); return [T.zone(e), power(e)];`, r=>r[0]==="signi"&&r[1]===5000);
T('087 グリムヒルド：＜悪魔＞の効果でデッキからトラッシュされたら－2000', `T.base(); var u=${SG(87,0)}; var o=T.put(1,T.V2,"signi",0); S.fxSrc=u; var ok=await T.auc(u,0,{p:0,owner:0,cards:[T.put(0,T.V1,"trash")]}); S.fxSrc=null; return [ok, power(o)];`, r=>r[1]===8000);
T('088 ストラス：＜悪魔＞がトラッシュされたら対戦相手3枚', `T.base(); var u=${SG(88,0)}; for (var i=0;i<3;i++) S.P[0].deck.push(mk("${P3(87)}",0)); var t=S.P[1].trash.length; T.q=[]; await T.au(u,0,{u:u,p:0}); return S.P[1].trash.length-t;`, r=>r===3);
T('091 ダンタリオン：他の＜悪魔＞がいればデッキ3枚', `T.base(); var u=${SG(91,0)}; ${SG(87,1)}; var t=S.P[0].trash.length+S.P[1].trash.length; T.q=[]; var ok=await T.auc(u,0,{u:u,p:0}); return [ok, S.P[0].trash.length+S.P[1].trash.length-t];`, r=>r[0]===true&&r[1]===3);
T('092 メルルーサ：トラッシュの＜水獣＞を場に', `T.base(); var u=${SG(92,0)}; T.put(0,"${P3(73)}","ener"); var t=T.put(0,"${P3(77)}","trash"); T.q=[]; await T.ac(u,0); return T.zone(t);`, r=>r==="signi");
T('093 デビル・ホール：トラッシュの＜悪魔＞を場に', `T.base(); var t=T.put(0,"${P3(87)}","trash"); var u=T.put(0,"${P3(93)}","hand"); T.q=[]; await T.us(u); return T.zone(t);`, r=>r==="signi");
T('TK1A 転生したら…：レベル1につき+5000', `T.base(); var u=T.put(0,"${TKA}","signi",0); return power(u);`, r=>r===10000);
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
