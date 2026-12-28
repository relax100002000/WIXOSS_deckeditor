/* =====================================================================
   battle_ai.js — CPU 對手（規則式 AI）
   ・所有效果裡的選擇都經由 ask() → AI.answer()
   ・自己的回合由 AI.tick() 一步一步操作（エナ→グロウ→メイン→アタック）
   ・防守方的アーツタイミング（ARTS2）由 AI.defend() 判斷
   ・牌組專屬策略：AI.STRAT[センタールリグ名]
   ===================================================================== */
var CPU = [false, false];
function isCpu(p){ return p != null && !!CPU[p] && !(typeof netOn === "function" && netOn()); }
function cpuOn(){ return isCpu(0) || isCpu(1); }

var AI = {delay: 450, timer: null, busy: false, tried: {}, triedTurn: -1, stepN: 0, STRAT: {}, cfg: [{}, {}]};
AI.c = function(p, k, d){ var v = (AI.cfg[p] || {})[k]; return v === undefined ? d : v; };

/* ---------------- 共通ヘルパー ---------------- */
AI.t = function(u){ return txt(CR(u)) || ""; };
AI.lv = function(u){ return lvOf(CR(u)) || 0; };
AI.pw = function(u){ return onField(u) ? power(u) : (parseInt(CR(u)[POWER], 10) || 0); };
AI.has = function(s, words){ for (var i = 0; i < words.length; i++) if (s.indexOf(words[i]) >= 0) return true; return false; };
AI.strat = function(p){ var c = center(p); if (c == null) return {}; var n = baseName(CR(c)); for (var k in AI.STRAT) if (n.indexOf(k) >= 0) return AI.STRAT[k]; return {}; };
AI.guardsIn = function(p){ return S.P[p].hand.filter(function(u){ return hasGuard(CR(u)); }); };
AI.key = function(s){ if (AI.triedTurn !== S.turn) { AI.tried = {}; AI.triedTurn = S.turn; } return s; };
AI.mark = function(k){ AI.key(""); AI.tried[k] = (AI.tried[k] || 0) + 1; };
AI.triedN = function(k){ AI.key(""); return AI.tried[k] || 0; };
// 下一次グロウに必要なエナ（エナチャージ1枚分を差し引く）
AI.reserve = function(p){
	var c = center(p); if (c == null) return 0;
	var g = S.P[p].ldeck.filter(function(u){ var r = CR(u); return isLrigR(r) && lvOf(r) === zLv(c) + 1; });
	if (!g.length) return 0;
	return Math.max(0, Math.min.apply(null, g.map(function(u){ return costTotal(parseCost(CR(u)[COST])); })) - 1);
};
AI.spare = function(p, cost){ return canAfford(p, cost) && payPool(p).length - costTotal(cost) >= (AI.strat(p).noReserve && AI.strat(p).noReserve(p) ? 0 : AI.reserve(p)); };

