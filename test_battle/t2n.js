const { chromium } = require('playwright');
const fs = require('fs');
const HARN = fs.readFileSync(__dirname + '/harness.js', 'utf8');
const tests = [];
const T = (name, fn, chk) => tests.push({ name, fn, chk });
const B = 'BLUE ALT APPLI', G = 'GREEN ALT WANNA', K = 'BLACK ALT DESIRE', W = 'WHITE ALT HOPE', R = 'RED ALT AMBITION';
const D3 = n => 'WX24-D3-' + String(n).padStart(2, '0'), D4 = n => 'WX24-D4-' + String(n).padStart(2, '0'), D5 = n => 'WX24-D5-' + String(n).padStart(2, '0');







const A='ANCIENT SURPRISE', BK='BLACK ALT DESIRE';
const p=n=>'WXDi-P12-'+String(n).padStart(3,'0');
const base=`T.start("${A}","${BK}"); T.lrig(0,"WXDi-P05-007"); T.lrig(1,"WX24-D5-04");`;
T('ディソナアイコン判定', `${base} var a=T.put(0,"${p(44)}","signi",0), b=T.put(0,"WX24-D5-15","signi",1); return [isDissona(a), isDissona(b), isDissona(T.put(0,"${p(75)}","hand"))];`, r => r[0] && !r[1] && r[2]);
T('【シグニバリア】でシグニのダメージを1回防ぐ', `${base} var s=T.put(1,"WX24-D5-15","signi",0); S.P[0].sBarrier=1; var l=S.P[0].life.length; T.q=[false,false,false]; await T.run(1, async()=>{ await damageA(0,1,s); }); var l1=S.P[0].life.length; await T.run(1, async()=>{ await damageA(0,1,s); }); return [l-l1, l1-S.P[0].life.length, S.P[0].sBarrier];`, r => r[0] === 0 && r[1] === 1 && r[2] === 0);
T('レイラ・ザ・クラック：シグニにクラッシュされたら対戦相手のライフをクラッシュ', `${base} var k=T.put(0,"${p(30)}","lrig",0); addMod(k,{k:"crackS",exp:S.turn}); var s=T.put(1,"WX24-D5-15","signi",0); var o=S.P[1].life.length; T.q=[false,false,false,false]; await T.run(1, async()=>{ await crashA(0,1,s); }); return o-S.P[1].life.length;`, r => r === 1);
T('エルドラ!バースト・ラッシュ!：次のライフバーストは二度', `${base} S.P[0].lbTwice=S.turn; var x=T.put(0,"${p(47)}","life"); var h=S.P[0].hand.length; T.q=[true]; await T.run(1, async()=>{ await crashA(0,1,null); }); return S.P[0].hand.length-h;`, r => r === 4);
T('タマヨリヒメ：エナの《ディソナ》シグニは黒を得る', `${base} T.put(0,"${p(10)}","lrig",1); var e=T.put(0,"${p(51)}","ener"); return colorsU(e);`, r => r.indexOf('黒') >= 0 && r.indexOf('緑') >= 0);
T('デストロ：バニッシュされるならトラッシュ', `${base} var s=T.put(1,"WX24-D5-15","signi",0); addMod(s,{k:"banTrash",exp:S.turn}); await T.run(0, async()=>{ FXL.banish(s,null); }); return T.zone(s);`, r => r === 'trash');
T('EXTRA：《ディソナ》でないスペルを使った後は使えない', `${base} var u=T.put(0,"${p(75)}","hand"); var a=FX["EXTRA"].useCond(ctxFor(u)); tf(0).nonDisSpell=true; return [a, FX["EXTRA"].useCond(ctxFor(u))];`, r => r[0] === true && r[1] === false);
T('アト//ディソナ：デッキからエナに置かれたら手札に', `${base} var a=T.put(0,"${p(79)}","deck"); T.q=[true]; await T.run(0, async()=>{ FXL.ener(0,1); }); return T.zone(a);`, r => r === 'hand');
T('ジンリキ：《ディソナ》のシグニの上にライズ', `${base} var b=T.put(0,"${p(63)}","signi",0); var c=T.put(0,"WX24-D5-15","signi",1); var r=CR(T.put(0,"${p(68)}","hand")); return [riseOK(r,b), riseOK(r,c)];`, r => r[0] === true && r[1] === false);
T('【みこみこ親衛隊】：ターン終了時に手札を1枚捨てて取り除く', `${base} S.P[1].mikoGuard=1; T.hand(1,"WX24-D5-15",2); var h=S.P[1].hand.length; await T.run(1, async()=>{ await PA.mikoGuard.fn(1); }); return [h-S.P[1].hand.length, S.P[1].mikoGuard];`, r => r[0] === 1 && r[1] === 0);
T('ウゴクエ：パワー3000以下のシグニの対象にならない', `${base} var u=T.put(0,"${p(77)}","signi",0); var s3=T.put(1,"WXDi-P12-056","signi",0), s9=T.put(1,"WX24-D5-15","signi",1); return [canTarget(s3,u), canTarget(s9,u)];`, r => r[0] === false && r[1] === true);
T('ウリス//ディソナ：宣言した色を持たないカードを捨てたらバニッシュ', `${base} var w=T.put(0,"${p(55)}","signi",0); var s1=T.put(1,"WX24-D5-15","signi",0); var h=T.hand(0,"${p(51)}")[0]; T.q=[(q,x)=>[s1],(q,x)=>[h],0]; await T.run(0, async()=>{ await FX["透魔姫 ウリス//ディソナ"].auto[0].fn(ctxFor(w)); }); var z1=T.zone(s1); var s2=T.put(1,"WX24-D5-15","signi",1); var h2=T.hand(0,"${p(51)}")[0]; T.q=[(q,x)=>[s2],(q,x)=>[h2],3]; await T.run(0, async()=>{ await FX["透魔姫 ウリス//ディソナ"].auto[0].fn(ctxFor(w)); }); return [z1, T.zone(s2)];`, r => r[0] === 'ener' && r[1] === 'signi');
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
