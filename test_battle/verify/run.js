const { chromium } = require('playwright'); const fs = require('fs');
const s = {}; new Function('s', fs.readFileSync(__dirname + '/../../js/card_info.js', 'utf8') + ';s.c=cardData')(s);
const { specsOf } = require('./spec.js');
const re = new RegExp(process.argv[2] || '.');
const HARN = fs.readFileSync(__dirname + '/../harness.js', 'utf8'), VF = fs.readFileSync(__dirname + '/vf.js', 'utf8');
(async () => {
	const seen = new Set(), jobs = [];
	s.c.filter(r => re.test(r[0])).forEach(r => { if (seen.has(r[2])) return; seen.add(r[2]); specsOf(r).forEach(sp => { if (sp.choose) sp.choose.forEach((ops, i) => jobs.push({id: r[0], name: r[2], kind: sp.kind, ops, choice: i})); else jobs.push({id: r[0], name: r[2], kind: sp.kind, ops: sp.seq, choice: null}); }); });
	const b = await chromium.launch(); const pg = await b.newPage(); const perr = []; pg.on('pageerror', e => perr.push(e.message));
	await pg.goto('file://' + __dirname + '/../../battle.html'); await pg.addScriptTag({content: HARN}); await pg.addScriptTag({content: VF});
	let pass = 0, fail = 0, skip = 0; const out = [];
	for (const j of jobs) {
		let r; try { r = await Promise.race([pg.evaluate(`VF(${JSON.stringify(j.id)}, ${JSON.stringify(j.kind)}, ${JSON.stringify(j.ops)}, ${JSON.stringify(j.choice)})`), new Promise((_, rj) => setTimeout(() => rj(new Error('TIMEOUT')), 10000))]); } catch (e) { r = {fails: [e.message.slice(0, 100)]}; await pg.reload(); await pg.addScriptTag({content: HARN}); await pg.addScriptTag({content: VF}); }
		const errs = await pg.evaluate('S ? T.errs() : []').catch(() => []);
		if (r.skip) { skip++; continue; }
		const f = r.fails.concat(errs); if (f.length) { fail++; out.push(`FAIL ${j.id} ${j.name} [${j.kind}${j.choice != null ? '#' + (j.choice + 1) : ''}] ${JSON.stringify(j.ops.map(o => o.op))}: ${f.join(' / ')}`); } else pass++;
	}
	out.forEach(l => console.log(l));
	console.log('jobs', jobs.length, 'pass', pass, 'fail', fail, 'skip', skip, 'pageerrors', perr.slice(0, 3));
	await b.close();
})();
