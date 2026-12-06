#!/usr/bin/env node
// Prints, per release tag of manifest.json, the `gh release create` command for the files scripts/mirror.mjs staged,
// with notes naming each file's license and credit. Runs them only with --publish, and never for a tag that exists.
//   node scripts/release.mjs [--stage <dir>] [--publish] [tag...]
import { spawnSync } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { parseArgs } from "node:util";

const { values, positionals } = parseArgs({
    allowPositionals: true,
    options: { stage: { type: "string", default: "stage" }, publish: { type: "boolean", default: false } },
});
const root = new URL("..", import.meta.url).pathname;
const { files } = JSON.parse(readFileSync(join(root, "manifest.json"), "utf8"));
const stage = resolve(root, values.stage);
const tags = [...new Set(files.map((e) => e.tag))].filter((tag) => positionals.length === 0 || positionals.includes(tag));

for (const tag of tags) {
    const entries = files.filter((e) => e.tag === tag);
    const paths = entries.map((e) => join(stage, tag, e.name));
    const missing = paths.filter((p) => !existsSync(p));
    const notes = [
        `Mirrored for the himmelszelt libraries; not under their MIT license. See LICENSES.md.`,
        "",
        ...entries.map((e) =>
            [`- \`${e.name}\` (${e.kind}${e.made ? `, made by \`${e.made}\`` : `, from ${e.original}`}), ${e.size} bytes,`,
             `  SHA-256 ${e.sha256}. License: ${e.license}. Credit: ${e.credit}.`].join("\n"),
        ),
    ].join("\n");
    mkdirSync(join(stage, tag), { recursive: true });
    const notesFile = join(stage, tag, "NOTES.md");
    writeFileSync(notesFile, `${notes}\n`);
    const command = ["gh", "release", "create", tag, ...paths, "--title", tag, "--notes-file", notesFile];
    console.log(`\n${tag}: ${entries.length} files${missing.length ? `, missing ${missing.join(", ")}: run scripts/mirror.mjs` : ""}`);
    console.log(command.map((a) => (/\s/.test(a) ? `"${a}"` : a)).join(" "));
    if (!values.publish || missing.length) continue;
    if (spawnSync("gh", ["release", "view", tag], { stdio: "ignore" }).status === 0) {
        console.log(`${tag} exists: a published release is never changed`);
        continue;
    }
    spawnSync(command[0], command.slice(1), { stdio: "inherit" });
}
