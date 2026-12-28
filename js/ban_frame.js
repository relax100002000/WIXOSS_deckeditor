/* 禁限卡外框（各 deckeditor 共通樣式）
 *   禁止カード：紅色實線框　制限カード：橘色虛線框
 * 牌組區與卡片庫的卡圖 (有 id 的 <img>) 依 alt (卡號) 或 src 找到卡片後自動加框；
 * 卡圖換頁、加入／移出牌組時用 MutationObserver 跟著更新。各遊戲的判斷寫在 banFrameLevel()。 */
function banFrameLevel(c)
{
	if(typeof asRestrictionOf === "function")	// ALLSTAR：使用禁止カード／同時使用制限カード
	{
		var r = asRestrictionOf(c);
		return r.banned ? "ban" : (r.concurrent && r.concurrent.length ? "limit" : "");
	}
	var v = c[BAN];	// DIVA
	if(v === "" || v == null) return "";
	return parseInt(v, 10) === 0 ? "ban" : "limit";
}
(function() {
	var css = document.createElement("style");
	css.textContent = "img.bf-ban{outline:3px solid #e53935;outline-offset:-3px}img.bf-limit{outline:3px dashed #fb8c00;outline-offset:-3px}";
	(document.head || document.documentElement).appendChild(css);
	var idx = null, idxData = null, idxLen = -1;
	function data() { return (typeof cardData !== "undefined" && cardData) ? cardData : []; }
	function build()
	{
		var d = data(), hasSrc = typeof SRC !== "undefined";
		idx = {}; idxData = d; idxLen = d.length;
		for(var i = 0; i < d.length; i++)
		{
			var c = d[i]; if(!c) continue;
			if(idx[c[ID]] === undefined) idx[c[ID]] = c;
			if(hasSrc && c[SRC] && idx["src:" + c[SRC]] === undefined) idx["src:" + c[SRC]] = c;
		}
	}
	function find(img)
	{
		if(!idx || idxData !== data() || idxLen != data().length) build();
		var a = img.getAttribute("alt"), s = img.getAttribute("src");
		return (a && idx[a]) || (s && idx["src:" + s]) || null;
	}
	function apply(img)
	{
		if(!img.id || /big_pic|overlay|zoom|preview/i.test(img.id)) return;	// 大圖預覽不加框
		var c = find(img), lv = "";
		if(c) { try { lv = banFrameLevel(c) || ""; } catch(e) { lv = ""; } }
		var b = lv == "ban", l = lv == "limit";
		if(img.classList.contains("bf-ban") != b) img.classList.toggle("bf-ban", b);
		if(img.classList.contains("bf-limit") != l) img.classList.toggle("bf-limit", l);
	}
	function scan(root) { if(root.tagName == "IMG") apply(root); else if(root.querySelectorAll) { var l = root.querySelectorAll("img[id]"); for(var i = 0; i < l.length; i++) apply(l[i]); } }
	function start()
	{
		scan(document.body);
		new MutationObserver(function(ms) {
			for(var i = 0; i < ms.length; i++)
			{
				var m = ms[i];
				if(m.type == "attributes") { if(m.target.tagName == "IMG") apply(m.target); }
				else for(var j = 0; j < m.addedNodes.length; j++) if(m.addedNodes[j].nodeType == 1) scan(m.addedNodes[j]);
			}
		}).observe(document.body, { subtree: true, childList: true, attributes: true, attributeFilter: ["src", "alt"] });
	}
	if(document.body) start(); else document.addEventListener("DOMContentLoaded", start);
})();
