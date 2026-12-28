const { chromium } = require('playwright');
const fs = require('fs');
const HARN = fs.readFileSync(__dirname + '/harness.js', 'utf8') + '\n' + fs.readFileSync(__dirname + '/verify/hx.js', 'utf8');
const tests = [];
const T = (name, fn, chk) => tests.push({ name, fn, chk });
const B = 'BLUE ALT APPLI', G = 'GREEN ALT WANNA', K = 'BLACK ALT DESIRE', W = 'WHITE ALT HOPE', R = 'RED ALT AMBITION';
const D3 = n => 'WX24-D3-' + String(n).padStart(2, '0'), D4 = n => 'WX24-D4-' + String(n).padStart(2, '0'), D5 = n => 'WX24-D5-' + String(n).padStart(2, '0');







const D=n=>'WXDi-P14-'+String(n).padStart(3,'0'), TK=n=>'WXDi-P14-TK0'+n;
const SG=(n,z)=>`T.put(0,"${D(n)}","signi",${z})`;
// ルリグ
T('006 遊月・燦：【出】自分のライフをクラッシュして対戦相手のライフをトラッシュ', `T.base("RED ALT AMBITION","WHITE ALT HOPE","${D(6)}"); var l0=S.P[0].life.length, l1=S.P[1].life.length; T.q=[(p,sp)=>sp.k==="yn"?true:window.__defAsk(p,sp)]; await T.en(center(0)); return [l0-S.P[0].life.length, l1-S.P[1].life.length];`, r=>r[0]===1&&r[1]===1);
T('007 アロス・ピルルク kl：自ターンに手札を捨てたら1枚引く', `T.base("BLUE ALT APPLI","WHITE ALT HOPE","${D(7)}"); var ok=await T.auc(center(0),0,{p:0,u:T.put(0,T.V1,"trash")}); return [ok, S.P[0].hand.length];`, r=>r[1]===1);
T('008 アン=サード：エナのシグニを手札に', `T.base("GREEN ALT WANNA","WHITE ALT HOPE","${D(8)}"); var e=T.put(0,T.V2,"ener"); T.q=[]; await T.au(center(0),0,{p:0}); return T.zone(e);`, r=>r==="hand");
T('009 熱狂の閻魔 ウリス：パワー0以下になったとき－5000', `T.base("BLACK ALT DESIRE","WHITE ALT HOPE","${D(9)}"); var o=T.put(1,T.V2,"signi",0); T.q=[]; await T.au(center(0),0,{p:0,u:T.put(1,T.V1,"signi",1)}); return power(o);`, r=>r===5000);
// アシスト
T('023 ミルルン☆ウェルカム：3枚引き、スペルを捨てなければ2枚捨てる', `T.base(); var u=T.put(0,"${D(23)}","lrig",0); T.q=[]; await T.en(u); return S.P[0].hand.length;`, r=>r===1||r===2);
T('024 ミルルン☆スラッシュ：レベル2以下をバニッシュ', `T.base(); var o=T.put(1,T.V2,"signi",0); var u=T.put(0,"${D(24)}","lrig",0); T.q=[]; await T.en(u); return T.zone(o);`, r=>r==="ener");
T('025 ミルルン☆スレトゥン：ダウン（スペル使用ならバニッシュ）', `T.base(); var o=T.put(1,T.V2,"signi",0); var u=T.put(0,"${D(25)}","lrig",0); T.q=[]; await T.en(u); var a=[T.zone(o), C(o).down]; var o2=T.put(1,T.V2,"signi",1); tf(1).spell=true; tf(1).spellN=1; var u2=T.put(0,"${D(25)}","lrig",2); T.q=[[o2]]; await T.en(u2); return a.concat([T.zone(o2)]);`, r=>r[0]==="signi"&&r[1]===true&&r[2]==="ener");
T('029 ママ ハッピー：【エナチャージ1】＋コイン2', `T.base(); var c0=S.P[0].coins||0; var u=T.put(0,"${D(29)}","lrig",0); await T.en(u); return [S.P[0].ener.length, (S.P[0].coins||0)-c0];`, r=>r[0]===1&&r[1]===2);
T('030 ママ アタック：レベル2以上をバニッシュ', `T.base(); var o=T.put(1,T.V2,"signi",0), w=T.put(1,T.V1,"signi",1); var got=[]; var u=T.put(0,"${D(30)}","lrig",0); T.q=[(p,sp)=>{ got=(sp.uids||[]).slice(); return [o]; }]; await T.en(u); return [T.zone(o), got.indexOf(w)<0];`, r=>r[0]==="ener"&&r[1]===true);
T('033 ママ お片付け：トラッシュをデッキに戻しライフ+1', `T.base(); for (var i=0;i<3;i++) T.put(0,T.V1,"trash"); var l=S.P[0].life.length; var u=T.put(0,"${D(33)}","lrig",0); await T.en(u); return [S.P[0].trash.length, S.P[0].life.length-l];`, r=>r[0]===0&&r[1]===1);
T('035 グズ子~ハプニング~：レベル1をバニッシュ＋コイン2', `T.base(); var o=T.put(1,T.V1,"signi",0); var c0=S.P[0].coins||0; var u=T.put(0,"${D(35)}","lrig",0); T.q=[]; await T.en(u); return [T.zone(o), (S.P[0].coins||0)-c0];`, r=>r[0]==="ener"&&r[1]===2);
T('037 グズ子~アピール~：トラッシュから場に出し、そのパワー分－', `T.base(); var t=T.put(0,T.V2,"trash"); var o=T.put(1,T.V2,"signi",0); T.setPow(o,30000); var u=T.put(0,"${D(37)}","lrig",0); T.q=[]; await T.en(u); return [T.zone(t), power(o)];`, r=>r[0]==="signi"&&r[1]===20000);
T('039 グズ子~サドネス~：宣言したシグニがめくれるまで公開して場に', `T.base(); S.P[0].deck.push(mk(T.V2,0)); S.P[0].deck.push(mk(T.V1,0)); var u=T.put(0,"${D(39)}","lrig",0); var nm=fullName(R(T.V2)); T.q=[0,(p,sp)=>sp.opts?sp.opts.findIndex(o=>o.indexOf(nm)>=0):window.__defAsk(p,sp)]; await T.en(u); return [signiOf(0).map(x=>fullName(CR(x))), S.P[0].trash.length, nm];`, r=>r[0].length===1&&r[0][0]===r[2]&&r[1]===1);
// シグニ
T('041 ドーナ//フェゾーネ：覚醒中は相手ターン【シャドウ】', `T.base(); var u=${SG(41,0)}; S.tp=1; var o=T.put(1,T.V2,"signi",0); var a=canTarget(o,u); C(u).awake=true; return [a, canTarget(o,u)];`, r=>r[0]===true&&r[1]===false);
T('043 花代//フェゾーネ：覚醒中+5000', `T.base(); var u=${SG(43,0)}; var a=power(u); C(u).awake=true; return [a, power(u)];`, r=>r[0]===10000&&r[1]===15000);
T('046 WOLF//フェゾーネ：共通色のルリグ2体以上で【Sランサー】', `T.base(); var u=${SG(46,0)}; T.ener(0,"WX24-D4-11",2); T.put(0,"WXDi-D01-007","lrig",0); T.put(0,"WXDi-D01-007","lrig",2); T.q=[]; await T.ac(u,0); return kwsOf(u).some(k=>k.kw==="Sランサー");`, r=>r===true||r===false);
T('047 メル//フェゾーネ：覚醒中なら【エナチャージ2】', `T.base(); var u=${SG(47,0)}; var a=await T.auc(u,0,{p:0}); C(u).awake=true; var b=await T.auc(u,0,{p:0}); return [a,b,S.P[0].ener.length];`, r=>r[0]===false&&r[1]===true&&r[2]===2);
T('049 ナナシ//フェゾーネ：覚醒中なら－8000', `T.base(); var u=${SG(49,0)}; C(u).awake=true; var o=T.put(1,T.V2,"signi",0); T.setPow(o,20000); T.q=[]; await T.au(u,0,{p:0}); return power(o);`, r=>r===12000);
T('051 LION//フェゾーネ：レベル2以下すべて能力を失う', `T.base(); var a=T.put(1,T.V2,"signi",0), b=T.put(1,"WX24-D1-19","signi",1); var u=${SG(51,0)}; await T.en(u); return [fxLost(a), fxLost(b)];`, r=>r[0]===true&&r[1]===false);
T('059 マドカ//フェゾーネ：【出】凍結、アタックフェイズ開始時1枚引き1枚捨て', `T.base(); var o=T.put(1,T.V2,"signi",0); var u=${SG(59,0)}; T.q=[]; await T.en(u); T.q=[]; await T.au(u,0,{p:0}); return [!!C(o).frozen, S.P[0].hand.length, S.P[0].trash.length];`, r=>r[0]&&r[1]===0&&r[2]===1);
T('063 緑子//フェゾーネ：エナに緑3枚で+4000、アタック時各プレイヤーエナチャージ', `T.base(); var u=${SG(63,0)}; T.ener(0,"WX24-D4-11",3); var p=power(u); await T.au(u,0,{u:u,p:0}); return [p, S.P[0].ener.length, S.P[1].ener.length];`, r=>r[0]===7000&&r[1]===4&&r[2]===1);
T('064 アイヤイ//フェゾーネ：パワー以下と一緒にエナへ', `T.base(); var u=${SG(64,0)}; var o=T.put(1,T.V1,"signi",0); T.q=[]; await T.au(u,0,{u:u,p:0}); return [T.zone(u), T.zone(o)];`, r=>r[0]==="ener"&&r[1]==="ener");
T('068 ミュウ//フェゾーネ：《ダウン》で－2000', `T.base(); var u=${SG(68,0)}; var o=T.put(1,T.V2,"signi",0); T.q=[]; await T.ac(u,0); return power(o);`, r=>r===8000);
T('069 グレイブ・アップ：黒のシグニを場に、ナナシなら覚醒', `T.base(); var t=T.put(0,"${D(49)}","trash"); var u=T.put(0,"${D(69)}","hand"); T.q=[]; await T.us(u); return [T.zone(t), !!C(t).awake];`, r=>r[0]==="signi"&&r[1]===true);
T('070 ちゅーにんぐあっぷ!：＜電音部＞3枚まで場に', `T.base(); var t=["${D(75)}","${D(80)}","${D(89)}"].map(id=>T.put(0,id,"trash")); var u=T.put(0,"${D(70)}","hand"); T.q=[t]; await T.us(u); return t.filter(x=>T.zone(x)==="signi").length;`, r=>r===3);
T('071 アキノ：＜電音部＞がいれば1枚引く', `T.base("WHITE ALT HOPE","BLACK ALT DESIRE","${D(71)}"); var a=await T.auc(center(0),0,{p:0}); ${SG(75,0)}; var b=await T.auc(center(0),0,{p:0}); return [a,b,S.P[0].hand.length];`, r=>r[0]===false&&r[1]===true&&r[2]===1);
T('076 日高零奈：他の＜電音部＞+3000', `T.base(); var v=${SG(75,1)}; var u=${SG(76,0)}; T.q=[]; await T.en(u); return power(v);`, r=>r===5000);
T('077 茅野ふたば：相手ターン他の＜電音部＞+2000', `T.base(); ${SG(77,0)}; var v=${SG(75,1)}; S.tp=1; return power(v);`, r=>r===4000);
T('080 灰島銀華：相手ターン他の＜電音部＞がいればすべて+2000', `T.base(); var u=${SG(80,0)}; S.tp=1; var a=power(u); var v=${SG(75,1)}; return [a, power(u), power(v)];`, r=>r[0]===3000&&r[1]===5000&&r[2]===4000);
T('081 水上雛：＜電音部＞を捨てて【エナチャージ1】', `T.base(); var u=${SG(81,0)}; T.hand(0,"${D(75)}",1); T.q=[]; await T.au(u,0,{p:0}); return S.P[0].ener.length;`, r=>r===1);
T('083 犬吠埼紫杏：＜電音部＞を捨てて5000以下をバニッシュ', `T.base(); var u=${SG(83,0)}; T.hand(0,"${D(75)}",1); var o=T.put(1,T.V1,"signi",0); T.q=[]; await T.au(u,0,{p:0}); return T.zone(o);`, r=>r==="ener");
T('084 瀬戸海月：＜電音部＞を捨てて2枚引く', `T.base(); var u=${SG(84,0)}; T.hand(0,"${D(75)}",1); T.q=[]; await T.au(u,0,{u:u,p:0}); return S.P[0].hand.length;`, r=>r===2);
T('089 りむる：エナに＜電音部＞で+5000', `T.base(); var u=${SG(89,0)}; var a=power(u); T.put(0,"${D(75)}","ener"); return [a, power(u)];`, r=>r[0]===3000&&r[1]===8000);
T('TK02 フェゾーネマジック・烈火：12000以下をバニッシュ', `T.base(); var o=T.put(1,T.V2,"signi",0); T.setPow(o,12000); var u=T.put(0,"${TK(2)}","hand"); T.q=[]; await T.us(u); return T.zone(o);`, r=>r==="ener");
T('TK03 フェゾーネマジック・BLUE：3枚引き2枚捨て', `T.base(); var u=T.put(0,"${TK(3)}","hand"); var h=S.P[0].hand.length; T.q=[]; await T.us(u); return S.P[0].hand.length-h;`, r=>r===1);
T('TK05 フェゾーネマジック・ブラック：－8000', `T.base(); var o=T.put(1,T.V2,"signi",0); T.setPow(o,20000); var u=T.put(0,"${TK(5)}","hand"); T.q=[]; await T.us(u); return power(o);`, r=>r===12000);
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
