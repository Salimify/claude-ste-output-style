#!/usr/bin/env node
/*
 * Cross-platform installer for the Simplified Technical English output style.
 * Runs on macOS, Linux, and Windows (Node.js only — no shell required).
 *
 * Usage:
 *   node install.js              Copy the style into <claude>/output-styles/
 *   node install.js --default    Also set it as the global default output style
 *
 * Honors CLAUDE_CONFIG_DIR; otherwise uses ~/.claude.
 */
"use strict";

const fs = require("fs");
const os = require("os");
const path = require("path");

const STYLE_NAME = "Simplified Technical English";
const STYLE_FILE = "simplified-technical-english.md";

const repoDir = __dirname;
const claudeDir =
  process.env.CLAUDE_CONFIG_DIR || path.join(os.homedir(), ".claude");
const stylesDir = path.join(claudeDir, "output-styles");
const settingsFile = path.join(claudeDir, "settings.json");

const src = path.join(repoDir, "output-styles", STYLE_FILE);
const dest = path.join(stylesDir, STYLE_FILE);

fs.mkdirSync(stylesDir, { recursive: true });
fs.copyFileSync(src, dest);
console.log(`Installed '${STYLE_NAME}' to ${dest}`);

if (process.argv.includes("--default")) {
  let settings = {};
  if (fs.existsSync(settingsFile)) {
    try {
      settings = JSON.parse(fs.readFileSync(settingsFile, "utf8"));
    } catch (err) {
      console.error(
        `Could not parse ${settingsFile} (${err.message}).\n` +
          `Add this line manually:  "outputStyle": "${STYLE_NAME}"`
      );
      process.exit(1);
    }
  }
  settings.outputStyle = STYLE_NAME;
  fs.writeFileSync(settingsFile, JSON.stringify(settings, null, 2) + "\n");
  console.log(`Set '${STYLE_NAME}' as the global default in ${settingsFile}`);
}

console.log("Done. Run '/output-style' in Claude Code to select it.");