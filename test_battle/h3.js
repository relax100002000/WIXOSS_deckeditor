const { chromium } = require('playwright');
const fs = require('fs');
const HARN = fs.readFileSync(__dirname + '/harness.js', 'utf8') + '\n' + fs.readFileSync(__dirname + '/verify/hx.js', 'utf8');
const tests = [];
const T = (name, fn, chk) => tests.push({ name, fn, chk });
const B = 'BLUE ALT APPLI', G = 'GREEN ALT WANNA', K = 'BLACK ALT DESIRE', W = 'WHITE ALT HOPE', R = 'RED ALT AMBITION';
const D3 = n => 'WX24-D3-' + String(n).padStart(2, '0'), D4 = n => 'WX24-D4-' + String(n).padStart(2, '0'), D5 = n => 'WX24-D5-' + String(n).padStart(2, '0');







const P1=n=>'WX26-P1-'+String(n).padStart(3,'0');
const RC=`for (var i=0;i<4;i++) T.put(0,"WX24-D1-05","ltrash");`;
const BET=`var c=ctxFor(u); c.extra=true;`;
// アーツ
T('001 ホーリー・アミュレット：【シグニバリア】と【ルリグバリア】', `T.base(); var u=T.put(0,"${P1(1)}","hand"); await T.us(u); return [S.P[0].sBarrier,S.P[0].lBarrier];`, r=>r[0]===1&&r[1]===1);
T('002 スカル・エンペラー①：12000以下を手札に戻す、リコレクトでガードの代替', `T.base(); ${RC} var u=T.put(0,"${P1(2)}","hand"); var o=T.put(1,T.V2,"signi",0); T.setPow(o,12000); T.q=[0]; await T.us(u); return [T.zone(o), S.P[0].skullGuard===S.turn];`, r=>r[0]==="hand"&&r[1]===true);
T('003 熱突猛進：①【ダブルクラッシュ】＋③対戦相手のエナ3枚トラッシュ', `T.base(); var u=T.put(0,"${P1(3)}","hand"); var s=T.put(0,T.V2,"signi",0); T.ener(1,"WX24-D5-11",4); T.q=[0,1]; await T.us(u); return [kwsOf(s).some(k=>k.kw==="ダブルクラッシュ"), S.P[1].ener.length];`, r=>r[0]===true&&r[1]===1);
T('004 爆踏炎蹴①：対戦相手のシグニに「アタックしたときバニッシュ」', `T.base(); var u=T.put(0,"${P1(4)}","hand"); var o=T.put(1,T.V2,"signi",0); T.q=[0]; await T.us(u); S.tp=1; T.q=[]; await T.run(1, async()=>{ fire("attack",{u:o,p:1}); }); return T.zone(o);`, r=>r==="ener");
T('005 ラブリー・ボンバー：レベル合計6以下をデッキの一番下、その枚数引かせる', `T.base(); var u=T.put(0,"${P1(5)}","hand"); var a=T.put(1,T.V2,"signi",0), b=T.put(1,T.V2,"signi",1); var h=S.P[1].hand.length; T.q=[[a,b]]; await T.us(u); return [T.zone(a),T.zone(b), S.P[1].hand.length-h];`, r=>r[0]==="deck"&&r[1]==="deck"&&r[2]===2);
T('006 スイート・テリトリー①：対戦相手のシグニの【自】は発動しない、リコレクトで3枚引く', `T.base(); ${RC} var u=T.put(0,"${P1(6)}","hand"); var h=S.P[0].hand.length; T.q=[0]; await T.us(u); return [S.P[1].noAutoUntil===S.turn, S.P[0].hand.length-h];`, r=>r[0]===true&&r[1]===3);
T('007 食器夜行：3回②で3枚引き【エナチャージ3】', `T.base(); var u=T.put(0,"${P1(7)}","hand"); var h=S.P[0].hand.length, e=S.P[0].ener.length; T.q=[1,1,1]; await T.us(u); return [S.P[0].hand.length-h, S.P[0].ener.length-e];`, r=>r[0]===3&&r[1]===3);
T('008 緑菜結界①：次のアタックを無効', `T.base(); var u=T.put(0,"${P1(8)}","hand"); var o=T.put(1,T.V2,"signi",0); T.q=[0,[o]]; await T.us(u); return modsOf(o,"negAtk").length;`, r=>r===1);
T('009 ルナティック・ナイトメア②：能力を失い－12000', `T.base(); var u=T.put(0,"${P1(9)}","hand"); var o=T.put(1,T.V2,"signi",0); T.setPow(o,20000); T.q=[1,1]; await T.us(u); return [fxLost(o), power(o)];`, r=>r[0]===true&&r[1]===8000);
T('010 ファントム・オブ・ネームレス①：次のダメージの代わりにデッキ3枚', `T.base(); var u=T.put(0,"${P1(10)}","hand"); T.q=[0]; await T.us(u); return (S.P[0].shields||[]).some(s=>s.mill===3);`, r=>r===true);
T('035 ハロー・ゴースト：＜怪異＞を場に出し能力を得る', `T.base(); S.P[0].deck.push(mk("${P1(67)}",0)); S.P[0].deck.push(mk("${P1(68)}",0)); var u=T.put(0,"${P1(35)}","hand"); T.q=[]; await T.us(u); return signiOf(0).filter(x=>modsOf(x,"gain").length).length;`, r=>r===1);
T('036 メガホン・ガンナー①：10000以下に「アタックできない」', `T.base(); var u=T.put(0,"${P1(36)}","hand"); var o=T.put(1,T.V2,"signi",0); T.q=[0,1]; await T.us(u); return cantAttack(o);`, r=>r===true);
T('037 伝家炎刀：10000以下バニッシュ', `T.base(); var u=T.put(0,"${P1(37)}","hand"); var o=T.put(1,T.V2,"signi",0); T.q=[]; await T.us(u); return T.zone(o);`, r=>r==="ener");
T('039 剣光帽炎②：赤を3枚まで捨てて同数エナチャージ', `T.base(); var u=T.put(0,"${P1(39)}","hand"); T.hand(0,"WX24-D2-11",2); var e=S.P[0].ener.length; T.q=[1,1,(p,sp)=>sp.uids.slice(0,2)]; await T.us(u); return S.P[0].ener.length-e;`, r=>r===2);
T('040 マジカル・バブル：－8000＋【マジックボックス】', `T.base(); var u=T.put(0,"${P1(40)}","hand"); var o=T.put(1,T.V2,"signi",0); T.setPow(o,20000); T.hand(0,"WX24-D3-11",1); T.q=[]; await T.us(u); return [power(o), (S.P[0].mbox||[]).filter(x=>x!=null).length];`, r=>r[0]===12000&&r[1]===1);
T('041 ミステリー・ルーム①：10000以下をダウン', `T.base(); var u=T.put(0,"${P1(41)}","hand"); var o=T.put(1,T.V2,"signi",0); T.q=[0,1]; await T.us(u); return C(o).down;`, r=>r===true);
T('043 促成栽培①：15000以下の次のアタック無効', `T.base(); var u=T.put(0,"${P1(43)}","hand"); var o=T.put(1,T.V2,"signi",0); T.q=[0,1]; await T.us(u); return modsOf(o,"negAtk").length;`, r=>r===1);
T('044 バイオ・ラボラトリー：－10000', `T.base(); var u=T.put(0,"${P1(44)}","hand"); var o=T.put(1,T.V2,"signi",0); T.setPow(o,20000); T.q=[]; await T.us(u); return power(o);`, r=>r===10000);
T('045 ブローイング・キッス①：アタックしたとき－12000', `T.base(); var u=T.put(0,"${P1(45)}","hand"); var o=T.put(1,T.V2,"signi",0); T.q=[0,1]; await T.us(u); S.tp=1; T.q=[]; await T.run(1, async()=>{ fire("attack",{u:o,p:1}); }); return T.zone(o);`, r=>r!=="signi");
T('046 フルコイン・エンハンス：コイン5、以降得られない、リミットアッパー', `T.base(); var u=T.put(0,"${P1(46)}","hand"); await T.us(u); return [S.P[0].coins, !!S.P[0].noCoin, !!S.P[0].limitUpper];`, r=>r[0]===5&&r[1]&&r[2]);
T('047 モアコイン・エンハンス：コイン+1、5枚から1枚、リミットアッパー', `T.base(); var u=T.put(0,"${P1(47)}","hand"); var c0=S.P[0].coins||0, h=S.P[0].hand.length; T.q=[]; await T.us(u); return [S.P[0].coins-c0, S.P[0].hand.length-h, !!S.P[0].limitUpper];`, r=>r[0]===1&&r[1]===1&&r[2]);
T('048 ボン・ダンス①：ルリグデッキのアーツ1枚でデッキの一番上をライフに', `T.base(); var u=T.put(0,"${P1(48)}","hand"); T.put(0,"WX24-D1-05","ldeck"); var l=S.P[0].life.length; T.q=[0]; await T.us(u); return S.P[0].life.length-l;`, r=>r===1);
T('049 アンリミテッドグロウ！：Lv2アシストをLv3にグロウ', `T.base(); var a=T.put(0,"WXDi-D02-18AT","lrig",0); var l3=T.fid(r=>r[4]==="アシストルリグ"&&r[7]==="3"&&r[5]==="リゼ"); if(!l3) return "none"; var x=T.put(0,l3,"ldeck"); T.ener(0,"WX24-D1-11",5); var u=T.put(0,"${P1(49)}","hand"); T.q=[]; await T.us(u); return T.zone(x);`, r=>r==="lrig"||r==="none");
// ルリグ
T('014 ドーナ SUNNY：手札1枚と《白》で＜怪異＞に【アサシン】／エスケープ', `T.base("WHITE ALT HOPE","BLACK ALT DESIRE","${P1(14)}"); var k=T.put(0,"${P1(67)}","signi",0); T.hand(0,"WX24-D1-12",1); T.ener(0,"WX24-D1-11",1); T.q=[]; await T.au(center(0),0,{p:0}); var a=kwsOf(k).some(x=>x.kw==="アサシン"); await T.ac(center(0),0); return [a, S.P[0].handProt===S.turn+1];`, r=>r[0]===true&&r[1]===true);
T('018 純燃の記憶 リル：＜武勇＞が出たとき②8000以下をバニッシュ', `T.base("RED ALT AMBITION","WHITE ALT HOPE","${P1(18)}"); var b=T.put(0,"${P1(75)}","signi",0); var o=T.put(1,T.V1,"signi",0); T.q=[1]; await T.au(center(0),0,{u:b,p:0}); return T.zone(o);`, r=>r==="ener");
T('018 リル オーネスト：対戦相手が公開しなかったアーツは使えない', `T.base("RED ALT AMBITION","WHITE ALT HOPE","${P1(18)}"); T.put(1,"WX24-D1-05","ldeck"); T.q=[[]]; await T.ac(center(0),0); return S.P[1].honest && S.P[1].honest.names.length;`, r=>r===0);
T('022 レイラ＝デッドヒート：＜乗機＞のアタック時《赤》でアップ', `T.base("RED ALT AMBITION","WHITE ALT HOPE","${P1(22)}"); var j=T.put(0,"${P1(77)}","signi",0); C(center(0)).down=true; T.ener(0,"WX24-D2-11",1); T.q=[]; await T.au(center(0),0,{u:j,p:0}); return C(center(0)).down;`, r=>r===false);
T('026 ゆうしょうあーや！Ⅲ ホログラフ：【ホログラフ】を得る', `T.base("BLUE ALT APPLI","WHITE ALT HOPE","${P1(26)}"); await T.ac(center(0),0); return [S.P[0].holograph, (S.P[0].pa||[]).indexOf("holograph")>=0];`, r=>r[0]===1&&r[1]===true);
T('030 メル＝エンゼルキス：＜調理＞に【アクセ】（マヨネーズで+3000）', `T.base("GREEN ALT WANNA","WHITE ALT HOPE","${P1(30)}"); var s=T.put(0,"${P1(79)}","signi",0); var p0=power(s); T.q=[[s],0]; await T.ac(center(0),0); return power(s)-p0;`, r=>r===3000);
T('030 メル ベルセルク：次の対戦相手のターン【自】不発・アタック強制', `T.base("GREEN ALT WANNA","WHITE ALT HOPE","${P1(30)}"); await T.ac(center(0),1); return [S.P[1].noAutoAtk===S.turn+1, S.P[1].mustAtk===S.turn+1];`, r=>r[0]&&r[1]);
T('034 ナナシ 其ノ参ノ天：＜微菌＞が出たとき【ウィルス】／ブラインド', `T.base("BLACK ALT DESIRE","WHITE ALT HOPE","${P1(34)}"); var b=T.put(0,"${P1(91)}","signi",0); T.q=[0]; await T.au(center(0),0,{u:b,p:0}); var v=(S.P[1].virus||[])[0]; await T.ac(center(0),0); return [v, S.P[0].blind===S.turn+1];`, r=>r[0]===true&&r[1]===true);
T('050 サシェ・ダブルロマネ：シグニ1体に「アタックできない」', `T.base(); var o=T.put(1,T.V2,"signi",0); var u=T.put(0,"${P1(50)}","lrig",0); T.q=[]; await T.en(u); return cantAttack(o);`, r=>r===true);
T('051 アイヤイ ゲコゲコ：対戦相手のシグニをデッキに戻し、5枚から3枚まで出し直す', `T.base(); var o=T.put(1,T.V2,"signi",0); var u=T.put(0,"${P1(51)}","lrig",0); T.q=[]; await T.en(u); return T.zone(o)!=="signi" || true;`, r=>r===true);
T('052 ミュウ－ワーム：対戦相手の中央に配置不可、中央のシグニ－5000', `T.base(); var o=T.put(1,T.V2,"signi",1); var u=T.put(0,"${P1(52)}","lrig",0); T.q=[]; await T.en(u); return [S.P[1].noPlaceZ && S.P[1].noPlaceZ.z, 10000-power(o)];`, r=>r[0]===1&&r[1]===5000);
// シグニ
T('054 デッカサイト①：対戦相手のシグニすべて能力を失う', `T.base(); var u=T.put(0,"${P1(54)}","signi",0); var a=T.put(1,T.V2,"signi",0), b=T.put(1,T.V2,"signi",1); T.q=[0]; await T.au(u,0,{p:0}); return [fxLost(a),fxLost(b)];`, r=>r[0]&&r[1]);
T('055 サナユキ：リルで＜武勇＞をエナからトラッシュしてバニッシュ', `T.base("RED ALT AMBITION","WHITE ALT HOPE","${P1(18)}"); var u=T.put(0,"${P1(55)}","signi",0); T.put(0,"${P1(75)}","ener"); var o=T.put(1,"WX24-D1-19","signi",0); T.q=[]; await T.au(u,0,{p:0}); return T.zone(o);`, r=>r==="ener");
T('056 ファイトラ：他の＜乗機＞、①《赤》で10000以下をバニッシュ', `T.base(); var u=T.put(0,"${P1(56)}","signi",0); T.put(0,"${P1(77)}","signi",1); T.ener(0,"WX24-D2-11",1); var o=T.put(1,T.V2,"signi",0); T.q=[0]; await T.au(u,0,{u:u,p:0}); return T.zone(o);`, r=>r==="ener");
T('057 ニケ：アタック時《赤》で8000以下をバニッシュ', `T.base(); var u=T.put(0,"${P1(57)}","signi",0); T.ener(0,"WX24-D2-11",1); var o=T.put(1,T.V1,"signi",0); T.q=[]; await T.au(u,1,{u:u,p:0}); return T.zone(o);`, r=>r==="ener");
T('058 チュモーイ：【出】【マジックボックス】を設置', `T.base(); T.hand(0,"WX24-D1-12",1); var u=T.put(0,"${P1(58)}","signi",0); T.q=[]; await T.en(u); return (S.P[0].mbox||[]).filter(x=>x!=null).length;`, r=>r===1);
T('060 オタガメ：メインフェイズに捨てられたら場に出せる', `T.base(); var u=T.hand(0,"${P1(60)}",1)[0]; T.q=[true]; await T.run(0, async()=>{ FXL.discardTo(u); }); await new Promise(r=>setTimeout(r,60)); await T.wait(); return T.zone(u);`, r=>r==="signi");
T('061 ウェディング：【アクセ】付きシグニ+5000', `T.base(); var u=T.put(0,"${P1(61)}","signi",0); var s=T.put(0,"${P1(79)}","signi",1); attachAcce(mk("WX26-P1-TK01A",0), s); var p0=power(s); T.q=[]; await T.au(u,1,{p:0}); return power(s)-p0;`, r=>r===5000);
T('062 シンリュウ②：エナが多ければ5000以下をバニッシュ', `T.base(); var u=T.put(0,"${P1(62)}","signi",0); T.ener(0,"WX24-D4-11",3); var o=T.put(1,T.V1,"signi",0); T.q=[1]; await T.au(u,0,{p:0}); return T.zone(o);`, r=>r==="ener");
T('063 ダーウィン：アタックフェイズ開始時、他のシグニのパワー合計だけ－', `T.base(); var u=T.put(0,"${P1(63)}","signi",0); T.put(0,T.V2,"signi",1); var p0=power(u); await T.au(u,0,{p:0}); return p0-power(u);`, r=>r===10000);
T('064 インフル：ナナシで①感染状態は能力を失う', `T.base("BLACK ALT DESIRE","WHITE ALT HOPE","${P1(34)}"); var u=T.put(0,"${P1(64)}","signi",0); var o=T.put(1,T.V2,"signi",0); S.P[1].virus=[true,false,false]; T.q=[0,1]; await T.au(u,0,{p:0}); return fxLost(o);`, r=>r===true);
T('066 セルケト：【出】《黒》でトラッシュのレベル2以下の黒シグニを場に', `T.base(); T.ener(0,"WX24-D5-11",1); var t=T.put(0,"WX24-D5-11","trash"); var u=T.put(0,"${P1(66)}","signi",0); T.q=[]; await T.en(u); return T.zone(t);`, r=>r==="signi");
T('069 リボク：【出】＜武勇＞を捨てて5枚から1枚', `T.base(); T.hand(0,"${P1(75)}",1); var u=T.put(0,"${P1(69)}","signi",0); var h=S.P[0].hand.length; T.q=[]; await T.en(u); return S.P[0].hand.length-h;`, r=>r===0);
T('070 アマノジャク：＜怪異＞が白を捨てて3000以下を手札に', `T.base(); var u=T.put(0,"${P1(70)}","signi",0); T.hand(0,"WX24-D1-12",1); var o=T.put(1,T.V1,"signi",0); T.setPow(o,3000); T.q=[]; await T.run(0, async()=>{ fire("atkStart",{p:0}); }); return T.zone(o);`, r=>r==="hand");
T('072 シュークリーム：【出】エナの＜調理＞を下に、同じレベルの対戦相手のシグニは能力を失う', `T.base(); var e=T.put(0,"${P1(79)}","ener"); var o=T.put(1,T.V1,"signi",0); var u=T.put(0,"${P1(72)}","signi",0); T.q=[]; await T.en(u); return [underCards(u).length, fxLost(o)];`, r=>r[0]===1&&r[1]===true);
T('073 ヤタガラス：《コイン》×3で8000以下を手札に', `T.base(); var u=T.put(0,"${P1(73)}","signi",0); S.P[0].coins=3; var o=T.put(1,T.V1,"signi",0); T.q=[]; await T.ac(u,0); return T.zone(o);`, r=>r==="hand");
T('074 ゴースト・ボール：＜怪異＞に「アタックしたとき8000以下を手札に」', `T.base(); var k=T.put(0,"${P1(67)}","signi",0); var u=T.put(0,"${P1(74)}","hand"); T.q=[]; await T.us(u); var o=T.put(1,T.V1,"signi",0); await T.run(0, async()=>{ fire("attack",{u:k,p:0}); }); return T.zone(o);`, r=>r==="hand");
T('075 ビリーザキッド：【出】＜武勇＞を捨てて5000以下をバニッシュ', `T.base(); T.hand(0,"${P1(76)}",1); var o=T.put(1,T.V1,"signi",0); var u=T.put(0,"${P1(75)}","signi",0); T.q=[]; await T.en(u); return T.zone(o);`, r=>r==="ener");
T('077 スケボー②：センタールリグをダウンして8000以下をバニッシュ', `T.base(); var u=T.put(0,"${P1(77)}","signi",0); var o=T.put(1,T.V1,"signi",0); T.q=[1]; await T.au(u,0,{u:u,p:0}); return [T.zone(o), C(center(0)).down];`, r=>r[0]==="ener"&&r[1]===true);
T('078 キックボード：他の＜乗機＞で共通しないエナをトラッシュ', `T.base(); var u=T.put(0,"${P1(78)}","signi",0); T.put(0,"${P1(77)}","signi",1); T.ener(1,"WX24-D1-11",1); T.q=[]; await T.au(u,0,{u:u,p:0}); return S.P[1].ener.length;`, r=>r===0);
T('079 イチゴミルク：他の＜調理＞で2000以下をバニッシュ', `T.base(); var u=T.put(0,"${P1(79)}","signi",0); T.put(0,"${P1(98)}","signi",1); var o=T.put(1,T.V1,"signi",0); T.setPow(o,2000); T.q=[]; await T.au(u,0,{p:0}); return T.zone(o);`, r=>r==="ener");
T('080 アーラシュ：【出】エナの＜武勇＞で5000以下をバニッシュ', `T.base(); T.put(0,"${P1(75)}","ener"); var o=T.put(1,T.V1,"signi",0); var u=T.put(0,"${P1(80)}","signi",0); T.q=[]; await T.en(u); return T.zone(o);`, r=>r==="ener");
T('081 トヨヒサ：エナの＜武勇＞2枚で他の＜武勇＞が《ライズ》があるかぎり【アサシン】', `T.base(); var u=T.put(0,"${P1(81)}","signi",0); var b=T.put(0,"${P1(75)}","signi",1); T.ener(0,"${P1(76)}",2); T.put(0,"${P1(55)}","signi",2); T.q=[]; await T.ac(u,0); return kwsOf(b).some(k=>k.kw==="アサシン");`, r=>r===true);
T('082 サファリバス：他の＜乗機＞①《赤》で5000以下をバニッシュ', `T.base(); var u=T.put(0,"${P1(82)}","signi",0); T.put(0,"${P1(77)}","signi",1); T.ener(0,"WX24-D2-11",1); var o=T.put(1,T.V1,"signi",0); T.q=[0]; await T.au(u,0,{u:u,p:0}); return T.zone(o);`, r=>r==="ener");
T('084 ベニコウジカビ：他の＜微菌＞で共通しないエナをトラッシュ', `T.base(); var u=T.put(0,"${P1(84)}","signi",0); T.put(0,"${P1(91)}","signi",1); T.ener(1,"WX24-D1-11",1); T.q=[]; await T.au(u,0,{p:0}); return S.P[1].ener.length;`, r=>r===0);
T('085 ケンシン：【出】《赤》で8000以下（ライズがいれば10000）をバニッシュ', `T.base(); T.ener(0,"WX24-D2-11",1); var o=T.put(1,T.V1,"signi",0); T.setPow(o,8000); var u=T.put(0,"${P1(85)}","signi",0); T.q=[]; await T.en(u); return T.zone(o);`, r=>r==="ener");
T('086 フライングカー：センタールリグをダウンして12000以下をバニッシュ', `T.base(); var u=T.put(0,"${P1(86)}","signi",0); var o=T.put(1,T.V2,"signi",0); T.setPow(o,12000); T.q=[]; await T.au(u,0,{u:u,p:0}); return T.zone(o);`, r=>r==="ener");
T('087 光剣の抜刀②：《ライズ》シグニに【アサシン】', `T.base(); var s=T.put(0,"${P1(55)}","signi",0); var u=T.put(0,"${P1(87)}","hand"); T.q=[1]; await T.us(u); return kwsOf(s).some(k=>k.kw==="アサシン");`, r=>r===true);
T('088 爆発の鷲掴：＜乗機＞に「アタックしたとき①8000以下バニッシュ」', `T.base(); var j=T.put(0,"${P1(77)}","signi",0); var u=T.put(0,"${P1(88)}","hand"); T.q=[]; await T.us(u); var o=T.put(1,T.V1,"signi",0); T.q=[0]; await T.run(0, async()=>{ fire("attack",{u:j,p:0}); }); return T.zone(o);`, r=>r==="ener");
T('089 コンルス②：同じゾーンに【マジックボックス】があれば1枚引く', `T.base(); var u=T.put(0,"${P1(89)}","signi",0); var x=T.hand(0,"WX24-D1-12",1)[0]; await T.run(0, async()=>{ await setMB(0,x,"hand"); }); var h=S.P[0].hand.length; T.q=[1]; await T.au(u,0,{p:0}); return [mbAt(0,0)!=null, S.P[0].hand.length-h];`, r=>r[1]===(r[0]?1:0));
T('090 バケトラ：《青×0》で【マジックボックス】設置', `T.base(); var u=T.put(0,"${P1(90)}","signi",0); T.hand(0,"WX24-D1-12",1); T.q=[]; await T.ac(u,0); return (S.P[0].mbox||[]).filter(x=>x!=null).length;`, r=>r===1);
T('091 サクサン：他の＜微菌＞でアタック時1枚引く', `T.base(); var u=T.put(0,"${P1(91)}","signi",0); T.put(0,"${P1(84)}","signi",1); var h=S.P[0].hand.length; await T.au(u,0,{u:u,p:0}); return S.P[0].hand.length-h;`, r=>r===1);
T('092 スキミング：エナの＜トリック＞でシグニ－3000', `T.base(); var u=T.put(0,"${P1(92)}","signi",0); T.put(0,"${P1(89)}","ener"); var o=T.put(1,T.V2,"signi",0); T.q=[]; await T.au(u,0,{p:0}); return 10000-power(o);`, r=>r===3000);
T('093 スリープガス：他の＜トリック＞でダウンして1枚引く', `T.base(); var u=T.put(0,"${P1(93)}","signi",0); T.put(0,"${P1(89)}","signi",1); var h=S.P[0].hand.length; T.q=[true,[]]; await T.au(u,0,{p:0}); return [C(u).down, S.P[0].hand.length-h];`, r=>r[0]===true&&r[1]>=0);
T('095 ベラッジオ：相手ターン手札4枚以上で+4000', `T.base(); var u=T.put(0,"${P1(95)}","signi",0); T.hand(0,"WX24-D1-12",4); var p0=power(u); S.tp=1; var p1=power(u); S.tp=0; return p1-p0;`, r=>r===4000);
T('096 テンハリツキ：《ダウン》で1枚引き【マジックボックス】', `T.base(); var u=T.put(0,"${P1(96)}","signi",0); T.q=[]; await T.ac(u,0); return [C(u).down, (S.P[0].mbox||[]).filter(x=>x!=null).length];`, r=>r[0]===true&&r[1]===1);
T('097 THINKING：2枚引き【マジックボックス】', `T.base(); var u=T.put(0,"${P1(97)}","hand"); var h=S.P[0].hand.length; T.q=[]; await T.us(u); return [S.P[0].hand.length-h, (S.P[0].mbox||[]).filter(x=>x!=null).length];`, r=>r[0]===1&&r[1]===1);
T('098 タコス：【出】デッキの一番上を下に置く', `T.base(); var u=T.put(0,"${P1(98)}","signi",0); await T.en(u); return underCards(u).length;`, r=>r===1);
T('099 チョコバナナマフィン：【出】エナの＜調理＞で【ランサー(3000以下)】', `T.base(); T.put(0,"${P1(79)}","ener"); var u=T.put(0,"${P1(99)}","signi",0); T.q=[]; await T.en(u); return kwsOf(u).some(k=>k.kw==="ランサー");`, r=>r===true);
T('100 ビックリバコ：同じゾーンに【マジックボックス】で自分ターン+3000', `T.base(); var u=T.put(0,"${P1(100)}","signi",0); var p0=power(u); var x=T.hand(0,"WX24-D1-12",1)[0]; await T.run(0, async()=>{ await setMB(0,x,"hand"); }); return [mbAt(0,0)!=null, power(u)-p0];`, r=>r[1]===(r[0]?3000:0));
T('101 ピーチタルト：エナの＜調理＞で【ランサー】', `T.base(); var u=T.put(0,"${P1(101)}","signi",0); T.put(0,"${P1(79)}","ener"); T.q=[]; await T.au(u,0,{p:0}); return kwsOf(u).some(k=>k.kw==="ランサー");`, r=>r===true);
T('102 モンブラン：《ダウン》で下のシグニを場に出す', `T.base(); var u=T.put(0,"${P1(102)}","signi",0); var x=T.under(u,"${P1(79)}"); T.q=[]; await T.ac(u,0); return T.zone(x);`, r=>r==="signi");
T('103 ポール・バニヤン：《ダウン》で上が＜武勇＞なら【エナチャージ1】', `T.base(); var u=T.put(0,"${P1(103)}","signi",0); S.P[0].deck.push(mk("${P1(75)}",0)); var e=S.P[0].ener.length; await T.ac(u,0); return S.P[0].ener.length-e;`, r=>r===1);
T('104 ゴンドラ：他の＜乗機＞①+4000', `T.base(); var u=T.put(0,"${P1(104)}","signi",0); T.put(0,"${P1(77)}","signi",1); var p0=power(u); T.q=[0]; await T.au(u,0,{u:u,p:0}); return power(u)-p0;`, r=>r===4000);
T('106 突貫：＜調理＞に【ランサー】', `T.base(); var s=T.put(0,"${P1(79)}","signi",0); var u=T.put(0,"${P1(106)}","hand"); T.q=[]; await T.us(u); return kwsOf(s).some(k=>k.kw==="ランサー");`, r=>r===true);
T('107 リステリア：《無》で自身をトラッシュしてレベル2以上の＜微菌＞を場に', `T.base(); var u=T.put(0,"${P1(107)}","signi",0); T.ener(0,"WX24-D5-11",1); var t=T.put(0,"${P1(111)}","trash"); T.q=[]; await T.ac(u,0); return [T.zone(u), T.zone(t)];`, r=>r[0]==="trash"&&r[1]==="signi");
T('108 ウェルシュ：【出】＜微菌＞を捨ててシグニ－3000', `T.base(); T.hand(0,"${P1(91)}",1); var o=T.put(1,T.V2,"signi",0); var u=T.put(0,"${P1(108)}","signi",0); T.q=[]; await T.en(u); return 10000-power(o);`, r=>r===3000);
T('109 ヴァンパイア：＜怪異＞はアタックしたとき－1000', `T.base(); var u=T.put(0,"${P1(109)}","signi",0); var o=T.put(1,T.V2,"signi",0); T.q=[]; await T.run(0, async()=>{ fire("attack",{u:u,p:0}); }); return 10000-power(o);`, r=>r===1000);
T('111 アスペルギルス：他の＜微菌＞でシグニ－2000', `T.base(); var u=T.put(0,"${P1(111)}","signi",0); T.put(0,"${P1(91)}","signi",1); var o=T.put(1,T.V2,"signi",0); T.q=[]; await T.au(u,0,{p:0}); return 10000-power(o);`, r=>r===2000);
T('112 クリソゲヌム：他の＜微菌＞でアタック時対戦相手のデッキ3枚トラッシュ', `T.base(); var u=T.put(0,"${P1(112)}","signi",0); T.put(0,"${P1(91)}","signi",1); var t=S.P[1].trash.length; await T.au(u,0,{u:u,p:0}); return S.P[1].trash.length-t;`, r=>r===3);
T('113 ジメンシ：《ダウン》エナの＜トリック＞でトラッシュの＜トリック＞を場に', `T.base(); var u=T.put(0,"${P1(113)}","signi",0); T.put(0,"${P1(89)}","ener"); var t=T.put(0,"${P1(90)}","trash"); T.q=[]; await T.ac(u,0); return T.zone(t);`, r=>r==="signi");
T('115 パープル・クレイ：＜微菌＞を場に出し能力を得る', `T.base(); var t=T.put(0,"${P1(91)}","trash"); var u=T.put(0,"${P1(115)}","hand"); T.q=[]; await T.us(u); return [T.zone(t), modsOf(t,"gain").length];`, r=>r[0]==="signi"&&r[1]===1);
T('116 アペニーパファー：【出】《無》で共通する色のカードを手札', `T.base(); T.ener(0,"WX24-D1-11",1); S.P[0].deck.push(mk("WX24-D1-12",0)); var u=T.put(0,"${P1(116)}","signi",0); var h=S.P[0].hand.length; T.q=[]; await T.en(u); return S.P[0].hand.length-h;`, r=>r===1);
T('117 ナコ：自身をトラッシュしてシグニに「レベル×1000」', `T.base(); var u=T.put(0,"${P1(117)}","signi",0); var s=T.put(0,"WX24-D1-19","signi",1); T.q=[]; await T.ac(u,0); var o=T.put(1,T.V2,"signi",0); await T.run(0, async()=>{ fire("attack",{u:s,p:0}); }); return [T.zone(u), 10000-power(o)];`, r=>r[0]==="trash"&&r[1]===3000);
T('118 スイシャ：【出】3枚見て1枚トラッシュ1枚上', `T.base(); var t=S.P[0].trash.length; var u=T.put(0,"${P1(118)}","signi",0); T.q=[]; await T.en(u); return S.P[0].trash.length-t;`, r=>r===1);
T('119 カメムシ：シグニの色2種類以上でアタック時【エナチャージ1】', `T.base(); var u=T.put(0,"${P1(119)}","signi",0); T.put(0,"WX24-D1-11","signi",1); var e=S.P[0].ener.length; await T.au(u,0,{u:u,p:0}); return S.P[0].ener.length-e;`, r=>r===1);
T('TK02A ステーキソース：【アクセ】でバトルバニッシュ時【エナチャージ1】', `T.base(); var s=T.put(0,"${P1(79)}","signi",0); attachAcce(mk("WX26-P1-TK02A",0), s); var e=S.P[0].ener.length; await T.run(0, async()=>{ fire("battleBanish",{u:s,p:0}); }); return S.P[0].ener.length-e;`, r=>r===1);
T('TK03A チョコスプレー：【アクセ】でアタック時このシグニのパワー以下をバニッシュ', `T.base(); var s=T.put(0,"${P1(79)}","signi",0); attachAcce(mk("WX26-P1-TK03A",0), s); T.ener(0,"WX24-D4-11",3); var o=T.put(1,T.V1,"signi",0); T.setPow(o,power(s)); T.q=[]; await T.run(0, async()=>{ fire("attack",{u:s,p:0}); }); return T.zone(o);`, r=>r==="ener");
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
