#!/usr/bin/env node
/* Admin login setup. Run on the server:  npm run admin:setup
 * Creates (or resets) the single admin account and links an authenticator app (Google Authenticator,
 * Microsoft Authenticator, 1Password, Authy…). Nothing secret is ever written to the website code. */
import { DatabaseSync } from "node:sqlite";
import { createHmac, randomBytes, scryptSync } from "node:crypto";
import { createInterface } from "node:readline";
import fs from "node:fs";
import path from "node:path";
import QRCode from "qrcode";

const DATA_DIR = path.resolve(process.env.DATA_DIR || path.join(process.cwd(), ".data"));
fs.mkdirSync(DATA_DIR, { recursive: true });
const db = new DatabaseSync(path.join(DATA_DIR, "sites.db"));
db.exec(`CREATE TABLE IF NOT EXISTS admin (id INTEGER PRIMARY KEY CHECK (id = 1), email TEXT NOT NULL, pass_hash TEXT NOT NULL,
  totp_secret TEXT NOT NULL, totp_last_step INTEGER NOT NULL DEFAULT 0, updated_at INTEGER NOT NULL);
  CREATE TABLE IF NOT EXISTS sessions (token_hash TEXT PRIMARY KEY, created_at INTEGER NOT NULL, expires_at INTEGER NOT NULL, ip_hash TEXT NOT NULL DEFAULT '');`);

const rl = createInterface({ input: process.stdin, output: process.stdout, terminal: true });
const ask = (q, hidden = false) =>
  new Promise((res) => {
    if (!hidden) return rl.question(q, res);
    const write = rl._writeToOutput.bind(rl);
    rl._writeToOutput = (s) => (s.includes(q) ? write(s) : write("*"));
    rl.question(q, (a) => {
      rl._writeToOutput = write;
      process.stdout.write("\n");
      res(a);
    });
  });

const B32 = "ABCDEFGHIJKLMNOPQRSTUVWXYZ234567";
function b32(buf) {
  let bits = 0, v = 0, o = "";
  for (const b of buf) {
    v = (v << 8) | b; bits += 8;
    while (bits >= 5) { o += B32[(v >>> (bits - 5)) & 31]; bits -= 5; }
  }
  if (bits) o += B32[(v << (5 - bits)) & 31];
  return o;
}
function unb32(s) {
  let bits = 0, v = 0;
  const o = [];
  for (const c of s) {
    v = (v << 5) | B32.indexOf(c); bits += 5;
    if (bits >= 8) { o.push((v >>> (bits - 8)) & 255); bits -= 8; }
  }
  return Buffer.from(o);
}
function totp(secret, step) {
  const m = Buffer.alloc(8);
  m.writeBigUInt64BE(BigInt(step));
  const h = createHmac("sha1", unb32(secret)).update(m).digest();
  const o = h[h.length - 1] & 15;
  return String((h.readUInt32BE(o) & 0x7fffffff) % 1e6).padStart(6, "0");
}
function hash(pw) {
  const salt = randomBytes(16);
  const h = scryptSync(pw, salt, 64, { N: 32768, r: 8, p: 1, maxmem: 96 * 1024 * 1024 });
  return `scrypt$32768$${salt.toString("hex")}$${h.toString("hex")}`;
}

console.log("\n  Graphikardia admin setup  (data: " + DATA_DIR + ")\n");
const existing = db.prepare("SELECT email FROM admin WHERE id = 1").get();
if (existing) console.log(`  An admin exists (${existing.email}). Continuing replaces the password and 2FA and signs out all devices.\n`);

const email = (await ask("  Admin email: ")).trim().toLowerCase();
if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
  console.log("  That doesn't look like an email.");
  process.exit(1);
}
let pw = "";
for (;;) {
  pw = await ask("  New password (12+ characters): ", true);
  const again = await ask("  Repeat password: ", true);
  if (pw.length < 12) console.log("  Too short, use 12 or more characters.");
  else if (pw !== again) console.log("  Passwords don't match.");
  else break;
}
const secret = b32(randomBytes(20));
const uri = `otpauth://totp/Graphikardia%20Admin:${encodeURIComponent(email)}?secret=${secret}&issuer=Graphikardia%20Admin&algorithm=SHA1&digits=6&period=30`;
console.log("\n  Scan this with your authenticator app:\n");
console.log(await QRCode.toString(uri, { type: "terminal", small: true }));
console.log(`  Or enter this setup key manually: ${secret.match(/.{1,4}/g).join(" ")}\n`);
for (;;) {
  const code = (await ask("  Enter the 6-digit code the app shows now: ")).replace(/\s/g, "");
  const step = Math.floor(Date.now() / 30000);
  if ([step - 1, step, step + 1].some((s) => totp(secret, s) === code)) break;
  console.log("  That code didn't match. Check the phone's clock is set automatically and try again.");
}
db.prepare(
  `INSERT INTO admin (id, email, pass_hash, totp_secret, totp_last_step, updated_at) VALUES (1, ?, ?, ?, 0, ?)
   ON CONFLICT(id) DO UPDATE SET email = excluded.email, pass_hash = excluded.pass_hash, totp_secret = excluded.totp_secret,
   totp_last_step = 0, updated_at = excluded.updated_at`
).run(email, hash(pw), secret, Date.now());
db.prepare("DELETE FROM sessions").run();
console.log("\n  Done. Sign in at /admin with your email, password and the 6-digit code.\n");
rl.close();
