const { chromium } = require('playwright');
const fs = require('fs');
const HARN = fs.readFileSync(__dirname + '/harness.js', 'utf8') + '\n' + fs.readFileSync(__dirname + '/verify/hx.js', 'utf8');
const tests = [];
const T = (name, fn, chk) => tests.push({ name, fn, chk });
const B = 'BLUE ALT APPLI', G = 'GREEN ALT WANNA', K = 'BLACK ALT DESIRE', W = 'WHITE ALT HOPE', R = 'RED ALT AMBITION';
const D3 = n => 'WX24-D3-' + String(n).padStart(2, '0'), D4 = n => 'WX24-D4-' + String(n).padStart(2, '0'), D5 = n => 'WX24-D5-' + String(n).padStart(2, '0');







const P2=n=>'WX26-P2-'+String(n).padStart(3,'0');
const RC=`for (var i=0;i<4;i++) T.put(0,"WX24-D1-05","ltrash"); var ix=(u,s)=>actsOf(u).findIndex(a=>a.label.indexOf(s)>=0);`;
const UND=n=>`for (var i=0;i<${n};i++) T.under(center(0),"WX24-D1-02");`;
// リコレクトアーツ 5種：センタールリグが【起】3つを得て使える
T('001 ブレード・ワールド：エクシード1で2枚引き、対戦相手の【ガード】に《無》', `T.base(); ${RC} ${UND(1)} var u=T.put(0,"${P2(1)}","hand"); T.q=[]; await T.us(u); var ce=center(0); var n=modsOf(ce,"gainAct").length; var h=S.P[0].hand.length; await T.ac(ce, ix(ce,"2枚引く")); return [n, S.P[0].hand.length-h, tf(1).guardTax];`, r=>r[0]===3&&r[1]===2&&r[2]===1);
T('003 極炎地獄：エクシード2で5枚引き捨てた枚数だけ対戦相手のエナをトラッシュ', `T.base("RED ALT AMBITION","WHITE ALT HOPE","WX24-D2-04","WX24-D1-04"); ${RC} ${UND(2)} var u=T.put(0,"${P2(3)}","hand"); T.q=[]; await T.us(u); var ce=center(0); T.ener(1,"WX24-D1-11",5); T.q=[(p,sp)=>sp.uids.slice(0,sp.min), (p,sp)=>sp.uids.slice(0,2)]; await T.ac(ce, ix(ce,"5枚引き")); return S.P[1].ener.length;`, r=>r===3);
T('005 ノックアウト・スマッシュ：エクシード1でシグニをデッキの一番下、対戦相手1枚引く', `T.base("BLUE ALT APPLI","WHITE ALT HOPE","WX24-D3-04","WX24-D1-04"); ${RC} ${UND(1)} var u=T.put(0,"${P2(5)}","hand"); T.q=[]; await T.us(u); var ce=center(0); var o=T.put(1,T.V2,"signi",0); var h=S.P[1].hand.length; await T.ac(ce, ix(ce,"デッキの一番下")); return [T.zone(o), S.P[1].hand.length-h];`, r=>r[0]==="deck"&&r[1]===1);
T('007 巨砲連撃：エクシード2で5枚見て手札、残りエナ', `T.base("GREEN ALT WANNA","WHITE ALT HOPE","WX24-D4-04","WX24-D1-04"); ${RC} ${UND(2)} var u=T.put(0,"${P2(7)}","hand"); T.q=[]; await T.us(u); var ce=center(0); var h=S.P[0].hand.length, e=S.P[0].ener.length; T.q=[(p,sp)=>sp.uids.slice(0,sp.min), (p,sp)=>sp.uids.slice(0,2)]; await T.ac(ce, ix(ce,"好きな枚数手札")); return [S.P[0].hand.length-h, S.P[0].ener.length-e];`, r=>r[0]===2&&r[1]===3);
T('009 デスメタル・デュエット：エクシード1で能力を失い－15000', `T.base("BLACK ALT DESIRE","WHITE ALT HOPE","WX24-D5-04","WX24-D1-04"); ${RC} ${UND(1)} var u=T.put(0,"${P2(9)}","hand"); T.q=[]; await T.us(u); var ce=center(0); var o=T.put(1,T.V2,"signi",0); T.setPow(o,20000); await T.ac(ce, ix(ce,"－15000")); return [fxLost(o), power(o)];`, r=>r[0]===true&&r[1]===5000);
T('009 デスメタル・デュエット：エクシード2、対戦相手はライフかルリグデッキを選ぶ', `T.base("BLACK ALT DESIRE","WHITE ALT HOPE","WX24-D5-04","WX24-D1-04"); ${RC} ${UND(2)} var u=T.put(0,"${P2(9)}","hand"); T.q=[]; await T.us(u); var ce=center(0); var l=S.P[1].life.length; T.q=[(p,sp)=>sp.uids.slice(0,sp.min), true]; await T.ac(ce, ix(ce,"ライフクロス1枚")); return l-S.P[1].life.length;`, r=>r===1);
// 2択アーツ
T('002 セイント・ヴェール①：5枚見て2枚＋白1枚までエナ', `T.base(); var u=T.put(0,"${P2(2)}","hand"); var e=S.P[0].ener.length; T.q=[0]; await T.us(u); return S.P[0].ener.length-e;`, r=>r>=2&&r<=3);
T('002 セイント・ヴェール②：相手ターン、宣言レベルのシグニとルリグは能力を失う', `T.base(); var u=T.put(0,"${P2(2)}","hand"); T.ener(0,"WX24-D1-11",2); var o=T.put(1,T.V2,"signi",0), o1=T.put(1,T.V1,"signi",1); S.tp=1; T.q=[1,undefined,2]; await T.us(u); return [fxLost(o), fxLost(o1)];`, r=>r[0]===true&&r[1]===false);
T('004 闇夜宴灯②：《赤》《無》でクラッシュ上限2', `T.base("RED ALT AMBITION","WHITE ALT HOPE"); var u=T.put(0,"${P2(4)}","hand"); T.ener(0,"WX24-D2-11",2); T.q=[1]; await T.us(u); return S.P[0].crashCap && S.P[0].crashCap.n;`, r=>r===2);
T('006 フロスト・アクセル②：センタールリグと同じレベルのシグニをすべてダウン', `T.base("BLUE ALT APPLI","WHITE ALT HOPE"); var u=T.put(0,"${P2(6)}","hand"); T.ener(0,"WX24-D3-11",3); var a=T.put(1,"WX24-D1-19","signi",0), b=T.put(1,T.V2,"signi",1); T.q=[1]; await T.us(u); return [C(a).down, C(b).down];`, r=>r[0]===true&&r[1]===false);
T('008 花丸満点②：次とその次のアタック無効', `T.base("GREEN ALT WANNA","WHITE ALT HOPE"); var u=T.put(0,"${P2(8)}","hand"); T.ener(0,"WX24-D4-11",3); T.q=[1]; await T.us(u); return S.P[0].hanamaru && S.P[0].hanamaru.n;`, r=>r===2);
T('010 ハートラブ・ステージ②：対戦相手はシグニで一度しかアタックできない', `T.base("BLACK ALT DESIRE","WHITE ALT HOPE"); var u=T.put(0,"${P2(10)}","hand"); T.ener(0,"WX24-D5-11",3); T.q=[1]; await T.us(u); return S.P[1].oneAtkTurn===S.turn;`, r=>r===true);
T('011 ファイブ・グラン・クロス：③《青》3枚引く＋④《緑》【エナチャージ3】', `T.base(); var u=T.put(0,"${P2(11)}","hand"); T.ener(0,"WX24-D3-11",1); T.ener(0,"WX24-D4-11",1); var h=S.P[0].hand.length, e=S.P[0].ener.length; T.q=[2,2]; await T.us(u); return [S.P[0].hand.length-h, S.P[0].ener.length-e];`, r=>r[0]===3&&r[1]===1);
T('011 ファイブ・グラン・クロス⑤《黒》：トラッシュからレベルの異なるシグニ2体を場に出す', `T.base(); var u=T.put(0,"${P2(11)}","hand"); T.ener(0,"WX24-D5-11",1); var a=T.put(0,T.V1,"trash"), b=T.put(0,T.V2,"trash"); T.q=[4,1]; await T.us(u); return [T.zone(a),T.zone(b)];`, r=>r[0]==="signi"&&r[1]==="signi");
// ルリグ
T('015 陽炎の調 ゆきめ：《白》で＜武勇＞に「バトルでバニッシュしたとき手札に戻す」', `T.base("WHITE ALT HOPE","BLACK ALT DESIRE","${P2(15)}"); var b=T.put(0,"${P2(67)}","signi",0); T.ener(0,"WX24-D1-11",1); T.q=[]; await T.au(center(0),0,{p:0}); var o=T.put(1,"WX24-D1-19","signi",0); await T.run(0, async()=>{ fire("battleBanish",{u:b,p:0}); }); return [modsOf(b,"gain").length, T.zone(o)];`, r=>r[0]===1&&r[1]==="hand");
T('019 カーニバル ―ＴＦ― ジョーカー：場のシグニとトラッシュのシグニを入れ替え', `T.base("RED ALT AMBITION","WHITE ALT HOPE","${P2(19)}"); var s=T.put(0,T.V2,"signi",0); var t=T.put(0,T.V1,"trash"); T.q=[[s],[t]]; await T.ac(center(0),0); return [T.zone(s), T.zone(t)];`, r=>r[0]==="trash"&&r[1]==="signi");
T('023 アロス・ピルルク Ｎ2：＜凶蟲＞を捨ててシグニ1体－10000', `T.base("BLUE ALT APPLI","WHITE ALT HOPE","${P2(23)}"); T.hand(0,"${P2(85)}",1); var o=T.put(1,T.V2,"signi",0); T.setPow(o,15000); T.q=[]; await T.ac(center(0),0); return power(o);`, r=>r===5000);
T('023 アロス・ピルルク Ｎ2 ピーピング：各色1枚まで捨てさせる', `T.base("BLUE ALT APPLI","WHITE ALT HOPE","${P2(23)}"); T.hand(1,"WX24-D1-11",2); T.hand(1,"WX24-D2-11",1); T.q=[]; await T.ac(center(0),1); return S.P[1].hand.length;`, r=>r===1);
T('027 ママ❤︎３：＜英知＞がいればシグニ1体+宣言×1000', `T.base("GREEN ALT WANNA","WHITE ALT HOPE","${P2(27)}"); var e=T.put(0,"${P2(95)}","signi",0); var p0=power(e); T.q=[[e],(p,sp)=>5]; await T.au(center(0),0,{p:0}); return power(e)-p0;`, r=>r===5000);
T('027 ママ❤︎３ カンニング：次の対戦相手のターン、アタックしたシグニと同じレベルなら上をトラッシュしバニッシュ', `T.base("GREEN ALT WANNA","WHITE ALT HOPE","${P2(27)}"); T.q=[]; await T.ac(center(0),0); var a=T.put(1,T.V2,"signi",0); S.P[0].deck.push(mk(T.V2,0)); S.turn++; S.tp=1; await T.run(1, async()=>{ fire("attack",{u:a,p:1}); }); return T.zone(a);`, r=>r==="ener");
T('031 悲痛の駄姫 グズ子：《無》でトラッシュの＜遊具＞を手札に', `T.base("BLACK ALT DESIRE","WHITE ALT HOPE","${P2(31)}"); T.ener(0,"WX24-D5-11",1); var y=T.put(0,"${P2(105)}","trash"); T.q=[]; await T.ac(center(0),0); return T.zone(y);`, r=>r==="hand"||r==="signi");
T('031 グズ子 ダイレクト：次にダメージを与えたとき②追加ダメージ', `T.base("BLACK ALT DESIRE","WHITE ALT HOPE","${P2(31)}"); T.q=[]; await T.ac(center(0),1); var s=T.put(0,T.V2,"signi",0); var l=S.P[1].life.length; var f=(p,sp)=>sp.k==="opt"?1:sp.k==="yn"?false:window.__defAsk(p,sp); T.q=[f,f,f,f]; await T.run(0, async()=>{ await damageA(1,1,s); }); return l-S.P[1].life.length;`, r=>r===2);
T('035 リワト＝トレ：赤・青・緑の＜天使＞で①バニッシュ＋②1枚引く', `T.base("WHITE ALT HOPE","BLACK ALT DESIRE","${P2(35)}"); T.put(0,"${P2(77)}","signi",0); T.put(0,"${P2(87)}","signi",1); var o=T.put(1,T.V1,"signi",0); var h=S.P[0].hand.length; T.q=[0,0]; await T.au(center(0),0,{p:0}); return [T.zone(o), S.P[0].hand.length-h];`, r=>r[0]==="ener"&&r[1]===1);
T('035 リワト＝トレ アーティファクト：5枚見てシグニを2枚まで場に出す', `T.base("WHITE ALT HOPE","BLACK ALT DESIRE","${P2(35)}"); S.P[0].deck.push(mk(T.V1,0)); S.P[0].deck.push(mk(T.V2,0)); T.q=[]; await T.ac(center(0),0); return signiOf(0).length;`, r=>r===2);
// アーツ 036-048
T('036 セレスティアル・コード：5枚から＜武勇＞を場に出し能力を得る', `T.base(); S.P[0].deck.push(mk("${P2(67)}",0)); S.P[0].deck.push(mk("${P2(68)}",0)); var u=T.put(0,"${P2(36)}","hand"); T.q=[]; await T.us(u); return signiOf(0).filter(x=>modsOf(x,"gain").length).length;`, r=>r===1);
T('037 エクソシズム・リチュアル：ベットなし5000以下、ベットで10000以下をトラッシュ', `T.base(); var u=T.put(0,"${P2(37)}","hand"); var o=T.put(1,T.V2,"signi",0); var c=ctxFor(u); T.q=[]; await T.run(0, async()=>{ await FX["エクソシズム・リチュアル"].use(c); }); var z1=T.zone(o); c.extra=true; T.q=[]; await T.run(0, async()=>{ await FX["エクソシズム・リチュアル"].use(c); }); return [z1, T.zone(o)];`, r=>r[0]==="signi"&&r[1]==="trash");
T('038 悪面千里：8000以下バニッシュ＋＜宇宙＞2枚手札', `T.base(); var u=T.put(0,"${P2(38)}","hand"); var o=T.put(1,T.V1,"signi",0); S.P[0].deck.push(mk("${P2(75)}",0)); var h=S.P[0].hand.length; T.q=[]; await T.us(u); return [T.zone(o), S.P[0].hand.length-h>=1];`, r=>r[0]==="ener"&&r[1]===true);
T('039 月夜札抜：ベットで12000以下をバニッシュ', `T.base(); var u=T.put(0,"${P2(39)}","hand"); var o=T.put(1,T.V2,"signi",0); T.setPow(o,12000); var c=ctxFor(u); c.extra=true; T.q=[]; await T.run(0, async()=>{ await FX["月夜札抜"].use(c); }); return T.zone(o);`, r=>r==="ener");
T('040 アバランチ・インセクト：捨てない対戦相手のシグニ－12000', `T.base(); var u=T.put(0,"${P2(40)}","hand"); var o=T.put(1,T.V2,"signi",0); T.setPow(o,20000); T.q=[]; await T.us(u); return power(o);`, r=>r===8000);
T('041 スノー・マーチ：ベットで10000以下をデッキの一番下', `T.base(); var u=T.put(0,"${P2(41)}","hand"); var o=T.put(1,T.V2,"signi",0); var c=ctxFor(u); c.extra=true; T.q=[]; await T.run(0, async()=>{ await FX["スノー・マーチ"].use(c); }); return T.zone(o);`, r=>r==="deck");
T('042 算盤車両：8000以下をエナゾーンに', `T.base(); var u=T.put(0,"${P2(42)}","hand"); var o=T.put(1,T.V1,"signi",0); T.q=[]; await T.us(u); return T.zone(o);`, r=>r==="ener");
T('043 針小棒大：ベットで12000以下をエナゾーンに', `T.base(); var u=T.put(0,"${P2(43)}","hand"); var o=T.put(1,T.V2,"signi",0); T.setPow(o,12000); var c=ctxFor(u); c.extra=true; T.q=[]; await T.run(0, async()=>{ await FX["針小棒大"].use(c); }); return T.zone(o);`, r=>r==="ener");
T('044 ステージ・コスチューム：－8000', `T.base(); var u=T.put(0,"${P2(44)}","hand"); var o=T.put(1,T.V2,"signi",0); T.setPow(o,20000); T.q=[]; await T.us(u); return power(o);`, r=>r===12000);
T('045 バッド・ノーツ：ベットで－12000', `T.base(); var u=T.put(0,"${P2(45)}","hand"); var o=T.put(1,T.V2,"signi",0); T.setPow(o,20000); var c=ctxFor(u); c.extra=true; T.q=[]; await T.run(0, async()=>{ await FX["バッド・ノーツ"].use(c); }); return power(o);`, r=>r===8000);
T('046 エンジェル・ストライカー：色の違う＜天使＞2枚でバニッシュ', `T.base(); var u=T.put(0,"${P2(46)}","hand"); S.P[0].deck.push(mk("${P2(77)}",0)); S.P[0].deck.push(mk("${P2(87)}",0)); var o=T.put(1,T.V2,"signi",0); T.q=[]; await T.us(u); return T.zone(o);`, r=>r==="ener");
T('048 Ａ・Ｗロボ：ベットなしはレベル2以下のみ', `T.base(); var u=T.put(0,"${P2(48)}","hand"); var a=T.put(1,"WX24-D1-19","signi",0), b=T.put(1,T.V2,"signi",1); var seen; T.q=[(p,sp)=>{ seen=sp.uids.slice(); return [b]; }]; await T.us(u); return [seen.indexOf(a), cantAttack(b)];`, r=>r[0]===-1&&r[1]===true);
T('049 アシスト・ストリーム：3色のドリームチームで使用、【起】でトラッシュのシグニを場に', `T.base(); T.put(0,"WXDi-D01-006","lrig",0); T.put(0,"WXDi-D01-009","lrig",2); var u=T.put(0,"${P2(49)}","hand"); var ok=FX["アシスト・ストリーム"].useCond(ctxFor(u)); T.q=[]; await T.us(u); var t=T.put(0,"WX24-D1-11","trash"); T.ener(0,"WX24-D1-11",1); var ce=center(0); await T.ac(ce, actsOf(ce).findIndex(a=>a.label.indexOf("アシスト・ストリーム")>=0)); return [ok, T.zone(t), !!S.P[0].assistStream];`, r=>r[0]===true&&r[1]==="signi"&&r[2]===true);
T('050 乱々！！ガブリエラ：12000以下に「アタックできない」', `T.base(); var o=T.put(1,T.V2,"signi",0); var u=T.put(0,"${P2(50)}","lrig",0); T.q=[]; await T.en(u); return cantAttack(o);`, r=>r===true);
T('051 アザエラ：アタック時《無》×3払わないとバニッシュ', `T.base(); var o=T.put(1,T.V2,"signi",0); var u=T.put(0,"${P2(51)}","lrig",0); T.q=[]; await T.en(u); S.tp=1; await T.run(1, async()=>{ fire("attack",{u:o,p:1}); }); return T.zone(o);`, r=>r==="ener");
T('052 輝・ミカエラ：シグニと同じレベルのルリグをダウン', `T.base(); var o=T.put(1,"WX24-D1-19","signi",0); var u=T.put(0,"${P2(52)}","lrig",0); T.q=[]; await T.en(u); return [C(o).down, C(center(1)).down];`, r=>r[0]===true&&r[1]===true);
// シグニ
T('053 セイメイ：他の＜武勇＞で+3000と【シュート】', `T.base(); var u=T.put(0,"${P2(53)}","signi",0); var p0=power(u); T.put(0,"${P2(67)}","signi",1); return [power(u)-p0, kwsOf(u).some(k=>k.kw==="シュート")];`, r=>r[0]===3000&&r[1]===true);
T('053 セイメイ：ゆきめでアタック時、支払わない対戦相手の宣言シグニは能力を失う', `T.base("WHITE ALT HOPE","BLACK ALT DESIRE","${P2(15)}"); var u=T.put(0,"${P2(53)}","signi",0); var o=T.put(1,T.V2,"signi",0); var nmx=fullName(CR(o)); T.q=[(p,sp)=>sp.k==="name"?nmx:window.__defAsk(p,sp)]; await T.au(u,0,{u:u,p:0}); return fxLost(o);`, r=>r===true);
T('054 キュウビ：シグニが「アタックしたとき①②」を得る（②白3枚で手札に戻す）', `T.base(); T.put(0,"${P2(54)}","signi",0); var s=T.put(0,T.V2,"signi",1); var o=T.put(1,T.V2,"signi",0); T.hand(0,"WX24-D1-12",3); T.q=[1,[o]]; await T.run(0, async()=>{ fire("attack",{u:s,p:0}); }); return T.zone(o);`, r=>r==="hand");
T('056 アポロシン：シグニ+2000、3色で手札1枚捨ててバニッシュ', `T.base(); var u=T.put(0,"${P2(56)}","signi",0); var v=T.put(0,"WX24-D1-11","signi",1); var p0=power(v); T.put(0,"WX24-D3-11","signi",2); var o=T.put(1,T.V2,"signi",0); T.hand(0,"WX24-D1-12",1); var d=power(v)-p0; T.q=[]; await T.au(u,0,{p:0}); return [T.zone(o), S.P[0].hand.length];`, r=>r[0]==="ener"&&r[1]===0);
T('058 ブルドーザー：アタック時センタールリグをダウンしてバニッシュ', `T.base(); var u=T.put(0,"${P2(58)}","signi",0); var o=T.put(1,"WX24-D1-19","signi",0); T.q=[]; await T.au(u,0,{u:u,p:0}); return [T.zone(o), C(center(0)).down];`, r=>r[0]==="ener"&&r[1]===true);
T('059 スノーインセクト：【出】エナの＜凶蟲＞で2枚引き1枚捨てる', `T.base(); var e=T.put(0,"${P2(85)}","ener"); var h=S.P[0].hand.length; var u=T.put(0,"${P2(59)}","signi",0); T.q=[]; await T.en(u); return [T.zone(e), S.P[0].hand.length-h];`, r=>r[0]==="trash"&&r[1]===1);
T('060 ポセイドナ：共通する色を持たない＜天使＞3枚を下に', `T.base(); var u=T.put(0,"${P2(60)}","signi",0); var t=["${P2(77)}","${P2(87)}","${P2(97)}"].map(id=>T.put(0,id,"trash")); T.q=[t]; await T.en(u); return underCards(u).length;`, r=>r===3);
T('061 ランサムウェア：手札2枚を裏向きで置き、アタック時シグニならトラッシュ', `T.base(); var u=T.put(0,"${P2(61)}","signi",0); T.hand(1,T.V2,2); await T.au(u,0,{p:0}); var n=(S.P[1].ransom||[]).length; var t=S.P[1].trash.length; await T.au(u,1,{u:u,p:0}); return [n, S.P[1].trash.length-t];`, r=>r[0]===2&&r[1]===1);
T('062 シュレデ：パワー合計が同じ対象を＜英知＞2枚でバニッシュ', `T.base("GREEN ALT WANNA","WHITE ALT HOPE","${P2(27)}"); var u=T.put(0,"${P2(62)}","signi",0); var a=T.put(1,T.V1,"signi",0), b=T.put(1,T.V1,"signi",1); T.setPow(a,4000); T.setPow(b,6000); T.ener(0,"${P2(95)}",2); T.q=[[a,b]]; await T.au(u,0,{p:0}); return [T.zone(a),T.zone(b)];`, r=>r[0]==="ener"&&r[1]==="ener");
T('063 フレイン：《無》×3を3色で払えばデッキの一番下', `T.base(); var u=T.put(0,"${P2(63)}","signi",0); var o=T.put(1,T.V2,"signi",0); ["WX24-D1-11","WX24-D2-11","WX24-D3-11"].forEach(id=>T.put(0,id,"ener")); T.q=[[o]]; await T.au(u,0,{p:0}); return T.zone(o);`, r=>r==="deck");
T('064 オムライス：【出】緑のシグニを下に、自分ターン+6000、アタック時半分以下をバニッシュ', `T.base(); var e=T.put(0,"WX24-D4-11","ener"); var u=T.put(0,"${P2(64)}","signi",0); T.q=[]; await T.en(u); var p=power(u); var o=T.put(1,T.V2,"signi",0); T.setPow(o,p/2); await T.au(u,0,{u:u,p:0}); return [underCards(u).length, p, T.zone(o)];`, r=>r[0]===1&&r[1]===16000&&r[2]==="ener");
T('065 ニホニンギョ：グズ子でアタック時、自身をトラッシュしてバニッシュ', `T.base("BLACK ALT DESIRE","WHITE ALT HOPE","${P2(31)}"); var u=T.put(0,"${P2(65)}","signi",0); var o=T.put(1,"WX24-D1-19","signi",0); T.q=[]; await T.au(u,0,{u:u,p:0}); return [T.zone(u), T.zone(o)];`, r=>r[0]==="trash"&&r[1]==="ener");
T('066 エボラス：《無》でこのターンバニッシュされるならトラッシュ', `T.base(); var u=T.put(0,"${P2(66)}","signi",0); T.ener(0,"WX24-D5-11",1); var o=T.put(1,T.V2,"signi",0); T.q=[]; await T.ac(u,0); await T.run(0, async()=>{ FXL.banish(o,null); }); return T.zone(o);`, r=>r==="trash");
T('067 リュウビ：《コイン》で対戦相手はデッキの一番上と手札を公開', `T.base(); var u=T.put(0,"${P2(67)}","signi",0); S.P[0].coins=1; T.q=[]; await T.ac(u,0); return /公開/.test(T.lastLog(3).join());`, r=>r===true);
T('068 バキ：他の＜武勇＞に【シュート】', `T.base(); var u=T.put(0,"${P2(68)}","signi",0); var v=T.put(0,"${P2(67)}","signi",1); T.q=[]; await T.au(u,0,{p:0}); return kwsOf(v).some(k=>k.kw==="シュート");`, r=>r===true);
T('069 イゴ：【出】＜遊具＞を捨てて5枚から1枚／《コイン》で能力を失わせる', `T.base(); T.hand(0,"${P2(105)}",1); var u=T.put(0,"${P2(69)}","signi",0); var h=S.P[0].hand.length; T.q=[]; await T.en(u); var o=T.put(1,T.V2,"signi",0); S.P[0].coins=1; await T.ac(u,0); return [S.P[0].hand.length-h, fxLost(o)];`, r=>r[0]===0&&r[1]===true);
T('070 チョウヒ：《コイン》で【シュート】', `T.base(); var u=T.put(0,"${P2(70)}","signi",0); S.P[0].coins=1; T.q=[]; await T.ac(u,0); return kwsOf(u).some(k=>k.kw==="シュート");`, r=>r===true);
T('071 カンウ：宣言した数字と同じレベルなら1枚引く', `T.base(); var u=T.put(0,"${P2(71)}","signi",0); S.P[1].deck.push(mk(T.V2,1)); var h=S.P[0].hand.length; T.q=[2]; await T.au(u,0,{u:u,p:0}); return S.P[0].hand.length-h;`, r=>r===1);
T('072 ファーブル：他の＜凶蟲＞で【出】能力を失わせる', `T.base(); T.put(0,"${P2(85)}","signi",1); var o=T.put(1,T.V2,"signi",0); var u=T.put(0,"${P2(72)}","signi",0); T.q=[]; await T.en(u); return fxLost(o);`, r=>r===true);
T('073 ウシワカマル：【シュート】、アタックフェイズ開始時+3000', `T.base(); var u=T.put(0,"${P2(73)}","signi",0); var p0=power(u); T.q=[[u]]; await T.au(u,0,{p:0}); return [kwsOf(u).some(k=>k.kw==="シュート"), power(u)-p0];`, r=>r[0]===true&&r[1]===3000);
T('074 ダンス・オブ・カグラ：宣言名に【シャドウ】', `T.base(); var u=T.put(0,"${P2(74)}","hand"); var b=T.put(0,"${P2(67)}","signi",0); var o=T.put(1,T.V2,"signi",0); var nmx=fullName(CR(o)); T.q=[(p,sp)=>sp.k==="name"?nmx:window.__defAsk(p,sp)]; await T.us(u); return canTarget(o,b);`, r=>r===false);
T('075 ケプラー：【出】＜宇宙＞を捨てて5000以下をバニッシュ', `T.base(); T.hand(0,"${P2(76)}",1); var o=T.put(1,T.V1,"signi",0); var u=T.put(0,"${P2(75)}","signi",0); T.q=[]; await T.en(u); return T.zone(o);`, r=>r==="ener");
T('076 ストロベリームーン：他の＜宇宙＞でアタック時、共通する色を持たないエナをトラッシュ', `T.base(); var u=T.put(0,"${P2(76)}","signi",0); T.put(0,"${P2(75)}","signi",1); T.ener(1,"WX24-D1-11",1); T.q=[]; await T.au(u,0,{u:u,p:0}); return S.P[1].ener.length;`, r=>r===0);
T('077 インドラ：＜天使＞2色で2000以下をバニッシュ', `T.base(); var u=T.put(0,"${P2(77)}","signi",0); T.put(0,"${P2(87)}","signi",1); var o=T.put(1,T.V1,"signi",0); T.setPow(o,2000); T.q=[]; await T.au(u,0,{p:0}); return T.zone(o);`, r=>r==="ener");
T('078 ヒヨケムシ：【出】＜凶蟲＞を捨てて5000以下をバニッシュ', `T.base(); T.hand(0,"${P2(85)}",1); var o=T.put(1,T.V1,"signi",0); var u=T.put(0,"${P2(78)}","signi",0); T.q=[]; await T.en(u); return T.zone(o);`, r=>r==="ener");
T('079 ウチュエレ：エナの＜宇宙＞で①5000以下をバニッシュ', `T.base(); var u=T.put(0,"${P2(79)}","signi",0); T.put(0,"${P2(75)}","ener"); var o=T.put(1,T.V1,"signi",0); T.q=[undefined,0]; await T.au(u,0,{p:0}); return T.zone(o);`, r=>r==="ener");
T('080 コペルニクス：レベル1の＜宇宙＞で対戦相手のエナ1枚をトラッシュ', `T.base(); var u=T.put(0,"${P2(80)}","signi",0); T.put(0,"${P2(75)}","signi",1); T.ener(1,"WX24-D1-11",3); T.q=[]; await T.au(u,0,{p:0}); return S.P[1].ener.length;`, r=>r===2);
T('081 アナフィエル：①エナの＜天使＞で5000以下をバニッシュ', `T.base(); var u=T.put(0,"${P2(81)}","signi",0); T.put(0,"${P2(77)}","ener"); var o=T.put(1,T.V1,"signi",0); T.q=[0]; await T.au(u,0,{p:0}); return T.zone(o);`, r=>r==="ener");
T('082 ジェームズ：エナの＜英知＞2枚で【アサシン(同じパワー)】', `T.base(); var u=T.put(0,"${P2(82)}","signi",0); T.ener(0,"${P2(95)}",2); T.q=[]; await T.ac(u,0); return kwsOf(u).some(k=>k.kw==="アサシン"&&k.arg&&k.arg.samePow);`, r=>r===true);
T('083 プトレマイオス：エナのレベル1シグニ3枚で【ダブルクラッシュ】', `T.base(); var u=T.put(0,"${P2(83)}","signi",0); T.ener(0,T.V1,3); T.q=[undefined,1]; await T.au(u,0,{p:0}); return kwsOf(u).some(k=>k.kw==="ダブルクラッシュ");`, r=>r===true);
T('084 暗躍の喫茶：＜宇宙＞に「アタックしたときバニッシュ」', `T.base(); var s=T.put(0,"${P2(75)}","signi",0); var u=T.put(0,"${P2(84)}","hand"); T.q=[]; await T.us(u); var o=T.put(1,"WX24-D1-19","signi",0); await T.run(0, async()=>{ fire("attack",{u:s,p:0}); }); return T.zone(o);`, r=>r==="ener");
T('085 アオムシ：手札を捨てたターン終了時、上が＜凶蟲＞なら1枚引く', `T.base(); var u=T.put(0,"${P2(85)}","signi",0); tf(0).discards=1; S.P[0].deck.push(mk("${P2(89)}",0)); var h=S.P[0].hand.length; await T.au(u,0,{p:0}); return S.P[0].hand.length-h;`, r=>r===1);
T('086 ヤゴ：【出】＜凶蟲＞を2枚まで捨てて同数引く', `T.base(); T.hand(0,"${P2(85)}",2); var u=T.put(0,"${P2(86)}","signi",0); T.q=[(p,sp)=>sp.uids.slice(0,2)]; await T.en(u); return [S.P[0].hand.length, S.P[0].trash.length];`, r=>r[0]===2&&r[1]===2);
T('087 ラクシュミー：＜天使＞を捨てて対戦相手の手札を捨てさせる', `T.base(); var u=T.put(0,"${P2(87)}","signi",0); T.hand(0,"${P2(77)}",1); T.hand(1,T.V2,2); T.q=[]; await T.au(u,0,{p:0}); return S.P[1].hand.length;`, r=>r===1);
T('088 ドップラー：＜英知＞のパワー合計が5000の倍数で1枚引く', `T.base(); var u=T.put(0,"${P2(88)}","signi",0); T.setPow(u,5000); var h=S.P[0].hand.length; await T.au(u,0,{p:0}); return S.P[0].hand.length-h;`, r=>r===1);
T('089 ゲンゴロウ：他の＜凶蟲＞がいれば－5000', `T.base(); T.put(0,"${P2(85)}","signi",1); T.hand(0,"${P2(85)}",1); var o=T.put(1,T.V2,"signi",0); var u=T.put(0,"${P2(89)}","signi",0); T.q=[]; await T.en(u); return 10000-power(o);`, r=>r===5000);
T('090 シラエ：メインフェイズに捨てられたとき＜凶蟲＞がいれば場に出る', `T.base(); T.put(0,"${P2(85)}","signi",1); var u=T.hand(0,"${P2(90)}",1)[0]; T.q=[true]; await T.run(0, async()=>{ FXL.discardTo(u); }); await new Promise(r=>setTimeout(r,60)); await T.wait(); return T.zone(u);`, r=>r==="signi");
T('091 ミネルバ：＜天使＞2色で1枚引く', `T.base(); var u=T.put(0,"${P2(91)}","signi",0); T.put(0,"${P2(77)}","signi",1); var h=S.P[0].hand.length; await T.au(u,0,{p:0}); return S.P[0].hand.length-h;`, r=>r===1);
T('092 コジロウ：ターン終了時宣言したスペルのコスト+《無×2》', `T.base(); var u=T.put(0,"${P2(92)}","signi",0); T.q=[(p,sp)=>sp.k==="name"?"THREE ICE":window.__defAsk(p,sp)]; await T.au(u,0,{p:0}); return S.P[1].spellTax && S.P[1].spellTax[0].turn===S.turn+1;`, r=>r===true);
T('093 ザリガニ：メインフェイズに捨てられたとき場に出せる', `T.base(); var u=T.hand(0,"${P2(93)}",1)[0]; T.q=[true]; await T.run(0, async()=>{ FXL.discardTo(u); }); await new Promise(r=>setTimeout(r,60)); await T.wait(); return T.zone(u);`, r=>r==="signi");
T('094 THREE ICE：3枚引き＜凶蟲＞1枚捨て（2枚捨てない）', `T.base(); var u=T.put(0,"${P2(94)}","hand"); T.hand(0,"${P2(85)}",1); var h=S.P[0].hand.length; T.q=[]; await T.us(u); return S.P[0].hand.length-h;`, r=>r===2);
T('095 バベッジ：他の＜英知＞でパワーがちょうど半分をバニッシュ', `T.base(); var u=T.put(0,"${P2(95)}","signi",0); T.put(0,"${P2(96)}","signi",1); var o=T.put(1,T.V1,"signi",0); T.setPow(o,power(u)/2); T.q=[]; await T.au(u,0,{u:u,p:0}); return T.zone(o);`, r=>r==="ener");
T('096 グーテンベルク：＜英知＞1体+宣言×1000（3まで）', `T.base(); var u=T.put(0,"${P2(96)}","signi",0); var p0=power(u); T.q=[[u],(p,sp)=>3]; await T.ac(u,0); return power(u)-p0;`, r=>r===3000);
T('097 パワーズ：ターン終了時＜天使＞すべて+2000', `T.base(); var u=T.put(0,"${P2(97)}","signi",0); var p0=power(u); await T.au(u,0,{p:0}); return power(u)-p0;`, r=>r===2000);
T('098 ウチュウショク：エナに＜宇宙＞があれば+5000', `T.base(); var u=T.put(0,"${P2(98)}","signi",0); var p0=power(u); T.put(0,"${P2(75)}","ener"); return power(u)-p0;`, r=>r===5000);
T('099 ライトシスターズ：他の＜英知＞を5000の倍数にしたら【エナチャージ1】', `T.base(); var u=T.put(0,"${P2(99)}","signi",0); var v=T.put(0,"${P2(95)}","signi",1); T.setPow(v,2000); var e=S.P[0].ener.length; T.q=[[v],(p,sp)=>3]; await T.au(u,0,{p:0}); return [power(v), S.P[0].ener.length-e];`, r=>r[0]===5000&&r[1]===1);
T('100 ゲンパク：エナの＜英知＞3枚以上で1枚場に出す', `T.base(); T.ener(0,"${P2(95)}",3); var u=T.put(0,"${P2(100)}","signi",0); T.q=[]; await T.en(u); return signiOf(0).length;`, r=>r===2);
T('101 アルゴス：＜天使＞2色で【エナチャージ1】', `T.base(); var u=T.put(0,"${P2(101)}","signi",0); T.put(0,"${P2(77)}","signi",1); var e=S.P[0].ener.length; await T.au(u,0,{p:0}); return S.P[0].ener.length-e;`, r=>r===1);
T('102 チャハコビ：アタックフェイズに＜遊具＞が場からトラッシュで【エナチャージ1】', `T.base(); T.put(0,"${P2(102)}","signi",0); var y=T.put(0,"${P2(105)}","signi",1); S.phase="SIGNI"; var e=S.P[0].ener.length; await T.run(0, async()=>{ FXL.trash(y,null); }); await new Promise(r=>setTimeout(r,50)); await T.wait(); return S.P[0].ener.length-e;`, r=>r===1);
T('103 グラハム・ベル：同じパワーを《緑》《無》でバニッシュ', `T.base(); var u=T.put(0,"${P2(103)}","signi",0); var o=T.put(1,T.V2,"signi",0); T.setPow(o,power(u)); T.ener(0,"WX24-D4-11",2); T.q=[]; await T.au(u,0,{u:u,p:0}); return T.zone(o);`, r=>r==="ener");
T('104 飛来：エナの＜英知＞を場に出し+宣言', `T.base(); var e=T.put(0,"${P2(95)}","ener"); var u=T.put(0,"${P2(104)}","hand"); T.q=[]; await T.us(u); return T.zone(e);`, r=>r==="signi");
T('105 ババヌキ：アタックフェイズに＜遊具＞がトラッシュされたら、レベル1の＜遊具＞をダウンで場に', `T.base(); T.put(0,"${P2(105)}","signi",0); var y=T.put(0,"${P2(109)}","signi",1); var t=T.put(0,"${P2(105)}","trash"); T.put(0,"${P2(106)}","ener"); S.phase="SIGNI"; T.q=[]; await T.run(0, async()=>{ FXL.trash(y,null); }); await new Promise(r=>setTimeout(r,50)); await T.wait(); return [T.zone(t), C(t).down];`, r=>r[0]==="signi"&&r[1]===true);
T('106 アカベコ：他の＜遊具＞をトラッシュして－5000', `T.base(); var u=T.put(0,"${P2(106)}","signi",0); T.put(0,"${P2(105)}","signi",1); var o=T.put(1,T.V2,"signi",0); T.q=[]; await T.au(u,0,{u:u,p:0}); return 10000-power(o);`, r=>r===5000);
T('107 ドン・キホーテ：他の＜武勇＞、数字が当たれば－2000', `T.base(); var u=T.put(0,"${P2(107)}","signi",0); T.put(0,"${P2(67)}","signi",1); S.P[1].deck.push(mk(T.V2,1)); var o=T.put(1,T.V2,"signi",0); T.q=[2]; await T.au(u,0,{p:0}); return 10000-power(o);`, r=>r===2000);
T('108 シンケスイジャ：アタック終了時、自身をトラッシュして－8000', `T.base(); var u=T.put(0,"${P2(108)}","signi",0); T.put(0,"${P2(105)}","signi",1); var o=T.put(1,T.V2,"signi",0); T.setPow(o,20000); T.q=[]; await T.au(u,0,{u:u,p:0}); await T.au(u,1,{u:u,p:0}); return [T.zone(u), power(o)];`, r=>r[0]==="trash"&&r[1]===12000);
T('109 ダイフゴウ：トラッシュした＜遊具＞のレベル×3000', `T.base(); var u=T.put(0,"${P2(109)}","signi",0); T.put(0,"${P2(108)}","signi",1); var o=T.put(1,T.V2,"signi",0); T.setPow(o,20000); T.q=[]; await T.au(u,0,{u:u,p:0}); return power(o);`, r=>r===14000);
T('110 ガリレオ：【出】エナの＜宇宙＞でトラッシュのレベル1を手札', `T.base(); T.put(0,"${P2(75)}","ener"); var t=T.put(0,T.V1,"trash"); var u=T.put(0,"${P2(110)}","signi",0); T.q=[]; await T.en(u); return T.zone(t);`, r=>r==="hand");
T('111 ポーカー：トラッシュから出ていれば－5000', `T.base(); var u=T.put(0,"${P2(111)}","signi",0); tf(0).fromTrashN=1; var o=T.put(1,T.V2,"signi",0); T.q=[]; await T.au(u,0,{u:u,p:0}); return 10000-power(o);`, r=>r===5000);
T('112 ポーカー・フェイス②：＜遊具＞が場からトラッシュに置かれたらレベル2以下を場に', `T.base(); var y=T.put(0,"${P2(109)}","signi",0); var t=T.put(0,"${P2(105)}","trash"); var u=T.put(0,"${P2(112)}","hand"); T.q=[1,[y]]; await T.us(u); T.q=[]; await T.run(0, async()=>{ FXL.trash(y,null); }); await new Promise(r=>setTimeout(r,50)); await T.wait(); return T.zone(t);`, r=>r==="signi");
T('113 ケラウノス：色を宣言して得る', `T.base(); var u=T.put(0,"${P2(113)}","signi",0); T.q=[1]; await T.ac(u,0); return hasColor(u,"赤");`, r=>r===true);
T('114 エンジェル・アウェイキング：＜天使＞1枚手札、共通しない＜天使＞をエナ', `T.base(); S.P[0].deck.push(mk("${P2(77)}",0)); S.P[0].deck.push(mk("${P2(87)}",0)); var u=T.put(0,"${P2(114)}","hand"); var h=S.P[0].hand.length, e=S.P[0].ener.length; T.q=[]; await T.us(u); return [S.P[0].hand.length-h, S.P[0].ener.length-e];`, r=>r[0]===1&&r[1]===1);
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
