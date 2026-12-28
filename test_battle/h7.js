const { chromium } = require('playwright');
const fs = require('fs');
const HARN = fs.readFileSync(__dirname + '/harness.js', 'utf8') + '\n' + fs.readFileSync(__dirname + '/verify/hx.js', 'utf8');
const tests = [];
const T = (name, fn, chk) => tests.push({ name, fn, chk });
const B = 'BLUE ALT APPLI', G = 'GREEN ALT WANNA', K = 'BLACK ALT DESIRE', W = 'WHITE ALT HOPE', R = 'RED ALT AMBITION';
const D3 = n => 'WX24-D3-' + String(n).padStart(2, '0'), D4 = n => 'WX24-D4-' + String(n).padStart(2, '0'), D5 = n => 'WX24-D5-' + String(n).padStart(2, '0');







const P1=n=>'WX25-P1-'+String(n).padStart(3,'0'), TK=n=>'WX25-P1-TK'+n;
const RC=`for (var i=0;i<4;i++) T.put(0,"WX24-D1-05","ltrash"); var ix=(u,s)=>actsOf(u).findIndex(a=>a.label.indexOf(s)>=0);`;
const EX=n=>`for (var i=0;i<${n};i++) T.under(center(0),"WX24-D1-02");`;
const BST=(name)=>`var c=ctxFor(u); c.extra=true; T.q=T.q||[]; await T.run(0, async()=>{ await FX["${name}"].use(c); }); await new Promise(r=>setTimeout(r,30)); await T.wait();`;
T('001 バブルス・ボマー：エクシード1で5枚から2枚手札', `T.base(); ${RC} ${EX(1)} var u=T.put(0,"${P1(1)}","hand"); T.q=[]; await T.us(u); var ce=center(0); var h=S.P[0].hand.length; T.q=[]; await T.ac(ce, ix(ce,"5枚見")); return [modsOf(ce,"gainAct").length, S.P[0].hand.length-h];`, r=>r[0]>=2&&r[1]===2);
T('002 シャボン・リフレクション：能力を失い、ブーストで手札に戻す', `T.base(); var u=T.put(0,"${P1(2)}","hand"); var o=T.put(1,T.V2,"signi",0); T.q=[]; await T.us(u); var l=fxLost(o); var o2=T.put(1,T.V2,"signi",1); T.q=[[o2]]; ${BST("シャボン・リフレクション")} return [l, T.zone(o2)];`, r=>r[0]===true&&r[1]==="hand");
T('004 条炎反射：ルリグによるクラッシュ時に対戦相手もクラッシュ', `T.base(); var u=T.put(0,"${P1(4)}","hand"); T.q=[]; await T.us(u); var l=S.P[1].life.length; S.tp=1; T.q=[(p,sp)=>sp.k==="yn"?false:window.__defAsk(p,sp),(p,sp)=>sp.k==="yn"?false:window.__defAsk(p,sp)]; await T.run(1, async()=>{ await crashA(0,1,center(1)); }); await new Promise(r=>setTimeout(r,40)); await T.wait(); return l-S.P[1].life.length;`, r=>r===1);
T('006 ビッグ・キャット：10000以下ダウン、ブーストで4枚引き2枚捨て', `T.base(); var u=T.put(0,"${P1(6)}","hand"); var o=T.put(1,T.V2,"signi",0); var h=S.P[0].hand.length; T.q=[]; ${BST("ビッグ・キャット")} return [C(o).down, S.P[0].hand.length-h];`, r=>r[0]===true&&r[1]===2);
T('008 千里同風：ルリグ、ブーストでシグニのダメージも防ぐ', `T.base(); var u=T.put(0,"${P1(8)}","hand"); ${BST("千里同風")} var sh=S.P[0].shields||[]; return [sh.some(s=>s.lrigOnly), sh.some(s=>!s.lrigOnly)];`, r=>r[0]&&r[1]);
T('010 アンシエント・スラッシュ：ブーストで対戦相手のデッキ8枚トラッシュ', `T.base(); var u=T.put(0,"${P1(10)}","hand"); var t=S.P[1].trash.length; ${BST("アンシエント・スラッシュ")} return [S.P[1].trash.length-t, (S.P[0].shields||[]).some(s=>s.mill===3)];`, r=>r[0]===8&&r[1]===true);
T('005 シューティング・スター：エクシード1で4枚引き2枚捨て', `T.base(); ${RC} ${EX(1)} var u=T.put(0,"${P1(5)}","hand"); T.q=[]; await T.us(u); var ce=center(0); var h=S.P[0].hand.length; T.q=[]; await T.ac(ce, ix(ce,"4枚引")); return S.P[0].hand.length-h;`, r=>r===2);
T('009 リコレクション・クリエイト：エクシード1ですべて－3000、デッキ3枚', `T.base(); ${RC} ${EX(1)} var u=T.put(0,"${P1(9)}","hand"); T.q=[]; await T.us(u); var ce=center(0); var o=T.put(1,T.V2,"signi",0); var t=S.P[1].trash.length; T.q=[]; await T.ac(ce, ix(ce,"-3000")>=0?ix(ce,"-3000"):ix(ce,"－3000")); return [10000-power(o), S.P[1].trash.length-t];`, r=>r[0]===3000&&r[1]===3);
// ルリグ
T('014 タウィル=トレ：《白》とレベルの異なる＜天使＞3枚で手札に戻す', `T.base("WHITE ALT HOPE","BLACK ALT DESIRE","${P1(14)}"); T.ener(0,"WX24-D1-11",1); ["${P1(64)}","${P1(67)}","${P1(70)}"].forEach(id=>T.put(0,id,"trash")); var o=T.put(1,T.V2,"signi",0); T.q=[]; await T.ac(center(0),0); return T.zone(o);`, r=>r==="hand");
T('018 タマヨリヒメ之参：＜ウェポン＞が出たときトラッシュのクロス＜ウェポン＞を場に', `T.base("RED ALT AMBITION","WHITE ALT HOPE","${P1(18)}"); var w=T.put(0,"${P1(66)}","signi",0); var t=T.put(0,"${P1(72)}","trash"); T.q=[]; await T.au(center(0),0,{u:w,p:0}); return T.zone(t);`, r=>r==="signi");
T('022 ミルルン・ケミストリー：レベル2以下の＜原子＞をバニッシュして3枚から1枚', `T.base("BLUE ALT APPLI","WHITE ALT HOPE","${P1(22)}"); var a=T.put(0,"${P1(81)}","signi",0); S.P[0].deck.push(mk("${P1(80)}",0)); var h=S.P[0].hand.length; T.q=[]; await T.ac(center(0),0); return [T.zone(a), S.P[0].hand.length-h>=1];`, r=>r[0]!=="signi"&&r[1]===true);
T('026 アト=トレ：共通するクラスを持たないシグニなら【エナチャージ2】', `T.base("GREEN ALT WANNA","WHITE ALT HOPE","${P1(26)}"); T.put(0,"${P1(88)}","signi",0); T.put(0,"${P1(89)}","signi",1); var e=S.P[0].ener.length; await T.au(center(0),0,{p:0}); return S.P[0].ener.length-e;`, r=>r===2);
T('030 ウムル=トレ：《黒》とレベルの異なる＜古代兵器＞3枚でバニッシュ', `T.base("BLACK ALT DESIRE","WHITE ALT HOPE","${P1(30)}"); T.ener(0,"WX24-D5-11",1); ["${P1(98)}","${P1(103)}","${P1(108)}"].forEach(id=>T.put(0,id,"trash")); var o=T.put(1,T.V2,"signi",0); T.q=[]; await T.ac(center(0),0); return T.zone(o);`, r=>r==="ener");
T('034 ヤミノ=Ⅲ：相手ターン＜怪異＞が離れたときヤミノザンシを場に', `T.base("BLACK ALT DESIRE","WHITE ALT HOPE","${P1(34)}"); var k=T.put(0,"${P1(100)}","signi",0); S.tp=1; T.q=[]; await T.au(center(0),0,{u:k,p:0}); return signiOf(0).some(x=>C(x).id==="${TK(6)}");`, r=>r===true);
T('034 ヤミノ=Ⅲ ビギニング：ヤミノアーツ2種をルリグデッキに', `T.base("BLACK ALT DESIRE","WHITE ALT HOPE","${P1(34)}"); var n=S.P[0].ldeck.length; T.q=[]; await T.ac(center(0),0); return S.P[0].ldeck.length-n;`, r=>r===2);
// アーツ
T('035 フラッピング・シャボン：8000以下を手札に', `T.base(); var u=T.put(0,"${P1(35)}","hand"); var o=T.put(1,T.V1,"signi",0); T.q=[]; await T.us(u); return T.zone(o);`, r=>r==="hand");
T('038 本丸火出：《無》×3を払わない対戦相手のシグニをバニッシュ', `T.base(); var u=T.put(0,"${P1(38)}","hand"); var o=T.put(1,T.V2,"signi",0); T.q=[]; await T.us(u); return T.zone(o);`, r=>r==="ener");
T('039 スター・フォーメーション：＜原子＞を出しそのレベル以下をバニッシュ', `T.base(); S.P[0].deck.push(mk("${P1(83)}",0)); S.P[0].deck.push(mk("${P1(84)}",0)); var o=T.put(1,T.V1,"signi",0); var u=T.put(0,"${P1(39)}","hand"); T.q=[]; await T.us(u); return T.zone(o);`, r=>r==="ener");
T('040 アッパー・アロー：手札3枚捨てない対戦相手の12000以下をバニッシュ', `T.base(); var u=T.put(0,"${P1(40)}","hand"); var o=T.put(1,T.V2,"signi",0); T.q=[]; await T.us(u); return T.zone(o);`, r=>r==="ener");
T('041 音吐朗朗：8000以下をエナ', `T.base(); var u=T.put(0,"${P1(41)}","hand"); var o=T.put(1,T.V1,"signi",0); T.q=[]; await T.us(u); return T.zone(o);`, r=>r==="ener");
T('043 アンシエント・ブレード：－8000', `T.base(); var u=T.put(0,"${P1(43)}","hand"); var o=T.put(1,T.V2,"signi",0); T.setPow(o,20000); T.q=[]; await T.us(u); return power(o);`, r=>r===12000);
T('044 ゴースト・オブ・クロック：＜怪異＞を場に出し【アサシン】', `T.base(); S.P[0].deck.push(mk("${P1(100)}",0)); S.P[0].deck.push(mk("${P1(101)}",0)); var u=T.put(0,"${P1(44)}","hand"); T.q=[]; await T.us(u); return signiOf(0).filter(x=>kwsOf(x).some(k=>k.kw==="アサシン")).length;`, r=>r===1);
T('046 エクスチェンジ・エンハンス：5枚戻して6枚引く＋リミットアッパー', `T.base(); T.hand(0,"WX24-D1-12",5); var u=T.put(0,"${P1(46)}","hand"); T.q=[(p,sp)=>sp.uids.slice(0,5)]; await T.us(u); return [S.P[0].hand.length, !!S.P[0].limitUpper];`, r=>r[0]===7&&r[1]===true);
T('047 リスタート・テンプル：手札をすべて捨てて5枚引く', `T.base(); T.hand(0,"WX24-D1-12",2); var u=T.put(0,"${P1(47)}","hand"); await T.us(u); return S.P[0].hand.length;`, r=>r===5);
T('048 Calm before the gong：3色でアシストルリグがアタックできる', `T.base(); T.put(0,"WXDi-D01-006","lrig",0); T.put(0,"WXDi-D01-009","lrig",2); var u=T.put(0,"${P1(48)}","hand"); await T.us(u); return S.P[0].assistAtk===S.turn;`, r=>r===true);
T('049 リル・炎盾：20000以下に「アタックできない」', `T.base(); var o=T.put(1,T.V2,"signi",0); var u=T.put(0,"${P1(49)}","lrig",0); T.q=[]; await T.en(u); return cantAttack(o);`, r=>r===true);
T('050 メル・バーサク：次の対戦相手のターン、アーツ・スペル・【起】禁止＋エナ2枚手札', `T.base(); T.ener(0,"WX24-D4-11",2); var u=T.put(0,"${P1(50)}","lrig",0); var h=S.P[0].hand.length; T.q=[]; await T.en(u); return [S.P[1].noArtsTurn===S.turn+1 || !!S.P[1].noArtsTurn, S.P[0].hand.length-h];`, r=>r[0]===true&&r[1]===2);
T('051 ナナシ・噴霧：アタック時－10000の能力', `T.base(); var o=T.put(1,T.V2,"signi",0); var u=T.put(0,"${P1(51)}","lrig",0); T.q=[]; await T.en(u); S.tp=1; await T.run(1, async()=>{ fire("attack",{u:o,p:1}); }); return T.zone(o);`, r=>r!=="signi");
// シグニ
T('052 ムンカルン：相手ターン＜天使＞が離れたらレベル2以下の＜天使＞を場に', `T.base("WHITE ALT HOPE","BLACK ALT DESIRE","${P1(14)}"); var u=T.put(0,"${P1(52)}","signi",0); var a=T.put(0,"${P1(65)}","signi",1); S.P[0].deck.push(mk("${P1(67)}",0)); S.tp=1; T.q=[]; await T.au(u,0,{u:a,p:0}); return signiOf(0).length;`, r=>r>=2);
T('054 ヘッケラ：アップ状態の＜ウェポン＞をダウンして【エナチャージ1】', `T.base(); var u=T.put(0,"${P1(54)}","signi",0); T.put(0,"${P1(66)}","signi",1); var e=S.P[0].ener.length; T.q=[]; await T.ac(u,0); return S.P[0].ener.length-e;`, r=>r===1);
T('055 ダイナマイトツリー：ダウンして8000以下をバニッシュ', `T.base(); var u=T.put(0,"${P1(55)}","signi",0); var o=T.put(1,T.V1,"signi",0); T.q=[]; await T.au(u,0,{p:0}); return [T.zone(o), C(u).down];`, r=>r[0]==="ener"&&r[1]===true);
T('057 シーホース：【出】凍結、アタック時《無》×2払わないと2枚捨てる', `T.base(); var o=T.put(1,T.V2,"signi",0); var u=T.put(0,"${P1(57)}","signi",0); T.q=[]; await T.en(u); T.hand(1,T.V2,2); await T.au(u,0,{u:u,p:0}); return [!!C(o).frozen, S.P[1].hand.length];`, r=>r[0]===true&&r[1]===0);
T('059 トロイ：対戦相手のシグニとエナの同レベルを入れ替え', `T.base(); var u=T.put(0,"${P1(59)}","signi",0); var o=T.put(1,T.V2,"signi",0); var e=T.put(1,T.V2,"ener"); T.q=[]; await T.ac(u,0); return [T.zone(o), T.zone(e)];`, r=>r[0]==="ener"&&r[1]==="signi");
T('060 コラーゲン：各ターン終了時【エナチャージ1】', `T.base(); var u=T.put(0,"${P1(60)}","signi",0); var e=S.P[0].ener.length; await T.au(u,0,{p:0}); return S.P[0].ener.length-e;`, r=>r===1);
T('063 フェルメール：共通しない色のシグニ－7000、【出】《無》で色を失う', `T.base(); var u=T.put(0,"${P1(63)}","signi",0); var o=T.put(1,"WX24-D1-11","signi",0); T.setPow(o,10000); T.q=[]; await T.au(u,0,{p:0}); return 10000-power(o);`, r=>r===7000);
T('064 アラトロン：【出】＜天使＞を捨てて5枚から1枚', `T.base(); T.hand(0,"${P1(65)}",1); var u=T.put(0,"${P1(64)}","signi",0); var h=S.P[0].hand.length; T.q=[]; await T.en(u); return S.P[0].hand.length-h;`, r=>r===0);
T('065 オフィエル：ターン終了時他の＜天使＞+4000', `T.base(); var u=T.put(0,"${P1(65)}","signi",0); var v=T.put(0,"${P1(64)}","signi",1); var p0=power(v); T.q=[]; await T.au(u,0,{p:0}); return power(v)-p0;`, r=>r===4000);
T('070 オク：ターン終了時すべて+3000', `T.base(); var u=T.put(0,"${P1(70)}","signi",0); var p0=power(u); await T.au(u,0,{p:0}); return power(u)-p0;`, r=>r===3000);
T('074 ファレグ：【出】＜天使＞を捨てて5000以下をバニッシュ', `T.base(); T.hand(0,"${P1(65)}",1); var o=T.put(1,T.V1,"signi",0); var u=T.put(0,"${P1(74)}","signi",0); T.q=[]; await T.en(u); return T.zone(o);`, r=>r==="ener");
T('078 パイソンガン：【出】《赤》《無》で12000以下をバニッシュ', `T.base(); T.ener(0,"WX24-D2-11",2); var o=T.put(1,T.V2,"signi",0); T.setPow(o,12000); var u=T.put(0,"${P1(78)}","signi",0); T.q=[]; await T.en(u); return T.zone(o);`, r=>r==="ener");
T('079 交差の飛来：＜ウェポン＞1枚を場に', `T.base(); S.P[0].deck.push(mk("${P1(66)}",0)); var u=T.put(0,"${P1(79)}","hand"); T.q=[]; await T.us(u); return signiOf(0).length;`, r=>r===1);
T('080 Pm：【出】＜原子＞を捨てて－3000', `T.base(); T.hand(0,"${P1(81)}",1); var o=T.put(1,T.V2,"signi",0); var u=T.put(0,"${P1(80)}","signi",0); T.q=[]; await T.en(u); return 10000-power(o);`, r=>r===3000);
T('081 At：バニッシュされたとき1枚引く', `T.base(); var u=T.put(0,"${P1(81)}","signi",0); var h=S.P[0].hand.length; await T.run(1, async()=>{ FXL.banish(u,null); }); await new Promise(r=>setTimeout(r,40)); await T.wait(); return S.P[0].hand.length-h;`, r=>r===1);
T('083 Hf：バニッシュされたとき対戦相手1枚捨てる', `T.base(); var u=T.put(0,"${P1(83)}","signi",0); T.hand(1,T.V2,2); await T.run(1, async()=>{ FXL.banish(u,null); }); await new Promise(r=>setTimeout(r,40)); await T.wait(); return S.P[1].hand.length;`, r=>r===1);
T('085 レーザーガン：《ヘブン》したとき1枚引く', `T.base(); var u=T.put(0,"${P1(85)}","signi",0); var h=S.P[0].hand.length; await T.au(u,0,{p:0}); return S.P[0].hand.length-h;`, r=>r===1);
T('087 LET FLY：＜原子＞にバニッシュ時の能力', `T.base(); var s=T.put(0,"${P1(81)}","signi",0); var u=T.put(0,"${P1(87)}","hand"); T.q=[]; await T.us(u); return modsOf(s,"gain").length;`, r=>r===1);
T('088 オニカナボウ：【出】《緑》で【ランサー】', `T.base(); T.ener(0,"WX24-D4-11",1); var u=T.put(0,"${P1(88)}","signi",0); T.q=[]; await T.en(u); return kwsOf(u).some(k=>k.kw==="ランサー");`, r=>r===true);
T('089 リンゴアメ：【出】デッキの一番上を下に', `T.base(); var u=T.put(0,"${P1(89)}","signi",0); await T.en(u); return underCards(u).length;`, r=>r===1);
T('090 イネカリキ：下のシグニ1枚につき+2000', `T.base(); var u=T.put(0,"${P1(90)}","signi",0); var p0=power(u); T.under(u,T.V1); return power(u)-p0;`, r=>r===2000);
T('092 ヒデナガ：共通クラスなし、レベル分《緑》でバニッシュ', `T.base(); var u=T.put(0,"${P1(92)}","signi",0); T.ener(0,"WX24-D4-11",2); var o=T.put(1,T.V2,"signi",0); T.q=[]; await T.au(u,0,{p:0}); return T.zone(o);`, r=>r==="ener");
T('094 スベリダイ：エナのクラス3種類以上で緑のシグニを場に', `T.base(); ["${P1(88)}","${P1(89)}","${P1(92)}"].forEach(id=>T.put(0,id,"ener")); var u=T.put(0,"${P1(94)}","signi",0); T.q=[]; await T.en(u); return signiOf(0).length;`, r=>r===2);
T('095 バンシー：アーツ使用ターンのアタック時【エナチャージ1】', `T.base(); var u=T.put(0,"${P1(95)}","signi",0); tf(0).arts=true; tf(0).artsN=1; var e=S.P[0].ener.length; await T.au(u,0,{u:u,p:0}); return S.P[0].ener.length-e;`, r=>r===1);
T('097 楽団①：エナの緑のシグニを場に', `T.base(); var e=T.put(0,"${P1(88)}","ener"); var u=T.put(0,"${P1(97)}","hand"); T.q=[0]; await T.us(u); return T.zone(e);`, r=>r==="signi");
T('098 サルコファガス：自身をトラッシュしてレベル2以上の＜古代兵器＞を場に', `T.base(); var u=T.put(0,"${P1(98)}","signi",0); T.ener(0,"WX24-D5-11",1); var t=T.put(0,"${P1(103)}","trash"); T.q=[]; await T.ac(u,0); return T.zone(t);`, r=>r==="signi");
T('101 ゴーレム：トラッシュの＜怪異＞3枚以上で【シャドウ(パワー5000以下)】', `T.base(); var u=T.put(0,"${P1(101)}","signi",0); for (var i=0;i<3;i++) T.put(0,"${P1(100)}","trash"); var o=T.put(1,T.V1,"signi",0); var o2=T.put(1,T.V2,"signi",1); return [canTarget(o,u), canTarget(o2,u)];`, r=>r[0]===false&&r[1]===true);
T('106 フランケン：アーツ使用ターンのアタック時デッキ3枚', `T.base(); var u=T.put(0,"${P1(106)}","signi",0); tf(0).arts=true; tf(0).artsN=1; var t=S.P[1].trash.length; await T.au(u,0,{u:u,p:0}); return S.P[1].trash.length-t;`, r=>r===3);
T('108 コスタリク：【出】－3000', `T.base(); var o=T.put(1,T.V2,"signi",0); var u=T.put(0,"${P1(108)}","signi",0); T.q=[]; await T.en(u); return 10000-power(o);`, r=>r===3000);
T('109 デュラハン：アーツ使用ターン《黒》で－8000', `T.base(); var u=T.put(0,"${P1(109)}","signi",0); tf(0).arts=true; tf(0).artsN=1; T.ener(0,"WX24-D5-11",1); var o=T.put(1,T.V2,"signi",0); T.setPow(o,20000); T.q=[]; await T.au(u,0,{p:0}); return power(o);`, r=>r===12000);
T('110 グレイブ・アピアー：トラッシュの＜古代兵器＞を場に', `T.base(); var t=T.put(0,"${P1(103)}","trash"); var u=T.put(0,"${P1(110)}","hand"); T.q=[]; await T.us(u); return T.zone(t);`, r=>r==="signi");
T('111 クロック・スパイラル：＜怪異＞に【アサシン】', `T.base(); var s=T.put(0,"${P1(100)}","signi",0); var u=T.put(0,"${P1(111)}","hand"); T.q=[]; await T.us(u); return kwsOf(s).some(k=>k.kw==="アサシン") || modsOf(s,"gain").length===1;`, r=>r===true);
T('112 フタクチ：ルリグをダウンして同じレベルの対戦相手のシグニは能力を失う', `T.base(); var u=T.put(0,"${P1(112)}","signi",0); var o=T.put(1,"WX24-D1-19","signi",0); T.q=[]; await T.ac(u,0); return fxLost(o);`, r=>r===true);
T('TK1 ダーク・バウンダリー：2体まで手札に戻す', `T.base(); var u=T.put(0,"${TK(1)}","hand"); var a=T.put(1,T.V2,"signi",0), b=T.put(1,T.V2,"signi",1); T.q=[[a,b]]; await T.us(u); return [T.zone(a),T.zone(b)];`, r=>r[0]==="hand"&&r[1]==="hand");
T('TK2 背闇之陣：手札3枚捨ててすべてバニッシュ', `T.base(); var u=T.put(0,"${TK(2)}","hand"); T.hand(0,"WX24-D1-12",3); var a=T.put(1,T.V2,"signi",0), b=T.put(1,T.V2,"signi",1); T.q=[]; await T.us(u); return [T.zone(a),T.zone(b)];`, r=>r[0]==="ener"&&r[1]==="ener");
T('TK3 ダーク・アナライズ：宣言レベルのシグニを捨てさせる', `T.base(); var u=T.put(0,"${TK(3)}","hand"); T.hand(1,T.V2,2); T.hand(1,T.V1,1); T.q=[2]; await T.us(u); return S.P[1].hand.length;`, r=>r===1);
T('TK4 闇気揚々：すべて+5000', `T.base(); var u=T.put(0,"${TK(4)}","hand"); var s=T.put(0,T.V2,"signi",0); await T.us(u); return power(s);`, r=>r===15000);
T('TK5 ダーク・アウト：トラッシュの黒のシグニ3枚まで手札', `T.base(); var t=[0,1,2].map(()=>T.put(0,"WX24-D5-11","trash")); var u=T.put(0,"${TK(5)}","hand"); T.q=[t]; await T.us(u); return t.filter(x=>T.zone(x)==="hand").length;`, r=>r===3);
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
