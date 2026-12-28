window.VF = async function(id, kind, ops, choice){
	var res = {fails: []}; var F = function(m){ res.fails.push(m); };
	T.start("WHITE ALT HOPE", "BLACK ALT DESIRE"); T.lrig(0, "WX24-D1-04"); T.lrig(1, "WX24-D5-04");
	var V2 = "WXDi-D01-019", V1 = "WXDi-D01-018";
	var tops = ops.filter(function(o){ return ["ban","bounce","bottom","toEner","trash","downFreeze","down","freeze","minus","noAtk"].indexOf(o.op) >= 0; });
	var t0 = tops[0] || {};
	var A = T.put(1, t0.lvle === 1 ? V1 : V2, "signi", 0), B = T.put(1, V2, "signi", 1);
	var setPow = function(u, v){ FXL.pow(u, v - power(u), 1); };
	var aP = t0.op === "minus" ? t0.v + 5000 : t0.le != null ? t0.le : t0.ge != null ? t0.ge : 10000;
	setPow(A, aP); setPow(B, aP);
	if (t0.le != null) setPow(B, t0.le + 1000);
	if (t0.ge != null) setPow(B, t0.ge - 1000);
	if (t0.up) C(B).down = true;
	var filt = t0.le != null || t0.ge != null || t0.up || t0.lvle === 1;
	T.ener(0, "WX24-D1-11", 4); T.hand(0, "WX24-D1-12", 3); T.hand(1, "WX24-D5-11", 3);
	var tr = T.put(0, "WX24-D1-13", "trash");
	var P0 = S.P[0], P1 = S.P[1];
	var h0 = P0.hand.length, e0 = P0.ener.length, oh0 = P1.hand.length, ot0 = P1.trash.length, sh0 = (P0.shields || []).length;
	var isL = /ルリグ/.test(rType(R(id))); var u = kind === "enter" ? (isL ? T.put(0, id, "lrig", /アシスト/.test(rType(R(id))) ? 0 : 1) : T.put(0, id, "signi", 0)) : T.put(0, id, "hand");
	if (kind === "enter" && !isL && !onField(u)) { res.skip = "場に出せない"; return res; }
	if (kind !== "enter") h0 = P0.hand.length;
	var offered = null, picked = false;
	var fn = function(p, sp){
		if (sp.k === "opt") return choice != null ? choice : 0;
		if (sp.k === "yn") return true;
		if (sp.k === "pay") return canAfford(p, sp.cost) ? autoPick(p, sp.cost) : null;
		if (sp.k === "pick") {
			var us = sp.uids || [];
			if (us.indexOf(A) >= 0 || us.indexOf(B) >= 0) { if (!picked) { offered = us.slice(); picked = true; } if (ops.some(function(o){ return o.op === "down2"; })) return us.slice(0, 2); return us.indexOf(A) >= 0 ? [A] : us.slice(0, 1); }
			if (us.indexOf(tr) >= 0) return [tr];
			var mx = sp.max == null ? 1 : sp.max, mn = sp.min || 0; return us.slice(0, Math.max(mn, Math.min(mx, 1)));
		}
		return window.__defAsk(p, sp);
	};
	T.q = []; for (var i = 0; i < 30; i++) T.q.push(fn);
	var d = fxDef(u); if (!d) { F("FX なし"); return res; }
	try {
		if (kind === "lb") await T.run(0, async function(){ await d.lb(ctxFor(u)); });
		else if (kind === "use") await T.run(0, async function(){ await d.use(ctxFor(u)); });
		else await T.enter(u);
	} catch (e) { F("エラー " + e.message); return res; }
	await new Promise(function(r){ setTimeout(r, 30); }); await T.wait();
	var dh = 0, de = 0;
	ops.forEach(function(o){
		if (o.pay) de -= 1; if (o.disc) dh -= o.disc;
		if (o.op === "draw") dh += o.n;
		if (o.op === "disc1draw3") dh += 2;
		if (o.op === "ener") de += o.n;
		if (o.op === "trashToHand") { dh += 1; if (T.zone(tr) !== "hand") F("トラッシュのシグニが手札に加わらない"); }
		if (o.op === "oppDisc" && P1.hand.length !== oh0 - o.n) F("対戦相手の手札 " + oh0 + "→" + P1.hand.length + "（-" + o.n + " のはず）");
		if (o.op === "oppMill" && P1.trash.length < ot0 + o.n) F("対戦相手のトラッシュ +" + (P1.trash.length - ot0) + "（+" + o.n + " のはず）");
		if (o.op === "down2" && !(C(A).down && C(B).down)) F("2体ダウンしていない");
		if (o.op === "lrigDown" && !C(center(1)).down) F("ルリグがダウンしていない");
		if (o.op === "lrigNoAtk" && !cantAttack(center(1))) F("ルリグがアタックできないを得ていない");
		if (o.op === "shield" || o.op === "shieldL") { var ns = (P0.shields || []).slice(sh0); if (!ns.length) F("ダメージ防止がない"); else if (o.op === "shieldL" && !ns.some(function(x){ return x.lrigOnly; })) F("ルリグ用ダメージ防止になっていない"); }
	});
	if (tops.length) {
		var o = tops[0], z = T.zone(A);
		if (filt && offered && offered.indexOf(B) >= 0) F("対象外のシグニ（" + (o.le != null ? "パワー" + power(B) : o.ge != null ? "パワー" + power(B) : o.up ? "ダウン状態" : "レベル") + "）が選べる");
		if (!offered || offered.indexOf(A) < 0) F("対象のシグニが選べない");
		else {
			var exp = {ban: "ener", bounce: "hand", bottom: "deck", toEner: "ener", trash: "trash"}[o.op];
			if (exp && z !== exp) F(o.op + "：対象が " + z + "（" + exp + " のはず）");
			if (o.op === "downFreeze" && !(C(A).down && C(A).frozen)) F("ダウンし凍結していない");
			if (o.op === "down" && !C(A).down) F("ダウンしていない");
			if (o.op === "freeze" && !C(A).frozen) F("凍結していない");
			if (o.op === "minus" && onField(A) && power(A) !== aP - o.v) F("パワー " + aP + "→" + power(A) + "（-" + o.v + " のはず）");
			if (o.op === "noAtk" && onField(A) && !cantAttack(A)) F("アタックできないを得ていない");
		}
	}
	var hNow = P0.hand.length + (tops.length && tops[0].op === "bounce" ? 0 : 0);
	if (P0.hand.length - h0 !== dh) F("手札 " + (P0.hand.length - h0 >= 0 ? "+" : "") + (P0.hand.length - h0) + "（" + (dh >= 0 ? "+" : "") + dh + " のはず）");
	if (P0.ener.length - e0 !== de) F("エナ " + (P0.ener.length - e0 >= 0 ? "+" : "") + (P0.ener.length - e0) + "（" + (de >= 0 ? "+" : "") + de + " のはず）");
	return res;
};
