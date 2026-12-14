import { spawnSync } from "node:child_process";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const sqlFile = path.join(root, "scripts", "ensure-schema.sql");
const prismaCli = path.join(root, "node_modules", "prisma", "build", "index.js");

const result = spawnSync(process.execPath, [prismaCli, "db", "execute", "--file", sqlFile, "--schema", "prisma/schema.prisma"], {
  cwd: root,
  env: process.env,
  stdio: "inherit",
});
if ((result.status ?? 1) !== 0) {
  console.error("Shidbar schema sync failed.");
  process.exit(result.status ?? 1);
}
console.log("Shidbar schema is up to date.");
