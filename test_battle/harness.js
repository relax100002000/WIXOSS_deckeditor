// in-page test helpers (injected after load)
window.T = {
	q: [], asks: [],
	deck: function(n){ return STRUCT_DECKS.find(function(x){ return x[0] === n; })[1]; },
	start: function(a, b){
		newGame([{name: a, code: T.deck(a)}, {name: b, code: T.deck(b)}], 0, false, false);
		S.phase = "MAIN"; S.trigQ = []; T.q = []; T.asks = [];
		[0, 1].forEach(function(p){ var P = S.P[p]; P.hand.slice().forEach(function(u){ moveTo(u, {p: p, zone: "deck", pos: "bottom"}); }); P.ener.slice().forEach(function(u){ moveTo(u, {p: p, zone: "deck", pos: "bottom"}); }); });
	},
	put: function(p, id, zone, slot){
		var u = mk(id, p), P = S.P[p];
		if (zone === "signi") P.signi[slot].push(u); else if (zone === "lrig") P.lrig[slot].push(u); else P[zone].push(u);
		C(u).up = !(zone === "deck" || zone === "life" || zone === "ldeck");
		return u;
	},
	lrig: function(p, id){ return T.put(p, id, "lrig", 1); },
	ener: function(p, id, n){ for (var i = 0; i < (n || 1); i++) T.put(p, id, "ener"); },
	hand: function(p, id, n){ var a = []; for (var i = 0; i < (n || 1); i++) a.push(T.put(p, id, "hand")); return a; },
	wait: async function(){ await new Promise(function(r){ setTimeout(r, 5); }); while (FXBUSY) await new Promise(function(r){ setTimeout(r, 5); }); },
	act: async function(u, i){ useAct(u, i); await T.wait(); },
	use: async function(p, u){ useCard(p, u); await T.wait(); },
	play: async function(p, u, slot){ var c = window.confirm; window.confirm = function(){ return true; }; playSigni(p, u, slot); window.confirm = c; await T.wait(); },
	atk: async function(u){ attackSigni(u); await T.wait(); },
	atkL: async function(){ attackLrig(); await T.wait(); },
	phase: async function(ph){ runAct(S.tp, async function(){ await goPhase(ph); }); await T.wait(); },
	run: async function(p, fn){ runAct(p, fn); await T.wait(); },
	pw: function(u){ return power(u); },
	zone: function(u){ var L = locate(u); return L ? L.zone : null; },
	errs: function(){ return S.log.filter(function(l){ return l.m.indexOf("⚠") >= 0; }).map(function(l){ return l.m; }); },
	lastLog: function(n){ return S.log.slice(-(n || 10)).map(function(l){ return l.m; }); }
};
window.__defAsk = function(p, spec){ var q = T.q; T.q = []; var r = window.__autoAsk(p, spec); T.q = q; T.asks.pop(); return r; };
window.__autoAsk = function(p, spec){
	T.asks.push({p: p, k: spec.k, title: spec.title, n: spec.uids ? spec.uids.length : null});
	if (T.q.length) { var a = T.q.shift(); if (a === undefined) return window.__defAsk(p, spec); return typeof a === "function" ? a(p, spec) : a; }
	if (spec.k === "yn") return true;
	if (spec.k === "opt") return 0;
	if (spec.k === "pick") { var max = spec.max == null ? 1 : spec.max; return spec.uids.slice(0, Math.min(max, spec.uids.length)); }
	if (spec.k === "pay") { return canAfford(p, spec.cost) ? autoPick(p, spec.cost) : null; }
	if (spec.k === "slot") return spec.slots[0];
	if (spec.k === "name") return spec.names[0];
	return null;
};
T.enter = async function(u){ var p = C(u).owner; await T.run(p, async function(){ onEnterField(u, p, "ldeck"); }); };
T.grow = function(p, slot, id){ var u = T.put(p, id, "lrig", slot); return u; };
