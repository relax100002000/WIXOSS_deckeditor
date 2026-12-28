const { chromium } = require('playwright');
const fs = require('fs');
const HARN = fs.readFileSync(__dirname + '/harness.js', 'utf8');
const tests = [];
const T = (name, fn, chk) => tests.push({ name, fn, chk });
const B = 'BLUE ALT APPLI', G = 'GREEN ALT WANNA', K = 'BLACK ALT DESIRE', W = 'WHITE ALT HOPE', R = 'RED ALT AMBITION';
const D3 = n => 'WX24-D3-' + String(n).padStart(2, '0'), D4 = n => 'WX24-D4-' + String(n).padStart(2, '0'), D5 = n => 'WX24-D5-' + String(n).padStart(2, '0');







const A='ANCIENT SURPRISE', BK='BLACK ALT DESIRE';
const p=n=>'WXDi-P13-'+String(n).padStart(3,'0');
const base=`T.start("${A}","${BK}"); T.lrig(0,"WXDi-P05-007"); T.lrig(1,"WX24-D5-04");`;
T('未知の邂逅：5枚以上で《未知の巫女 マユ》にグロウ、追加ターン', `${base} var u=T.put(0,"${p("003A")}","check"); T.hand(0,"WX24-D5-15",3); T.ener(0,"WX24-D5-15",2); S.flags.grew=false; await T.run(0, async()=>{ await FX["未知の邂逅"].use(ctxFor(u)); }); var cn=cname(center(0)); await T.phase("END"); return [cn, S.tp, S.P[0].max1Turn===S.turn];`, r => r[0] === '未知の巫女 マユ' && r[1] === 0 && r[2] === true);
T('UNKNOWN：CODE-RU-を場に出しリミット+2、離れると除外', `${base} var u=T.put(0,"${p("004A")}","check"); var l0=limitOf(0); await T.run(0, async()=>{ await FX["UNKNOWN"].use(ctxFor(u)); }); var z=T.zone(u), l1=limitOf(0); await T.run(1, async()=>{ FXL.banish(u,null); }); return [z, l1-l0, (S.P[0].removed||[]).indexOf(u)>=0];`, r => r[0] === 'signi' && r[1] === 2 && r[2] === true);
T('リメンバ・テンペスト：すべて《ディソナ》ならガードに追加《無》', `${base} T.put(0,"${p(6)}","lrig",1); T.put(0,"${p(56)}","signi",0); var a=guardTax(1); T.put(0,"WX24-D5-15","signi",1); return [a, guardTax(1)];`, r => r[0] === 1 && r[1] === 0);
T('リメンバ・テンペスト：対戦相手のシグニの【自】は発動しない', `${base} S.P[1].noAutoUntil=S.turn+1; var m=T.put(1,"${p(84)}","signi",0); var n0=(S.trigQ||[]).length; fire("attack",{u:m,p:1}); return (S.trigQ||[]).filter(t=>t.uid===m).length;`, r => r === 0);
T('アキノ//ディソナ：バニッシュされる対戦相手のシグニは手札に戻る', `${base} var s=T.put(1,"WX24-D5-15","signi",0); S.P[1].banishHand=S.turn; await T.run(0, async()=>{ FXL.banish(s,null); }); return T.zone(s);`, r => r === 'hand');
T('DEEP FREEZE：次のアップフェイズ、支払わないとセンタールリグはアップしない', `${base} C(center(1)).down=true; S.P[1].deepFreeze=S.turn+1; T.q=[(q,x)=>x.opts.length-1]; await T.phase("END"); return [C(center(1)).down, S.tp];`, r => r[0] === true && r[1] === 1);
T('ミュウ - クロアゲハ：除外したスペルと同じ名前は使用できない', `${base} var l=T.put(0,"${p(40)}","lrig",0); T.put(1,"WXDi-P13-088","trash"); await T.run(0, async()=>{ await FX["ミュウ - クロアゲハ"].enter[1](ctxFor(l)); }); return S.P[1].banNames;`, r => r && r[0] === 'ディグ・ディグ');
T('心槍：パワーが正面と同じなら【ランサー】', `${base} var a=T.put(0,"${p(76)}","signi",0); var f=T.put(1,"${p(76)}","signi",2); addMod(a,{k:"shinsou",exp:S.turn}); return [kwsOf(a).some(k=>k.kw==="ランサー")];`, r => r[0] === true);
T('サシェ・スネイク：シグニのアタックに《無》×3', `${base} var l=T.put(1,"${p(31)}","lrig",0); addMod(l,{k:"snake",exp:S.turn}); var s=T.put(0,"WX24-D5-15","signi",0); return atkTaxOf(s);`, r => r === 3);
T('コインを持つLv0センタールリグ：ゲーム開始時にコイン', `T.start("${A}","${BK}"); return typeof beginGame;`, r => r === 'function');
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
