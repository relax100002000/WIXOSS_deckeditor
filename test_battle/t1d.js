const { chromium } = require('playwright');
const fs = require('fs');
const HARN = fs.readFileSync(__dirname + '/harness.js', 'utf8');
const tests = [];
const T = (name, fn, chk) => tests.push({ name, fn, chk });
const B = 'BLUE ALT APPLI', G = 'GREEN ALT WANNA', K = 'BLACK ALT DESIRE', W = 'WHITE ALT HOPE', R = 'RED ALT AMBITION';
const D3 = n => 'WX24-D3-' + String(n).padStart(2, '0'), D4 = n => 'WX24-D4-' + String(n).padStart(2, '0'), D5 = n => 'WX24-D5-' + String(n).padStart(2, '0');



const DG='DIAGRAM', DX='D・X・M', WH='WHITE HOPE', HH='DOUBLE HEROINES -ヒラナ-', HP='DOUBLE HEROINES -ピルルク-', BK='BLACK ALT DESIRE';
const d=(k,n)=>'WXDi-D0'+k+'-'+String(n).padStart(3,'0');
T('ムジカ：チーム常 相手中央－2000、Lv1ルリグをルリグデッキに', `T.start("${DG}","${BK}"); var c=T.lrig(0,"${d(6,4)}"); T.lrig(1,"WX24-D5-04"); var a=T.grow(0,0,"${d(6,6)}"); T.grow(0,2,"${d(6,9)}"); var s=T.put(1,"WX24-D5-19","signi",1);
	var p=T.pw(s); await T.act(c,0); return {team:teamAll(0,"DIAGRAM"), p, z:T.zone(a)};`, r => r.team && r.p === 8000 && r.z === 'ldeck');
T('サンガ//シェイク：アタック無効（ターン2回）', `T.start("${BK}","${DG}"); T.lrig(0,"WX24-D5-04"); T.lrig(1,"${d(6,4)}"); var sh=T.grow(1,0,"${d(6,10)}"); var a=T.put(0,"WX24-D5-19","signi",0), b=T.put(0,"WX24-D5-20","signi",1), e=T.put(0,"WX24-D5-15","signi",2);
	await T.enter(sh); S.phase="SIGNI"; var l=S.P[1].life.length; await T.atk(a); await T.atk(b); var l2=S.P[1].life.length; await T.atk(e); return {l,l2,l3:S.P[1].life.length};`, r => r.l2 === r.l && r.l3 === r.l - 1);
T('クマボク：正面に移動しエナのシグニと入れ替え→バトル', `T.start("${BK}","${DG}"); T.lrig(0,"WX24-D5-04"); T.lrig(1,"${d(6,4)}"); var a=T.put(0,"WX24-D5-15","signi",0); var k=T.put(1,"${d(6,12)}","signi",0); var e=T.put(1,"WX24-D5-20","ener"); T.ener(1,"WX24-D5-11",2);
	S.phase="SIGNI"; var l=S.P[1].life.length; await T.atk(a); return {ez:T.zone(e), kz:T.zone(k), az:T.zone(a), dl:l-S.P[1].life.length};`, r => r.ez === 'signi' && r.kz === 'ener' && r.az === 'signi' && r.dl === 0);
T('Heg：バトル以外でバニッシュ→ルリグをダウン／バトルでは発動しない', `T.start("${DG}","${BK}"); T.lrig(0,"${d(6,4)}"); var l=T.lrig(1,"WX24-D5-04"); var h=T.put(0,"${d(6,13)}","signi",0); await T.run(1, async ()=>{ FXL.pow(h,-9000,1); }); var d1=C(l).down;
	C(l).down=false; var h2=T.put(0,"${d(6,13)}","signi",0); S.tp=1; var a=T.put(1,"WX24-D5-19","signi",2); S.phase="SIGNI"; await T.atk(a); return {d1, d2:C(l).down, z:T.zone(h2)};`, r => r.d1 && !r.d2 && r.z === 'ener');
T('羅原 Ge：支払い3色でバニッシュ（サーバントは無色）', `T.start("${DG}","${BK}"); T.lrig(0,"${d(6,4)}"); T.lrig(1,"WX24-D5-04"); var s=T.put(1,"WX24-D5-20","signi",0); T.ener(0,"WX24-D3-11"); T.ener(0,"WX24-D4-11"); T.ener(0,"WX24-D5-11");
	var g=T.hand(0,"${d(6,15)}")[0]; await T.play(0,g,0); return T.zone(s);`, r => r === 'ener');
