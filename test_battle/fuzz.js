const { chromium } = require('playwright'); const fs = require('fs');
const HARN = fs.readFileSync(__dirname + '/harness.js', 'utf8');
const RE = process.argv[2], ROUNDS = +process.argv[3] || 2;
const BODY = `
window.fuzzOne = async function(id){
	T.start("BLACK ALT DESIRE","GREEN ALT WANNA");
	window.__autoAsk = function(p, spec){
		if (spec.k === "yn") return Math.random() < 0.8;
		if (spec.k === "opt") return Math.floor(Math.random() * spec.opts.length);
		if (spec.k === "pick") { var max = spec.max == null ? 1 : spec.max, min = Math.min(spec.min || 0, spec.uids.length); var n = min + Math.floor(Math.random() * (Math.min(max, spec.uids.length) - min + 1)); return shuffleArr(spec.uids.slice()).slice(0, n); }
		if (spec.k === "pay") return canAfford(p, spec.cost) ? autoPick(p, spec.cost) : null;
		if (spec.k === "slot") return spec.slots[Math.floor(Math.random() * spec.slots.length)];
		if (spec.k === "name") return spec.names[Math.floor(Math.random() * Math.min(10, spec.names.length))];
		return null;
	};
	var pool = cardData.filter(function(r){ return /^(WXDi-P0[0-9]|WXDi-P1[0-3]|WXDi-CP01|WXDi-P14|WXDi-CP02|WXDi-P15|WXDi-P16|WX24-P1|WX24-P2|WX24-P3|WX24-P4|WX25-CP1|WX25-P1|WX25-P2|WX25-P3|WX26-CP1|WX26-P1|WX26-P2|PR-|SPDi43|SPDi47|SP38|WXDi-D0|WX24-D)/.test(r[0]) && r[4] === "シグニ"; }).map(function(r){ return r[0]; });
	var rnd = function(){ return pool[Math.floor(Math.random() * pool.length)]; };
	T.lrig(0, "WXDi-D01-004"); T.lrig(1, "WX24-D5-04");
	for (var z = 0; z < 3; z++) { if (Math.random() < 0.6) T.put(0, rnd(), "signi", z); if (Math.random() < 0.8) T.put(1, rnd(), "signi", z); }
	for (var i = 0; i < 8; i++) { T.put(0, ["WX24-D1-11","WX24-D2-11","WX24-D3-11","WX24-D4-11","WX24-D5-11"][i % 5], "ener"); T.put(0, rnd(), "trash"); T.put(1, rnd(), "trash"); }
	for (var i = 0; i < 4; i++) { T.put(0, rnd(), "hand"); T.put(1, rnd(), "hand"); T.put(1, rnd(), "ener"); }
	S.P[0].coins = 3;
	var r = R(id), d = fxDefR(r); if (!d) return {skip: true};
	var u = T.put(0, id, "hand");
	if (isSigniR(r) && rType(r) === "シグニ") { await T.run(0, async function(){ var L = locate(u); for (var z = 0; z < 3; z++) if (!S.P[0].signi[z].length) { moveTo(u, {p: 0, zone: "signi", slot: z}); onEnterField(u, 0, "hand"); return; } trashStack(S.P[0].signi[0].slice()); moveTo(u, {p: 0, zone: "signi", slot: 0}); onEnterField(u, 0, "hand"); }); }
	else if (isLrigR(r) || isAssistR(r)) { detach(u); var sl = isAssistR(r) ? 0 : 1; S.P[0].lrig[sl].push(u); C(u).up = true; await T.run(0, async function(){ onEnterField(u, 0, "ldeck"); }); }
	else if (d.use) { await T.run(0, async function(){ moveTo(u, {p: 0, zone: "check"}); await d.use(ctxFor(u)); }); }
	if (d.lb) { var x = T.put(0, id, "check"); await T.run(0, async function(){ await d.lb(ctxFor(x)); }); }
	if (onField(u)) { var acts = actsOf(u); for (var i = 0; i < acts.length; i++) { if (actUsable(u, acts[i])) await T.act(u, i); } }
	S.phase = "SIGNI"; if (isSigniU(u) && !C(u).down) await T.atk(u);
	await T.phase("END");
	return {errs: T.errs()};
};`;
(async () => {
	const browser = await chromium.launch(); const page = await browser.newPage(); const perr = [];
	page.on('pageerror', e => perr.push(e.message));
	await page.goto('file://' + __dirname + '/../battle.html'); await page.addScriptTag({ content: HARN + BODY });
	const ids = await page.evaluate(`cardData.filter(r=>new RegExp(${JSON.stringify(RE)}).test(r[0]) && (r[16]||"").trim()).map(r=>r[0])`);
	let bad = 0;
	for (let k = 0; k < ROUNDS; k++) for (const id of ids) {
		let r; try { r = await page.evaluate(`fuzzOne(${JSON.stringify(id)})`); } catch (e) { r = {ex: e.message}; }
		if (r.ex || (r.errs && r.errs.length) || perr.length) { bad++; console.log('BAD', id, JSON.stringify(r).slice(0, 400), perr.splice(0).join(' | ')); }
	}
	console.log('cards', ids.length, 'rounds', ROUNDS, 'bad', bad); await browser.close();
})();
