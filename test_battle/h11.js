const { chromium } = require('playwright');
const fs = require('fs');
const HARN = fs.readFileSync(__dirname + '/harness.js', 'utf8') + '\n' + fs.readFileSync(__dirname + '/verify/hx.js', 'utf8');
const tests = [];
const T = (name, fn, chk) => tests.push({ name, fn, chk });
const B = 'BLUE ALT APPLI', G = 'GREEN ALT WANNA', K = 'BLACK ALT DESIRE', W = 'WHITE ALT HOPE', R = 'RED ALT AMBITION';
const D3 = n => 'WX24-D3-' + String(n).padStart(2, '0'), D4 = n => 'WX24-D4-' + String(n).padStart(2, '0'), D5 = n => 'WX24-D5-' + String(n).padStart(2, '0');







const P2=n=>'WX24-P2-'+String(n).padStart(3,'0');
const SG=(n,z)=>`T.put(0,"${P2(n)}","signi",${z})`;
const RC=`for (var i=0;i<4;i++) T.put(0,"WX24-D1-05","ltrash");`;
T('001 インフィニット・フォース：3枚からシグニ1枚を場に', `T.base(); S.P[0].deck.push(mk(T.V2,0)); var u=T.put(0,"${P2(1)}","hand"); T.q=[]; await T.us(u); return signiOf(0).length;`, r=>r===1);
T('003 集中紅火：手札をすべて捨て5枚引き、赤1枚につきエナ1枚トラッシュ', `T.base(); T.hand(0,"WX24-D2-11",2); var e1=T.put(1,"WX24-D2-11","ener"), e2=T.put(1,"WX24-D2-11","ener"); var u=T.put(0,"${P2(3)}","hand"); S.P[0].hand=S.P[0].hand.filter(x=>x!==u); T.q=[]; await T.us(u); return [S.P[0].hand.length, S.P[1].ener.length];`, r=>r[0]===5&&r[1]===0);
T('005 ロック・オン：2枚引き手札1枚につき－2000', `T.base(); var o=T.put(1,T.V2,"signi",0); T.setPow(o,20000); var u=T.put(0,"${P2(5)}","hand"); S.P[0].hand=[]; T.q=[]; await T.us(u); return power(o);`, r=>r===16000);
T('006 アズール・ウィッシュ：レベル合計5以下の2体をダウン', `T.base(); var a=T.put(1,T.V2,"signi",0), b=T.put(1,T.V2,"signi",1); var u=T.put(0,"${P2(6)}","hand"); T.q=[[a,b]]; await T.us(u); return [C(a).down, C(b).down];`, r=>r[0]&&r[1]);
T('007 虚心坦懐：センタールリグと共通色のエナのシグニを場に', `T.base(); var e=T.put(0,"WX24-D1-11","ener"), f=T.put(0,"WX24-D5-11","ener"); var u=T.put(0,"${P2(7)}","hand"); var got=[]; T.q=[(p,sp)=>{ got=(sp.uids||[]).slice(); return got; }]; await T.us(u); return [T.zone(e), T.zone(f), got.indexOf(f)<0];`, r=>r[0]==="signi"&&r[1]==="ener"&&r[2]===true);
T('008 加持祈禱：次とその次のダメージを受けない', `T.base(); var u=T.put(0,"${P2(8)}","hand"); T.q=[]; await T.us(u); var sh=S.P[0].shields||[]; return sh.reduce((a,s)=>a+(s.n||1),0);`, r=>r===2);
T('009 デッドリー・ポータル：トラッシュ1枚につき合計－1000', `T.base(); for (var i=0;i<5;i++) T.put(0,T.V1,"trash"); var o=T.put(1,T.V2,"signi",0); var u=T.put(0,"${P2(9)}","hand"); T.q=[(p,sp)=>sp.k==="yn"?false:window.__defAsk(p,sp)]; await T.us(u); return power(o);`, r=>r===5000);
// ルリグ
T('014 満月の使徒 るう子：＜悪魔＞で1枚引く、＜天使＞で【エナチャージ1】', `T.base("WHITE ALT HOPE","BLACK ALT DESIRE","${P2(14)}"); ${SG(60,0)}; ${SG(59,1)}; var ok=await T.auc(center(0),0,{p:0}); return [ok, S.P[0].hand.length, S.P[0].ener.length];`, r=>r[0]===true&&r[1]===1&&r[2]===1);
T('014 満月の使徒 るう子：どちらもいなければ何もしない', `T.base("WHITE ALT HOPE","BLACK ALT DESIRE","${P2(14)}"); var ok=await T.auc(center(0),0,{p:0}); return [S.P[0].hand.length, S.P[0].ener.length];`, r=>r[0]===0&&r[1]===0);
T('022 あきら☆らっきー：＜遊具＞をデッキ下、1枚引き手札3枚捨てなければダメージ', `T.base("BLUE ALT APPLI","WHITE ALT HOPE","${P2(22)}"); var y=${SG(74,0)}; var l=S.P[1].life.length; T.q=[]; await T.au(center(0),0,{u:center(0),p:0}); return [T.zone(y), S.P[0].hand.length, l-S.P[1].life.length];`, r=>r[0]==="deck"&&r[1]===1&&r[2]===1);
T('026 参式 一衣：エナの＜植物＞でガードできる', `T.base("GREEN ALT WANNA","WHITE ALT HOPE","${P2(26)}"); T.put(0,"${P2(81)}","ener"); return canGuardU ? 1 : 0;`, r=>r===1);
T('030 エニグマ/メイデン イオナ：＜迷宮＞が出たとき指定ゾーン－5000', `T.base("BLACK ALT DESIRE","WHITE ALT HOPE","${P2(30)}"); var m=${SG(88,0)}; var o=T.put(1,T.V2,"signi",1); T.q=[1]; var ok=await T.auc(center(0),0,{u:m,p:0}); return [ok, power(o)];`, r=>r[0]===true&&r[1]===5000);
// アーツ
T('031 カオス・クラウン：10000以下を手札に', `T.base(); var o=T.put(1,T.V2,"signi",0); var u=T.put(0,"${P2(31)}","hand"); T.q=[]; await T.us(u); return T.zone(o);`, r=>r==="hand");
T('032 アンステイブル・シールド：合計2体能力を失う', `T.base(); var o=T.put(1,T.V2,"signi",0); var u=T.put(0,"${P2(32)}","hand"); T.q=[[o,center(1)]]; await T.us(u); return [fxLost(o), fxLost(center(1))];`, r=>r[0]&&r[1]);
T('034 炎打一振：センタールリグと共通しない色をバニッシュ', `T.base(); var o=T.put(1,"WX24-D2-11","signi",0), w=T.put(1,"WX24-D5-11","signi",1); var got=[]; var u=T.put(0,"${P2(34)}","hand"); T.q=[(p,sp)=>{ got=(sp.uids||[]).slice(); return [o]; }]; await T.us(u); return [T.zone(o), got.indexOf(w)<0];`, r=>r[0]==="ener"&&r[1]===true);
T('036 プリーズ・ストップ：捨てたシグニと同レベルをダウン', `T.base(); var h=T.put(0,T.V2,"hand"); var o=T.put(1,T.V2,"signi",0); var u=T.put(0,"${P2(36)}","hand"); T.q=[[h]]; await T.us(u); return C(o).down;`, r=>r===true);
T('038 明窓浄机：トラッシュをデッキに戻しライフ+1', `T.base(); for (var i=0;i<3;i++) T.put(0,T.V1,"trash"); var l=S.P[0].life.length; var u=T.put(0,"${P2(38)}","hand"); await T.us(u); return [S.P[0].trash.length, S.P[0].life.length-l];`, r=>r[0]===0&&r[1]===1);
T('039 グレイブ・イブニング：指定ゾーン－5000', `T.base(); var o=T.put(1,T.V2,"signi",2); var u=T.put(0,"${P2(39)}","hand"); T.q=[2]; await T.us(u); return power(o);`, r=>r===5000);
T('040 シャドウ・ケージ：トラッシュと同名のシグニをトラッシュ', `T.base(); T.put(1,T.V2,"trash"); var o=T.put(1,T.V2,"signi",0), w=T.put(1,T.V1,"signi",1); var u=T.put(0,"${P2(40)}","hand"); T.q=[]; await T.us(u); return [T.zone(o), T.zone(w)];`, r=>r[0]==="trash"&&r[1]==="signi");
T('041 チャージ・エンハンス：【エナチャージ2】＋リミットアッパー', `T.base(); var u=T.put(0,"${P2(41)}","hand"); await T.us(u); return [S.P[0].ener.length, !!S.P[0].limitUpper];`, r=>r[0]===2&&r[1]===true);
T('042 バカンス・チャージング：3枚を手札とエナに', `T.base(); var u=T.put(0,"${P2(42)}","hand"); var h=S.P[0].hand.length; T.q=[]; await T.us(u); return S.P[0].hand.length-h+S.P[0].ener.length;`, r=>r===3);
T('045 ピルルク/A-C：ルリグとシグニをダウン', `T.base(); var o=T.put(1,T.V2,"signi",0); var u=T.put(0,"${P2(45)}","lrig",0); T.q=[]; await T.en(u); return [C(o).down, C(center(1)).down];`, r=>r[0]&&r[1]);
T('046 ウリス・カース：対戦相手がアタックしたらデッキ10枚', `T.base(); var u=T.put(0,"${P2(46)}","lrig",0); await T.en(u); return modsOf(u,"gain").length;`, r=>r===1);
// シグニ
T('049 ツルマル：【シュート】', `T.base(); var u=${SG(49,0)}; return kwsOf(u).some(k=>k.kw==="シュート");`, r=>r===true);
T('053 Dローン：アタック時1枚捨てさせる', `T.base(); var u=${SG(53,0)}; T.hand(1,T.V2,2); await T.au(u,1,{u:u,p:0}); return S.P[1].hand.length;`, r=>r===1);
T('053 Dローン：スペル未使用ならアタックフェイズ開始時は発動しない', `T.base(); var u=${SG(53,0)}; return await T.auc(u,0,{p:0});`, r=>r===false);
T('056 メロンパフェ：下のカード1枚につき+1000', `T.base(); var u=${SG(56,0)}; T.under(u,T.V1); T.under(u,T.V1); return power(u);`, r=>r===12000);
T('059 ヴィゾフニル：他のシグニに【シャドウ】', `T.base(); var u=${SG(59,0)}; var v=T.put(0,T.V2,"signi",1); T.q=[]; await T.au(u,0,{p:0}); return kwsOf(v).some(k=>k.kw==="シャドウ");`, r=>r===true);
T('060 シャックス：自身をトラッシュして5000以下を手札に', `T.base(); var u=${SG(60,0)}; var o=T.put(1,T.V1,"signi",0); T.q=[]; await T.au(u,0,{p:0}); return [T.zone(u), T.zone(o)];`, r=>r[0]==="trash"&&r[1]==="hand");
T('062 シャムシエル：他のシグニ+2000', `T.base(); var u=${SG(62,0)}; var v=T.put(0,T.V2,"signi",1); T.q=[]; await T.au(u,0,{p:0}); return power(v);`, r=>r===12000);
T('064 ペープサート：効果で出ていなければ発動しない', `T.base(); var u=${SG(64,0)}; return await T.auc(u,0,{p:0});`, r=>r===false);
T('065 イマジン・ビッカー：＜天使＞か＜悪魔＞を場に', `T.base(); S.P[0].deck.push(mk("${P2(59)}",0)); var u=T.put(0,"${P2(65)}","hand"); T.q=[]; await T.us(u); return signiOf(0).length;`, r=>r===1);
T('066 ヤマトサウルス：他の＜龍獣＞がいれば2000以下をバニッシュ', `T.base(); ${SG(61,1)}; var o=T.put(1,T.V1,"signi",0); T.setPow(o,2000); var u=${SG(66,0)}; T.q=[]; await T.en(u); return T.zone(o);`, r=>r==="ener");
T('067 ギータ：対戦相手のエナ3枚以下で+4000', `T.base(); var u=${SG(67,0)}; var a=power(u); T.ener(1,T.V1,4); return [a, power(u)];`, r=>r[0]===7000&&r[1]===3000);
T('068 モミジ：エナの＜植物＞で5000以下をバニッシュ', `T.base(); var u=${SG(68,0)}; T.put(0,"${P2(81)}","ener"); var o=T.put(1,T.V1,"signi",0); T.q=[]; await T.au(u,0,{p:0}); return T.zone(o);`, r=>r==="ener");
T('071 グリアナ：他の＜龍獣＞がいれば共通しない色のエナをトラッシュ', `T.base(); var u=${SG(71,0)}; ${SG(61,1)}; var e=T.put(1,"WX24-D2-11","ener"); T.q=[]; var ok=await T.auc(u,0,{p:0}); return [ok, T.zone(e)];`, r=>r[0]===true&&r[1]==="trash");
T('074 フウリン：他の＜遊具＞をデッキ下にして－5000', `T.base(); var u=${SG(74,0)}; var y=${SG(75,1)}; var o=T.put(1,T.V2,"signi",0); T.q=[]; await T.au(u,0,{u:u,p:0}); return [T.zone(y), power(o)];`, r=>r[0]==="deck"&&r[1]===5000);
T('076 アケローン：相手ターン手札4枚以上ですべて+2000', `T.base(); var u=${SG(76,0)}; T.hand(0,T.V1,4); S.tp=1; return power(u);`, r=>r===5000);
T('079 ウミヘビ：《無》を払えなければ1枚捨てる', `T.base(); var u=${SG(79,0)}; T.hand(1,T.V2,2); S.P[1].ener.length=0; await T.au(u,0,{u:u,p:0}); return S.P[1].hand.length;`, r=>r===1);
T('080 BUNNY CHARGE：2枚引き、捨てなければ能力なし', `T.base(); var u=T.put(0,"${P2(80)}","hand"); var h=S.P[0].hand.length; T.q=[(p,sp)=>[]]; await T.us(u); return [S.P[0].hand.length-h, S.P[0].bunny===S.turn];`, r=>r[0]===2&&r[1]===false);
T('080 BUNNY CHARGE：1枚捨てればアタックフェイズ終了時の能力を得る', `T.base(); var u=T.put(0,"${P2(80)}","hand"); var h=S.P[0].hand.length; T.q=[]; await T.us(u); return [S.P[0].hand.length-h, S.P[0].bunny===S.turn, (S.P[0].pa||[]).indexOf("bunny")>=0];`, r=>r[0]===1&&r[1]&&r[2]);
T('081 ボンサイ：他の＜植物＞がいれば【エナチャージ1】', `T.base(); var u=${SG(81,0)}; ${SG(84,1)}; var ok=await T.auc(u,0,{u:u,p:0}); return [ok, S.P[0].ener.length];`, r=>r[0]===true&&r[1]===1);
T('082 ローザリ：エナに＜植物＞があれば+3000', `T.base(); var u=${SG(82,0)}; var a=power(u); T.put(0,"${P2(84)}","ener"); return [a, power(u)];`, r=>r[0]===2000&&r[1]===5000);
T('083 フラワーアーチ：中央なら+4000', `T.base(); var u=${SG(83,1)}; var v=${SG(83,0)}; return [power(u), power(v)];`, r=>r[0]===7000&&r[1]===3000);
T('084 イケバナ：他の＜植物＞がいれば【エナチャージ1】', `T.base(); var u=${SG(84,0)}; ${SG(81,1)}; var ok=await T.auc(u,0,{p:0}); return [ok, S.P[0].ener.length];`, r=>r[0]===true&&r[1]===1);
T('086 イシクマドウジ：自身をトラッシュし《無》で対戦相手のシグニをエナに', `T.base(); var u=${SG(86,0)}; T.ener(0,T.V1,1); var o=T.put(1,T.V2,"signi",0); T.q=[]; await T.au(u,0,{p:0}); return [T.zone(u), T.zone(o)];`, r=>r[0]==="trash"&&r[1]==="ener");
T('089 オバケヤシキ：エナの＜迷宮＞で－3000', `T.base(); T.put(0,"${P2(83)}","ener"); var o=T.put(1,T.V2,"signi",0); var u=${SG(89,0)}; T.q=[]; await T.en(u); return power(o);`, r=>r===7000);
T('090 カゲエ：自身をトラッシュしてレベル2以上の＜遊具＞を場に', `T.base(); var u=${SG(90,0)}; T.ener(0,T.V1,1); var t=T.put(0,"${P2(77)}","trash"); T.q=[]; await T.ac(u,0); return [T.zone(u), T.zone(t)];`, r=>r[0]==="trash"&&r[1]==="signi");
T('093 カレハ：ダウンしてトラッシュの＜植物＞をエナ', `T.base(); var u=${SG(93,0)}; var t=T.put(0,"${P2(81)}","trash"); T.q=[]; await T.au(u,0,{p:0}); return [C(u).down, T.zone(t)];`, r=>r[0]===true&&r[1]==="ener");
T('094 スラッシング・ミラクル②：トラッシュの＜迷宮＞を手札', `T.base(); var t=T.put(0,"${P2(88)}","trash"); var u=T.put(0,"${P2(94)}","hand"); T.q=[1]; await T.us(u); return T.zone(t);`, r=>r==="hand");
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
