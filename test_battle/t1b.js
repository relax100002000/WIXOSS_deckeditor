const { chromium } = require('playwright');
const fs = require('fs');
const HARN = fs.readFileSync(__dirname + '/harness.js', 'utf8');
const tests = [];
const T = (name, fn, chk) => tests.push({ name, fn, chk });
const B = 'BLUE ALT APPLI', G = 'GREEN ALT WANNA', K = 'BLACK ALT DESIRE', W = 'WHITE ALT HOPE', R = 'RED ALT AMBITION';
const D3 = n => 'WX24-D3-' + String(n).padStart(2, '0'), D4 = n => 'WX24-D4-' + String(n).padStart(2, '0'), D5 = n => 'WX24-D5-' + String(n).padStart(2, '0');

/* ---------------- D3 ---------------- */
T('Ω2 起1：ターン2回・見ないで捨てさせる', `T.start("${B}","${K}"); T.lrig(0,"${D3(4)}"); T.lrig(1,"${D5(4)}");
	var c=S.P[0].lrig[1].slice(-1)[0]; T.hand(0,"${D3(11)}",3); T.hand(1,"${D5(11)}",4);
	await T.act(c,0); await T.act(c,0); var u3 = usableActs(c).map(x=>x.i);
	return {oh:S.P[1].hand.length, mh:S.P[0].hand.length, third:u3.indexOf(0)<0, od:tf(1).discards, md:tf(0).discards};`,
	r => r.oh === 2 && r.mh === 1 && r.third && r.od === 2 && r.md === 2);
T('Ω2 起2：シグニ無しでもルリグのみ凍結', `T.start("${B}","${K}"); var c=T.lrig(0,"${D3(4)}"); var l=T.lrig(1,"${D5(4)}");
	await T.act(c,1); return {f:C(l).frozen, again: usableActs(c).some(x=>x.i===1)};`, r => r.f && !r.again);
T('クール・スラップ：対象なしでも捨てさせる', `T.start("${B}","${K}"); T.lrig(0,"${D3(4)}"); T.lrig(1,"${D5(4)}"); T.hand(1,"${D5(11)}",2); var a=T.hand(0,"${D3(5)}")[0]; T.ener(0,"${D3(11)}",2);
	await T.use(0,a); return {oh:S.P[1].hand.length, z:T.zone(a)};`, r => r.oh === 1 && r.z === 'ltrash');
T('クール・スラップ：シグニをデッキの一番下へ', `T.start("${B}","${K}"); T.lrig(0,"${D3(4)}"); T.lrig(1,"${D5(4)}"); var s=T.put(1,"${D5(19)}","signi",0); var a=T.hand(0,"${D3(5)}")[0]; T.ener(0,"${D3(11)}",2);
	await T.use(0,a); return {z:T.zone(s), bottom:S.P[1].deck[0]===s};`, r => r.z === 'deck' && r.bottom);
T('エターナル：リコレクト3はパワー8000以下のみ／4は無制限（使用中は数えない）', `T.start("${B}","${K}"); T.lrig(0,"${D3(4)}"); T.lrig(1,"${D5(4)}");
	var s=T.put(1,"${D5(20)}","signi",0); for (var i=0;i<3;i++) T.put(0,"${D3(6)}","ltrash"); var a=T.hand(0,"${D3(7)}")[0]; T.ener(0,"${D3(11)}",4);
	S.phase="ARTS1"; await T.use(0,a); var z1=T.zone(s); var a2=T.hand(0,"${D3(7)}")[0]; await T.use(0,a2); return {z1, z2:T.zone(s)};`, r => r.z1 === 'signi' && r.z2 === 'deck');
T('Jユブナイル：手札は発動時に確認', `T.start("${B}","${K}"); T.lrig(0,"${D3(4)}"); T.lrig(1,"${D5(4)}"); var s=T.put(1,"${D5(19)}","signi",0); T.hand(1,"${D5(11)}",3);
	var j=T.hand(0,"${D3(15)}")[0]; T.hand(0,"${D3(11)}"); await T.play(0,j,0); var p1=T.pw(s); S.P[1].hand.slice(0,2).forEach(u=>moveTo(u,{p:1,zone:"trash"})); return {p1, p2:T.pw(s)};`, r => r.p1 === 7000 && r.p2 === 7000);
