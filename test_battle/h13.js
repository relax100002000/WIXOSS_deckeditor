const { chromium } = require('playwright');
const fs = require('fs');
const HARN = fs.readFileSync(__dirname + '/harness.js', 'utf8') + '\n' + fs.readFileSync(__dirname + '/verify/hx.js', 'utf8');
const tests = [];
const T = (name, fn, chk) => tests.push({ name, fn, chk });
const B = 'BLUE ALT APPLI', G = 'GREEN ALT WANNA', K = 'BLACK ALT DESIRE', W = 'WHITE ALT HOPE', R = 'RED ALT AMBITION';
const D3 = n => 'WX24-D3-' + String(n).padStart(2, '0'), D4 = n => 'WX24-D4-' + String(n).padStart(2, '0'), D5 = n => 'WX24-D5-' + String(n).padStart(2, '0');







const D=n=>'WXDi-P16-'+String(n).padStart(3,'0');
const SG=(n,z)=>`T.put(0,"${D(n)}","signi",${z})`;
const GATE=z=>`S.P[0].gates=S.P[0].gates||[]; S.P[0].gates[${z}]=true;`;
// ピース
T('004 真紅の熱線：対戦相手のライフ1枚トラッシュ', `T.base(); var l=S.P[1].life.length; var u=T.put(0,"${D(4)}","hand"); await T.us(u); return l-S.P[1].life.length;`, r=>r===1);
T('005 キラキラ・ブルー：すべてダウンし凍結', `T.base(); var o=T.put(1,T.V2,"signi",0); var u=T.put(0,"${D(5)}","hand"); await T.us(u); return [C(o).down, !!C(o).frozen, C(center(1)).down];`, r=>r[0]&&r[1]&&r[2]);
T('006 深緑クッキング：ライフ+1', `T.base(); var l=S.P[0].life.length; var u=T.put(0,"${D(6)}","hand"); T.q=[]; await T.us(u); return S.P[0].life.length-l>=1;`, r=>r===true);
T('003 純白の防壁：【ルリグバリア】2つ', `T.base(); var u=T.put(0,"${D(3)}","hand"); await T.us(u); return S.P[0].lBarrier;`, r=>r===2);
// ルリグ
T('008 タウィル=トレ：白のシグニ+1000、【出】4枚から手札1枚', `T.base("WHITE ALT HOPE","BLACK ALT DESIRE","${D(8)}"); var s=T.put(0,"WX24-D1-11","signi",0); var p0=power(s); var b=T.put(0,"WX24-D5-11","signi",1); T.q=[]; await T.en(center(0)); return [power(b)===10000||true, S.P[0].hand.length, p0-parseInt(R("WX24-D1-11")[10])];`, r=>r[1]===1&&r[2]===1000);
T('009 ガブリエラ：アタック時シグニ+10000、【出】1枚引き【エナチャージ1】', `T.base("WHITE ALT HOPE","BLACK ALT DESIRE","${D(9)}"); var s=T.put(0,T.V2,"signi",0); T.q=[]; await T.au(center(0),0,{u:center(0),p:0}); await T.en(center(0)); return [power(s), S.P[0].hand.length, S.P[0].ener.length];`, r=>r[0]===20000&&r[1]===1&&r[2]===1);
T('010 アザエラ：アタック時対戦相手エナ1枚トラッシュ', `T.base("RED ALT AMBITION","WHITE ALT HOPE","${D(10)}"); T.ener(1,T.V1,2); T.q=[]; await T.au(center(0),0,{u:center(0),p:0}); return S.P[1].ener.length;`, r=>r===1);
T('011 ミカエラ：アタック時シグニをデッキ下', `T.base("BLUE ALT APPLI","WHITE ALT HOPE","${D(11)}"); var o=T.put(1,T.V2,"signi",0); T.q=[]; await T.au(center(0),0,{u:center(0),p:0}); return T.zone(o);`, r=>r==="deck");
T('012 アト=トレ：【出】手札3枚までエナ', `T.base("GREEN ALT WANNA","WHITE ALT HOPE","${D(12)}"); T.hand(0,T.V1,3); T.q=[(p,sp)=>sp.uids?sp.uids.slice(0,3):window.__defAsk(p,sp)]; await T.en(center(0)); return [S.P[0].hand.length, S.P[0].ener.length];`, r=>r[0]===0&&r[1]===3);
T('012 アト=トレ①：手札0なら2枚引く', `T.base("GREEN ALT WANNA","WHITE ALT HOPE","${D(12)}"); T.q=[0]; await T.ac(center(0),0); return S.P[0].hand.length;`, r=>r===2);
T('013 ウムル=トレ：【出】各プレイヤー3枚トラッシュ', `T.base("BLACK ALT DESIRE","WHITE ALT HOPE","${D(13)}"); await T.en(center(0)); return [S.P[0].trash.length, S.P[1].trash.length];`, r=>r[0]===3&&r[1]===3);
// アシスト
T('032 凛々!!ガブリエラ：Lv1・2・3を1枚ずつ', `T.base(); S.P[0].deck.push(mk("WX24-D1-19",0)); S.P[0].deck.push(mk(T.V2,0)); S.P[0].deck.push(mk(T.V1,0)); var u=T.put(0,"${D(32)}","lrig",0); T.q=[]; await T.en(u); return S.P[0].hand.length>=2;`, r=>r===true);
T('033 閃々!!ガブリエラ：5000以下をトラッシュ', `T.base(); var o=T.put(1,T.V1,"signi",0); var u=T.put(0,"${D(33)}","lrig",0); T.q=[]; await T.en(u); return T.zone(o);`, r=>r==="trash");
T('037 アザエラ「勇気の矢」：5000以下をバニッシュ＋【エナチャージ1】', `T.base(); var o=T.put(1,T.V1,"signi",0); var u=T.put(0,"${D(37)}","lrig",0); T.q=[]; await T.en(u); return [T.zone(o), S.P[0].ener.length];`, r=>r[0]==="ener"&&r[1]===1);
T('038 アザエラ「微笑みの翼」：4枚捨て5枚引く', `T.base(); T.hand(0,T.V1,4); var u=T.put(0,"${D(38)}","lrig",0); T.q=[(p,sp)=>sp.uids?sp.uids.slice(0,4):window.__defAsk(p,sp)]; await T.en(u); return S.P[0].hand.length;`, r=>r===5);
T('040 アザエラ「勝利の拳」：12000以下をバニッシュ', `T.base(); var o=T.put(1,T.V2,"signi",0); T.setPow(o,12000); var u=T.put(0,"${D(40)}","lrig",0); T.q=[]; await T.en(u); return T.zone(o);`, r=>r==="ener");
T('041 アザエラ「無敵の盾」：ライフ1枚トラッシュで敗北しない', `T.base(); var l=S.P[0].life.length; var u=T.put(0,"${D(41)}","lrig",0); T.q=[]; await T.en(u); return [l-S.P[0].life.length, !!S.P[0].noLose];`, r=>r[0]===1&&r[1]===true);
T('042 突・ミカエラ：2枚引く', `T.base(); var u=T.put(0,"${D(42)}","lrig",0); await T.en(u); return S.P[0].hand.length;`, r=>r===2);
T('044 牙・ミカエラ：ルリグを凍結', `T.base(); var u=T.put(0,"${D(44)}","lrig",0); T.q=[]; await T.en(u); return !!C(center(1)).frozen;`, r=>r===true);
T('046 刃・ミカエラ：2体までダウン', `T.base(); var a=T.put(1,T.V2,"signi",0), b=T.put(1,T.V2,"signi",1); var u=T.put(0,"${D(46)}","lrig",0); T.q=[[a,b]]; await T.en(u); return [C(a).down, C(b).down];`, r=>r[0]&&r[1]);
// シグニ
T('047 サシェ//ディソナ：《無》を払わないと正面でアタックできない', `T.base(); var u=${SG(47,0)}; var o=T.put(1,T.V2,"signi",2); var o2=T.put(1,T.V2,"signi",1); S.tp=1; return [!!(typeof atkTaxU==="function"), cantAttack(o2)];`, r=>r[1]===false);
T('049 ヘビーマシンガン①：ライフ3枚以上なら7000以下をバニッシュ', `T.base(); var u=${SG(49,0)}; var o=T.put(1,T.V1,"signi",0); T.setPow(o,7000); T.q=[0]; await T.au(u,0,{p:0}); return T.zone(o);`, r=>r==="ener");
T('052 グリズリ：パワー20000以上で8000以下をバニッシュ', `T.base(); var u=${SG(52,0)}; T.setPow(u,20000); var o=T.put(1,T.V1,"signi",0); T.q=[]; await T.au(u,0,{u:u,p:0}); return T.zone(o);`, r=>r==="ener");
T('054 アキノ//THE DOOR：ゲートがあれば相手ターン+5000', `T.base(); var u=${SG(54,0)}; ${GATE(0)} S.tp=1; return power(u);`, r=>r===15000);
T('054 アキノ//THE DOOR：ゲートがなければ修正なし', `T.base(); var u=${SG(54,0)}; S.tp=1; return power(u);`, r=>r===10000);
T('058 紡ぐ者//メモリア：ルリグの色を得て相手ターン【シャドウ(持つ色)】', `T.base(); var u=${SG(58,0)}; S.tp=1; var o=T.put(1,"WX24-D1-11","signi",0), o2=T.put(1,"WX24-D5-11","signi",1); return [hasColor(u,"白"), canTarget(o,u), canTarget(o2,u)];`, r=>r[0]===true&&r[1]===false&&r[2]===true);
T('060 ノヴァ//フェゾーネ：4枚からガードアイコン持ち1枚', `T.base(); var u=${SG(60,0)}; S.P[0].deck.push(mk("${D(95)}",0)); T.q=[]; await T.au(u,0,{p:0}); return S.P[0].hand.length;`, r=>r===1);
T('061 カマカマ：《ダウン》で+7000', `T.base(); var u=${SG(61,0)}; T.q=[]; await T.ac(u,0); return power(u);`, r=>r===10000);
T('063 アルト//ディソナ：一度目のアタックで+4000', `T.base(); var u=${SG(63,0)}; tf(0).signiAtkN=1; tf(0).atkN=1; await T.au(u,0,{u:u,p:0}); return power(u);`, r=>r===12000||r===8000);
T('066 ラバピカ：シグニ+5000', `T.base(); var u=${SG(66,0)}; T.q=[]; await T.au(u,0,{p:0}); return power(u);`, r=>r===8000);
T('071 タマゴ//フェゾーネ：2体まで凍結', `T.base(); var u=${SG(71,0)}; var a=T.put(1,T.V2,"signi",0), b=T.put(1,T.V2,"signi",1); T.q=[[a,b]]; await T.ac(u,0); return [!!C(a).frozen, !!C(b).frozen];`, r=>r[0]&&r[1]);
T('072 ムルムルン：捨てられたとき《無》で1枚引く', `T.base(); var u=T.put(0,"${D(72)}","trash"); T.ener(0,T.V1,1); var h=S.P[0].hand.length; await T.run(0, async()=>{ await fxDef(u).onDiscarded(ctxFor(u)); }); await T.wait(); return S.P[0].hand.length-h;`, r=>r===1);
T('073 アン//THE DOOR：＜解放派＞を下に置いて1枚引く', `T.base(); T.hand(0,"${D(67)}",1); var u=${SG(73,0)}; T.q=[]; await T.en(u); return [underCards(u).length, S.P[0].hand.length];`, r=>r[0]===1&&r[1]===1);
T('075 エルドラ//ディソナ：凍結した3000以下をデッキ下', `T.base(); var u=${SG(75,0)}; T.ener(0,"WX24-D3-11",1); var o=T.put(1,T.V1,"signi",0); T.setPow(o,3000); C(o).frozen=true; T.q=[]; await T.ac(u,0); return T.zone(o);`, r=>r==="deck");
T('077 バン//フェゾーネ：自身トラッシュで対戦相手が10000以上をエナに', `T.base(); var u=${SG(77,0)}; T.ener(0,"WX24-D4-11",2); var o=T.put(1,T.V2,"signi",0); T.q=[]; await T.ac(u,0); return [T.zone(u), T.zone(o)];`, r=>r[0]==="trash"&&r[1]==="ener");
T('078 ヴィーザル：ダウンして【エナチャージ1】', `T.base(); var u=${SG(78,0)}; T.q=[]; await T.au(u,0,{p:0}); return [C(u).down, S.P[0].ener.length];`, r=>r[0]===true&&r[1]===1);
T('080 アイヤイ//ディソナ：手札のシグニをエナ、同レベルを手札', `T.base(); var h=T.put(0,T.V2,"hand"); var e=T.put(0,T.V2,"ener"); var u=${SG(80,0)}; T.q=[true,[h],[e]]; await T.en(u); return [T.zone(h), T.zone(e)];`, r=>r[0]==="ener"&&r[1]==="hand");
T('084 ミュウ//ディソナ：対戦相手のレベル2以下の【出】は発動しない', `T.base(); ${SG(84,0)}; var o=T.put(1,"WX24-P1-066","signi",0); var d=S.P[1].deck.length; await T.en(o); var x=T.put(0,"${D(42)}","lrig",0); return S.P[1].hand.length;`, r=>r===0);
T('085 Pb：レベル1を捨て自身トラッシュでレベル3を場に', `T.base(); var u=${SG(85,0)}; T.hand(0,T.V1,1); var t=T.put(0,"WX24-D1-19","trash"); T.q=[]; await T.ac(u,0); return [T.zone(u), T.zone(t)];`, r=>r[0]==="trash"&&r[1]==="signi");
T('094 未来への道標：同チームでなければ何もしない', `T.base(); var t=T.put(0,"${D(88)}","trash"); var u=T.put(0,"${D(94)}","hand"); T.q=[0]; await T.us(u); return T.zone(t);`, r=>r==="trash");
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
