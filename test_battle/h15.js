const { chromium } = require('playwright');
const fs = require('fs');
const HARN = fs.readFileSync(__dirname + '/harness.js', 'utf8') + '\n' + fs.readFileSync(__dirname + '/verify/hx.js', 'utf8');
const tests = [];
const T = (name, fn, chk) => tests.push({ name, fn, chk });
const B = 'BLUE ALT APPLI', G = 'GREEN ALT WANNA', K = 'BLACK ALT DESIRE', W = 'WHITE ALT HOPE', R = 'RED ALT AMBITION';
const D3 = n => 'WX24-D3-' + String(n).padStart(2, '0'), D4 = n => 'WX24-D4-' + String(n).padStart(2, '0'), D5 = n => 'WX24-D5-' + String(n).padStart(2, '0');







const C2=n=>'WXDi-CP02-'+String(n).padStart(3,'0'), TK=n=>'WXDi-CP02-TK'+n;
const SG=(n,z)=>`T.put(0,"${C2(n)}","signi",${z})`;
const BD=n=>`S.P[0].bonds=(S.P[0].bonds||[]).concat([fullName(R("${C2(n)}"))]);`;
// ピース
T('005 連邦生徒会：＜ブルアカ＞1枚手札＋その生徒との絆', `T.base(); S.P[0].deck.push(mk("${C2(64)}",0)); var u=T.put(0,"${C2(5)}","hand"); T.q=[]; await T.us(u); return [S.P[0].hand.length, (S.P[0].bonds||[]).length];`, r=>r[0]===2&&r[1]===1);
T('006 クロノス報道部：2枚引き2枚捨て、絆を獲得', `T.base(); T.hand(0,"${C2(64)}",1); var u=T.put(0,"${C2(6)}","hand"); T.q=[]; await T.us(u); return [S.P[0].hand.length, (S.P[0].bonds||[]).length];`, r=>r[0]===2&&r[1]===1);
// ルリグ
T('007 白洲アズサ：ライフ3枚以上ならトラッシュ', `T.base("WHITE ALT HOPE","BLACK ALT DESIRE","${C2(7)}"); T.ener(0,"WX24-D1-11",2); var o=T.put(1,T.V2,"signi",0); T.q=[]; await T.ac(center(0),0); return T.zone(o);`, r=>r==="trash");
T('007 白洲アズサ：ライフ2枚以下なら手札に戻す', `T.base("WHITE ALT HOPE","BLACK ALT DESIRE","${C2(7)}"); S.P[0].life.length=2; T.ener(0,"WX24-D1-11",2); var o=T.put(1,T.V2,"signi",0); T.q=[]; await T.ac(center(0),0); return T.zone(o);`, r=>r==="hand");
T('008 美甘ネル：2枚以上捨てていれば発動', `T.base("BLUE ALT APPLI","WHITE ALT HOPE","${C2(8)}"); var a=await T.auc(center(0),0,{p:0}); tf(0).discards=2; var b=await T.auc(center(0),0,{p:0}); return [a,b];`, r=>r[0]===false&&r[1]===true);
T('010 空崎ヒナ：3枚以上デッキからトラッシュで対戦相手すべて－3000', `T.base("BLACK ALT DESIRE","WHITE ALT HOPE","${C2(10)}"); var o=T.put(1,T.V2,"signi",0); T.q=[]; await T.au(center(0),0,{p:0,owner:1,n:3,cards:[1,2,3]}); return power(o)<=7000;`, r=>r===true);
// アシスト
T('024 浦和ハナコ：レベル2以下を手札に', `T.base(); var o=T.put(1,T.V2,"signi",0); var u=T.put(0,"${C2(24)}","lrig",0); T.q=[]; await T.en(u); return T.zone(o);`, r=>r==="hand");
T('027 浦和ハナコ(水着)：手札に戻す', `T.base(); var o=T.put(1,T.V2,"signi",0); var u=T.put(0,"${C2(27)}","lrig",0); T.q=[]; await T.en(u); return T.zone(o);`, r=>r==="hand");
T('028 阿慈谷ヒフミ[助けて、ペロロ様!]：ペロロ人形を場に', `T.base(); var u=T.put(0,"${C2(28)}","lrig",0); T.q=[]; await T.en(u); return signiOf(0).some(x=>C(x).id==="${TK('01A')}");`, r=>r===true);
T('031 一之瀬アスナ：2枚引く', `T.base(); var u=T.put(0,"${C2(31)}","lrig",0); await T.en(u); return S.P[0].hand.length;`, r=>r===2);
T('032 角楯カリン：レベル1をデッキ下', `T.base(); var o=T.put(1,T.V1,"signi",0); var u=T.put(0,"${C2(32)}","lrig",0); T.q=[]; await T.en(u); return T.zone(o);`, r=>r==="deck");
T('035 角楯カリン[ターゲット]：デッキ下、15000以上なら1枚捨てさせる', `T.base(); var o=T.put(1,T.V2,"signi",0); T.setPow(o,15000); T.hand(1,T.V2,2); var u=T.put(0,"${C2(35)}","lrig",0); T.q=[]; await T.en(u); return [T.zone(o), S.P[1].hand.length];`, r=>r[0]==="deck"&&r[1]===1);
T('038 奥空アヤネ：【エナチャージ2】', `T.base(); var u=T.put(0,"${C2(38)}","lrig",0); await T.en(u); return S.P[0].ener.length;`, r=>r===2);
T('039 十六夜ノノミ：7000以上をバニッシュ', `T.base(); var o=T.put(1,T.V2,"signi",0), w=T.put(1,T.V1,"signi",1); var got=[]; var u=T.put(0,"${C2(39)}","lrig",0); T.q=[(p,sp)=>{ got=(sp.uids||[]).slice(); return [o]; }]; await T.en(u); return [T.zone(o), got.indexOf(w)<0];`, r=>r[0]==="ener"&&r[1]===true);
T('040 奥空アヤネ[支援特急便]：ライフ+1', `T.base(); var l=S.P[0].life.length; var u=T.put(0,"${C2(40)}","lrig",0); T.q=[]; await T.en(u); return S.P[0].life.length-l;`, r=>r===1);
T('042 十六夜ノノミ[お仕置き]：《無》でレベル3以上をすべてバニッシュ', `T.base(); T.ener(0,T.V1,1); var a=T.put(1,"WX24-D1-19","signi",0), b=T.put(1,T.V2,"signi",1); var u=T.put(0,"${C2(42)}","lrig",0); T.q=[]; await T.en(u); return [T.zone(a), T.zone(b)];`, r=>r[0]==="ener"&&r[1]==="signi");
T('045 銀鏡イオリ：－8000', `T.base(); var o=T.put(1,T.V2,"signi",0); T.setPow(o,20000); var u=T.put(0,"${C2(45)}","lrig",0); T.q=[]; await T.en(u); return power(o);`, r=>r===12000);
T('047 銀鏡イオリ[一網打尽]：－5000とデッキ2枚を3回', `T.base(); T.ener(0,T.V1,1); var o=T.put(1,T.V2,"signi",0); T.setPow(o,30000); var u=T.put(0,"${C2(47)}","lrig",0); T.q=[]; await T.en(u); return [power(o), S.P[1].trash.length];`, r=>r[0]===15000&&r[1]===6);
// シグニ
T('051 歌住サクラコ：相手ターン他の＜ブルアカ＞+2000', `T.base(); ${SG(51,0)}; var v=${SG(63,1)}; S.tp=1; return power(v);`, r=>r===5000);
T('055 猫塚ヒビキ：全部＜ブルアカ＞なら1枚捨てさせる', `T.base(); var u=${SG(55,0)}; T.hand(1,T.V2,2); var ok=await T.auc(u,0,{p:0}); return [ok, S.P[1].hand.length];`, r=>r[0]===true&&r[1]===1);
T('058 小鳥遊ホシノ：【エナチャージ1】、ライフ2枚以下で追加', `T.base(); var u=${SG(58,0)}; S.P[0].life.length=2; await T.au(u,0,{p:0}); return S.P[0].ener.length;`, r=>r===2);
T('062 黒舘ハルナ：トラッシュ＜ブルアカ＞5枚で－5000', `T.base(); var u=${SG(62,0)}; for (var i=0;i<5;i++) T.put(0,"${C2(63)}","trash"); var o=T.put(1,T.V2,"signi",0); T.q=[]; await T.au(u,0,{p:0}); return power(o);`, r=>r===5000);
T('063 下江コハル：一番上が＜ブルアカ＞なら+4000', `T.base(); var u=${SG(63,0)}; S.P[0].deck.push(mk("${C2(64)}",0)); T.q=[]; await T.au(u,0,{p:0}); return power(u);`, r=>r===7000);
T('064 守月スズミ：《白》で対戦相手すべて能力を失う、【絆常】+4000', `T.base(); ${SG(63,1)}; T.ener(0,"WX24-D1-11",1); var o=T.put(1,T.V2,"signi",0); var u=${SG(64,0)}; T.q=[]; await T.en(u); var p0=power(u); ${BD(64)} return [fxLost(o), power(u)-p0];`, r=>r[0]===true&&r[1]===4000);
T('067 伊落マリー：相手ターン他の＜ブルアカ＞がいれば【シャドウ(レベル1)】', `T.base(); var u=${SG(67,0)}; ${SG(63,1)}; S.tp=1; var o=T.put(1,T.V1,"signi",0), o2=T.put(1,T.V2,"signi",1); return [lvOf(R(T.V1)), canTarget(o,u), canTarget(o2,u)];`, r=>r[0]===1&&r[1]===false&&r[2]===true);
T('069 杏山カズサ：エナの＜ブルアカ＞でレベル1を手札に', `T.base(); var u=${SG(69,0)}; T.put(0,"${C2(63)}","ener"); var o=T.put(1,T.V1,"signi",0); T.q=[]; await T.ac(u,0); return T.zone(o);`, r=>r==="hand");
T('073 室笠アカネ：＜ブルアカ＞2枚捨てて2枚引く', `T.base(); T.hand(0,"${C2(63)}",2); var u=${SG(73,0)}; T.q=[(p,sp)=>sp.uids?sp.uids.slice(0,2):window.__defAsk(p,sp)]; await T.en(u); return S.P[0].hand.length;`, r=>r===2);
T('078 飛鳥馬トキ：＜ブルアカ＞を捨てて+5000', `T.base(); var u=${SG(78,0)}; T.hand(0,"${C2(63)}",1); T.q=[]; await T.ac(u,0); return power(u);`, r=>r===10000);
T('083 勇美カエデ：【絆常】【シャドウ(パワー8000以下)】', `T.base(); var u=${SG(83,0)}; ${BD(83)} var o=T.put(1,T.V1,"signi",0), o2=T.put(1,T.V2,"signi",1); return [canTarget(o,u), canTarget(o2,u)];`, r=>r[0]===false&&r[1]===true);
T('084 大野ツクヨ：《ダウン》で+4000', `T.base(); var u=${SG(84,0)}; T.q=[]; await T.ac(u,0); return power(u);`, r=>r===7000);
T('087 水羽ミモリ：エナに＜ブルアカ＞5枚で場に出す', `T.base(); var e=[0,1,2,3,4].map(()=>T.put(0,"${C2(63)}","ener")); var u=${SG(87,0)}; T.q=[]; await T.en(u); return signiOf(0).length;`, r=>r===2);
T('088 河和シズコ：一番上が＜ブルアカ＞なら【エナチャージ1】', `T.base(); var u=${SG(88,0)}; S.P[0].deck.push(mk("${C2(63)}",0)); T.q=[]; await T.ac(u,0); return S.P[0].ener.length;`, r=>r===1);
T('093 獅子堂イズミ：＜ブルアカ＞1体につき1枚トラッシュ', `T.base(); var u=${SG(93,0)}; ${SG(63,1)}; await T.au(u,0,{u:u,p:0}); return S.P[1].trash.length;`, r=>r===2);
T('097 伊草ハルカ：トラッシュに＜ブルアカ＞3枚で+5000、【出】デッキ3枚', `T.base(); var u=${SG(97,0)}; var a=power(u); for (var i=0;i<3;i++) T.put(0,"${C2(63)}","trash"); return [a, power(u)];`, r=>r[0]===2000&&r[1]===7000);
T('098 鰐渕アカリ：＜ブルアカ＞2枚捨てて－10000', `T.base(); T.hand(0,"${C2(63)}",2); var o=T.put(1,T.V2,"signi",0); T.setPow(o,20000); var u=${SG(98,0)}; T.q=[]; await T.en(u); return power(o);`, r=>r===10000);
T('099 赤司ジュンコ：自身とエナでトラッシュして－5000', `T.base(); var u=${SG(99,0)}; T.put(0,"${C2(63)}","ener"); var o=T.put(1,T.V2,"signi",0); T.q=[]; await T.ac(u,0); return [T.zone(u), power(o)];`, r=>r[0]==="trash"&&r[1]===5000);
T('102 天雨アコ：他の＜ブルアカ＞がアタックしたら対戦相手デッキ5枚', `T.base(); var u=${SG(102,0)}; var v=${SG(63,1)}; var ok=await T.auc(u,0,{u:v,p:0}); return [ok, S.P[1].trash.length];`, r=>r[0]===true&&r[1]===5);
T('TK02A 雨雲号：【ランサー】', `T.base(); var u=T.put(0,"${TK('02A')}","signi",0); return kwsOf(u).some(k=>k.kw==="ランサー");`, r=>r===true);
T('TK01A ペロロ人形：正面へのアタックをこのゾーンに転向', `T.base(); var u=T.put(0,"${TK('01A')}","signi",0); return !!fxDef(u);`, r=>r===true);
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
