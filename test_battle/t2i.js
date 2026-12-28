const { chromium } = require('playwright');
const fs = require('fs');
const HARN = fs.readFileSync(__dirname + '/harness.js', 'utf8');
const tests = [];
const T = (name, fn, chk) => tests.push({ name, fn, chk });
const B = 'BLUE ALT APPLI', G = 'GREEN ALT WANNA', K = 'BLACK ALT DESIRE', W = 'WHITE ALT HOPE', R = 'RED ALT AMBITION';
const D3 = n => 'WX24-D3-' + String(n).padStart(2, '0'), D4 = n => 'WX24-D4-' + String(n).padStart(2, '0'), D5 = n => 'WX24-D5-' + String(n).padStart(2, '0');







const A='ANCIENT SURPRISE', BK='BLACK ALT DESIRE';
const p=n=>'WXDi-P07-'+String(n).padStart(3,'0');
const base=`T.start("${A}","${BK}"); T.lrig(0,"WXDi-P05-007"); T.lrig(1,"WX24-D5-04");`;
T('WIXOSSロボ：コインを得ていなければ5枚、以後得られない', `${base} var pc=T.put(0,"${p(6)}","ldeck"); await T.run(0, async()=>{ await FX["発進!WIXOSSロボ"].use(ctxFor(pc)); }); var c1=S.P[0].coins; gainCoin(0,1); return [c1, S.P[0].coins];`, r => r[0] === 5 && r[1] === 5);
T('リル：アシストのレベル合計4以上で◎◎（上限5）', `${base} T.put(0,"WXDi-P05-024","lrig",0); T.put(0,"WXDi-P05-029","lrig",2); var l=T.put(0,"${p(8)}","lrig",1); S.P[0].coins=4; await T.act(l,0); return S.P[0].coins;`, r => r === 5);
T('ウィルス：ナナシ・浄化で感染状態ならトラッシュ', `${base} var s=T.put(1,"WX24-D5-15","signi",0); S.P[1].virus=[true,false,false]; var n=T.put(0,"${p(36)}","ldeck"); await T.run(0, async()=>{ await FX["ナナシ・浄化"].enter[0](ctxFor(n)); }); return T.zone(s);`, r => r === 'trash');
T('カーニバル：対戦相手のシグニをサーバント ZEROに（ターン終了時に戻る）', `${base} var s=T.put(1,"WX24-D5-15","signi",0); FXL.pow(s,5000,1); var k=T.put(0,"${p(41)}","signi",1); S.P[0].coins=3; T.ener(0,"WXDi-P05-034",1); await T.run(0, async()=>{ await resolveEnter(k,0); }); var z=[cname(s), T.pw(s), colorsU(s).filter(x=>x!=="無").length]; await T.phase("END"); return z.concat([cname(s)]);`, r => r[0] === 'サーバント ZERO' && r[1] === 1000 && r[2] === 0 && r[3] !== 'サーバント ZERO');
T('夢限：パワー∞、対戦相手の効果で移動しない', `${base} var y=T.put(1,"${p(50)}","signi",0); var src=T.put(0,"WX24-D5-15","signi",2); await T.run(0, async()=>{ S.fxSrc=src; FXL.bounce(y); FXL.banish(y,src); S.fxSrc=null; }); return [T.pw(y)===Infinity, T.zone(y)];`, r => r[0] && r[1] === 'signi');
T('ENERGY DOOR④：次の対戦相手のターン、ルリグの最初のダメージを受けない', `${base} var P=S.P[0]; P.shields=[{turn:S.turn+1, any:true, lrigOnly:true, once:true, label:"ED"}]; await T.phase("END"); var l=S.P[0].life.length; S.phase="LRIG"; S.P[0].hand.slice().forEach(u=>moveTo(u,{p:0,zone:"trash"})); await T.atkL(); return S.P[0].life.length-l;`, r => r === 0);
T('グズ子：対戦相手がダメージを受けたら《黒》×3《無》×2で追加クラッシュ', `${base} T.put(0,"${p(47)}","signi",0); T.ener(0,"WX24-D5-15",5); var l=S.P[1].life.length; await T.run(0, async()=>{ await damageA(1,1,null); }); return l-S.P[1].life.length;`, r => r === 2);
T('あーや：裏向き→アタックフェイズ開始時、空いていれば相手は《無》《無》で表向き', `${base} var s=T.put(1,"WX24-D5-15","signi",0); var a=T.put(0,"${p(10)}","lrig",1); await T.act(a,0); var fd=!!fdFind(s); T.ener(1,"WX24-D5-11",2); T.q=[0]; await T.phase("ARTS1"); return [fd, T.zone(s)];`, r => r[0] && r[1] === 'signi');
T('サーブ・カラー：ベットで【シャドウ(色)】（相手のターンのみ）', `${base} var s=T.put(0,"WX24-D5-15","signi",0); var u=T.put(0,"${p(59)}","hand"); var cx=Object.assign(ctxFor(u),{extra:true}); T.q=[1,(q,x)=>[s]]; await T.run(0, async()=>{ await FX["サーブ・カラー"].use(cx); }); var mine=kwsOf(s).length; S.tp=1; var opp=kwsOf(s).some(k=>k.kw==="シャドウ"&&k.arg==="color:赤"); S.tp=0; return [mine, opp];`, r => r[0] === 0 && r[1] === true);
T('ヒュペリオン：ターン終了時に覚醒し+2000', `${base} var h=T.put(0,"${p(60)}","signi",0); await T.phase("END"); return [C(h).awake, T.pw(h)];`, r => r[0] === true && r[1] === 5000);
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
