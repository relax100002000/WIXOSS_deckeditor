const { chromium } = require('playwright');
const fs = require('fs');
const HARN = fs.readFileSync(__dirname + '/harness.js', 'utf8');
const tests = [];
const T = (name, fn, chk) => tests.push({ name, fn, chk });
const B = 'BLUE ALT APPLI', G = 'GREEN ALT WANNA', K = 'BLACK ALT DESIRE', W = 'WHITE ALT HOPE', R = 'RED ALT AMBITION';
const D3 = n => 'WX24-D3-' + String(n).padStart(2, '0'), D4 = n => 'WX24-D4-' + String(n).padStart(2, '0'), D5 = n => 'WX24-D5-' + String(n).padStart(2, '0');







const A='ANCIENT SURPRISE', BK='BLACK ALT DESIRE';
const p=n=>'WXDi-P09-'+String(n).padStart(3,'0');
const base=`T.start("${A}","${BK}"); T.lrig(0,"WXDi-P05-007"); T.lrig(1,"WX24-D5-04");`;
T('ブレイブリー：次のグロウコスト《無》×4減る', `${base} S.P[0].growDisc4=S.turn; var g=T.put(0,"WXDi-P05-029","ldeck"); T.ener(0,"WX24-D5-11",1); S.phase="MAIN"; doGrow(0,0,g); await T.wait(); return [topOf(S.P[0].lrig[0])===g, S.P[0].ener.length];`, r => r[0] === true);
T('禍キ目ノ疼キ：次の対戦相手のターン終了時までゾーンを消す', `${base} var s=T.put(1,"WX24-D5-15","signi",1); var pc=T.put(0,"${p(3)}","ldeck"); T.q=[1]; await T.run(0, async()=>{ await FX["禍キ目ノ疼キ"].use(ctxFor(pc)); }); var z1=zoneOK(1,1); await T.phase("END"); var z2=zoneOK(1,1); return [T.zone(s), z1, z2];`, r => r[0] === 'trash' && r[1] === false && r[2] === false);
T('メル=チアーズ：クラフトを【アクセ】に（+10000）、場を離れると除外', `${base} var m=T.put(0,"${p(7)}","lrig",1); await T.run(0, async()=>{ await FX["メル=チアーズ"].enter(ctxFor(m)); }); var s=T.put(0,"WX24-D5-15","signi",0); T.ener(0,"WX24-D5-11",1); var k=S.P[0].ldeck.find(u=>cname(u)==="コードイート ケチャチャ"); T.q=[undefined,(q,x)=>[s],(q,x)=>[k]]; await T.act(m,0); var pw=T.pw(s); await T.run(1, async()=>{ FXL.banish(s,null); }); return [pw, locate(k)];`, r => r[0] === 18000 && r[1] === null);
T('オンタマ：場を離れる代わりに除外してダウン', `${base} var s=T.put(0,"WX24-D5-15","signi",0); var o=mk("WXDi-P09-TK03A",0); S.P[0].ldeck.push(o); attachAcce(o,s); await T.run(1, async()=>{ FXL.banish(s,null); }); return [T.zone(s), C(s).down, locate(o)];`, r => r[0] === 'signi' && r[1] === true && r[2] === null);
T('ナナシLR：自分のアタックフェイズの間、感染状態は－3000', `${base} T.put(0,"${p(9)}","lrig",1); var s=T.put(1,"WX24-D5-15","signi",0); S.P[1].virus=[true,false,false]; var p0=T.pw(s); await T.phase("ARTS1"); return [p0, T.pw(s)];`, r => r[0] === 8000 && r[1] === 5000);
T('絶歌の駄姫 グズ子：効果で場に出たら－8000', `${base} var g=T.put(0,"${p(10)}","lrig",1); var s=T.put(1,"WX24-D5-15","signi",0); var t=T.put(0,"WX24-D5-11","trash"); await T.act(g,1); T.ener(0,"WX24-D5-15",2); await T.run(0, async()=>{ await fxPutField(t,0); }); return T.zone(s);`, r => r !== 'signi');
T('リル//メモリア：このターン◎を払っていればバニッシュ', `${base} T.put(0,"${p(39)}","signi",0); var s=T.put(1,"WX24-D5-15","signi",0); tf(0).coinPaid=1; await T.phase("ARTS1"); return T.zone(s);`, r => r !== 'signi');
T('あや//メモリア：手札を裏向きで置き、【起】で戻せる', `${base} var a=T.put(0,"${p(66)}","signi",0); var h=T.hand(0,"WX24-D5-11")[0]; S.P[0].hand=[h]; await T.act(a,0); var hid=!locate(h) && S.P[0].stash.length===1; var ce=center(0); var ac=usableActs(ce).findIndex(x=>/あや/.test(x.a.label)); await T.act(ce, usableActs(ce)[ac].i); return [hid, T.zone(h)];`, r => r[0] && r[1] === 'hand');
T('ドーナ『エスケープ!』：シグニアタックステップをスキップ', `${base} var s=T.put(0,"WX24-D5-15","signi",0); S.skipSigni=S.turn; return cantAttack(s);`, r => r === true);
T('ジャック・ド・モレー：トラッシュから出たら+4000', `${base} var j=T.put(0,"${p(80)}","signi",0); var t=T.put(0,"WX24-D5-11","trash"); await T.run(0, async()=>{ await fxPutField(t,0); }); return T.pw(j);`, r => r === 12000);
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