/* ---------------- カードの価値（大きいほど手元に残したい） ---------------- */
AI.value = function(p, u){
	var r = CR(u), v = 1, cl = centerLv(p), t = AI.t(u);
	if (isSigniR(r)) {
		var lv = lvOf(r);
		v = 2 + (parseInt(r[POWER], 10) || 0) / 6000 + lv * 0.4;
		if (lv > cl + 1) v -= 1.5;               // まだ出せない
		if (lv < cl - 1 && !hasGuard(r)) v -= 0.8; // 低レベル
		if (t.indexOf("【出】") >= 0) v += 0.6;
		if (t.indexOf("【自】") >= 0 || t.indexOf("【常】") >= 0) v += 0.4;
	} else if (isSpellR(r)) v = 2.6;
	if (hasGuard(r)) { var g = AI.guardsIn(p).filter(function(x){ return x !== u; }).length; v += g === 0 ? 4 : g === 1 ? 2.5 : g === 2 ? 1 : 0; }
	var st = AI.strat(p); if (st.value) v = st.value(p, u, v);
	return v;
};
// 対戦相手のシグニの脅威度
AI.threat = function(u){
	if (!onField(u)) return AI.lv(u) * 2 + AI.pw(u) / 3000;
	var v = power(u) / 1000 + curLv(u) * 2;
	if (!C(u).down) v += 1.5;
	var t = AI.t(u); if (t.indexOf("【自】") >= 0) v += 1; if (t.indexOf("【常】") >= 0) v += 1.5;
	if (hasKw(u, "ダブルクラッシュ")) v += 3; if (hasKw(u, "ランサー") || hasKw(u, "Sランサー")) v += 2;
	return v;
};
// エナに置く価値（低いほど置きたい）＝手札価値 − 色の需要
AI.enerScore = function(p, u){
	var v = AI.value(p, u), need = AI.colorNeed(p), cs = colorsOf(CR(u));
	if (isMulti(CR(u))) v -= 1.2;
	cs.forEach(function(c){ if (need[c]) v -= need[c] * 0.5; });
	return v;
};
AI.colorNeed = function(p){
	var have = {}, need = {};
	payPool(p).forEach(function(u){ var e = enerInfo(u); e.cols.forEach(function(c){ have[c] = (have[c] || 0) + 1; }); });
	S.P[p].ldeck.concat(S.P[p].hand).forEach(function(u){ var c = parseCost(CR(u)[COST]); for (var k in c) if (k !== "無") need[k] = Math.max(need[k] || 0, c[k]); });
	var out = {}; for (var k in need) { var d = need[k] - (have[k] || 0); if (d > 0) out[k] = d; }
	return out;
};