T('ダツ：場に出る前の捨てた枚数も数える（－3000）', `T.start("${B}","${K}"); T.lrig(0,"${D3(4)}"); T.lrig(1,"${D5(4)}"); var s=T.put(1,"${D5(19)}","signi",0); tf(0).discards=2; T.ener(0,"${D3(11)}",1);
	var d=T.hand(0,"${D3(17)}")[0]; await T.play(0,d,0); return T.pw(s);`, r => r === 7000);
T('スノセク：ターン終了時+4000が相手ターンまで', `T.start("${B}","${K}"); T.lrig(0,"${D3(4)}"); T.lrig(1,"${D5(4)}"); var s=T.put(0,"${D3(18)}","signi",0); tf(0).discards=2;
	await T.phase("END"); return {tp:S.tp, p:T.pw(s)};`, r => r.tp === 1 && r.p === 12000);
T('ロイヤルブルー×2：凍結シグニは《無》×4必要（3枚しかなければバニッシュ）', `T.start("${B}","${K}"); T.lrig(0,"${D3(4)}"); T.lrig(1,"${D5(4)}");
	var r1=T.put(0,"${D3(21)}","signi",0), r2=T.put(0,"${D3(21)}","signi",1); var s=T.put(1,"${D5(19)}","signi",0); C(s).frozen=true; T.ener(1,"${D5(11)}",3);
	await T.act(r1,0); await T.act(r2,0); var g=gainedOf(s).length; await T.phase("ARTS1"); return {g, z:T.zone(s), en:S.P[1].ener.length};`, r => r.g === 2 && r.z === 'ener' && r.en <= 2);
T('ワッフルアイス：凍結シグニが場を離れると下に置き、開始時に手札かエナへ（強制）', `T.start("${B}","${K}"); T.lrig(0,"${D3(4)}"); T.lrig(1,"${D5(4)}");
	var s1=T.put(1,"${D5(19)}","signi",0), s2=T.put(1,"${D5(15)}","signi",1); var w=T.hand(0,"${D3(22)}")[0];
	await T.play(0,w,0); var fz=C(s1).frozen&&C(s2).frozen; var a=T.hand(0,"${D3(5)}")[0]; T.ener(0,"${D3(11)}",2); await T.use(0,a);
	var un=underOf(w).length; var h0=S.P[0].hand.length; await T.phase("ARTS1"); return {fz, un, un2:underOf(w).length, dh:S.P[0].hand.length-h0};`, r => r.fz && r.un === 1 && r.un2 === 0 && r.dh === 1);
T('アロス：メインでシグニを捨てると場に出し、下の能力も発動', `T.start("${B}","${K}"); var c=T.lrig(0,"${D3(4)}"); T.lrig(1,"${D5(4)}");
	var a=T.put(0,"${D3(23)}","signi",0); var s=T.put(1,"${D5(19)}","signi",0); var x=T.hand(0,"${D3(11)}")[0]; T.hand(1,"${D5(11)}");
	await T.act(c,0); return {xz:T.zone(x), f:C(s).frozen, p:T.pw(s), e:T.errs()};`, r => r.xz === 'signi' && r.f && r.p === 8000);
T('アロス起動：コイン2', `T.start("${B}","${K}"); T.lrig(0,"${D3(4)}"); T.lrig(1,"${D5(4)}"); var a=T.put(0,"${D3(23)}","signi",0); T.hand(1,"${D5(11)}",2);
	var u0=usableActs(a).length; S.P[0].coins=2; await T.act(a,0); return {u0, oh:S.P[1].hand.length, coins:S.P[0].coins};`, r => r.u0 === 0 && r.oh === 1 && r.coins === 0);
T('APEX：スペル使用で《青》か《黒》→－8000／【シャドウ(スペル)】', `T.start("${B}","${K}"); T.lrig(0,"${D3(4)}"); T.lrig(1,"${D5(4)}"); var ap=T.put(0,"${D3(24)}","signi",0);
	var s=T.put(1,"${D5(19)}","signi",0); T.hand(1,"${D5(11)}",2); T.ener(0,"${D3(11)}",2); var sp=T.hand(0,"${D3(25)}")[0]; await T.use(0,sp);
	var spellOpp = T.put(1,"${D5(25)}","hand"); return {p:T.pw(s), z:T.zone(sp), shadow: !canTarget(spellOpp, ap), sigOK: canTarget(s, ap)};`, r => r.p === 2000 && r.z === 'trash' && r.shadow && r.sigOK);
