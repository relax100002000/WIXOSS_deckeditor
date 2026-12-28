// 全部重跑：t*.js／h*.js 情境測試 → 自動句型驗證 → 隨機整合測試 → 隨機對打
const { execSync } = require('child_process'); const fs = require('fs'); const d = __dirname;
const sh = (c, t) => { try { return execSync(c, {cwd: d, timeout: t || 600000, encoding: 'utf8'}); } catch (e) { return (e.stdout || '') + (e.stderr || ''); } };
let bad = 0;
fs.readdirSync(d).filter(f => /^[th]\d[0-9a-z]*\.js$/.test(f)).sort().forEach(f => { const o = sh('node ' + f); const s = o.split('\n').filter(l => /^pass|^FAIL/.test(l)); const last = s[s.length - 1] || 'no result'; if (!/fail 0/.test(last)) bad++; console.log(f.padEnd(8), last); s.filter(l => /^FAIL/.test(l)).forEach(l => console.log('   ' + l.slice(0, 200))); });
const v = sh('node verify/run.js .'); console.log('verify  ', (v.match(/^jobs.*$/m) || ['?'])[0]); v.split('\n').filter(l => /^FAIL/.test(l)).forEach(l => console.log('   ' + l.slice(0, 200)));
console.log('fuzz    ', (sh('node fuzz.js . 1').match(/^cards.*$/m) || ['?'])[0]);
console.log('bot     ', (sh('node bot.js 4').match(/^games.*$/m) || ['?'])[0]);
console.log(bad ? '情境測試有 ' + bad + ' 個檔案未全部通過（t1d／t2g／t31 偶有隨機失敗，重跑可過）' : '情境測試全部通過');