/* ---------------- ask() への回答 ---------------- */
AI.answer = function(p, spec){
	try { var st = AI.strat(p); if (st.answer) { var sv = st.answer(p, spec); if (sv !== undefined) return sv; } return AI.answer0(p, spec); }
	catch (e) { console.error("AI.answer", e, spec); return AI.fallback(p, spec); }
};
AI.fallback = function(p, spec){
	if (spec.k === "yn") return true;
	if (spec.k === "opt") return 0;
	if (spec.k === "pick") return spec.uids.slice(0, Math.min(spec.min || 0, spec.uids.length));
	if (spec.k === "pay") return canAfford(p, spec.cost) ? autoPick(p, spec.cost) : null;
	if (spec.k === "slot") return spec.slots[0];
	if (spec.k === "name") return (spec.names || [""])[0];
	return null;
};
AI.HARM = ["バニッシュ", "トラッシュに置", "手札に戻", "除外", "ダウン", "凍結", "パワーを－", "パワーを-", "能力を失", "デッキの一番下", "デッキの下", "エナゾーンに置", "捨て", "アタックできない", "ライフクロスをクラッシュ", "裏向き"];
AI.GOOD = ["手札に加え", "場に出", "パワーを＋", "パワーを+", "アップ", "得る", "ライフクロスに加え", "戻す"];
AI.answer0 = function(p, spec){
	var s = (spec.title || "") + "　" + (spec.text || "");
	if (spec.k === "yn") return AI.yn(p, s, spec);
	if (spec.k === "opt") return AI.opt(p, s, spec);
	if (spec.k === "pay") return canAfford(p, spec.cost) ? autoPick(p, spec.cost) : null;
	if (spec.k === "slot") return AI.slotAns(p, s, spec);
	if (spec.k === "name") return AI.nameAns(p, spec);
	if (spec.k === "pick") return AI.pick(p, s, spec);
	return AI.fallback(p, spec);
};
AI.yn = function(p, s, spec){
	if (s.indexOf("マリガン") >= 0) return false;
	if (/手札を\d枚捨て/.test(s) && S.P[p].hand.length <= 2 && s.indexOf("ライフバースト") < 0) return false;
	return true;
};
AI.optScore = function(p, o){
	var v = 0, oppHas = signiOf(opp(p)).length > 0;
	if (o.indexOf("しない") >= 0 || o.indexOf("使用しない") >= 0) return -1;
	if (AI.has(o, ["バニッシュ", "手札に戻", "トラッシュに置", "除外", "ダウン", "凍結", "パワーを－", "パワーを-"])) v += oppHas ? 4 : 0;
	if (o.indexOf("引く") >= 0) v += 2.2;
	if (o.indexOf("エナチャージ") >= 0) v += 1.5;
	if (o.indexOf("手札に加え") >= 0) v += 2;
	if (o.indexOf("ルリグバリア") >= 0 || o.indexOf("シグニバリア") >= 0) v += 2.5;
	if (o.indexOf("場に出") >= 0) v += 2;
	if (o.indexOf("捨て") >= 0 && o.indexOf("対戦相手") < 0) v -= 1;
	return v;
};
AI.opt = function(p, s, spec){
	var opts = spec.opts || [];
	var ng = opts.findIndex(function(o){ return o.indexOf("ガードしない") >= 0; });
	if (ng >= 0) return AI.shouldGuard(p) ? (ng === 0 ? 1 : 0) : ng;
	if (s.indexOf("カットイン") >= 0) return 0;
	if (s.indexOf("好きな順") >= 0 || s.indexOf("順番") >= 0) return 0;
	var best = 0, bv = -99;
	opts.forEach(function(o, i){ var v = AI.optScore(p, o); if (v > bv) { bv = v; best = i; } });
	return best;
};
AI.slotAns = function(p, s, spec){
	var sl = spec.slots || [];
	if (!sl.length) return -1;
	// 自分のシグニを置く：倒せる相手の正面 → 空いている正面（ダメージ）
	var o = opp(p), best = sl[0], bv = -99;
	sl.forEach(function(z){ var f = topOf(S.P[o].signi[2 - z]); var v = f == null ? 2 : AI.threat(f) / 4; if (v > bv) { bv = v; best = z; } });
	return best;
};
AI.nameAns = function(p, spec){
	var names = spec.names || [], o = opp(p), seen = {};
	S.P[o].trash.concat(S.P[o].ener, signiOf(o)).forEach(function(u){ var n = CR(u)[NAME]; seen[n] = (seen[n] || 0) + 1; });
	var best = names[0], bv = -1; names.forEach(function(n){ if ((seen[n] || 0) > bv) { bv = seen[n] || 0; best = n; } });
	return best;
};
// pick：自分に有利なものは多め・価値順、不利なものは最少・低価値順
AI.pick = function(p, s, spec){
	var uids = spec.uids.slice(), min = Math.min(spec.min || 0, uids.length), max = Math.min(spec.max == null ? 1 : spec.max, uids.length);
	if (!uids.length) return [];
	if (spec.order) return uids.slice(0, max);
	if (s.indexOf("ガードしますか") >= 0) { if (!AI.shouldGuard(p)) return []; uids.sort(function(a, b){ return AI.value(p, a) - AI.value(p, b); }); return [uids[0]]; }
	var mine = uids.filter(function(u){ return C(u).owner === p; }), theirs = uids.filter(function(u){ return C(u).owner !== p; });
	var harm = AI.has(s, AI.HARM), good = AI.has(s, AI.GOOD);
	var cost = AI.has(s, ["コスト", "支払", "代わりに"]);
	var zone = function(u){ var L = locate(u); return L ? L.zone : ""; };
	var res;
	if (theirs.length && (!mine.length || harm)) {
		// 対戦相手のカード：不利な効果なら脅威度の高いものから最大数
		var tg = theirs.slice().sort(function(a, b){ return AI.threat(b) - AI.threat(a); });
		var dn = s.indexOf("ダウン") >= 0; if (dn) tg.sort(function(a, b){ return (C(a).down - C(b).down) || (AI.threat(b) - AI.threat(a)); });
		res = harm || !good ? tg.slice(0, max) : tg.slice(0, min);
		if (mine.length && harm && res.length < min) res = res.concat(mine.sort(function(a, b){ return AI.value(p, a) - AI.value(p, b); }).slice(0, min - res.length));
		return res;
	}
	// 自分のカード
	var hz = mine.length ? zone(mine[0]) : "";
	var selfHarm = cost || (harm && !(good && s.indexOf("手札に加え") >= 0) && !(hz === "trash" || hz === "deck" || hz === "life" || hz === "check"));
	if (s.indexOf("手札に加え") >= 0 && (hz === "deck" || hz === "trash" || hz === "ener" || hz === "check" || hz === "life")) selfHarm = false;
	if (hz === "hand" && AI.has(s, ["デッキの一番下", "デッキの下"]) && !cost) {
		// 入れ替え系：価値の低いカードだけ戻す
		var avg = 0; mine.forEach(function(u){ avg += AI.value(p, u); }); avg /= mine.length;
		res = mine.filter(function(u){ return AI.value(p, u) < avg - 0.3 || (isSigniR(CR(u)) && AI.lv(u) > centerLv(p) + 1); }).slice(0, max);
		return res.length >= min ? res : mine.sort(function(a, b){ return AI.value(p, a) - AI.value(p, b); }).slice(0, min);
	}
	var byVal = mine.slice().sort(function(a, b){ return AI.value(p, b) - AI.value(p, a); });
	if (hz === "signi" && !selfHarm) byVal.sort(function(a, b){ return AI.pw(b) - AI.pw(a); });
	if (selfHarm) { byVal.reverse(); if (hz === "ener") byVal = mine.slice().sort(function(a, b){ return AI.enerScore(p, a) - AI.enerScore(p, b); }); return byVal.slice(0, Math.max(min, 0)); }
	return byVal.slice(0, max);
};

