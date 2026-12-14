import { spawn, spawnSync } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { copyStandaloneAssets } from "./copy-standalone-assets.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const port = process.env.PORT || "3019";
const ensure = path.join(root, "scripts", "ensure-schema.mjs");
const nextBin = path.join(root, "node_modules", "next", "dist", "bin", "next");

function loadRootEnv() {
  const file = path.join(root, ".env");
  if (!existsSync(file)) {
    console.warn("No .env beside the app. Login stays down until DATABASE_URL is set.");
    return;
  }
  for (const line of readFileSync(file, "utf8").split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const eq = trimmed.indexOf("=");
    if (eq <= 0) continue;
    const key = trimmed.slice(0, eq).trim();
    if (!/^[A-Za-z_][A-Za-z0-9_]*$/.test(key)) continue;
    let value = trimmed.slice(eq + 1).trim();
    if ((value.startsWith('"') && value.endsWith('"')) || (value.startsWith("'") && value.endsWith("'"))) value = value.slice(1, -1);
    if (!process.env[key]) process.env[key] = value;
  }
}

loadRootEnv();
if (!process.env.DATABASE_URL) console.warn("DATABASE_URL is empty. The login page cannot reach Postgres.");

const sync = spawnSync(process.execPath, [ensure], { cwd: root, env: process.env, stdio: "inherit" });
if ((sync.status ?? 1) !== 0) process.exit(sync.status ?? 1);

const env = { ...process.env, PORT: port, HOSTNAME: "0.0.0.0" };
const standalone = copyStandaloneAssets();
console.log(`Starting Shidbar on 0.0.0.0:${port}…`);
const child = standalone
  ? spawn(process.execPath, [standalone], { cwd: path.dirname(standalone), env, stdio: "inherit" })
  : spawn(process.execPath, [nextBin, "start", "--port", port, "--hostname", "0.0.0.0"], { cwd: root, env, stdio: "inherit" });
child.on("exit", (code, signal) => {
  if (signal) process.kill(process.pid, signal);
  process.exit(code ?? 1);
});