T('羅原 Ge：サーバント含むと不発', `T.start("${DG}","${BK}"); T.lrig(0,"${d(6,4)}"); T.lrig(1,"WX24-D5-04"); var s=T.put(1,"WX24-D5-20","signi",0); T.ener(0,"WX24-D3-11"); T.ener(0,"WX24-D4-11"); T.ener(0,"WX24-D5-26");
	var g=T.hand(0,"${d(6,15)}")[0]; await T.play(0,g,0); return T.zone(s);`, r => r === 'signi');
T('ライズ：アンナ・ミラージュはシグニの上にしか出せない', `T.start("${DG}","${BK}"); T.lrig(0,"${d(6,4)}"); T.lrig(1,"WX24-D5-04"); var a=T.hand(0,"${d(6,17)}")[0]; var e0=canPlaySigni(0,a,0); var b=T.put(0,"WX24-D5-11","signi",0);
	var e1=canPlaySigni(0,a,0); await T.play(0,a,0); return {e0:!!e0, e1, z:T.zone(a), bz:T.zone(b), under:underOf(a).length};`, r => r.e0 && !r.e1 && r.z === 'signi' && r.bz === 'signi' && r.under === 1);
T('リカブト：バニッシュ時に正面だったシグニ－10000', `T.start("${DG}","${BK}"); T.lrig(0,"${d(6,4)}"); T.lrig(1,"WX24-D5-04"); var r=T.put(0,"${d(6,16)}","signi",0); var f=T.put(1,"WX24-D5-19","signi",2); T.ener(0,"WX24-D5-11",2);
	await T.run(1, async ()=>{ FXL.banish(r,null); }); return T.zone(f);`, r => r === 'ener');
T('エクス・スリー：ソウル付与→ソウルの能力・離れたらルリグトラッシュ', `T.start("${DX}","${BK}"); var c0=S.P[0].lrig[1][0]; var x1=T.put(0,"${d(7,2)}","lrig",1), x2=T.put(0,"${d(7,3)}","lrig",1), c=T.lrig(0,"${d(7,4)}"); T.lrig(1,"WX24-D5-04");
	var s=T.put(0,"WX24-D5-19","signi",0); var o=T.put(1,"WX24-D5-20","signi",0); T.q=[(p,sp)=>[s],(p,sp)=>[x2]]; await T.act(c,0); var g=gainedOf(s).length;
	S.phase="SIGNI"; await T.atk(s); var oz=T.zone(o); await T.run(1, async()=>{ FXL.banish(s,null); }); return {g, oz, xz:T.zone(x2), L:T.lastLog(14)};`, r => r.g === 1 && r.oz === 'ener' && r.xz === 'ltrash');
T('エクシード3：赤シグニに【アサシン】・ピース除外', `T.start("${DX}","${BK}"); T.put(0,"${d(7,2)}","lrig",1); T.put(0,"${d(7,3)}","lrig",1); var c=T.lrig(0,"${d(7,4)}"); T.grow(0,0,"${d(7,6)}"); var s=T.put(0,"WX24-D2-11","signi",0);
	var n0=exceedAvail(0); await T.act(c,1); return {n0, n1:exceedAvail(0), a:hasKw(s,"アサシン"), pc:S.P[0].ldeck.filter(u=>isPieceR(CR(u))).length};`, r => r.n0 >= 4 && r.n1 === r.n0 - 3 && r.a && r.pc === 1);
T('デウスシールド：両方で3回防ぎ、ターン終了時15枚', `T.start("${BK}","${DX}"); T.lrig(0,"WX24-D5-04"); T.lrig(1,"${d(7,4)}"); var ds=T.grow(1,0,"${d(7,7)}"); T.ener(1,"WX24-D5-11",3); await T.enter(ds);
	var a=T.put(0,"WX24-D5-19","signi",0), b=T.put(0,"WX24-D5-20","signi",1), e=T.put(0,"WX24-D5-15","signi",2); S.phase="SIGNI"; var l=S.P[1].life.length; await T.atk(a); await T.atk(b); await T.atk(e); var l2=S.P[1].life.length; var t=S.P[1].trash.length; await T.phase("END"); return {l,l2,g:gainedOf(ds).length, dt:S.P[1].trash.length-t};`, r => r.l2 === r.l && r.dt === 15);
T('TRIGGER OF VICTORY：回収してからクラッシュ', `T.start("${DX}","${BK}"); T.lrig(0,"${d(7,4)}"); T.grow(0,0,"${d(7,6)}"); T.grow(0,2,"${d(7,9)}"); T.put(0,"WX24-D5-19","trash"); T.ener(0,"WX24-D5-11",1); var pc=S.P[0].ldeck.find(u=>cname(u)==="TRIGGER OF VICTORY");
	var l=S.P[1].life.length, h=S.P[0].hand.length; await T.use(0,pc); return {dl:l-S.P[1].life.length, dh:S.P[0].hand.length-h};`, r => r.dl === 1 && r.dh === 1);