T('TOO BADLY：リコレクト5でも引くのは1枚・見ないで捨てさせる', `T.start("${B}","${K}"); T.lrig(0,"${D3(4)}"); T.lrig(1,"${D5(4)}"); for (var i=0;i<5;i++) T.put(0,"${D3(6)}","ltrash"); T.hand(1,"${D5(11)}",3); T.ener(0,"${D3(11)}",1);
	var sp=T.hand(0,"${D3(25)}")[0]; var h=S.P[0].hand.length; await T.use(0,sp); return {dh:S.P[0].hand.length-h, oh:S.P[1].hand.length, asks:T.asks.filter(a=>a.p===1).length};`, r => r.dh === 0 && r.oh === 2 && r.asks === 0);
T('TOO BADLY LB：手札3枚捨てないとアタック無効', `T.start("${K}","${B}"); T.lrig(0,"${D5(4)}"); T.lrig(1,"${D3(4)}"); var a=T.put(0,"${D5(19)}","signi",0); T.hand(0,"${D5(11)}",2);
	var lb=T.put(1,"${D3(25)}","life"); S.phase="SIGNI"; T.q=[true,(p,s)=>[a]]; await T.run(0, async function(){ await crashA(1,1); }); var l1=S.P[1].life.length; await T.atk(a); return {l1, l2:S.P[1].life.length, neg:T.lastLog(5).some(m=>m.indexOf("無効")>=0)};`, r => r.neg && r.l2 === r.l1);
T('Rミネ：リコレクト5で見ないで捨てさせる', `T.start("${B}","${K}"); T.lrig(0,"${D3(4)}"); T.lrig(1,"${D5(4)}"); T.put(0,"${D3(20)}","signi",0); for (var i=0;i<5;i++) T.put(0,"${D3(6)}","ltrash"); T.hand(1,"${D5(11)}",3);
	await T.phase("ARTS1"); return {oh:S.P[1].hand.length, a:T.asks.filter(a=>a.p===1).length};`, r => r.oh === 2 && r.a === 0);
T('ウムル起動：デッキの下へ→一番上のシグニを出す', `T.start("${B}","${K}"); T.lrig(0,"${D3(4)}"); T.lrig(1,"${D5(4)}"); var w=T.put(0,"${D3(13)}","signi",1); var top=T.put(0,"${D3(19)}","deck");
	await T.act(w,0); return {wz:T.zone(w), wb:S.P[0].deck[0]===w, tz:T.zone(top)};`, r => r.wz === 'deck' && r.wb && r.tz === 'signi');
T('ピルルク//メモリア：上に戻したカードを引く', `T.start("${B}","${K}"); T.lrig(0,"${D3(4)}"); T.lrig(1,"${D5(4)}"); var a=T.put(0,"${D3(16)}","deck"), b=T.put(0,"${D3(17)}","deck"), c=T.put(0,"${D3(18)}","deck");
	T.hand(0,"${D3(25)}"); var m=T.hand(0,"${D3(14)}")[0]; T.q=[true, (p,s)=>s.uids, (p,s)=>[a]]; await T.play(0,m,0);
	return {inHand: S.P[0].hand.indexOf(a)>=0, bot: S.P[0].deck.indexOf(c) < 3 || S.P[0].deck.indexOf(b) < 3};`, r => r.inHand);

/* ---------------- D4 ---------------- */
T('再四再五：パワー10000以上バニッシュ＋エナ3枚手札', `T.start("${G}","${K}"); T.lrig(0,"${D4(4)}"); T.lrig(1,"${D5(4)}"); var s=T.put(1,"${D5(19)}","signi",0); T.ener(0,"${D4(11)}",4);
	var a=T.hand(0,"${D4(5)}")[0]; var h=S.P[0].hand.length; await T.use(0,a); return {z:T.zone(s), dh:S.P[0].hand.length-h};`, r => r.z === 'ener' && r.dh === 2);
