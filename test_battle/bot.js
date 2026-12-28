const { chromium } = require('playwright');
const fs = require('fs');
const HARN = fs.readFileSync(__dirname + '/harness.js', 'utf8');
const DECKS = process.argv[3] ? process.argv[3].split('|') : ['BLUE ALT APPLI', 'GREEN ALT WANNA', 'BLACK ALT DESIRE', 'WHITE ALT HOPE', 'RED ALT AMBITION'];
const GAMES = +process.argv[2] || 20;
const BOT = `
async function botGame(a, b, seed){
	newGame([{name:a, code:T.deck(a)}, {name:b, code:T.deck(b)}], 0, false, false); T.q = [];
	var steps = 0;
	window.__autoAsk = function(p, spec){
		if (spec.k === "yn") return Math.random() < 0.8;
		if (spec.k === "opt") return Math.floor(Math.random() * spec.opts.length);
		if (spec.k === "pick") { var max = spec.max == null ? 1 : spec.max, min = Math.min(spec.min || 0, spec.uids.length); var n = min + Math.floor(Math.random() * (Math.min(max, spec.uids.length) - min + 1)); return shuffleArr(spec.uids.slice()).slice(0, n); }
		if (spec.k === "pay") return canAfford(p, spec.cost) && Math.random() < 0.9 ? autoPick(p, spec.cost) : null;
		if (spec.k === "slot") return spec.slots[Math.floor(Math.random() * spec.slots.length)];
		if (spec.k === "name") return spec.names[Math.floor(Math.random() * Math.min(10, spec.names.length))];
		return null;
	};
	while (S.winner == null && S.turn < 40 && steps++ < 3000) {
		var p = S.tp, P = S.P[p];
		if (S.pending && S.pending.type === "resolve") { finishResolve(); await T.wait(); continue; }
		if (S.pending) { throw new Error("stuck pending " + S.pending.type); }
		if (S.phase === "ENER") { if (P.hand.length) { enerCharge(P.hand[Math.floor(Math.random()*P.hand.length)]); } else enterPhase("GROW"); await T.wait(); continue; }
		if (S.phase === "GROW") { var g = growCandidates(p, 1).filter(u => canAfford(p, parseCost(CR(u)[COST]))); if (g.length) { doGrow(p, 1, g[0]); await T.wait(); if (S.phase === "GROW") enterPhase("MAIN"); } else enterPhase("MAIN"); continue; }
		if (S.phase === "MAIN") {
			var did = false;
			var hs = P.hand.filter(u => isSigniR(CR(u)) && rType(CR(u)) === "シグニ");
			for (var i = 0; i < hs.length && !did; i++) { for (var z = 0; z < 3; z++) { if (!P.signi[z].length && !canPlaySigni(p, hs[i], z)) { await T.play(p, hs[i], z); did = true; break; } } }
			if (!did) { var fu = fieldTops(p).filter(u => usableActs(u).length); if (fu.length && Math.random() < 0.7) { var u = fu[0], ac = usableActs(u); await T.act(u, ac[Math.floor(Math.random()*ac.length)].i); did = true; } }
			if (!did) { for (var sl of [0, 2]) { var ga = growCandidates(p, sl).filter(u => canGrowAssistNow(p, sl, u) && canAfford(p, parseCost(CR(u)[COST]))); if (ga.length && !did) { doGrow(p, sl, ga[0]); await T.wait(); did = true; } } }
			if (!did) { var sp = P.hand.filter(u => isSpellR(CR(u)) && canAfford(p, parseCost(CR(u)[COST]))).concat(P.ldeck.filter(u => (isArtsR(CR(u)) || isPieceR(CR(u))) && (!fxDefR(CR(u)) || !fxDefR(CR(u)).useCond || fxDefR(CR(u)).useCond(ctxFor(u))) && timingOK(p, CR(u)) && canAfford(p, parseCost(CR(u)[COST])))); if (sp.length && Math.random() < 0.5) { await T.use(p, sp[0]); did = true; } }
			if (!did || Math.random() < 0.15) await T.phase("ARTS1");
			continue;
		}
		if (S.phase === "ARTS1") { await T.phase("ARTS2"); continue; }
		if (S.phase === "ARTS2") { var o = opp(p); var ar = S.P[o].ldeck.filter(u => isArtsR(CR(u)) && timingOK(o, CR(u)) && canAfford(o, parseCost(CR(u)[COST]))); if (ar.length && Math.random() < 0.3) { await T.use(o, ar[0]); } await T.phase("SIGNI"); continue; }
		if (S.phase === "SIGNI") { var at = signiOf(p).filter(u => !C(u).down && !cantAttack(u)); if (at.length) { await T.atk(at[0]); if (S.phase === "SIGNI" && signiOf(p).filter(u => !C(u).down && !cantAttack(u))[0] === at[0]) C(at[0]).down = true; } else await T.phase("LRIG"); continue; }
		if (S.phase === "LRIG") { var c = center(p); if (c != null && !C(c).down && !cantAttack(c)) await T.atkL(); await T.phase("END"); continue; }
		throw new Error("phase? " + S.phase);
	}
	return {winner: S.winner, turn: S.turn, errs: T.errs(), steps: steps, why: (S.log.filter(l=>l.m.indexOf('★')>=0)[0]||{}).m, life:[S.P[0].life.length,S.P[1].life.length], deck:[S.P[0].deck.length,S.P[1].deck.length]};
}`;
(async () => {
	const browser = await chromium.launch();
	const page = await browser.newPage();
	const perr = [];
	page.on('pageerror', e => perr.push(e.message));
	await page.goto('file://' + __dirname + '/../battle.html');
	await page.addScriptTag({ content: HARN + BOT });
	let bad = 0;
	for (let g = 0; g < GAMES; g++) {
		const a = DECKS[g % DECKS.length], b = DECKS[Math.floor(Math.random() * DECKS.length)];
		let r;
		try { r = await page.evaluate(`botGame(${JSON.stringify(a)}, ${JSON.stringify(b)})`); } catch (e) { r = {ex: e.message}; }
		if (r.ex || (r.errs && r.errs.length) || perr.length) { bad++; console.log('BAD', a, 'vs', b, JSON.stringify(r).slice(0, 600), perr.splice(0).join(' | ')); const lg = await page.evaluate('T.lastLog(12)').catch(() => []); console.log('   ', lg.join(' / ')); }
		else console.log(a.slice(0,5), b.slice(0,5), 'w', r.winner, 't', r.turn, 's', r.steps, r.why, r.life, r.deck);
	}
	console.log('\ngames', GAMES, 'bad', bad);
	await browser.close();
})();
