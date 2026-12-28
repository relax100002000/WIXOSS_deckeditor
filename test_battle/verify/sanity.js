const { chromium } = require('playwright'); const fs = require('fs');
(async () => { const b = await chromium.launch(); const pg = await b.newPage(); await pg.goto('file://' + __dirname + '/../../battle.html'); await pg.addScriptTag({content: fs.readFileSync(__dirname + '/../harness.js', 'utf8')}); await pg.addScriptTag({content: fs.readFileSync(__dirname + '/vf.js', 'utf8')});
for (const [id, kind, ops, ch] of [["WX26-P2-076","lb",[{op:"ban",le:5000}],null],["WX26-P2-076","lb",[{op:"ban",le:8000},{op:"draw",n:1}],null],["WX26-P2-090","lb",[{op:"down"}],null],["WX26-P2-054","lb",[{op:"bounce",up:false}],0]]) console.log(id, JSON.stringify(await pg.evaluate(`VF(${JSON.stringify(id)}, ${JSON.stringify(kind)}, ${JSON.stringify(ops)}, ${JSON.stringify(ch)})`)));
await b.close(); })();