/* ---------------- ガード判断 ---------------- */
AI.shouldGuard = function(p){
	var life = S.P[p].life.length, g = AI.guardsIn(p).length, at = S.atkLrigU != null ? S.atkLrigU : center(opp(p));
	var dbl = at != null && hasKw(at, "ダブルクラッシュ");
	var st = AI.strat(p); if (st.guard) { var sv = st.guard(p, life, g); if (sv !== undefined) return sv; }
	if (life === 0) return true;
	if (AI.c(p, "guard", "") === "always") return true;
	if (AI.c(p, "guard", "") === "never") return false;
	if (dbl && life <= 3) return true;
	if (life <= 2) return true;
	if (g >= 3) return true;
	if (life <= 4 && g >= 2) return true;
	return false;
};

/* ---------------- 自分のターンの操作 ---------------- */
AI.kick = function(){
	if (!cpuOn() || AI.timer || AI.busy || !S || S.winner != null) return;
	AI.timer = setTimeout(function(){ AI.timer = null; AI.tick(); }, AI.delay);
};
AI.tick = async function(){
	if (!cpuOn() || !S || S.winner != null || FXBUSY || AI.busy) return;
	if (S.pending && S.pending.type !== "resolve") { if (isCpu(S.pending.p) && S.pending.type !== "fx") AI.pendingAns(S.pending); return; }
	if (S.pending && S.pending.type === "resolve") { if (isCpu(S.pending.p)) finishResolve(); return; }
	AI.busy = true;
	try {
		var p = S.tp;
		if (S.phase === "ARTS2") {
			var d = opp(p);
			if (isCpu(d)) { if (await AI.defend(d)) return; nextPhase(); return; }
			return; // 防守方是玩家：等玩家按「次へ」
		}
		if (!isCpu(p)) return;
		if (++AI.stepN > 4000) return;
		await AI.step(p);
	} catch (e) { console.error("AI.tick", e); log("⚠ CPU エラー：" + (e && e.message), -1); }
	finally { AI.busy = false; if (AI.needMe()) AI.kick(); }
};
// まだ CPU の番か（自分のターン／防御側のアーツタイミング／CPU の判断待ち）
AI.needMe = function(){
	if (!S || S.winner != null || AI.stepN > 4000) return false;
	if (S.pending && S.pending.type !== "fx") return isCpu(S.pending.p);
	if (S.phase === "ARTS2") return isCpu(opp(S.tp));
	return isCpu(S.tp);
};
AI.pendingAns = function(pd){
	var P = S.P[pd.p];
	if (pd.type === "mull") {
		var back = P.hand.filter(function(u){ var r = CR(u); return isSigniR(r) && lvOf(r) >= 3 && !hasGuard(r); });
		var keepG = P.hand.filter(function(u){ return hasGuard(CR(u)); });
		if (keepG.length > 1) back = back.concat(keepG.slice(1));
		back = back.slice(0, Math.max(0, back.length - 1)); // Lv3 は1枚残す
		snap(); back.forEach(function(u){ moveTo(u, {p: pd.p, zone: "deck", pos: "bottom"}); }); drawN(pd.p, back.length); shuffleArr(P.deck);
		log(PN[pd.p] + "：マリガン " + back.length + " 枚", pd.p);
		if (pd.next != null) { S.pending = {type: "mull", p: pd.next}; render(); openPendingModal(); } else { beginGame(); render(); }
		return;
	}
	if (pd.type === "discard") {
		var h = P.hand.slice().sort(function(a, b){ return AI.value(pd.p, a) - AI.value(pd.p, b); }).slice(0, pd.n);
		snap(); h.forEach(function(u){ moveTo(u, {p: pd.p, zone: "trash"}); }); log(PN[pd.p] + "：手札を " + pd.n + " 枚捨てる", pd.p); finishTurn(); render();
		return;
	}
	if (pd.type === "guard") { var g = AI.shouldGuard(pd.p) ? AI.guardsIn(pd.p).sort(function(a, b){ return AI.value(pd.p, a) - AI.value(pd.p, b); })[0] : null; doGuard(g == null ? null : g); return; }
	if (pd.type === "lb") { doLB(true); return; }
};
AI.step = async function(p){
	var P = S.P[p], st = AI.strat(p);
	if (S.phase === "ENER") {
		if (!P.hand.length || (st.skipEner && st.skipEner(p))) return nextPhase();
		var h = P.hand.slice().sort(function(a, b){ return AI.enerScore(p, a) - AI.enerScore(p, b); });
		enerCharge(h[0]); return;
	}
	if (S.phase === "GROW") {
		var g = growCandidates(p, 1).filter(function(u){ return canAfford(p, parseCost(CR(u)[COST])); });
		if (st.growPick) g = st.growPick(p, g);
		if (g.length && AI.triedN("grow") < 2) { AI.mark("grow"); doGrow(p, 1, g[0]); return; }
		return nextPhase();
	}
	if (S.phase === "MAIN") { if (await AI.main(p)) return; return nextPhase(); }
	if (S.phase === "ARTS1") { if (await AI.offense(p)) return; return nextPhase(); }
	if (S.phase === "SIGNI") {
		var at = AI.attackers(p);
		if (at.length) { var u = at[0]; AI.mark("atk" + u); attackSigni(u); return; }
		return nextPhase();
	}
	if (S.phase === "LRIG") {
		var ls = lrigsOf(p).filter(function(l){ return lrigCanAtk(l) && AI.triedN("latk" + l) < 3; });
		if (ls.length) { AI.mark("latk" + ls[0]); attackLrig(ls[0]); return; }
		return nextPhase();
	}
	if (S.phase === "UP" || S.phase === "DRAW") return;
};
// アタックするシグニの順番：倒せる → 空きにダメージ → その他
AI.attackers = function(p){
	var fa = forcedAttackers(p).filter(function(u){ return AI.triedN("atk" + u) < 1; }); if (fa.length) return fa;
	var o = opp(p);
	var list = signiOf(p).filter(function(u){ return !C(u).down && !cantAttack(u) && AI.triedN("atk" + u) < 1; });
	var sc = function(u){ var L = locate(u), f = topOf(S.P[o].signi[2 - L.slot]); if (f == null) return 2; if (power(u) >= power(f)) return 3 + AI.threat(f) / 20; return 0; };
	return list.sort(function(a, b){ return sc(b) - sc(a); });
};

