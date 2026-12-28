// 卡片文字 → 可自動驗證的效果規格
const NUM = s => parseInt(String(s).replace(/[^0-9]/g, ''), 10);
const TGT = /^対戦相手の(アップ状態の)?(?:パワー(\d+)以(下|上)の)?(?:レベル(\d)以下の)?シグニ1体を対象とし、/;
const ACT = [
  [/^それをバニッシュする$/, () => ({op: 'ban'})],
  [/^それを手札に戻す$/, () => ({op: 'bounce'})],
  [/^それをデッキの一番下に置く$/, () => ({op: 'bottom'})],
  [/^それをエナゾーンに置く$/, () => ({op: 'toEner'})],
  [/^それをトラッシュに置く$/, () => ({op: 'trash'})],
  [/^それをダウンし凍結する$/, () => ({op: 'downFreeze'})],
  [/^それをダウンする$/, () => ({op: 'down'})],
  [/^それを凍結する$/, () => ({op: 'freeze'})],
  [/^ターン終了時まで、それのパワーを-(\d+)する$/, m => ({op: 'minus', v: NUM(m[1])})],
  [/^ターン終了時まで、それは「【常】:アタックできない。」を得る$/, () => ({op: 'noAtk'})],
];
const COST = [[/^《無》を支払ってもよい、そうした場合、/, {pay: true}], [/^手札を1枚捨ててもよい、そうした場合、/, {disc: 1}]];
const SIMPLE = [
  [/^カードを(\d)枚引く$/, m => ({op: 'draw', n: +m[1]})],
  [/^【エナチャージ(\d)】(?:をする)?$/, m => ({op: 'ener', n: +m[1]})],
  [/^対戦相手は手札を(\d)枚捨てる$/, m => ({op: 'oppDisc', n: +m[1]})],
  [/^対戦相手のデッキの上からカードを(\d+)枚トラッシュに置く$/, m => ({op: 'oppMill', n: +m[1]})],
  [/^あなたのトラッシュからシグニ1枚を対象とし、それを手札に加える$/, () => ({op: 'trashToHand'})],
  [/^対戦相手のシグニを2体まで対象とし、それらをダウンする$/, () => ({op: 'down2'})],
  [/^対戦相手のルリグ1体を対象とし、それをダウンする$/, () => ({op: 'lrigDown'})],
  [/^対戦相手のルリグ1体を対象とし、ターン終了時まで、それは「【常】:アタックできない。」を得る$/, () => ({op: 'lrigNoAtk'})],
  [/^このターン、次にあなたがシグニによってダメージを受ける場合、代わりにダメージを受けない$/, () => ({op: 'shield'})],
  [/^このターン、次にあなたがルリグによってダメージを受ける場合、代わりにダメージを受けない$/, () => ({op: 'shieldL'})],
  [/^手札を1枚捨て、カードを3枚引く$/, () => ({op: 'disc1draw3'})],
];
function parseSent(s) {
  for (const [re, f] of SIMPLE) { const m = s.match(re); if (m) return f(m); }
  const t = s.match(TGT); if (!t) return null;
  let rest = s.slice(t[0].length), cost = {};
  for (const [re, c] of COST) if (re.test(rest)) { rest = rest.replace(re, ''); cost = c; }
  for (const [re, f] of ACT) { const m = rest.match(re); if (m) return Object.assign(f(m), {up: !!t[1], le: t[3] === '下' ? +t[2] : undefined, ge: t[3] === '上' ? +t[2] : undefined, lvle: t[4] ? +t[4] : undefined}, cost); }
  return null;
}
function prep(b) { return b.replace(/①/g, '\u2460').normalize('NFKC'); }
function parseSeq(body) {
  body = body.replace(/\([^()]*\)/g, '').replace(/\s+/g, '').replace(/。$/, '').replace(/「([^」]*)」/g, (m, x) => '「' + x.replace(/。/g, '\u3002\u0000') + '」').replace(/。そうした場合、/g, '、そうした場合、');
  const sents = body.split(/。(?!\u0000)/).map(x => x.replace(/\u3002\u0000/g, '。')); const ops = [];
  for (const s of sents) { const o = parseSent(s); if (!o) return null; ops.push(o); }
  return ops;
}
function parseBody(raw) {
  const b = raw.replace(/\s+/g, '').replace(/①/g, '\u0001').replace(/②/g, '\u0002').normalize('NFKC');
  const m = b.match(/^(?:どちらか1つを選ぶ|以下の2つから1つを選ぶ)。?\u0001(.+?)\u0002(.+)$/);
  if (m) { const a = parseSeq(m[1]), c = parseSeq(m[2]); return a && c ? {choose: [a, c]} : null; }
  const s = parseSeq(b); return s ? {seq: s} : null;
}
function specsOf(r) {
  const txt = String(r[16] || '').replace(/<br>/g, '\n'); const out = [];
  const lb = txt.match(/【ライフバースト】[:：]([^\n]+)/); if (lb) { const p = parseBody(lb[1]); if (p) out.push({kind: 'lb', ...p}); }
  if (/^(スペル|アーツ)$/.test(r[4])) { const main = txt.split('\n').filter(l => l.trim() && !/^【ライフバースト】/.test(l.trim()) && !/^[\(（]/.test(l.trim())).join(''); if (!/[【《]/.test(main.replace(/【エナチャージ\d】/g, '').replace(/《無》を支払ってもよい/g, ''))) { const p = parseBody(main); if (p) out.push({kind: 'use', ...p}); } }
  const enters = txt.split('\n').filter(l => /^【出】/.test(l.trim()));
  if (enters.length === 1 && /^【出】[:：]/.test(enters[0].trim())) { const p = parseBody(enters[0].trim().replace(/^【出】[:：]/, '')); if (p) out.push({kind: 'enter', ...p}); }
  return out;
}
module.exports = {specsOf, parseBody};
