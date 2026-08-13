// Ad-hoc syntax check (Claude helper, not part of the Sites build pipeline).
// Uses the globally available TypeScript compiler to transpile every
// .ts/.tsx file under app/ and report syntax-level diagnostics, since
// `npm install` cannot run in this sandbox (npm registry access is blocked).
// This does NOT replace `npm run build`, which Antonio should still run
// locally before relying on this code.
import ts from "typescript";
import { readFile } from "node:fs/promises";
import { globSync } from "node:fs";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..", "app");

function walk(dir, files = []) {
  const fs = require("node:fs");
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, files);
    else if (/\.(ts|tsx)$/.test(entry.name)) files.push(full);
  }
  return files;
}

import { createRequire } from "node:module";
const require = createRequire(import.meta.url);

const files = walk(root);
let hadError = false;

for (const file of files) {
  const source = await readFile(file, "utf8");
  const result = ts.transpileModule(source, {
    compilerOptions: {
      jsx: ts.JsxEmit.ReactJSX,
      target: ts.ScriptTarget.ES2022,
      module: ts.ModuleKind.ESNext,
      strict: true,
      isolatedModules: true,
    },
    reportDiagnostics: true,
    fileName: file,
  });

  const syntacticOnly = result.diagnostics?.filter((d) => d.category === ts.DiagnosticCategory.Error) ?? [];
  if (syntacticOnly.length) {
    hadError = true;
    console.log(`\n--- ${path.relative(root, file)} ---`);
    for (const d of syntacticOnly) {
      const message = ts.flattenDiagnosticMessageText(d.messageText, "\n");
      if (d.file && d.start !== undefined) {
        const { line, character } = d.file.getLineAndCharacterOfPosition(d.start);
        console.log(`  ${line + 1}:${character + 1}  ${message}`);
      } else {
        console.log(`  ${message}`);
      }
    }
  }
}

console.log(`\nChecked ${files.length} files.`);
if (hadError) {
  console.log("Syntax issues found (see above).");
  process.exit(1);
} else {
  console.log("No syntax errors found by transpileModule.");
}
