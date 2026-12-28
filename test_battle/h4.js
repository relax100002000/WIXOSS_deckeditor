const { chromium } = require('playwright');
const fs = require('fs');
const HARN = fs.readFileSync(__dirname + '/harness.js', 'utf8') + '\n' + fs.readFileSync(__dirname + '/verify/hx.js', 'utf8');
const tests = [];
const T = (name, fn, chk) => tests.push({ name, fn, chk });
const B = 'BLUE ALT APPLI', G = 'GREEN ALT WANNA', K = 'BLACK ALT DESIRE', W = 'WHITE ALT HOPE', R = 'RED ALT AMBITION';
const D3 = n => 'WX24-D3-' + String(n).padStart(2, '0'), D4 = n => 'WX24-D4-' + String(n).padStart(2, '0'), D5 = n => 'WX24-D5-' + String(n).padStart(2, '0');







const C1=n=>'WX26-CP1-'+String(n).padStart(3,'0');
const RC=`for (var i=0;i<4;i++) T.put(0,"WX24-D1-05","ltrash");`;
const PW="WX26-CP1-062", PR="WX26-CP1-070", PB="WX26-CP1-078", PG="WX26-CP1-086", PK="WX26-CP1-094";
const SONG=(id,col)=>`T.base("${col||"WHITE ALT HOPE"}","BLACK ALT DESIRE","WX26-CP1-028"); T.put(0,"${id}","ener");`;
// アーツ
T('001 FUTURE SESSION①：【シグニバリア】', `T.base(); var u=T.put(0,"${C1(1)}","hand"); T.q=[0]; await T.us(u); return S.P[0].sBarrier;`, r=>r===1);
T('002 雪花繚乱：「アタックできない」＋5枚から1枚', `T.base(); var u=T.put(0,"${C1(2)}","hand"); var o=T.put(1,T.V2,"signi",0); var h=S.P[0].hand.length; T.q=[]; await T.us(u); return [cantAttack(o), S.P[0].hand.length-h];`, r=>r[0]===true&&r[1]===1);
T('003 TRIAD FORCE①：センタールリグのレベル分引く', `T.base(); var u=T.put(0,"${C1(3)}","hand"); var h=S.P[0].hand.length; T.q=[0,0]; await T.us(u); return S.P[0].hand.length-h;`, r=>r===3);
T('003 TRIAD FORCE②：＜プリオケ＞2枚捨ててライフ1枚クラッシュ', `T.base(); var u=T.put(0,"${C1(3)}","hand"); T.hand(0,"${PB}",2); var l=S.P[1].life.length; T.q=[1]; await T.us(u); return l-S.P[1].life.length;`, r=>r===1);
T('004 OVER THE BLAZE：12000以下に「アタックできない」、手札2枚まで補充', `T.base(); var u=T.put(0,"${C1(4)}","hand"); var o=T.put(1,T.V2,"signi",0); T.q=[]; await T.us(u); return [cantAttack(o), S.P[0].hand.length];`, r=>r[0]===true&&r[1]>=2);
T('005 Super Higher Dreamer!!!①：5枚引き2枚捨てる', `T.base(); var u=T.put(0,"${C1(5)}","hand"); var h=S.P[0].hand.length; T.q=[0]; await T.us(u); return S.P[0].hand.length-h;`, r=>r===3);
T('006 イノセントコール：ダウン＋2枚引き1枚デッキ下', `T.base(); var u=T.put(0,"${C1(6)}","hand"); var o=T.put(1,T.V2,"signi",0); var h=S.P[0].hand.length; T.q=[]; await T.us(u); return [C(o).down, S.P[0].hand.length-h];`, r=>r[0]===true&&r[1]===1);
T('007 TRINITY DIVINE①：エナの＜プリオケ＞を場に出し【Sランサー】', `T.base(); var u=T.put(0,"${C1(7)}","hand"); var e=T.put(0,"${PG}","ener"); T.q=[0]; await T.us(u); return [T.zone(e), kwsOf(e).some(k=>k.kw==="Sランサー")];`, r=>r[0]==="signi"&&r[1]===true);
T('008 激光 It’s ME!：エナ2枚手札、次のアタック無効', `T.base(); var u=T.put(0,"${C1(8)}","hand"); T.ener(0,"WX24-D1-11",2); var o=T.put(1,T.V2,"signi",0); var h=S.P[0].hand.length; T.q=[]; await T.us(u); return [S.P[0].hand.length-h, modsOf(o,"negAtk").length];`, r=>r[0]===2&&r[1]===1);
T('009 ONENESS HARMONY②：能力を失い－30000', `T.base(); var u=T.put(0,"${C1(9)}","hand"); var o=T.put(1,T.V2,"signi",0); T.setPow(o,40000); T.q=[1]; await T.us(u); return [fxLost(o), power(o)];`, r=>r[0]===true&&r[1]===10000);
T('010 Monochrome Eden：トラッシュ1枚手札、アタックしたとき－20000', `T.base(); var u=T.put(0,"${C1(10)}","hand"); var t=T.put(0,T.V2,"trash"); var o=T.put(1,T.V2,"signi",0); T.q=[]; await T.us(u); S.tp=1; await T.run(1, async()=>{ fire("attack",{u:o,p:1}); }); return [T.zone(t), T.zone(o)];`, r=>r[0]==="hand"&&r[1]!=="signi");
T('011 この輝きは永遠に!②：白の＜プリオケ＞で10000以下をトラッシュ', `T.base(); T.put(0,"${PW}","signi",0); var u=T.put(0,"${C1(11)}","hand"); var o=T.put(1,T.V2,"signi",0); T.q=[1]; await T.us(u); return T.zone(o);`, r=>r==="trash");
T('011 この輝きは永遠に!②：白の＜プリオケ＞がなければ何もしない', `T.base(); var u=T.put(0,"${C1(11)}","hand"); var o=T.put(1,T.V2,"signi",0); T.q=[1]; await T.us(u); return T.zone(o);`, r=>r==="signi");
T('012 ジール・ライジングヴォルケーノ：10000以下バニッシュ', `T.base(); var u=T.put(0,"${C1(12)}","hand"); var o=T.put(1,T.V2,"signi",0); T.q=[]; await T.us(u); return T.zone(o);`, r=>r==="ener");
T('013 ジール・ファイアクリティカル②：赤の＜プリオケ＞で12000以下', `T.base(); T.put(0,"${PR}","signi",0); var u=T.put(0,"${C1(13)}","hand"); var o=T.put(1,T.V2,"signi",0); T.setPow(o,12000); T.q=[1]; await T.us(u); return T.zone(o);`, r=>r==="ener");
T('014 リップル・シャイニーストリーム：－10000', `T.base(); var u=T.put(0,"${C1(14)}","hand"); var o=T.put(1,T.V2,"signi",0); T.setPow(o,15000); T.q=[]; await T.us(u); return power(o);`, r=>r===5000);
T('015 リップル・ハンマースプラッシュ②：青の＜プリオケ＞で10000以下をデッキ下', `T.base(); T.put(0,"${PB}","signi",0); var u=T.put(0,"${C1(15)}","hand"); var o=T.put(1,T.V2,"signi",0); T.q=[1]; await T.us(u); return T.zone(o);`, r=>r==="deck");
T('016 ミーティア・アステロイドシャワー：10000以下をエナ', `T.base(); var u=T.put(0,"${C1(16)}","hand"); var o=T.put(1,T.V2,"signi",0); T.q=[]; await T.us(u); return T.zone(o);`, r=>r==="ener");
T('017 ミーティア・ロケットストライク②：緑の＜プリオケ＞で12000以下をエナ', `T.base(); T.put(0,"${PG}","signi",0); var u=T.put(0,"${C1(17)}","hand"); var o=T.put(1,T.V2,"signi",0); T.setPow(o,12000); T.q=[1]; await T.us(u); return T.zone(o);`, r=>r==="ener");
T('018 気高く咲いた雪の花!②：黒の＜プリオケ＞で－12000', `T.base(); T.put(0,"${PK}","signi",0); var u=T.put(0,"${C1(18)}","hand"); var o=T.put(1,T.V2,"signi",0); T.setPow(o,20000); T.q=[1]; await T.us(u); return power(o);`, r=>r===8000);
T('019 ヴィオラ クロス ネージュ①：10000以下を手札に戻す', `T.base(); var u=T.put(0,"${C1(19)}","hand"); var o=T.put(1,T.V2,"signi",0); T.q=[0]; await T.us(u); return T.zone(o);`, r=>r==="hand");
T('020 ゼッタイ歌姫宣言ッ!：＜プリオケ＞2枚手札＋リミットアッパー', `T.base(); S.P[0].deck.push(mk("${PB}",0)); S.P[0].deck.push(mk("${PR}",0)); var u=T.put(0,"${C1(20)}","hand"); var h=S.P[0].hand.length; T.q=[]; await T.us(u); return [S.P[0].hand.length-h, !!S.P[0].limitUpper];`, r=>r[0]===2&&r[1]===true);
T('021 君とつなぐオーケストラ：＜プリオケ＞1枚手札1枚エナ＋リミットアッパー', `T.base(); S.P[0].deck.push(mk("${PB}",0)); S.P[0].deck.push(mk("${PR}",0)); var u=T.put(0,"${C1(21)}","hand"); var h=S.P[0].hand.length, e=S.P[0].ener.length; T.q=[]; await T.us(u); return [S.P[0].hand.length-h, S.P[0].ener.length-e, !!S.P[0].limitUpper];`, r=>r[0]===1&&r[1]===1&&r[2]===true);
T('022 QUINTET PULSE：3枚から1枚手札、残りエナ', `T.base(); var t=[0,1,2].map(()=>T.put(0,"${PB}","trash")); var u=T.put(0,"${C1(22)}","hand"); var h=S.P[0].hand.length, e=S.P[0].ener.length; T.q=[]; await T.us(u); return [S.P[0].hand.length-h, S.P[0].ener.length-e];`, r=>r[0]===1&&r[1]===2);
T('023 エスコート ダイヤモンド①：シグニがなければ手札の＜プリオケ＞を場に', `T.base(); var x=T.hand(0,"${PB}",1)[0]; var u=T.put(0,"${C1(23)}","hand"); T.q=[0]; await T.us(u); return T.zone(x);`, r=>r==="signi");
T('023 エスコート ダイヤモンド②：＜プリオケ＞があればルリグによるダメージを受けない', `T.base(); T.put(0,"${PB}","signi",0); var u=T.put(0,"${C1(23)}","hand"); T.q=[1]; await T.us(u); return (S.P[0].shields||[]).some(s=>s.lrigOnly);`, r=>r===true);
// ルリグ
T('028 プリンセス・ネージュ レベル3：エクシード3でルリグの能力を失わせシグニをトラッシュ', `T.base("WHITE ALT HOPE","BLACK ALT DESIRE","${C1(28)}"); for (var i=0;i<3;i++) T.under(center(0),"WX24-D1-02"); var o=T.put(1,T.V2,"signi",0); T.q=[(p,sp)=>sp.uids.slice(0,3)]; await T.ac(center(0),1); return [fxLost(center(1)), T.zone(o)];`, r=>r[0]===true&&r[1]==="trash");
T('036 プリンセス・リップル レベル3：4枚引く', `T.base("BLUE ALT APPLI","WHITE ALT HOPE","${C1(36)}"); for (var i=0;i<3;i++) T.under(center(0),"WX24-D3-02"); var h=S.P[0].hand.length; T.q=[(p,sp)=>sp.uids.slice(0,3),[]]; await T.ac(center(0),1); return S.P[0].hand.length-h;`, r=>r===4);
T('040 プリンセス・ミーティア レベル3：すべてのシグニ+3000', `T.base("GREEN ALT WANNA","WHITE ALT HOPE","${C1(40)}"); for (var i=0;i<3;i++) T.under(center(0),"WX24-D4-02"); var s=T.put(0,T.V2,"signi",0); T.q=[(p,sp)=>sp.uids.slice(0,3)]; await T.ac(center(0),1); return power(s);`, r=>r===13000);
T('044 プリンセス・ヴィオラ レベル3：バニッシュはトラッシュ、－15000', `T.base("BLACK ALT DESIRE","WHITE ALT HOPE","${C1(44)}"); for (var i=0;i<3;i++) T.under(center(0),"WX24-D5-02"); var o=T.put(1,T.V2,"signi",0); T.q=[(p,sp)=>sp.uids.slice(0,3)]; await T.ac(center(0),1); return [S.P[1].banishTrash===S.turn, T.zone(o)];`, r=>r[0]===true&&r[1]==="trash");
// シグニ
T('045 花の騎士ピュリティ：アタック時レベル分エナの＜プリオケ＞で手札に戻す', `T.base(); var u=T.put(0,"${C1(45)}","signi",0); T.ener(0,"${PB}",2); var o=T.put(1,T.V2,"signi",0); T.q=[]; await T.au(u,0,{u:u,p:0}); return T.zone(o);`, r=>r==="hand");
T('046 ジール&ネージュ：《ダウン》で上が＜プリオケ＞なら1枚引く', `T.base(); var u=T.put(0,"${C1(46)}","signi",0); S.P[0].deck.push(mk("${PB}",0)); var h=S.P[0].hand.length; await T.ac(u,0); return S.P[0].hand.length-h;`, r=>r===1);
T('047 ヴィオラ&ネージュ：《ダウン》＜プリオケ＞2枚でトラッシュの《ガード》シグニを手札', `T.base(); var u=T.put(0,"${C1(47)}","signi",0); T.hand(0,"${PB}",2); var g=T.put(0,"${C1(102)}","trash"); T.q=[]; await T.ac(u,0); return T.zone(g);`, r=>r==="hand");
T('048 ジール(テイクミーハイヤー)：すべて＜プリオケ＞なら8000以下をバニッシュ', `T.base(); var u=T.put(0,"${C1(48)}","signi",0); var o=T.put(1,T.V1,"signi",0); T.q=[]; await T.au(u,0,{p:0}); return T.zone(o);`, r=>r==="ener");
T('049 リップル&ジール：エナの＜プリオケ＞3枚で【アサシン】', `T.base(); var u=T.put(0,"${C1(49)}","signi",0); T.ener(0,"${PB}",3); T.q=[]; await T.ac(u,0); return kwsOf(u).some(k=>k.kw==="アサシン");`, r=>r===true);
T('050 ネージュ&ジール：＜プリオケ＞を捨てて【エナチャージ1】', `T.base(); var u=T.put(0,"${C1(50)}","signi",0); T.hand(0,"${PB}",1); var e=S.P[0].ener.length; T.q=[]; await T.ac(u,0); return S.P[0].ener.length-e;`, r=>r===1);
T('051 リップル(テイクミーハイヤー)：捨てた＜プリオケ＞1枚につき－5000', `T.base(); var u=T.put(0,"${C1(51)}","signi",0); T.hand(0,"${PB}",2); var o=T.put(1,T.V2,"signi",0); T.setPow(o,20000); T.q=[undefined,(p,sp)=>sp.uids.slice(0,2)]; await T.au(u,0,{u:u,p:0}); return power(o);`, r=>r===10000);
T('052 ミーティア&リップル：手札5枚以上で+5000、すべて＜プリオケ＞で2枚引く', `T.base(); var u=T.put(0,"${C1(52)}","signi",0); var p0=power(u); T.hand(0,"WX24-D1-12",5); var d=power(u)-p0; var h=S.P[0].hand.length; await T.au(u,0,{p:0}); return [d, S.P[0].hand.length-h];`, r=>r[0]===5000&&r[1]===2);
T('053 ジール&リップル：青の＜プリオケ＞を捨てた枚数だけ対戦相手も捨てる', `T.base(); var u=T.put(0,"${C1(53)}","signi",0); T.hand(0,"${PB}",2); T.hand(1,T.V2,3); T.q=[(p,sp)=>sp.uids.slice(0,2)]; await T.au(u,0,{p:0}); return S.P[1].hand.length;`, r=>r===1);
T('054 ミーティア(テイクミーハイヤー)：半分以下をバニッシュ', `T.base(); var u=T.put(0,"${C1(54)}","signi",0); var o=T.put(1,T.V1,"signi",0); T.q=[]; await T.au(u,0,{p:0}); return T.zone(o);`, r=>r==="ener");
T('056 リップル&ミーティア：他の＜プリオケ＞+7000、【出】他の＜プリオケ＞で【エナチャージ1】', `T.base(); var v=T.put(0,"${PB}","signi",1); var u=T.put(0,"${C1(56)}","signi",0); var e=S.P[0].ener.length; T.q=[]; await T.en(u); var p0=power(v); await T.au(u,0,{p:0}); return [S.P[0].ener.length-e, power(v)-p0];`, r=>r[0]===1&&r[1]===7000);
T('057 花の騎士シンシア：《黒》でトラッシュの＜プリオケ＞1枚につき－1000', `T.base(); var u=T.put(0,"${C1(57)}","signi",0); for (var i=0;i<5;i++) T.put(0,"${PB}","trash"); T.ener(0,"WX24-D5-11",1); var o=T.put(1,T.V2,"signi",0); T.q=[]; await T.au(u,0,{p:0}); return 10000-power(o);`, r=>r===5000);
T('059 ミーティア&ヴィオラ：トラッシュ5枚で+3000、10枚で【シャドウ】', `T.base(); var u=T.put(0,"${C1(59)}","signi",0); var p0=power(u); for (var i=0;i<10;i++) T.put(0,"${PB}","trash"); var o=T.put(1,T.V2,"signi",0); return [power(u)-p0, canTarget(o,u)];`, r=>r[0]===3000&&r[1]===false);
T('060 古海える：【出】＜プリオケ＞を捨てて5枚から1枚', `T.base(); T.hand(0,"${PB}",1); var u=T.put(0,"${C1(60)}","signi",0); var h=S.P[0].hand.length; T.q=[]; await T.en(u); return S.P[0].hand.length-h;`, r=>r===0);
T('061 奏美えな&ろな：他の＜プリオケ＞でターン終了時+5000', `T.base(); var u=T.put(0,"${C1(61)}","signi",0); T.put(0,"${PB}","signi",1); var p0=power(u); await T.au(u,0,{p:0}); return power(u)-p0;`, r=>r===5000);
T('062 姫崎みらい【歌のカケラ】：能力を失わせ8000以下を手札に', `${SONG(C1(62))} var o=T.put(1,T.V1,"signi",0); T.q=[]; await T.ac(center(0),0); return T.zone(o);`, r=>r==="hand");
T('063 風花りり(ちびキャラ)：ターン終了時＜プリオケ＞すべて+2000', `T.base(); var u=T.put(0,"${C1(63)}","signi",0); var v=T.put(0,"${PB}","signi",1); var p0=power(v); await T.au(u,0,{p:0}); return power(v)-p0;`, r=>r===2000);
T('064 ネージュ(雪の花)：《ダウン》＜プリオケ＞1枚で5000以下を手札に', `T.base(); var u=T.put(0,"${C1(64)}","signi",0); T.hand(0,"${PB}",1); var o=T.put(1,T.V1,"signi",0); T.q=[]; await T.ac(u,0); return T.zone(o);`, r=>r==="hand");
T('065 風花りり(私服)：《無》自身をトラッシュしてピュリティを場に', `T.base(); var u=T.put(0,"${C1(65)}","signi",0); T.ener(0,"WX24-D1-11",1); var p=T.put(0,"${C1(45)}","trash"); T.q=[]; await T.ac(u,0); return [T.zone(u), T.zone(p)];`, r=>r[0]==="trash"&&r[1]==="signi");
T('066 トーマ：エナの＜プリオケ＞1枚につき+1000、15000以上でトラッシュして【ルリグバリア】', `T.base(); var u=T.put(0,"${C1(66)}","signi",0); T.put(0,"${PB}","signi",1); T.ener(0,"${PB}",7); await T.au(u,0,{p:0}); return [T.zone(u), S.P[0].lBarrier];`, r=>r[0]==="trash"&&r[1]===1);
T('067 ネージュ(蕾を開き)：《ダウン》＜プリオケ＞1枚で8000以下を手札に', `T.base(); var u=T.put(0,"${C1(67)}","signi",0); T.hand(0,"${PB}",1); var o=T.put(1,T.V1,"signi",0); T.q=[]; await T.ac(u,0); return T.zone(o);`, r=>r==="hand");
T('068 馳川はやて：他の＜プリオケ＞でアタック時①②（捨てて引く・エナ）', `T.base(); var u=T.put(0,"${C1(68)}","signi",0); T.put(0,"${PB}","signi",1); T.hand(0,"WX24-D1-12",2); var e=S.P[0].ener.length; T.q=[0,0]; await T.au(u,0,{u:u,p:0}); return [S.P[0].hand.length, S.P[0].ener.length-e];`, r=>r[0]===1&&r[1]===1);
T('070 迫水あさぎ【歌のカケラ】：4枚からシグニ2枚まで場に', `${SONG(C1(70))} S.P[0].deck.push(mk(T.V1,0)); S.P[0].deck.push(mk(T.V2,0)); T.q=[]; await T.ac(center(0),0); return signiOf(0).length;`, r=>r===2);
T('071 識辺かがり(ちびキャラ)：他の＜プリオケ＞で2000以下（手札2枚以下なら3000以下）をバニッシュ', `T.base(); var u=T.put(0,"${C1(71)}","signi",0); T.put(0,"${PB}","signi",1); var o=T.put(1,T.V1,"signi",0); T.setPow(o,3000); T.q=[]; await T.au(u,0,{p:0}); return T.zone(o);`, r=>r==="ener");
T('072 ジール(熱情のリズム)：【出】エナの＜プリオケ＞で、手札0枚なら8000以下をバニッシュ', `T.base(); T.put(0,"${PB}","ener"); var o=T.put(1,T.V1,"signi",0); T.setPow(o,8000); var u=T.put(0,"${C1(72)}","signi",0); T.q=[]; await T.en(u); return T.zone(o);`, r=>r==="ener");
T('074 カメオさん：他の＜プリオケ＞で共通しないエナをトラッシュ', `T.base(); var u=T.put(0,"${C1(74)}","signi",0); T.put(0,"${PB}","signi",1); T.ener(1,"WX24-D1-11",1); T.q=[]; await T.au(u,0,{p:0}); return S.P[1].ener.length;`, r=>r===0);
T('076 陽ノ下なつ：ターン終了時、他の＜プリオケ＞+手札×1000', `T.base(); var u=T.put(0,"${C1(76)}","signi",0); var v=T.put(0,"${PB}","signi",1); T.hand(0,"WX24-D1-12",3); var p0=power(v); T.q=[]; await T.au(u,0,{p:0}); return power(v)-p0;`, r=>r===3000);
T('077 佐藤かえで【歌のカケラ】：《無》×2払わない対戦相手は2枚捨てる', `${SONG(C1(77))} T.hand(1,T.V2,3); T.q=[]; await T.ac(center(0),0); return S.P[1].hand.length;`, r=>r===1);
T('078 曽本さき【歌のカケラ】：2枚引く', `${SONG(C1(78))} var h=S.P[0].hand.length; T.q=[]; await T.ac(center(0),0); return S.P[0].hand.length-h;`, r=>r===2);
T('079 空野みなも(ちびキャラ)：他の＜プリオケ＞で1枚引く', `T.base(); var u=T.put(0,"${C1(79)}","signi",0); T.put(0,"${PB}","signi",1); var h=S.P[0].hand.length; await T.au(u,0,{p:0}); return S.P[0].hand.length-h;`, r=>r===1);
T('080 リップル(響け)：《ダウン》＜プリオケ＞1枚で－5000', `T.base(); var u=T.put(0,"${C1(80)}","signi",0); T.hand(0,"${PB}",1); var o=T.put(1,T.V2,"signi",0); T.q=[]; await T.ac(u,0); return 10000-power(o);`, r=>r===5000);
T('082 ドドメさん：他の＜プリオケ＞に「アタックしたとき対戦相手は1枚捨てる」', `T.base(); var u=T.put(0,"${C1(82)}","signi",0); var v=T.put(0,"${PB}","signi",1); T.hand(1,T.V2,2); T.q=[]; await T.au(u,0,{p:0}); await T.run(0, async()=>{ fire("attack",{u:v,p:0}); }); return S.P[1].hand.length;`, r=>r===1);
T('083 リップル(女の子の一生懸命)：《ダウン》＜プリオケ＞1枚で－8000', `T.base(); var u=T.put(0,"${C1(83)}","signi",0); T.hand(0,"${PB}",1); var o=T.put(1,T.V2,"signi",0); T.q=[]; await T.ac(u,0); return 10000-power(o);`, r=>r===8000);
T('084 根津あいこ：エナの＜プリオケ＞で他の＜プリオケ＞に【ランサー】', `T.base(); var u=T.put(0,"${C1(84)}","signi",0); var v=T.put(0,"${PB}","signi",1); T.put(0,"${PB}","ener"); T.q=[]; await T.au(u,0,{p:0}); return kwsOf(v).some(k=>k.kw==="ランサー");`, r=>r===true);
T('085 葉加瀬まなび：ターン終了時、上がレベル2以下の＜プリオケ＞なら【エナチャージ1】', `T.base(); var u=T.put(0,"${C1(85)}","signi",0); S.P[0].deck.push(mk("${PB}",0)); var e=S.P[0].ener.length; await T.au(u,0,{p:0}); return S.P[0].ener.length-e;`, r=>r===1);
T('086 田中まい【歌のカケラ】：エナのシグニを場に出しすべて+3000', `${SONG(C1(86))} var e=T.put(0,T.V2,"ener"); T.q=[]; await T.ac(center(0),0); return [T.zone(e), power(e)];`, r=>r[0]==="signi"&&r[1]===13000);
T('087 一条ながせ(ちびキャラ)：他の＜プリオケ＞で【エナチャージ1】', `T.base(); var u=T.put(0,"${C1(87)}","signi",0); T.put(0,"${PB}","signi",1); var e=S.P[0].ener.length; await T.au(u,0,{p:0}); return S.P[0].ener.length-e;`, r=>r===1);
T('088 ミーティア(あたしのキラキラ)：エナの＜プリオケ＞で【ランサー】', `T.base(); var u=T.put(0,"${C1(88)}","signi",0); T.put(0,"${PB}","ener"); T.q=[]; await T.ac(u,0); return kwsOf(u).some(k=>k.kw==="ランサー");`, r=>r===true);
T('090 ダック軍曹&副官：エナの＜プリオケ＞4枚以上で1枚手札', `T.base(); T.ener(0,"${PB}",4); var h=S.P[0].hand.length; var u=T.put(0,"${C1(90)}","signi",0); T.q=[]; await T.en(u); return S.P[0].hand.length-h;`, r=>r===1);
T('092 富良野まつり：デッキ2枚トラッシュで＜プリオケ＞なら+5000', `T.base(); var u=T.put(0,"${C1(92)}","signi",0); var v=T.put(0,"${PB}","signi",1); S.P[0].deck.push(mk("${PB}",0)); var p0=power(v); T.q=[]; await T.au(u,0,{p:0}); return power(v)-p0;`, r=>r===5000);
T('093 諸星まいん：【出】＜プリオケ＞を捨てて－3000', `T.base(); T.hand(0,"${PB}",1); var o=T.put(1,T.V2,"signi",0); var u=T.put(0,"${C1(93)}","signi",0); T.q=[]; await T.en(u); return 10000-power(o);`, r=>r===3000);
T('094 如月ぼたん【歌のカケラ】：対戦相手のデッキ7枚トラッシュ', `${SONG(C1(94))} var t=S.P[1].trash.length; T.q=[]; await T.ac(center(0),0); return S.P[1].trash.length-t;`, r=>r===7);
T('095 風花すみれ(ちびキャラ)：他の＜プリオケ＞で－2000', `T.base(); var u=T.put(0,"${C1(95)}","signi",0); T.put(0,"${PB}","signi",1); var o=T.put(1,T.V2,"signi",0); T.q=[]; await T.au(u,0,{p:0}); return 10000-power(o);`, r=>r===2000);
T('096 ヴィオラ(雪の花)：【出】エナの＜プリオケ＞で－5000', `T.base(); T.put(0,"${PB}","ener"); var o=T.put(1,T.V2,"signi",0); var u=T.put(0,"${C1(96)}","signi",0); T.q=[]; await T.en(u); return 10000-power(o);`, r=>r===5000);
T('098 グリムさん：他の＜プリオケ＞でデッキ2枚トラッシュ', `T.base(); var u=T.put(0,"${C1(98)}","signi",0); T.put(0,"${PB}","signi",1); var t=S.P[1].trash.length; T.q=[1]; await T.au(u,0,{p:0}); return S.P[1].trash.length-t;`, r=>r===2);
T('099 ヴィオラ(蕾を開き)：【出】エナの＜プリオケ＞で－8000', `T.base(); T.put(0,"${PB}","ener"); var o=T.put(1,T.V2,"signi",0); var u=T.put(0,"${C1(99)}","signi",0); T.q=[]; await T.en(u); return 10000-power(o);`, r=>r===8000);
T('100 ジュエルベル②：トラッシュのレベル1＜プリオケ＞2枚をエナ', `T.base(); T.put(0,"${PB}","trash"); T.put(0,"${PB}","trash"); var u=T.put(0,"${C1(100)}","hand"); var e=S.P[0].ener.length; T.q=[1]; await T.us(u); return S.P[0].ener.length-e;`, r=>r===2);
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