/* ---------------- メインフェイズ ---------------- */
AI.main = async function(p){
	var st = AI.strat(p);
	if (st.main && await st.main(p)) return true;
	if (AI.useValueCards(p, "MAIN")) return true;
	if (AI.playSigni(p)) return true;
	if (AI.useActs(p)) return true;
	if (AI.growAssist(p)) return true;
	return false;
};
AI.growAssist = function(p){
	for (var sl of [0, 2]) {
		var ga = growCandidates(p, sl).filter(function(u){ return canGrowAssistNow(p, sl, u) && AI.spare(p, parseCost(CR(u)[COST])); });
		if (ga.length && AI.triedN("ag" + sl) < 1) { AI.mark("ag" + sl); doGrow(p, sl, ga[0]); return true; }
	}
	return false;
};
// シグニを出す：空きゾーン → 弱いシグニの入れ替え
AI.playSigni = function(p){
	var P = S.P[p], o = opp(p);
	var hand = P.hand.filter(function(u){ var r = CR(u); return isSigniR(r) && rType(r) === "シグニ" && AI.triedN("ps" + u) < 1; });
	if (!hand.length) return false;
	hand.sort(function(a, b){ return (AI.pw(b) + AI.lv(b) * 2000 + (AI.t(b).indexOf("【出】") >= 0 ? 1500 : 0)) - (AI.pw(a) + AI.lv(a) * 2000 + (AI.t(a).indexOf("【出】") >= 0 ? 1500 : 0)); });
	var slotScore = function(u, z){
		var f = topOf(S.P[o].signi[2 - z]); var pw = AI.pw(u);
		if (f == null) return 3;
		return pw >= power(f) ? 4 + AI.threat(f) / 20 : 1;
	};
	// 1) 空きゾーン
	for (var i = 0; i < hand.length; i++) {
		var u = hand[i], best = -1, bv = -99;
		for (var z = 0; z < 3; z++) { if (P.signi[z].length) continue; if (canPlaySigni(p, u, z)) continue; var v = slotScore(u, z); if (v > bv) { bv = v; best = z; } }
		if (best >= 0) {
			if (hasGuard(CR(u)) && AI.guardsIn(p).length <= 2 && AI.pw(u) <= 2000 && signiOf(p).length >= 1) continue; // ガードは手札に残す
			AI.mark("ps" + u); AI.place(p, u, best); return true;
		}
	}
	// 2) 入れ替え（大きく強くなる場合のみ）
	for (var j = 0; j < hand.length; j++) {
		var w = hand[j];
		if (hasGuard(CR(w)) && AI.guardsIn(p).length <= 2) continue;
		for (var z2 = 0; z2 < 3; z2++) {
			var cur = topOf(P.signi[z2]); if (cur == null) continue;
			if (AI.pw(w) < power(cur) + 4000 && !(AI.lv(w) > curLv(cur) + 1)) continue;
			if (canPlaySigni(p, w, z2)) continue;
			AI.mark("ps" + w); AI.place(p, w, z2); return true;
		}
	}
	return false;
};
AI.place = function(p, u, z){ var c = window.confirm; window.confirm = function(){ return true; }; try { playSigni(p, u, z); } finally { window.confirm = c; } };
// 【起】能力
AI.useActs = function(p){
	var o = opp(p), us = fieldTops(p);
	for (var i = 0; i < us.length; i++) {
		var u = us[i], acts = usableActs(u);
		for (var j = 0; j < acts.length; j++) {
			var a = acts[j].a, k = "act" + u + ":" + acts[j].i; if (AI.triedN(k) >= 1) continue;
			var lb = a.label || "", isLrig = locate(u) && locate(u).zone === "lrig";
			var rm = AI.has(lb, ["バニッシュ", "除外", "トラッシュに置", "手札に戻", "ダウン", "凍結", "パワーを－", "パワーを-"]) && lb.indexOf("対戦相手") >= 0;
			if (rm && !signiOf(o).length) continue;
			var cost = a.e || {};
			if (!rm && !AI.spare(p, cost)) continue;
			if (rm && !canAfford(p, cost)) continue;
			if (a.down && !isLrig) {
				// ダウンが必要：アタックしても何もできないシグニだけ
				var L = locate(u), f = topOf(S.P[o].signi[2 - L.slot]);
				if (f == null || power(u) >= power(f)) continue;
			}
			if (!rm && !AI.has(lb, ["引く", "エナチャージ", "手札に加え", "ライフ", "パワー", "得る", "見る", "アップ"])) continue;
			AI.mark(k); useAct(u, acts[j].i); return true;
		}
	}
	return false;
};
// スペル・アーツ・ピース
AI.cardKind = function(u){ var r = CR(u); return isSpellR(r) ? "spell" : isArtsR(r) ? "arts" : isPieceR(r) ? "piece" : ""; };
AI.usable = function(p, u){
	var r = CR(u), d = fxDefR(r), k = AI.cardKind(u);
	if (k === "spell") { if (!(S.phase === "MAIN" && p === S.tp)) return false; }
	else if (!timingOK(p, r)) return false;
	if (d && d.useCond && !d.useCond(ctxFor(u))) return false;
	var cost = parseCost(r[COST]); if (d && d.costMod) { try { cost = d.costMod(ctxFor(u), Object.assign({}, cost)) || cost; } catch (e) {} }
	return canAfford(p, cost) ? cost : false;
};
AI.cardScore = function(p, u, mode){
	var t = AI.t(u), o = opp(p), v = 0, oppS = signiOf(o).length;
	if (AI.has(t, ["バニッシュ", "手札に戻", "トラッシュに置", "除外", "ダウン", "凍結", "パワーを－", "パワーを-"]) && t.indexOf("対戦相手の") >= 0 && t.indexOf("シグニ") >= 0) v += oppS ? 2 + oppS : 0;
	if (t.indexOf("ルリグバリア") >= 0 || t.indexOf("シグニバリア") >= 0) v += mode === "DEF" ? 4 : 1;
	if (t.indexOf("アタックできない") >= 0) v += mode === "DEF" ? 3 : 0;
	if (t.indexOf("引く") >= 0 || t.indexOf("手札に加え") >= 0) v += 2;
	if (t.indexOf("エナチャージ") >= 0) v += 1;
	if (t.indexOf("リミットアッパー") >= 0) v += S.P[p].limitUpper ? 0 : 2;
	if (t.indexOf("このゲームの間") >= 0) v += 2.5;
	if (t.indexOf("【ガード】ができない") >= 0) v += mode === "OFF" ? 2 : 1;
	return v;
};
AI.useValueCards = function(p, mode){
	var P = S.P[p], st = AI.strat(p), dump = st.dump && st.dump(p);
	var cards = P.hand.filter(function(u){ return AI.cardKind(u) === "spell"; }).concat(P.ldeck.filter(function(u){ var k = AI.cardKind(u); return k === "arts" || k === "piece"; }));
	var cands = [];
	cards.forEach(function(u){
		if (AI.triedN("use" + u) >= 1) return;
		var cost = AI.usable(p, u); if (!cost) return;
		var k = AI.cardKind(u), sc = AI.cardScore(p, u, mode === "MAIN" ? "MAIN" : "OFF");
		if (st.cardScore) sc = st.cardScore(p, u, mode, sc);
		if (k === "spell") { if (!AI.spare(p, cost) && !dump) return; if (sc <= 0) return; }
		else {
			// アーツは基本的に防御用に温存：価値系（このゲームの間・リミットアッパー・ドロー）か、ダンプ時のみ
			if (!dump && !(sc >= 2 && AI.has(AI.t(u), ["このゲームの間", "リミットアッパー"]) ) && !(mode === "LETHAL" && sc >= 3)) return;
			if (!dump && !AI.spare(p, cost)) return;
		}
		cands.push({u: u, sc: sc});
	});
	if (!cands.length) return false;
	cands.sort(function(a, b){ return b.sc - a.sc; });
	var x = cands[0].u; AI.mark("use" + x); useCard(p, x); return true;
};
/* ---------------- アタックフェイズ（自分） ---------------- */
AI.offense = async function(p){
	var st = AI.strat(p), o = opp(p);
	if (st.offense && await st.offense(p)) return true;
	if (st.dump && st.dump(p) && AI.useValueCards(p, "ARTS1")) return true;
	// とどめ：相手のライフ＋ガード見込み以下まで削れるなら除去アーツ
	var life = S.P[o].life.length, atk = signiOf(p).filter(function(u){ return !C(u).down && !cantAttack(u); }).length + 1;
	if (life + 1 <= atk + 1 && AI.useValueCards(p, "LETHAL")) return true;
	if (AI.useActs(p)) return true;
	return false;
};
/* ---------------- 防御側のアーツ（ARTS2） ---------------- */
AI.incoming = function(d){
	var p = opp(d), n = 0;
	signiOf(p).forEach(function(u){ if (C(u).down || cantAttack(u)) return; var L = locate(u), f = topOf(S.P[d].signi[2 - L.slot]); if (f == null || hasAssassin(u)) n += hasKw(u, "ダブルクラッシュ") ? 2 : 1; else if (power(u) >= power(f) && (hasKw(u, "ランサー") || hasKw(u, "Sランサー"))) n += 1; });
	var c = center(p); if (c != null && lrigCanAtk(c)) n += AI.guardsIn(d).length ? 0 : 1;
	return n;
};
AI.defend = async function(d){
	var P = S.P[d], st = AI.strat(d), life = P.life.length, inc = AI.incoming(d), dump = st.dump && st.dump(d);
	if (st.defend) { var sv = await st.defend(d, inc); if (sv !== undefined) return sv; }
	var need = inc > life || (life <= 2 && inc >= 1) || inc >= AI.c(d, "defInc", 3) || dump;
	if (!need) return false;
	var cards = P.ldeck.filter(function(u){ var k = AI.cardKind(u); return (k === "arts" || k === "piece") && AI.triedN("use" + u) < 1 && AI.usable(d, u); });
	var best = null, bv = 0;
	cards.forEach(function(u){ var v = AI.cardScore(d, u, "DEF"); if (st.cardScore) v = st.cardScore(d, u, "DEF", v); if (v > bv) { bv = v; best = u; } });
	if (best == null || bv < (dump ? 0.5 : 2.5)) return false;
	AI.mark("use" + best); useCard(d, best);
	return true;
};

