#!/usr/bin/env node
/* Draw assets/fig/uk-float.svg, the RNLI's Float to Live, with the storybook people from assets/play/art.js.
   Run from the repository folder: node tools/figures/uk_float.js assets/fig */
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');
const ROOT = path.join(__dirname, '..', '..');
const out = process.argv[2] || path.join(ROOT, 'assets', 'fig');
const ctx = { SS: {}, console, Math, Object, Array, String, Number, JSON, parseInt, parseFloat, isNaN };
ctx.window = ctx; vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(ROOT, 'assets', 'play', 'art.js'), 'utf8'), ctx);
const A = ctx.SS.art;

const F = "font-family=\"'Source Sans 3', Arial, sans-serif\"";
const INK = '#1B1F1D';
function t(x, y, s, size, anchor, weight, fill) { return '<text x="' + x + '" y="' + y + '" ' + F + ' font-size="' + size + '" font-weight="' + (weight || 400) + '" text-anchor="' + (anchor || 'middle') + '" fill="' + (fill || INK) + '">' + s + '</text>'; }
function wave(y, w) { let d = 'M0 ' + y; for (let x = 0; x < w; x += 30) d += 'q15 -5 30 0'; return '<path d="' + d + '" fill="none" stroke="#DCEEF5" stroke-width="3"/>'; }

// side view: on the back, head tipped back, ears under, face and chest up
const p = A.who(1, { shirt: '#C8453A', pants: '#33404A', legs: 'short', foot: 'bare', tee: 1, weight: 0 });
const side = A.doll(326, 178, Object.assign({ mood: 'calm', view: 'side', rot: -90, k: 1.7, hip: [0, -68], neck: [1, -126], head: [-1, 0, -22], feet: [[-1, 0], [2, 0]], hands: [[16, -26], [20, -30]] }, p));
const defs = '<defs><linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#BFDDEB"/><stop offset="1" stop-color="#E9F2F1"/></linearGradient>' +
  '<linearGradient id="sw" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4F8FB0"/><stop offset="1" stop-color="#2D5F80"/></linearGradient><clipPath id="c1"><rect width="360" height="250" rx="12"/></clipPath><clipPath id="c2"><rect width="360" height="250" rx="12"/></clipPath></defs>';
const a = '<g transform="translate(24 46)"><g clip-path="url(#c1)"><g transform="translate(0 -20)"><rect width="360" height="280" fill="url(#sk)"/>' + side +
  '<rect x="0" y="171" width="360" height="109" fill="url(#sw)" opacity=".8"/>' + wave(171, 360) + '</g></g>' +
  '<rect width="360" height="250" rx="12" fill="none" stroke="#8A7350" stroke-width="2"/></g>';
// seen from above: arms and legs spread like a star
const q = A.who(4, { shirt: '#1E7145', pants: '#33404A', legs: 'short', foot: 'bare', tee: 1, weight: 0 });
const top = A.doll(0, 0, Object.assign({ mood: 'calm', k: 1.25, hands: [[-100, -100], [100, -100]], feet: [[-50, 0], [50, 0]], elbow: [-1, 1] }, q));
const b = '<g transform="translate(416 46)"><g clip-path="url(#c2)"><rect width="360" height="250" fill="#3F7FA2"/>' +
  '<path d="M20 40q20 -6 40 0t40 0M220 220q20 -6 40 0t40 0M260 50q20-6 40 0M30 200q20 -6 40 0" stroke="#9CC7DC" stroke-width="3" fill="none"/>' +
  '<g transform="translate(240 125) rotate(-90) translate(0 76)">' + top + '</g><rect width="360" height="250" fill="#3F7FA2" opacity=".16"/></g>' +
  '<rect width="360" height="250" rx="12" fill="none" stroke="#8A7350" stroke-width="2"/></g>';
const lab = t(204, 318, 'From the side: ears under, face up', 15, 'middle', 700) + t(596, 318, 'From above: spread out like a star', 15, 'middle', 700);
const steps = [['1', 'Fight the urge to thrash about or swim hard. Lean back, ears under the water.'],
  ['2', 'Spread your arms and legs. Small, gentle hand movements help you stay up.'],
  ['3', 'Breathe slowly. The first gasping shock of cold water passes in under a minute.'],
  ['4', 'It\u2019s fine if your legs sink. Everyone floats differently.'],
  ['5', 'When your breathing is calm, call for help or swim to safety.']];
let s = '';
steps.forEach(function (st, i) {
  const y = 350 + i * 28;
  s += '<circle cx="44" cy="' + (y - 5) + '" r="11" fill="#1F4D7A"/>' + t(44, y, st[0], 13, 'middle', 700, '#FFFFFF') + t(64, y, st[1], 15, 'start');
});
s += t(400, 504, 'Practise floating in a pool, with a lifeguard watching, so you know you can do it.', 14, 'middle', 700, '#1F4D7A');
const title = 'Float to live. A person floats on their back with their head tipped back, ears under the water and face up, arms and legs spread out. Five steps: lean back, spread out, breathe slowly, let your legs sink if they do, then call for help or swim to safety.';
const svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 524" role="img" aria-label="' + title + '"><title>' + title + '</title><rect width="800" height="524" fill="#FFFFFF"/>' + defs +
  t(400, 28, 'Fallen into cold water? Float to live', 19, 'middle', 700) + a + b + lab + s + '</svg>\n';
fs.writeFileSync(path.join(out, 'uk-float.svg'), svg);
