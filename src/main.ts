import { readFileSync, writeFileSync } from "node:fs";
import { analyze, demoResult, chartSVG, type Input } from "./core.ts";
import { serve } from "./servidor.ts";

const args = process.argv.slice(2).filter((a, i, arr) => a !== "--lang" && arr[i - 1] !== "--lang");
const cmd = args[0] ?? "demo";
if (cmd === "--version" || cmd === "version") console.log("ara1605 1.0.0");
else if (cmd === "demo") console.log(JSON.stringify(demoResult(), null, 2));
else if (cmd === "titrate") {
  if (!args[1]) { console.error("usage: ara1605 titrate exemplo/titulacao.json"); process.exit(2); }
  const input = JSON.parse(readFileSync(args[1], "utf8")) as Input;
  console.log(JSON.stringify(analyze(input), null, 2));
} else if (cmd === "grafico") {
  if (args[1]) writeFileSync(args[1], chartSVG()); else process.stdout.write(chartSVG());
} else if (cmd === "serve") serve();
else { console.error("commands: demo | titrate <file.json> | grafico [out.svg] | serve | --version"); process.exit(2); }
