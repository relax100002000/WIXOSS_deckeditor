const { chromium } = require('playwright');
const fs = require('fs');
const HARN = fs.readFileSync(__dirname + '/harness.js', 'utf8');
const tests = [];
const T = (name, fn, chk) => tests.push({ name, fn, chk });
const B = 'BLUE ALT APPLI', G = 'GREEN ALT WANNA', K = 'BLACK ALT DESIRE', W = 'WHITE ALT HOPE', R = 'RED ALT AMBITION';
const D3 = n => 'WX24-D3-' + String(n).padStart(2, '0'), D4 = n => 'WX24-D4-' + String(n).padStart(2, '0'), D5 = n => 'WX24-D5-' + String(n).padStart(2, '0');







const A='ANCIENT SURPRISE', BK='BLACK ALT DESIRE';
const p=n=>'WXDi-P05-'+String(n).padStart(3,'0');
const base=`T.start("${A}","${BK}"); T.lrig(0,"WXDi-D01-004"); T.lrig(1,"WX24-D5-04");`;
T('ハスターリク：アタックフェイズ開始時、手札も《無》も無ければバニッシュ', `${base} var s=T.put(1,"WX24-D5-15","signi",1); S.P[1].hastur=[1]; S.P[1].hand.slice().forEach(u=>moveTo(u,{p:1,zone:"trash"})); S.P[1].ener=[]; await T.phase("ARTS1"); return T.zone(s);`, r => r !== 'signi');
T('ハスターリク：対戦相手が手札を捨てればバニッシュされない', `${base} var s=T.put(1,"WX24-D5-15","signi",1); S.P[1].hastur=[1]; T.hand(1,"WX24-D5-11",1); T.q=[0]; await T.phase("ARTS1"); return T.zone(s);`, r => r === 'signi');
T('ずばばー：場に3体なら2体に、このターン3体目は出せない', `T.start("${BK}","${A}"); T.lrig(0,"WX24-D5-04"); T.lrig(1,"WXDi-D01-004"); [0,1,2].forEach(z=>T.put(0,"WX24-D5-15","signi",z)); var y=T.put(1,"${p(24)}","ldeck"); await T.run(1, async()=>{ await FX["ゆかゆか☆ずばばー"].enter[0](ctxFor(y)); }); var n=signiOf(0).length; var z=[0,1,2].find(i=>!S.P[0].signi[i].length); return [n, typeof canPlaySigni(0, T.hand(0,"WX24-D5-11")[0], z)];`, r => r[0] === 2 && r[1] === 'string');
T('まほまほ☆べーん：パワー10000以下はアタックできない（あとから出ても）', `T.start("${BK}","${A}"); T.lrig(0,"WX24-D5-04"); T.lrig(1,"WXDi-D01-004"); var m=T.put(1,"${p(31)}","ldeck"); await T.run(1, async()=>{ await FX["まほまほ☆べーん"].enter[0](ctxFor(m)); }); var s=T.put(0,"WX24-D5-15","signi",0); return cantAttack(s);`, r => r === true);
T('ずばーん：手札を1枚捨てないかぎりアタックできない', `T.start("${BK}","${A}"); T.lrig(0,"WX24-D5-04"); T.lrig(1,"WXDi-D01-004"); var s=T.put(0,"WX24-D5-15","signi",0); var y=T.put(1,"${p(22)}","ldeck"); await T.run(1, async()=>{ await FX["ゆかゆか☆ずばーん"].enter(ctxFor(y)); }); S.P[0].hand.slice().forEach(u=>moveTo(u,{p:0,zone:"trash"})); S.phase="SIGNI"; var ok=await payAtkTax(s); T.hand(0,"WX24-D5-11",1); var ok2=await payAtkTax(s); return [ok, ok2, S.P[0].hand.length];`, r => r[0] === false && r[1] === true && r[2] === 0);
T('ヒラナ：ゲーム1の起動、ターン終了時に手札とエナをトラッシュ', `${base} var h=T.put(0,"${p(7)}","lrig",1); await T.act(h,0); var hn=S.P[0].hand.length; await T.phase("END"); return [hn>0, S.P[0].hand.length, S.P[0].ener.length];`, r => r[0] && r[1] === 0 && r[2] === 0);
T('VJ.WOLF ALT：このターン、エナゾーンのカードはマルチエナ', `${base} var w=T.put(0,"${p(8)}","lrig",1); T.ener(0,"WX24-D5-11",1); await T.act(w,1); return canAfford(0,{"緑":1});`, r => r === true);
T('H2O：対戦相手のターン、相手の効果で離れる代わりに下をトラッシュ', `T.start("${BK}","${A}"); T.lrig(0,"WX24-D5-04"); T.lrig(1,"WXDi-D01-004"); var b=T.put(1,"WX24-D5-15","signi",0); var h=T.put(1,"${p(38)}","signi",0); var src=T.put(0,"WX24-D5-15","signi",2); await T.run(0, async()=>{ S.fxSrc=src; FXL.bounce(h); S.fxSrc=null; }); return [T.zone(h), T.zone(b)];`, r => r[0] === 'signi' && r[1] === 'trash');
T('ビッグフット：上のシグニ+1000', `${base} var b=T.put(0,"${p(50)}","signi",0); var t=T.put(0,"WX24-D5-15","signi",0); return T.pw(t)-parseInt(CR(t)[POWER],10);`, r => r === 1000);
T('世紀末の爆走：赤のシグニの下に置き、アタックフェイズ開始時エナチャージ', `${base} var r=T.put(0,"WXDi-P05-034","signi",0); var s=T.hand(0,"${p(60)}")[0]; await T.use(0,s); var z=T.zone(s); var e=S.P[0].ener.length; await T.phase("ARTS1"); return [z, S.P[0].ener.length-e, T.pw(r)];`, r => r[0] === 'signi' && r[1] === 1 && r[2] === 10000);
T('カエサル：正面のパワー5000以下なら【アサシン】', `${base} for(var i=0;i<7;i++) T.put(0,"WX24-D5-11","trash"); var k=T.put(0,"${p(81)}","signi",0); T.ener(0,"WX24-D5-15",1); var f=T.put(1,"WX24-D5-11","signi",2); await T.run(0, async()=>{ await resolveEnter(k,0); }); var a1=hasAssassin(k); FXL.pow(f,10000,1); return [a1, hasAssassin(k)];`, r => r[0] === true && r[1] === false);
T('パラダイスうちゅう：トラッシュのLv3＜宇宙＞もレベル1扱い', `${base} var t=T.put(0,"WXDi-P05-035","trash"); var a=lv1Ref(0,t); S.P[0].paradise=true; return [a, lv1Ref(0,t), lv1Ref(0,T.put(0,"${p(86)}","trash"))];`, r => !r[0] && r[1] && r[2]);
T('ハニートアイス：相手の手札2枚以上ならドローフェイズ1枚まで', `${base} T.grow(0,0,"WXDi-D01-004"); return drawLimitReasons(1).length;`, r => r === 0);
T('ハーメルン：正面を裏向き、同じ場所にシグニがあればトラッシュ', `${base} var h=T.put(0,"${p(37)}","signi",0); var f=T.put(1,"WX24-D5-15","signi",2); T.ener(0,"WXDi-P05-062",2); await T.phase("ARTS1"); var fd=S.P[1].fd&&S.P[1].fd.length; T.put(1,"WX24-D5-11","signi",2); await T.phase("END"); return [fd, T.zone(f)];`, r => r[0] === 1 && r[1] === 'trash');
T('ポリプテルス：【出】エクシード3でエナからシグニを手札に', `${base} T.put(0,"WXDi-D01-005","lrig",1); T.put(0,"WXDi-D01-006","lrig",1); T.put(0,"WXDi-P05-007","lrig",1); var e=T.put(0,"WX24-D5-15","ener"); var u=T.hand(0,"${p(75)}")[0]; await T.play(0,u,0); return T.zone(e);`, r => r === 'hand');
T('H2：ライズされたとき対戦相手の手札を1枚捨てさせる', `${base} T.grow(0,1,"WXDi-P05-007"); T.put(0,"${p(67)}","signi",0); T.hand(1,"WX24-D5-11",2); var h=S.P[1].hand.length; var o=T.hand(0,"${p(38)}")[0]; var why=canPlaySigni(0,o,0); await T.play(0,o,0); return why || (h-S.P[1].hand.length);`, r => r === 1);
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
		try { r = await page.evaluate('(async()=>{' + t.fn + '})()'); } catch (e) { err = e.message; }
		const errs = await page.evaluate('S ? T.errs() : []').catch(() => []);
		const good = !err && t.chk(r) && !errs.length;
		if (good) pass++; else { fail++; console.log('FAIL', t.name, JSON.stringify(r), err || '', errs.join(' | ')); const lg = await page.evaluate('T.lastLog(14)').catch(() => []); console.log('   ', lg.join(' / ')); }
	}
	console.log('pass', pass, 'fail', fail, 'pageerrors', perr.slice(0, 5));
	await browser.close();
})();
