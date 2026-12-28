// verify/h*_body.js（手寫測試本體）＋ tmpl → h*.js
const fs = require('fs'); const d = __dirname;
const head = fs.readFileSync(d + '/verify/tmpl_head.js', 'utf8'), tail = fs.readFileSync(d + '/verify/tmpl_tail.js', 'utf8');
fs.readdirSync(d + '/verify').filter(f => /^h\d+_body\.js$/.test(f)).forEach(f => { const out = f.replace('_body', ''); fs.writeFileSync(d + '/' + out, head + fs.readFileSync(d + '/verify/' + f, 'utf8') + tail); console.log('built', out); });