T('オニオコゼ：0枚も可・2枚捨てて2枚引く', `T.start("${DX}","${BK}"); T.lrig(0,"${d(7,4)}"); T.hand(0,"WX24-D3-11",3); var o=T.hand(0,"${d(7,18)}")[0]; T.q=[(p,s)=>s.uids.slice(0,2)]; await T.play(0,o,0); return {h:S.P[0].hand.length, t:S.P[0].trash.length};`, r => r.h === 3 && r.t === 2);
T('タマヨリヒメ：得た能力ですべてアップ→シグニ2体ダウンでアップ', `T.start("${WH}","${BK}"); var c=T.lrig(0,"${d(8,4)}"); var a=T.put(0,"WX24-D1-11","signi",0), b=T.put(0,"WX24-D1-11","signi",1); C(a).down=C(b).down=true; T.ener(0,"WX24-D1-11",2);
	await T.act(c,0); S.phase="LRIG"; T.q=[1]; await T.atkL(); return {up:!C(c).down, ad:C(a).down&&C(b).down, lost:fxLost(c), L:(C(a).down&&C(b).down)?0:T.lastLog(25)};`, r => r.up && r.ad && r.lost);
T('花代・蘭：センターと共通色なしのエナ（サーバント可）', `T.start("${WH}","${BK}"); T.lrig(0,"${d(8,4)}"); T.lrig(1,"WX24-D5-04"); var sv=T.put(1,"WX24-D5-26","ener"); T.put(1,"WX24-D5-11","ener"); T.ener(0,"WX24-D1-11",1); var u=T.grow(0,0,"${d(8,7)}"); await T.enter(u); return T.zone(sv);`, r => r === 'trash');
T('アークゲイン：相手ターンは何でも対象にならない', `T.start("${BK}","${WH}"); T.lrig(0,"WX24-D5-04"); T.lrig(1,"${d(8,4)}"); var g=T.put(1,"${d(8,23)}","signi",0); var src=T.put(0,"WX24-D5-06","hand"); return canTarget(src,g);`, r => r === false);
T('burning curiosity：エクシード4で除外', `T.start("${WH}","${BK}"); T.put(0,"${d(8,1)}","lrig",1); T.put(0,"${d(8,2)}","lrig",1); T.put(0,"${d(8,3)}","lrig",1); T.lrig(0,"${d(8,4)}"); T.grow(0,0,"${d(8,6)}"); T.grow(0,0,"${d(8,7)}"); T.lrig(1,"WX24-D5-04"); var s=T.put(1,"WX24-D5-19","signi",0); T.ener(0,"WX24-D1-11",1);
	var pc=S.P[0].ldeck.find(u=>cname(u)==="burning curiosity"); await T.use(0,pc); return {z:T.zone(s), rem:(S.P[1].removed||[]).length};`, r => r.z === null && r.rem === 1);
T('ノブナガ：赤シグニにライズ', `T.start("${HH}","${BK}"); T.lrig(0,"WXDi-D09-H04"); var n=T.hand(0,"WXDi-D09-H13")[0]; T.put(0,"WX24-D5-11","signi",0); var e0=!!canPlaySigni(0,n,0); T.put(0,"WX24-D2-11","signi",1); var e1=canPlaySigni(0,n,1); return {e0,e1};`, r => r.e0 && r.e1 === '');
T('一覇一絡：《無》《無》でライフバーストを発動させない', `T.start("${HH}","${BK}"); var c=T.lrig(0,"WXDi-D09-H04"); T.grow(0,0,"WXDi-D09-H06"); T.grow(0,2,"WXDi-D09-H09"); T.lrig(1,"WX24-D5-04"); T.ener(0,"WX24-D2-11",3);
	var pc=S.P[0].ldeck.find(u=>cname(u)==="一覇一絡"); var ok=FX["一覇一絡"].useCond(ctxFor(pc)); await T.use(0,pc); T.put(1,"WX24-D5-20","life"); S.phase="LRIG"; var e=S.P[0].ener.length; await T.atkL(); return {ok, de:e-S.P[0].ener.length, lb:T.lastLog(20).some(m=>m.indexOf("ライフバーストは発動しない")>=0)};`, r => r.ok && r.lb && r.de === 2);
