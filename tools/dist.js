// Vercel build: copies only the public files to dist/ and points canonical, share and sitemap URLs at the live domain.
// Vercel supplies the domain (it follows a custom domain automatically); set SITE_URL to override it.
const fs = require("fs"), path = require("path");
const root = path.join(__dirname, ".."), out = path.join(root, "dist");
const OLD = "https://dr-disha-jain-dental.vercel.app/";
const host = process.env.SITE_URL || process.env.VERCEL_PROJECT_PRODUCTION_URL;
const SITE = host ? "https://" + host.replace(/^https?:\/\//, "").replace(/\/+$/, "") + "/" : OLD;
const SKIP = new Set(["dist", "docs", "site", "tools", "data", "node_modules"]);
const FILES = /^(index\.html|404\.html|style\.css|main\.js|config\.js|robots\.txt|llms\.txt|llms-full\.txt|sitemap\.xml)$/;
fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(out);
for (const e of fs.readdirSync(root, { withFileTypes: true })) {
  if (e.name.startsWith(".") || SKIP.has(e.name)) continue;
  if (e.isDirectory() || FILES.test(e.name)) fs.cpSync(path.join(root, e.name), path.join(out, e.name), { recursive: true });
}
fs.cpSync(path.join(root, "site"), out, { recursive: true }); // site/ holds root files such as agents.md
let n = 0;
for (const f of fs.readdirSync(out, { recursive: true })) {
  if (!/\.(html|xml|txt|md)$/.test(f)) continue;
  const p = path.join(out, f), s = fs.readFileSync(p, "utf8");
  fs.writeFileSync(p, s.replace(`<base href="${OLD}">`, '<base href="/">').split(OLD).join(SITE)); n++;
}
console.log(`dist/: ${n} pages and feeds for ${SITE}`);
