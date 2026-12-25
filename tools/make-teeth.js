// Draws the treatment illustrations into assets/teeth/<treatment slug>.svg. Run: node tools/make-teeth.js
const fs = require("fs"), path = require("path");
const out = path.join(__dirname, "..", "assets", "teeth");
const T = "M50 14C41 6 20 6 16 26c-3 15 4 24 7 38 3 15 4 30 11 30 8 0 6-26 16-26s8 26 16 26c7 0 8-15 11-30 3-14 10-23 7-38C80 6 59 6 50 14z";
const grad = (id, x2, y2, ...s) => `<linearGradient id="${id}" x1="0" y1="0" x2="${x2}" y2="${y2}">${s.map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`).join("")}</linearGradient>`;
const DEFS = `<defs>${grad("en", 1, 1, [0, "#fff"], [.55, "#fdf7f3"], [1, "#e3d3d0"])}${grad("gd", 1, 1, [0, "#ffe9b0"], [.5, "#f2b640"], [1, "#c98312"])}${grad("mt", 1, 0, [0, "#8d9bb0"], [.4, "#eef3f9"], [1, "#74839b"])}${grad("rd", 0, 1, [0, "#ff7d8c"], [1, "#d7263d"])}${grad("gm", 0, 1, [0, "#ffa9b3"], [1, "#ee6f80"])}<filter id="sh" x="-30%" y="-20%" width="160%" height="160%"><feDropShadow dx="0" dy="5" stdDeviation="4" flood-color="#5a1420" flood-opacity=".22"/></filter><clipPath id="ct"><path d="${T}"/></clipPath></defs>`;
const shine = '<path d="M27 22c3-7 10-8 15-6" stroke="#fff" stroke-width="5" stroke-linecap="round" fill="none"/>';
const tooth = (x = "") => `<g filter="url(#sh)"><path d="${T}" fill="url(#en)"/>${shine}${x}</g>`;
const star = (x, y, s) => `<path transform="translate(${x} ${y}) scale(${s})" d="M0-10L2.6-2.6 10 0 2.6 2.6 0 10-2.6 2.6-10 0-2.6-2.6z" fill="#ffc04a"/>`;
const at = (x, y, s, g, r = 0) => `<g transform="translate(${x} ${y}) rotate(${r} ${50 * s} ${50 * s}) scale(${s})">${g}</g>`;
const row = (y = 34, h = 34) => `<g filter="url(#sh)">${[4, 23, 42, 61, 80].map((x, i) => `<rect x="${x}" y="${y + [0, 2, 3, 2, 0][i]}" width="17.5" height="${h + [-4, 0, 2, 0, -4][i]}" rx="7" fill="url(#en)"/>`).join("")}</g>`;
const gum = y => `<path d="M2 ${y}c14-12 28-10 34 0 5 8 23 8 28 0 6-10 20-12 34 0v${94 - y}c0 4-2 6-6 6H8c-4 0-6-2-6-6z" fill="url(#gm)"/>`;
const heart = (x, y, s) => `<path transform="translate(${x} ${y}) scale(${s})" d="M0 6C-3-4-16-4-16 7c0 9 11 14 16 20 5-6 16-11 16-20C16-4 3-4 0 6z" fill="url(#rd)"/>`;
const ART = {
  "root-canal-treatment": tooth('<path d="M50 30c-9 0-14 5-13 13 1 7 3 9 2 20-1 9 0 14-1 20M50 30c9 0 14 5 13 13-1 7-3 9-2 20 1 9 0 14 1 20" stroke="url(#rd)" stroke-width="5.5" stroke-linecap="round" fill="none"/><ellipse cx="50" cy="36" rx="12" ry="8" fill="#ef5468"/>'),
  "dental-fillings": tooth('<path d="M34 29c6-6 12 1 17-3s12-1 14 5-6 12-14 11-20-5-17-13z" fill="#ffd9a8" stroke="#ef5468" stroke-width="2.4" stroke-dasharray="4 3"/>') + star(84, 20, .9),
  "dental-crowns": tooth(`<g clip-path="url(#ct)"><path d="M0 0h100v40c-10 7-18-3-28 2s-15 4-24 0-20 4-48-2z" fill="url(#gd)"/></g>${shine}`),
  "dental-bridges": `${gum(74)}${at(-2, 22, .44, tooth())}${at(58, 22, .44, tooth())}<g filter="url(#sh)"><path d="M50 28c-5-4-15-3-16 7-1 8 2 14 4 24 1 5 23 5 24 0 2-10 5-16 4-24-1-10-11-11-16-7z" fill="url(#gd)"/></g><path d="M22 38h56" stroke="url(#gd)" stroke-width="5" stroke-linecap="round"/>`,
  "dentures": `<g filter="url(#sh)"><path d="M6 34c0-20 88-20 88 0 0 12-2 20-6 26H12C8 54 6 46 6 34z" fill="url(#gm)"/>${[12, 27, 42.5, 58, 73].map((x, i) => `<rect x="${x}" y="${[46, 49, 50, 49, 46][i]}" width="15" height="${[24, 28, 30, 28, 24][i]}" rx="6" fill="url(#en)"/>`).join("")}</g>`,
  "tooth-extraction": gum(72) + at(9, -4, .82, tooth()) + '<path d="M88 40V16m-7 8l7-8 7 8" stroke="#d7263d" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',
  "wisdom-tooth-removal": at(-4, 6, .62, tooth()) + gum(56) + at(42, 34, .58, tooth(), -48),
  "teeth-whitening": tooth() + star(84, 20, 1.3) + star(13, 58, .8) + star(88, 62, .7),
  "dental-veneers": tooth() + '<g transform="translate(14 6) rotate(8 50 50)"><path d="M62 20c12-4 22 4 21 20-1 14-6 26-12 38-6-2-14-6-16-14-3-14-4-38 7-44z" fill="#fff" fill-opacity=".9" stroke="#ff8b99" stroke-width="2.4"/></g>',
  "dental-bonding": tooth('<g clip-path="url(#ct)"><path d="M58 0h42v34c-12 4-16-6-26-4S56 14 58 0z" fill="#ffd0b8"/><path d="M58 0c-2 14 6 32 16 30s14 8 26 4" fill="none" stroke="#ef5468" stroke-width="2.4"/></g>') + star(90, 50, .8),
  "smile-design": '<g filter="url(#sh)"><path d="M4 34c28 8 64 8 92 0-6 32-24 46-46 46S10 66 4 34z" fill="url(#rd)"/><path d="M13 41c24 6 50 6 74 0-6 17-20 24-37 24S19 58 13 41z" fill="url(#en)"/><path d="M27 44l3 15M39 46l2 18M50 46v19M61 46l-2 18M73 44l-3 15" stroke="#e3d3d0" stroke-width="1.6"/></g>' + star(84, 18, 1) + star(66, 14, .5),
  "dental-implants": '<g filter="url(#sh)"><path d="M50 6C42 0 24 1 22 18c-1 10 4 16 8 26h40c4-10 9-16 8-26C76 1 58 0 50 6z" fill="url(#en)"/><rect x="41" y="44" width="18" height="8" rx="2" fill="url(#mt)"/><path d="M38 54h24l-4 36c-2 7-14 7-16 0z" fill="url(#mt)"/><path d="M36 60l28 5M37 68l26 5M39 76l22 5M41 84l17 4" stroke="#66758c" stroke-width="3" stroke-linecap="round"/></g>',
  "scaling-and-polishing": tooth() + '<path d="M95 88L74 50c-3-6-8-8-14-5" fill="none" stroke="url(#mt)" stroke-width="5" stroke-linecap="round"/><path d="M95 88L84 68" stroke="#d7263d" stroke-width="8" stroke-linecap="round"/>' + star(14, 16, .8),
  "deep-cleaning": at(9, 0, .82, tooth()) + `<g opacity=".72">${gum(56)}</g><g fill="#c98312"><circle cx="27" cy="70" r="3"/><circle cx="33" cy="79" r="2.4"/><circle cx="73" cy="70" r="3"/><circle cx="67" cy="79" r="2.4"/></g><path d="M88 22v24m-6-7l6 7 6-7" stroke="#d7263d" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,
  "gum-treatment": at(9, 0, .82, tooth()) + gum(60) + heart(50, 68, .85).replace("url(#rd)", "#fff"),
  "kids-dentistry": tooth('<circle cx="38" cy="38" r="4" fill="#3d1a20"/><circle cx="62" cy="38" r="4" fill="#3d1a20"/><path d="M40 48c4 8 16 8 20 0" fill="none" stroke="#3d1a20" stroke-width="3.4" stroke-linecap="round"/><circle cx="29" cy="47" r="5" fill="#ffb3bd"/><circle cx="71" cy="47" r="5" fill="#ffb3bd"/>') + heart(88, 10, .42),
  "braces": row() + `<path d="M4 52c30 5 62 5 92 0" fill="none" stroke="#74839b" stroke-width="2.6"/>${[12.7, 31.7, 50.7, 69.7, 88.7].map((x, i) => `<rect x="${x - 4.5}" y="${[48, 50, 50.6, 50, 48][i]}" width="9" height="9" rx="2.4" fill="${i % 2 ? "#ef5468" : "url(#mt)"}"/>`).join("")}`,
  "clear-aligners": row(28, 34) + '<path d="M1 44c30 6 68 6 98 0v18c0 9-7 14-16 15-22 3-44 3-66 0C8 76 1 71 1 62z" fill="#9fd4f5" fill-opacity=".5" stroke="#5fb0e3" stroke-width="2"/><path d="M8 52c8 2 14 3 22 3" stroke="#fff" stroke-width="3" stroke-linecap="round" fill="none"/>'
};
fs.mkdirSync(out, { recursive: true });
for (const k in ART) {
  // keep only the gradients each drawing uses
  const defs = DEFS.replace(/<(linearGradient|clipPath|filter) id="(\w+)"[\s\S]*?<\/\1>/g, (m, _, id) => ART[k].includes(`#${id})`) ? m : "");
  fs.writeFileSync(path.join(out, k + ".svg"), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-4 -4 108 112">${defs}${ART[k]}</svg>`);
}
console.log(Object.keys(ART).length + " illustrations");
