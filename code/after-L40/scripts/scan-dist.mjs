// npm run scan: looks for secrets in dist/, the folder every guest downloads (L39).
// Run it after `npm run build`. It fails (exit code 1) when it finds something, so CI turns red.
//
// Two kinds of checks:
// 1. Shapes of well-known secrets (a private key, an AWS key, a Stripe secret key, a GitHub or
//    npm token, a signed JWT).
// 2. The values in your .env files: a value whose name does NOT start with VITE_ must never
//    appear in dist/. VITE_ values are printed as a reminder: they are public by design.
import fs from "node:fs";
import path from "node:path";

const DIST = "dist";
const SHAPES = [
  ["private key", /-----BEGIN [A-Z ]*PRIVATE KEY-----/],
  ["AWS access key", /\bAKIA[0-9A-Z]{16}\b/],
  ["Stripe secret key", /\b[sr]k_(live|test)_[0-9a-zA-Z]{10,}/],
  ["GitHub token", /\bgh[pousr]_[A-Za-z0-9]{30,}/],
  ["npm token", /\bnpm_[A-Za-z0-9]{30,}/],
  [
    "signed JWT (a real token)",
    /\beyJ[A-Za-z0-9_-]{10,}\.eyJ[A-Za-z0-9_-]{10,}\.[A-Za-z0-9_-]{10,}/,
  ],
];

if (!fs.existsSync(DIST)) {
  console.error("No dist/ folder. Run `npm run build` first.");
  process.exit(1);
}

function files(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const p = path.join(dir, e.name);
    return e.isDirectory() ? files(p) : [p];
  });
}

// KEY=value lines of every .env file next to package.json
const envValues = fs
  .readdirSync(".")
  .filter((f) => f.startsWith(".env") && f !== ".env.example")
  .flatMap((f) =>
    fs
      .readFileSync(f, "utf8")
      .split(/\r?\n/)
      .map((line) => line.match(/^\s*([A-Z0-9_]+)\s*=\s*"?([^"#\r\n]*)"?/))
      .filter((m) => m && m[2].trim().length >= 6)
      .map((m) => ({ file: f, name: m[1], value: m[2].trim() })),
  );

const problems = [];
const reminders = new Set();
const all = files(DIST);
for (const file of all) {
  if (file.endsWith(".map"))
    problems.push(`${file}: a source map. It publishes your original source code.`);
  if (!/\.(js|mjs|css|html|json|txt|map)$/.test(file)) continue;
  const text = fs.readFileSync(file, "utf8");
  for (const [name, re] of SHAPES)
    if (re.test(text)) problems.push(`${file}: looks like a ${name}`);
  for (const v of envValues) {
    if (!text.includes(v.value)) continue;
    if (v.name.startsWith("VITE_"))
      reminders.add(`${v.name} (${v.file}) is in dist/: every guest can read it.`);
    else problems.push(`${file}: contains the value of ${v.name} from ${v.file}`);
  }
}

for (const r of reminders) console.log("note:", r);
if (problems.length) {
  console.error(`\n${problems.length} problem(s) in dist/:`);
  for (const p of problems) console.error("  ✗", p);
  process.exit(1);
}
console.log(`scan: ${all.length} files in dist/, no secrets found.`);
