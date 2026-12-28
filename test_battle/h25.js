const { chromium } = require('playwright');
const fs = require('fs');
const HARN = fs.readFileSync(__dirname + '/harness.js', 'utf8') + '\n' + fs.readFileSync(__dirname + '/verify/hx.js', 'utf8');
const tests = [];
const T = (name, fn, chk) => tests.push({ name, fn, chk });
const B = 'BLUE ALT APPLI', G = 'GREEN ALT WANNA', K = 'BLACK ALT DESIRE', W = 'WHITE ALT HOPE', R = 'RED ALT AMBITION';
const D3 = n => 'WX24-D3-' + String(n).padStart(2, '0'), D4 = n => 'WX24-D4-' + String(n).padStart(2, '0'), D5 = n => 'WX24-D5-' + String(n).padStart(2, '0');







const D=n=>'WXDi-P06-'+String(n).padStart(3,'0');
const SG=(n,z)=>`T.put(0,"${D(n)}","signi",${z})`;
T('006 Garden of Singularity：1枚引く', `T.base(); var u=T.put(0,"${D(6)}","hand"); var h=S.P[0].hand.length; await T.us(u); return S.P[0].hand.length-h;`, r=>r===1);
T('008 DJ.LOVIT：ターン終了時対戦相手のエナ1枚トラッシュ', `T.base("RED ALT AMBITION","WHITE ALT HOPE","${D(8)}"); T.ener(1,T.V1,3); T.q=[]; await T.au(center(0),0,{p:0}); return S.P[1].ener.length;`, r=>r===2);
T('013 狂騒の閻魔 ウリス：【出】黒シグニ2枚回収', `T.base("BLACK ALT DESIRE","WHITE ALT HOPE","${D(13)}"); var a=T.put(0,"WX24-D5-11","trash"), b=T.put(0,"WX24-D5-11","trash"); T.q=[[a,b]]; await T.en(center(0)); return [T.zone(a),T.zone(b)];`, r=>r[0]==="hand"&&r[1]==="hand");
T('025 花代・桜：5000以下バニッシュ＋【エナチャージ1】', `T.base(); var o=T.put(1,T.V1,"signi",0); var u=T.put(0,"${D(25)}","lrig",0); T.q=[]; await T.en(u); return [T.zone(o), S.P[0].ener.length];`, r=>r[0]==="ener"&&r[1]===1);
T('026 花代・柘榴：12000以下をバニッシュ', `T.base(); var o=T.put(1,T.V2,"signi",0); T.setPow(o,12000); var u=T.put(0,"${D(26)}","lrig",0); T.q=[(p,sp)=>sp.k==="yn"?false:window.__defAsk(p,sp)]; await T.en(u); return T.zone(o);`, r=>r==="ener");
T('028 緑姫・雨槍：レベル2以下に【ランサー】', `T.base(); var s=T.put(0,T.V2,"signi",0); var u=T.put(0,"${D(28)}","lrig",0); T.q=[]; await T.en(u); return kwsOf(s).some(k=>k.kw==="ランサー");`, r=>r===true);
T('030 緑姫・修復：ライフ+1', `T.base(); var l=S.P[0].life.length; var u=T.put(0,"${D(30)}","lrig",0); T.q=[(p,sp)=>sp.k==="yn"?false:window.__defAsk(p,sp)]; await T.en(u); return S.P[0].life.length-l;`, r=>r===1);
T('037 エルドラ//メモリア：手札2枚につき+1000', `T.base(); var u=${SG(37,0)}; T.hand(0,T.V1,4); return power(u);`, r=>r===12000);
T('040 凶天姫 タマ//メモリア：トラッシュ10枚で+3000と【シャドウ】', `T.base(); var u=${SG(40,0)}; for (var i=0;i<10;i++) T.put(0,T.V1,"trash"); return [power(u), kwsOf(u).some(k=>k.kw==="シャドウ")];`, r=>r[0]===13000&&r[1]===true);
T('043 マルティエル：トラッシュ1枚をデッキ下', `T.base(); var t=T.put(1,T.V1,"trash"); var u=${SG(43,0)}; T.q=[]; await T.en(u); return T.zone(t);`, r=>r==="deck");
T('045 ユキ//メモリア①：能力を失う', `T.base(); var o=T.put(1,T.V2,"signi",0); var u=${SG(45,0)}; T.q=[0]; await T.en(u); return fxLost(o);`, r=>r===true);
T('046 聖将 ラウンド：ライフ2枚以下で+4000', `T.base(); var u=${SG(46,0)}; var a=power(u); S.P[0].life.length=2; return [a, power(u)];`, r=>r[0]===8000&&r[1]===12000);
T('049 ミカガミ：ルリグアタック時ダウンして1枚引く', `T.base(); var u=${SG(49,0)}; T.q=[]; await T.au(u,0,{u:center(0),p:0}); return [C(u).down, S.P[0].hand.length];`, r=>r[0]===true&&r[1]===1);
T('051 イモコ：他のシグニ1体につき+1000', `T.base(); var u=${SG(51,0)}; T.put(0,T.V2,"signi",1); T.put(0,T.V2,"signi",2); return power(u);`, r=>r===5000);
T('060 サニエル：トラッシュ＜天使＞10枚で1枚引く', `T.base(); var u=${SG(60,0)}; for (var i=0;i<10;i++) T.put(0,"WX24-P2-059","trash"); var ok=await T.auc(u,0,{p:0}); return [ok, S.P[0].hand.length];`, r=>r[0]===true&&r[1]===1);
T('061 ソウイ//メモリア：2枚捨てて2枚引く', `T.base(); T.hand(0,T.V1,2); var u=${SG(61,0)}; T.q=[(p,sp)=>sp.uids?sp.uids.slice(0,2):window.__defAsk(p,sp)]; await T.en(u); return S.P[0].hand.length;`, r=>r===2);
T('064 デルフィヌス：一番上がレベル1なら1枚引く', `T.base(); var u=${SG(64,0)}; S.P[0].deck.push(mk(T.V1,0)); await T.au(u,0,{p:0}); return S.P[0].hand.length;`, r=>r===1);
T('067 オカトトキ：エナ6枚以上で+5000', `T.base(); var u=${SG(67,0)}; var a=power(u); T.ener(0,T.V1,6); return [a, power(u)];`, r=>r[0]===5000&&r[1]===10000);
T('075 アイヤイ//メモリア：エナから場に', `T.base(); var u=${SG(75,0)}; var e=T.put(0,T.V2,"ener"); T.q=[]; await T.ac(u,0); return T.zone(e);`, r=>r==="signi");
T('079 ハナレ//メモリア：《ダウン》で－1000（トラッシュ15枚で－3000）', `T.base(); var u=${SG(79,0)}; var o=T.put(1,T.V2,"signi",0); T.q=[]; await T.ac(u,0); return power(o);`, r=>r===9000);
T('080 Jヨシツキ：トラッシュにスペルで+4000', `T.base(); var u=${SG(80,0)}; var a=power(u); T.put(0,"${D(85)}","trash"); return [a, power(u)];`, r=>r[0]===3000&&r[1]===7000);
T('085 ワンス・サルベージ：トラッシュから場に', `T.base(); var t=T.put(0,T.V2,"trash"); var u=T.put(0,"${D(85)}","hand"); T.q=[]; await T.us(u); return T.zone(t);`, r=>r==="signi");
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
