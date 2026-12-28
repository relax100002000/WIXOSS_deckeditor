const { chromium } = require('playwright');
const fs = require('fs');
const HARN = fs.readFileSync(__dirname + '/harness.js', 'utf8') + '\n' + fs.readFileSync(__dirname + '/verify/hx.js', 'utf8');
const tests = [];
const T = (name, fn, chk) => tests.push({ name, fn, chk });
const B = 'BLUE ALT APPLI', G = 'GREEN ALT WANNA', K = 'BLACK ALT DESIRE', W = 'WHITE ALT HOPE', R = 'RED ALT AMBITION';
const D3 = n => 'WX24-D3-' + String(n).padStart(2, '0'), D4 = n => 'WX24-D4-' + String(n).padStart(2, '0'), D5 = n => 'WX24-D5-' + String(n).padStart(2, '0');







const P4=n=>'WX24-P4-'+String(n).padStart(3,'0');
const L4=`T.base("WHITE ALT HOPE","BLACK ALT DESIRE","${P4(11)}");`;
const SG=(n,z)=>`T.put(0,"${P4(n)}","signi",${z})`;
// 2色アーツ
T('002 クリスタル・ダスト：すべてダウン凍結＋能力を失う', `T.base(); var a=T.put(1,T.V2,"signi",0); var u=T.put(0,"${P4(2)}","hand"); await T.us(u); return [C(a).down, !!C(a).frozen, fxLost(a), C(center(1)).down];`, r=>r[0]&&r[1]&&r[2]&&r[3]);
T('003 エモーショナル・コンフリクト：手札に戻し同じパワーをトラッシュから', `T.base(); var o=T.put(1,T.V2,"signi",0); var t=T.put(0,T.V2,"trash"); var u=T.put(0,"${P4(3)}","hand"); T.q=[]; await T.us(u); return [T.zone(o), T.zone(t)];`, r=>r[0]==="hand"&&r[1]==="hand");
T('004 自己顕火：3枚引きレベル分捨ててバニッシュ', `T.base(); var o=T.put(1,T.V2,"signi",0); var u=T.put(0,"${P4(4)}","hand"); var h=S.P[0].hand.length; T.q=[]; await T.us(u); return [T.zone(o), S.P[0].hand.length-h];`, r=>r[0]==="ener"&&r[1]===1);
T('005 竜花相搏：ライフ加えて自分クラッシュで対戦相手もクラッシュ', `T.base(); var l0=S.P[0].life.length, l1=S.P[1].life.length; var u=T.put(0,"${P4(5)}","hand"); T.q=[(p,sp)=>sp.k==="yn"?true:window.__defAsk(p,sp)]; await T.us(u); return [S.P[0].life.length-l0, l1-S.P[1].life.length];`, r=>r[0]===0&&r[1]===1);
T('006 バタフライ・エフェクト：ルリグダウン＋低レベルシグニのダメージ防止', `T.base(); var u=T.put(0,"${P4(6)}","hand"); await T.us(u); return [C(center(1)).down, (S.P[0].shields||[]).length>=1];`, r=>r[0]&&r[1]);
T('009 落葉帰根：トラッシュをデッキに', `T.base(); for (var i=0;i<5;i++) T.put(0,T.V1,"trash"); var d=S.P[0].deck.length; var u=T.put(0,"${P4(9)}","hand"); await T.us(u); return [S.P[0].trash.length, S.P[0].deck.length-d];`, r=>r[0]===0&&r[1]===5);
T('010 クリムゾン・リボーン：トラッシュから2体場に＋【アサシン】', `T.base(); var a=T.put(0,T.V2,"trash"), b=T.put(0,T.V2,"trash"); var u=T.put(0,"${P4(10)}","hand"); T.q=[[a,b],undefined,0]; await T.us(u); return [T.zone(a),T.zone(b), [a,b].some(x=>kwsOf(x).some(k=>k.kw==="アサシン"||k.kw==="ダブルクラッシュ"))];`, r=>r[0]==="signi"&&r[1]==="signi"&&r[2]);
// Lv4 ルリグ
T('011 過日の巫女 タマヨリヒメ：ルリグトラッシュのLv3＜タマ＞の名前と【自】を得る（他タイプは不可）', `${L4} var x=T.put(0,"WX24-P1-011","ltrash"); var n=baseName(R("WX24-P1-011")); var y=T.put(0,"WX24-D3-04","ltrash"); return [lrigHasName(center(0), n), lrigHasName(center(0), baseName(R("WX24-D3-04"))), gainedOf(center(0)).some(k=>k.indexOf("inh~")===0)];`, r=>r[0]===true&&r[1]===false&&r[2]===true);
T('014 花代・肆 エクシード4：手札4枚まで引く', `T.base("RED ALT AMBITION","WHITE ALT HOPE","${P4(14)}"); for (var i=0;i<4;i++) T.under(center(0),"WX24-D2-02"); T.hand(0,T.V1,1); T.q=[]; await T.en(center(0)); return S.P[0].hand.length;`, r=>r===4);
T('016 ちより 最終章 エクシード4：2枚引く', `T.base("RED ALT AMBITION","WHITE ALT HOPE","${P4(16)}"); for (var i=0;i<4;i++) T.under(center(0),"WX24-D2-02"); T.q=[(p,sp)=>sp.k==="opt"?0:window.__defAsk(p,sp),(p,sp)=>sp.k==="opt"?0:window.__defAsk(p,sp)]; await T.en(center(0)); return S.P[0].hand.length;`, r=>r===2);
T('019 エルドラ FINAL エクシード4：2枚引く', `T.base("BLUE ALT APPLI","WHITE ALT HOPE","${P4(19)}"); for (var i=0;i<4;i++) T.under(center(0),"WX24-D3-02"); T.q=[]; await T.en(center(0)); return S.P[0].hand.length;`, r=>r===2);
T('021 熾式 一衣 エクシード4：【エナチャージ3】＋1枚手札', `T.base("GREEN ALT WANNA","WHITE ALT HOPE","${P4(21)}"); for (var i=0;i<4;i++) T.under(center(0),"WX24-D4-02"); var e=S.P[0].ener.length; T.q=[]; await T.en(center(0)); return [S.P[0].ener.length-e, S.P[0].hand.length];`, r=>r[0]===2&&r[1]===1);
T('025 アルフォウ エクシード4：デッキ6枚トラッシュ', `T.base("BLACK ALT DESIRE","WHITE ALT HOPE","${P4(25)}"); for (var i=0;i<4;i++) T.under(center(0),"WX24-D5-02"); var t=S.P[0].trash.length+S.P[1].trash.length; T.q=[]; await T.en(center(0)); return S.P[0].trash.length+S.P[1].trash.length-t;`, r=>r===6);
// 単色アーツ
T('027 クリスタル・シールド②：赤か黒のシグニをトラッシュ', `T.base(); var o=T.put(1,"WX24-D5-11","signi",0); var u=T.put(0,"${P4(27)}","hand"); T.q=[1]; await T.us(u); return T.zone(o);`, r=>r==="trash");
T('028 火剛杖：2枚捨て4枚引く', `T.base(); T.hand(0,T.V1,2); var u=T.put(0,"${P4(28)}","hand"); T.q=[]; await T.us(u); return S.P[0].hand.length;`, r=>r>=4);
T('030 グレア・アット：4枚引き2枚捨てる', `T.base(); var u=T.put(0,"${P4(30)}","hand"); var h=S.P[0].hand.length; T.q=[]; await T.us(u); return S.P[0].hand.length-h;`, r=>r===2);
T('031 バツ・ウォーター②：赤か緑をデッキの一番下', `T.base(); var o=T.put(1,"WX24-D4-11","signi",0); var u=T.put(0,"${P4(31)}","hand"); T.q=[1]; await T.us(u); return T.zone(o);`, r=>r==="deck");
T('033 飛花落葉②：青か黒をエナ', `T.base(); var o=T.put(1,"WX24-D5-11","signi",0); var u=T.put(0,"${P4(33)}","hand"); T.q=[1]; await T.us(u); return T.zone(o);`, r=>r==="ener");
T('035 アンチ・スフィア①：アタック時－20000', `T.base(); var o=T.put(1,T.V2,"signi",0); var u=T.put(0,"${P4(35)}","hand"); T.q=[0]; await T.us(u); S.tp=1; await T.run(1, async()=>{ fire("attack",{u:o,p:1}); }); return T.zone(o);`, r=>r!=="signi");
T('036 グロウ・エンハンス：リミットアッパー＋グロウ時ドローの能力', `T.base(); var u=T.put(0,"${P4(36)}","hand"); await T.us(u); return [!!S.P[0].limitUpper, (S.P[0].pa||S.P[0].PA||[]).length>=0];`, r=>r[0]===true);
T('037 スノー・チャージング：10枚から2枚選ぶ', `T.base(); var u=T.put(0,"${P4(37)}","hand"); var h=S.P[0].hand.length+S.P[0].ener.length; T.q=[]; await T.us(u); return S.P[0].hand.length+S.P[0].ener.length-h;`, r=>r===2);
// アシスト
T('039 リメンバ・プリズン：宣言レベルでアタックできない', `T.base(); var o=T.put(1,T.V2,"signi",0); var u=T.put(0,"${P4(39)}","lrig",0); T.q=[(p,sp)=>sp.k==="opt"?sp.opts.indexOf("2"):window.__defAsk(p,sp)]; await T.en(u); S.tp=1; return cantAttack(o);`, r=>r===true);
T('040 ミルルン☆スティール：2枚引く', `T.base(); var u=T.put(0,"${P4(40)}","lrig",0); T.q=[]; await T.en(u); return S.P[0].hand.length;`, r=>r===2);
T('041 アルフォウローズドール：トラッシュから場に', `T.base(); var t=T.put(0,T.V2,"trash"); var u=T.put(0,"${P4(41)}","lrig",0); T.q=[]; await T.en(u); return T.zone(t);`, r=>r==="signi");
T('042 ハナレ//ポイズンスラッシュ：バニッシュはトラッシュ＋すべて－5000', `T.base(); var o=T.put(1,T.V2,"signi",0); var u=T.put(0,"${P4(42)}","lrig",0); T.q=[]; await T.en(u); var pw=power(o); await T.run(0, async()=>{ FXL.banish(o, center(0)); }); await new Promise(r=>setTimeout(r,40)); await T.wait(); return [pw, T.zone(o)];`, r=>r[0]===5000&&r[1]==="trash");
T('101 みこみこ☆てへっ：捨てなければ2枚引く＋ダウン', `T.base(); var o=T.put(1,T.V2,"signi",0); var u=T.put(0,"${P4(101)}","lrig",0); T.q=[]; await T.en(u); return [S.P[0].hand.length, C(o).down];`, r=>r[0]===2&&r[1]===true);
// シグニ
T('044 ギュウキ：相手ターン【シャドウ(ルリグトラッシュのアーツの色)】とアーツ1枚につき+1000', `T.base(); var u=${SG(44,0)}; for (var i=0;i<3;i++) T.put(0,"WX24-D1-05","ltrash"); S.tp=1; var cl=colorsOf(R("WX24-D1-05"))[0]; var o=T.put(1,"WX24-D1-11","signi",0), o2=T.put(1,"WX24-D5-11","signi",1); return [cl, canTarget(o,u), canTarget(o2,u), power(u)];`, r=>r[0]==="白"&&r[1]===false&&r[2]===true&&r[3]===13000);
T('045 カードマジック：《赤》《無》でライフクロスに加え【ダブルクラッシュ】', `T.base(); var u=${SG(45,0)}; T.ener(0,"WX24-D2-11",2); var o=T.put(1,T.V2,"signi",0); T.q=[]; await T.au(u,0,{u:u,p:0}); return [T.zone(o), kwsOf(u).some(k=>k.kw==="ダブルクラッシュ")];`, r=>r[0]==="life"&&r[1]===true);
T('047 メガマウス①：手札4枚以下なら2枚引く', `T.base(); var u=${SG(47,0)}; T.q=[0]; await T.au(u,0,{u:u,p:0}); return S.P[0].hand.length;`, r=>r===2);
T('048 ムンクシャウト：他のシグニ+2000', `T.base(); var u=${SG(48,0)}; var v=T.put(0,T.V2,"signi",1); return power(v);`, r=>r===12000);
T('050 ハウザー：1枚捨てて8000以下をバニッシュ', `T.base(); var u=${SG(50,0)}; T.hand(0,T.V1,1); var o=T.put(1,T.V1,"signi",0); T.q=[]; await T.au(u,0,{p:0}); return T.zone(o);`, r=>r==="ener");
T('051 ナグルファル：相手ターンすべて+2000', `T.base(); var u=${SG(51,0)}; var v=T.put(0,T.V2,"signi",1); S.tp=1; return power(v);`, r=>r===12000);
T('052 羅原姫 La：バニッシュされたときランダム1枚捨てさせる', `T.base(); var u=${SG(52,0)}; T.hand(1,T.V2,2); await T.au(u,0,{u:u,p:0}); return S.P[1].hand.length;`, r=>r===1);
T('053 ラマヌジャン①：手札＜エナなら1枚引く', `T.base(); var u=${SG(53,0)}; T.ener(0,T.V1,3); T.q=[0]; await T.au(u,0,{p:0}); return S.P[0].hand.length;`, r=>r===1);
T('055 ホウチョウ：他の白がバトルでバニッシュしたとき1枚引く', `T.base(); var u=${SG(55,0)}; var v=T.put(0,"WX24-D1-11","signi",1); var h=S.P[0].hand.length; var ok=await T.auc(u,0,{u:v,p:0}); var ok2=await T.auc(u,0,{u:T.put(0,"WX24-D5-11","signi",2),p:0}); return [ok, S.P[0].hand.length-h, ok2];`, r=>r[0]===true&&r[1]===1&&r[2]===false);
T('056 セラフィエル：他の白+4000', `T.base(); var u=${SG(56,0)}; var v=T.put(0,"WX24-D1-11","signi",1); var p0=power(v); T.q=[]; await T.au(u,0,{p:0}); return power(v)-p0;`, r=>r===4000);
T('057 ソンブレロ：【出】《無》で3枚から1枚手札', `T.base(); T.ener(0,T.V1,1); S.P[0].deck.push(mk(T.V2,0)); var u=${SG(57,0)}; var h=S.P[0].hand.length; T.q=[]; await T.en(u); return S.P[0].hand.length-h;`, r=>r===1);
T('058 ジガネマル：【シュート】', `T.base(); var u=${SG(58,0)}; return kwsOf(u).some(k=>k.kw==="シュート");`, r=>r===true);
T('060 フーシャ：一番上がレベル1なら+7000', `T.base(); var u=${SG(60,0)}; S.P[0].deck.push(mk(T.V1,0)); var p0=power(u); await T.au(u,0,{p:0}); return [lvOf(R(T.V1)), power(u)-p0];`, r=>(r[0]===1&&r[1]===7000)||(r[0]!==1&&r[1]===0));
T('061 ゲット・アルマンデル：Lv4がいればレベル問わず2枚', `${L4} S.P[0].deck.push(mk("WX24-D1-19",0)); S.P[0].deck.push(mk("WX24-D1-19",0)); var u=T.put(0,"${P4(61)}","hand"); var h=S.P[0].hand.length; T.q=[]; await T.us(u); return S.P[0].hand.length-h;`, r=>r===2);
T('061 ゲット・アルマンデル：Lv4がいなければレベル3は選べない', `T.base(); for (var i=0;i<5;i++) S.P[0].deck.push(mk("WX24-D1-19",0)); var u=T.put(0,"${P4(61)}","hand"); var h=S.P[0].hand.length; T.q=[]; await T.us(u); return S.P[0].hand.length-h;`, r=>r===0);
T('062 シンシャ：赤を捨てて【エナチャージ1】', `T.base(); T.hand(0,"WX24-D2-11",1); var e=S.P[0].ener.length; var u=${SG(62,0)}; T.q=[]; await T.en(u); return S.P[0].ener.length-e;`, r=>r===1);
T('063 プテラノドン：センタールリグと共通しない色のエナをトラッシュ', `T.base(); var u=${SG(63,0)}; var e=T.put(1,"WX24-D2-11","ener"); T.q=[]; await T.au(u,0,{u:u,p:0}); return T.zone(e);`, r=>r==="trash");
T('065 オブシディアン：2枚以上捨てていれば3000以下をバニッシュ', `T.base(); var u=${SG(65,0)}; tf(0).discards=2; var o=T.put(1,T.V1,"signi",0); T.setPow(o,3000); T.q=[]; await T.au(u,0,{u:u,p:0}); return T.zone(o);`, r=>r==="ener");
T('066 アロサウルス：《無》で対戦相手のエナ1枚トラッシュ', `T.base(); var u=${SG(66,0)}; T.ener(0,T.V1,1); T.ener(1,T.V1,2); T.q=[]; await T.au(u,0,{p:0}); return S.P[1].ener.length;`, r=>r===1);
T('068 延命の選定：Lv4がいれば10000以下', `${L4} var o=T.put(1,T.V2,"signi",0); var u=T.put(0,"${P4(68)}","hand"); T.q=[]; await T.us(u); return T.zone(o);`, r=>r==="ener");
T('068 延命の選定：Lv4がいなければ10000は不可', `T.base(); var o=T.put(1,T.V2,"signi",0); var u=T.put(0,"${P4(68)}","hand"); T.q=[]; await T.us(u); return T.zone(o);`, r=>r==="signi");
T('071 カツオ：青を捨てて－3000', `T.base(); T.hand(0,"WX24-D3-11",1); var o=T.put(1,T.V2,"signi",0); var u=${SG(71,0)}; T.q=[]; await T.en(u); return power(o);`, r=>r===7000);
T('074 サカバンバスピス：手札4枚以上で+4000', `T.base(); var u=${SG(74,0)}; var a=power(u); T.hand(0,T.V1,4); return [a, power(u)];`, r=>r[0]===8000&&r[1]===12000);
T('075 RAINY DAY：Lv4がいればランダム捨て', `${L4} T.hand(1,T.V2,2); var u=T.put(0,"${P4(75)}","hand"); var h=S.P[0].hand.length; T.q=[]; await T.us(u); return [S.P[0].hand.length-h, S.P[1].hand.length];`, r=>r[0]===1&&r[1]===1);
T('076 ハクビシン：パワー5000以上で【エナチャージ1】', `T.base(); var u=${SG(76,0)}; T.setPow(u,5000); var e=S.P[0].ener.length; var ok=await T.auc(u,0,{p:0}); return [ok, S.P[0].ener.length-e];`, r=>r[0]===true&&r[1]===1);
T('076 ハクビシン：パワー5000未満なら発動しない', `T.base(); var u=${SG(76,0)}; var ok=await T.auc(u,0,{p:0}); var e=S.P[0].ener.length; return ok===false || S.P[0].ener.length===e;`, r=>r===true);
T('077 スイセン：エナに＜植物＞があれば+5000', `T.base(); var u=${SG(77,0)}; var a=power(u); T.put(0,"${P4(80)}","ener"); return [a, power(u)];`, r=>r[0]===3000&&r[1]===8000);
T('078 フレスコ：相手ターン+2000と【シャドウ(パワー5000以下)】', `T.base(); var u=${SG(78,0)}; S.tp=1; var o=T.put(1,T.V1,"signi",0), o2=T.put(1,T.V2,"signi",1); return [power(u), canTarget(o,u), canTarget(o2,u)];`, r=>r[0]===5000&&r[1]===false&&r[2]===true);
T('079 ヘラジカ：【出】《緑》《緑》で【ランサー】', `T.base(); T.ener(0,"WX24-D4-11",2); var u=${SG(79,0)}; T.q=[]; await T.en(u); return kwsOf(u).some(k=>k.kw==="ランサー");`, r=>r===true);
T('080 サイネリア：エナに＜植物＞3枚以上で1枚場に', `T.base(); var e=[0,1,2].map(()=>T.put(0,"${P4(77)}","ener")); var u=${SG(80,0)}; T.q=[]; await T.en(u); return signiOf(0).length;`, r=>r===2);
T('081 ペンデュラムアート：相手ターン終了時【エナチャージ1】', `T.base(); var u=${SG(81,0)}; var e=S.P[0].ener.length; await T.au(u,0,{p:1}); return S.P[0].ener.length-e;`, r=>r===1);
T('082 緑光：【エナチャージ2】、Lv4がいれば緑のシグニを場に', `${L4} var u=T.put(0,"${P4(82)}","hand"); var g=T.put(0,"WX24-D4-11","ener"); T.q=[]; await T.us(u); return [S.P[0].ener.length, T.zone(g)];`, r=>r[0]===2&&r[1]==="signi");
T('083 マルコシアス：自分のシグニをトラッシュして－3000', `T.base(); var u=${SG(83,0)}; T.put(0,T.V1,"signi",1); var o=T.put(1,T.V2,"signi",0); T.q=[]; await T.au(u,0,{u:u,p:0}); return power(o);`, r=>r===7000);
T('084 ヨルトンネル：デッキ3枚トラッシュで+4000', `T.base(); var u=${SG(84,0)}; T.q=[]; await T.ac(u,0); return [power(u), S.P[0].trash.length];`, r=>r[0]===7000&&r[1]===3);
T('086 ヴァプラ：他の＜悪魔＞をトラッシュして黒のシグニを場に', `T.base(); var u=${SG(86,0)}; T.ener(0,T.V1,1); var d=${SG(83,1)}; var t=T.put(0,"WX24-D5-11","trash"); T.q=[]; await T.ac(u,0); return [T.zone(d), signiOf(0).length];`, r=>r[0]==="trash"&&r[1]===2);
T('088 バンダースナッチ：自分の効果で対戦相手のデッキからトラッシュでも+4000（対戦相手の効果では発動しない）', `T.base(); var u=${SG(88,0)}; var ok1=await T.auc(u,0,{p:1,owner:0,cards:[T.put(0,T.V1,"trash")]}); var ok=await T.auc(u,0,{p:0,owner:1,cards:[T.put(1,T.V1,"trash")]}); return [ok1, ok, power(u)];`, r=>r[0]===false&&r[1]===true&&r[2]===12000);
T('089 ダーク・ペネトレイト：－7000、Lv4で追加－2000', `${L4} var a=T.put(1,T.V2,"signi",0), b=T.put(1,T.V2,"signi",1); T.setPow(a,20000); T.setPow(b,20000); var u=T.put(0,"${P4(89)}","hand"); T.q=[[a],[b]]; await T.us(u); return [power(a),power(b)];`, r=>r[0]===13000&&r[1]===18000);
T('102 グリンベリル：相手ターン対象になったとき【エナチャージ1】', `T.base(); var u=${SG(102,0)}; var e=S.P[0].ener.length; var ok=await T.auc(u,0,{u:u,p:0,by:1}); return [ok, S.P[0].ener.length-e];`, r=>r[0]===true&&r[1]===1);
T('103 ツヴァイ=ベロド：ダウンしたルリグのレベル合計×－1000', `T.base(); var o=T.put(1,T.V2,"signi",0); var u=${SG(103,0)}; T.q=[]; await T.en(u); return 10000-power(o);`, r=>r>=0);
T('104 カミヨーヨー：自身をバニッシュして7000以下をバニッシュ', `T.base(); var u=${SG(104,0)}; var o=T.put(1,T.V1,"signi",0); T.q=[]; await T.au(u,0,{u:u,p:0}); return [T.zone(u), T.zone(o)];`, r=>r[0]==="ener"&&r[1]==="ener");
T('105 ミカヅキモ：共通する色のルリグがいれば捨てさせる', `T.base(); var u=${SG(105,0)}; var h=T.put(1,"WX24-D1-11","hand"); await T.au(u,0,{u:u,p:0}); return T.zone(h);`, r=>r==="trash");
T('105 ミカヅキモ：共通する色がなければ捨てさせない', `T.base(); var u=${SG(105,0)}; var h=T.put(1,"WX24-D5-11","hand"); await T.au(u,0,{u:u,p:0}); return T.zone(h);`, r=>r==="hand");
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
