const { chromium } = require('playwright');
const fs = require('fs');
const HARN = fs.readFileSync(__dirname + '/harness.js', 'utf8') + '\n' + fs.readFileSync(__dirname + '/verify/hx.js', 'utf8');
const tests = [];
const T = (name, fn, chk) => tests.push({ name, fn, chk });
const B = 'BLUE ALT APPLI', G = 'GREEN ALT WANNA', K = 'BLACK ALT DESIRE', W = 'WHITE ALT HOPE', R = 'RED ALT AMBITION';
const D3 = n => 'WX24-D3-' + String(n).padStart(2, '0'), D4 = n => 'WX24-D4-' + String(n).padStart(2, '0'), D5 = n => 'WX24-D5-' + String(n).padStart(2, '0');







const S43=n=>'SPDi43-'+String(n).padStart(2,'0'), S47=n=>'SPDi47-0'+n;
// PR
T('PR-Di007 ウィーアー WIXOSS!：握手した→各3枚', `T.base(); var u=T.put(0,"PR-Di007","hand"); var a=S.P[0].hand.length,b=S.P[1].hand.length; T.q=[true]; await T.us(u); return [S.P[0].hand.length-a, S.P[1].hand.length-b];`, r=>r[0]===3&&r[1]===3);
T('PR-Di007 ウィーアー WIXOSS!：握手しない→1枚引き【エナチャージ1】', `T.base(); var u=T.put(0,"PR-Di007","hand"); var a=S.P[0].hand.length,e=S.P[0].ener.length; T.q=[false]; await T.us(u); return [S.P[0].hand.length-a, S.P[0].ener.length-e];`, r=>r[0]===1&&r[1]===1);
T('PR-Di013 飛躍する蓄積：エクシードなしは1つだけ（③アタック時トラッシュ）', `T.base(); var ce=center(0); var u=T.put(0,"PR-Di013","hand"); T.q=[2]; await T.us(u); var g=modsOf(ce,"gain").map(m=>m.v.split("#")[0]); var o=T.put(1,T.V2,"signi",0); T.q=[]; await T.run(0, async()=>{ fire("attack",{u:ce,p:0,lrig:true}); }); return [g, T.zone(o)];`, r=>r[0].length===1&&r[0][0]==="p3leap3"&&r[1]==="trash");
T('PR-Di017B REV:アンコーリング：手札3枚捨ててシグニ1体をトラッシュ', `T.base(); var u=T.put(0,"PR-Di017B","signi",0); var o=T.put(1,T.V2,"signi",0); T.hand(0,"WX24-D1-12",3); T.q=[]; await T.au(u,0,{p:0}); return [T.zone(o), S.P[0].hand.length];`, r=>r[0]==="trash"&&r[1]===0);
T('PR-Di035 OPEN DREAM LAND!：トラッシュの＜プリパラ＞3枚を手札に', `T.base(); var id=T.fid(r=>r[4]==="シグニ"&&/プリパラ/.test(r[5])); var t=[0,1,2].map(()=>T.put(0,id,"trash")); var u=T.put(0,"PR-Di035","hand"); T.q=[t]; await T.us(u); return [t.map(T.zone), S.P[0].dreamLand===S.turn];`, r=>r[0].every(z=>z==="hand")&&r[1]===true);
T('PR-Di038 コンボイ：手札1枚で覚醒、覚醒状態ならアタックフェイズ開始時すべて+2000', `T.base(); var u=T.put(0,"PR-Di038","signi",0); var v=T.put(0,T.V2,"signi",1); T.hand(0,"WX24-D1-12",1); var p0=power(v); T.q=[]; await T.ac(u,0); var aw=!!C(u).awake; await T.au(u,0,{p:0}); return [aw, power(v)-p0];`, r=>r[0]===true&&r[1]===2000);
T('PR-Di039 メガトロン：《無》で覚醒、覚醒状態ならシグニ1体－3000', `T.base(); var u=T.put(0,"PR-Di039","signi",0); T.ener(0,"WX24-D1-11",1); var o=T.put(1,T.V2,"signi",0); var p0=power(o); T.q=[]; await T.ac(u,0); await T.au(u,0,{p:0}); return [!!C(u).awake, p0-power(o)];`, r=>r[0]===true&&r[1]===3000);
T('SP38-007 ヴィクティム・メモリーズ：10枚見て1枚手札、残りはデッキに戻る', `T.base(); var u=T.put(0,"SP38-007","hand"); var d=S.P[0].deck.length, h=S.P[0].hand.length; T.q=[]; await T.us(u); return [S.P[0].hand.length-h, d-S.P[0].deck.length];`, r=>r[0]===1&&r[1]===1);
T('SP38-008 轟炎 花代・爾転：自分ターン中央のシグニ+5000、《赤》×3で次のアタックは【ガード】できない', `T.base("RED ALT AMBITION","WHITE ALT HOPE","SP38-008","WX24-D1-04"); var m=T.put(0,T.V2,"signi",1), l=T.put(0,T.V2,"signi",0); var d=power(m)-power(l); T.ener(0,"WX24-D2-11",3); T.q=[]; await T.ac(center(0),0); return [d, S.P[0].hayate===S.turn];`, r=>r[0]===5000&&r[1]===true);
// SPDi43
T('SPDi43-01 ゆかゆか：ターン終了時、《無》×2を払えない対戦相手はシグニ2体をトラッシュ', `T.base("WHITE ALT HOPE","BLACK ALT DESIRE","${S43(1)}"); var a=T.put(1,T.V2,"signi",0), b=T.put(1,T.V2,"signi",1), c=T.put(1,T.V2,"signi",2); T.q=[]; await T.au(center(0),0,{p:0}); return [a,b,c].filter(x=>T.zone(x)==="trash").length;`, r=>r===2);
T('SPDi43-02 まほまほ：アタックフェイズ開始時、手札を捨てない対戦相手に①デッキ8枚トラッシュ', `T.base("BLACK ALT DESIRE","WHITE ALT HOPE","${S43(2)}"); var t=S.P[1].trash.length; T.q=[0]; await T.au(center(0),0,{p:0}); return S.P[1].trash.length-t;`, r=>r===8);
T('SPDi43-03 エクス・スリーNEO：ルリグの下のカードを【ソウル】に／バーテックスでライフ1枚クラッシュ', `T.base("RED ALT AMBITION","WHITE ALT HOPE","${S43(3)}"); var ce=center(0); var x=T.under(ce,"WX24-D2-02"); var s=T.put(0,T.V2,"signi",0); T.put(0,"WX24-D2-05","ldeck"); T.q=[]; await T.ac(ce,0); var so=soulOf(s)===x; var l=S.P[1].life.length; await T.ac(ce,1); return [so, l-S.P[1].life.length, modsOf(ce,"gain").length];`, r=>r[0]===true&&r[1]===1&&r[2]===1);
T('SPDi43-04 デウス・スリーNEO：バーテックスでトラッシュの3枚を手札、マイナス2倍', `T.base("BLACK ALT DESIRE","WHITE ALT HOPE","${S43(4)}"); var ce=center(0); T.put(0,"WX24-D5-05","ldeck"); var t=[0,1,2].map(()=>T.put(0,"WX24-D5-11","trash")); T.q=[]; await T.ac(ce,1); var o=T.put(1,T.V2,"signi",0); var p0=power(o); FXL.pow(o,-1000,0); return [t.filter(x=>T.zone(x)==="hand").length, p0-power(o)];`, r=>r[0]===3&&r[1]===2000);
T('SPDi43-05 マキナ・スリーNEO：対戦相手がアタックしたとき同じレベルのシグニをトラッシュしてアタック無効', `T.base("BLACK ALT DESIRE","WHITE ALT HOPE","${S43(5)}"); var ce=center(0); T.put(0,"WX24-D5-05","ldeck"); T.q=[]; await T.ac(ce,1); var a=T.put(1,T.V2,"signi",0); var e=T.put(0,T.V2,"ener"); S.tp=1; T.q=[[e]]; await T.run(1, async()=>{ fire("attack",{u:a,p:1}); }); return [T.zone(e), modsOf(a,"negAtk").length];`, r=>r[0]==="trash"&&r[1]===1);
T('SPDi43-06 Yリコーダーガン：アタック時、対戦相手が《無》×2で無効にできる', `T.base("WHITE ALT HOPE","BLACK ALT DESIRE"); var u=T.put(0,"${S43(6)}","signi",0); T.ener(1,"WX24-D5-11",2); T.q=[]; await T.au(u,0,{u:u,p:0}); return [modsOf(u,"negAtk").length, S.P[1].ener.length];`, r=>r[0]===1&&r[1]===0);
T('SPDi43-07 Mランドセル：【出】《黒》で手札を捨てない対戦相手のシグニ－5000', `T.base("BLACK ALT DESIRE","WHITE ALT HOPE"); T.ener(0,"WX24-D5-11",1); var o=T.put(1,T.V2,"signi",0); var p0=power(o); var u=T.put(0,"${S43(7)}","signi",0); T.q=[]; await T.en(u); return p0-power(o);`, r=>r===5000);
T('SPDi43-08 Xヒューマン：【ソウル】で+5000、エクス・スリーNEOと《赤》で12000以下をバニッシュ', `T.base("RED ALT AMBITION","WHITE ALT HOPE","${S43(3)}"); var u=T.put(0,"${S43(8)}","signi",0); var p0=power(u); var x=T.under(center(0),"WX24-D2-02"); attachSoul(x,u); var d=power(u)-p0; T.ener(0,"WX24-D2-11",1); var o=T.put(1,T.V2,"signi",0); T.setPow(o,12000); T.q=[]; await T.au(u,0,{p:0}); return [d, T.zone(o)];`, r=>r[0]===5000&&r[1]==="ener");
T('SPDi43-09 Dクラーケン：【ソウル】で【シャドウ(レベル2以下)】、デウスで能力を失い－5000', `T.base("BLACK ALT DESIRE","WHITE ALT HOPE","${S43(4)}"); var u=T.put(0,"${S43(9)}","signi",0); var x=T.under(center(0),"WX24-D5-02"); attachSoul(x,u); var o=T.put(1,T.V2,"signi",0); var sh=!canTarget(o,u); var p0=power(o); T.q=[]; await T.au(u,0,{p:0}); return [sh, fxLost(o), p0-power(o)];`, r=>r[0]===true&&r[1]===true&&r[2]===5000);
T('SPDi43-10 Mドラゴン：マキナと①対戦相手のデッキ6枚トラッシュ', `T.base("BLACK ALT DESIRE","WHITE ALT HOPE","${S43(5)}"); var u=T.put(0,"${S43(10)}","signi",0); var t=S.P[1].trash.length; T.q=[0]; await T.au(u,0,{p:0}); return S.P[1].trash.length-t;`, r=>r===6);
T('SPDi43-11 MC.LION：《ダウン》でシグニ1体を手札に戻す', `T.base("WHITE ALT HOPE","BLACK ALT DESIRE","${S43(11)}"); var o=T.put(1,T.V2,"signi",0); T.q=[]; await T.ac(center(0),0); return [T.zone(o), C(center(0)).down];`, r=>r[0]==="hand"&&r[1]===true);
T('SPDi43-12 DJ.LOVIT：バイブスMAX後、効果で対戦相手のエナをトラッシュするとアップ', `T.base("RED ALT AMBITION","WHITE ALT HOPE","${S43(12)}"); var ce=center(0); T.q=[]; await T.ac(ce,1); C(ce).down=true; T.ener(1,"WX24-D1-11",2); await T.run(0, async()=>{ S.fxSrc=ce; moveTo(S.P[1].ener[0],{p:1,zone:"trash"}); S.fxSrc=null; }); return C(ce).down;`, r=>r===false);
T('SPDi43-13 VJ.WOLF：《ダウン》で【Sランサー】、バイブスMAX後エナチャージでアップ', `T.base("WHITE ALT HOPE","BLACK ALT DESIRE","${S43(13)}"); var ce=center(0); var s=T.put(0,T.V2,"signi",0); T.q=[]; await T.ac(ce,0); var k=kwsOf(s).some(k=>k.kw==="Sランサー"); C(ce).up=true; C(ce).down=false; await T.ac(ce,1); C(ce).down=true; await T.run(0, async()=>{ FXL.ener(0,1); }); return [k, C(ce).down];`, r=>r[0]===true&&r[1]===false);
T('SPDi43-14 ムジカ：ブレイキングでルリグトラッシュの黒アーツ（コスト3以下）をルリグデッキに', `T.base("BLACK ALT DESIRE","WHITE ALT HOPE","${S43(14)}"); var a=T.put(0,"WX24-P1-028","ltrash"); T.q=[]; await T.ac(center(0),0); return T.zone(a);`, r=>r==="ldeck");
T('SPDi43-15 マドカ：青2枚捨ててシグニ1体をバニッシュ', `T.base("BLUE ALT APPLI","WHITE ALT HOPE","${S43(15)}"); T.hand(0,"WX24-D3-11",2); var o=T.put(1,T.V2,"signi",0); T.q=[]; await T.au(center(0),0,{p:0}); return [T.zone(o), S.P[0].hand.length];`, r=>r[0]==="ener"&&r[1]===0);
T('SPDi43-16 サンガ：シグニの色3種類以上でトラッシュのシグニをエナゾーンに', `T.base("GREEN ALT WANNA","WHITE ALT HOPE","${S43(16)}"); T.put(0,"WX24-D1-11","signi",0); T.put(0,"WX24-D2-11","signi",1); T.put(0,"WX24-D4-11","signi",2); var t=T.put(0,T.V2,"trash"); T.q=[]; await T.au(center(0),0,{p:0}); return T.zone(t);`, r=>r==="ener");
T('SPDi43-17 Lオンプアンプ：スペル使用ターンのアタック時《白》でルリグをアップ', `T.base("WHITE ALT HOPE","BLACK ALT DESIRE","${S43(11)}"); var u=T.put(0,"${S43(17)}","signi",0); C(center(0)).down=true; tf(0).spell=true; T.ener(0,"WX24-D1-11",1); T.q=[]; await T.au(u,1,{u:u,p:0}); return C(center(0)).down;`, r=>r===false);
T('SPDi43-18 Lターンテーブル：DJ.LOVITがダウンしたとき対戦相手のエナ1枚をトラッシュ', `T.base("RED ALT AMBITION","WHITE ALT HOPE","${S43(12)}"); T.put(0,"${S43(18)}","signi",0); T.ener(1,"WX24-D1-11",2); var e=S.P[1].ener.length; T.q=[]; await T.ac(center(0),0); return e-S.P[1].ener.length;`, r=>r>=1);
T('SPDi43-19 Wプロジェクター：VJ.WOLFダウン時パワー合計30000以上で【エナチャージ1】', `T.base("GREEN ALT WANNA","WHITE ALT HOPE","${S43(13)}"); var u=T.put(0,"${S43(19)}","signi",0); var v=T.put(0,T.V2,"signi",1); T.setPow(v,20000); T.put(0,T.V2,"signi",2); var e=S.P[0].ener.length; T.q=[]; await T.ac(center(0),0); return S.P[0].ener.length-e;`, r=>r===1);
T('SPDi43-20 Mミラーボ：ムジカなら《黒》《無》で他のシグニと場所を入れ替える', `T.base("BLACK ALT DESIRE","WHITE ALT HOPE","${S43(14)}"); var u=T.put(0,"${S43(20)}","signi",0); var v=T.put(0,T.V2,"signi",2); T.ener(0,"WX24-D5-11",2); T.q=[]; await T.au(u,0,{u:u,p:0}); return [locate(u).slot, locate(v).slot];`, r=>r[0]===2&&r[1]===0);
T('SPDi43-21 Mドリルアーム：1枚引けば対戦相手も1枚、マドカなら①対戦相手は2枚捨てる', `T.base("BLUE ALT APPLI","WHITE ALT HOPE","${S43(15)}"); var u=T.put(0,"${S43(21)}","signi",0); var a=S.P[0].hand.length,b=S.P[1].hand.length; T.q=[true]; await T.au(u,0,{p:0}); var d=[S.P[0].hand.length-a,S.P[1].hand.length-b]; T.hand(1,"WX24-D1-11",2); var h=S.P[1].hand.length; T.q=[0]; await T.au(u,1,{u:u,p:0}); return d.concat([h-S.P[1].hand.length]);`, r=>r[0]===1&&r[1]===1&&r[2]===2);
T('SPDi43-22 Sテッセン：サンガで色を宣言しエナをトラッシュ、その色を得て【シャドウ】', `T.base("GREEN ALT WANNA","WHITE ALT HOPE","${S43(16)}"); var u=T.put(0,"${S43(22)}","signi",0); T.ener(0,"WX24-D1-11",1); T.q=[0]; await T.au(u,0,{p:0}); var o=T.put(1,"WX24-D1-11","signi",0); return [hasColor(u,"白"), canTarget(o,u)];`, r=>r[0]===true&&r[1]===false);
T('SPDi43-23 アキノ：白のシグニ2体ダウンでレベル2以下を手札に戻す／行こう、てっぺん!', `T.base("WHITE ALT HOPE","BLACK ALT DESIRE","${S43(23)}"); T.put(0,"WX24-D1-11","signi",0); T.put(0,"WX24-D1-12","signi",1); var o=T.put(1,T.V2,"signi",0); T.q=[]; await T.au(center(0),0,{p:0}); var z=T.zone(o); await T.ac(center(0),0); return [z, S.P[0].sBarrier, S.P[0].akino4k===S.turn+1];`, r=>r[0]==="hand"&&r[1]===1&&r[2]===true);
T('SPDi43-24 レイ：青のシグニを2体ダウンして①2枚引く', `T.base("BLUE ALT APPLI","WHITE ALT HOPE","${S43(24)}"); T.put(0,"WX24-D3-11","signi",0); T.put(0,"WX24-D3-12","signi",1); var h=S.P[0].hand.length; T.q=[undefined,0]; await T.au(center(0),0,{p:0}); return S.P[0].hand.length-h;`, r=>r===2);
T('SPDi43-24 レイ 行こう、てっぺん!：対象がアタックしたとき手札3枚捨てないかぎり無効', `T.base("BLUE ALT APPLI","WHITE ALT HOPE","${S43(24)}"); T.q=[]; await T.ac(center(0),0); var a=T.put(1,T.V2,"signi",0); S.turn++; S.tp=1; T.q=[[a]]; await T.run(1, async()=>{ fire("atkStart",{p:1}); }); T.q=[]; await T.run(1, async()=>{ fire("attack",{u:a,p:1}); }); return modsOf(a,"negAtk").length;`, r=>r===1);
T('SPDi43-25 Dr.タマゴ：アタックしたとき対戦相手のシグニをすべてダウンし凍結', `T.base("BLUE ALT APPLI","WHITE ALT HOPE","${S43(25)}"); var a=T.put(1,T.V2,"signi",0), b=T.put(1,T.V2,"signi",1); T.q=[]; await T.au(center(0),0,{u:center(0),p:0,lrig:true}); return [C(a).down&&C(a).frozen, C(b).down&&C(b).frozen];`, r=>r[0]&&r[1]);
T('SPDi43-25 Dr.タマゴ インフレーション：レベル合計3以下なら4枚引く', `T.base("BLUE ALT APPLI","WHITE ALT HOPE","${S43(25)}"); var d0=S.P[0].deck, d1=S.P[1].deck; d0.push(mk(T.V1,0)); d1.push(mk(T.V2,1)); var h=S.P[0].hand.length; T.q=[]; await T.ac(center(0),0); return S.P[0].hand.length-h;`, r=>r===4);
T('SPDi43-26 ノヴァ：アタック時エナの白のシグニをデッキの上に置いて【ルリグバリア】', `T.base("WHITE ALT HOPE","BLACK ALT DESIRE","${S43(26)}"); var e=T.put(0,"WX24-D1-11","ener"); T.q=[[e]]; await T.au(center(0),0,{u:center(0),p:0,lrig:true}); return [T.zone(e), S.P[0].lBarrier];`, r=>r[0]==="deck"&&r[1]===1);
T('SPDi43-27 バン：ルリグのアタックが【ガード】されたとき《緑》《無》でダメージ', `T.base("GREEN ALT WANNA","WHITE ALT HOPE","${S43(27)}"); T.ener(0,"WX24-D4-11",2); var l=S.P[1].life.length; T.q=[]; await T.run(0, async()=>{ fire("guard",{p:1, by:center(0)}); }); return l-S.P[1].life.length;`, r=>r===1);
T('SPDi43-27 バン インフレーション：エナのシグニを場に出し【シャドウ(宣言したパワー)】', `T.base("GREEN ALT WANNA","WHITE ALT HOPE","${S43(27)}"); var e=T.put(0,T.V2,"ener"); T.q=[[e], undefined, (p,sp)=>sp.k==="opt"?sp.opts.indexOf("5000"):window.__defAsk(p,sp), (p,sp)=>sp.k==="opt"?sp.opts.indexOf("5000"):window.__defAsk(p,sp)]; await T.ac(center(0),0); var o=T.put(1,T.V1,"signi",0); return [T.zone(e), canTarget(o,e)];`, r=>r[0]==="signi"&&r[1]===false);
T('SPDi43-28 Aナックル：アキノのアタック時、白3枚捨ててアップし能力を失う', `T.base("WHITE ALT HOPE","BLACK ALT DESIRE","${S43(23)}"); var u=T.put(0,"${S43(28)}","signi",0); var ce=center(0); C(ce).down=true; T.hand(0,"WX24-D1-12",3); T.q=[]; await T.au(u,0,{u:ce,p:0,lrig:true}); return [C(ce).down, fxLost(ce)];`, r=>r[0]===false&&r[1]===true);
T('SPDi43-29 Rピア：レイでレベル1のシグニを青1枚捨ててデッキの一番下／【出】凍結', `T.base("BLUE ALT APPLI","WHITE ALT HOPE","${S43(24)}"); var u=T.put(0,"${S43(29)}","signi",0); var o=T.put(1,T.V1,"signi",0); T.q=[]; await T.en(u); var fr=!!C(o).frozen; T.hand(0,"WX24-D3-11",1); await T.au(u,0,{p:0}); return [fr, T.zone(o)];`, r=>r[0]===true&&r[1]==="deck");
T('SPDi43-30 Tヒュドラム：タマゴで①ダウンして対戦相手は2枚捨てる', `T.base("BLUE ALT APPLI","WHITE ALT HOPE","${S43(25)}"); var u=T.put(0,"${S43(30)}","signi",0); T.hand(1,"WX24-D1-11",2); T.q=[0,true]; await T.au(u,0,{p:0}); return [C(u).down, S.P[1].hand.length];`, r=>r[0]===true&&r[1]===0);
T('SPDi43-31 Nフライングギター：公開したカードがレベル3なら次のターンまで+3000', `T.base("WHITE ALT HOPE","BLACK ALT DESIRE"); var u=T.put(0,"${S43(31)}","signi",0); var p0=power(u); S.P[0].deck.push(mk("WX24-D1-19",0)); T.q=[]; await T.au(u,0,{p:0}); return power(u)-p0;`, r=>r===3000);
T('SPDi43-31 Nフライングギター：レベル2なら次の対戦相手のターン、アーツとスペルのコスト+《無×2》', `T.base("WHITE ALT HOPE","BLACK ALT DESIRE"); var u=T.put(0,"${S43(31)}","signi",0); S.P[0].deck.push(mk(T.V2,0)); T.q=[]; await T.au(u,0,{p:0}); return S.P[1].useTax===S.turn+1;`, r=>r===true);
T('SPDi43-32 Bグレートソード：対戦相手は1枚引ける／バンなら《緑》で【Sランサー】', `T.base("GREEN ALT WANNA","WHITE ALT HOPE","${S43(27)}"); var u=T.put(0,"${S43(32)}","signi",0); var h=S.P[1].hand.length; T.q=[0]; await T.au(u,0,{p:0}); T.ener(0,"WX24-D4-11",1); T.q=[]; await T.ac(u,0); return [S.P[1].hand.length-h, kwsOf(u).some(k=>k.kw==="Sランサー")];`, r=>r[0]===1&&r[1]===true);
// SPDi47
var rc=`for (var i=0;i<4;i++) T.put(0,"WX24-D1-05","ltrash");`;
T('SPDi47-02 ジール(サークルオブライフ)：【アサシン】と対戦相手のエナ3枚トラッシュ', `T.base("RED ALT AMBITION","WHITE ALT HOPE","${S47(2)}"); ${rc} var s=T.put(0,T.V2,"signi",0); T.ener(1,"WX24-D1-11",4); T.q=[]; await T.ac(center(0),1); return [kwsOf(s).some(k=>k.kw==="アサシン"), S.P[1].ener.length];`, r=>r[0]===true&&r[1]===1);
T('SPDi47-03 リップル(サークルオブライフ)：3枚引き捨てたらシグニ1体をデッキの一番下', `T.base("BLUE ALT APPLI","WHITE ALT HOPE","${S47(3)}"); ${rc} var o=T.put(1,T.V2,"signi",0); T.q=[]; await T.ac(center(0),1); return T.zone(o);`, r=>r==="deck");
T('SPDi47-04 ミーティア(サークルオブライフ)：エナのシグニを場に出し、すべて+10000と【シャドウ】', `T.base("GREEN ALT WANNA","WHITE ALT HOPE","${S47(4)}"); ${rc} var e=T.put(0,T.V2,"ener"); var p0=10000; T.q=[[e]]; await T.ac(center(0),1); var o=T.put(1,T.V2,"signi",0); return [T.zone(e), power(e), canTarget(o,e)];`, r=>r[0]==="signi"&&r[1]===20000&&r[2]===false);
T('SPDi47-05 ヴィオラ(サークルオブライフ)：合計－20000を割り振る', `T.base("BLACK ALT DESIRE","WHITE ALT HOPE","${S47(5)}"); ${rc} var a=T.put(1,T.V2,"signi",0), b=T.put(1,T.V2,"signi",1); T.setPow(a,30000); T.setPow(b,30000); T.q=[[a], (p,sp)=>11, [b], (p,sp)=>7]; await T.ac(center(0),1); return [30000-power(a), 30000-power(b), S.P[1].banRemove===S.turn];`, r=>r[0]===12000&&r[1]===8000&&r[2]===true);
// WXDi-D02 別版
T('WXDi-D02-13A 【センター】アンジュ レベル3：【出】シグニ1体を手札に戻し1枚引く', `T.base(); var o=T.put(1,T.V2,"signi",0); var u=T.put(0,"WXDi-D02-13A","lrig",1); var h=S.P[0].hand.length; T.q=[]; await T.en(u); return [T.zone(o), S.P[0].hand.length-h];`, r=>r[0]==="hand"&&r[1]===1);
T('WXDi-D02-16T 【センター】とこ レベル3：【出】トラッシュの＜バーチャル＞2枚を手札に', `T.base(); var t=[0,1].map(()=>T.put(0,"WXDi-D02-20","trash")); var u=T.put(0,"WXDi-D02-16T","lrig",1); T.q=[t]; await T.en(u); return t.map(T.zone);`, r=>r.every(z=>z==="hand"));
T('WXDi-D02-17AT 【アシスト】リゼ レベル1：7枚見て白の＜バーチャル＞を2枚まで手札に', `T.base(); var d=S.P[0].deck; d.push(mk("WXDi-D02-20",0)); d.push(mk("WXDi-D02-21",0)); var u=T.put(0,"WXDi-D02-17AT","lrig",0); var h=S.P[0].hand.length; T.q=[]; await T.en(u); return S.P[0].hand.length-h;`, r=>r===2);
T('WXDi-D02-18AT 【アシスト】リゼ レベル2：5枚見て＜バーチャル＞を2枚まで場に出す', `T.base(); var d=S.P[0].deck; d.push(mk("WXDi-D02-20",0)); d.push(mk("WXDi-D02-21",0)); var u=T.put(0,"WXDi-D02-18AT","lrig",0); T.q=[]; await T.en(u); return signiOf(0).length;`, r=>r===2);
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
