const { chromium } = require('playwright');
const fs = require('fs');
const HARN = fs.readFileSync(__dirname + '/harness.js', 'utf8') + '\n' + fs.readFileSync(__dirname + '/verify/hx.js', 'utf8');
const tests = [];
const T = (name, fn, chk) => tests.push({ name, fn, chk });
const B = 'BLUE ALT APPLI', G = 'GREEN ALT WANNA', K = 'BLACK ALT DESIRE', W = 'WHITE ALT HOPE', R = 'RED ALT AMBITION';
const D3 = n => 'WX24-D3-' + String(n).padStart(2, '0'), D4 = n => 'WX24-D4-' + String(n).padStart(2, '0'), D5 = n => 'WX24-D5-' + String(n).padStart(2, '0');







const C1=n=>'WXDi-CP01-'+String(n).padStart(3,'0');
const SG=(n,z)=>`T.put(0,"${C1(n)}","signi",${z})`;
// ルリグ
T('005 リゼ：【出】コラボライバー2人を呼ぶ', `T.base("WHITE ALT HOPE","BLACK ALT DESIRE","${C1(5)}"); var n0=S.P[0].livers||0; T.q=[]; await T.en(center(0)); return (S.P[0].livers||0)-n0;`, r=>r===2);
T('006 アンジュ：コラボで12000以下を手札', `T.base("WHITE ALT HOPE","BLACK ALT DESIRE","${C1(6)}"); S.P[0].livers=2; T.ener(0,T.V1,1); var o=T.put(1,T.V2,"signi",0); T.setPow(o,12000); T.q=[]; await T.ac(center(0),0); return [T.zone(o), S.P[0].livers];`, r=>r[0]==="hand"&&r[1]===1);
T('007 とこ：コラボで－8000', `T.base("BLACK ALT DESIRE","WHITE ALT HOPE","${C1(7)}"); S.P[0].livers=1; var o=T.put(1,T.V2,"signi",0); T.setPow(o,20000); T.q=[]; await T.ac(center(0),0); return power(o);`, r=>r===12000);
T('008 月ノ美兎：コラボでトラッシュの黒シグニを場に', `T.base("BLACK ALT DESIRE","WHITE ALT HOPE","${C1(8)}"); S.P[0].livers=1; var t=T.put(0,"WX24-D5-11","trash"); T.q=[]; await T.ac(center(0),0); return T.zone(t);`, r=>r==="signi");
T('008 月ノ美兎：ライバーがいなければ起動できない', `T.base("BLACK ALT DESIRE","WHITE ALT HOPE","${C1(8)}"); S.P[0].livers=0; var a=actsOf(center(0))[0]; var ok=!a.cond || a.cond(ctxFor(center(0))); return ok;`, r=>r===false);
// アシスト
T('012 リゼ【剣】：10000以下を手札', `T.base(); var o=T.put(1,T.V2,"signi",0); var u=T.put(0,"${C1(12)}","lrig",0); T.q=[]; await T.en(u); return T.zone(o);`, r=>r==="hand");
T('013 リゼ【氷壁】：2体アタックできない', `T.base(); var a=T.put(1,T.V2,"signi",0), b=T.put(1,T.V2,"signi",1); var u=T.put(0,"${C1(13)}","lrig",0); T.q=[[a,b]]; await T.en(u); return [cantAttack(a), cantAttack(b)];`, r=>r[0]&&r[1]);
T('015 アンジュ【錬金】：Lv2以上をトラッシュ、相手はより低いレベルを場に', `T.base(); var o=T.put(1,T.V2,"signi",0); S.P[1].deck.push(mk(T.V1,1)); var u=T.put(0,"${C1(15)}","lrig",0); T.q=[]; await T.en(u); return [T.zone(o), signiOf(1).length];`, r=>r[0]==="trash"&&r[1]===1);
T('016 とこ【棍】：－2000＋トラッシュのシグニ回収', `T.base(); var o=T.put(1,T.V2,"signi",0); var t=T.put(0,T.V2,"trash"); var u=T.put(0,"${C1(16)}","lrig",0); T.q=[]; await T.en(u); return [power(o), T.zone(t)];`, r=>r[0]===8000&&r[1]==="hand");
T('018 美兎【斧】：レベル2以下をバニッシュ', `T.base(); var o=T.put(1,T.V2,"signi",0); var u=T.put(0,"${C1(18)}","lrig",0); T.q=[]; await T.en(u); return T.zone(o);`, r=>r==="ener");
T('021 美兎【永遠】：トラッシュをデッキに戻し16枚トラッシュ', `T.base(); var u=T.put(0,"${C1(21)}","lrig",0); T.q=[(p,sp)=>sp.k==="order"||sp.k==="opt"?0:window.__defAsk(p,sp), []]; await T.en(u); return S.P[0].trash.length>=14;`, r=>r===true);
T('022 美兎【殴打】：レベル1をバニッシュ', `T.base(); var o=T.put(1,T.V1,"signi",0); var u=T.put(0,"${C1(22)}","lrig",0); T.q=[]; await T.en(u); return T.zone(o);`, r=>r==="ener");
// シグニ
T('025 椎名唯華：ダウン中は＜バーチャル＞+3000', `T.base(); var u=${SG(25,0)}; var v=${SG(33,1)}; var a=power(v); C(u).down=true; return [a, power(v)];`, r=>r[0]===2000&&r[1]===5000);
T('029 笹木咲：自ターンにトラッシュ＜バーチャル＞5枚につき+1000', `T.base(); var u=${SG(29,0)}; for (var i=0;i<10;i++) T.put(0,"${C1(33)}","trash"); return power(u);`, r=>r===12000);
T('030 鷹宮リオン：他の＜バーチャル＞1体につき－3000', `T.base(); var u=${SG(30,0)}; ${SG(33,1)}; ${SG(34,2)}; var o=T.put(1,T.V2,"signi",0); T.q=[]; await T.au(u,0,{p:0}); return power(o);`, r=>r===4000);
T('034 空星きらめ：相手ターン他の＜バーチャル＞がいれば+2000と【シャドウ(レベル1)】', `T.base(); var u=${SG(34,0)}; ${SG(33,1)}; S.tp=1; var o=T.put(1,T.V1,"signi",0), o2=T.put(1,T.V2,"signi",1); return [power(u), canTarget(o,u), canTarget(o2,u)];`, r=>r[0]===5000&&r[1]===false&&r[2]===true);
T('035 朝日南アカネ：相手ターンすべての＜バーチャル＞+2000', `T.base(); var u=${SG(35,0)}; var v=${SG(33,1)}; S.tp=1; return power(v);`, r=>r===4000);
T('037 鈴鹿詩子：レベル1の＜バーチャル＞がいれば+5000', `T.base(); var u=${SG(37,0)}; var a=power(u); ${SG(33,1)}; return [a, power(u)];`, r=>r[0]===5000&&r[1]===10000);
T('039 東堂コハク：《白》で他の＜バーチャル＞がいればレベル1を手札', `T.base(); ${SG(33,1)}; T.ener(0,"WX24-D1-11",1); var o=T.put(1,T.V1,"signi",0); var u=${SG(39,0)}; T.q=[]; await T.en(u); return T.zone(o);`, r=>r==="hand");
T('041 フィナーナ 竜宮：他の＜バーチャル＞がいればガードに追加《無》', `T.base(); var u=${SG(41,0)}; ${SG(33,1)}; return !!fxDef(u).cont;`, r=>r===true);
T('043 でびでび・でびる：《黒》で－2000（リオンがいれば－5000）', `T.base(); T.ener(0,"WX24-D5-11",2); var o=T.put(1,T.V2,"signi",0); var u=${SG(43,0)}; T.q=[]; await T.en(u); var a=power(o); ${SG(30,1)}; var o2=T.put(1,T.V2,"signi",1); var u2=${SG(43,2)}; T.q=[[o2]]; await T.en(u2); return [a, (10000-power(o))+(10000-power(o2))];`, r=>r[0]===8000&&r[1]===7000);
T('044 北小路ヒスイ：他の＜バーチャル＞がいればデッキ2枚', `T.base(); var u=${SG(44,0)}; ${SG(33,1)}; var ok=await T.auc(u,0,{u:u,p:0}); return [ok, S.P[1].trash.length];`, r=>r[0]===true&&r[1]===2);
T('046 海妹四葉：＜バーチャル＞をデッキ下にして+4000', `T.base(); T.put(0,"${C1(33)}","trash"); var u=${SG(46,0)}; T.q=[]; await T.en(u); return power(u);`, r=>r===7000);
T('047 先斗寧：《無》で－3000', `T.base(); T.ener(0,T.V1,1); var o=T.put(1,T.V2,"signi",0); var u=${SG(47,0)}; T.q=[]; await T.en(u); return power(o);`, r=>r===7000);
T('049 ペトラ グリン：＜バーチャル＞3枚なら+4000', `T.base(); for (var i=0;i<3;i++) S.P[0].deck.push(mk("${C1(33)}",0)); var u=${SG(49,0)}; await T.en(u); return power(u);`, r=>r===12000);
T('051 セレン 龍月：《黒》で－8000', `T.base(); T.ener(0,"WX24-D5-11",1); var o=T.put(1,T.V2,"signi",0); T.setPow(o,20000); var u=${SG(51,0)}; T.q=[]; await T.en(u); return power(o);`, r=>r===12000);
T('053 ホワイトヘブン：トラッシュと手札に戻す', `T.base(); var a=T.put(1,T.V2,"signi",0), b=T.put(1,T.V2,"signi",1); var u=T.put(0,"${C1(53)}","hand"); T.q=[[a],[b]]; await T.us(u); return [T.zone(a), T.zone(b)];`, r=>r[0]==="trash"&&r[1]==="hand");
T('054 DEATH DECK：－12000', `T.base(); var o=T.put(1,T.V2,"signi",0); T.setPow(o,20000); var u=T.put(0,"${C1(54)}","hand"); T.q=[]; await T.us(u); return power(o);`, r=>r===8000);
T('055 ゼノ・クラスタ①：1枚引く', `T.base(); var u=T.put(0,"${C1(55)}","hand"); var h=S.P[0].hand.length; T.q=[0]; await T.us(u); return S.P[0].hand.length-h;`, r=>r===1);
T('068 フレン・スラッシュ：手札に戻す', `T.base(); var o=T.put(1,T.V2,"signi",0); var u=T.put(0,"${C1(68)}","hand"); T.q=[]; await T.us(u); return T.zone(o);`, r=>r==="hand");
T('069 ラトナ・プティ：《ダウン》で－1000（3体以上で－2000）', `T.base(); var u=${SG(69,0)}; var o=T.put(1,T.V2,"signi",0); T.q=[]; await T.ac(u,0); return power(o);`, r=>r===9000);
T('070 葉加瀬冬雪：【出】－1000', `T.base(); var o=T.put(1,T.V2,"signi",0); var u=${SG(70,0)}; T.q=[]; await T.en(u); return power(o);`, r=>r===9000);
T('071 郡道美玲：《黒》でレベル1の＜バーチャル＞を場に', `T.base(); T.ener(0,"WX24-D5-11",1); var t=T.put(0,"${C1(33)}","trash"); var u=${SG(71,0)}; T.q=[]; await T.en(u); return T.zone(t);`, r=>r==="signi");
T('072 夜見れな：＜バーチャル＞1体につきすべて－1000', `T.base(); var u=${SG(72,0)}; ${SG(33,1)}; var o=T.put(1,T.V2,"signi",0); await T.au(u,0,{u:u,p:0}); return power(o);`, r=>r===8000);
T('073 ダークネス・イーター：－12000', `T.base(); var o=T.put(1,T.V2,"signi",0); T.setPow(o,20000); var u=T.put(0,"${C1(73)}","hand"); T.q=[]; await T.us(u); return power(o);`, r=>r===8000);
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