/* =====================================================================
   牌組專屬策略
   ===================================================================== */
// 夢限：-Q- 每回合リミット+1，到 9 翻成 -A-（手札・エナ・トラッシュ洗回、ルリグデッキ除外）
AI.yumegenLim = function(p){
	var c = center(p); if (c == null || baseName(CR(c)).indexOf("夢限") < 0 || CR(c)[ID] !== "WXDi-P11-010A") return null;
	var lim = (parseInt(CR(c)[LIMIT], 10) || 0) + (C(c).limAdd || 0);
	if (S.P[p].limitUpper && S.P[p].lrig.filter(function(st){ return st.length; }).length === 1) lim += 2;
	return lim;
};
AI.STRAT["夢限"] = {
	// 下次自己的グロウフェイズ會翻面 → 這回合（以及對手回合）把アーツ、エナ用光
	dump: function(p){ var l = AI.yumegenLim(p); return l != null && l + 1 >= 9; },
	noReserve: function(p){ var c = center(p); return c != null && zLv(c) >= 3; },
	cardScore: function(p, u, mode, sc){
		var n = CR(u)[NAME];
		if (n.indexOf("エクスチェンジ・エンハンス") >= 0 && !S.P[p].limitUpper) return 6;
		if (n.indexOf("スター・ダスト") >= 0 || n.indexOf("一体分身") >= 0) return mode === "DEF" ? sc : sc + 2;
		return sc;
	},
	main: async function(p){
		// エクスチェンジ・エンハンス：-Q- になったら最優先（リミットアッパーで翻面を2回合提早）
		var c = center(p); if (c == null) return false;
		var ex = S.P[p].ldeck.filter(function(u){ return CR(u)[NAME].indexOf("エクスチェンジ・エンハンス") >= 0 && AI.triedN("use" + u) < 1 && AI.usable(p, u); })[0];
		if (ex != null && zLv(c) >= 3 && !S.P[p].limitUpper) { AI.mark("use" + ex); useCard(p, ex); return true; }
		return false;
	}
};
