const { chromium } = require('playwright');
const fs = require('fs');
const HARN = fs.readFileSync(__dirname + '/harness.js', 'utf8') + '\n' + fs.readFileSync(__dirname + '/verify/hx.js', 'utf8');
const tests = [];
const T = (name, fn, chk) => tests.push({ name, fn, chk });
const B = 'BLUE ALT APPLI', G = 'GREEN ALT WANNA', K = 'BLACK ALT DESIRE', W = 'WHITE ALT HOPE', R = 'RED ALT AMBITION';
const D3 = n => 'WX24-D3-' + String(n).padStart(2, '0'), D4 = n => 'WX24-D4-' + String(n).padStart(2, '0'), D5 = n => 'WX24-D5-' + String(n).padStart(2, '0');







const P1=n=>'WX24-P1-'+String(n).padStart(3,'0');
const SG=(n,z)=>`T.put(0,"${P1(n)}","signi",${z})`;
const RC=`for (var i=0;i<4;i++) T.put(0,"WX24-D1-05","ltrash");`;
const NO=`(p,sp)=>sp.k==="yn"?false:window.__defAsk(p,sp)`;
T('001 セイクリッド・フォース：①バリア＋②手札に戻す', `T.base(); var o=T.put(1,T.V2,"signi",0); var u=T.put(0,"${P1(1)}","hand"); T.q=[0,0,undefined]; await T.us(u); return [T.zone(o), (S.P[0].lBarrier||0)>0 || !!S.P[0].lBarrier];`, r=>r[0]==="hand"&&r[1]===true);
T('002 シャイニング・クロック：アタックできない、リコレクトで能力を失う', `T.base(); ${RC} var o=T.put(1,T.V2,"signi",0), o2=T.put(1,T.V2,"signi",1); var u=T.put(0,"${P1(2)}","hand"); T.q=[[o],[o2]]; await T.us(u); return [cantAttack(o), fxLost(o2)];`, r=>r[0]&&r[1]);
T('004 追憶浸火：12000以下をバニッシュ', `T.base(); var o=T.put(1,T.V2,"signi",0); T.setPow(o,12000); var u=T.put(0,"${P1(4)}","hand"); T.q=[]; await T.us(u); return T.zone(o);`, r=>r==="ener");
T('005 クリアー・マインド：②デッキ下＋③3枚引く', `T.base(); var o=T.put(1,T.V2,"signi",0); var u=T.put(0,"${P1(5)}","hand"); var h=S.P[0].hand.length; T.q=[1,1,undefined]; await T.us(u); return [T.zone(o), S.P[0].hand.length-h];`, r=>r[0]==="deck"&&r[1]===3);
T('006 フローズン・ギア：ダウン', `T.base(); var o=T.put(1,T.V2,"signi",0); var u=T.put(0,"${P1(6)}","hand"); T.q=[[o]]; await T.us(u); return C(o).down;`, r=>r===true);
T('007 全力疾走：①【エナチャージ3】', `T.base(); var u=T.put(0,"${P1(7)}","hand"); T.q=[0,2]; await T.us(u); return S.P[0].ener.length;`, r=>r===3);
T('008 温故知新：10000以上をバニッシュ（未満は不可）', `T.base(); var o=T.put(1,T.V2,"signi",0), w=T.put(1,T.V1,"signi",1); var got=[]; var u=T.put(0,"${P1(8)}","hand"); T.q=[(p,sp)=>{ got=(sp.uids||[]).slice(); return [o]; }]; await T.us(u); return [T.zone(o), got.indexOf(w)<0];`, r=>r[0]==="ener"&&r[1]===true);
T('010 アビス・ノスタルジア：トラッシュのシグニを場に', `T.base(); var t=T.put(0,T.V2,"trash"); var u=T.put(0,"${P1(10)}","hand"); T.q=[]; await T.us(u); return T.zone(t);`, r=>r==="signi");
// ルリグ
T('011 月日の巫女：＜アーム＞がいれば捨てて《白》でアップ', `T.base("WHITE ALT HOPE","BLACK ALT DESIRE","${P1(11)}"); ${SG(51,0)}; T.hand(0,T.V1,1); T.ener(0,"WX24-D1-11",1); C(center(0)).down=true; T.q=[]; var ok=await T.auc(center(0),0,{u:center(0),p:0}); return [ok, C(center(0)).down, fxLost(center(0))];`, r=>r[0]===true&&r[1]===false&&r[2]===true);
T('012 花代・参：＜宝石＞がいれば《赤》《無》でガード不可', `T.base("RED ALT AMBITION","WHITE ALT HOPE","${P1(12)}"); ${SG(58,0)}; T.ener(0,"WX24-D2-11",2); T.q=[]; var ok=await T.auc(center(0),0,{u:center(0),p:0}); return [ok, modsOf(center(0),"noGuard").length];`, r=>r[0]===true&&r[1]===1);
T('013 ロストコード・ピルルク：＜電機＞が出たとき共通色のスペルを回収', `T.base("BLUE ALT APPLI","WHITE ALT HOPE","${P1(13)}"); var d=${SG(66,0)}; var sp=T.put(0,"${P1(71)}","trash"); T.q=[]; var ok=await T.auc(center(0),0,{u:d,p:0}); return [ok, T.zone(sp)];`, r=>r[0]===true&&r[1]==="hand");
T('014 讃型 緑姫：＜地獣＞+3000', `T.base("GREEN ALT WANNA","WHITE ALT HOPE","${P1(14)}"); var b=${SG(73,0)}; T.q=[]; await T.au(center(0),0,{p:0}); return power(b);`, r=>r===6000);
T('015 挟界の閻魔 ウリス：Lv2以下の＜悪魔＞がトラッシュされたら高レベル＜悪魔＞を場に', `T.base("BLACK ALT DESIRE","WHITE ALT HOPE","${P1(15)}"); var d=T.put(0,"${P1(79)}","trash"); var t=T.put(0,"${P1(83)}","trash"); S.phase="MAIN"; T.q=[]; await T.au(center(0),0,{u:d,p:0}); return T.zone(t);`, r=>r==="signi");
// アーツ
T('016 イノセント・フラッシュ：すべて能力を失い1体手札', `T.base(); var a=T.put(1,T.V2,"signi",0), b=T.put(1,T.V2,"signi",1); var u=T.put(0,"${P1(16)}","hand"); T.q=[[a]]; await T.us(u); return [T.zone(a), fxLost(b)];`, r=>r[0]==="hand"&&r[1]===true);
T('018 シャイニング・ソード：8000以下をトラッシュ', `T.base(); var o=T.put(1,T.V1,"signi",0); var u=T.put(0,"${P1(18)}","hand"); T.q=[]; await T.us(u); return T.zone(o);`, r=>r==="trash");
T('019 正拳突火：バニッシュ＋共通しない色のエナ3枚まで', `T.base(); var o=T.put(1,T.V2,"signi",0); for (var i=0;i<3;i++) T.put(1,"WX24-D2-11","ener"); var u=T.put(0,"${P1(19)}","hand"); T.q=[]; await T.us(u); return [T.zone(o), S.P[1].ener.length];`, r=>r[0]==="ener"&&r[1]<=1);
T('022 スノー・サークル：4枚引きランダム1枚捨てさせる', `T.base(); T.hand(1,T.V2,2); var u=T.put(0,"${P1(22)}","hand"); var h=S.P[0].hand.length; await T.us(u); return [S.P[0].hand.length-h, S.P[1].hand.length];`, r=>r[0]===4&&r[1]===1);
T('024 アイス・アロー：8000以下をデッキ下', `T.base(); var o=T.put(1,T.V1,"signi",0); var u=T.put(0,"${P1(24)}","hand"); T.q=[]; await T.us(u); return T.zone(o);`, r=>r==="deck");
T('025 欣喜雀躍：トラッシュをデッキに、3枚を手札かエナ', `T.base(); for (var i=0;i<3;i++) T.put(0,T.V1,"trash"); var u=T.put(0,"${P1(25)}","hand"); var h=S.P[0].hand.length; T.q=[]; await T.us(u); return [S.P[0].trash.length, S.P[0].hand.length-h+S.P[0].ener.length];`, r=>r[0]===0&&r[1]===3);
T('027 剣戟森森：12000以上のみ', `T.base(); var o=T.put(1,T.V2,"signi",0); T.setPow(o,12000); var w=T.put(1,T.V2,"signi",1); var got=[]; var u=T.put(0,"${P1(27)}","hand"); T.q=[(p,sp)=>{ got=(sp.uids||[]).slice(); return [o]; }]; await T.us(u); return [T.zone(o), got.indexOf(w)<0];`, r=>r[0]==="ener"&&r[1]===true);
T('028 イビル・プラン：トラッシュから3体まで場に', `T.base(); var t=[0,1,2].map(()=>T.put(0,T.V2,"trash")); var u=T.put(0,"${P1(28)}","hand"); T.q=[t]; await T.us(u); return t.filter(x=>T.zone(x)==="signi").length;`, r=>r===3);
T('030 ダーク・ソード：－10000', `T.base(); var o=T.put(1,T.V2,"signi",0); T.setPow(o,20000); var u=T.put(0,"${P1(30)}","hand"); T.q=[]; await T.us(u); return power(o);`, r=>r===10000);
T('031 プロフィット・エンハンス：1枚引き【エナチャージ1】＋リミットアッパー', `T.base(); var u=T.put(0,"${P1(31)}","hand"); var h=S.P[0].hand.length; await T.us(u); return [S.P[0].hand.length-h, S.P[0].ener.length, !!S.P[0].limitUpper];`, r=>r[0]===1&&r[1]===1&&r[2]);
T('033 スモーク・ストップ：ルリグはアタックできない', `T.base(); var u=T.put(0,"${P1(33)}","hand"); T.q=[]; await T.us(u); S.tp=1; return cantAttack(center(1));`, r=>r===true);
T('034 スリップ・ストップ：シグニはアタックできない', `T.base(); var o=T.put(1,T.V2,"signi",0); var u=T.put(0,"${P1(34)}","hand"); T.q=[]; await T.us(u); return cantAttack(o);`, r=>r===true);
T('035 クラス・ヒストリー：宣言クラスのシグニを手札かエナ', `T.base(); S.P[0].deck.push(mk("${P1(51)}",0)); S.P[0].deck.push(mk("${P1(52)}",0)); S.P[0].deck.push(mk("${P1(54)}",0)); var u=T.put(0,"${P1(35)}","hand"); var h=S.P[0].hand.length; T.q=[(p,sp)=>sp.k==="opt"?Math.max(0,sp.opts.indexOf("アーム")):window.__defAsk(p,sp)]; await T.us(u); return S.P[0].hand.length-h+S.P[0].ener.length;`, r=>r===3);
T('036 タマ・ほわいと：Lv2以下を2枚まで場に', `T.base(); S.P[0].deck.push(mk(T.V2,0)); S.P[0].deck.push(mk(T.V2,0)); var u=T.put(0,"${P1(36)}","lrig",0); T.q=[]; await T.en(u); return signiOf(0).length;`, r=>r===2);
T('038 緑姫・手腕：【エナチャージ2】して2枚まで手札', `T.base(); var u=T.put(0,"${P1(38)}","lrig",0); T.q=[]; await T.en(u); return S.P[0].hand.length;`, r=>r===2);
// シグニ
T('039 エナジェ：月日の巫女がいれば+3000と【シュート】', `T.base("WHITE ALT HOPE","BLACK ALT DESIRE","${P1(11)}"); var u=${SG(39,0)}; return [power(u), kwsOf(u).some(k=>k.kw==="シュート")];`, r=>r[0]===15000&&r[1]===true);
T('039 エナジェ：いなければ修正なし', `T.base(); var u=${SG(39,0)}; return [power(u), kwsOf(u).some(k=>k.kw==="シュート")];`, r=>r[0]===12000&&r[1]===false);
T('041 スフィンクス：相手ターン+3000', `T.base(); var u=${SG(41,0)}; S.tp=1; return power(u);`, r=>r===15000);
T('044 Vキューム：ピルルクがいなければ発動しない', `T.base(); var u=${SG(44,0)}; return await T.auc(u,0,{p:0});`, r=>r===false);
T('046 オサコ：他の＜地獣＞が出たとき【エナチャージ1】', `T.base(); var u=${SG(46,0)}; var b=${SG(73,1)}; var ok=await T.auc(u,0,{u:b,p:0}); return [ok, S.P[0].ener.length];`, r=>r[0]===true&&r[1]===1);
T('047 キャトミ：エナのレベル1シグニ2枚で10000以上をバニッシュ', `T.base(); var u=${SG(47,0)}; T.ener(0,T.V1,2); var o=T.put(1,T.V2,"signi",0); T.q=[]; await T.au(u,0,{p:0}); return [lvOf(R(T.V1)), T.zone(o)];`, r=>r[0]!==1 || r[1]==="ener");
T('048 アンナ・ミラージュ：シグニがバニッシュされたら対戦相手デッキ1枚', `T.base(); var u=${SG(48,0)}; var t=S.P[1].trash.length; await T.au(u,0,{u:u,p:0}); return S.P[1].trash.length-t;`, r=>r===1);
T('049 ブラックマンバ：アーツ1枚につき－1000', `T.base(); var u=${SG(49,0)}; for (var i=0;i<3;i++) T.put(0,"WX24-D1-05","ltrash"); var o=T.put(1,T.V2,"signi",0); T.q=[]; await T.au(u,0,{p:0}); return power(o);`, r=>r===7000);
T('050 ベル・クリケット：アタックフェイズ中正面－2000、10000以下は能力を失う', `T.base(); var u=${SG(50,0)}; var o=T.put(1,T.V2,"signi",2); S.phase="SIGNI"; var p=power(o); await T.au(u,0,{p:0}); return [p, fxLost(o)];`, r=>r[0]===8000&&r[1]===true);
T('051 ラウンド：アタック時+7000', `T.base(); var u=${SG(51,0)}; await T.au(u,0,{u:u,p:0}); return power(u);`, r=>r===10000);
T('052 シチシトー：他の＜アーム＞に【シュート】', `T.base(); var u=${SG(52,0)}; var v=${SG(51,1)}; T.q=[]; await T.au(u,0,{p:0}); return kwsOf(v).some(k=>k.kw==="シュート");`, r=>r===true);
T('053 アクロアイト：捨てていなければ発動しない', `T.base(); var u=${SG(53,0)}; return await T.auc(u,0,{p:0});`, r=>r===false);
T('055 ライジョー：他の＜アーム＞がいれば【シュート】', `T.base(); var u=${SG(55,0)}; var a=kwsOf(u).some(k=>k.kw==="シュート"); ${SG(51,1)}; return [a, kwsOf(u).some(k=>k.kw==="シュート")];`, r=>r[0]===false&&r[1]===true);
T('056 アルパカ：パワー10000以上で【シュート】', `T.base(); var u=${SG(56,0)}; var a=kwsOf(u).some(k=>k.kw==="シュート"); T.setPow(u,10000); return [a, kwsOf(u).some(k=>k.kw==="シュート")];`, r=>r[0]===false&&r[1]===true);
T('058 アメジスト：＜宝石＞を捨てて5000以下をバニッシュ', `T.base(); T.hand(0,"${P1(59)}",1); var o=T.put(1,T.V1,"signi",0); var u=${SG(58,0)}; T.q=[]; await T.en(u); return T.zone(o);`, r=>r==="ener");
T('060 Sイハンキ：スペルを捨てれば5000以下', `T.base(); T.hand(0,"${P1(71)}",1); var o=T.put(1,T.V1,"signi",0); T.setPow(o,5000); var u=${SG(60,0)}; T.q=[]; await T.en(u); return T.zone(o);`, r=>r==="ener");
T('060 Sイハンキ：スペル以外なら3000以下のみ', `T.base(); T.hand(0,T.V1,1); var o=T.put(1,T.V1,"signi",0); T.setPow(o,5000); var u=${SG(60,0)}; T.q=[]; await T.en(u); return T.zone(o);`, r=>r==="signi");
T('061 ヒスイ：《赤》＋＜宝石＞で10000以下をバニッシュ', `T.base(); T.ener(0,"WX24-D2-11",1); T.hand(0,"${P1(59)}",1); var o=T.put(1,T.V2,"signi",0); var u=${SG(61,0)}; T.q=[]; await T.en(u); return T.zone(o);`, r=>r==="ener");
T('063 フュール：他の＜悪魔＞をトラッシュして3000以下をバニッシュ', `T.base(); var d=${SG(79,1)}; var o=T.put(1,T.V1,"signi",0); T.setPow(o,3000); var u=${SG(63,0)}; T.q=[]; await T.en(u); return [T.zone(d), T.zone(o)];`, r=>r[0]==="trash"&&r[1]==="ener");
T('066 Sコアボード：一番上がスペルなら1枚引く', `T.base(); S.P[0].deck.push(mk("${P1(71)}",0)); var u=${SG(66,0)}; await T.en(u); return S.P[0].hand.length;`, r=>r===1);
T('067 フルカス：場からトラッシュされたら1枚引く', `T.base(); var u=${SG(67,0)}; await T.au(u,0,{u:u,p:0}); return S.P[0].hand.length;`, r=>r===1);
T('069 Sエーバー：スペル使用時ダウンして1枚引く', `T.base(); var u=${SG(69,0)}; T.q=[]; await T.au(u,0,{p:0}); return [C(u).down, S.P[0].hand.length];`, r=>r[0]===true&&r[1]===1);
T('072 ミャオ：《無》で【ランサー】', `T.base(); T.ener(0,T.V1,1); var u=${SG(72,0)}; T.q=[]; await T.en(u); return kwsOf(u).some(k=>k.kw==="ランサー");`, r=>r===true);
T('073 ベイア：すべての＜地獣＞+3000', `T.base(); var u=${SG(73,0)}; var v=${SG(72,1)}; await T.au(u,0,{p:0}); return [power(u), power(v)];`, r=>r[0]===6000&&r[1]===5000);
T('074 ジャボウ：エナに＜アーム＞があれば+5000', `T.base(); var u=${SG(74,0)}; var a=power(u); T.put(0,"${P1(51)}","ener"); return [a, power(u)];`, r=>r[0]===3000&&r[1]===8000);
T('075 ワオキツネザル：パワー10000以上で【エナチャージ1】', `T.base(); var u=${SG(75,0)}; var ok0=await T.auc(u,0,{p:0}); T.setPow(u,10000); var ok=await T.auc(u,0,{p:0}); return [ok0, ok, S.P[0].ener.length];`, r=>r[0]===false&&r[1]===true&&r[2]===1);
T('076 プレーリードッグ：他の＜地獣＞+3000', `T.base(); var v=${SG(72,1)}; var u=${SG(76,0)}; T.q=[]; await T.en(u); return power(v);`, r=>r===5000);
T('078 獣拳：＜地獣＞+5000', `T.base(); var v=${SG(72,0)}; var u=T.put(0,"${P1(78)}","hand"); T.q=[]; await T.us(u); return power(v);`, r=>r===7000);
T('080 ラウム：場からトラッシュされたら－2000', `T.base(); var u=${SG(80,0)}; var o=T.put(1,T.V2,"signi",0); T.q=[]; await T.au(u,0,{u:u,p:0}); return power(o);`, r=>r===8000);
T('081 マレーバク：パワー5000以上で－2000、10000以上で代わり', `T.base(); var u=${SG(81,0)}; T.setPow(u,5000); var o=T.put(1,T.V2,"signi",0); T.q=[]; await T.au(u,0,{u:u,p:0}); return power(o);`, r=>r===8000);
T('082 モリガ：《黒》＋他の＜悪魔＞で－8000', `T.base(); T.ener(0,"WX24-D5-11",1); ${SG(79,1)}; var o=T.put(1,T.V2,"signi",0); T.setPow(o,20000); var u=${SG(82,0)}; T.q=[]; await T.en(u); return power(o);`, r=>r===12000);
T('083 ブネ：《黒》《ダウン》でトラッシュの＜悪魔＞を場に', `T.base(); var u=${SG(83,0)}; T.ener(0,"WX24-D5-11",1); var t=T.put(0,"${P1(79)}","trash"); T.q=[]; await T.ac(u,0); return T.zone(t);`, r=>r==="signi");
T('085 デビル・サモン：レベルの異なる＜悪魔＞2枚を場に', `T.base(); var a=T.put(0,"${P1(79)}","trash"), b=T.put(0,"${P1(83)}","trash"); var u=T.put(0,"${P1(85)}","hand"); T.q=[[a,b]]; await T.us(u); return [T.zone(a), T.zone(b)];`, r=>r[0]==="signi"&&r[1]==="signi");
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
