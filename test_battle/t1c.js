const { chromium } = require('playwright');
const fs = require('fs');
const HARN = fs.readFileSync(__dirname + '/harness.js', 'utf8');
const tests = [];
const T = (name, fn, chk) => tests.push({ name, fn, chk });
const B = 'BLUE ALT APPLI', G = 'GREEN ALT WANNA', K = 'BLACK ALT DESIRE', W = 'WHITE ALT HOPE', R = 'RED ALT AMBITION';
const D3 = n => 'WX24-D3-' + String(n).padStart(2, '0'), D4 = n => 'WX24-D4-' + String(n).padStart(2, '0'), D5 = n => 'WX24-D5-' + String(n).padStart(2, '0');


const A='ANCIENT SURPRISE', N='にじさんじ ver.さんばか', L='No Limit', J='Card Jockey', U='うちゅうのはじまり';
const d=(k,n)=>'WXDi-D0'+k+'-'+String(n).padStart(3,'0');
T('チーム判定とアト=トレ【出】', `T.start("${A}","${K}"); var c=T.lrig(0,"${d(1,4)}"); var t=teamAll(0,"アンシエント・サプライズ");
	T.put(0,"${B.length?'WX24-D3-11':''}","deck"); T.put(0,"WX24-D3-12","deck"); var e=S.P[0].ener.length; await T.enter(c); return {t, de:S.P[0].ener.length-e};`, r => r.t && r.de === 3);
T('アト=トレ：共通クラスなら追加なし', `T.start("${A}","${K}"); var c=T.lrig(0,"${d(1,4)}"); T.put(0,"WX24-D3-11","deck"); T.put(0,"WX24-D3-11","deck"); var e=S.P[0].ener.length; await T.enter(c); return S.P[0].ener.length-e;`, r => r === 2);
T('タウィル=カラーズ：赤青緑すべて順に', `T.start("${A}","${K}"); T.lrig(0,"${d(1,4)}"); T.lrig(1,"WX24-D5-04"); T.put(0,"WX24-D2-11","signi",0); T.put(0,"WX24-D3-11","signi",1); T.put(0,"WX24-D4-11","signi",2);
	var s=T.put(1,"WX24-D5-19","signi",0); var u=T.grow(0,0,"${d(1,7)}"); var h=S.P[0].hand.length, e=S.P[0].ener.length; await T.enter(u); return {z:T.zone(s), dh:S.P[0].hand.length-h, de:S.P[0].ener.length-e};`, r => r.z === 'ener' && r.dh === 2 && r.de === 2);
T('カメロパル：エナのクラス3種で+4000', `T.start("${A}","${K}"); T.lrig(0,"${d(1,4)}"); var m=T.put(0,"${d(1,12)}","signi",0); var p0=T.pw(m); T.ener(0,"WX24-D3-11"); T.ener(0,"WX24-D3-12"); T.ener(0,"WX24-D4-11"); return {p0, p1:T.pw(m)};`, r => r.p0 === 3000 && r.p1 === 7000);
T('センノリキュウ LB：デッキ2枚なら2枚置いてリフレッシュ', `T.start("${A}","${K}"); T.lrig(0,"${d(1,4)}"); var P=S.P[0]; P.deck.splice(0,P.deck.length-2); var e=P.ener.length, l=P.life.length; T.put(0,"${d(1,13)}","life"); T.put(0,"WX24-D3-11","trash");
	await T.run(1, async ()=>{ await crashA(0,1); }); return {de:P.ener.length-e, d:P.deck.length};`, r => r.de === 3 && r.d > 0);
T('アタランテ：異なるクラス3枚でバニッシュ', `T.start("${A}","${K}"); T.lrig(0,"${d(1,4)}"); T.lrig(1,"WX24-D5-04"); var s=T.put(1,"WX24-D5-19","signi",0); T.ener(0,"WX24-D3-11"); T.ener(0,"WX24-D3-12"); T.ener(0,"WX24-D4-11");
	var a=T.hand(0,"${d(1,17)}")[0]; await T.play(0,a,0); return {z:T.zone(s), e:S.P[0].ener.length};`, r => r.z === 'ener' && r.e === 0);
T('ハーモニー・コール：使用条件（全員レベル1以上）', `T.start("${A}","${K}"); T.lrig(0,"${d(1,4)}"); var pc=S.P[0].ldeck.find(u=>cname(u)==="ハーモニー・コール"); var ok0=FX["ハーモニー・コール"].useCond(ctxFor(pc));
	T.grow(0,0,"${d(1,6)}"); T.grow(0,2,"${d(1,9)}"); var ok1=FX["ハーモニー・コール"].useCond(ctxFor(pc)); T.ener(0,"WX24-D3-11",8); await T.use(0,pc); return {ok0, ok1, n:signiOf(0).length, z:T.zone(pc)};`, r => !r.ok0 && r.ok1 && r.z === null);
