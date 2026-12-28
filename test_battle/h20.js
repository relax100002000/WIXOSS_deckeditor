const { chromium } = require('playwright');
const fs = require('fs');
const HARN = fs.readFileSync(__dirname + '/harness.js', 'utf8') + '\n' + fs.readFileSync(__dirname + '/verify/hx.js', 'utf8');
const tests = [];
const T = (name, fn, chk) => tests.push({ name, fn, chk });
const B = 'BLUE ALT APPLI', G = 'GREEN ALT WANNA', K = 'BLACK ALT DESIRE', W = 'WHITE ALT HOPE', R = 'RED ALT AMBITION';
const D3 = n => 'WX24-D3-' + String(n).padStart(2, '0'), D4 = n => 'WX24-D4-' + String(n).padStart(2, '0'), D5 = n => 'WX24-D5-' + String(n).padStart(2, '0');







const D=n=>'WXDi-P11-'+String(n).padStart(3,'0'), TK=n=>'WXDi-P11-TK0'+n;
const SG=(n,z)=>`T.put(0,"${D(n)}","signi",${z})`;
// ピース
T('004 WISH IN…：メインフェイズ開始時手札5枚以下なら1枚引く能力を得る', `T.base(); var u=T.put(0,"${D(4)}","hand"); await T.us(u); return (S.P[0].pa||[]).length>0;`, r=>r===true);
// ルリグ
T('007 アイヤイ★ショーダウン：【出】エナのシグニを手札', `T.base("GREEN ALT WANNA","WHITE ALT HOPE","${D(7)}"); var e=T.put(0,T.V2,"ener"); T.q=[]; await T.en(center(0)); return T.zone(e);`, r=>r==="hand");
T('008 喝采の歌姫 アルフォウ：【出】バニッシュ', `T.base("BLACK ALT DESIRE","WHITE ALT HOPE","${D(8)}"); var o=T.put(1,T.V2,"signi",0); T.setPow(o,30000); T.q=[]; await T.en(center(0)); return T.zone(o);`, r=>r==="ener");
T('009 ミュウ=ブロッサム：チャーム付きのシグニ－3000', `T.base("BLACK ALT DESIRE","WHITE ALT HOPE","${D(9)}"); var o=T.put(1,T.V2,"signi",0); T.ener(0,"WX24-D5-11",1); T.put(1,T.V1,"trash"); T.q=[]; await T.ac(center(0),0); return [hasCharm(o), power(o)];`, r=>r[0]===true&&r[1]===7000);
T('013 サシェ・クラフト：サタンかフルムーンをルリグデッキに', `T.base(); var n=S.P[0].ldeck.length; var u=T.put(0,"${D(13)}","lrig",0); T.q=[0]; await T.en(u); return S.P[0].ldeck.length-n;`, r=>r===1);
// アシスト
T('029 カーニバル -撃-：レベル2以下をバニッシュ', `T.base(); var o=T.put(1,T.V2,"signi",0); var u=T.put(0,"${D(29)}","lrig",0); T.q=[]; await T.en(u); return T.zone(o);`, r=>r==="ener");
T('030 カーニバル -怨-：4枚からシグニ2枚まで場に', `T.base(); S.P[0].deck.push(mk(T.V2,0)); S.P[0].deck.push(mk(T.V2,0)); var u=T.put(0,"${D(30)}","lrig",0); T.q=[]; await T.en(u); return signiOf(0).length;`, r=>r===2);
T('031 カーニバル -終-：サーバント ZERO にする', `T.base(); var o=T.put(1,T.V2,"signi",0); var u=T.put(0,"${D(31)}","lrig",0); T.q=[]; await T.en(u); return [C(o).id, power(o)];`, r=>r[0]==="SERVANT-ZERO"||r[1]<=1000);
T('034 アン - 舞イ：7000以上を手札', `T.base(); var o=T.put(1,T.V2,"signi",0); var u=T.put(0,"${D(34)}","lrig",0); T.q=[]; await T.en(u); return T.zone(o);`, r=>r==="hand");
T('036 アン - 座シ：【エナチャージ1】＋ダメージ防止', `T.base(); var u=T.put(0,"${D(36)}","lrig",0); await T.en(u); return [S.P[0].ener.length, (S.P[0].shields||[]).length];`, r=>r[0]===1&&r[1]===1);
T('037 アン - 散リ：10000以上をバニッシュ', `T.base(); var o=T.put(1,T.V2,"signi",0); var u=T.put(0,"${D(37)}","lrig",0); T.q=[]; await T.en(u); return T.zone(o);`, r=>r==="ener");
T('038 アン - 彩リ：自ターンなら+10000の能力', `T.base(); var s=T.put(0,T.V2,"signi",0); var u=T.put(0,"${D(38)}","lrig",0); T.q=[]; await T.en(u); return power(s);`, r=>r===20000);
// シグニ
T('040 パントマイム：相手ターン可能ならこのシグニを対象', `T.base(); var u=${SG(40,0)}; var v=T.put(0,T.V2,"signi",1); S.tp=1; var o=T.put(1,T.V2,"signi",0); var got=[]; T.q=[(p,sp)=>{ got=(sp.uids||[]).slice(); return window.__defAsk(p,sp); }]; var r=null; await T.run(1, async()=>{ r=await fxTarget(o,1,[u,v],{title:"t"}); }); return [r===u||(Array.isArray(r)&&r[0]===u), got.indexOf(v)<0];`, r=>r[0]&&r[1]);
T('041 アイアース：手札1枚以下で＜アーム＞＜ウェポン＞+3000', `T.base(); var u=${SG(41,0)}; return power(u);`, r=>r===15000);
T('044 オトヒメ：アタック時2枚引く', `T.base(); var u=${SG(44,0)}; await T.au(u,0,{u:u,p:0}); return S.P[0].hand.length;`, r=>r===2);
T('045 オーベロン：エナに＜天使＞3枚で+3000', `T.base(); var u=${SG(45,0)}; var a=power(u); for (var i=0;i<3;i++) T.put(0,"WX24-P2-059","ener"); return [a, power(u)];`, r=>r[0]===10000&&r[1]===13000);
T('047 キメラ：【出】＜地獣＞2枚まで下に', `T.base(); S.P[0].deck.push(mk("WX24-P1-072",0)); S.P[0].deck.push(mk("WX24-P1-073",0)); var u=${SG(47,0)}; T.q=[]; await T.en(u); return underCards(u).length;`, r=>r===2);
T('051 融合の儀 タウィル：ウムルがいれば両方+4000', `T.base(); var u=${SG(51,0)}; var a=power(u); var w=${SG(78,1)}; return [a, power(u), power(w)];`, r=>r[0]===3000&&r[1]===7000&&r[2]===7000);
T('054 アストルフォ：全部白なら+4000', `T.base(); var u=${SG(54,0)}; var a=power(u); T.put(0,"WX24-D5-11","signi",1); return [a, power(u)];`, r=>r[0]===12000&&r[1]===8000);
T('057 キライザ：＜アーム＞がいれば2000以下をバニッシュ', `T.base(); var u=${SG(57,0)}; ${SG(52,1)}; var o=T.put(1,T.V1,"signi",0); T.setPow(o,2000); T.q=[]; var ok=await T.auc(u,0,{u:u,p:0}); return [ok, T.zone(o)];`, r=>r[0]===true&&r[1]==="ener");
T('062 Jユークボックス：トラッシュのスペル2枚で+3000', `T.base(); var u=${SG(62,0)}; var a=power(u); T.put(0,"${D(63)}","trash"); T.put(0,"${D(63)}","trash"); return [a, power(u)];`, r=>r[0]===12000&&r[1]===15000);
T('063 無心の豪圧：12000以下をバニッシュ', `T.base(); var o=T.put(1,T.V2,"signi",0); T.setPow(o,12000); var u=T.put(0,"${D(63)}","hand"); T.q=[]; await T.us(u); return T.zone(o);`, r=>r==="ener");
T('065 ThO2：1枚捨てて＜原子＞1枚', `T.base(); T.hand(0,T.V1,1); S.P[0].deck.push(mk("${D(61)}",0)); var u=${SG(65,0)}; T.q=[]; await T.en(u); return S.P[0].hand.length;`, r=>r===1);
T('067 ダツ：《青》で－2000（2枚捨てていれば－3000以上）', `T.base(); T.ener(0,"WX24-D3-11",1); var o=T.put(1,T.V2,"signi",0); var u=${SG(67,0)}; T.q=[]; await T.en(u); return power(o);`, r=>r===8000);
T('069 ルリマツリ：手札4枚以上で+3000、相手ターン終了時1枚引く', `T.base(); var u=${SG(69,0)}; T.hand(0,T.V1,4); var p=power(u); await T.au(u,0,{p:1}); return [p, S.P[0].hand.length];`, r=>r[0]===15000&&r[1]===5);
T('071 バーバリアン：《緑》で条件付き【ランサー】', `T.base(); T.ener(0,"WX24-D4-11",1); var u=${SG(71,0)}; T.q=[]; await T.en(u); var o=T.put(1,T.V1,"signi",2); T.setPow(o,3000); return kwsOf(u).some(k=>k.kw==="ランサー");`, r=>r===true);
T('073 マリトッツォ：エナに置かれたら+2000', `T.base(); var u=${SG(73,0)}; await T.au(u,0,{p:0}); return power(u);`, r=>r===5000);
T('079 ヘイケ：下にカードのあるシグニ－15000', `T.base(); var u=${SG(79,0)}; T.ener(0,"WX24-D5-11",2); var o=T.put(1,T.V2,"signi",0); T.setPow(o,20000); T.under(o,T.V1); T.q=[]; await T.ac(u,0); return power(o);`, r=>r===5000);
T('082 フルフル：トラッシュ15枚以上で+3000', `T.base(); var u=${SG(82,0)}; var a=power(u); for (var i=0;i<15;i++) T.put(0,T.V1,"trash"); return [a, power(u)];`, r=>r[0]===12000&&r[1]===15000);
T('083 ダークネス・セブン：－2000', `T.base(); var o=T.put(1,T.V2,"signi",0); var u=T.put(0,"${D(83)}","hand"); T.q=[]; await T.us(u); return power(o);`, r=>r===8000);
T('010A 夢限 -Q-：グロウ開始時リミット+1、9未満なら裏返らない', `T.base("WHITE ALT HOPE","BLACK ALT DESIRE","WXDi-P11-010A"); var q=center(0); C(q).limAdd=2; await T.au(q,0); return [C(q).id, C(q).limAdd];`, r=>r[0]==="WXDi-P11-010A"&&r[1]===3);
T('010A 夢限 -Q-：リミット9で -A- に（手札等をデッキへ、5枚引きエナ5）', `T.base("WHITE ALT HOPE","BLACK ALT DESIRE","WXDi-P11-010A"); var q=center(0); C(q).limAdd=3; T.hand(0,"WX24-D1-12",3); await T.au(q,0); return [C(q).id, S.P[0].hand.length, S.P[0].ener.length, S.P[0].trash.length];`, r=>r[0]==="WXDi-P11-010B"&&r[1]===5&&r[2]===5&&r[3]===0);
T('010A 夢限 -Q-：【リミットアッパー】の+2も含めて9以上なら -A-', `T.base("WHITE ALT HOPE","BLACK ALT DESIRE","WXDi-P11-010A"); var q=center(0); C(q).limAdd=1; S.P[0].limitUpper=true; await T.au(q,0); return C(q).id;`, r=>r==="WXDi-P11-010B");
T('TK02 フルムーン：相手ターン他のシグニに【シャドウ】', `T.base(); ${'T.put(0,"'+TK(2)+'","signi",0)'}; var v=T.put(0,T.V2,"signi",1); S.tp=1; var o=T.put(1,T.V2,"signi",0); return canTarget(o,v);`, r=>r===false);
T('TK03 メリゴラン：アタック時エナから1枚手札', `T.base(); var u=T.put(0,"${TK(3)}","signi",0); var e=T.put(0,T.V2,"ener"); T.q=[]; await T.au(u,0,{u:u,p:0}); return T.zone(e);`, r=>r==="hand");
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