T('樹木堕絡：パワー8000以下をエナへ', `T.start("${G}","${K}"); T.lrig(0,"${D4(4)}"); T.lrig(1,"${D5(4)}"); var s=T.put(1,"${D5(15)}","signi",0); var a=T.hand(0,"${D4(6)}")[0];
	await T.use(0,a); return {z:T.zone(s), owner:S.P[1].ener.indexOf(s)>=0};`, r => r.z === 'ener' && r.owner);
T('守破離：次のアタックを無効', `T.start("${K}","${G}"); T.lrig(0,"${D5(4)}"); T.lrig(1,"${D4(4)}"); var a=T.put(0,"${D5(19)}","signi",0); T.ener(1,"${D4(11)}",3);
	var sh=T.put(1,"${D4(8)}","hand"); S.phase="ARTS2"; await T.use(1,sh); S.phase="SIGNI"; var l=S.P[1].life.length; T.put(1,"${D4(11)}","life"); var l0=S.P[1].life.length;
	await T.atk(a); var l1=S.P[1].life.length; C(a).down=false; S.mods=S.mods.filter(m=>m.k!=="atkd"); await T.atk(a); return {l0,l1,l2:S.P[1].life.length};`, r => r.l1 === r.l0 && r.l2 === r.l0 - 1);
T('ミスザク：【ランサー(5000以下)】', `T.start("${G}","${K}"); T.lrig(0,"${D4(4)}"); T.lrig(1,"${D5(4)}"); T.ener(0,"${D4(11)}",1); var m=T.hand(0,"${D4(15)}")[0]; await T.play(0,m,0);
	var d1=T.put(1,"${D5(16)}","signi",2); for(var i=0;i<3;i++) T.put(1,"${D5(11)}","life"); S.phase="SIGNI"; var l0=S.P[1].life.length; await T.atk(m); var l1=S.P[1].life.length;
	return {l0,l1,kw:hasKw(m,"ランサー")};`, r => r.kw && r.l1 === r.l0 - 1);
T('ミスザク：パワー5000超ならクラッシュしない', `T.start("${G}","${K}"); T.lrig(0,"${D4(4)}"); T.lrig(1,"${D5(4)}"); T.ener(0,"${D4(11)}",1); var m=T.hand(0,"${D4(15)}")[0]; await T.play(0,m,0); FXL.pow(m,10000,0);
	var d1=T.put(1,"${D5(15)}","signi",2); for(var i=0;i<3;i++) T.put(1,"${D5(11)}","life"); S.phase="SIGNI"; var l0=S.P[1].life.length; await T.atk(m); return {l0,l1:S.P[1].life.length,z:T.zone(d1)};`, r => r.z === 'ener' && r.l1 === r.l0);
T('アクフク LB：Lv3以下シグニのダメージ無効、ランサーのクラッシュは受ける', `T.start("${K}","${G}"); T.lrig(0,"${D5(4)}"); T.lrig(1,"${D4(4)}"); var a=T.put(0,"${D5(19)}","signi",0); var b=T.put(0,"${D5(20)}","signi",1);
	T.put(1,"${D4(11)}","life"); T.put(1,"${D4(11)}","life"); T.put(1,"${D4(16)}","life"); S.phase="SIGNI"; await T.run(0, async ()=>{ await crashA(1,1); }); var l=S.P[1].life.length;
	await T.atk(a); var la=S.P[1].life.length; var f=T.put(1,"${D4(11)}","signi",1); FXL.giveKw(b,"ランサー",null,0); await T.atk(b); return {l,la,lb:S.P[1].life.length};`, r => r.la === r.l && r.lb === r.l - 1);
T('アミノサン：相手の－が＋に／自ターン他+5000', `T.start("${G}","${K}"); T.lrig(0,"${D4(4)}"); T.lrig(1,"${D5(4)}"); var am=T.put(0,"${D4(21)}","signi",0), o=T.put(0,"${D4(12)}","signi",1);
	var p0=T.pw(o); FXL.pow(am,-5000,1); var pa=T.pw(am); FXL.pow(am,-1000,0); return {p0, pa, pself:T.pw(am)};`, r => r.p0 === 10000 && r.pa === 17000 && r.pself === 16000);