T('アンジュ L2：対象が1体なら同じシグニ→トラッシュ', `T.start("${N}","${K}"); T.lrig(0,"${d(2,'04L')}".replace('004L','04L')); T.lrig(1,"WX24-D5-04"); var s=T.put(1,"WX24-D5-15","signi",0); var u=T.grow(0,0,"WXDi-D02-07LT"); await T.enter(u); return T.zone(s);`, r => r === 'trash');
T('とこ L1：3枚トラッシュ後に＜バーチャル＞回収', `T.start("${N}","${K}"); T.lrig(0,"WXDi-D02-04L"); T.put(0,"WXDi-D02-20","deck"); T.put(0,"WXDi-D02-21","deck"); T.put(0,"WX24-D3-11","deck"); var u=T.grow(0,2,"WXDi-D02-09LA"); var h=S.P[0].hand.length; await T.enter(u); return S.P[0].hand.length-h;`, r => r === 2);
T('森中花咲：コストで払った江良も場に', `T.start("${N}","${K}"); T.lrig(0,"WXDi-D02-04L"); T.ener(0,"WXDi-D02-25"); T.ener(0,"WXDi-D02-23"); var m=T.hand(0,"WXDi-D02-22")[0]; await T.play(0,m,0); return signiOf(0).map(cname);`, r => r.length === 2 && r.indexOf('コード2434 御伽原江良') >= 0);
T('樋口楓：中央の＜バーチャル＞+3000、バニッシュ時全体+3000', `T.start("${N}","${K}"); T.lrig(0,"WXDi-D02-04L"); var h=T.put(0,"WXDi-D02-24","signi",1), a=T.put(0,"WXDi-D02-20","signi",0); var p0=T.pw(h); await T.run(1, async()=>{ FXL.banish(h,null); }); return {p0, pa:T.pw(a)};`, r => r.p0 === 13000 && r.pa === 6000);
T('静凛：メインで他が離れるとアップ（1回）', `T.start("${N}","${K}"); T.lrig(0,"WXDi-D02-04L"); var r=T.put(0,"WXDi-D02-25","signi",1), a=T.put(0,"WXDi-D02-20","signi",0), b=T.put(0,"WXDi-D02-20","signi",2); await T.act(r,0); var d=C(r).down; await T.run(0, async()=>{ FXL.trash(a,0); }); var u1=!C(r).down; C(r).down=true; await T.run(0, async()=>{ FXL.trash(b,0); }); return {d,u1,u2:!C(r).down};`, r => r.d && r.u1 && !r.u2);
T('カグツチ：捨てたレベル3を場に', `T.start("${L}","${K}"); T.lrig(0,"${d(3,4)}"); var a=T.hand(0,"${d(3,17)}")[0]; T.hand(0,"WX24-D3-11"); var k=T.hand(0,"${d(3,15)}")[0]; await T.play(0,k,0); return {z:T.zone(a), p:T.pw(a)};`, r => r.z === 'signi' && r.p === 14000);
T('ヒラナ：チーム常 アタック中+2000、得た能力でダメージ', `T.start("${L}","${K}"); var c=T.lrig(0,"${d(3,4)}"); T.grow(0,0,"${d(3,7)}"); T.grow(0,2,"${d(3,10)}"); var s=T.put(0,"WX24-D3-11","signi",0); var team=teamAll(0,"No Limit");
	await T.act(c,0); S.phase="LRIG"; var l=S.P[1].life.length; await T.atkL(); return {team, l, l2:S.P[1].life.length};`, r => r.team && r.l2 === r.l - 2);
T('Glory Grow：ガードできない＋ダブルクラッシュ', `T.start("${L}","${K}"); T.lrig(0,"${d(3,4)}"); T.grow(0,0,"${d(3,7)}"); T.grow(0,2,"${d(3,10)}"); T.hand(1,"WX24-D5-26",2); var pc=S.P[0].ldeck.find(u=>cname(u)==="Glory Grow"); T.ener(0,"WX24-D3-11",8);
	await T.use(0,pc); S.phase="LRIG"; var l=S.P[1].life.length; await T.atkL(); return {dl:l-S.P[1].life.length, h:S.P[1].hand.length};`, r => r.dl === 2 && r.h === 2);
T('LION：ダメージなし→Lv2をダウンしてアップ', `T.start("${J}","${K}"); var c=T.lrig(0,"${d(4,4)}"); var a=T.grow(0,0,"${d(4,7)}"); T.hand(1,"WX24-D5-26",1); await T.act(c,0); S.phase="LRIG"; await T.atkL(); return {up:!C(c).down, ad:C(a).down};`, r => r.up && r.ad);
T('ENDLESS-PUNCHLINE：ダウン状態でも3回まで', `T.start("${J}","${K}"); var c=T.lrig(0,"${d(4,4)}"); T.grow(0,0,"${d(4,7)}"); T.grow(0,2,"${d(4,10)}"); var pc=S.P[0].ldeck.find(u=>cname(u)==="ENDLESS-PUNCHLINE"); T.ener(0,"WX24-D3-11",8);
	S.P[0].deck.forEach(u=>{ S.cards[u].id="WX24-D3-25"; }); await T.use(0,pc); S.phase="LRIG"; var l=S.P[1].life.length; await T.atkL(); await T.atkL(); await T.atkL(); var can=lrigCanAtk(c); await T.atkL(); return {dl:l-S.P[1].life.length, can};`, r => r.dl === 3 && !r.can);
