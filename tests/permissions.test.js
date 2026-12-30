const test = require("node:test");
const assert = require("node:assert");
const fs = require("node:fs");
const path = require("node:path");

// Checks the shared rules that Claude Code's /permissions screen displays.
// It checks the file only, not how Claude Code applies the rules.
const settingsPath = path.join(__dirname, "..", ".claude", "settings.json");
const { permissions } = JSON.parse(fs.readFileSync(settingsPath, "utf8"));

function assertHasRules(list, expected) {
  for (const rule of expected) {
    assert.ok(permissions[list].includes(rule), `missing ${list} rule: ${rule}`);
  }
}

test("permissions allow running the tests", () => {
  assertHasRules("allow", ["Bash(npm test:*)", "PowerShell(npm test:*)"]);
});

test("permissions ask before git push", () => {
  assertHasRules("ask", ["Bash(git push:*)", "PowerShell(git push:*)"]);
});

test("permissions deny reading .env", () => {
  assertHasRules("deny", ["Read(./.env)"]);
});

test("permissions deny force-pushing from both shells", () => {
  for (const shell of ["Bash", "PowerShell"]) {
    assertHasRules("deny", [
      `${shell}(git push *--force*)`,
      `${shell}(git push -f*)`,
      `${shell}(git push * -f*)`,
    ]);
  }
});