T('ハルバード：アシストの対象→クラッシュ', `T.start("${BK}","${HH}"); T.lrig(0,"WX24-D5-04"); T.lrig(1,"WXDi-D09-H04"); var h=T.put(1,"WXDi-D09-H16","signi",0); T.ener(1,"WX24-D2-11",4); var as=T.grow(0,0,"${d(7,10)}"); var l=S.P[0].life.length; await T.enter(as); return {z:T.zone(h), dl:l-S.P[0].life.length};`, r => r.z === 'ener' && r.dl === 1);
T('エレシュキガル：ライフ2枚で相手シグニ全部トラッシュ', `T.start("${HH}","${BK}"); T.lrig(0,"WXDi-D09-H04"); T.lrig(1,"WX24-D5-04"); var a=T.put(1,"WX24-D5-19","signi",0), b=T.put(1,"WX24-D5-20","signi",1); var e=T.hand(0,"WXDi-D09-H18")[0]; await T.play(0,e,0); return [T.zone(a),T.zone(b)];`, r => r[0] === 'trash' && r[1] === 'trash');
T('炎神の大鎌：エクシード7でパワー12000以下', `T.start("${HH}","${BK}"); for (var i=0;i<6;i++) T.put(0,"WXDi-D09-H02","lrig",1); T.lrig(0,"WXDi-D09-H04"); T.lrig(1,"WX24-D5-04"); var s=T.put(1,"WX24-D5-20","signi",0); var sp=T.hand(0,"WXDi-D09-H29")[0]; await T.use(0,sp); return {z:T.zone(s), lt:S.P[0].ltrash.length};`, r => r.z === 'ener' && r.lt >= 7);
T('xi：手札差は発動時、数字宣言でガードなし捨て', `T.start("${HP}","${BK}"); var c=T.lrig(0,"WXDi-D09-P04"); T.lrig(1,"WX24-D5-04"); T.hand(0,"WX24-D3-11",6); T.hand(1,"WX24-D5-11",2); T.hand(1,"WX24-D5-26",1); T.q=[1]; await T.act(c,0); return S.P[1].hand.map(cname);`, r => r.length === 1 && r[0] === 'サーバント #');
T('ドーナ：コイン上限5', `T.start("${HP}","${BK}"); T.lrig(0,"WXDi-D09-P04"); S.P[0].coins=4; var u=T.grow(0,0,"WXDi-D09-P06"); await T.enter(u); return S.P[0].coins;`, r => r === 5);
T('ホタルイカ：【ハーモニー】白ルリグがなければダウン', `T.start("${HP}","${BK}"); T.lrig(0,"WXDi-D09-P04"); S.P[0].lrig.forEach(st=>st.forEach(u=>C(u).down=true)); var h=T.hand(0,"WXDi-D09-P16")[0]; await T.play(0,h,0); return C(h).down;`, r => r === true);
T('ホタルイカ：自分の効果で捨てると見ないで捨てさせる（コストは除く）', `T.start("${HP}","${BK}"); T.lrig(0,"WXDi-D09-P04"); T.put(0,"WXDi-D09-P16","signi",0); T.hand(1,"WX24-D5-11",3); T.hand(0,"WX24-D3-11",2); var sp=T.hand(0,"WXDi-D09-P26")[0]; await T.use(0,sp); return S.P[1].hand.length;`, r => r === 2);
T('RECOVERY：ベットで3枚、以後スペル不可', `T.start("${HP}","${BK}"); T.lrig(0,"WXDi-D09-P04"); S.P[0].coins=1; var sp=T.hand(0,"WXDi-D09-P26")[0]; var h=S.P[0].hand.length; await T.use(0,sp); var sp2=T.hand(0,"WXDi-D09-P26")[0]; await T.use(0,sp2); return {h:S.P[0].hand.length, coins:S.P[0].coins, z2:T.zone(sp2)};`, r => r.coins === 0 && r.h === 2 && r.z2 === 'hand');
T('エクシア：対象になったらゾーン指定でアタック不可', `T.start("${BK}","${HP}"); T.lrig(0,"WX24-D5-04"); T.lrig(1,"WXDi-D09-P04"); var x=T.put(1,"WXDi-D09-P13","signi",0); var a=T.put(0,"WX24-D5-19","signi",0); var m=T.hand(0,"WX24-D5-06")[0];
	T.q=[(p,s)=>[x], 0]; await T.use(0,m); return {nz: cantAttack(a)};`, r => r.nz === true);
T('みこみこ：手札0で覚醒、バニッシュ→戻る（覚醒は解除）', `T.start("${HP}","${BK}"); T.lrig(0,"WXDi-D09-P04"); T.lrig(1,"WX24-D5-04"); var m=T.put(0,"WXDi-D09-P18","signi",0); T.hand(1,"WX24-D5-11",1); await T.phase("ARTS1"); var aw=C(m).awake, p=T.pw(m);
	await T.run(1, async ()=>{ FXL.banish(m,null); }); return {aw,p,z:T.zone(m),aw2:!!C(m).awake};`, r => r.aw && r.p === 13000 && r.z === 'signi' && !r.aw2);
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