T('アミノサン LB：【ダブルクラッシュ】もダメージごと防ぐ（一度だけ）', `T.start("${K}","${G}"); T.lrig(0,"${D5(4)}"); T.lrig(1,"${D4(4)}"); var a=T.put(0,"${D5(19)}","signi",0), b=T.put(0,"${D5(20)}","signi",1);
	for (var i=0;i<4;i++) T.put(1,"${D4(11)}","life"); T.put(1,"${D4(21)}","life"); S.phase="SIGNI"; await T.run(0, async ()=>{ await crashA(1,1); }); var l=S.P[1].life.length;
	FXL.giveKw(a,"ダブルクラッシュ",null,0); await T.atk(a); var la=S.P[1].life.length; await T.atk(b); return {l,la,lb:S.P[1].life.length};`, r => r.la === r.l && r.lb === r.l - 1);
T('WOLF：バトルでバニッシュ→覚醒→ターン終了時エナチャージ', `T.start("${G}","${K}"); T.lrig(0,"${D4(4)}"); T.lrig(1,"${D5(4)}"); var w=T.put(0,"${D4(18)}","signi",0); T.put(1,"${D5(16)}","signi",2);
	S.phase="SIGNI"; await T.atk(w); var aw=C(w).awake; var e=S.P[0].ener.length; await T.phase("END"); return {aw, de:S.P[0].ener.length-e};`, r => r.aw && r.de === 1);
T('オサギツネ：エナチャージしたターンに12000以上をバニッシュ', `T.start("${G}","${K}"); T.lrig(0,"${D4(4)}"); T.lrig(1,"${D5(4)}"); var o=T.put(0,"${D4(22)}","signi",0); var s=T.put(1,"${D5(20)}","signi",0);
	T.ener(0,"${D4(11)}",2); S.phase="SIGNI"; await T.atk(o); var z0=T.zone(s); C(o).down=false; S.mods=[]; FXL.ener(0,1); T.ener(0,"${D4(11)}",2); await T.atk(o); return {z0, z1:T.zone(s)};`, r => r.z0 === 'signi' && r.z1 === 'ener');
T('コンテンポラ：相手ターンに【シャドウ(Lv1/Lv2)】、相手の効果でトラッシュ→《無》で手札', `T.start("${K}","${G}"); T.lrig(0,"${D5(4)}"); T.lrig(1,"${D4(4)}"); var c=T.put(1,"${D4(23)}","signi",0); var src1=T.put(0,"${D5(11)}","signi",0), src3=T.put(0,"${D5(20)}","signi",1);
	var sh = !canTarget(src1,c) && canTarget(src3,c); var cd=T.put(1,"${D4(23)}","deck"); T.ener(1,"${D4(11)}",1); await T.run(0, async ()=>{ FXL.mill(1,1,0); }); return {sh, z:T.zone(cd)};`, r => r.sh && r.z === 'hand');
T('キメラ：下に＜地獣＞、起動でパワー+3000／ランサー', `T.start("${G}","${K}"); T.lrig(0,"${D4(4)}"); T.lrig(1,"${D5(4)}"); T.put(0,"${D4(19)}","deck"); T.put(0,"${D4(5)}","deck"); T.put(0,"${D4(12)}","deck");
	var k=T.hand(0,"${D4(24)}")[0]; await T.play(0,k,0); var un=underOf(k).length; await T.act(k,0); T.ener(0,"${D4(11)}",1); await T.act(k,1); return {un, un2:underOf(k).length, p:T.pw(k), l:hasKw(k,"ランサー")};`, r => r.un === 2 && r.un2 === 0 && r.p === 13000 && r.l);
T('芽吹：リコレクト5でエナの緑シグニを場に', `T.start("${G}","${K}"); T.lrig(0,"${D4(4)}"); T.lrig(1,"${D5(4)}"); for (var i=0;i<5;i++) T.put(0,"${D4(6)}","ltrash"); var g=T.put(0,"${D4(19)}","ener"); T.ener(0,"${D4(11)}",1);
	var sp=T.hand(0,"${D4(25)}")[0]; await T.use(0,sp); return {n:signiOf(0).length, e:T.errs()};`, r => r.n === 1);
