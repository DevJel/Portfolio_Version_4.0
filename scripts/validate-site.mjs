import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const routes = [
  "contact/index.html",
  "showcase/leadmaster/index.html",
  "showcase/proctorava/index.html",
  "showcase/jels-kitchenwares/index.html",
  "showcase/hr-information-system/index.html",
  "showcase/master-ai/index.html",
  "showcase/knowledge-center/index.html",
  "showcase/bolekpad/index.html",
  "showcase/online-printing-store/index.html",
  "showcase/developers-playground/index.html",
];
const errors = [];
const exists = rel => fs.existsSync(path.join(root, rel));
function walk(dir, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if ([".git", "node_modules"].includes(entry.name)) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, out);
    else out.push(full);
  }
  return out;
}
function localTarget(page, raw) {
  if (!raw || raw.startsWith("#") || /^(https?:|mailto:|tel:|data:|javascript:|blob:)/i.test(raw)) return null;
  let pathname;
  try { pathname = decodeURIComponent(raw.split(/[?#]/)[0]); } catch { return null; }
  const target = path.normalize(pathname.startsWith("/") ? path.join(root, pathname.slice(1)) : path.resolve(path.dirname(page), pathname));
  if (target !== root && !target.startsWith(root + path.sep)) return null;
  if (exists(path.relative(root, target)) && fs.statSync(target).isDirectory()) return path.join(target, "index.html");
  if (!path.extname(target) && exists(path.relative(root, target + ".html"))) return target + ".html";
  return target;
}
for (const file of ["index.html","404.html","Jelvan_Ricolcol_Resume.pdf","favicon.svg","robots.txt","sitemap.xml","_headers","wrangler.jsonc","wrangler.mailer.jsonc","functions/api/contact.js","worker/mailer.js","worker/smtp.js","assets/v4-navigation.css","assets/v4-navigation.js","assets/v4-contact.css","assets/v4-contact.js"]) {
  if (!exists(file)) errors.push("Missing required root file: " + file);
}
for (const route of routes) if (!exists(route)) errors.push("Missing project route: " + route);
for (const route of routes) {
  const html = exists(route) ? fs.readFileSync(path.join(root,route),"utf8") : "";
  if (!html.includes('/assets/v4-navigation.css') || !html.includes('/assets/v4-navigation.js')) errors.push(route + ": missing shared V4 menu");
}
const htmlFiles = walk(root).filter(file => file.endsWith(".html") && !path.relative(root, file).startsWith("assets" + path.sep));
for (const file of htmlFiles) {
  const html = fs.readFileSync(file, "utf8");
  const rel = path.relative(root, file);\n  if ((rel === "index.html" || rel.startsWith("contact/") || rel.startsWith("showcase/")) && (!html.includes("/assets/v4-navigation.css") || !html.includes("/assets/v4-navigation.js"))) errors.push(rel + ": missing shared V4 menu");
  if (!/<html\b[^>]*\blang=/i.test(html)) errors.push(rel + ": missing html lang");
  if (!/<title>[^<]+<\/title>/i.test(html)) errors.push(rel + ": missing title");
  if (rel !== "404.html" && !/<meta\s+name=["']description["']/i.test(html)) errors.push(rel + ": missing meta description");
  const ids = [...html.matchAll(/\bid=["']([^"']+)["']/gi)].map(m => m[1]);
  const dup = [...new Set(ids.filter((id,i) => ids.indexOf(id) !== i))];
  if (dup.length) errors.push(rel + ": duplicate IDs " + dup.join(", "));
  for (const m of html.matchAll(/<img\b[^>]*>/gi)) if (!/\balt\s*=/.test(m[0])) errors.push(rel + ": image missing alt text");
  if (/<figure\s+class=["']carousel-slide["']\s*>\s*<\/figure>/i.test(html)) errors.push(rel + ": empty carousel slide");
  for (const m of html.matchAll(/\b(?:src|href)=["']([^"']+)["']/gi)) {
    const target = localTarget(file, m[1]);
    if (target && !fs.existsSync(target)) errors.push(rel + ': broken local reference "' + m[1] + '"');
  }
}
const sitemap = exists("sitemap.xml") ? fs.readFileSync(path.join(root,"sitemap.xml"),"utf8") : "";
for (const route of ["/", "/contact/", ...routes.map(route => "/" + route.replace(/index\.html$/, ""))]) {
  if (!sitemap.includes(route)) errors.push("sitemap.xml missing route " + route);
}
if (!fs.readFileSync(path.join(root,"functions/api/contact.js"),"utf8").includes("CONFIRMATION_BCC")) errors.push("Contact function is missing visitor confirmation BCC rule");
if (!fs.readFileSync(path.join(root,"wrangler.jsonc"),"utf8").includes('"binding": "MAILER"')) errors.push("Pages configuration is missing the mailer service binding");
if (!fs.readFileSync(path.join(root,"wrangler.jsonc"),"utf8").includes('"binding": "MAILER"')) errors.push("Pages configuration is missing the mailer service binding");
if (!fs.readFileSync(path.join(root,"wrangler.jsonc"),"utf8").includes('"service": "jelvan-portfolio-v4-mailer"')) errors.push("Pages configuration is not bound to the isolated V4 mailer");
if (!fs.readFileSync(path.join(root,"wrangler.mailer.jsonc"),"utf8").includes('"name": "jelvan-portfolio-v4-mailer"')) errors.push("V4 mailer deployment configuration is missing or misnamed");
if (errors.length) {
  console.error("V4 site validation failed:");
  for (const error of errors) console.error(" - " + error);
  process.exitCode = 1;
} else {
  console.log("V4 site validation passed: " + htmlFiles.length + " HTML documents, " + routes.length + " project routes plus contact page, local references, metadata, and sitemap.");
}
