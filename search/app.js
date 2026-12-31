/* WIXOSS カード検索 — 統一規則：沒選＝不限制、選了＝只要這些；同組 OR、跨組 AND */
'use strict';
(function(){
var META = {"sets": [["WX26-P2", "CONFLICT SELECTOR"], ["WX26-P1", "Lostorage SELECTOR"], ["WX26-CP1", "プリンセッション・オーケストラ SELECTOR"], ["WX25-P3", "LUMINOUS SELECTOR"], ["WX25-P2", "RESONANCE SELECTOR"], ["WX25-P1", "PRIMAL SELECTOR"], ["WX25-CP1", "ブルーアーカイブ SELECTOR"], ["WX25-CD1", "構築済みデッキ ブルーアーカイブ"], ["WX24-P4", "FORTH SELECTOR"], ["WX24-P3", "REVERSAL SELECTOR"], ["WX24-P2", "loth SELECTOR"], ["WX24-P1", "RECOLLECT SELECTOR"], ["WX24-D5", "BLACK ALT DESIRE"], ["WX24-D4", "GREEN ALT WANNA"], ["WX24-D3", "BLUE ALT APPLI"], ["WX24-D2", "RED ALT AMBITION"], ["WX24-D1", "WHITE ALT HOPE"], ["WXDi-P16", "LEGENDARY DIVA"], ["WXDi-P15", "DIVISIONS DIVA"], ["WXDi-CP02", "ブルーアーカイブ DIVA"], ["WXDi-P14", "フェゾーネ DIVA with 電音部"], ["WXDi-P13", "CONCORD DIVA"], ["WXDi-P12", "DISSONANCE DIVA"], ["WXDi-CP01", "にじさんじ DIVA"], ["WXDi-D09", "SUPER DIVA DECK DOUBLE HEROINES -ピルルク＆ヒラナ-"], ["WXDi-P11", "REUNION DIVA"], ["WXDi-P10", "PRISMATIC DIVA"], ["WXDi-P09", "CONFLATED DIVA"], ["WXDi-P08", "SPREAD DIVA"], ["WXDi-P07", "WELCOME BACK DIVA ～Lostorage～"], ["WXDi-P06", "WELCOME BACK DIVA ～selector～"], ["WXDi-D08", "DIVA DEBUT DECK WHITE HOPE"], ["WXDi-P05", "CURIOSITY DIVA"], ["WXDi-P04", "VERTEX DIVA"], ["WXDi-D07", "TOP DIVA DECK D・X・M"], ["WXDi-P03", "STANDUP DIVA"], ["WXDi-P02", "CHANGING DIVA"], ["WXDi-P01", "GLOWING DIVA"], ["WXDi-D06", "DIVA DEBUT DECK DIAGRAM"], ["WXDi-D05", "DIVA DEBUT DECK うちゅうのはじまり"], ["WXDi-D04", "DIVA DEBUT DECK Card Jockey"], ["WXDi-D03", "DIVA DEBUT DECK No Limit"], ["WXDi-P00", "INTERLUDE DIVA"], ["WXDi-D02", "DIVA DEBUT DECK にじさんじ ver.さんばか"], ["WXDi-D01", "ANCIENT SURPRISE"], ["PR-Di", "PRカード"], ["SP", "SPカード"]], "lrigs": ["アト", "タウィル", "ウムル", "リゼ", "美兎", "アンジュ", "とこ", "ヒラナ", "アキノ", "レイ", "LION", "LOVIT", "WOLF", "タマゴ", "ノヴァ", "バン", "ムジカ", "マドカ", "サンガ", "エクス", "デウス", "マキナ", "みこみこ", "まほまほ", "ゆかゆか", "タマ", "花代", "緑子", "ユヅキ", "ピルルク", "ウリス", "リル", "ドーナ", "あや", "エルドラ", "アン", "イオナ", "カーニバル", "レイラ", "ママ", "メル", "ナナシ", "グズ子", "リメンバ", "ミルルン", "ハナレ", "サシェ", "アイヤイ", "アルフォウ", "ミュウ", "夢限", "アズサ", "ネル", "シロコ", "ヒナ", "ホシノ", "サオリ", "ミヤコ", "ユカリ", "シュン", "補習授業部", "C&C", "対策委員会", "風紀委員会", "アザエラ", "ガブリエラ", "ミカエラ", "るう子", "あきら", "ひとえ", "ちより", "ヤミノ", "ララ・ルー", "ソウイ", "?", "ネージュ", "ジール", "リップル", "ミーティア", "ヴィオラ", "ゆきめ"], "classes": ["奏像：天使", "奏像：悪魔", "奏像：美巧", "奏像：英知", "奏像：武勇", "奏像：プリパラ", "奏武：アーム", "奏武：ウェポン", "奏武：遊具", "奏武：毒牙", "奏武：トリック", "奏武：ブルアカ", "奏羅：宝石", "奏羅：植物", "奏羅：原子", "奏羅：宇宙", "奏羅：微菌", "奏械：電機", "奏械：古代兵器", "奏械：迷宮", "奏械：調理", "奏械：乗機", "奏械：バーチャル", "世怜音女学院", "奏械：電音部", "奏生：水獣", "奏生：空獣", "奏生：地獣", "奏生：龍獣", "奏生：凶蟲", "奏生：怪異", "奏元", "奏像：プリオケ"]};
/* ALLSTAR 版（../search_allstar/）會先載入 allstar_data.js 設定 WX_SEARCH_CFG；沒有設定時就是一般 DIVA 版 */
var CFG = window.WX_SEARCH_CFG || null;
if(CFG && CFG.sets) META.sets = CFG.sets(META.sets);
var LANG_KEY = 'wxsearch_lang', THEME_KEY = 'wxsearch_theme', PAGE_SIZE = 60;
var results = [], shown = 0, currentIdx = -1;
function el(id){ return document.getElementById(id); }
function lang(){ return localStorage.getItem(LANG_KEY) || 'JP'; }
function esc(s){ return String(s).replace(/[&<>"]/g, function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]; }); }
function isPiece(t){ return t == "ピース" || t == "ピース リレー" || t == "ピース クラフト"; }
function norm(s){ return String(s).normalize('NFKC').toUpperCase(); }
function priceOf(c){ var p = (typeof PRICE_INFO !== 'undefined' && PRICE_INFO.prices) ? PRICE_INFO.prices[c[ID]] : null; return p && p.price != null ? p.price : null; }

/* ===== 每張卡預先算好各條件組的值 ===== */
function typeGroup(t){ t = t.split(' ')[0]; return (CFG && t == 'レゾナ') ? 'シグニ' : t; }   // シグニ クラフト → シグニ（ALLSTAR：舊レゾナ也算シグニ）
function setKey(id){
	if(CFG && CFG.setKey) return CFG.setKey(id);
	if(id.indexOf('PR-') == 0) return 'PR-Di';
	if(id.indexOf('SP') == 0) return 'SP';
	return id.split('-').slice(0, 2).join('-');      // WX26-P1-LRe01 → WX26-P1
}
var CARDS = cardData.map(function(c, i){
	var T = typeGroup(c[TYPE]), parts = c[CLASS] ? c[CLASS].split('/') : [];
	var isLrig = T == 'ルリグ' || T == 'アシストルリグ', isSigni = T == 'シグニ';
	var cparts = (CFG && CFG.classParts && isSigni) ? CFG.classParts(c[CLASS]) : parts;
	var hasTeam = c[JP_TEXT].indexOf('【チーム】') != -1 || c[JP_TEXT].indexOf('【ドリームチーム】') != -1;
	return {
		c: c, idx: i,
		v: {
			type: [T],
			color: c[COLOR].split(''),
			colorCount: [c[COLOR].length > 1 ? '多色' : '単色'],
			level: c[LEVEL] !== '' ? [c[LEVEL]] : [],
			set: [setKey(c[ID])],
			lrig: isLrig ? parts : [],
			class: isSigni ? cparts.filter(function(p){ return p.indexOf('派') == -1; }) : [],
			faction: isSigni ? cparts.filter(function(p){ return p.indexOf('派') != -1; }) : [],
			era: CFG && CFG.eraOf ? [CFG.eraOf(c[ID])] : [],
			restrict: CFG && CFG.restrictOf ? [CFG.restrictOf(c)] : [],
			timing: c[TIMING] ? c[TIMING].split(',') : [],
			lb: (T == 'シグニ' || T == 'スペル') ? [c[LB] == '1' ? 'LBあり' : 'LBなし'] : [],
			story: [c[STORY] || '無印'],
			team: [hasTeam ? 'チーム' : '非チーム']
		},
		power: c[POWER] === '∞' ? Infinity : (c[POWER] !== '' ? +c[POWER] : null),
		price: priceOf(c),
		hay: {}
	};
});

/* ===== 條件組定義 ===== */
function ordered(pref, all){ return pref.filter(function(v){ return all.indexOf(v) != -1; }).concat(all.filter(function(v){ return pref.indexOf(v) == -1; })); }
function allValues(key){ var a = []; CARDS.forEach(function(x){ x.v[key].forEach(function(v){ if(a.indexOf(v) == -1) a.push(v); }); }); return a; }
var SET_NAME = {}; META.sets.forEach(function(s){ SET_NAME[s[0]] = s[1]; });
var COLOR_CLASS = {'白':'c-white','赤':'c-red','青':'c-blue','緑':'c-green','黒':'c-black','無':'c-none'};

function typesSel(){ return state.sel.type; }
function typeAllows(list){ var s = typesSel(); return !s.length || s.some(function(t){ return list.indexOf(t) != -1; }); }

var FACETS = [
	{key:'type', label:'カード種類', values:['ルリグ','アシストルリグ','ピース','アーツ','シグニ','スペル']},
	{key:'color', label:'色', values:['白','赤','青','緑','黒','無'], colorMode:true, modal:'cm'},
	{key:'colorCount', label:'単色／多色', values:['単色','多色']},
	{key:'level', label:'レベル', values:['0','1','2','3','4'], show:function(){ return typeAllows(['ルリグ','アシストルリグ','シグニ']); }, ctx:'ルリグ・アシスト・シグニ'},
	{key:'timing', label:'使用タイミング', values:['メインフェイズ','アタックフェイズ','スペルカットイン'], show:function(){ return typeAllows(['アシストルリグ','ピース','アーツ']); }, ctx:'アシスト・ピース・アーツ', modal:'tm'},
	{key:'lb', label:'ライフバースト', values:['LBあり','LBなし'], show:function(){ return typeAllows(['シグニ','スペル']); }, ctx:'シグニ・スペル'},
	{key:'class', label:'タイプ', values: ordered(META.classes, allValues('class')), scroll:true, show:function(){ return typeAllows(['シグニ']); }, ctx:'シグニ'},
	{key:'faction', label:'派閥', values:['解放派','闘争派','防衛派'], show:function(){ return typeAllows(['シグニ']); }, ctx:'シグニ'},
	{key:'power', label:'パワー', range:true, show:function(){ return typeAllows(['シグニ']); }, ctx:'シグニ'},
	{key:'lrig', label:'ルリグ', values: ordered(META.lrigs, allValues('lrig')), scroll:true, show:function(){ return typeAllows(['ルリグ','アシストルリグ']); }, ctx:'ルリグ・アシスト'},
	{key:'story', label:'ストーリー', values:['無印','ディソナ']},
	{key:'team', label:'チーム', values:['チーム','非チーム'], labelHtml:{'チーム':'<img src="../img/icon_txt_team.png" alt="チーム">','非チーム':'<img src="../img/no_icon_txt_team.png" alt="非チーム">'}},
	{key:'set', label:'商品', values: ordered(META.sets.map(function(s){ return s[0]; }), allValues('set')), scroll:true, labelOf:function(v){ return esc(v) + (SET_NAME[v] ? ' <small>' + esc(SET_NAME[v]) + '</small>' : ''); }}
];   // 卡價不顯示（2026-12-28 拿掉）
if(CFG){   // ALLSTAR：加「世代」「繭の部屋」、キー卡、レベル5
	facet('type').values = ['ルリグ','アシストルリグ','ピース','アーツ','キー','シグニ','スペル'];
	facet('level').values = ['0','1','2','3','4','5'];
	if(CFG.classOrder) facet('class').values = CFG.classOrder(META.classes, allValues('class'));
	facet('story').labelOf = facet('story').chipText = function(v){ return v == '無印' ? '非ディソナ' : esc(v); };   // 避免和「世代：無印」混淆
	FACETS.splice(1, 0, {key:'era', label:'世代', values:['無印','キー','DIVA']});
	FACETS.push({key:'restrict', label:'繭の部屋（使用制限）', values:['使用禁止','同時使用制限','制限なし']});
}
/* ===== 稀有度（只在搜尋頁）：沒勾＝每張卡只顯示最低版本（同原本）；勾了＝搜尋結果改列出所選稀有度的各個版本（異圖各自一格） ===== */
function variantsOf(c){
	// 異圖（同名卡圖 same_name.js）只有卡號、沒有稀有度：卡號本身就是 cardData 列的已經是獨立的搜尋結果，其餘稀有度不明 → 都不列入稀有度模式。
	// ALLSTAR：allstar_data.js 刪掉的 SP/PR 重複卡有稀有度，記在 CFG.droppedPrints[留下的卡號]，當作這張卡的其他版本。
	var list = [{rarity: c[RARE]}];
	((CFG && CFG.droppedPrints && CFG.droppedPrints[c[ID]]) || []).forEach(function(a){ list.push({id: a[0], src: a[1], rarity: a[2]}); });
	return list;
}
var RARITY_ORDER = ["C", "R", "SR", "SSR", "LC", "L", "LR", "ST", "STLR", "PI", "Re", "RE", "LRe", "CB", "SCR", "SECRET", "SP", "PR", "TK"];
CARDS.forEach(function(x){
	x.vars = variantsOf(x.c).filter(function(r){ return r; });
	if(x.vars.length) x.vars[0].base = true;
	x.v.rarity = [];
	x.vars.forEach(function(r){ if(r.rarity && x.v.rarity.indexOf(r.rarity) == -1) x.v.rarity.push(r.rarity); });
});
(function(){
	var f = {key:'rarity', label:'稀有度', values: ordered(RARITY_ORDER, allValues('rarity')), scroll: allValues('rarity').length > 12};
	var at = FACETS.map(function(f){ return f.key; }).indexOf("set");
	if(at >= 0) FACETS.splice(at, 0, f); else FACETS.push(f);
})();
function variantRow(c, r){
	var row = c.slice();
	if(r.id) row[ID] = r.id;   // 有獨立卡號的異圖用自己的卡號；沒有的維持原卡號、只換卡圖
	if(r.src != null) row[SRC] = r.src;
	if(typeof RARE !== 'undefined') row[RARE] = r.rarity;
	if(typeof RARITY !== 'undefined') row[RARITY] = r.rarity;
	row.baseId = c[ID];
	return row;
}
function expandRarity(out){
	var sel = state.sel.rarity;
	if(!sel || !sel.length) return out;
	var res = [];
	out.forEach(function(x){
		x.vars.forEach(function(r){
			if(sel.indexOf(r.rarity) == -1) return;
			res.push(r.base ? x : Object.assign({}, x, {c: variantRow(x.c, r), variant: true}));
		});
	});
	return res;
}
var MODE_HINT = {any:'任一：具有任一個所選項目即可。', all:'全部：所選項目都要有，可以多出其他項目。', exact:'完全一致：剛好就是所選項目，不能多也不能少。'};
function facet(key){ return FACETS.filter(function(f){ return f.key == key; })[0]; }
function visible(f){ return !f.show || f.show(); }

/* ===== 狀態（同步到網址） ===== */
var state = {q:'', sel:{}, mode:{color:'any', timing:'any'}, range:{power:[null,null], price:[null,null]}, sort:'id', dir:1};
FACETS.forEach(function(f){ if(!f.range) state.sel[f.key] = []; });

function toURL(){
	var p = new URLSearchParams();
	if(state.q) p.set('q', state.q);
	FACETS.forEach(function(f){
		if(f.range){ var r = state.range[f.key]; if(r[0] != null || r[1] != null) p.set(f.key, (r[0] != null ? r[0] : '') + '~' + (r[1] != null ? r[1] : '')); }
		else if(state.sel[f.key].length) p.set(f.key, state.sel[f.key].join(','));
	});
	FACETS.forEach(function(f){ if(f.modal && state.mode[f.key] != 'any') p.set(f.modal, state.mode[f.key]); });
	if(state.sort != 'id') p.set('sort', state.sort);
	if(state.dir < 0) p.set('dir', 'desc');
	var s = p.toString();
	history.replaceState(history.state, '', location.pathname + (s ? '?' + s : ''));
}
function fromURL(){
	var p = new URLSearchParams(location.search);
	state.q = p.get('q') || '';
	FACETS.forEach(function(f){
		var v = p.get(f.key); if(!v) return;
		if(f.range){ var m = v.split('~'); state.range[f.key] = [m[0] ? +m[0] : null, m[1] ? +m[1] : null]; }
		else state.sel[f.key] = v.split(',').filter(function(x){ return f.values.indexOf(x) != -1; });
	});
	FACETS.forEach(function(f){ if(f.modal) var mv = p.get(f.modal); state.mode[f.key] = (mv == 'all' || mv == 'exact') ? mv : 'any'; });
	state.sort = p.get('sort') || 'id';
	state.dir = p.get('dir') == 'desc' ? -1 : 1;
}

/* ===== 關鍵字＋語法（類 Scryfall） =====
 * 一般字：空格＝且、-字＝排除、"片語"
 * 欄位：名:/name:/n:  文:/o:/text:  ID:  註:/memo:
 * 顏色 c / color：w白 r赤 u青 g緑 b黒 c無（也可直接打 赤青）
 *   c:r / c>=r 含赤（可多色）  c=r 剛好赤  c<=ur 只用青赤以內  c!=r 不是剛好赤
 * 數值 lv / pow / lim / price：= : > >= < <=
 * 時機 tm：main / atk / cut（同顏色的運算子）
 * t:シグニ / t:天使（種類＋タイプ）  s:WX26-P2（商品）  l:タマ（ルリグ）
 * is:/has: mono multi lb team dissona
 */
/* 語源：js/signi_origin.js（SIGNI_ORIGIN.byId[ID] || byName[NAME]）→ [原文, 說明] */
function originOf(c){ if(typeof SIGNI_ORIGIN === 'undefined') return null; return SIGNI_ORIGIN.byId[c[ID]] || SIGNI_ORIGIN.byName[c[NAME]] || null; }
var FIELD_ALIAS = {'語源':'origin','ORIGIN':'origin','ETY':'origin','名':'name','NAME':'name','N':'name','文':'text','TEXT':'text','O':'text','ID':'id','註':'memo','MEMO':'memo'};
var COLOR_LETTER = {'W':'白','R':'赤','U':'青','G':'緑','B':'黒','C':'無','白':'白','赤':'赤','青':'青','緑':'緑','黒':'黒','無':'無'};
var TIMING_WORD = {'MAIN':'メインフェイズ','M':'メインフェイズ','メイン':'メインフェイズ','メインフェイズ':'メインフェイズ',
	'ATK':'アタックフェイズ','ATTACK':'アタックフェイズ','A':'アタックフェイズ','アタック':'アタックフェイズ','アタックフェイズ':'アタックフェイズ',
	'CUT':'スペルカットイン','CUTIN':'スペルカットイン','C':'スペルカットイン','カットイン':'スペルカットイン','スペルカットイン':'スペルカットイン'};
var KEY_ALIAS = {'C':'color','COLOR':'color','色':'color','LV':'level','LEVEL':'level','LVL':'level','POW':'power','POWER':'power','P':'power',
	'LIM':'limit','LIMIT':'limit','PRICE':'price','YEN':'price','TM':'timing','TIMING':'timing','T':'type','TYPE':'type',
	'S':'set','SET':'set','E':'set','L':'lrig','LRIG':'lrig','IS':'is','HAS':'is'};

function parseColors(v){
	var out = [], s = norm(v);
	if(s.indexOf(',') == -1 && /^[WRUGBC]+$/.test(s)) s = s.split('');
	else s = s.split(/[,、]/).length > 1 ? s.split(/[,、]/) : s.split('');
	for(var i = 0; i < s.length; i++){ var c = COLOR_LETTER[s[i]]; if(!c) return null; if(out.indexOf(c) == -1) out.push(c); }
	return out.length ? out : null;
}
function parseTimings(v){
	var parts = norm(v).split(/[,、+]/), out = [];
	for(var i = 0; i < parts.length; i++){ var t = TIMING_WORD[parts[i]]; if(!t) return null; if(out.indexOf(t) == -1) out.push(t); }
	return out.length ? out : null;
}
function setCompare(op, have, want){
	var hasAll = want.every(function(w){ return have.indexOf(w) != -1; });
	var within = have.length > 0 && have.every(function(h){ return want.indexOf(h) != -1; });
	if(op == ':' || op == '>=') return hasAll;
	if(op == '=') return hasAll && have.length == want.length;
	if(op == '!=') return !(hasAll && have.length == want.length);
	if(op == '<=') return within;
	if(op == '>') return hasAll && have.length > want.length;
	if(op == '<') return within && have.length < want.length;
	return false;
}
function numCompare(op, v, n){
	if(v == null || isNaN(v)) return false;
	if(op == ':' || op == '=') return v == n;
	if(op == '!=') return v != n;
	if(op == '>') return v > n; if(op == '>=') return v >= n;
	if(op == '<') return v < n; if(op == '<=') return v <= n;
	return false;
}
// 回傳 test(x) 或 null（不是語法 → 當一般文字）
function buildSyntax(key, op, val){
	var k = KEY_ALIAS[norm(key)];
	if(!k) return null;
	if(k == 'color'){ var cs = parseColors(val); if(!cs) return null; return function(x){ return setCompare(op, x.v.color, cs); }; }
	if(k == 'timing'){ var ts = parseTimings(val); if(!ts) return null; return function(x){ return setCompare(op, x.v.timing, ts); }; }
	if(k == 'level' || k == 'power' || k == 'limit' || k == 'price'){
		var n = norm(val) == '∞' ? Infinity : +val; if(isNaN(n)) return null;
		return function(x){
			var v = k == 'level' ? (x.c[LEVEL] === '' ? null : +x.c[LEVEL]) : k == 'limit' ? (x.c[LIMIT] === '' ? null : +x.c[LIMIT]) : x[k];
			return numCompare(op, v, n);
		};
	}
	if(op != ':' && op != '=') return null;
	var w = norm(val);
	if(k == 'type') return function(x){ return norm(x.c[TYPE] + '/' + x.c[CLASS]).indexOf(w) != -1; };
	if(k == 'set') return function(x){ return x.v.set[0].toUpperCase() == w || norm(x.c[ID]).indexOf(w) == 0; };
	if(k == 'lrig') return function(x){ return x.v.lrig.some(function(l){ return norm(l) == w; }); };
	if(k == 'is'){
		var IS = {'MONO': function(x){ return x.v.colorCount[0] == '単色'; }, 'MULTI': function(x){ return x.v.colorCount[0] == '多色'; },
			'LB': function(x){ return x.v.lb[0] == 'LBあり'; }, 'TEAM': function(x){ return x.v.team[0] == 'チーム'; },
			'DISSONA': function(x){ return x.v.story[0] == 'ディソナ'; }, 'ORIGIN': function(x){ return !!originOf(x.c); }};
		IS['単色'] = IS.MONO; IS['多色'] = IS.MULTI; IS['チーム'] = IS.TEAM; IS['ディソナ'] = IS.DISSONA;
		return IS[w] || null;
	}
	return null;
}
function parseQuery(q){
	var out = [], re = /(-?)(?:"([^"]*)"|(\S+))/g, m;
	while((m = re.exec(q))){
		var neg = m[1] == '-';
		if(m[2] != null){ var ph = norm(m[2]); if(ph) out.push({neg: neg, field: null, word: ph}); continue; }
		var tok = m[3];
		var sm = tok.match(/^([^\s:：=<>!]+)(>=|<=|!=|=|:|：|>|<)(.+)$/);
		if(sm){
			var op = sm[2] == '：' ? ':' : sm[2], val = sm[3].replace(/^"|"$/g, '');
			var test = buildSyntax(sm[1], op, val);
			if(test){ out.push({neg: neg, test: test}); continue; }
			var field = (op == ':') ? FIELD_ALIAS[norm(sm[1])] : null;
			if(field){ out.push({neg: neg, field: field, word: norm(val)}); continue; }
		}
		var word = norm(tok);
		if(word) out.push({neg: neg, field: null, word: word});
	}
	return out;
}
function hay(x, field, lg, comments){
	var c = x.c;
	if(field == 'name') return norm(c[NAME]);
	if(field == 'id') return norm(c[ID]);
	if(field == 'memo') return norm(comments[c[ID]] || '');
	if(field == 'origin'){ var og = originOf(c); return og ? norm(og.join('\u0001')) : ''; }
	if(field == 'text') return x.hay['t' + lg] || (x.hay['t' + lg] = norm(lg == 'TW' && c[TW_TEXT] ? c[TW_TEXT] : c[JP_TEXT]));
	var k = 'a' + lg;
	if(!x.hay[k]) x.hay[k] = norm([c[ID], c[NAME], c[TYPE], c[CLASS], c[COLOR], c[TEAM], c[STORY], c[TIMING], lg == 'TW' ? c[TW_TEXT] : c[JP_TEXT], (originOf(c) || []).join('\u0001')].join('\u0001'));
	return x.hay[k] + '\u0001' + norm(comments[c[ID]] || '');
}
function textPass(x, terms, lg, comments){
	for(var i = 0; i < terms.length; i++){
		var t = terms[i], hit;
		if(t.test) hit = t.test(x);
		else {
			var h = hay(x, t.field, lg, comments);
			hit = h.indexOf(t.word) != -1 || ((t.word.indexOf('コイン') != -1 || t.word.indexOf('COIN') != -1) && h.indexOf('◎') != -1);
		}
		if(hit == t.neg) return false;
	}
	return true;
}

/* ===== 篩選（含各選項的張數） ===== */
function facetPass(f, x){
	if(f.range){
		var r = state.range[f.key], v = x[f.key];
		if(r[0] == null && r[1] == null) return true;
		if(v == null) return false;
		return (r[0] == null || v >= r[0]) && (r[1] == null || v <= r[1]);
	}
	var sel = state.sel[f.key];
	if(!sel.length) return true;
	var vals = x.v[f.key];
	if(f.modal && state.mode[f.key] == 'all') return sel.every(function(s){ return vals.indexOf(s) != -1; });
	if(f.modal && state.mode[f.key] == 'exact') return vals.length == sel.length && sel.every(function(s){ return vals.indexOf(s) != -1; });
	return sel.some(function(s){ return vals.indexOf(s) != -1; });
}
function isActive(f){
	if(!visible(f)) return false;
	if(f.range){ var r = state.range[f.key]; return r[0] != null || r[1] != null; }
	return state.sel[f.key].length > 0;
}
var counts = {};
function compute(){
	var terms = parseQuery(state.q), lg = lang(), comments = {};
	if(terms.length){ for(var k = 0; k < localStorage.length; k++){ var key = localStorage.key(k); if(key && key.slice(-10) == '_WXcomment') comments[key.slice(0, -10)] = localStorage.getItem(key) || ''; } }
	var act = FACETS.filter(isActive), out = [];
	counts = {}; FACETS.forEach(function(f){ counts[f.key] = {}; });
	function add(f, x){ if(f.range) return; x.v[f.key].forEach(function(v){ counts[f.key][v] = (counts[f.key][v] || 0) + 1; }); }
	CARDS.forEach(function(x){
		if(terms.length && !textPass(x, terms, lg, comments)) return;
		var fails = [];
		for(var i = 0; i < act.length && fails.length < 2; i++) if(!facetPass(act[i], x)) fails.push(act[i]);
		if(!fails.length){ out.push(x); FACETS.forEach(function(f){ add(f, x); }); }
		else if(fails.length == 1) add(fails[0], x);
	});
	var s = state.sort, d = state.dir;
	if(s != 'id' || d < 0){
		var key = {id:function(x){ return x.idx; }, level:function(x){ return x.c[LEVEL] === '' ? null : +x.c[LEVEL]; }, power:function(x){ return x.power; }, price:function(x){ return x.price; }, name:function(x){ return x.c[NAME]; }}[s];
		out.sort(function(a, b){
			var va = key(a), vb = key(b);
			if(va == null && vb == null) return a.idx - b.idx;
			if(va == null) return 1; if(vb == null) return -1;
			var r = typeof va == 'string' ? va.localeCompare(vb, 'ja') : (va == vb ? 0 : va < vb ? -1 : 1);
			return r ? r * d : a.idx - b.idx;
		});
	}
	return expandRarity(out);
}

/* ===== 畫面 ===== */
function chipHtml(f, v){
	var on = state.sel[f.key].indexOf(v) != -1, n = counts[f.key][v] || 0;
	var label = f.labelHtml && f.labelHtml[v] ? f.labelHtml[v] : f.labelOf ? f.labelOf(v) : esc(v);
	var cls = 'chip' + (f.colorMode ? ' ' + COLOR_CLASS[v] : '') + (!n && !on ? ' zero' : '');
	return '<label class="' + cls + '"><input type="checkbox" data-f="' + f.key + '" value="' + esc(v) + '"' + (on ? ' checked' : '') + '><span>' + label + ' <span class="n">' + n + '</span></span></label>';
}
function renderFacets(){
	var scrolls = {}; document.querySelectorAll('#facets .chips.scroll').forEach(function(e){ scrolls[e.dataset.f] = e.scrollTop; });
	var html = '<div class="helpbox">每一組：<b>沒選＝不限制</b>，選了＝只要這些。同組任一符合，不同組要同時符合。數字＝符合其他條件、且具有該選項的張數（0 的選項會變淡）。<br>' +
		'<details><summary><b>搜尋框語法</b>（可和下方條件一起用）</summary>' +
		'空格＝且，<code>-字</code>＝排除，<code>"…"</code>＝片語；<code>名:</code> <code>文:</code> <code>ID:</code> <code>註:</code> 指定欄位<br>' +
		'<b>顏色</b> <code>c</code>：w白 r赤 u青 g緑 b黒 c無（也可打 <code>c:赤青</code>）<br>' +
		'　<code>c:r</code> 含赤　<code>c=r</code> 剛好赤　<code>c=ur</code> 剛好青赤　<code>c<=ur</code> 青赤以內　<code>c!=r</code><br>' +
		'<b>時機</b> <code>tm</code>：main／atk／cut，運算子同顏色，例 <code>tm=main</code> 只能主要階段<br>' +
		'<b>數值</b> <code>lv</code> <code>pow</code> <code>lim</code>：<code>= > >= < <=</code>，例 <code>pow>=12000</code><br>' +
		'<code>t:シグニ</code> <code>t:天使</code> 種類／タイプ　<code>s:WX26-P2</code> 商品　<code>l:タマ</code> ルリグ<br>' +
		'<code>is:multi</code> <code>is:mono</code> <code>has:lb</code> <code>is:team</code> <code>is:dissona</code> <code>has:origin</code>（前面加 <code>-</code> 為否定）<br><b>語源</b> <code>語源:克蘇魯</code>（一般關鍵字也會搜語源）</details></div>';
	FACETS.forEach(function(f){
		if(!visible(f)) return;
		var sub = f.ctx ? '<span class="sub">（' + f.ctx + '）</span>' : '';
		var clr = isActive(f) ? '<button data-clear="' + f.key + '">清除</button>' : '';
		html += '<div class="fgroup' + (f.ctx && typesSel().length ? ' ctx' : '') + '"><div class="hd"><h3>' + f.label + sub + '</h3>' + clr + '</div>';
		if(f.range){
			var r = state.range[f.key];
			html += '<div class="range"><input type="number" inputmode="numeric" data-r="' + f.key + '" data-i="0" placeholder="最小" value="' + (r[0] != null ? r[0] : '') + '">〜' +
				'<input type="number" inputmode="numeric" data-r="' + f.key + '" data-i="1" placeholder="最大" value="' + (r[1] != null ? r[1] : '') + '"></div>';
		} else {
			html += '<div class="chips' + (f.scroll ? ' scroll' : '') + '" data-f="' + f.key + '">' + f.values.map(function(v){ return chipHtml(f, v); }).join('') + '</div>';
			if(f.modal){ var md = state.mode[f.key]; html += '<div class="coloropts"><div class="seg small"><span class="seglabel">比對</span><button data-mf="' + f.key + '" data-mode="any" class="' + (md == 'any' ? 'on' : '') + '">任一</button><button data-mf="' + f.key + '" data-mode="all" class="' + (md == 'all' ? 'on' : '') + '">全部</button><button data-mf="' + f.key + '" data-mode="exact" class="' + (md == 'exact' ? 'on' : '') + '">完全一致</button></div></div>' + '<div class="note">' + MODE_HINT[md] + '</div>'; }
		}
		html += '</div>';
	});
	el('facets').innerHTML = html;
	document.querySelectorAll('#facets .chips.scroll').forEach(function(e){ if(scrolls[e.dataset.f]) e.scrollTop = scrolls[e.dataset.f]; });
}
function renderActive(){
	var html = '', n = 0;
	FACETS.forEach(function(f){
		if(!isActive(f)) return;
		var txt;
		if(f.range){ var r = state.range[f.key]; txt = (r[0] != null ? r[0] : '') + '〜' + (r[1] != null ? r[1] : ''); }
		else { var md = f.modal ? state.mode[f.key] : 'any'; txt = state.sel[f.key].map(function(v){ return f.chipText ? f.chipText(v) : esc(v); }).join(md == 'any' ? '／' : '＋') + (md == 'exact' ? ' のみ' : ''); }
		html += '<button class="achip" data-rm="' + f.key + '"><i>' + f.label + '</i><b>' + txt + '</b><span class="x">✕</span></button>'; n++;
	});
	if(n > 1) html += '<button class="achip clearall" id="chipClearAll">全部清除</button>';
	el('activeChips').innerHTML = html;
	var b = el('filterBadge'); b.hidden = !n; b.textContent = n;
}
function banCls(c){
	if(CFG && CFG.restrictOf){ var r = CFG.restrictOf(c); return r == '使用禁止' ? ' banned' : (r == '同時使用制限' ? ' banned2' : ''); }   // ALLSTAR：繭の部屋
	var v = c[BAN]; if(v === '' || v == null) return ''; return parseInt(v, 10) === 0 ? ' banned' : ' banned2';
}
function cardTile(x, i){
	var c = x.c, price = state.sort == 'price' && x.price != null ? '<div class="price">' + x.price.toLocaleString('ja-JP') + ' 円</div>' : '';
	var dn = deckCopies(c);
	return '<button class="card" data-idx="' + i + '"><div class="imgwrap' + banCls(c) + '"><img loading="lazy" decoding="async" src="' + esc(c[SRC]) + '" alt="">' + (dn ? '<span class="inDeck">×' + dn + '</span>' : '') + '</div>' +
		'<div class="cap"><div class="cid">' + esc(c[ID]) + '</div><div class="cname">' + esc(c[NAME]) + '</div>' + price + '</div></button>';
}
var RES = [];
function renderMore(){
	if(shown >= results.length) return;
	var end = Math.min(shown + PAGE_SIZE, results.length), html = '';
	for(var i = shown; i < end; i++) html += cardTile(RES[i], i);
	if(el('grid')) el('grid').insertAdjacentHTML('beforeend', html);
	shown = end;
}
function run(keepScroll){
	RES = compute();
	results = RES.map(function(x){ return x.c; });
	shown = 0;
	if(el('grid')) el('grid').innerHTML = results.length ? '' : '<div class="empty">沒有符合條件的卡片</div>';
	renderMore();
	el('count').textContent = results.length + ' / ' + cardData.length + ' 張' + (state.sel.rarity && state.sel.rarity.length ? '（所選稀有度的各版本）' : '');
	el('count2').textContent = results.length;
	if(el('sort')){ el('sort').value = state.sort; el('dir').textContent = state.dir > 0 ? '↑' : '↓'; }
	renderActive();
	if(el('filterSheet').classList.contains('open')) renderFacets();
	toURL();
	// 分頁連結（搜尋／猜名）帶著目前的條件
	document.querySelectorAll('a[data-nav]').forEach(function(a){ a.href = a.dataset.nav + location.search; });
	if(window.onSearchResults) window.onSearchResults(RES);
	if(!keepScroll) window.scrollTo(0, 0);
}
var timer = null;
function runLater(){ clearTimeout(timer); timer = setTimeout(run, 200); }

function clearFacet(key){ var f = facet(key); if(f.range) state.range[key] = [null, null]; else state.sel[key] = []; if(f.modal) state.mode[key] = 'any'; }
function clearAll(){ FACETS.forEach(function(f){ clearFacet(f.key); }); }

/* ===== 事件 ===== */
el('facets').addEventListener('change', function(e){
	var t = e.target;
	if(t.dataset.f){
		var s = state.sel[t.dataset.f], i = s.indexOf(t.value);
		if(t.checked && i == -1) s.push(t.value);
		if(!t.checked && i != -1) s.splice(i, 1);
		var f = facet(t.dataset.f); s.sort(function(a, b){ return f.values.indexOf(a) - f.values.indexOf(b); });
		run(true);
	} else if(t.dataset.r){
		state.range[t.dataset.r][+t.dataset.i] = t.value === '' ? null : +t.value;
		run(true);
	}
});
el('facets').addEventListener('click', function(e){
	var m = e.target.closest('[data-mode]'), c = e.target.closest('[data-clear]');
	if(m){ state.mode[m.dataset.mf] = m.dataset.mode; run(true); }
	if(c){ clearFacet(c.dataset.clear); run(true); }
});
el('activeChips').addEventListener('click', function(e){
	var b = e.target.closest('.achip'); if(!b) return;
	if(b.id == 'chipClearAll') clearAll(); else clearFacet(b.dataset.rm);
	run();
});
el('clearAll').addEventListener('click', function(){ clearAll(); run(true); });
el('q').addEventListener('input', function(){ state.q = this.value; el('searchbox').classList.toggle('has', !!this.value); runLater(); });
el('q').addEventListener('keydown', function(e){ if(e.key == 'Enter'){ this.blur(); run(); } });
el('clearText').addEventListener('click', function(){ el('q').value = state.q = ''; el('searchbox').classList.remove('has'); run(); });
if(el('sort')) el('sort').addEventListener('change', function(){ state.sort = this.value; state.dir = (this.value == 'price' || this.value == 'power') ? -1 : 1; run(); });
if(el('dir')) el('dir').addEventListener('click', function(){ state.dir = -state.dir; run(); });
if(el('shareBtn')) el('shareBtn').addEventListener('click', function(){
	var b = this;
	(navigator.clipboard ? navigator.clipboard.writeText(location.href) : Promise.reject()).then(function(){ b.textContent = '✓'; }, function(){ prompt('網址', location.href); }).then(function(){ setTimeout(function(){ b.textContent = '🔗'; }, 1200); });
});
el('filterBtn').addEventListener('click', function(){ renderFacets(); openSheet('filterSheet'); });
/* 牌組列收起：點卡＝看詳細；牌組列展開：點卡＝加入牌組，長按＝看詳細 */
(function(){
	var timer = null, fired = false, pressed = null;
	function dockOpen(){ return el('dockPanel').classList.contains('open'); }
	function clear(){ clearTimeout(timer); timer = null; }
	el('grid').addEventListener('pointerdown', function(e){
		var t = e.target.closest('.card'); if(!t || !dockOpen() || e.button === 2) return;
		fired = false; pressed = t; clear();
		timer = setTimeout(function(){ fired = true; showDetail(+t.dataset.idx); }, 1000);
	});
	['pointerup','pointerleave','pointercancel','pointermove'].forEach(function(ev){ el('grid').addEventListener(ev, clear); });
	el('grid').addEventListener('contextmenu', function(e){ if(dockOpen() && e.target.closest('.card')){ e.preventDefault(); } });
	el('grid').addEventListener('click', function(e){
		var t = e.target.closest('.card'); if(!t) return;
		if(fired){ fired = false; return; }
		if(dockOpen()){ var r = deckAdd(results[+t.dataset.idx], null); if(r) toast(r); return; }
		showDetail(+t.dataset.idx);
	});
})();
if(el('sentinel')) new IntersectionObserver(function(en){ if(en[0].isIntersecting) renderMore(); }, {rootMargin: '800px'}).observe(el('sentinel'));

var openStack = [];
function openSheet(id){ var s = el(id); if(!s.classList.contains('open')){ s.classList.add('open'); openStack.push(id); history.pushState({sheet: id}, '', location.href); document.body.style.overflow = 'hidden'; } }
function closeTop(){ var id = openStack.pop(); if(id) el(id).classList.remove('open'); if(!openStack.length) document.body.style.overflow = ''; }
window.addEventListener('popstate', closeTop);
document.querySelectorAll('[data-close]').forEach(function(b){ b.addEventListener('click', function(){ if(openStack.length) history.back(); }); });

function applyLang(){ document.querySelectorAll('#langSeg button').forEach(function(b){ b.classList.toggle('on', b.dataset.lang == lang()); }); }
document.querySelectorAll('#langSeg button').forEach(function(b){ b.addEventListener('click', function(){ localStorage.setItem(LANG_KEY, b.dataset.lang); applyLang(); run(true); }); });
function applyTheme(){ var t = localStorage.getItem(THEME_KEY); if(t) document.documentElement.dataset.theme = t; else delete document.documentElement.dataset.theme; }
el('themeBtn').addEventListener('click', function(){
	var dark = document.documentElement.dataset.theme ? document.documentElement.dataset.theme == 'dark' : matchMedia('(prefers-color-scheme: dark)').matches;
	localStorage.setItem(THEME_KEY, dark ? 'light' : 'dark'); applyTheme();
});
/* ===== card text icons (copied from function.js, paths adjusted) ===== */
function str_to_img(x)
{
	x = x.replace(/【使用条件】/g, "<img class='icon_img' src='../img/icon_txt_terms_use.png'></img>");
	x = x.replace(/【チーム】/g, "<img class='icon_img' src='../img/icon_txt_team.png'></img>");
	x = x.replace(/【ドリームチーム】/g, "<img class='icon_img' src='../img/icon_txt_dreamteam.png'></img>");
	x = x.replace(/【ライフバースト】/g, "<img class='icon_img' src='../img/icon_txt_burst.png'></img>");
	x = x.replace(/【ライズ】/g, "<img class='icon_img' src='../img/icon_txt_rise_01.png'></img>");
	x = x.replace(/《ライズアイコン》/g, "<img class='icon_img' src='../img/icon_txt_rise_02.png'></img>");
	x = x.replace(/\[ライズ\]/g, "<img class='icon_img' src='../img/icon_txt_rise_02.png'></img>");
	x = x.replace(/【ハーモニー】/g, "<img class='icon_img' src='../img/icon_txt_harmony.png'></img>");
	x = x.replace(/《ディソナアイコン》/g, "<img class='icon_img' src='../img/icon_txt_dissona.png'></img>");
	x = x.replace(/\[ダウン\]/g, "<img class='icon_img' src='../img/icon_txt_down.png'></img>");
	x = x.replace(/《ダウン》/g, "<img class='icon_img' src='../img/icon_txt_down.png'></img>");
	x = x.replace(/\[ガード\]/g, "<img class='icon_img' src='../img/icon_guard_mini.png'></img>");
	x = x.replace(/《ガードアイコン》/g, "<img class='icon_img' src='../img/icon_guard_mini.png'></img>");
	x = x.replace(/◎/g, "<img class='icon_img' src='../img/icon_txt_coin.png'></img>");
	x = x.replace(/《コインアイコン》/g, "<img class='icon_img' src='../img/icon_txt_coin.png'></img>");
	x = x.replace(/【絆】/g, "<img class='icon_img' src='../img/icon_txt_kizuna.png'></img>");
	x = x.replace(/【絆起】/g, "<\/td><\/tr><tr\  style=\'background:#FFD9E6\'><td\ colspan=\'2\'><img class='icon_img' src='../img/icon_txt_starting_kizuna.png'></img>");
	x = x.replace(/【絆出】(?!能力)/g, "</td></tr><tr style='background:#FFD9E6'><td colspan='2'><img class='icon_img' src='../img/icon_txt_arrival_kizuna.png'></img>");
	x = x.replace(/【絆自】/g, "<\/td><\/tr><tr\  style=\'background:#FFD9E6\'><td\ colspan=\'2\'><img class='icon_img' src='../img/icon_txt_auto_kizuna.png'></img>");
	x = x.replace(/【絆常】/g, "<\/td><\/tr><tr\  style=\'background:#FFD9E6\'><td\ colspan=\'2\'><img class='icon_img' src='../img/icon_txt_regular_kizuna.png'></img>");
	x = x.replace(/【  】/g, "<img class='icon_img' src='../img/icon_txt_frame_null.png'></img>");
	x = x.replace(/《リコレクトアイコン》/g, "<img class='icon_img' src='../img/icon_txt_recollect.png'></img>");
	x = x.replace(/《相手ターン》/g, "<img class='icon_img' src='../img/icon_txt_opponent_turn.png'></img>");
	x = x.replace(/《自分ターン》/g, "<img class='icon_img' src='../img/icon_txt_my_turn.png'></img>");
	x = x.replace(/《ヘブン》/g, "<img class='icon_img' src='../img/icon_txt_heaven.webp'></img>");
	x = x.replace(/《クロスアイコン》/g, "<img class='icon_img' src='../img/icon_txt_cross.webp'></img>");
	x = x.replace(/【クロス自】/g, "<img class='icon_img' src='../img/icon_txt_auto_cross.webp'></img>");
	x = x.replace(/【出現条件】/g, "<img class='icon_img' src='../img/icon_txt_AppearanceCond.webp'></img>");
	x = x.replace(/【メインフェイズ】/g, "<img class='icon_img' src='../img/icon_txt_phase_main.webp'></img>");
	x = x.replace(/《メインフェイズアイコン》/g, "<img class='icon_img' src='../img/icon_txt_phase_main.webp'></img>");
	x = x.replace(/【歌のカケラ】/g, "<img class='icon_img' src='../img/icon_txt_utanokakera.webp'></img>");

	x = x.replace(/<img class=\'icon_img\' src=\'\.\.\/img\/icon_txt_burst\.png\'><\/img>：/g, "<\/td><\/tr><tr\  style=\'background:#E0E0E0\'><td\ colspan=\'2\'><img class=\'icon_img\' src=\'\.\.\/img\/icon_txt_burst\.png\'><\/img>：");
	x = x.replace(/<img class=\'icon_img\' src=\'\.\.\/img\/icon_txt_utanokakera\.webp\'><\/img>：/g, "<\/td><\/tr><tr\  class=\'priokeBackground\'><td\ colspan=\'2\'><img class=\'icon_img\' src=\'\.\.\/img\/icon_txt_utanokakera\.webp\'><\/img>：");
	x = x.replace(/「歌之碎片」：/g, "<\/td><\/tr><tr\  class=\'priokeBackground\'><td\ colspan=\'2\'>「歌之碎片」：");
	x = x.replace(/「生命爆發」：/g, "<\/td><\/tr><tr\  style=\'background:#E0E0E0\'><td\ colspan=\'2\'>「生命爆發」：");
	
	x = x.replace(/\(ターン1\)/g, "<img class='icon_img' src='../img/icon_txt_turn_01.png'></img>");
	x = x.replace(/\(ターン2\)/g, "<img class='icon_img' src='../img/icon_txt_turn_02.png'></img>");
	x = x.replace(/\(ゲーム1\)/g, "<img class='icon_img' src='../img/icon_txt_game_01.png'></img>");
	x = x.replace(/\(ゲーム2\)/g, "<img class='icon_img' src='../img/icon_txt_game_02.png'></img>");

	x = x.replace(/《ターン1回》/g, "<img class='icon_img' src='../img/icon_txt_turn_01.png'></img>");
	x = x.replace(/《ターン2回》/g, "<img class='icon_img' src='../img/icon_txt_turn_02.png'></img>");
	x = x.replace(/《ゲーム1回》/g, "<img class='icon_img' src='../img/icon_txt_game_01.png'></img>");
	x = x.replace(/《ゲーム2回》/g, "<img class='icon_img' src='../img/icon_txt_game_02.png'></img>");

	x = x.replace(/【チーム起】/g, "<img class='icon_img' src='../img/icon_txt_starting_team.png'></img>");
	x = x.replace(/【チーム常】/g, "<img class='icon_img' src='../img/icon_txt_regular_team.png'></img>");
	x = x.replace(/【チーム出】/g, "<img class='icon_img' src='../img/icon_txt_arrival_team.png'></img>");
	x = x.replace(/【チーム自】/g, "<img class='icon_img' src='../img/icon_txt_auto_team.png'></img>");

	x = x.replace(/【出】/g, "<img class='icon_img' src='../img/icon_txt_arrival.png'></img>");
	x = x.replace(/【自】/g, "<img class='icon_img' src='../img/icon_txt_auto.png'></img>");
	x = x.replace(/【常】/g, "<img class='icon_img' src='../img/icon_txt_regular.png'></img>");
	x = x.replace(/【起】/g, "<img class='icon_img' src='../img/icon_txt_starting.png'></img>");

	x = x.replace(/《赤2》/g, "<img class='icon_img' src='../img/icon_txt_red2.png'></img>");
	x = x.replace(/《赤》/g, "<img class='icon_img' src='../img/icon_txt_red.png'></img>");
	x = x.replace(/【赤】/g, "<img class='icon_img' src='../img/icon_txt_red.png'></img>");
	x = x.replace(/《赤×0》/g, "<img class='icon_img' src='../img/icon_txt_red_00.png'></img>");
	x = x.replace(/《赤×1》/g, "<img class='icon_img' src='../img/icon_txt_red_01.png'></img>");
	x = x.replace(/《赤×2》/g, "<img class='icon_img' src='../img/icon_txt_red_02.png'></img>");
	x = x.replace(/《赤×3》/g, "<img class='icon_img' src='../img/icon_txt_red_03.png'></img>");
	x = x.replace(/\[赤\]/g, "<img class='icon_img' src='../img/icon_txt_red.png'></img>");
	x = x.replace(/\[赤\(0\)\]/g, "<img class='icon_img' src='../img/icon_txt_red_00.png'></img>");
	x = x.replace(/\[赤\(1\)\]/g, "<img class='icon_img' src='../img/icon_txt_red_01.png'></img>");
	x = x.replace(/\[赤\(2\)\]/g, "<img class='icon_img' src='../img/icon_txt_red_02.png'></img>");
	x = x.replace(/\[赤\(3\)\]/g, "<img class='icon_img' src='../img/icon_txt_red_03.png'></img>");
	x = x.replace(/\[赤\(4\)\]/g, "<img class='icon_img' src='../img/icon_txt_red_04.png'></img>");
	x = x.replace(/\[赤\(5\)\]/g, "<img class='icon_img' src='../img/icon_txt_red_05.png'></img>");

	x = x.replace(/《青2》/g, "<img class='icon_img' src='../img/icon_txt_blue2.png'></img>");
	x = x.replace(/《青》/g, "<img class='icon_img' src='../img/icon_txt_blue.png'></img>");
	x = x.replace(/【青】/g, "<img class='icon_img' src='../img/icon_txt_blue.png'></img>");
	x = x.replace(/《青×0》/g, "<img class='icon_img' src='../img/icon_txt_blue_00.png'></img>");
	x = x.replace(/《青×1》/g, "<img class='icon_img' src='../img/icon_txt_blue_01.png'></img>");
	x = x.replace(/《青×2》/g, "<img class='icon_img' src='../img/icon_txt_blue_02.png'></img>");
	x = x.replace(/\[青\]/g, "<img class='icon_img' src='../img/icon_txt_blue.png'></img>");
	x = x.replace(/\[青\(0\)\]/g, "<img class='icon_img' src='../img/icon_txt_blue_00.png'></img>");
	x = x.replace(/\[青\(1\)\]/g, "<img class='icon_img' src='../img/icon_txt_blue_01.png'></img>");
	x = x.replace(/\[青\(2\)\]/g, "<img class='icon_img' src='../img/icon_txt_blue_02.png'></img>");
	x = x.replace(/\[青\(3\)\]/g, "<img class='icon_img' src='../img/icon_txt_blue_03.png'></img>");
	x = x.replace(/\[青\(4\)\]/g, "<img class='icon_img' src='../img/icon_txt_blue_04.png'></img>");
	x = x.replace(/\[青\(5\)\]/g, "<img class='icon_img' src='../img/icon_txt_blue_05.png'></img>");
	
	x = x.replace(/《緑2》/g, "<img class='icon_img' src='../img/icon_txt_green2.png'></img>");
	x = x.replace(/《緑》/g, "<img class='icon_img' src='../img/icon_txt_green.png'></img>");
	x = x.replace(/【緑】/g, "<img class='icon_img' src='../img/icon_txt_green.png'></img>");
	x = x.replace(/《緑×0》/g, "<img class='icon_img' src='../img/icon_txt_green_00.png'></img>");
	x = x.replace(/《緑×1》/g, "<img class='icon_img' src='../img/icon_txt_green_01.png'></img>");
	x = x.replace(/《緑×2》/g, "<img class='icon_img' src='../img/icon_txt_green_02.png'></img>");
	x = x.replace(/\[緑\]/g, "<img class='icon_img' src='../img/icon_txt_green.png'></img>");
	x = x.replace(/\[緑\(0\)\]/g, "<img class='icon_img' src='../img/icon_txt_green_00.png'></img>");
	x = x.replace(/\[緑\(1\)\]/g, "<img class='icon_img' src='../img/icon_txt_green_01.png'></img>");
	x = x.replace(/\[緑\(2\)\]/g, "<img class='icon_img' src='../img/icon_txt_green_02.png'></img>");
	x = x.replace(/\[緑\(3\)\]/g, "<img class='icon_img' src='../img/icon_txt_green_03.png'></img>");
	x = x.replace(/\[緑\(4\)\]/g, "<img class='icon_img' src='../img/icon_txt_green_04.png'></img>");
	x = x.replace(/\[緑\(5\)\]/g, "<img class='icon_img' src='../img/icon_txt_green_05.png'></img>");

	x = x.replace(/《黒2》/g, "<img class='icon_img' src='../img/icon_txt_black2.png'></img>");
	x = x.replace(/《黒》/g, "<img class='icon_img' src='../img/icon_txt_black.png'></img>");
	x = x.replace(/【黒】/g, "<img class='icon_img' src='../img/icon_txt_black.png'></img>");
	x = x.replace(/《黒×0》/g, "<img class='icon_img' src='../img/icon_txt_black_00.png'></img>");
	x = x.replace(/《黒×1》/g, "<img class='icon_img' src='../img/icon_txt_black_01.png'></img>");
	x = x.replace(/《黒×2》/g, "<img class='icon_img' src='../img/icon_txt_black_02.png'></img>");
	x = x.replace(/\[黒\]/g, "<img class='icon_img' src='../img/icon_txt_black.png'></img>");
	x = x.replace(/\[黒\(0\)\]/g, "<img class='icon_img' src='../img/icon_txt_black_00.png'></img>");
	x = x.replace(/\[黒\(1\)\]/g, "<img class='icon_img' src='../img/icon_txt_black_01.png'></img>");
	x = x.replace(/\[黒\(2\)\]/g, "<img class='icon_img' src='../img/icon_txt_black_02.png'></img>");
	x = x.replace(/\[黒\(3\)\]/g, "<img class='icon_img' src='../img/icon_txt_black_03.png'></img>");
	x = x.replace(/\[黒\(4\)\]/g, "<img class='icon_img' src='../img/icon_txt_black_04.png'></img>");
	x = x.replace(/\[黒\(5\)\]/g, "<img class='icon_img' src='../img/icon_txt_black_05.png'></img>");

	x = x.replace(/《白2》/g, "<img class='icon_img' src='../img/icon_txt_white2.png'></img>");
	x = x.replace(/《白》/g, "<img class='icon_img' src='../img/icon_txt_white.png'></img>");
	x = x.replace(/【白】/g, "<img class='icon_img' src='../img/icon_txt_white.png'></img>");
	x = x.replace(/《白×0》/g, "<img class='icon_img' src='../img/icon_txt_white_00.png'></img>");
	x = x.replace(/《白×1》/g, "<img class='icon_img' src='../img/icon_txt_white_01.png'></img>");
	x = x.replace(/《白×2》/g, "<img class='icon_img' src='../img/icon_txt_white_02.png'></img>");
	x = x.replace(/\[白\]/g, "<img class='icon_img' src='../img/icon_txt_white.png'></img>");
	x = x.replace(/\[白\(0\)\]/g, "<img class='icon_img' src='../img/icon_txt_white_00.png'></img>");
	x = x.replace(/\[白\(1\)\]/g, "<img class='icon_img' src='../img/icon_txt_white_01.png'></img>");
	x = x.replace(/\[白\(2\)\]/g, "<img class='icon_img' src='../img/icon_txt_white_02.png'></img>");
	x = x.replace(/\[白\(3\)\]/g, "<img class='icon_img' src='../img/icon_txt_white_03.png'></img>");
	x = x.replace(/\[白\(4\)\]/g, "<img class='icon_img' src='../img/icon_txt_white_04.png'></img>");
	x = x.replace(/\[白\(5\)\]/g, "<img class='icon_img' src='../img/icon_txt_white_05.png'></img>");

	x = x.replace(/《無2》/g, "<img class='icon_img' src='../img/icon_txt_null2.png'></img>");
	x = x.replace(/《無》/g, "<img class='icon_img' src='../img/icon_txt_null.png'></img>");
	x = x.replace(/【無】/g, "<img class='icon_img' src='../img/icon_txt_null.png'></img>");
	x = x.replace(/《無×0》/g, "<img class='icon_img' src='../img/icon_txt_null_00.png'></img>");
	x = x.replace(/《無×1》/g, "<img class='icon_img' src='../img/icon_txt_null_01.png'></img>");
	x = x.replace(/《無×2》/g, "<img class='icon_img' src='../img/icon_txt_null_02.png'></img>");
	x = x.replace(/\[無\]/g, "<img class='icon_img' src='../img/icon_txt_null.png'></img>");
	x = x.replace(/\[無\(0\)\]/g, "<img class='icon_img' src='../img/icon_txt_null_00.png'></img>");
	x = x.replace(/\[無\(1\)\]/g, "<img class='icon_img' src='../img/icon_txt_null_01.png'></img>");
	x = x.replace(/\[無\(2\)\]/g, "<img class='icon_img' src='../img/icon_txt_null_02.png'></img>");
	x = x.replace(/\[無\(3\)\]/g, "<img class='icon_img' src='../img/icon_txt_null_03.png'></img>");
	x = x.replace(/\[無\(4\)\]/g, "<img class='icon_img' src='../img/icon_txt_null_04.png'></img>");
	x = x.replace(/\[無\(5\)\]/g, "<img class='icon_img' src='../img/icon_txt_null_05.png'></img>");

	return x;
}

function showLimit(x){ return (x[LEVEL] == "2" ? "+" : "") + x[LIMIT]; }

function showTiming(x){
	return x.split(",").map(function(t){
		if(lang() == "TW"){
			if(t == "メインフェイズ") return "主要階段";
			if(t == "アタックフェイズ") return "攻擊階段";
			if(t == "スペルカットイン") return "魔法切入";
			return "";
		}
		return t;
	}).join("<br>");
}

function fmtUpdated(){
	try{
		var d = new Date(PRICE_INFO.updated); if(isNaN(d)) return '';
		var p = function(n){ return n < 10 ? '0' + n : '' + n; };
		return d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate()) + ' ' + p(d.getHours()) + ':' + p(d.getMinutes());
	}catch(e){ return ''; }
}

function priceCell(id){
	var info = (typeof PRICE_INFO !== 'undefined' && PRICE_INFO && PRICE_INFO.prices) ? PRICE_INFO.prices[id] : null;
	if(info && info.price != null){
		var t = info.price.toLocaleString('ja-JP') + " 円" + (info.sold_out ? " (在庫なし)" : "");
		return info.url ? '<a href="' + info.url + '" target="_blank" rel="noopener">' + t + '</a>' : t;
	}
	return '<span style="color:#888">―</span>';
}

/* ===== detail: same fields per card type as function.js showInfotable() ===== */
function infoTable(d){
	var rows = [];
	function r(label, v){ rows.push('<tr><th>' + label + '</th><td>' + v + '</td></tr>'); }
	function story(){ if(d[STORY] != "") r("ストーリー", d[STORY]); }
	function team(){ if(d[TEAM] != "") r("チーム", d[TEAM]); }
	var T = d[TYPE];
	r("略号", d[ID]);
	r("カード名", '<a href="https://www.takaratomy.co.jp/products/wixoss/card_list.php?card=card_detail&card_no=' + d[ID] + '" target="_blank" rel="noopener">' + d[NAME] + '</a>');
	var og = originOf(d);
	if(og) rows.push('<tr class="origin"><th>語源</th><td><b>' + esc(og[0]) + '</b>' + (og[1] ? '<br><span class="og">' + esc(og[1]) + '</span>' : '') + '</td></tr>');
	r("カード種類", T);
	if(CFG && CFG.extraRows) rows.push(CFG.extraRows(d));
	if(isPiece(T)){
		story(); r("色", d[COLOR]); r("コスト", d[COST]); r("使用タイミング", showTiming(d[TIMING]));
	} else if(T == "アーツ" || T == "アーツ クラフト"){
		r("色", d[COLOR]); r("コスト", d[COST]); r("使用タイミング", showTiming(d[TIMING]));
	} else if(T == "ルリグ"){
		r("カードタイプ", d[CLASS]); story(); r("色", d[COLOR]); r("レベル", d[LEVEL]); r("リミット", d[LIMIT]);
		if(d[COIN] != "") r("コイン", d[COIN]);
		if(d[NAME] != "未知の巫女 マユ" && d[NAME] != "扉の俯瞰者 ウトゥルス" && d[NAME] != "夢限 -A-") r("グロウコスト", d[COST]);
		team();
	} else if(T == "アシストルリグ"){
		r("カードタイプ", d[CLASS]); story(); r("色", d[COLOR]); r("レベル", d[LEVEL]); r("リミット", showLimit(d));
		r("グロウコスト", d[COST]); team(); r("使用タイミング", showTiming(d[TIMING]));
	} else if(T == "シグニ" || T == "シグニ クラフト" || T == "シグニ レゾナ/クラフト" || T == "レゾナ"){
		r("カードタイプ", d[CLASS]); story(); r("色", d[COLOR]); r("レベル", d[LEVEL]);
		if(d[ID] == "WXDi-P07-050") r("リミット", d[LIMIT]);
		r("パワー", d[POWER]);
		if(d[BAN] != "") rows.push('<tr class="ban"><th>制限カード</th><td>' + parseInt(d[BAN]) + '</td></tr>');
	} else {
		story(); r("色", d[COLOR]); r("コスト", d[COST]);
	}
	var txt = (lang() == "TW" && d[TW_TEXT] != "") ? d[TW_TEXT] : d[JP_TEXT];
	rows.push('<tr><td colspan="2">' + (CFG && CFG.strToImg ? CFG.strToImg(str_to_img(txt)) : str_to_img(txt)) + '</td></tr>');
	return '<table class="info">' + rows.join('') + '</table>';
}

/* ===== 同名卡圖（../js/same_name.js，官方卡片庫所有同名卡的卡號） ===== */
var sameNameMap = null, sameNameExtraImg = {};
function sameNameKey(n){ return String(n).normalize('NFKC').replace(/\s+/g, ' ').trim().replace(/\s*\([^()]*\)$/, '').trim(); }
function sameNameArts(c){
	if(!sameNameMap){
		sameNameMap = {};
		if(typeof SAME_NAME_RAW !== 'undefined') SAME_NAME_RAW.split('\n').forEach(function(l){ var p = l.split('\t'); if(p.length > 1) sameNameMap[p[0]] = p[1].split(','); });
		if(typeof SAME_NAME_EXTRA !== 'undefined') SAME_NAME_EXTRA.forEach(function(x){   // 手動補充（../js/same_name_extra.js）
			var list = sameNameMap[x[0]] || (sameNameMap[x[0]] = []);
			if(list.indexOf(x[1]) == -1){ var at = x[3] ? list.indexOf(x[3]) : -1; if(at >= 0) list.splice(at + 1, 0, x[1]); else list.push(x[1]); }
			sameNameExtraImg[x[1]] = /^https?:/.test(x[2]) ? x[2] : '../' + x[2];
		});
	}
	var list = [{id: c[ID], src: c[SRC]}];
	(sameNameMap[sameNameKey(c[NAME])] || []).forEach(function(id){
		if(id != c[ID]) list.push({id: id, src: sameNameExtraImg[id] || (SAME_NAME_IMG_BASE + id.split('-')[0] + '/' + id + '.jpg')});
	});
	return list;
}

function showDetail(idx){
	currentIdx = idx;
	var d = results[idx];
	el('detailTitle').textContent = d[ID];
	var cm = localStorage.getItem(d[ID] + "_WXcomment") || '';
	el('detailBody').innerHTML =
		'<div class="navrow"><button class="btn" id="prevCard"' + (idx <= 0 ? ' disabled' : '') + '>‹ 上一張</button>' +
		'<span class="note">' + (idx + 1) + ' / ' + results.length + '</span>' +
		'<button class="btn" id="nextCard"' + (idx >= results.length - 1 ? ' disabled' : '') + '>下一張 ›</button></div>' +
		'<img class="detail-img" id="detailImg" src="' + esc(d[SRC]) + '" alt="' + esc(d[ID]) + '">' +
		altArtBlock(d) +
		deckRowHtml() +
		infoTable(d) +
		'<div class="comment"><h3>註解（與 deckeditor 共用，可被關鍵字搜尋）</h3><textarea id="comment">' + esc(cm) + '</textarea>' +
		'<button class="btn" id="saveComment">更新</button></div>';
	el('detailBody').scrollTop = 0;
	wireAltArt(d);
	wireDetailDeck(d);
	el('prevCard').onclick = function(){ if(idx > 0) showDetail(idx - 1); };
	el('nextCard').onclick = function(){ if(idx < results.length - 1) showDetail(idx + 1); };
	el('saveComment').onclick = function(){
		var v = el('comment').value;
		if(v != '') localStorage.setItem(d[ID] + "_WXcomment", v); else localStorage.removeItem(d[ID] + "_WXcomment");
		this.textContent = '已儲存 ✓'; var b = this; setTimeout(function(){ b.textContent = '更新'; }, 1200);
	};
	openSheet('detailSheet');
}

function altArtBlock(d){
	var arts = sameNameArts(d);
	if(arts.length <= 1) return '';
	return '<div class="altart"><button class="btn" id="altArtBtn">🖼 看所有異圖（' + arts.length + ' 張）</button>' +
		'<div class="note" id="altArtNow" hidden></div>' +
		'<div class="altart-grid" id="altArtGrid" hidden>' + arts.map(function(a, k){
			return '<button class="altart-item' + (k == 0 ? ' on' : '') + '" data-src="' + esc(a.src) + '" data-id="' + esc(a.id) + '">' +
				'<img loading="lazy" src="' + esc(a.src) + '" alt="" onerror="this.style.opacity=.3"><span>' + esc(a.id) + '</span></button>';
		}).join('') + '</div></div>';
}
function wireAltArt(d){
	var btn = el('altArtBtn'); if(!btn) return;
	var grid = el('altArtGrid'), now = el('altArtNow'), n = grid.children.length;
	btn.onclick = function(){
		grid.hidden = !grid.hidden;
		btn.textContent = grid.hidden ? '🖼 看所有異圖（' + n + ' 張）' : '收起異圖';
	};
	grid.onclick = function(e){
		var it = e.target.closest('.altart-item'); if(!it) return;
		grid.querySelectorAll('.altart-item').forEach(function(x){ x.classList.toggle('on', x === it); });
		el('detailImg').src = it.dataset.src;
		detailArt = it.dataset.id == d[ID] ? null : it.dataset.id;
		// 略号／カード名連結／価格也跟著換成所選卡圖的卡號
		var artId = it.dataset.id;
		el('detailTitle').textContent = artId;
		el('detailBody').querySelectorAll('table.info tr').forEach(function(tr){
			var th = tr.querySelector('th'), td = tr.querySelector('td');
			if(!th || !td) return;
			var label = th.textContent;
			if(label == '略号') td.textContent = artId;
			else if(label == 'カード名'){ var link = td.querySelector('a'); if(link) link.href = 'https://www.takaratomy.co.jp/products/wixoss/card_list.php?card=card_detail&card_no=' + encodeURIComponent(artId); }
			else if(label.indexOf('価格') == 0) td.innerHTML = priceCell(artId);
		});
		var official = 'https://www.takaratomy.co.jp/products/wixoss/card_list.php?card=card_detail&card_no=' + encodeURIComponent(it.dataset.id);
		now.hidden = it.dataset.id == d[ID];
		now.innerHTML = '上方顯示：' + esc(it.dataset.id) + '　<a href="' + official + '" target="_blank" rel="noopener">官網卡片頁</a>';
		el('detailBody').scrollTo({top: 0, behavior: 'smooth'});
	};
}

/* ===== 組牌（與 ../index.html 共用 localStorage：DeckNameList ＋ 各牌組 Deck Code） ===== */
var DECK_KEY = 'wxsearch_deck', ZONES = ['l','p','a','s'], ZHEAD = {l:'ldeck', p:'pdeck', a:'adeck', s:'sdeck'};
var ZMAX = {l:10, p:2, a:8, s:40}, ZLABEL = {l:'ルリグ', p:'ピース', a:'アーツ', s:'シグニ・スペル'};
var COLOR_RANK = {'白赤緑':1,'赤白青':2,'青白緑':3,'青白黒':4,'緑赤青':5,'黒青緑':6,'白赤':8,'白青':9,'白緑':10,'白黒':11,'赤青':12,'青赤':13,'赤緑':14,'赤黒':15,'青緑':16,'緑黒':17,'黒緑':18,'白':19,'赤':20,'青':21,'緑':22,'黒':23};
var BYID = {}; cardData.forEach(function(c){ BYID[c[ID]] = c; });
var deck = {name:'', dirty:false, l:[], p:[], a:[], s:[]};   // 每項 {c: 卡, art: 異圖卡號或 null}

function zoneOf(c){
	var t = c[TYPE];
	if(t == 'ルリグ' || t == 'アシストルリグ') return 'l';
	if(t == 'ピース' || t == 'ピース リレー') return 'p';
	if(t == 'アーツ') return 'a';
	if(t == 'シグニ' || t == 'スペル') return 's';
	return null;
}
function codeId(e){ return e.art || e.c[ID]; }
function entrySrc(e){ return e.art ? (sameNameExtraImg[e.art] || (typeof SAME_NAME_IMG_BASE !== 'undefined' ? SAME_NAME_IMG_BASE + e.art.split('-')[0] + '/' + e.art + '.jpg' : e.c[SRC])) : e.c[SRC]; }
function deckCopies(c){ var z = zoneOf(c); return z ? deck[z].filter(function(e){ return e.c[ID] == c[ID]; }).length : 0; }
function sortZone(z){
	var a = deck[z];
	if(z == 's'){
		a.sort(function(x, y){
			var cx = x.c, cy = y.c, tx = cx[TYPE] == 'スペル' ? 1 : 0, ty = cy[TYPE] == 'スペル' ? 1 : 0;
			if(tx != ty) return tx - ty;
			if(+cx[LEVEL] != +cy[LEVEL]) return +cx[LEVEL] - +cy[LEVEL];
			var kx = COLOR_RANK[cx[COLOR]] || 0, ky = COLOR_RANK[cy[COLOR]] || 0;
			if(kx != ky) return kx - ky;
			var lx = cx[LB] == '1' ? 0 : 1, ly = cy[LB] == '1' ? 0 : 1;
			if(lx != ly) return lx - ly;
			return cx[ID] < cy[ID] ? -1 : cx[ID] > cy[ID] ? 1 : 0;
		});
	} else if(z == 'l'){
		var order = []; a.forEach(function(e){ if(order.indexOf(e.c[CLASS]) == -1) order.push(e.c[CLASS]); });
		a.sort(function(x, y){ return order.indexOf(x.c[CLASS]) - order.indexOf(y.c[CLASS]) || +x.c[LEVEL] - +y.c[LEVEL]; });
	}
}
// 回傳空字串＝成功，否則是失敗原因
function deckAdd(c, art){
	var z = zoneOf(c);
	if(!z) return '這類卡不能加入牌組';
	if(z == 'l' && (c[ID] == 'WXDi-P13-003B' || c[ID] == 'WXDi-P16-001B')) return '這張卡不能加入牌組';
	if(deck[z].length >= ZMAX[z]) return ZLABEL[z] + '已滿（' + ZMAX[z] + ' 張）';
	if(z == 's'){
		var same = deck.s.filter(function(e){ return e.c[NAME] == c[NAME]; }).length, lim = c[BAN] != '' ? parseInt(c[BAN], 10) : 4;
		if(same >= lim) return '同名卡最多 ' + lim + ' 張';
	} else if(deck[z].some(function(e){ return e.c[ID] == c[ID]; })) return '此區同一張卡只能放 1 張';
	deck[z].push({c: c, art: art && art != c[ID] ? art : null});
	sortZone(z); deckChanged(); return '';
}
function deckRemove(c){
	var z = zoneOf(c); if(!z) return;
	for(var i = deck[z].length - 1; i >= 0; i--) if(deck[z][i].c[ID] == c[ID]){ deck[z].splice(i, 1); deckChanged(); return; }
}
function deckCode(){ return ZONES.map(function(z){ return [ZHEAD[z]].concat(deck[z].map(codeId)).join(','); }).join('\n'); }

/* 卡號 → 牌組項目（卡表沒有的卡號＝同名卡圖，還原成同名的卡並套上該卡圖） */
var idToKey = null;
function resolveEntry(id){
	if(BYID[id]) return {c: BYID[id], art: null};
	if(!idToKey){
		sameNameArts(cardData[0]);   // 建立 sameNameMap
		idToKey = {}; Object.keys(sameNameMap).forEach(function(k){ sameNameMap[k].forEach(function(i){ idToKey[i] = k; }); });
	}
	var key = idToKey[id]; if(!key) return null;
	var diva = /^(WXDi|WX2\d|WDi|SPDi|PR-Di)/, first = null;
	for(var i = 0; i < cardData.length; i++){
		if(sameNameKey(cardData[i][NAME]) != key) continue;
		if(diva.test(cardData[i][ID]) == diva.test(id)) return {c: cardData[i], art: id};
		if(!first) first = cardData[i];
	}
	return first ? {c: first, art: id} : null;
}
function loadCode(code){
	var lines = String(code || '').split('\n'), rows = {};
	lines.forEach(function(ln){ var p = ln.trim().split(','); rows[p[0]] = p.slice(1); });
	ZONES.forEach(function(z){
		deck[z] = (rows[ZHEAD[z]] || []).map(function(id){ return resolveEntry(id.trim()); }).filter(Boolean);
	});
}

/* 與 index.html 共用的牌組清單 */
function readNames(){
	var raw = localStorage.getItem('DeckNameList'); if(!raw) return [];
	try { var j = JSON.parse(raw); if(Array.isArray(j)) return j; } catch(e){}
	return raw.split(',').filter(Boolean);
}
function writeNames(a){ localStorage.setItem('DeckNameList', JSON.stringify(a)); }
function persistDeck(){ try { localStorage.setItem(DECK_KEY, JSON.stringify({name: deck.name, dirty: deck.dirty, code: deckCode()})); } catch(e){} }
function toast(msg){
	var t = el('toast'); t.textContent = msg; t.classList.add('show');
	clearTimeout(toast.t); toast.t = setTimeout(function(){ t.classList.remove('show'); }, 1600);
}
function deckChanged(){ deck.dirty = true; persistDeck(); renderDock(); refreshBadges(); refreshDetailDeck(); }

function refreshBadges(){
	document.querySelectorAll('#grid .card').forEach(function(t){
		var c = results[+t.dataset.idx]; if(!c) return;
		var n = deckCopies(c), b = t.querySelector('.inDeck');
		if(n){ if(!b){ b = document.createElement('span'); b.className = 'inDeck'; t.querySelector('.imgwrap').appendChild(b); } b.textContent = '×' + n; }
		else if(b) b.remove();
	});
}

function renderDock(){
	var counts = ZONES.map(function(z){ return deck[z].length; });
	el('dockName').textContent = (deck.name || '（未命名）') + (deck.dirty ? ' *' : '');
	el('dockCounts').textContent = 'L' + counts[0] + ' P' + counts[1] + ' A' + counts[2] + ' S' + counts[3] + '/40';
	if(!el('dockPanel').classList.contains('open')) return;
	var names = readNames(), opt = '<option value="">（目前工作中的牌組）</option>' + names.map(function(n){ return '<option value="' + esc(n) + '"' + (n == deck.name ? ' selected' : '') + '>' + esc(n) + '</option>'; }).join('');
	el('deckSel').innerHTML = opt;
	var html = '<div class="note" style="margin:0 0 4px">點上方卡庫的卡＝加入牌組，長按＝看詳細；長按（電腦：右鍵）牌組裡的卡圖可換卡圖</div>';
	ZONES.forEach(function(z){
		var groups = [];
		deck[z].forEach(function(e){ var k = codeId(e), g = groups[groups.length - 1]; if(g && g.k == k) g.n++; else groups.push({k: k, e: e, n: 1}); });
		html += '<div class="dzone"><h4>' + ZLABEL[z] + ' <span>' + deck[z].length + ' / ' + ZMAX[z] + '</span></h4><div class="dgrid">' +
			(groups.length ? groups.map(function(g){
				return '<div class="dcard"><img loading="lazy" src="' + esc(entrySrc(g.e)) + '" alt="" data-id="' + esc(g.e.c[ID]) + '" data-key="' + esc(g.k) + '">' +
					(g.n > 1 ? '<span class="inDeck">×' + g.n + '</span>' : '') +
					'<div class="dbtn"><button data-dm="' + esc(g.e.c[ID]) + '">−</button><button data-dp="' + esc(g.e.c[ID]) + '" data-art="' + esc(g.e.art || '') + '">＋</button></div></div>';
			}).join('') : '<div class="note">尚無卡片</div>') + '</div></div>';
	});
	el('dockBody').innerHTML = html;
}
function setDockOpen(open){
	el('dockPanel').classList.toggle('open', open);
	el('dockArrow').textContent = open ? '▼' : '▲';
	document.body.classList.toggle('dockOpen', open);
	if(open) renderDock();
}
el('dockBar').addEventListener('click', function(){ setDockOpen(!el('dockPanel').classList.contains('open')); });
el('dockBody').addEventListener('click', function(e){
	var m = e.target.closest('[data-dm]'), p = e.target.closest('[data-dp]'), c;
	if(m){ c = BYID[m.dataset.dm]; if(c) deckRemove(c); }
	else if(p){ c = BYID[p.dataset.dp]; if(c){ var r = deckAdd(c, p.dataset.art || null); if(r) toast(r); } }
	else if(e.target.tagName == 'IMG'){ var cc = BYID[e.target.dataset.id], i = results.indexOf(cc); if(cc && i != -1) showDetail(i); else if(cc) toast('此卡不在目前搜尋結果中'); }
});
function confirmDiscard(){ return !deck.dirty || (deck.l.length + deck.p.length + deck.a.length + deck.s.length == 0) || confirm('目前牌組有未儲存的變更，要放棄嗎？'); }
el('deckSel').addEventListener('change', function(){
	var n = this.value;
	if(!n){ renderDock(); return; }
	if(!confirmDiscard()){ renderDock(); return; }
	loadCode(localStorage.getItem(n) || ''); deck.name = n; deck.dirty = false; persistDeck(); renderDock(); refreshBadges(); refreshDetailDeck();
});
function saveAs(name){
	if(!name){ toast('請輸入牌組名稱'); return; }
	if(/_WXcomment|_HOLOcomment|_NAcomment/.test(name)){ toast('名稱不可用'); return; }
	var names = readNames(), exist = names.indexOf(name) != -1;
	if(exist && name != deck.name && !confirm('已有同名牌組，要覆蓋嗎？')) return;
	localStorage.setItem(name, deckCode());
	if(!exist){ names.push(name); writeNames(names); }
	deck.name = name; deck.dirty = false; persistDeck(); renderDock(); toast('已儲存「' + name + '」（index.html 也看得到）');
}
el('deckSave').addEventListener('click', function(){ if(deck.name) saveAs(deck.name); else { var n = prompt('牌組名稱'); if(n) saveAs(n.trim()); } });
el('deckSaveAs').addEventListener('click', function(){ var n = prompt('另存為（牌組名稱）', deck.name); if(n) saveAs(n.trim()); });
el('deckClear').addEventListener('click', function(){ if(!confirm('清空目前牌組？（不會刪除已儲存的牌組）')) return; ZONES.forEach(function(z){ deck[z] = []; }); deck.name = ''; deck.dirty = false; persistDeck(); renderDock(); refreshBadges(); refreshDetailDeck(); });
if(el('deckDelete')) el('deckDelete').addEventListener('click', function(){   // 刪除已儲存的牌組（與 deckeditor 主頁共用）
	var n = el('deckSel').value || deck.name, names = readNames();
	if(!n || names.indexOf(n) == -1){ toast('請先在上方選擇要刪除的已儲存牌組'); return; }
	if(!confirm('刪除已儲存的牌組「' + n + '」？\n（deckeditor 主頁也會一起刪除，無法復原）')) return;
	localStorage.removeItem((typeof GAME !== 'undefined' && GAME.codeKey) ? GAME.codeKey(n) : n);
	writeNames(names.filter(function(x){ return x != n; }));
	if(deck.name == n){ deck.name = ''; deck.dirty = ZONES.some(function(z){ return deck[z].length; }); persistDeck(); }
	renderDock(); toast('已刪除「' + n + '」');
});
el('deckCopy').addEventListener('click', function(){
	el('codeText').value = deckCode();
	el('codeCopy').textContent = '複製';
	openSheet('codeSheet');
});
el('codeCopy').addEventListener('click', function(){
	var t = el('codeText'), b = this; t.select();
	(navigator.clipboard ? navigator.clipboard.writeText(t.value) : Promise.reject()).then(function(){ b.textContent = '已複製 ✓'; }, function(){ try { document.execCommand('copy'); b.textContent = '已複製 ✓'; } catch(e){ toast('請手動複製'); } });
});
el('deckImport').addEventListener('click', function(){
	var code = prompt('貼上 Deck Code'); if(!code) return;
	if(!confirmDiscard()) return;
	loadCode(code.replace(/\\n/g, '\n')); deck.name = ''; deck.dirty = true; persistDeck(); renderDock(); refreshBadges(); refreshDetailDeck();
});
(function restoreDeck(){
	try { var s = JSON.parse(localStorage.getItem(DECK_KEY) || 'null'); if(s){ loadCode(s.code); deck.name = s.name || ''; deck.dirty = !!s.dirty; } } catch(e){}
	renderDock();
})();


/* 長按（或右鍵）牌組裡的卡 → 換卡圖 */
var artPick = null;   // {c, key}  key＝目前這組的 codeId
function openArtPick(c, key){
	var arts = sameNameArts(c);
	if(arts.length <= 1){ toast('這張卡沒有其他卡圖'); return; }
	artPick = {c: c, key: key};
	el('artPickTitle').textContent = c[NAME];
	var n = ZONES.reduce(function(t, z){ return t + deck[z].filter(function(e){ return e.c[ID] == c[ID] && codeId(e) == key; }).length; }, 0);
	el('artPickAll').parentNode.hidden = n < 2;
	el('artPickAll').checked = false;
	el('artPickGrid').innerHTML = arts.map(function(a){
		return '<button class="altart-item' + (a.id == key ? ' on' : '') + '" data-id="' + esc(a.id) + '"><img loading="lazy" src="' + esc(a.src) + '" alt="" onerror="this.style.opacity=.3"><span>' + esc(a.id) + '</span></button>';
	}).join('');
	openSheet('artSheet');
}
el('artPickGrid').addEventListener('click', function(e){
	var it = e.target.closest('.altart-item'); if(!it || !artPick) return;
	var id = it.dataset.id, c = artPick.c, key = artPick.key, all = el('artPickAll').checked, done = 0;
	ZONES.forEach(function(z){
		deck[z].forEach(function(en){
			if(en.c[ID] != c[ID] || codeId(en) != key) return;
			if(done && !all) return;
			en.art = id == c[ID] ? null : id; done++;
		});
	});
	if(done) deckChanged();
	if(openStack.length) history.back();
	toast('已更換卡圖' + (done > 1 ? '（' + done + ' 張）' : ''));
});
(function(){
	var timer = null, fired = false;
	function clear(){ clearTimeout(timer); timer = null; }
	function start(img){ fired = false; clear(); timer = setTimeout(function(){ fired = true; var c = BYID[img.dataset.id]; if(c) openArtPick(c, img.dataset.key); }, 1000); }
	el('dockBody').addEventListener('pointerdown', function(e){ var img = e.target.closest('.dcard img'); if(img && e.button !== 2) start(img); });
	['pointerup','pointerleave','pointercancel','pointermove'].forEach(function(ev){ el('dockBody').addEventListener(ev, clear); });
	el('dockBody').addEventListener('contextmenu', function(e){
		var img = e.target.closest('.dcard img'); if(!img) return;
		e.preventDefault(); clear(); fired = true; var c = BYID[img.dataset.id]; if(c) openArtPick(c, img.dataset.key);
	});
	el('dockBody').addEventListener('click', function(e){ if(fired && e.target.closest('.dcard img')){ e.stopImmediatePropagation(); e.preventDefault(); fired = false; } }, true);
})();

/* 詳情頁的加入／移除 */
var detailArt = null, detailCard = null;
function deckRowHtml(){ return '<div class="deckrow"><button class="btn" id="dkMinus">－</button><span id="dkInfo"></span><button class="btn primary" id="dkPlus">＋ 加入牌組</button></div>'; }
function refreshDetailDeck(){
	if(!detailCard || !el('dkInfo')) return;
	var z = zoneOf(detailCard);
	el('dkInfo').textContent = z ? '牌組內 ' + deckCopies(detailCard) + ' 張（' + ZLABEL[z] + ' ' + deck[z].length + '/' + ZMAX[z] + '）' : '此類卡不能加入牌組';
}
function wireDetailDeck(d){
	detailCard = d; detailArt = null;
	if(!el('dkPlus')) return;
	el('dkPlus').onclick = function(){ var r = deckAdd(d, detailArt); if(r) toast(r); };
	el('dkMinus').onclick = function(){ deckRemove(d); };
	refreshDetailDeck();
}

window.__proto = {state: state, compute: compute, run: run, parseQuery: parseQuery, deck: deck, deckAdd: deckAdd, deckRemove: deckRemove, deckCode: deckCode, loadCode: loadCode, saveAs: saveAs, readNames: readNames};

/* ===== 安裝 App / service worker ===== */
var deferredPrompt = null;
// 安裝 App：瀏覽器支援時直接跳出安裝視窗；不支援（iPhone Safari 等）或已被關過時，顯示手動安裝步驟
(function(){
  var btn = el('installBtn'); if(!btn) return;
  var standalone = (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) || window.navigator.standalone === true;
  var manual = !!(btn.closest && btn.closest('.row0'));  // 猜名測驗頁沒有 row0：維持原本「瀏覽器可安裝時才顯示」
  if(standalone){ btn.hidden = true; return; }
  if(!manual) btn.hidden = true;
  window.addEventListener('beforeinstallprompt', function(e){ e.preventDefault(); deferredPrompt = e; if(!manual) btn.hidden = false; });
  window.addEventListener('appinstalled', function(){ deferredPrompt = null; btn.hidden = true; });
  btn.addEventListener('click', function(){
    if(deferredPrompt){
      var p = deferredPrompt; deferredPrompt = null; p.prompt();
      if(!manual) btn.hidden = true;
      if(p.userChoice) p.userChoice.then(function(r){ if(r && r.outcome == 'accepted') btn.hidden = true; });
      return;
    }
    if(manual) showInstallHelp();
  });
  function showInstallHelp(){
    var ua = navigator.userAgent;
    var ios = /iPad|iPhone|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1);
    var android = /Android/.test(ua);
    var steps, note = '';
    if(ios){
      steps = ['用 Safari 開啟這一頁', '點下方工具列的「分享」按鈕（方框加向上箭頭）', '往下找到「加入主畫面」，再點「新增」'];
      note = 'iOS 16.4 以上的 Chrome／Edge 也可從分享選單加入主畫面。';
    } else if(android){
      steps = ['用 Chrome 開啟這一頁', '點右上角的「⋮」選單', '選「安裝應用程式」或「加到主畫面」，再點「安裝」'];
      note = '若選單裡沒有這個選項，可能已經安裝過了，請到手機主畫面或應用程式列表找。';
    } else {
      steps = ['用 Chrome 或 Edge 開啟這一頁', '點網址列右側的「安裝」圖示', '或從右上角選單選「投放、儲存及分享」→「安裝網頁應用程式」（Edge：「應用程式」→「安裝此網站為應用程式」）'];
      note = 'macOS Safari 可用選單「檔案」→「加入 Dock」。';
    }
    var box = el('installHelp');
    if(!box){
      box = document.createElement('div'); box.id = 'installHelp';
      box.addEventListener('click', function(e){ if(e.target === box || e.target.className == 'close') box.hidden = true; });
      document.body.appendChild(box);
    }
    box.innerHTML = '<div class="box" role="dialog" aria-label="安裝 App"><h3>安裝 App</h3><ol>' +
      steps.map(function(s){ return '<li>' + s + '</li>'; }).join('') + '</ol>' +
      (note ? '<p>' + note + '</p>' : '') + '<button class="close" type="button">知道了</button></div>';
    box.hidden = false;
  }
})();
if('serviceWorker' in navigator) window.addEventListener('load', function(){ navigator.serviceWorker.register('sw.js'); });
fromURL(); el('q').value = state.q; el('searchbox').classList.toggle('has', !!state.q);
applyTheme(); applyLang(); run();
})();

/* ===== 卡片詳細：左右滑切換上一張／下一張（手機） ===== */
(function(){
	var body = document.getElementById('detailBody'); if(!body) return;
	var sx = 0, sy = 0, st = 0, track = false;
	function scrollsSideways(node){   // 從手指位置往上找：有可以左右捲動的區塊（例如異圖列）就交給它，不切換卡片
		for(; node && node !== body; node = node.parentElement){
			if(node.scrollWidth > node.clientWidth + 1){ var ox = getComputedStyle(node).overflowX; if(ox == 'auto' || ox == 'scroll') return true; }
		}
		return false;
	}
	body.addEventListener('touchstart', function(e){
		track = e.touches.length == 1 && !e.target.closest('input, textarea, select') && !scrollsSideways(e.target);
		if(!track) return;
		sx = e.touches[0].clientX; sy = e.touches[0].clientY; st = Date.now();
	}, {passive: true});
	body.addEventListener('touchmove', function(e){ if(track && e.touches.length > 1) track = false; }, {passive: true});
	body.addEventListener('touchend', function(e){
		if(!track) return; track = false;
		var t = e.changedTouches[0], dx = t.clientX - sx, dy = t.clientY - sy;
		if(Math.abs(dx) < 60 || Math.abs(dx) < Math.abs(dy) * 1.5 || Date.now() - st > 800) return;   // 要夠長、夠水平、夠快
		var b = document.getElementById(dx < 0 ? 'nextCard' : 'prevCard');   // 往左滑＝下一張、往右滑＝上一張
		if(b && !b.disabled) b.click();
	}, {passive: true});
})();

/* ===== 卡圖讀取失敗自動重試（手機快速捲動時，官網圖片偶爾會載入失敗） =====
 * 只處理搜尋結果的卡圖與詳細頁大圖：失敗後隔 1.5／4／8 秒重試；仍失敗就等它下次捲回畫面時再試。 */
(function(){
	var DELAYS = [1500, 4000, 8000];
	function target(img){ return img && img.tagName === 'IMG' && img.closest && (img.closest('#grid') || img.id === 'detailImg'); }
	function withRetry(url, n){
		if(/^data:/.test(url)) return url;
		var base = url.replace(/([?&])_r=\d+(&|$)/, function(m, a, b){ return b ? a : ''; });
		return base + (base.indexOf('?') == -1 ? '?' : '&') + '_r=' + n;
	}
	var io = ('IntersectionObserver' in window) ? new IntersectionObserver(function(en){
		en.forEach(function(e){
			if(!e.isIntersecting) return;
			io.unobserve(e.target);
			var img = e.target; img._retryN = 0;
			img.setAttribute('src', withRetry(img._retryOrig || img.getAttribute('src'), Date.now() % 100000));
		});
	}, {rootMargin: '200px'}) : null;
	document.addEventListener('error', function(e){
		var img = e.target;
		if(!target(img)) return;
		var failed = img.getAttribute('src') || '';
		if(!failed) return;   // 取消讀取（src 被拿掉）不算失敗
		setTimeout(function(){
			if(!img.isConnected || (img.getAttribute('src') || '') !== failed) return;   // 已換成別的圖（例如縮圖改原圖、切換到下一張）就不管
			var n = img._retryN || 0;
			if(!img._retryOrig) img._retryOrig = failed;
			if(n < DELAYS.length){
				img._retryN = n + 1;
				setTimeout(function(){
					if(img.isConnected && (img.getAttribute('src') || '') === failed) img.setAttribute('src', withRetry(img._retryOrig, n + 1));
				}, DELAYS[n]);
			} else if(io){ io.observe(img); }
		}, 0);
	}, true);
	document.addEventListener('load', function(e){ var img = e.target; if(target(img)){ img._retryN = 0; img._retryOrig = null; } }, true);
})();

/* ===== 卡圖依捲動位置優先讀取 =====
 * 搜尋結果的卡圖先不給 src，進入畫面（上下各預留 300px）才開始讀；
 * 快速捲過、還沒讀完就離開畫面的卡圖會取消讀取，讓頻寬留給目前看得到的卡。 */
(function(){
	var grid = document.getElementById('grid');
	if(!grid || !('IntersectionObserver' in window) || !('MutationObserver' in window)) return;
	var io = new IntersectionObserver(function(entries){
		entries.forEach(function(e){
			var img = e.target, want = img.getAttribute('data-src');
			if(e.isIntersecting){
				if(want){ img.setAttribute('src', want); img.removeAttribute('data-src'); }
			} else if(!img.complete && img.getAttribute('src')){   // 還沒讀完就捲走：取消，回到畫面時再讀
				img.setAttribute('data-src', img.getAttribute('src'));
				img.removeAttribute('src');
			}
		});
	}, {rootMargin: '300px 0px'});
	function adopt(img){
		if(img.__vis) return; img.__vis = true;
		var s = img.getAttribute('src');
		if(s){ img.setAttribute('data-src', s); img.removeAttribute('src'); }
		io.observe(img);
	}
	function scan(node){
		if(node.nodeType != 1) return;
		if(node.tagName == 'IMG') adopt(node);
		else node.querySelectorAll('img').forEach(adopt);
	}
	scan(grid);
	new MutationObserver(function(ms){
		ms.forEach(function(m){
			m.addedNodes.forEach(scan);
			m.removedNodes.forEach(function(n){ if(n.nodeType == 1) (n.tagName == 'IMG' ? [n] : n.querySelectorAll('img')).forEach(function(i){ io.unobserve(i); }); });
		});
	}).observe(grid, {childList: true, subtree: true});
})();
