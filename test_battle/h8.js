const { chromium } = require('playwright');
const fs = require('fs');
const HARN = fs.readFileSync(__dirname + '/harness.js', 'utf8') + '\n' + fs.readFileSync(__dirname + '/verify/hx.js', 'utf8');
const tests = [];
const T = (name, fn, chk) => tests.push({ name, fn, chk });
const B = 'BLUE ALT APPLI', G = 'GREEN ALT WANNA', K = 'BLACK ALT DESIRE', W = 'WHITE ALT HOPE', R = 'RED ALT AMBITION';
const D3 = n => 'WX24-D3-' + String(n).padStart(2, '0'), D4 = n => 'WX24-D4-' + String(n).padStart(2, '0'), D5 = n => 'WX24-D5-' + String(n).padStart(2, '0');







const C1=n=>'WX25-CP1-'+String(n).padStart(3,'0'), TKA=n=>'WX25-CP1-TK'+n+'A';
const BD=n=>`S.P[0].bonds=[fullName(R("${C1(n)}"))];`;
const RC=`for (var i=0;i<4;i++) T.put(0,"WX24-D1-05","ltrash");`;
const BA=(n,z)=>`T.put(0,"${C1(n)}","signi",${z})`;
// アーツ
T('001 アリウススクワッド：7枚から＜ブルアカ＞2枚、2枚加えたら手札に戻す', `T.base(); for (var i=0;i<3;i++) S.P[0].deck.push(mk("${C1(50)}",0)); var o=T.put(1,T.V2,"signi",0); var u=T.put(0,"${C1(1)}","hand"); var h=S.P[0].hand.length; T.q=[]; await T.us(u); return [S.P[0].hand.length-h, T.zone(o)];`, r=>r[0]===2&&r[1]==="hand");
T('003 ニンジン作戦の後に：3枚引き、公開枚数×－3000', `T.base(); T.hand(0,"${C1(61)}",2); var o=T.put(1,T.V2,"signi",0); T.setPow(o,20000); var u=T.put(0,"${C1(3)}","hand"); T.q=[]; await T.us(u); return power(o)<=14000;`, r=>r===true);
T('005 あの日……あの時を……：エナの＜ブルアカ＞3枚を場に、+5000と【シャドウ(レベル3以上のシグニ)】', `T.base(); var e=["${C1(72)}","${C1(73)}","${C1(74)}"].map(id=>T.put(0,id,"ener")); var u=T.put(0,"${C1(5)}","hand"); T.q=[e]; await T.us(u); var o=T.put(1,"WX24-D1-19","signi",0); var o2=T.put(1,T.V2,"signi",1); return [e.filter(x=>T.zone(x)==="signi").length, power(e[0])>=8000, canTarget(o,e[0]), canTarget(o2,e[0])];`, r=>r[0]===3&&r[1]&&r[2]===false&&r[3]===true);
T('007 ネバーランド：トラッシュの＜ブルアカ＞3枚まで手札', `T.base(); var t=[0,1,2].map(()=>T.put(0,"${C1(86)}","trash")); var u=T.put(0,"${C1(7)}","hand"); T.q=[(p,sp)=>sp.k==="yn"?false:window.__defAsk(p,sp), t]; await T.us(u); return t.filter(x=>T.zone(x)==="hand").length;`, r=>r===3);
T('025 夏空のウィッシュリスト：白の＜ブルアカ＞を加えたら10000以下を手札', `T.base(); S.P[0].deck.push(mk("${C1(50)}",0)); var o=T.put(1,T.V2,"signi",0); var u=T.put(0,"${C1(25)}","hand"); T.q=[]; await T.us(u); return T.zone(o);`, r=>r==="hand");
T('026 隠されし遺産を求めて①：「アタックできない」', `T.base(); var o=T.put(1,T.V2,"signi",0); var u=T.put(0,"${C1(26)}","hand"); T.q=[0,[o]]; await T.us(u); return cantAttack(o);`, r=>r===true);
T('027 ハッキング：青の＜ブルアカ＞を加えたら12000以下をバニッシュ', `T.base(); S.P[0].deck.push(mk("${C1(61)}",0)); var o=T.put(1,T.V2,"signi",0); var u=T.put(0,"${C1(27)}","hand"); T.q=[]; await T.us(u); return T.zone(o)!=="signi";`, r=>r===true);
T('028 作戦準備①：ルリグかシグニをダウン', `T.base(); var o=T.put(1,T.V2,"signi",0); var u=T.put(0,"${C1(28)}","hand"); T.q=[0,[o]]; await T.us(u); return C(o).down;`, r=>r===true);
T('030 出張!百夜堂①：次のアタックを無効', `T.base(); var o=T.put(1,T.V2,"signi",0); var u=T.put(0,"${C1(30)}","hand"); T.q=[0,[o]]; await T.us(u); return modsOf(o,"negAtk").length;`, r=>r===1);
T('032 虎丸①：アタック時－20000の能力', `T.base(); var o=T.put(1,T.V2,"signi",0); var u=T.put(0,"${C1(32)}","hand"); T.q=[0,[o]]; await T.us(u); S.tp=1; await T.run(1, async()=>{ fire("attack",{u:o,p:1}); }); return T.zone(o);`, r=>r!=="signi");
T('033 いつか至る果てへ：4枚から2枚＋リミットアッパー', `T.base(); S.P[0].deck.push(mk("${C1(50)}",0)); S.P[0].deck.push(mk("${C1(51)}",0)); var u=T.put(0,"${C1(33)}","hand"); var h=S.P[0].hand.length; T.q=[]; await T.us(u); return [S.P[0].hand.length-h, !!S.P[0].limitUpper];`, r=>r[0]===2&&r[1]===true);
T('034 ふたりの還る場所：絆を獲得＋リミットアッパー', `T.base(); T.hand(0,"${C1(53)}",1); var u=T.put(0,"${C1(34)}","hand"); T.q=[]; await T.us(u); return [(S.P[0].bonds||[]).length, !!S.P[0].limitUpper];`, r=>r[0]===1&&r[1]===true);
T('036 サンクトゥムタワー崩壊LC：＜ブルアカ＞がいれば「アタックできない」', `T.base(); ${BA(50,0)}; var o=T.put(1,T.V2,"signi",0); var u=T.put(0,"${C1(36)}","hand"); T.q=[[o]]; await T.us(u); return cantAttack(o);`, r=>r===true);
T('036 サンクトゥムタワー崩壊LC：＜ブルアカ＞がいなければ何もしない', `T.base(); var o=T.put(1,T.V2,"signi",0); var u=T.put(0,"${C1(36)}","hand"); T.q=[[o]]; await T.us(u); return cantAttack(o);`, r=>r===false);
T('037 虚妄のサンクトゥム攻略会議：＜ブルアカ＞を場に（【出】なし）', `T.base(); S.P[0].deck.push(mk("${C1(53)}",0)); var o=T.put(1,T.V2,"signi",0); var u=T.put(0,"${C1(37)}","hand"); T.q=[]; await T.us(u); return [signiOf(0).length, fxLost(o)];`, r=>r[0]===1&&r[1]===false);
// ルリグ
T('012 錠前サオリ：アタックでクラッシュ後、《無》を払えなければダメージ（ライフ1枚クラッシュ）', `T.base("WHITE ALT HOPE","BLACK ALT DESIRE","${C1(12)}"); S.P[1].ener.length=0; tf(0).saoriPend=true; var l=S.P[1].life.length; var ok=await T.auc(center(0),1,{p:0}); return [ok, l-S.P[1].life.length, !!tf(0).saoriPend];`, r=>r[0]===true&&r[1]===1&&r[2]===false);
T('012 錠前サオリ：クラッシュしていないアタックでは発動しない', `T.base("WHITE ALT HOPE","BLACK ALT DESIRE","${C1(12)}"); return await T.auc(center(0),1,{p:0});`, r=>r===false);
T('016 月雪ミヤコ：効果で手札を捨てたとき1枚引く', `T.base("BLUE ALT APPLI","WHITE ALT HOPE","${C1(16)}"); var s=${BA(63,0)}; var h=S.P[0].hand.length; var ok=await T.auc(center(0),0,{p:0,by:0,u:T.put(0,T.V1,"trash")}); return [ok, S.P[0].hand.length-h];`, r=>r[0]===true&&r[1]===1);
T('016 月雪ミヤコ ゲーム1回：対戦相手のルリグを凍結', `T.base("BLUE ALT APPLI","WHITE ALT HOPE","${C1(16)}"); T.q=[]; await T.ac(center(0),0); return !!C(center(1)).frozen;`, r=>r===true);
T('020 ユカリ：エナ0なら【エナチャージ2】', `T.base("GREEN ALT WANNA","WHITE ALT HOPE","${C1(20)}"); S.P[0].ener.length=0; await T.au(center(0),0,{p:0}); return S.P[0].ener.length;`, r=>r===2);
T('020 ユカリ：エナありなら【エナチャージ1】', `T.base("GREEN ALT WANNA","WHITE ALT HOPE","${C1(20)}"); T.ener(0,T.V1,1); var e=S.P[0].ener.length; await T.au(center(0),0,{p:0}); return S.P[0].ener.length-e;`, r=>r===1);
T('024 春原シュン：7枚トラッシュしないとガードできない', `T.base("BLACK ALT DESIRE","WHITE ALT HOPE","${C1(24)}"); var t=S.P[1].trash.length; T.q=[(p,sp)=>sp.k==="yn"?false:window.__defAsk(p,sp)]; await T.au(center(0),0,{u:center(0),p:0}); return [S.P[1].trash.length-t, modsOf(center(0),"noGuard").length];`, r=>r[0]===0&&r[1]===1);
T('024 春原シュン：7枚トラッシュすればガードできる', `T.base("BLACK ALT DESIRE","WHITE ALT HOPE","${C1(24)}"); var t=S.P[1].trash.length; T.q=[(p,sp)=>sp.k==="yn"?true:window.__defAsk(p,sp)]; await T.au(center(0),0,{u:center(0),p:0}); return [S.P[1].trash.length-t, modsOf(center(0),"noGuard").length];`, r=>r[0]===7&&r[1]===0);
// シグニ
T('038 白洲アズサ(水着)：全部＜ブルアカ＞なら5000以下を手札に', `T.base(); var u=${BA(38,0)}; var o=T.put(1,T.V1,"signi",0); T.q=[]; await T.au(u,0,{p:0}); return T.zone(o);`, r=>r==="hand");
T('038 白洲アズサ(水着)：＜ブルアカ＞以外がいれば何もしない', `T.base(); var u=${BA(38,0)}; T.put(0,T.V1,"signi",1); var o=T.put(1,T.V1,"signi",0); T.q=[]; var ok=await T.auc(u,0,{p:0}); return [ok, T.zone(o)];`, r=>r[0]===false&&r[1]==="signi");
T('039 秤アツコ：ターン終了時＜ブルアカ＞をアップ', `T.base(); var u=${BA(39,0)}; var v=${BA(50,1)}; C(v).down=true; await T.au(u,0,{p:0}); return C(v).down;`, r=>r===false);
T('040 羽川ハスミ(体操服)：【シュート】、エナ3枚でレベル3を手札に', `T.base(); var u=${BA(40,0)}; for (var i=0;i<3;i++) T.put(0,"${C1(50)}","ener"); var o=T.put(1,"WX24-D1-19","signi",0); T.q=[]; await T.ac(u,0); return [kwsOf(u).some(k=>k.kw==="シュート"), T.zone(o)];`, r=>r[0]===true&&r[1]==="hand");
T('042 尾刃カンナ：全部＜ブルアカ＞なら対戦相手1枚捨てる', `T.base(); var u=${BA(42,0)}; T.hand(1,T.V2,2); await T.au(u,0,{p:0}); return S.P[1].hand.length;`, r=>r===1);
T('043 早瀬ユウカ(体操服)：手札1枚につき+1000', `T.base(); var u=${BA(43,0)}; T.hand(0,T.V1,3); var p0=power(u); await T.au(u,0,{p:0}); return power(u)-p0;`, r=>r===3000);
T('044 桐生キキョウ：全部＜ブルアカ＞なら【エナチャージ1】', `T.base(); var u=${BA(44,0)}; var e=S.P[0].ener.length; await T.au(u,0,{p:0}); return S.P[0].ener.length-e;`, r=>r===1);
T('045 連河チェリノ：レベル分エナトラッシュでバニッシュ', `T.base(); var u=${BA(45,0)}; for (var i=0;i<3;i++) T.put(0,"${C1(50)}","ener"); var o=T.put(1,"WX24-D1-19","signi",0); T.q=[]; await T.au(u,0,{p:0}); return T.zone(o);`, r=>r==="ener");
T('045 連河チェリノ：ターン終了時【エナチャージ1】', `T.base(); var u=${BA(45,0)}; var e=S.P[0].ener.length; await T.au(u,1,{p:0}); return S.P[0].ener.length-e;`, r=>r===1);
T('046 不破レンゲ：エナにカードが置かれたら+5000', `T.base(); var u=${BA(46,0)}; var p0=power(u); await T.au(u,0,{p:0}); return power(u)-p0;`, r=>r===5000);
T('049 羽沼マコト：エナ2枚で場のシグニ1体につき－1000', `T.base(); var u=${BA(49,0)}; for (var i=0;i<2;i++) T.put(0,"${C1(50)}","ener"); var o=T.put(1,T.V2,"signi",0); T.q=[]; await T.au(u,0,{p:0}); return 10000-power(o);`, r=>r===2000);
T('050 栗村アイリ：【絆常】相手ターン【シャドウ】', `T.base(); var u=${BA(50,0)}; ${BD(50)} S.tp=1; var o=T.put(1,T.V2,"signi",0); return canTarget(o,u);`, r=>r===false);
T('051 円堂シミコ：最もパワーの低い他の＜ブルアカ＞に【シャドウ】', `T.base(); var u=${BA(51,0)}; var a=${BA(50,1)}; var b=${BA(39,2)}; T.q=[]; await T.au(u,0,{p:0}); return [kwsOf(a).some(k=>k.kw==="シャドウ"), kwsOf(b).some(k=>k.kw==="シャドウ")];`, r=>r[0]===true&&r[1]===false);
T('052 若葉ヒナタ：＜ブルアカ＞を捨てて3000以下を手札に', `T.base(); var u=${BA(52,0)}; T.hand(0,"${C1(61)}",1); var o=T.put(1,T.V1,"signi",0); T.setPow(o,3000); T.q=[]; await T.au(u,0,{p:0}); return T.zone(o);`, r=>r==="hand");
T('053 槌永ヒヨリ：【出】他の＜ブルアカ＞がいれば能力を失う、【絆常】+4000', `T.base(); ${BA(50,1)}; var o=T.put(1,T.V2,"signi",0); var u=${BA(53,0)}; T.q=[]; await T.en(u); var p0=power(u); ${BD(53)} return [fxLost(o), power(u)-p0];`, r=>r[0]===true&&r[1]===4000);
T('054 伊原木ヨシミ：一番上が＜ブルアカ＞ならトラッシュに置く', `T.base(); var u=${BA(54,0)}; S.P[0].deck.push(mk("${C1(50)}",0)); var o=T.put(1,T.V2,"signi",0); T.q=[]; await T.au(u,0,{p:0}); return T.zone(o);`, r=>r==="trash");
T('055 仲正イチカ：《白》でレベル1を手札に', `T.base(); var u=${BA(55,0)}; ${BA(50,1)}; T.ener(0,"WX24-D1-11",1); var o=T.put(1,T.V1,"signi",0); T.q=[]; await T.au(u,0,{p:0}); return T.zone(o);`, r=>r==="hand");
T('056 下江コハル(水着)：レベル3か白をトラッシュ', `T.base(); var u=${BA(56,0)}; ${BA(50,1)}; var o=T.put(1,"WX24-D1-11","signi",0); T.q=[]; await T.au(u,0,{p:0}); return T.zone(o);`, r=>r==="trash");
T('057 柚鳥ナツ：他の＜ブルアカ＞に【シュート】', `T.base(); var u=${BA(57,0)}; var v=${BA(50,1)}; T.q=[]; await T.au(u,0,{p:0}); return kwsOf(v).some(k=>k.kw==="シュート");`, r=>r===true);
T('059 戒野ミサキ：《白》ダウン＋捨てて10000以下を手札', `T.base(); var u=${BA(59,0)}; T.ener(0,"WX24-D1-11",1); T.hand(0,"${C1(61)}",1); var o=T.put(1,T.V2,"signi",0); T.q=[]; await T.ac(u,0); return T.zone(o);`, r=>r==="hand");
T('060 宇沢レイサ：相手ターン可能ならこのシグニを対象', `T.base(); var u=${BA(60,0)}; var v=${BA(50,1)}; S.tp=1; var o=T.put(1,T.V2,"signi",0); var got=[]; T.q=[(p,sp)=>{ got=(sp.uids||[]).slice(); return window.__defAsk(p,sp); }]; var r=null; await T.run(1, async()=>{ r=await fxTarget(o,1,[u,v],{title:"t"}); }); return [r===u || (Array.isArray(r)&&r[0]===u), got.indexOf(v)<0];`, r=>r[0]===true&&r[1]===true);
T('061 和泉元エイミ：公開枚数×+2000', `T.base(); var u=${BA(61,0)}; T.hand(0,"${C1(62)}",3); var p0=power(u); T.q=[(p,sp)=>sp.k==="yn"?true:window.__defAsk(p,sp)]; await T.au(u,0,{p:0}); return power(u)-p0;`, r=>r===6000);
T('062 豊見コトリ：手札1枚捨ててすべての＜ブルアカ＞+4000', `T.base(); var u=${BA(62,0)}; var v=${BA(50,1)}; T.hand(0,T.V1,1); var p0=power(v); T.q=[]; await T.au(u,0,{p:0}); return power(v)-p0;`, r=>r===4000);
T('063 小鈎ハレ：他の＜ブルアカ＞がいればアタック時1枚捨てさせる', `T.base(); var u=${BA(63,0)}; ${BA(50,1)}; T.hand(1,T.V2,2); await T.au(u,0,{u:u,p:0}); return S.P[1].hand.length;`, r=>r===1);
T('064 合歓垣フブキ：《ダウン》で+4000', `T.base(); var u=${BA(64,0)}; var p0=power(u); T.q=[]; await T.ac(u,0); return [power(u)-p0, C(u).down];`, r=>r[0]===4000&&r[1]===true);
T('066 白石ウタハ：＜ブルアカ＞を捨てて雷ちゃんを場に', `T.base(); var u=${BA(66,0)}; T.hand(0,"${C1(61)}",1); T.q=[]; await T.ac(u,0); return signiOf(0).some(x=>C(x).id==="${TKA(1)}");`, r=>r===true);
T('068 空井サキ：【出】《青》捨てて－8000', `T.base(); T.ener(0,"WX24-D3-11",1); T.hand(0,"${C1(61)}",1); var o=T.put(1,T.V2,"signi",0); T.setPow(o,20000); var u=${BA(68,0)}; T.q=[]; await T.en(u); return power(o);`, r=>r===12000);
T('071 乙花スミレ：全部＜ブルアカ＞ならアタック時ランダム1枚捨てさせる', `T.base(); var u=${BA(71,0)}; T.hand(1,T.V2,2); await T.au(u,0,{u:u,p:0}); return S.P[1].hand.length;`, r=>r===1);
T('072 河和シズコ(水着)：すべての＜ブルアカ＞+2000', `T.base(); var u=${BA(72,0)}; var p0=power(u); await T.au(u,0,{p:0}); return power(u)-p0;`, r=>r===2000);
T('073 春日ツバキ(ガイド)：【出】他の＜ブルアカ＞+3000', `T.base(); var v=${BA(50,1)}; var u=${BA(73,0)}; var p0=power(v); T.q=[]; await T.en(u); return power(v)-p0;`, r=>r===3000);
T('075 姫木メル：対戦相手のシグニにバトル時・クラッシュ時の2能力を付与', `T.base(); var u=${BA(75,0)}; ${BA(50,1)}; var o=T.put(1,T.V2,"signi",0); T.q=[]; await T.au(u,0,{p:0}); return modsOf(o,"gain").length;`, r=>r===2);
T('076 秋泉モミジ：エナ1枚で【ランサー】', `T.base(); T.put(0,"${C1(50)}","ener"); var u=${BA(76,0)}; T.q=[]; await T.en(u); return kwsOf(u).some(k=>k.kw==="ランサー");`, r=>r===true);
T('078 天見ノドカ：他の緑の＜ブルアカ＞+3000と【シャドウ】', `T.base(); var u=${BA(78,0)}; var v=${BA(72,1)}; var p0=power(v); T.q=[]; await T.au(u,0,{p:0}); return [power(v)-p0, kwsOf(v).some(k=>k.kw==="シャドウ")];`, r=>r[0]===3000&&r[1]===true);
T('080 安守ミノリ：エナ枚数×4000以下をバニッシュ', `T.base(); var u=${BA(80,0)}; for (var i=0;i<3;i++) T.put(0,"${C1(50)}","ener"); var o=T.put(1,T.V2,"signi",0); T.q=[(p,sp)=>sp.k==="cards"||sp.k==="pick"?sp.uids.slice(0,3):window.__defAsk(p,sp)]; await T.au(u,0,{p:0}); return T.zone(o);`, r=>r==="ener");
T('082 里浜ウミカ：他の＜ブルアカ＞をダウンして半分以下をバニッシュ', `T.base(); var u=${BA(82,0)}; var v=${BA(50,1)}; var o=T.put(1,T.V1,"signi",0); T.q=[]; await T.au(u,0,{p:0}); return [T.zone(o), C(v).down];`, r=>r[0]==="ener"&&r[1]===true);
T('083 鰐渕アカリ(正月)：給食推進車両を下に置きレベル+1・+10000', `T.base(); var u=${BA(83,0)}; T.hand(0,"${C1(61)}",1); T.q=[]; await T.ac(u,0); return [underCards(u).length, curLv(u), power(u)];`, r=>r[0]===1&&r[1]===2&&r[2]===12000);
T('084 鬼怒川カスミ：【出】レベル2以下は能力を失い－3000', `T.base(); T.hand(0,"${C1(61)}",1); var o=T.put(1,T.V1,"signi",0); T.setPow(o,10000); var u=${BA(84,0)}; T.q=[]; await T.en(u); return [fxLost(o), power(o)];`, r=>r[0]===true&&r[1]===7000);
T('086 下倉メグ：他の＜ブルアカ＞がいれば対戦相手のデッキ2枚', `T.base(); var u=${BA(86,0)}; ${BA(50,1)}; var t=S.P[1].trash.length; await T.au(u,0,{p:0}); return S.P[1].trash.length-t;`, r=>r===2);
T('090 鬼方カヨコ(ドレス)：【出】《黒》で【アサシン】', `T.base(); ${BA(50,1)}; T.ener(0,"WX24-D5-11",1); var u=${BA(90,0)}; T.q=[]; await T.en(u); return kwsOf(u).some(k=>k.kw==="アサシン");`, r=>r===true);
T('092 黒舘ハルナ(正月)：エナ1枚につき1体－3000', `T.base(); var u=${BA(92,0)}; for (var i=0;i<2;i++) T.put(0,"${C1(50)}","ener"); var a=T.put(1,T.V2,"signi",0), b=T.put(1,T.V2,"signi",1); T.q=[[a,b]]; await T.au(u,0,{p:0}); return [power(a), power(b)];`, r=>r[0]===7000&&r[1]===7000);
T('093 近衛ミナ：【出】エナ1枚で能力を失い－5000', `T.base(); T.put(0,"${C1(50)}","ener"); var o=T.put(1,T.V2,"signi",0); var u=${BA(93,0)}; T.q=[]; await T.en(u); return [fxLost(o), power(o)];`, r=>r[0]===true&&r[1]===5000);
T('094 物語の起動②：5枚から＜ブルアカ＞を手札', `T.base(); S.P[0].deck.push(mk("${C1(50)}",0)); var u=T.put(0,"${C1(94)}","hand"); var h=S.P[0].hand.length; T.q=[1]; await T.us(u); return S.P[0].hand.length-h;`, r=>r===1);
T('TK1A 雷ちゃん：アタック時－3000（12000以上なら－5000）', `T.base(); var u=T.put(0,"${TKA(1)}","signi",0); var o=T.put(1,T.V2,"signi",0); T.q=[]; await T.au(u,0,{u:u,p:0}); return 10000-power(o);`, r=>r===3000);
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
