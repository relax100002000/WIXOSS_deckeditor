// 用法：node ai_match.js <局數> <牌組A> <牌組B|ALL> [cpuB=ai|rand]
// 牌組：構築済み名稱，或 decks/xxx.txt
const { chromium } = require('playwright'); const fs = require('fs');
const HARN = fs.readFileSync(__dirname + '/harness.js', 'utf8');
const N = +process.argv[2] || 10, A = process.argv[3] || 'decks/yumegen.txt', Bs = process.argv[4] || 'ALL', MODE = process.argv[5] || 'ai';
const code = d => d.endsWith('.txt') ? fs.readFileSync(__dirname + '/' + d, 'utf8') : null;
(async () => {
	const browser = await chromium.launch(); const page = await browser.newPage(); const perr = [];
	page.on('pageerror', e => perr.push(e.message));
	await page.route(/takaratomy/, r => r.abort());
	await page.goto('file://' + __dirname + '/../battle.html'); await page.addScriptTag({ content: HARN });
	const all = await page.evaluate('STRUCT_DECKS.map(s=>s[0])');
	const opps = Bs === 'ALL' ? all : Bs.split('|');
	const stat = {}; let wins = 0, games = 0, bad = 0;
	for (let g = 0; g < N; g++) {
		const B = opps[g % opps.length], first = g % 2;
		const r = await page.evaluate(async ([a, ac, b, bc, first, mode, cfg0, cfg1]) => {
			const dk = n => ({name: n, code: n.endsWith('.txt') ? null : T.deck(n)});
			const da = {name: a, code: ac || T.deck(a)}, db = {name: b, code: bc || T.deck(b)};
			CPU = [true, true]; AI.cfg = [JSON.parse(cfg0 || '{}'), JSON.parse(cfg1 || '{}')]; if (!AI.answerReal) AI.answerReal = AI.answer;
			AI.answer = mode === 'rand' ? function(p, spec){ if (p === 0) return AI.answerReal(p, spec);
				if (spec.k === 'yn') return Math.random() < 0.7; if (spec.k === 'opt') return Math.floor(Math.random() * spec.opts.length);
				if (spec.k === 'pick') { var mx = Math.min(spec.max == null ? 1 : spec.max, spec.uids.length), mn = Math.min(spec.min || 0, spec.uids.length); return shuffleArr(spec.uids.slice()).slice(0, mn + Math.floor(Math.random() * (mx - mn + 1))); }
				if (spec.k === 'slot') return spec.slots[Math.floor(Math.random() * spec.slots.length)];
				return AI.answerReal(p, spec); } : AI.answerReal; AI.delay = 0; AI.stepN = 0; AI.busy = false; if (AI.timer) { clearTimeout(AI.timer); AI.timer = null; }
			window.__autoAsk = undefined;
			newGame([da, db], first, true, true);
			const t0 = Date.now(); let last = -1, same = 0;
			while (S.winner == null && S.turn < 40 && Date.now() - t0 < 120000) {
				await new Promise(r => setTimeout(r, 20));
				const k = S.log.length + ':' + S.phase + ':' + S.turn; if (k === last) same++; else { same = 0; last = k; }
				if (same > 150) return {stuck: true, phase: S.phase, turn: S.turn, tp: S.tp, pend: S.pending && S.pending.type, log: S.log.slice(-6).map(l => l.m)};
			}
			return {winner: S.winner, turn: S.turn, life: [S.P[0].life.length, S.P[1].life.length], why: (S.log.filter(l => l.m.indexOf('★') >= 0)[0] || {}).m, center: [center(0) != null ? CR(center(0))[NAME] : '', center(1) != null ? CR(center(1))[NAME] : ''], err: S.log.filter(l => l.m.indexOf('⚠') >= 0).map(l => l.m).slice(0, 3), full: (syncLogAll(), LOGALL.map(l => l.m))};
		}, [A, code(A), B, code(B), first, MODE, process.env.CFG0, process.env.CFG1]);
		games++; if (process.env.LOGDIR && r.full) fs.writeFileSync(process.env.LOGDIR + '/g' + g + '.txt', r.full.join('\n')); delete r.full;
		if (r.stuck || (r.err && r.err.length) || perr.length) { bad++; console.log('BAD', B, JSON.stringify(r).slice(0, 700), perr.splice(0).join(' | ')); continue; }
		const w = r.winner === 0; if (w) wins++;
		stat[B] = stat[B] || [0, 0]; stat[B][w ? 0 : 1]++;
		console.log((w ? 'WIN ' : 'LOSE') + ' vs ' + B + (first ? '(後)' : '(先)') + ' t' + r.turn + ' life ' + r.life + ' ' + (r.center || []).join('/') + ' ' + (r.why || ''));
	}
	console.log('\n勝率', wins + '/' + (games - bad), 'bad', bad); for (const k in stat) console.log('  ', k, stat[k].join('-'));
	await browser.close();
})();
