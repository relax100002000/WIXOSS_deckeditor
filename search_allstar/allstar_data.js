/* WIXOSS ALLSTAR カード検索：資料準備（在 ../search/app.js 之前載入）
 * ALLSTAR = 全部卡：../js/card_info_allstar.js（無印・キー）＋ ../js/card_info.js（DIVA）
 * DIVA 卡排序、SP/PR 重複卡的刪除規則與 index_allstar.html 相同（該段由 allstar/build_index_allstar.py 產生；
 * 若那邊的規則改了，這裡要一起改）。
 * 最後設定 window.WX_SEARCH_CFG，讓 app.js 切換成 ALLSTAR 模式。 */
'use strict';
(function(){
	/* ---- DIVA 部分依發售日排序（js/release_dates.js）：補充包／構築依発売日（同日補充包在前）→ SP → PR-Di ---- */
	var RD = (typeof releaseDates !== 'undefined') ? releaseDates : {};
	var codes = Object.keys(RD).sort(function(a, b){ return b.length - a.length; });
	var SP_ORDER = ['SPDi01-', 'SP38-', 'SPDi43-', 'SPDi47-'];
	function productOfId(id){ for(var k = 0; k < codes.length; k++) if(id.indexOf(codes[k] + '-') === 0) return codes[k]; return ''; }
	function isDeckCode(code){ return /-C?D\d/.test(code); }
	function sortKey(id){
		if(id.indexOf('PR-') === 0) return '3';
		for(var k = 0; k < SP_ORDER.length; k++) if(id.indexOf(SP_ORDER[k]) === 0) return '2' + k;
		if(/^SP/.test(id)) return '29';
		var code = productOfId(id);
		return '0' + (RD[code] || '9999') + (isDeckCode(code) ? '1' : '0') + code;
	}
	cardData = cardData.map(function(c, i){ return {c: c, k: sortKey(c[0]), i: i}; })
		.sort(function(a, b){ return a.k < b.k ? -1 : a.k > b.k ? 1 : a.i - b.i; })
		.map(function(x){ return x.c; });
	var hasAllstar = typeof cardDataAllstar !== 'undefined';
	if(hasAllstar) cardData = cardDataAllstar.concat(cardData);   // 無印 → キー → DIVA

	var droppedPrints = {};
	/* ---- SP／PR 重複卡（與正常補充包／構築卡重複 → 刪 SP/PR；SP/PR 彼此重複只留一張，SP 優先） ---- */
	(function(){
		function isPromo(id){ return /^(PR-|SP)/.test(id); }
		function nfkc(s){ s = String(s); return s.normalize ? s.normalize('NFKC') : s; }
		function nameKey(c){
			var n = String(c[2]);
			if(isPromo(c[0]) && /[)）]\s*$/.test(n) && !/^SPDi47-/.test(c[0])){
				var d = 0, t = n.replace(/\s+$/, '');
				for(var k = t.length - 1; k > 0; k--){
					var ch = t.charAt(k);
					if(ch === ')' || ch === '）') d++;
					else if((ch === '(' || ch === '（') && --d === 0){ n = t.slice(0, k); break; }
				}
			}
			return nfkc(n).replace(/\s+/g, '');
		}
		function textKey(c){
			var t = nfkc(c[16]).replace(/<br>/g, ''), prev;
			do { prev = t; t = t.replace(/\([^()]*\)/g, ''); } while(t !== prev);
			return t.replace(/\[([^\]]*)\]/g, '《$1》').replace(/\s+/g, '');
		}
		function key(c){ return nameKey(c) + '|' + c[4] + '|' + textKey(c); }
		function isLv0(c){ return c[4] === 'ルリグ' && String(c[7]) === '0'; }
		function isLrig(c){ return c[4] === 'ルリグ'; }
		function lrigKey(c){
			var cost = isLv0(c) ? '' : nfkc(c[8]).replace(/\s+/g, '');
			return 'LRIG|' + [c[5], c[6], c[7], c[9], nfkc(c[11]), nfkc(c[14]), cost, textKey(c)].join('|');
		}
		function promoKey(c){ return isLrig(c) ? lrigKey(c) : key(c); }
		var regular = {}, all = cardData;
		cardData.forEach(function(c){ if(!isPromo(c[0])){ regular[key(c)] = 1; if(isLrig(c)) regular[lrigKey(c)] = 1; } });
		cardData = cardData.filter(function(c){ return !isPromo(c[0]) || !regular[promoKey(c)]; });
		var spKeys = {}, seen = {};
		cardData.forEach(function(c){ if(/^SP/.test(c[0])) spKeys[promoKey(c)] = 1; });
		cardData = cardData.filter(function(c){
			if(!isPromo(c[0])) return true;
			var k = promoKey(c);
			if(/^PR-/.test(c[0]) && spKeys[k]) return false;
			if(seen[k]) return false;
			seen[k] = 1; return true;
		});
		/* 被刪掉的 SP/PR 重複卡記到留下來的那張（搜尋頁勾「稀有度」時當作該卡的其他版本列出）：留下的卡號 → [[卡號, 卡圖, 稀有度], ...] */
		var keptBy = {}, kept = {};
		cardData.forEach(function(c){ kept[c[0]] = 1; if(!isPromo(c[0])){ if(!keptBy[key(c)]) keptBy[key(c)] = c[0]; if(isLrig(c) && !keptBy[lrigKey(c)]) keptBy[lrigKey(c)] = c[0]; } });
		cardData.forEach(function(c){ if(isPromo(c[0]) && !keptBy[promoKey(c)]) keptBy[promoKey(c)] = c[0]; });
		all.forEach(function(c){
			if(kept[c[0]]) return;
			var owner = keptBy[promoKey(c)];
			if(owner) (droppedPrints[owner] = droppedPrints[owner] || []).push([c[0], c[1], c[3]]);
		});
	})();

	/* ---- 商品：ALLSTAR 商品（SP 每世代合成一項）＋ DIVA ---- */
	var prods = (typeof allstarProducts !== 'undefined') ? allstarProducts : [];
	var setOfId = {}, eraOfId = {}, asSets = [], seenSet = {};
	function cleanName(p){
		var nm = String(p.name || '').replace(/ウィクロスTCG\s*/g, '').replace(/\s*〔[^〕]*〕\s*/g, ' ').replace(/&amp;/g, '&')
			.trim().replace(/\s+/g, ' ').trim().replace(/^[（(]([^()（）]*)[)）]$/, '$1');
		if(nm.indexOf(p.no + ' ') === 0) nm = nm.slice(p.no.length + 1);
		return nm.replace(/^[（(]([^()（）]*)[)）]$/, '$1');
	}
	prods.forEach(function(p){
		var no = /^SP-/.test(p.no) ? 'SP' : /^SPK-/.test(p.no) ? 'SPK' : p.no;
		var nm = (no == 'SP' || no == 'SPK') ? 'SPカード（' + (p.era || '無印') + '）' : cleanName(p);
		if(!seenSet[no]){ seenSet[no] = 1; asSets.push([no, nm]); }
		p.ids.forEach(function(id){ setOfId[id] = no; eraOfId[id] = p.era || '無印'; });
	});
	function setKey(id){
		if(setOfId[id]) return setOfId[id];
		if(id.indexOf('PR-') == 0) return 'PR-Di';
		if(id.indexOf('SP') == 0) return 'SPDi';
		return id.split('-').slice(0, 2).join('-');
	}
	function sets(divaSets){
		// DIVA：舊→新（app.js 的清單是新→舊），再 SP、PR
		var main = divaSets.filter(function(s){ return s[0] != 'SP' && s[0] != 'PR-Di'; }).reverse();
		return asSets.concat(main, [['SPDi', 'SPカード（DIVA）'], ['PR-Di', 'PRカード（DIVA）']]);
	}

	/* ---- タイプ：精（無印／キー）＋奏（DIVA）；「精武：アーム/ウェポン」→兩個、獸→獣 ---- */
	function classParts(cls){
		var parts = String(cls || '').replace(/獸/g, '獣').split(/[\/\n]/), out = [], prefix = '';
		for(var k = 0; k < parts.length; k++){
			var t = parts[k].replace(/\s+/g, '');
			if(!t) continue;
			var m = t.match(/^(.+?)：(.+)$/);
			if(m){ prefix = m[1]; out.push(t); }
			else if(prefix && !/^(精|奏)/.test(t)) out.push(prefix + '：' + t);
			else out.push(t);
		}
		return out;
	}
	var CLASS_ORDER = ['精像', '精武', '精羅', '精械', '精生', '精元'];
	function classOrder(divaOrder, all){
		var sei = all.filter(function(v){ return /^精/.test(v); }).sort(function(a, b){
			var ra = CLASS_ORDER.indexOf(a.split('：')[0]), rb = CLASS_ORDER.indexOf(b.split('：')[0]);
			return (ra - rb) || (a < b ? -1 : a > b ? 1 : 0);
		});
		var rest = all.filter(function(v){ return !/^精/.test(v); });
		return sei.concat(divaOrder.filter(function(v){ return rest.indexOf(v) != -1; }), rest.filter(function(v){ return divaOrder.indexOf(v) == -1; }));
	}

	/* ---- 繭の部屋（js/allstar_restriction.js） ---- */
	function asNorm(n){ n = String(n || ''); if(n.normalize) n = n.normalize('NFKC'); return n.replace(/\s+/g, '').replace(/[《》]/g, ''); }
	var R = (typeof allstarRestriction !== 'undefined') ? allstarRestriction : {banned: [], concurrent: []};
	var banned = {}, conc = {};
	R.banned.forEach(function(n){ banned[asNorm(n)] = 1; });
	R.concurrent.forEach(function(rule, r){ rule.groups.forEach(function(g){ g.forEach(function(n){ (conc[asNorm(n)] = conc[asNorm(n)] || []).push(r); }); }); });
	function restrictOf(c){ var k = asNorm(c[2]); return banned[k] ? '使用禁止' : conc[k] ? '同時使用制限' : '制限なし'; }
	function extraRows(d){
		var h = '';
		if(d[14] && /限定$/.test(d[14]) && d[4] != 'ルリグ' && d[4] != 'アシストルリグ') h += '<tr><th>限定条件</th><td>' + d[14] + '</td></tr>';
		var k = asNorm(d[2]);
		if(banned[k]) h += '<tr class="ban"><th>繭の部屋</th><td>使用禁止カード</td></tr>';
		if(conc[k]) h += '<tr class="ban"><th>繭の部屋</th><td>同時使用制限<br>' + conc[k].map(function(r){ return R.concurrent[r].title; }).join('<br>') + '</td></tr>';
		return h;
	}

	/* ---- 只出現在 ALLSTAR 卡片文字的圖示（同 function_allstar.js） ---- */
	var ICON = 'https://www.takaratomy.co.jp/products/wixoss/img/card/icon/';
	var ICON_MAP = {'《アクセアイコン》':'icon_txt_accessories.png','《スペルカットインアイコン》':'icon_txt_phase_spell.png','《トラップアイコン》':'icon_txt_trap_mark.png',
		'《ビートアイコン》':'icon_txt_beat.png','《レイヤーアイコン》':'icon_txt_layer_mark.png','《ライズアイコン_黒》':'icon_txt_rise_02_black.png'};
	var COL = {'白':'white','赤':'red','青':'blue','緑':'green','黒':'black','無':'null','コイン':'coin'};
	function strToImg(x){
		x = x.replace(/《アタックフェイズアイコン》/g, "<img class='icon_img' src='" + ICON + "icon_txt_phase_attack.png'>");
		x = x.replace(/【ライド】/g, "<img class='icon_img' src='" + ICON + "icon_txt_ride.png'>");
		x = x.replace(/《キーアイコン》/g, "<img class='icon_img' src='" + ICON + "icon_txt_format_key.png'>");
		x = x.replace(/《[^》]*アイコン[^》]*》/g, function(t){ return ICON_MAP[t] ? "<img class='icon_img' src='" + ICON + ICON_MAP[t] + "'>" : t; });
		x = x.replace(/《(白|赤|青|緑|黒|無|コイン)×(\d)》/g, function(t, c, n){ return "<img class='icon_img' src='" + ICON + 'icon_txt_' + COL[c] + '_0' + n + ".png'>"; });
		return x;
	}

	window.WX_SEARCH_CFG = {
		allstar: true,
		hasAllstarData: hasAllstar,
		sets: sets, setKey: setKey,
		eraOf: function(id){ return eraOfId[id] || 'DIVA'; },
		classParts: classParts, classOrder: classOrder,
		restrictOf: restrictOf, extraRows: extraRows, strToImg: strToImg,
		droppedPrints: droppedPrints
	};
})();
