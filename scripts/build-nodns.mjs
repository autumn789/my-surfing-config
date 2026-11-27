import fs from "node:fs"
import path from "node:path"
import { fileURLToPath } from "node:url"

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const rootDir = path.resolve(__dirname, "..")
const sourcePath = path.join(rootDir, "fork_yarnet_heavytraffic.js")
const targetPath = path.join(rootDir, "fork_yarnet_heavytraffic_nodns.js")

/**
 * Replace an exact substring once; fail fast if missing or ambiguous.
 * @param {string} content
 * @param {string} search
 * @param {string} replacement
 * @param {string} label
 * @returns {string}
 */
function replaceExactOnce(content, search, replacement, label) {
  const parts = content.split(search)
  if (parts.length !== 2) {
    throw new Error(
      `Expected exactly 1 match for ${label}, found ${parts.length - 1}.`,
    )
  }
  return parts.join(replacement)
}

let content = fs.readFileSync(sourcePath, "utf8").replace(/\r\n/g, "\n")

content = replaceExactOnce(
  content,
  "// https://raw.githubusercontent.com/autumn789/my-surfing-config/refs/heads/main/fork_yarnet_heavytraffic.js",
  [
    "// https://raw.githubusercontent.com/autumn789/my-surfing-config/refs/heads/main/fork_yarnet_heavytraffic_nodns.js",
    "// AUTO-GENERATED from fork_yarnet_heavytraffic.js — DO NOT EDIT DIRECTLY.",
  ].join("\n"),
  "header Raw URL",
)

content = replaceExactOnce(
  content,
  "const overrideDns = true",
  "const overrideDns = false",
  "overrideDns toggle",
)

const existing = fs.existsSync(targetPath)
  ? fs.readFileSync(targetPath, "utf8")
  : null

if (existing === content) {
  console.log("fork_yarnet_heavytraffic_nodns.js is already up to date.")
} else {
  fs.writeFileSync(targetPath, content, "utf8")
  console.log("Generated fork_yarnet_heavytraffic_nodns.js.")
}
