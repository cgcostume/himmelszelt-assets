#!/usr/bin/env node
// Stages the files of manifest.json for a release: each source downloaded from its original URL, each built file copied
// from a himmelszelt checkout, every one checked against the manifest's size and SHA-256. Publishes nothing.
//   node scripts/mirror.mjs [--stage <dir>] [--from <himmelszelt>] [name...]
import { spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import { copyFileSync, existsSync, mkdirSync, readFileSync, renameSync, rmSync, statSync } from "node:fs";
import { join, resolve } from "node:path";
import { parseArgs } from "node:util";

const { values, positionals } = parseArgs({
    allowPositionals: true,
    options: { stage: { type: "string", default: "stage" }, from: { type: "string", default: "../himmel" } },
});
const root = new URL("..", import.meta.url).pathname;
const { files } = JSON.parse(readFileSync(join(root, "manifest.json"), "utf8"));
const stage = resolve(root, values.stage);
const checkout = resolve(root, values.from);
const sha256 = (path) => createHash("sha256").update(readFileSync(path)).digest("hex");
// Where a built file of a package lies in a checkout.
const builtAt = (entry) => join(checkout, "packages", entry.package, "data", entry.name);

let bad = 0;
for (const entry of files.filter((e) => positionals.length === 0 || positionals.includes(e.name))) {
    const target = join(stage, entry.tag, entry.name);
    mkdirSync(join(stage, entry.tag), { recursive: true });
    if (!existsSync(target)) {
        if (entry.kind === "source") {
            const part = `${target}.part`;
            const run = spawnSync("curl", ["-fsSL", "--retry", "3", "-o", part, entry.original], { stdio: "inherit" });
            if (run.status !== 0) {
                rmSync(part, { force: true });
                console.log(`${entry.name}: download from ${entry.original} failed`);
                bad++;
                continue;
            }
            renameSync(part, target);
        } else if (existsSync(builtAt(entry))) copyFileSync(builtAt(entry), target);
        else {
            console.log(`${entry.name}: not built at ${builtAt(entry)}; made by ${entry.made}`);
            bad++;
            continue;
        }
    }
    const [size, sha] = [statSync(target).size, sha256(target)];
    const ok = size === entry.size && sha === entry.sha256;
    if (!ok) bad++;
    console.log(`${ok ? "ok      " : "DIFFERS "} ${entry.tag}/${entry.name} ${size} ${sha}`);
}
process.exit(bad === 0 ? 0 : 1);
