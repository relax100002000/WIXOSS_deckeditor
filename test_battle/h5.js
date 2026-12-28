const { chromium } = require('playwright');
const fs = require('fs');
const HARN = fs.readFileSync(__dirname + '/harness.js', 'utf8') + '\n' + fs.readFileSync(__dirname + '/verify/hx.js', 'utf8');
const tests = [];
const T = (name, fn, chk) => tests.push({ name, fn, chk });
const B = 'BLUE ALT APPLI', G = 'GREEN ALT WANNA', K = 'BLACK ALT DESIRE', W = 'WHITE ALT HOPE', R = 'RED ALT AMBITION';
const D3 = n => 'WX24-D3-' + String(n).padStart(2, '0'), D4 = n => 'WX24-D4-' + String(n).padStart(2, '0'), D5 = n => 'WX24-D5-' + String(n).padStart(2, '0');







const P3=n=>'WX25-P3-'+String(n).padStart(3,'0');
const RC=`for (var i=0;i<4;i++) T.put(0,"WX24-D1-05","ltrash");`;
const CM=`var cm=(u)=>{ var d=fxDef(u); return costTotal(d.costMod(ctxFor(u), parseCost(CR(u)[COST]))); };`;
// アーツ
T('001 ホワイト・ディストラクト：5枚から1枚＋【ルリグバリア】', `T.base(); var u=T.put(0,"${P3(1)}","hand"); var h=S.P[0].hand.length; T.q=[]; await T.us(u); return [S.P[0].hand.length-h, S.P[0].lBarrier];`, r=>r[0]===1&&r[1]===1);
T('002 スパークル・ワールド：ライフが多ければ《白×2》軽減、ルリグとシグニに「アタックできない」', `T.base(); ${CM} var u=T.put(0,"${P3(2)}","hand"); var c0=cm(u); moveTo(S.P[1].life[0],{p:1,zone:"trash"}); var c1=cm(u); var o=T.put(1,T.V2,"signi",0); T.q=[]; await T.us(u); return [c0-c1, cantAttack(center(1)), cantAttack(o)];`, r=>r[0]===2&&r[1]&&r[2]);
T('003 赤道燐廻：捨てなければ2枚引き【エナチャージ2】', `T.base(); var u=T.put(0,"${P3(3)}","hand"); var h=S.P[0].hand.length, e=S.P[0].ener.length; T.q=[false]; await T.us(u); return [S.P[0].hand.length-h, S.P[0].ener.length-e];`, r=>r[0]===2&&r[1]===2);
T('003 赤道燐廻：手札を捨てればライフクロス1枚クラッシュ', `T.base(); var u=T.put(0,"${P3(3)}","hand"); T.hand(0,"WX24-D1-12",1); var l=S.P[1].life.length; T.q=[(p,sp)=>sp.k==="pick"?sp.uids.slice(0,1):sp.k==="yn"?true:window.__defAsk(p,sp), (p,sp)=>sp.k==="pick"?sp.uids.slice(0,1):sp.k==="yn"?false:window.__defAsk(p,sp)]; await T.us(u); return l-S.P[1].life.length;`, r=>r===1);
T('004 炎転攻勢：アーツが多ければ軽減、次のクラッシュを対戦相手に', `T.base(); ${CM} var u=T.put(0,"${P3(4)}","hand"); var c0=cm(u); T.put(0,"WX24-D1-05","ltrash"); var c1=cm(u); await T.us(u); return [c0-c1, S.P[0].enten===S.turn];`, r=>r[0]===2&&r[1]===true);
T('005 ブルー・ディストラクト：4枚引き2枚捨て、対戦相手も2枚捨てる', `T.base(); var u=T.put(0,"${P3(5)}","hand"); T.hand(1,T.V2,3); T.q=[(p,sp)=>sp.uids.slice(0,2)]; await T.us(u); return S.P[1].hand.length;`, r=>r===1);
T('006 ハート・ザ・キッス：ルリグとシグニをダウン', `T.base(); var u=T.put(0,"${P3(6)}","hand"); var o=T.put(1,T.V2,"signi",0); T.q=[]; await T.us(u); return [C(center(1)).down, C(o).down];`, r=>r[0]&&r[1]);
T('007 紆余曲直：【エナチャージ3】してエナ3枚まで手札', `T.base(); var u=T.put(0,"${P3(7)}","hand"); var h=S.P[0].hand.length; T.q=[(p,sp)=>sp.uids.slice(0,3)]; await T.us(u); return S.P[0].hand.length-h;`, r=>r===3);
T('008 竜頭蛇尾：デッキの一番上をライフに', `T.base(); var u=T.put(0,"${P3(8)}","hand"); var l=S.P[0].life.length; await T.us(u); return S.P[0].life.length-l;`, r=>r===1);
T('009 ブラック・ディストラクト：センタールリグと共通する色のシグニ3枚まで手札', `T.base("BLACK ALT DESIRE","WHITE ALT HOPE","WX24-D5-04"); var t=[0,1,2].map(()=>T.put(0,"WX24-D5-11","trash")); var u=T.put(0,"${P3(9)}","hand"); T.q=[t]; await T.us(u); return t.filter(x=>T.zone(x)==="hand").length;`, r=>r===3);
T('010 アンノウン・サプライズ：トラッシュのシグニ1枚手札', `T.base(); var t=T.put(0,T.V2,"trash"); var u=T.put(0,"${P3(10)}","hand"); T.q=[[t]]; await T.us(u); return T.zone(t);`, r=>r==="hand");
T('038 サモン・ラビラント：＜迷宮＞を場に出し能力を得る', `T.base(); S.P[0].deck.push(mk("${P3(66)}",0)); S.P[0].deck.push(mk("${P3(67)}",0)); var u=T.put(0,"${P3(38)}","hand"); T.q=[]; await T.us(u); return signiOf(0).filter(x=>modsOf(x,"gain").length).length;`, r=>r===1);
T('039 ホーリー・スラッシュ：白のシグニ1体につき《白》軽減、トラッシュ', `T.base(); ${CM} var u=T.put(0,"${P3(39)}","hand"); var c0=cm(u); T.put(0,"WX24-D1-11","signi",0); var c1=cm(u); var o=T.put(1,T.V2,"signi",0); T.q=[]; await T.us(u); return [c0-c1, T.zone(o)];`, r=>r[0]===1&&r[1]==="trash");
T('040 赤羽矢立：10000以下バニッシュ', `T.base(); var u=T.put(0,"${P3(40)}","hand"); var o=T.put(1,T.V2,"signi",0); T.q=[]; await T.us(u); return T.zone(o);`, r=>r==="ener");
T('041 熱器飛行：赤のシグニで軽減、20000以下バニッシュ', `T.base(); ${CM} var u=T.put(0,"${P3(41)}","hand"); var c0=cm(u); T.put(0,"WX24-D2-11","signi",0); var c1=cm(u); var o=T.put(1,T.V2,"signi",0); T.setPow(o,20000); T.q=[]; await T.us(u); return [c0-c1, T.zone(o)];`, r=>r[0]===1&&r[1]==="ener");
T('042 ウィッチ・ブレンド：捨てない対戦相手のシグニ－12000', `T.base(); var u=T.put(0,"${P3(42)}","hand"); var o=T.put(1,T.V2,"signi",0); T.setPow(o,20000); T.q=[]; await T.us(u); return power(o);`, r=>r===8000);
T('043 ウィッチ・ハット：青のシグニで軽減、デッキ下', `T.base(); ${CM} var u=T.put(0,"${P3(43)}","hand"); var c0=cm(u); T.put(0,"WX24-D3-11","signi",0); var c1=cm(u); var o=T.put(1,T.V2,"signi",0); T.q=[]; await T.us(u); return [c0-c1, T.zone(o)];`, r=>r[0]===1&&r[1]==="deck");
T('044 神工鬼斧：緑のシグニで軽減、5000以上バニッシュ', `T.base(); ${CM} var u=T.put(0,"${P3(44)}","hand"); var c0=cm(u); T.put(0,"WX24-D4-11","signi",0); var c1=cm(u); var o=T.put(1,T.V2,"signi",0); T.q=[]; await T.us(u); return [c0-c1, T.zone(o)];`, r=>r[0]===1&&r[1]==="ener");
T('046 ツイステッド・ソード：黒のシグニで軽減、－20000', `T.base(); ${CM} var u=T.put(0,"${P3(46)}","hand"); var c0=cm(u); T.put(0,"WX24-D5-11","signi",0); var c1=cm(u); var o=T.put(1,T.V2,"signi",0); T.setPow(o,30000); T.q=[]; await T.us(u); return [c0-c1, power(o)];`, r=>r[0]===1&&r[1]===10000);
T('047 以火龍火：赤と緑の＜龍獣＞を加えたら12000以下バニッシュ', `T.base(); S.P[0].deck.push(mk("${P3(76)}",0)); S.P[0].deck.push(mk("${P3(92)}",0)); var o=T.put(1,T.V2,"signi",0); var u=T.put(0,"${P3(47)}","hand"); T.q=[]; await T.us(u); return T.zone(o);`, r=>r==="ener");
T('048 フレッシュ・エンハンス：手札をすべて捨て3枚引く＋リミットアッパー', `T.base(); var u=T.put(0,"${P3(48)}","hand"); T.hand(0,"WX24-D1-12",4); await T.us(u); return [S.P[0].hand.length, !!S.P[0].limitUpper];`, r=>r[0]===3&&r[1]===true);
T('049 ワンデイ・ポリス①：ルリグからのダメージで敗北しない', `T.base(); var u=T.put(0,"${P3(49)}","hand"); T.q=[0]; await T.us(u); return S.P[0].oneDayL===S.turn;`, r=>r===true);
T('051 レイラ・ザ・トルネード：15000以下のシグニからダメージを受けない', `T.base(); var u=T.put(0,"${P3(51)}","lrig",0); await T.en(u); return S.P[0].noDmg15k===S.turn;`, r=>r===true);
T('052 ママ♥家庭教師：シグニ2枚エナ、レベル合計4以下でエナ2枚手札', `T.base(); S.P[0].deck.push(mk(T.V1,0)); S.P[0].deck.push(mk(T.V1,0)); var u=T.put(0,"${P3(52)}","lrig",0); var h=S.P[0].hand.length; T.q=[]; await T.en(u); return S.P[0].hand.length-h;`, r=>r===2);
T('053 グズ子~シールド~：次とその次のダメージの代わりにデッキ3枚', `T.base(); var u=T.put(0,"${P3(53)}","lrig",0); T.q=[]; await T.en(u); return (S.P[0].shields||[]).filter(s=>s.mill===3).length;`, r=>r>=2);
// ルリグ
T('014 解明の巫女 ユキ：＜迷宮＞があれば能力を持たないシグニを《白》で手札（Lv2以下はトラッシュ）', `T.base("WHITE ALT HOPE","BLACK ALT DESIRE","${P3(14)}"); T.put(0,"${P3(67)}","signi",0); T.ener(0,"WX24-D1-11",1); var o=T.put(1,T.V2,"signi",0); T.q=[]; await T.au(center(0),0,{p:0}); return T.zone(o);`, r=>r==="trash");
T('019 天弓へ一歩 ヒラナ：＜天使＞2体ダウンと《赤》で能力を得る', `T.base("RED ALT AMBITION","WHITE ALT HOPE","${P3(19)}"); T.put(0,"${P3(74)}","signi",0); T.put(0,"${P3(75)}","signi",1); T.ener(0,"WX24-D2-11",1); T.q=[]; await T.au(center(0),0,{p:0}); return modsOf(center(0),"gain").length;`, r=>r===1);
T('023 みこみこ☆さんさんおせおせ：＜微菌＞がいればシグニのアタック時①対戦相手1枚捨てる', `T.base("BLUE ALT APPLI","WHITE ALT HOPE","${P3(23)}"); var s=T.put(0,"${P3(84)}","signi",0); T.hand(1,T.V2,2); T.q=[0]; await T.au(center(0),0,{u:s,p:0}); return S.P[1].hand.length;`, r=>r===1);
T('027 虚幸の閻魔姫 ウリス：トラッシュ＜悪魔＞15枚で《黒》により【ガード】不可', `T.base("BLACK ALT DESIRE","WHITE ALT HOPE","${P3(27)}"); for (var i=0;i<15;i++) T.put(0,"${P3(99)}","trash"); T.ener(0,"WX24-D5-11",1); T.q=[]; await T.au(center(0),0,{u:center(0),p:0,lrig:true}); return modsOf(center(0),"noGuard").length;`, r=>r===1);
T('032 虚幸の冥者 ハナレ：＜毒牙＞の効果でパワーが減ったとき①対戦相手1枚捨てる', `T.base("BLACK ALT DESIRE","WHITE ALT HOPE","${P3(32)}"); T.hand(1,T.V2,2); var sd=T.put(0,T.fid(r=>r[4]==="シグニ"&&/毒牙/.test(r[5]||"")),"signi",1); T.q=[0]; var ok=await T.auc(center(0),0,{p:0,src:sd}); return [ok, S.P[1].hand.length];`, r=>r[0]===true&&r[1]===1);
T('036 真・遊月・参：＜龍獣＞がいれば①ライフ1枚ずつクラッシュ', `T.base("RED ALT AMBITION","WHITE ALT HOPE","${P3(36)}"); T.put(0,"${P3(76)}","signi",0); var l0=S.P[0].life.length, l1=S.P[1].life.length; T.q=[0]; await T.au(center(0),0,{p:0}); return [l0-S.P[0].life.length, l1-S.P[1].life.length];`, r=>r[0]===1&&r[1]===1);
T('037 紡ぎし者 エナ：【出】トラッシュのシグニを手札、すべてのルリグ名を持つ', `T.base(); var t=T.put(0,T.V2,"trash"); var u=T.put(0,"${P3(37)}","lrig",1); T.q=[]; await T.en(u); return [T.zone(t), lrigHasName(u,"タマヨリヒメ")];`, r=>r[0]==="hand"&&r[1]===true);
// シグニ
T('054 アークルーブル：+3000と正面は能力を失う', `T.base(); var u=T.put(0,"${P3(54)}","signi",0); var p0=power(u); var o=T.put(1,T.V2,"signi",2); await T.au(u,0,{p:0}); return [power(u)-p0, fxLost(o)];`, r=>r[0]===3000&&r[1]===true);
T('055 オールトクラウド：相手ターン+3000', `T.base(); var u=T.put(0,"${P3(55)}","signi",0); var p0=power(u); S.tp=1; var p1=power(u); S.tp=0; return p1-p0;`, r=>r===3000);
T('056 Hハートアロー：他の＜天使＞で①アップ', `T.base(); var u=T.put(0,"${P3(56)}","signi",0); C(u).down=true; T.put(0,"${P3(74)}","signi",1); T.q=[0]; await T.au(u,0,{p:0}); return C(u).down;`, r=>r===false);
T('059 シュウユ：《青》でシグニに【アサシン】', `T.base(); var u=T.put(0,"${P3(59)}","signi",0); T.ener(0,"WX24-D3-11",1); T.q=[]; await T.au(u,0,{p:0}); return kwsOf(u).some(k=>k.kw==="アサシン");`, r=>r===true);
T('063 バクダンアリ：表記と違うパワーを《黒》《無》でバニッシュ', `T.base(); var u=T.put(0,"${P3(63)}","signi",0); var o=T.put(1,T.V2,"signi",0); T.setPow(o,9000); T.ener(0,"WX24-D5-11",2); T.q=[]; await T.au(u,0,{u:u,p:0}); return T.zone(o);`, r=>r==="ener");
T('065 バハムート：遊月・参で【シャドウ】、エナの＜龍獣＞4枚と《赤》《緑》で【アサシン】', `T.base("RED ALT AMBITION","WHITE ALT HOPE","${P3(36)}"); var u=T.put(0,"${P3(65)}","signi",0); var o=T.put(1,"WX24-D1-19","signi",0); var o2=T.put(1,T.V2,"signi",1); var sh=!canTarget(o,u) && canTarget(o2,u); T.ener(0,"${P3(76)}",2); T.ener(0,"${P3(92)}",2); T.q=[]; await T.au(u,0,{p:0}); return [sh, kwsOf(u).some(k=>k.kw==="アサシン")];`, r=>r[0]===true&&r[1]===true);
T('066 カンポサ：相手ターン中央で【シャドウ】、他の＜迷宮＞で【出】能力を失わせる', `T.base(); T.put(0,"${P3(67)}","signi",0); var o=T.put(1,T.V2,"signi",0); var u=T.put(0,"${P3(66)}","signi",1); T.q=[]; await T.en(u); S.tp=1; var sh=!canTarget(o,u); S.tp=0; return [fxLost(o), sh];`, r=>r[0]===true&&r[1]===true);
T('067 コウバン：ターン終了時、能力を持たないシグニをトラッシュ', `T.base(); var u=T.put(0,"${P3(67)}","signi",0); var o=T.put(1,T.V2,"signi",0); T.q=[]; await T.au(u,0,{p:0}); return T.zone(o);`, r=>r==="trash");
T('068 ヌト：《ダウン》で他の＜天使＞と自身+4000', `T.base(); var u=T.put(0,"${P3(68)}","signi",0); var v=T.put(0,"${P3(74)}","signi",1); var a=power(u), b=power(v); T.q=[]; await T.ac(u,0); return [power(u)-a, power(v)-b];`, r=>r[0]===4000&&r[1]===4000);
T('070 セレドゥ：【出】シグニ1体は能力を失う', `T.base(); var o=T.put(1,T.V2,"signi",0); var u=T.put(0,"${P3(70)}","signi",0); T.q=[]; await T.en(u); return fxLost(o);`, r=>r===true);
T('072 サイバンショ：《白》《無》で8000以下を手札（能力なしはトラッシュ）', `T.base(); var u=T.put(0,"${P3(72)}","signi",0); T.ener(0,"WX24-D1-11",2); var o=T.put(1,T.V1,"signi",0); T.q=[]; await T.au(u,0,{p:0}); return T.zone(o);`, r=>r==="trash");
T('073 フラッシュ・スフィア：＜迷宮＞に「アタックしたとき5000以下を手札」', `T.base(); var s=T.put(0,"${P3(67)}","signi",0); var u=T.put(0,"${P3(73)}","hand"); T.q=[]; await T.us(u); var o=T.put(1,T.V1,"signi",0); await T.run(0, async()=>{ fire("attack",{u:s,p:0}); }); return T.zone(o);`, r=>r==="trash");
T('075 カマエル：他の＜天使＞をアップ', `T.base(); var u=T.put(0,"${P3(75)}","signi",0); var v=T.put(0,"${P3(74)}","signi",1); C(v).down=true; T.q=[]; await T.au(u,0,{p:0}); return C(v).down;`, r=>r===false);
T('076 オピオン：【出】エナの＜龍獣＞で3000以下バニッシュ（緑なら5000）', `T.base(); T.put(0,"${P3(92)}","ener"); var o=T.put(1,T.V1,"signi",0); var u=T.put(0,"${P3(76)}","signi",0); T.q=[]; await T.en(u); return T.zone(o);`, r=>r==="ener");
T('077 アカカビ：【出】＜微菌＞を捨てて3000以下バニッシュ', `T.base(); T.hand(0,"${P3(84)}",1); var o=T.put(1,T.V1,"signi",0); T.setPow(o,3000); var u=T.put(0,"${P3(77)}","signi",0); T.q=[]; await T.en(u); return T.zone(o);`, r=>r==="ener");
T('080 タラスク①：共通しないエナをトラッシュ', `T.base(); var u=T.put(0,"${P3(80)}","signi",0); T.ener(1,"WX24-D1-11",1); T.q=[0]; await T.au(u,0,{u:u,p:0}); return S.P[1].ener.length;`, r=>r===0);
T('082 セラフィム①：《赤》《無》で12000以下バニッシュ', `T.base(); var u=T.put(0,"${P3(82)}","signi",0); T.ener(0,"WX24-D2-11",2); var o=T.put(1,T.V2,"signi",0); T.setPow(o,12000); T.q=[0]; await T.au(u,0,{p:0}); return T.zone(o);`, r=>r==="ener");
T('084 アクチノ：【出】＜微菌＞2枚まで捨てて同数引く', `T.base(); T.hand(0,"${P3(85)}",2); var u=T.put(0,"${P3(84)}","signi",0); T.q=[(p,sp)=>sp.uids.slice(0,2)]; await T.en(u); return [S.P[0].hand.length, S.P[0].trash.length];`, r=>r[0]===2&&r[1]>=2);
T('086 ヒョウモンダコ：他の＜毒牙＞でアタック時対戦相手1枚捨てる', `T.base(); var u=T.put(0,"${P3(86)}","signi",0); T.put(0,"${P3(100)}","signi",1); T.hand(1,T.V2,2); await T.au(u,0,{u:u,p:0}); return S.P[1].hand.length;`, r=>r===1);
T('087 フラボ：【出】＜微菌＞を捨てて、捨てない対戦相手のシグニ－5000', `T.base(); T.hand(0,"${P3(84)}",1); var o=T.put(1,T.V2,"signi",0); var u=T.put(0,"${P3(87)}","signi",0); T.q=[]; await T.en(u); return 10000-power(o);`, r=>r===5000);
T('088 アオミドロ：【出】＜微菌＞を捨てて対戦相手1枚捨てる', `T.base(); T.hand(0,"${P3(84)}",1); T.hand(1,T.V2,2); var u=T.put(0,"${P3(88)}","signi",0); T.q=[]; await T.en(u); return S.P[1].hand.length;`, r=>r===1);
T('090 ボルボックス：手札を捨てたターンなら1枚引く／【出】捨てて対戦相手も捨てる', `T.base(); T.hand(0,"WX24-D1-12",1); T.hand(1,T.V2,2); var u=T.put(0,"${P3(90)}","signi",0); T.q=[]; await T.en(u); var a=S.P[1].hand.length; var h=S.P[0].hand.length; await T.au(u,0,{p:0}); return [a, S.P[0].hand.length-h];`, r=>r[0]===1&&r[1]===1);
T('091 WITCH CUT：＜微菌＞に「アタックしたとき捨てない対戦相手のシグニ－8000」', `T.base(); var s=T.put(0,"${P3(84)}","signi",0); var u=T.put(0,"${P3(91)}","hand"); T.q=[]; await T.us(u); var o=T.put(1,T.V2,"signi",0); await T.run(0, async()=>{ fire("attack",{u:s,p:0}); }); return 10000-power(o);`, r=>r===8000);
T('093 テント：左右の＜迷宮＞+3000', `T.base(); var l=T.put(0,"${P3(67)}","signi",0); var p0=power(l); T.put(0,"${P3(93)}","signi",1); var r=T.put(0,"${P3(66)}","signi",2); return [power(l)-p0];`, r=>r[0]===3000);
T('094 プシッタコ：エナの＜龍獣＞で【ランサー】', `T.base(); var u=T.put(0,"${P3(94)}","signi",0); T.put(0,"${P3(76)}","ener"); T.q=[]; await T.au(u,0,{p:0}); return kwsOf(u).some(k=>k.kw==="ランサー");`, r=>r===true);
T('095 プエルタ②：赤の＜龍獣＞で【エナチャージ1】', `T.base(); var u=T.put(0,"${P3(95)}","signi",0); T.put(0,"${P3(76)}","signi",1); var e=S.P[0].ener.length; T.q=[1]; await T.au(u,0,{p:0}); return S.P[0].ener.length-e;`, r=>r===1);
T('096 ゲブ：エナの＜天使＞3枚以上で1枚場に', `T.base(); T.ener(0,"${P3(74)}",3); var u=T.put(0,"${P3(96)}","signi",0); T.q=[]; await T.en(u); return signiOf(0).length;`, r=>r===2);
T('097 テノント：エナ3枚以下で【エナチャージ1】', `T.base(); var u=T.put(0,"${P3(97)}","signi",0); var e=S.P[0].ener.length; await T.en(u); return S.P[0].ener.length-e;`, r=>r===1);
T('098 龍砲：エナの＜龍獣＞を場に出し「アタックしたとき12000以下バニッシュ」', `T.base(); var e=T.put(0,"${P3(76)}","ener"); var u=T.put(0,"${P3(98)}","hand"); T.q=[]; await T.us(u); return [T.zone(e), modsOf(e,"gain").length];`, r=>r[0]==="signi"&&r[1]===1);
T('099 アニマ：【出】デッキ2枚トラッシュ、＜悪魔＞1枚につき－1000', `T.base(); S.P[0].deck.push(mk("${P3(99)}",0)); S.P[0].deck.push(mk("${P3(115)}",0)); var o=T.put(1,T.V2,"signi",0); var u=T.put(0,"${P3(99)}","signi",0); T.q=[]; await T.en(u); return 10000-power(o);`, r=>r===2000);
T('100 ソラニン：自身とエナの＜毒牙＞2枚で－12000', `T.base(); var u=T.put(0,"${P3(100)}","signi",0); T.ener(0,"${P3(101)}",2); var o=T.put(1,T.V2,"signi",0); T.setPow(o,20000); T.q=[]; await T.ac(u,0); return [T.zone(u), power(o)];`, r=>r[0]==="trash"&&r[1]===8000);
T('101 ヴェノムダガ：【出】エナの＜毒牙＞で－3000', `T.base(); T.put(0,"${P3(100)}","ener"); var o=T.put(1,T.V2,"signi",0); var u=T.put(0,"${P3(101)}","signi",0); T.q=[]; await T.en(u); return 10000-power(o);`, r=>r===3000);
T('102 ベルフェーゴ：【出】エナの＜悪魔＞でデッキ4枚、＜悪魔＞×－2000', `T.base(); T.put(0,"${P3(99)}","ener"); [0,1].forEach(()=>S.P[0].deck.push(mk("${P3(115)}",0))); var o=T.put(1,T.V2,"signi",0); var u=T.put(0,"${P3(102)}","signi",0); T.q=[]; await T.en(u); return 10000-power(o)>=4000;`, r=>r===true);
T('103 ドクヤ：【出】エナの＜毒牙＞で－5000', `T.base(); T.put(0,"${P3(100)}","ener"); var o=T.put(1,T.V2,"signi",0); var u=T.put(0,"${P3(103)}","signi",0); T.q=[]; await T.en(u); return 10000-power(o);`, r=>r===5000);
T('105 ナベリウス：【出】《黒》《無》で－10000', `T.base(); T.ener(0,"WX24-D5-11",2); var o=T.put(1,T.V2,"signi",0); T.setPow(o,20000); var u=T.put(0,"${P3(105)}","signi",0); T.q=[]; await T.en(u); return power(o);`, r=>r===10000);
T('106 ドクマンジュウ：【出】《黒》で－8000', `T.base(); T.ener(0,"WX24-D5-11",1); var o=T.put(1,T.V2,"signi",0); T.setPow(o,20000); var u=T.put(0,"${P3(106)}","signi",0); T.q=[]; await T.en(u); return power(o);`, r=>r===12000);
T('107 カモン・スネーク：レベルの異なる＜毒牙＞2枚を場に', `T.base(); var a=T.put(0,"${P3(100)}","trash"), b=T.put(0,"${P3(103)}","trash"); var u=T.put(0,"${P3(107)}","hand"); T.q=[]; await T.us(u); return [T.zone(a),T.zone(b)];`, r=>r[0]==="signi"&&r[1]==="signi");
T('113 ベルヌーイ：ルリグをダウンして+3000', `T.base(); var u=T.put(0,"${P3(113)}","signi",0); var p0=power(u); T.q=[]; await T.ac(u,0); return power(u)-p0;`, r=>r===3000);
T('114 デーモン・サークル：－8000', `T.base(); var u=T.put(0,"${P3(114)}","hand"); var o=T.put(1,T.V2,"signi",0); T.setPow(o,20000); T.q=[]; await T.us(u); return power(o);`, r=>r===12000);
T('115 バフォメット：【出】デッキ3枚トラッシュ、トラッシュ5枚以上で+4000', `T.base(); var u=T.put(0,"${P3(115)}","signi",0); var p0=power(u); T.put(0,T.V2,"trash"); T.put(0,T.V2,"trash"); await T.en(u); return power(u)-p0;`, r=>r===4000);
T('117 ダンタリオン：他の＜悪魔＞でデッキ3枚トラッシュ', `T.base(); var u=T.put(0,"${P3(117)}","signi",0); T.put(0,"${P3(99)}","signi",1); var t=S.P[1].trash.length; T.q=[1]; await T.au(u,0,{u:u,p:0}); return S.P[1].trash.length-t;`, r=>r===3);
T('119 デビル・サモン：レベルの異なる＜悪魔＞2枚を場に', `T.base(); var a=T.put(0,"${P3(99)}","trash"), b=T.put(0,"${P3(102)}","trash"); var u=T.put(0,"${P3(119)}","hand"); T.q=[]; await T.us(u); return [T.zone(a),T.zone(b)];`, r=>r[0]==="signi"&&r[1]==="signi");
T('（Q&A WXDi-P03-024）ライフバーストだけを持つシグニは「能力を持たない」ではない', `T.base(); var u=T.put(0,"${P3(67)}","signi",0); var lb=T.put(1,"WXDi-P00-055","signi",0); var o=T.put(1,T.V2,"signi",1); var seen; T.q=[(p,sp)=>{ seen=sp.uids.slice(); return [o]; }]; await T.au(u,0,{p:0}); return [seen.indexOf(lb), T.zone(o)];`, r=>r[0]===-1&&r[1]==="trash");
T('「能力」は効果欄の記述のみ：パワー修正・ダウン・凍結・色の変更は能力ではない', `T.base(); var u=T.put(0,"${P3(67)}","signi",0); var o=T.put(1,T.V2,"signi",0); FXL.pow(o,3000,0); C(o).down=true; C(o).frozen=true; addMod(o,{k:"colorSet",v:"白",exp:S.turn}); T.q=[]; await T.au(u,0,{p:0}); return T.zone(o);`, r=>r==="trash");
T('得た能力（【シャドウ】等）は能力として扱う', `T.base(); var u=T.put(0,"${P3(67)}","signi",0); var o=T.put(1,T.V2,"signi",0); FXL.giveKw(o,"ランサー",null,1); T.q=[]; await T.au(u,0,{p:0}); return T.zone(o);`, r=>r==="signi");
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