T('バーバリアン：各ターン1回しかアタックできない', `T.start("${G}","${K}"); T.lrig(0,"${D4(4)}"); T.lrig(1,"${D5(4)}"); var b=T.put(0,"${D4(13)}","signi",0); S.phase="SIGNI"; await T.atk(b); C(b).down=false; return cantAttack(b);`, r => r === true);
T('緑子//フェゾーネ：緑エナ3枚で+4000、アタック時に各プレイヤーエナチャージ', `T.start("${G}","${K}"); T.lrig(0,"${D4(4)}"); T.lrig(1,"${D5(4)}"); var m=T.put(0,"${D4(14)}","signi",0); var p0=T.pw(m); T.ener(0,"${D4(11)}",3);
	var p1=T.pw(m); S.P[1].life=[]; S.phase="SIGNI"; var e1=S.P[1].ener.length; await T.atk(m); return {p0, p1, de:S.P[1].ener.length-e1};`, r => r.p0 === 3000 && r.p1 === 7000 && r.de === 1);

/* ---------------- D5 ---------------- */
T('ダーク・ウィップ：－2倍、0以下で相手デッキ2枚トラッシュ', `T.start("${K}","${G}"); T.lrig(0,"${D5(4)}"); T.lrig(1,"${D4(4)}"); var s=T.put(1,"${D4(19)}","signi",0); var w=T.hand(0,"${D5(5)}")[0]; await T.use(0,w);
	var t=S.P[1].trash.length; var m=T.hand(0,"${D5(6)}")[0]; await T.use(0,m); return {z:T.zone(s), dt:S.P[1].trash.length-t};`, r => (r.z === 'ener' || r.z === 'trash') && r.dt === 2);
T('ダーク・ベアトラップ：アタックしたとき－20000', `T.start("${G}","${K}"); T.lrig(0,"${D4(4)}"); T.lrig(1,"${D5(4)}"); var a=T.put(0,"${D4(19)}","signi",0); T.ener(1,"${D5(11)}",3);
	var bt=T.put(1,"${D5(8)}","hand"); S.phase="ARTS2"; await T.use(1,bt); S.phase="SIGNI"; var l=S.P[1].life.length; await T.atk(a); return {z:T.zone(a)};`, r => r.z === 'ener');
T('マルファス：＜悪魔＞2枚捨ててエナからダウン状態で場に', `T.start("${K}","${G}"); T.lrig(0,"${D5(4)}"); T.lrig(1,"${D4(4)}"); var m=T.put(0,"${D5(13)}","signi",2); T.hand(0,"${D5(11)}",2);
	await T.run(1, async ()=>{ FXL.banish(m,null); }); return {z:T.zone(m), d:C(m).down, h:S.P[0].hand.length};`, r => r.z === 'signi' && r.d && r.h === 0);
T('バフォメット：デッキ2枚なら全部置いてリフレッシュ', `T.start("${K}","${G}"); T.lrig(0,"${D5(4)}"); T.lrig(1,"${D4(4)}"); var P=S.P[0]; P.deck.splice(0, P.deck.length-2); var l=P.life.length;
	var b=T.hand(0,"${D5(12)}")[0]; await T.play(0,b,0); return {d:P.deck.length, l0:l, l1:P.life.length};`, r => r.d > 0 && r.l1 === r.l0 - 1);
T('ヒアリ：自分のターンに正面をレベル×－1000', `T.start("${K}","${G}"); T.lrig(0,"${D5(4)}"); T.lrig(1,"${D4(4)}"); var h=T.put(0,"${D5(16)}","signi",0); var f=T.put(1,"${D4(20)}","signi",2); var p=T.pw(f); S.tp=1; var p2=T.pw(f); S.tp=0; return {p,p2};`, r => r.p === 7000 && r.p2 === 10000);
T('タマ：エナのシグニが黒になり《黒》を支払える／メイン以外で黒シグニが離れると相手デッキ2枚', `T.start("${K}","${G}"); T.lrig(0,"${D5(4)}"); T.lrig(1,"${D4(4)}"); var t=T.put(0,"${D5(22)}","signi",0); T.ener(0,"${D4(11)}",1);
	var ok=canAfford(0,{"黒":1}); var s=T.put(0,"${D5(19)}","signi",1); S.phase="SIGNI"; var tr=S.P[1].trash.length; await T.run(1, async ()=>{ FXL.banish(s,null); }); return {ok, dt:S.P[1].trash.length-tr};`, r => r.ok && r.dt === 2);
