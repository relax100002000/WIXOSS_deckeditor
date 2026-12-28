const { chromium } = require('playwright');
const fs = require('fs');
const HARN = fs.readFileSync(__dirname + '/harness.js', 'utf8') + '\n' + fs.readFileSync(__dirname + '/verify/hx.js', 'utf8');
const tests = [];
const T = (name, fn, chk) => tests.push({ name, fn, chk });
const B = 'BLUE ALT APPLI', G = 'GREEN ALT WANNA', K = 'BLACK ALT DESIRE', W = 'WHITE ALT HOPE', R = 'RED ALT AMBITION';
const D3 = n => 'WX24-D3-' + String(n).padStart(2, '0'), D4 = n => 'WX24-D4-' + String(n).padStart(2, '0'), D5 = n => 'WX24-D5-' + String(n).padStart(2, '0');







const P2=n=>'WX25-P2-'+String(n).padStart(3,'0'), TK=n=>'WX25-P2-TK'+String(n).padStart(2,'0');
const RC=`for (var i=0;i<4;i++) T.put(0,"WX24-D1-05","ltrash");`;
const CH=`var charm=(u)=>{ var x=mk("WX24-D1-11",C(u).owner); S.P[C(u).owner].trash.push(x); attachCharm(x,u); return x; };`;
// アーツ（このゲームの間）
T('001 スター・ダスト：対戦相手の【ガード】に《無》、【起】で《ガード》を捨てて【ルリグバリア】', `T.base(); var u=T.put(0,"${P2(1)}","hand"); await T.us(u); var tax=guardTax(1); var g=T.hand(0,"${P2(116)}",1)[0]; var ce=center(0); T.q=[]; await T.ac(ce, actsOf(ce).findIndex(a=>/スター・ダスト/.test(a.label))); return [tax, S.P[0].lBarrier];`, r=>r[0]===1&&r[1]===1);
T('002 ホワイト・ホール：対戦相手のすべてのシグニは能力を失う', `T.base(); var u=T.put(0,"${P2(2)}","hand"); var a=T.put(1,T.V2,"signi",0), b=T.put(1,T.V2,"signi",1); T.q=[]; await T.us(u); return [fxLost(a),fxLost(b)];`, r=>r[0]&&r[1]);
T('003 走行車炎：【起】ライフ1枚クラッシュでシグニをバニッシュ', `T.base(); var u=T.put(0,"${P2(3)}","hand"); await T.us(u); var o=T.put(1,T.V2,"signi",0); var ce=center(0); var l=S.P[0].life.length; T.q=[(p,sp)=>sp.k==="yn"?false:window.__defAsk(p,sp)]; await T.ac(ce, actsOf(ce).findIndex(a=>/走行車炎/.test(a.label))); return [T.zone(o), l-S.P[0].life.length];`, r=>r[0]==="ener"&&r[1]===1);
T('004 全砲全開：対戦相手のシグニはアタック時《無》×3払わないとバニッシュ', `T.base(); var u=T.put(0,"${P2(4)}","hand"); var o=T.put(1,T.V2,"signi",0); T.q=[]; await T.us(u); S.tp=1; await T.run(1, async()=>{ fire("attack",{u:o,p:1}); }); return T.zone(o);`, r=>r==="ener");
T('005 ブリザード・ウィング：手札上限+2', `T.base(); var u=T.put(0,"${P2(5)}","hand"); await T.us(u); return [!!S.P[0].blizzard, S.P[0].handPlus];`, r=>r[0]===true||r[1]>=2);
T('006 ダンシング・ソード：シグニのダメージの代わりに手札1枚', `T.base(); var u=T.put(0,"${P2(6)}","hand"); T.q=[]; await T.us(u); return S.P[0].danceSword===S.turn;`, r=>r===true);
T('007 一体分身：エナフェイズ開始時【エナチャージ1】の能力', `T.base(); var u=T.put(0,"${P2(7)}","hand"); await T.us(u); return !!S.P[0].ittai;`, r=>r===true);
T('008 夢幻泡影：パワー12000以上のシグニからダメージを受けない', `T.base(); var u=T.put(0,"${P2(8)}","hand"); T.q=[]; await T.us(u); return S.P[0].noDmg12k===S.turn;`, r=>r===true);
T('009 シザー・ハンズ：能力を得る', `T.base(); var u=T.put(0,"${P2(9)}","hand"); await T.us(u); return !!S.P[0].scissorRef || (S.P[0].pa||[]).length>0;`, r=>r===true);
T('010 トライデント・サンダー：2体まで－5000', `T.base(); var u=T.put(0,"${P2(10)}","hand"); var a=T.put(1,T.V2,"signi",0), b=T.put(1,T.V2,"signi",1); T.q=[[a,b]]; await T.us(u); return [10000-power(a), 10000-power(b)];`, r=>r[0]===5000&&r[1]===5000);
// ルリグ
T('013 サシェ・クラフト：サタンかフルムーンをルリグデッキに', `T.base(); var u=T.put(0,"${P2(13)}","lrig",1); var n=S.P[0].ldeck.length; T.q=[]; await T.en(u); return S.P[0].ldeck.length-n;`, r=>r===1);
T('014 サシェ・モティエ：相手ターン、＜宇宙＞がいればルリグのアタックに《無》×2', `T.base("WHITE ALT HOPE","BLACK ALT DESIRE","${P2(14)}"); T.put(0,"${P2(64)}","signi",0); S.tp=1; var t=contList().some(e=>e.t==="lrigAtkTax"&&e.p===1); S.tp=0; return t;`, r=>r===true);
T('018 ララ・ルー"Third"：＜電機＞を覚醒状態に', `T.base("RED ALT AMBITION","WHITE ALT HOPE","${P2(18)}"); var s=T.put(0,"${P2(72)}","signi",0); T.q=[[s],0]; await T.au(center(0),0,{p:0}); return !!C(s).awake;`, r=>r===true);
T('022 ソウイ=スリー：シグニのアタック時、手札1枚と《青》で＜武勇＞に【アサシン】', `T.base("BLUE ALT APPLI","WHITE ALT HOPE","${P2(22)}"); var s=T.put(0,"${P2(80)}","signi",0); T.hand(0,"WX24-D3-12",1); T.ener(0,"WX24-D3-11",1); T.q=[]; await T.au(center(0),0,{u:s,p:0}); return kwsOf(s).some(k=>k.kw==="アサシン");`, r=>r===true);
T('026 アイヤイ★クイーン：効果で＜遊具＞が出たとき《緑》《無》でエナゾーンに', `T.base("GREEN ALT WANNA","WHITE ALT HOPE","${P2(26)}"); var y=T.put(0,"${P2(90)}","signi",0); var o=T.put(1,T.V2,"signi",0); T.ener(0,"WX24-D4-11",2); T.q=[]; await T.au(center(0),0,{u:y,p:0,eff:true}); return T.zone(o);`, r=>r==="ener");
T('026 アイヤイ★クイーン サーカス：デッキの一番上をライフに', `T.base("GREEN ALT WANNA","WHITE ALT HOPE","${P2(26)}"); var l=S.P[0].life.length, e=S.P[0].ener.length, n=signiOf(0).length; T.q=[]; await T.ac(center(0),0); return [S.P[0].life.length-l, (S.P[0].ener.length-e)+(signiOf(0).length-n)];`, r=>r[0]===0&&r[1]===1);
T('030 ミュウ=パピヨン：＜凶蟲＞が出たとき②【チャーム】', `T.base("BLACK ALT DESIRE","WHITE ALT HOPE","${P2(30)}"); var s=T.put(0,"${P2(98)}","signi",0); var o=T.put(1,T.V2,"signi",0); T.put(1,"WX24-D1-11","trash"); T.q=[1]; await T.au(center(0),0,{u:s,p:0}); return hasCharm(o);`, r=>r===true);
T('034 ピルルク・APEX2：スペル使用時＜電機＞がいれば－8000', `T.base("BLUE ALT APPLI","WHITE ALT HOPE","${P2(34)}"); T.put(0,"${P2(72)}","signi",0); var o=T.put(1,T.V2,"signi",0); T.setPow(o,15000); T.q=[]; await T.au(center(0),0,{p:0}); return power(o);`, r=>r===7000);
// アーツ・ピース・アシスト
T('035 スター・エッジ：10000以下を手札に＋＜宇宙＞2枚', `T.base(); var u=T.put(0,"${P2(35)}","hand"); var o=T.put(1,T.V2,"signi",0); T.q=[]; await T.us(u); return T.zone(o);`, r=>r==="hand");
T('036 バニー・ムーン：「アタックできない」＋3枚から1枚', `T.base(); var u=T.put(0,"${P2(36)}","hand"); var o=T.put(1,T.V2,"signi",0); var h=S.P[0].hand.length; T.q=[]; await T.us(u); return [cantAttack(o), S.P[0].hand.length-h];`, r=>r[0]===true&&r[1]===1);
T('037 赤計火車：8000以下バニッシュ', `T.base(); var u=T.put(0,"${P2(37)}","hand"); var o=T.put(1,T.V1,"signi",0); T.q=[]; await T.us(u); return T.zone(o);`, r=>r==="ener");
T('038 給油火業：アタック時《無》×4払わないとバニッシュ、1枚捨て2枚引く', `T.base(); var u=T.put(0,"${P2(38)}","hand"); T.hand(0,"WX24-D1-12",1); var o=T.put(1,T.V2,"signi",0); var h=S.P[0].hand.length; T.q=[]; await T.us(u); var dh=S.P[0].hand.length-h; S.tp=1; await T.run(1, async()=>{ fire("attack",{u:o,p:1}); }); return [dh, T.zone(o)];`, r=>r[0]===1&&r[1]==="ener");
T('039 バヨネット・ショット：＜武勇＞を場に出し【アサシン】', `T.base(); S.P[0].deck.push(mk("${P2(80)}",0)); S.P[0].deck.push(mk("${P2(81)}",0)); var u=T.put(0,"${P2(39)}","hand"); T.q=[]; await T.us(u); return signiOf(0).filter(x=>kwsOf(x).some(k=>k.kw==="アサシン")).length;`, r=>r===1);
T('040 フラッグ・ウェービング：ダウン、2枚引き1枚捨てる', `T.base(); var u=T.put(0,"${P2(40)}","hand"); var o=T.put(1,T.V2,"signi",0); var h=S.P[0].hand.length; T.q=[]; await T.us(u); return [C(o).down, S.P[0].hand.length-h];`, r=>r[0]===true&&r[1]===1);
T('042 高速滑走：次のアタック無効＋エナ3枚まで手札', `T.base(); var u=T.put(0,"${P2(42)}","hand"); T.ener(0,"WX24-D1-11",3); var o=T.put(1,T.V2,"signi",0); var h=S.P[0].hand.length; T.q=[[o],(p,sp)=>sp.uids.slice(0,3)]; await T.us(u); return [modsOf(o,"negAtk").length, S.P[0].hand.length-h];`, r=>r[0]===1&&r[1]===3);
T('043 バタフライ・ビジョン：－10000', `T.base(); var u=T.put(0,"${P2(43)}","hand"); var o=T.put(1,T.V2,"signi",0); T.setPow(o,20000); T.q=[]; await T.us(u); return power(o);`, r=>r===10000);
T('044 ダブル・ハーケン：アタック時－20000、トラッシュの共通色シグニ手札', `T.base(); var u=T.put(0,"${P2(44)}","hand"); var t=T.put(0,"WX24-D1-11","trash"); var o=T.put(1,T.V2,"signi",0); T.q=[]; await T.us(u); S.tp=1; await T.run(1, async()=>{ fire("attack",{u:o,p:1}); }); return [T.zone(t), T.zone(o)];`, r=>r[0]==="hand"&&r[1]!=="signi");
T('046 ファミリア・エンハンス：共通色2枚手札＋リミットアッパー', `T.base(); S.P[0].deck.push(mk("WX24-D1-11",0)); S.P[0].deck.push(mk("WX24-D1-12",0)); var u=T.put(0,"${P2(46)}","hand"); var h=S.P[0].hand.length; T.q=[]; await T.us(u); return [S.P[0].hand.length-h, !!S.P[0].limitUpper];`, r=>r[0]===2&&r[1]===true);
T('047 スモーク・スリップ・ストップ：ルリグとシグニに「アタックできない」', `T.base(); var u=T.put(0,"${P2(47)}","hand"); var o=T.put(1,T.V2,"signi",0); T.q=[]; await T.us(u); return [cantAttack(center(1)), cantAttack(o)];`, r=>r[0]&&r[1]);
T('048 ゲッティング・レディ：センタールリグがアップなら2枚引き、すべてアップ', `T.base(); var u=T.put(0,"${P2(48)}","hand"); var h=S.P[0].hand.length; await T.us(u); return S.P[0].hand.length-h;`, r=>r===2);
T('049 ドーナ『かっ飛ばす!』：シグニが場を離れたときシグニを手札に戻す', `T.base(); var u=T.put(0,"${P2(49)}","lrig",0); await T.en(u); var s=T.put(0,T.V2,"signi",0); var o=T.put(1,T.V2,"signi",0); T.q=[]; await T.run(0, async()=>{ FXL.trash(s,null); }); await new Promise(r=>setTimeout(r,50)); await T.wait(); return T.zone(o);`, r=>r==="hand");
T('050 カーニバル ー選ー：【出】1枚引く、ルリグのアタック時③トラッシュ', `T.base(); var u=T.put(0,"${P2(50)}","lrig",0); var h=S.P[0].hand.length; T.q=[0]; await T.en(u); var o=T.put(1,T.V2,"signi",0); T.q=[2]; await T.au(u,0,{u:center(0),p:0,lrig:true}); return [S.P[0].hand.length-h, T.zone(o)];`, r=>r[0]===1&&r[1]==="trash");
T('051 あーやの旗あげゲーム!：3枚引く＋裏向きで置く', `T.base(); var u=T.put(0,"${P2(51)}","lrig",0); var h=S.P[0].hand.length; T.q=[]; await T.en(u); render(); return [S.P[0].hand.length-h>=2, (S.P[0].ayaFlag||[]).length];`, r=>r[0]===true&&r[1]===1);
// シグニ
T('052 ミルキィウェイ：モティエでアタック時、半分以下を手札', `T.base("WHITE ALT HOPE","BLACK ALT DESIRE","${P2(14)}"); var u=T.put(0,"${P2(52)}","signi",0); var o=T.put(1,T.V1,"signi",0); T.q=[]; await T.au(u,0,{u:u,p:0}); return T.zone(o);`, r=>r==="hand");
T('053 オーズ：他の白のシグニは対戦相手の効果で能力を失わない', `T.base(); T.put(0,"${P2(53)}","signi",0); var s=T.put(0,"WX24-D1-11","signi",1); FXL.lose(s,1); return fxLost(s);`, r=>r===false);
T('054 DンドウバV2：ララ・ルーで5000以下（覚醒で13000以下）をバニッシュ', `T.base("RED ALT AMBITION","WHITE ALT HOPE","${P2(18)}"); var u=T.put(0,"${P2(54)}","signi",0); C(u).awake=true; var o=T.put(1,T.V2,"signi",0); T.setPow(o,13000); T.q=[]; await T.au(u,0,{p:0}); return T.zone(o);`, r=>r==="ener");
T('055 パワードスーツ：バニッシュされない、対象になると【常】を失う', `T.base(); var u=T.put(0,"${P2(55)}","signi",0); await T.run(1, async()=>{ FXL.banish(u,null); }); var z=T.zone(u); var ok=await T.auc(u,0,{u:u,p:1,by:1}); return [z, ok, modsOf(u,"loseCont").length];`, r=>r[0]==="signi"&&r[1]===true&&r[2]===1);
T('056 ベオウルフ：ソウイ=スリーで対戦相手のシグニをすべて凍結', `T.base("BLUE ALT APPLI","WHITE ALT HOPE","${P2(22)}"); var u=T.put(0,"${P2(56)}","signi",0); var o=T.put(1,T.V2,"signi",0); await T.au(u,0,{p:0}); return !!C(o).frozen;`, r=>r===true);
T('057 Pt：青のシグニがバニッシュされたとき①1枚引く', `T.base(); var u=T.put(0,"${P2(57)}","signi",0); var s=T.put(0,"WX24-D3-11","signi",1); var h=S.P[0].hand.length; T.q=[0]; await T.au(u,0,{u:s,p:0}); return S.P[0].hand.length-h;`, r=>r===1);
T('059 スフェーン：アタックフェイズ開始時すべて+2000', `T.base(); var u=T.put(0,"${P2(59)}","signi",0); var p0=power(u); await T.au(u,0,{p:0}); return power(u)-p0;`, r=>r===2000);
T('060 ヘラカブト：ミュウ=パピヨンで－5000（【チャーム】なら－10000）', `T.base("BLACK ALT DESIRE","WHITE ALT HOPE","${P2(30)}"); ${CH} var u=T.put(0,"${P2(60)}","signi",0); var o=T.put(1,T.V2,"signi",0); T.setPow(o,20000); charm(o); T.q=[]; await T.au(u,0,{p:0}); return power(o);`, r=>r===10000);
T('061 ティンダロス：対戦相手のデッキ4枚トラッシュ', `T.base(); var u=T.put(0,"${P2(61)}","signi",0); var t=S.P[1].trash.length; await T.au(u,0,{p:0}); return S.P[1].trash.length-t;`, r=>r===4);
T('062 ダークベアード：【出】《黒》でルリグトラッシュのアーツ×－1000', `T.base(); for (var i=0;i<3;i++) T.put(0,"WX24-D1-05","ltrash"); T.ener(0,"WX24-D5-11",1); var o=T.put(1,T.V2,"signi",0); var u=T.put(0,"${P2(62)}","signi",0); T.q=[]; await T.en(u); return 10000-power(o);`, r=>r===3000);
T('064 スペースキャット：ターン終了時＜宇宙＞すべて+2000', `T.base(); var u=T.put(0,"${P2(64)}","signi",0); var p0=power(u); await T.au(u,0,{p:0}); return power(u)-p0;`, r=>r===2000);
T('066 Hクネツ：【出】スペル1枚手札、手札1枚捨てる', `T.base(); S.P[0].deck.push(mk("${P2(79)}",0)); var u=T.put(0,"${P2(66)}","signi",0); var h=S.P[0].hand.length; T.q=[]; await T.en(u); return S.P[0].hand.length-h;`, r=>r===0);
T('067 アクイラ①：エナの＜宇宙＞で3000以下を手札', `T.base(); var u=T.put(0,"${P2(67)}","signi",0); T.put(0,"${P2(64)}","ener"); var o=T.put(1,T.V1,"signi",0); T.setPow(o,3000); T.q=[undefined,0]; await T.au(u,0,{p:0}); return T.zone(o);`, r=>r==="hand");
T('068 アルデバラン：他の＜宇宙＞+2000', `T.base(); var u=T.put(0,"${P2(68)}","signi",0); var v=T.put(0,"${P2(64)}","signi",1); var p0=power(v); T.q=[]; await T.au(u,0,{p:0}); return power(v)-p0;`, r=>r===2000);
T('069 カイガラムシ：【出】【チャーム】付きの対戦相手のシグニは能力を失う', `T.base(); ${CH} var o=T.put(1,T.V2,"signi",0); charm(o); var u=T.put(0,"${P2(69)}","signi",0); await T.en(u); return fxLost(o);`, r=>r===true);
T('070 アプス：他のシグニ+5000', `T.base(); var u=T.put(0,"${P2(70)}","signi",0); var v=T.put(0,T.V2,"signi",1); var p0=power(v); T.q=[]; await T.au(u,0,{p:0}); return power(v)-p0;`, r=>r===5000);
T('071 レゾナンス・フープ：＜宇宙＞+5000', `T.base(); var s=T.put(0,"${P2(64)}","signi",0); var p0=power(s); var u=T.put(0,"${P2(71)}","hand"); T.q=[]; await T.us(u); return power(s)-p0;`, r=>r===5000);
T('072 Hットサンドメーカー②：覚醒状態なら8000以下をバニッシュ', `T.base(); var u=T.put(0,"${P2(72)}","signi",0); C(u).awake=true; var o=T.put(1,T.V1,"signi",0); T.setPow(o,8000); T.q=[1]; await T.au(u,0,{p:0}); return T.zone(o);`, r=>r==="ener");
T('073 Aメリカンドッグメーカー：スペル使用後、共通しないエナをトラッシュ', `T.base(); var u=T.put(0,"${P2(73)}","signi",0); tf(0).spell=true; T.ener(1,"WX24-D1-11",1); T.q=[]; await T.au(u,0,{u:u,p:0}); return S.P[1].ener.length;`, r=>r===0);
T('074 アカシジミ：他の＜凶蟲＞で2000以下をバニッシュ', `T.base(); var u=T.put(0,"${P2(74)}","signi",0); T.put(0,"${P2(98)}","signi",1); var o=T.put(1,T.V1,"signi",0); T.setPow(o,2000); T.q=[]; await T.au(u,0,{u:u,p:0}); return T.zone(o);`, r=>r==="ener");
T('078 Aカデンワ：覚醒状態なら共通しないエナ3枚まで', `T.base(); var u=T.put(0,"${P2(78)}","signi",0); C(u).awake=true; T.ener(1,"WX24-D1-11",3); T.q=[(p,sp)=>sp.uids.slice(0,3)]; await T.au(u,0,{p:0}); return S.P[1].ener.length;`, r=>r===0);
T('079 電熱の覚醒：＜電機＞を覚醒状態に', `T.base(); var s=T.put(0,"${P2(72)}","signi",0); var u=T.put(0,"${P2(79)}","hand"); T.q=[]; await T.us(u); return !!C(s).awake;`, r=>r===true);
T('080 イサミ：ターン終了時1枚引き、凍結がなければ1枚捨てる', `T.base(); var u=T.put(0,"${P2(80)}","signi",0); var h=S.P[0].hand.length; T.q=[]; await T.au(u,0,{p:0}); return S.P[0].hand.length-h;`, r=>r===0);
T('081 ソンショウコウ：【出】凍結', `T.base(); var o=T.put(1,T.V2,"signi",0); var u=T.put(0,"${P2(81)}","signi",0); T.q=[]; await T.en(u); return !!C(o).frozen;`, r=>r===true);
T('084 オウキ①：他の＜武勇＞で2体まで凍結', `T.base(); var u=T.put(0,"${P2(84)}","signi",0); T.put(0,"${P2(80)}","signi",1); var a=T.put(1,T.V2,"signi",0), b=T.put(1,T.V2,"signi",1); T.q=[0,[a,b]]; await T.au(u,0,{p:0}); return [!!C(a).frozen, !!C(b).frozen];`, r=>r[0]&&r[1]);
T('085 タイコウボウ①：他の＜武勇＞で凍結', `T.base(); var u=T.put(0,"${P2(85)}","signi",0); T.put(0,"${P2(80)}","signi",1); var o=T.put(1,T.V2,"signi",0); T.q=[0]; await T.au(u,0,{p:0}); return !!C(o).frozen;`, r=>r===true);
T('087 パイシーズ：1枚引き、レゾナがなければ1枚捨てる', `T.base(); var u=T.put(0,"${P2(87)}","signi",0); var h=S.P[0].hand.length; T.q=[]; await T.au(u,0,{p:0}); return S.P[0].hand.length-h;`, r=>r===0);
T('088 レンパ：凍結状態がいれば見ないで捨てさせる', `T.base(); var u=T.put(0,"${P2(88)}","signi",0); var o=T.put(1,T.V2,"signi",0); C(o).frozen=true; T.hand(1,T.V2,2); await T.au(u,0,{p:0}); return S.P[1].hand.length;`, r=>r===1);
T('089 ブレイブ・スティンガー：＜武勇＞に【アサシン】', `T.base(); var s=T.put(0,"${P2(80)}","signi",0); var u=T.put(0,"${P2(89)}","hand"); T.q=[]; await T.us(u); return kwsOf(s).some(k=>k.kw==="アサシン");`, r=>r===true);
T('091 シシマイ：【出】＜遊具＞を捨てて＜遊具＞1枚エナ', `T.base(); T.hand(0,"${P2(90)}",1); S.P[0].deck.push(mk("${P2(93)}",0)); var e=S.P[0].ener.length; var u=T.put(0,"${P2(91)}","signi",0); T.q=[]; await T.en(u); return S.P[0].ener.length-e;`, r=>r===1);
T('092 カメハメハ：エナに＜武勇＞があれば+5000', `T.base(); var u=T.put(0,"${P2(92)}","signi",0); var p0=power(u); T.put(0,"${P2(80)}","ener"); return power(u)-p0;`, r=>r===5000);
T('094 ブランコ：効果で出たターンの終了時【エナチャージ1】', `T.base(); var u=T.put(0,"${P2(94)}","signi",0); C(u).enterEff=S.turn; C(u).enterTurn=S.turn; var e=S.P[0].ener.length; await T.au(u,0,{p:0}); return S.P[0].ener.length-e;`, r=>r===1);
T('095 Dンノコ：トラッシュにスペルで+5000', `T.base(); var u=T.put(0,"${P2(95)}","signi",0); var p0=power(u); T.put(0,"${P2(79)}","trash"); return power(u)-p0;`, r=>r===5000);
T('096 クネプフェ：【出】3枚からレベル2以下のシグニ1枚エナ', `T.base(); S.P[0].deck.push(mk(T.V1,0)); var e=S.P[0].ener.length; var u=T.put(0,"${P2(96)}","signi",0); T.q=[]; await T.en(u); return S.P[0].ener.length-e;`, r=>r===1);
T('097 曲芸②：エナの＜遊具＞を場に', `T.base(); var e=T.put(0,"${P2(90)}","ener"); var u=T.put(0,"${P2(97)}","hand"); T.q=[1]; await T.us(u); return T.zone(e);`, r=>r==="signi");
T('098 イナゴ：【出】＜凶蟲＞を捨てて－3000', `T.base(); T.hand(0,"${P2(74)}",1); var o=T.put(1,T.V2,"signi",0); var u=T.put(0,"${P2(98)}","signi",0); T.q=[]; await T.en(u); return 10000-power(o);`, r=>r===3000);
T('099 ダンゴムシ：自身をトラッシュしてレベル2以上の＜凶蟲＞を場に', `T.base(); var u=T.put(0,"${P2(99)}","signi",0); T.ener(0,"WX24-D5-11",1); var t=T.put(0,"${P2(102)}","trash"); T.q=[]; await T.ac(u,0); return [T.zone(u), T.zone(t)];`, r=>r[0]==="trash"&&r[1]==="signi");
T('100 Mウス：＜電機＞を捨てて－3000（青なら－5000）', `T.base(); var u=T.put(0,"${P2(100)}","signi",0); T.hand(0,"${P2(82)}",1); var o=T.put(1,T.V2,"signi",0); T.q=[]; await T.au(u,0,{p:0}); return 10000-power(o);`, r=>r===5000);
T('102 オオムラサキ：【出】＜凶蟲＞を捨てて－5000（【チャーム】で－8000）', `T.base(); ${CH} T.hand(0,"${P2(74)}",1); var o=T.put(1,T.V2,"signi",0); charm(o); var u=T.put(0,"${P2(102)}","signi",0); T.q=[]; await T.en(u); return 10000-power(o);`, r=>r===8000);
T('104 Hイゼンネコ：【出】エナの＜電機＞でトラッシュの黒のスペルを手札', `T.base(); T.put(0,"${P2(72)}","ener"); var t=T.put(0,"${P2(109)}","trash"); var u=T.put(0,"${P2(104)}","signi",0); T.q=[]; await T.en(u); return T.zone(t);`, r=>r==="hand");
T('106 リンショウジョ：《ダウン》エナの＜武勇＞でトラッシュの＜武勇＞を場に', `T.base(); var u=T.put(0,"${P2(106)}","signi",0); T.put(0,"${P2(80)}","ener"); var t=T.put(0,"${P2(81)}","trash"); T.q=[]; await T.ac(u,0); return T.zone(t);`, r=>r==="signi");
T('107 カゲロウ：【出】《黒》《無》で－12000', `T.base(); T.ener(0,"WX24-D5-11",2); var o=T.put(1,T.V2,"signi",0); T.setPow(o,20000); var u=T.put(0,"${P2(107)}","signi",0); T.q=[]; await T.en(u); return power(o);`, r=>r===8000);
T('108 Hッドホン：－3000（スペル使用で－5000）', `T.base(); var u=T.put(0,"${P2(108)}","signi",0); tf(0).spell=true; var o=T.put(1,T.V2,"signi",0); T.q=[]; await T.au(u,0,{p:0}); return 10000-power(o);`, r=>r===5000);
T('109 ビートル・ブレード：＜凶蟲＞に「アタックしたとき－8000」', `T.base(); var s=T.put(0,"${P2(98)}","signi",0); var u=T.put(0,"${P2(109)}","hand"); T.q=[]; await T.us(u); var o=T.put(1,T.V2,"signi",0); T.setPow(o,20000); await T.run(0, async()=>{ fire("attack",{u:s,p:0}); }); return power(o);`, r=>r===12000);
T('110 ダーク・ファング：トラッシュの＜電機＞を場に出し能力を得る', `T.base(); var t=T.put(0,"${P2(72)}","trash"); var u=T.put(0,"${P2(110)}","hand"); T.q=[]; await T.us(u); return [T.zone(t), modsOf(t,"gain").length];`, r=>r[0]==="signi"&&r[1]===1);
T('113 ステカイ：手札5枚以上で+5000', `T.base(); var u=T.put(0,"${P2(113)}","signi",0); var p0=power(u); T.hand(0,"WX24-D1-12",5); return power(u)-p0;`, r=>r===5000);
T('115 ニッポノ：《無》を払わない対戦相手なら【エナチャージ1】', `T.base(); var u=T.put(0,"${P2(115)}","signi",0); var e=S.P[0].ener.length; await T.au(u,0,{p:0}); return S.P[0].ener.length-e;`, r=>r===1);
// レゾナ／クラフト
T('TK01 白羅星姫 サタン：自分ターン、対戦相手はシグニ2体まで', `T.base(); var u=T.put(0,"${TK(1)}","signi",0); return contList().some(e=>e.t==="max2"&&e.p===1) || maxTwo(1);`, r=>r===true);
T('TK02 白羅星姫 フルムーン：相手ターン他のシグニに【シャドウ】', `T.base(); var u=T.put(0,"${TK(2)}","signi",0); var s=T.put(0,T.V2,"signi",1); var o=T.put(1,T.V2,"signi",0); S.tp=1; var r=canTarget(o,s); S.tp=0; return r;`, r=>r===false);
T('TK03 ウィクロンジャービークル：対戦相手のエナ1枚をトラッシュ', `T.base(); var u=T.put(0,"${TK(3)}","signi",0); T.ener(1,"WX24-D1-11",3); T.q=[]; await T.au(u,0,{p:0}); return S.P[1].ener.length;`, r=>r===2);
T('TK05 ニヴルヘイム：場を離れたとき2枚引く', `T.base(); var u=T.put(0,"${TK(5)}","signi",0); var h=S.P[0].hand.length; T.q=[0]; await T.au(u,0,{u:u,p:0}); return S.P[0].hand.length-h;`, r=>r===2);
T('TK06 ユミル：凍結状態をダウンし他を凍結', `T.base(); var u=T.put(0,"${TK(6)}","signi",0); var a=T.put(1,T.V2,"signi",0), b=T.put(1,T.V2,"signi",1); C(a).frozen=true; await T.au(u,0,{p:0}); return [C(a).down, !!C(b).frozen];`, r=>r[0]&&r[1]);
T('TK07 メリゴラン：アタック時エナ1枚手札', `T.base(); var u=T.put(0,"${TK(7)}","signi",0); T.ener(0,"WX24-D4-11",1); var h=S.P[0].hand.length; T.q=[]; await T.au(u,0,{u:u,p:0}); return S.P[0].hand.length-h;`, r=>r===1);
T('TK09 アラクネ・パイダ：【チャーム】付きは能力を失う', `T.base(); ${CH} var u=T.put(0,"${TK(9)}","signi",0); var o=T.put(1,T.V2,"signi",0); charm(o); await T.au(u,0,{p:0}); return fxLost(o);`, r=>r===true);
T('TK10 オウグソク【FA】：【出】【チャーム】付きすべて－10000', `T.base(); ${CH} var o=T.put(1,T.V2,"signi",0); T.setPow(o,20000); charm(o); var u=T.put(0,"${TK(10)}","signi",0); await T.en(u); return power(o);`, r=>r===10000);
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
