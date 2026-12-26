import { execFileSync } from "node:child_process";

function git(args) {
  return execFileSync("git", args, { encoding: "utf8" }).trim();
}

function fail(message) {
  console.error(`Deploy blocked: ${message}`);
  process.exit(1);
}

let branch;
try {
  branch = git(["rev-parse", "--abbrev-ref", "HEAD"]);
} catch {
  fail("cannot determine the current git branch.");
}

if (branch !== "main") {
  fail(`current branch is "${branch}". Deploy only from main.`);
}

const status = git(["status", "--porcelain"]);
if (status) {
  fail("working tree is not clean. Commit or stash changes on main first.");
}

const local = git(["rev-parse", "HEAD"]);
let remote = "";
try {
  remote = git(["rev-parse", "origin/main"]);
} catch {
  fail("origin/main is not available. Fetch and push main first.");
}

if (local !== remote) {
  fail("local main is not synced with origin/main. Push main first.");
}

console.log(`Deploy guard passed: clean main at ${local}.`);