T('ムジカ：アタックフェイズ中は正面－2000、バニッシュはトラッシュへ', `T.start("${K}","${G}"); T.lrig(0,"${D5(4)}"); T.lrig(1,"${D4(4)}"); var mu=T.put(0,"${D5(24)}","signi",0); var f=T.put(1,"${D4(19)}","signi",2); var p0=T.pw(f);
	S.phase="SIGNI"; var p1=T.pw(f); FXL.pow(mu,5000,0); await T.atk(mu); return {p0,p1,z:T.zone(f)};`, r => r.p0 === 10000 && r.p1 === 8000 && r.z === 'trash');
T('ドラゴンメイド：リフレッシュで《黒》→－10000', `T.start("${K}","${G}"); T.lrig(0,"${D5(4)}"); T.lrig(1,"${D4(4)}"); T.put(0,"${D5(21)}","signi",0); var s=T.put(1,"${D4(19)}","signi",0); T.ener(0,"${D5(11)}",1);
	var P=S.P[1]; P.deck.splice(0, P.deck.length); T.put(1,"${D4(11)}","trash"); await T.run(0, async ()=>{ checkRefresh(1); }); return {z:T.zone(s)};`, r => r.z === 'ener');
T('ホール・ダークネス：リコレクト5で同じシグニに合計－9000', `T.start("${K}","${G}"); T.lrig(0,"${D5(4)}"); T.lrig(1,"${D4(4)}"); for (var i=0;i<5;i++) T.put(0,"${D5(6)}","ltrash"); var s=T.put(1,"${D4(21)}","signi",0); T.ener(0,"${D5(11)}",1);
	var sp=T.hand(0,"${D5(25)}")[0]; await T.use(0,sp); return T.pw(s);`, r => r === 12000 + 9000);   // アミノサンなので＋に
T('ホール・ダークネス：通常シグニ', `T.start("${K}","${G}"); T.lrig(0,"${D5(4)}"); T.lrig(1,"${D4(4)}"); for (var i=0;i<5;i++) T.put(0,"${D5(6)}","ltrash"); var s=T.put(1,"${D4(22)}","signi",0); T.ener(0,"${D5(11)}",1);
	var sp=T.hand(0,"${D5(25)}")[0]; await T.use(0,sp); return T.pw(s);`, r => r === 3000);
T('アガレス：デッキ1枚では起動できない', `T.start("${K}","${G}"); T.lrig(0,"${D5(4)}"); T.lrig(1,"${D4(4)}"); var a=T.put(0,"${D5(18)}","signi",0); var u0=usableActs(a).length; var P=S.P[0]; P.deck.splice(0,P.deck.length-1); return {u0, u1:usableActs(a).length};`, r => r.u0 === 1 && r.u1 === 0);
T('ウリス Ω：－10000、ゲーム1回で黒シグニ2枚回収', `T.start("${K}","${G}"); var c=T.lrig(0,"${D5(4)}"); T.lrig(1,"${D4(4)}"); var s=T.put(1,"${D4(19)}","signi",0); T.ener(0,"${D5(11)}",1); T.put(0,"${D5(19)}","trash"); T.put(0,"${D5(20)}","trash");
	await T.act(c,0); var h=S.P[0].hand.length; await T.act(c,1); return {z:T.zone(s), dh:S.P[0].hand.length-h};`, r => r.z === 'ener' && r.dh === 2);
T('ウリス//メモリア：＜悪魔＞2枚捨てて－12000', `T.start("${K}","${G}"); T.lrig(0,"${D5(4)}"); T.lrig(1,"${D4(4)}"); T.put(0,"${D5(23)}","signi",0); var s=T.put(1,"${D4(19)}","signi",0); T.hand(0,"${D5(11)}",2);
	await T.phase("ARTS1"); return {z:T.zone(s)};`, r => r.z === 'ener');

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