T('Cヤンデリア：相手スペル+《無》、バトルでバニッシュしたシグニはトラッシュ', `T.start("${J}","${K}"); T.lrig(0,"${d(4,4)}"); T.lrig(1,"WX24-D5-04"); var y=T.put(0,"${d(4,16)}","signi",0); T.put(0,"WX24-D3-25","trash"); var tax=spellTax(1); var f=T.put(1,"WX24-D5-19","signi",2);
	S.phase="SIGNI"; await T.atk(y); return {tax, z:T.zone(f), p:T.pw(y)};`, r => r.tax === 1 && r.z === 'trash' && r.p === 13000);
T('ノヴァ=チョッパー：出したシグニの【出】は発動しない', `T.start("${U}","${K}"); T.lrig(0,"${d(5,4)}"); T.lrig(1,"WX24-D5-04"); T.put(0,"WX24-D5-12","deck"); var u=T.grow(0,0,"${d(5,7)}"); var tr=S.P[0].trash.length; await T.enter(u); return {n:signiOf(0).length, dt:S.P[0].trash.length-tr};`, r => r.n === 1 && r.dt === 0);
T('プルソン：自分の効果でデッキからトラッシュ→相手シグニ能力喪失', `T.start("${U}","${K}"); T.lrig(0,"${d(5,4)}"); T.lrig(1,"WX24-D5-04"); T.put(0,"${d(5,13)}","signi",0); var s=T.put(1,"WX24-D5-12","signi",0); T.put(1,"WX24-D5-11","trash",0); for (var i=0;i<5;i++) T.put(1,"WX24-D5-11","trash");
	var p0=T.pw(s); var k=T.hand(0,"${d(5,14)}")[0]; await T.play(0,k,1); return {p0, lost:fxLost(s), p1:T.pw(s)};`, r => r.p0 === 7000 && r.lost && r.p1 === 3000);
T('キャプテン・フック：トラッシュ20枚で効果バニッシュ無効、エナに置く効果は有効', `T.start("${U}","${K}"); T.lrig(0,"${d(5,4)}"); T.lrig(1,"WX24-D4-04"); var h=T.put(0,"${d(5,15)}","signi",0); for (var i=0;i<20;i++) T.put(0,"WX24-D5-11","trash");
	await T.run(1, async ()=>{ FXL.banish(h, T.put(1,"WX24-D4-12","signi",0)); }); var z1=T.zone(h); S.phase="SIGNI"; await T.run(1, async ()=>{ FXL.toEner(h); }); return {z1, z2:T.zone(h), tr:S.P[0].trash.length};`, r => r.z1 === 'signi' && r.z2 === 'ener' && r.tr === 15);
T('タマゴ：下のカードを集めてアタック時に引く・捨てさせる', `T.start("${U}","${K}"); var c=T.lrig(0,"${d(5,4)}"); T.grow(0,0,"${d(5,6)}"); T.grow(0,0,"${d(5,7)}"); T.grow(0,2,"${d(5,9)}"); T.grow(0,2,"${d(5,10)}"); T.hand(1,"WX24-D5-11",3);
	await T.act(c,0); var n=locate(c).idx; S.phase="LRIG"; var h=S.P[0].hand.length; await T.atkL(); return {n, dh:S.P[0].hand.length-h, oh:S.P[1].hand.length};`, r => r.n === 5 && r.dh === 1);
T('ミカエル：左右にいれば中央+3000', `T.start("${J}","${K}"); T.lrig(0,"${d(4,4)}"); var m=T.put(0,"${d(4,13)}","signi",0), c=T.put(0,"WX24-D3-11","signi",1); return [T.pw(c), T.pw(m)];`, r => r[0] === 5000 && r[1] === 8000);
T('シンパチ：手札4枚差でバニッシュ', `T.start("${U}","${K}"); T.lrig(0,"${d(5,4)}"); T.lrig(1,"WX24-D5-04"); var s=T.put(0,"${d(5,16)}","signi",0); var o=T.put(1,"WX24-D5-19","signi",0); T.ener(0,"WX24-D3-11",6); T.hand(0,"WX24-D3-11",4);
	await T.act(s,0); return T.zone(o);`, r => r === 'ener');
T('レイ＊無我斬：手札1枚ならその1枚', `T.start("${L}","${K}"); T.lrig(0,"${d(3,4)}"); T.hand(1,"WX24-D5-11",1); var u=T.grow(0,2,"${d(3,10)}"); await T.enter(u); return S.P[1].hand.length;`, r => r === 0);
T('WOLF-SYNC ②：ライフ+1', `T.start("${J}","${K}"); T.lrig(0,"${d(4,4)}"); var l=S.P[0].life.length; var u=T.grow(0,2,"${d(4,10)}"); T.q=[true,1]; await T.enter(u); return S.P[0].life.length-l;`, r => r === 1);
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
