const { chromium } = require('playwright');
const fs = require('fs');
const HARN = fs.readFileSync(__dirname + '/harness.js', 'utf8') + '\n' + fs.readFileSync(__dirname + '/verify/hx.js', 'utf8');
const tests = [];
const T = (name, fn, chk) => tests.push({ name, fn, chk });
const B = 'BLUE ALT APPLI', G = 'GREEN ALT WANNA', K = 'BLACK ALT DESIRE', W = 'WHITE ALT HOPE', R = 'RED ALT AMBITION';
const D3 = n => 'WX24-D3-' + String(n).padStart(2, '0'), D4 = n => 'WX24-D4-' + String(n).padStart(2, '0'), D5 = n => 'WX24-D5-' + String(n).padStart(2, '0');







const D=n=>'WXDi-P02-'+String(n).padStart(3,'0');
const SG=(n,z)=>`T.put(0,"${D(n)}","signi",${z})`;
const NO=`var NO=(p,sp)=>sp.k==="yn"?false:sp.k==="opt"?0:window.__defAsk(p,sp);`;
T('010 ヒラナ*ステージ：Lv2以下をバニッシュ', `T.base(); var o=T.put(1,T.V2,"signi",0); var u=T.put(0,"${D(10)}","lrig",0); T.q=[]; await T.en(u); return T.zone(o);`, r=>r==="ener");
T('013 ヒラナ*パワーオン：2枚引く＋バニッシュ', `T.base(); var o=T.put(1,T.V2,"signi",0); T.setPow(o,30000); var u=T.put(0,"${D(13)}","lrig",0); ${NO} T.q=[NO,NO,NO]; await T.en(u); return [S.P[0].hand.length+S.P[0].ener.length, T.zone(o)];`, r=>r[0]===2&&r[1]==="ener");
T('019 MC.LION-DISRESPECT：アタックできない', `T.base(); var o=T.put(1,T.V2,"signi",0); var u=T.put(0,"${D(19)}","lrig",0); ${NO} T.q=[NO,NO]; await T.en(u); return cantAttack(o);`, r=>r===true);
T('024 タマゴ=ダブルストローク：2枚引く', `T.base(); var u=T.put(0,"${D(24)}","lrig",0); await T.en(u); return S.P[0].hand.length;`, r=>r===2);
T('025 タマゴ=ビーティング：Lv1をデッキ下', `T.base(); var o=T.put(1,T.V1,"signi",0); var u=T.put(0,"${D(25)}","lrig",0); T.q=[]; await T.en(u); return T.zone(o);`, r=>r==="deck");
T('027 タマゴ=ドラムロール：すべてダウン', `T.base(); var a=T.put(1,T.V2,"signi",0), b=T.put(1,T.V2,"signi",1); var u=T.put(0,"${D(27)}","lrig",0); await T.en(u); return [C(a).down, C(b).down];`, r=>r[0]&&r[1]);
T('032 ムジカ//パワームーブ：－8000', `T.base(); var o=T.put(1,T.V2,"signi",0); T.setPow(o,20000); var u=T.put(0,"${D(32)}","lrig",0); T.q=[]; await T.en(u); return power(o);`, r=>r===12000);
T('033 ムジカ//スプリット：－10000', `T.base(); var o=T.put(1,T.V2,"signi",0); T.setPow(o,20000); var u=T.put(0,"${D(33)}","lrig",0); ${NO} T.q=[[o],NO,NO]; await T.en(u); return power(o);`, r=>r===10000);
T('037 ダッキ：ライフがクラッシュされたら1枚引く', `T.base(); var u=${SG(37,0)}; await T.au(u,0,{p:0}); return S.P[0].hand.length;`, r=>r===1);
T('039 バッファロー：他の＜地獣＞が出たら両方+4000', `T.base(); var u=${SG(39,0)}; var v=T.put(0,"WX24-P1-072","signi",1); await T.au(u,0,{u:v,p:0}); return [power(u), power(v)];`, r=>r[0]===16000&&r[1]===6000);
T('040 アマビエ：＜天使＞3体で1枚引く', `T.base(); var u=${SG(40,0)}; T.put(0,"WX24-P2-059","signi",1); T.put(0,"WX24-P2-059","signi",2); var ok=await T.auc(u,0,{p:0}); return [ok, S.P[0].hand.length];`, r=>r[0]===true&&r[1]===1);
T('047 ペレ：《無》《ダウン》で他の＜天使＞を手札', `T.base(); var u=${SG(47,0)}; T.ener(0,T.V1,1); var v=T.put(0,"WX24-P2-059","signi",1); T.q=[]; await T.ac(u,0); return T.zone(v);`, r=>r==="hand");
T('048 コギツネマル：他のシグニがいれば+4000', `T.base(); var u=${SG(48,0)}; var a=power(u); T.put(0,T.V2,"signi",1); return [a, power(u)];`, r=>r[0]===3000&&r[1]===7000);
T('049 トトリサ：対戦相手のシグニが場からトラッシュで【エナチャージ1】', `T.base(); var u=${SG(49,0)}; await T.au(u,0,{u:T.put(1,T.V1,"trash"),p:1}); return S.P[0].ener.length;`, r=>r===1);
T('054 ホワイトベタ：相手ターン手札4枚以上で+2000と【シャドウ】', `T.base(); var u=${SG(54,0)}; T.hand(0,T.V1,4); S.tp=1; return [power(u), kwsOf(u).some(k=>k.kw==="シャドウ")];`, r=>r[0]===12000&&r[1]);
T('057 ゼパル：他の赤をトラッシュして3000以下をバニッシュ', `T.base(); T.put(0,"WX24-D2-11","signi",1); var o=T.put(1,T.V1,"signi",0); T.setPow(o,3000); var u=${SG(57,0)}; T.q=[]; await T.en(u); return T.zone(o);`, r=>r==="ener");
T('060 Sトーブ：トラッシュにスペルで+3000', `T.base(); var u=${SG(60,0)}; var a=power(u); T.put(0,"${D(80)}","trash"); return [a, power(u)];`, r=>r[0]===7000&&r[1]===10000);
T('062 ブーディカ：中央で+5000', `T.base(); var u=${SG(62,1)}; return power(u);`, r=>r===15000);
T('063 騒音の調和：Lv3の赤に【ダブルクラッシュ】', `T.base(); var s=T.put(0,"WX25-P1-078","signi",0); var u=T.put(0,"${D(63)}","hand"); T.q=[]; await T.us(u); return kwsOf(s).some(k=>k.kw==="ダブルクラッシュ");`, r=>r===true);
T('066 チンアナゴ：手札4枚以上で+4000', `T.base(); var u=${SG(66,0)}; var a=power(u); T.hand(0,T.V1,4); return [a, power(u)];`, r=>r[0]===3000&&r[1]===7000);
T('067 ガギエル：【出】1枚引き1枚捨て', `T.base(); var u=${SG(67,0)}; T.q=[]; await T.en(u); return [S.P[0].hand.length, S.P[0].trash.length];`, r=>r[0]===0&&r[1]===1);
T('071 SPINNING HARMONY：凍結＋1枚引く', `T.base(); var o=T.put(1,T.V2,"signi",0); var u=T.put(0,"${D(71)}","hand"); var h=S.P[0].hand.length; T.q=[]; await T.us(u); return [!!C(o).frozen, S.P[0].hand.length-h];`, r=>r[0]&&r[1]===1);
T('076 ドクゼリ：自身トラッシュでバニッシュ', `T.base(); var u=${SG(76,0)}; T.ener(0,"WX24-D4-11",1); T.ener(0,"WX24-D5-11",1); T.ener(0,T.V1,1); var o=T.put(1,T.V2,"signi",0); T.setPow(o,30000); T.q=[]; await T.ac(u,0); return [T.zone(u), T.zone(o)];`, r=>r[0]==="trash"&&r[1]==="ener");
T('080 連奏：【エナチャージ3】', `T.base(); var u=T.put(0,"${D(80)}","hand"); await T.us(u); return S.P[0].ener.length;`, r=>r===3);
T('084 エレボス：すべて－1000', `T.base(); var a=T.put(1,T.V2,"signi",0); var u=${SG(84,0)}; await T.en(u); return power(a);`, r=>r===9000);
T('087 トゥカナ：《無》《無》で－8000', `T.base(); T.ener(0,T.V1,2); var o=T.put(1,T.V2,"signi",0); T.setPow(o,20000); var u=${SG(87,0)}; T.q=[]; await T.en(u); return power(o);`, r=>r===12000);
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
