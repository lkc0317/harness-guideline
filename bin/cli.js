#!/usr/bin/env node
"use strict";

const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");

const pkgRoot = path.resolve(__dirname, "..");
const skillSrc = path.join(pkgRoot, "skills", "project-lifecycle");
const triadSrc = path.join(skillSrc, "templates", "project-init");

const args = process.argv.slice(2);
const cmd = args[0];
const force = args.includes("--force");

function printHelp() {
  console.log(`harness-guideline CLI

Usage:
  npx harness-guideline init [--force]           Copy GOAL.md, TODO.md, DONE.md into current directory
  npx harness-guideline install-skill [--force]  Install project-lifecycle into ~/.agents/skills/
  npx harness-guideline --help                   Show this help
`);
}

function copyFileSafe(src, dest) {
  if (fs.existsSync(dest) && !force) {
    console.log(`skip (exists): ${dest}`);
    return;
  }
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.copyFileSync(src, dest);
  console.log(`created: ${dest}`);
}

function copyDirSafe(srcDir, destDir) {
  if (fs.existsSync(destDir) && !force) {
    console.log(`skip (exists): ${destDir} (use --force to overwrite)`);
    return;
  }
  fs.cpSync(srcDir, destDir, { recursive: true, force: true });
  console.log(`installed: ${destDir}`);
}

if (!cmd || cmd === "--help" || cmd === "-h" || cmd === "help") {
  printHelp();
  process.exit(0);
}

if (cmd === "init") {
  const cwd = process.cwd();
  for (const name of ["GOAL.md", "TODO.md", "DONE.md"]) {
    copyFileSafe(path.join(triadSrc, name), path.join(cwd, name));
  }
  process.exit(0);
}

if (cmd === "install-skill") {
  const dest = path.join(os.homedir(), ".agents", "skills", "project-lifecycle");
  copyDirSafe(skillSrc, dest);
  process.exit(0);
}

console.error(`Unknown command: ${cmd}\n`);
printHelp();
process.exit(1);
