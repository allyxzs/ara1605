import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { pageHTML } from "../src/pagina.ts";
import { makeServer } from "../src/servidor.ts";

test("trilingual page: selector, storage, same keys x3", () => {
  for (const s of ['"en":{', '"pt":{', '"es":{', 'data-lang="en"', 'data-lang="pt"', 'data-lang="es"', "localStorage", "ara1605-lang"])
    assert.ok(pageHTML.includes(s), `missing ${s}`);
  for (const k of ["title", "subtitle", "hero", "note", "run", "demo", "input", "result", "waiting"]) {
    const count = pageHTML.split(`"${k}":`).length - 1;
    assert.equal(count, 3, `key ${k} x${count}`);
  }
});

test("READMEs exist and link each other", () => {
  const en = readFileSync(new URL("../README.md", import.meta.url), "utf8");
  assert.ok(en.includes("README.pt-BR.md") && en.includes("README.es.md") && en.includes("assets/demo.gif"));
  for (const f of ["README.pt-BR.md", "README.es.md"]) {
    const b = readFileSync(new URL(`../${f}`, import.meta.url), "utf8");
    assert.ok(b.includes("README.md"), f);
  }
});

test("health and demo endpoints", async () => {
  const srv = makeServer();
  await new Promise<void>((r) => srv.listen(0, "127.0.0.1", r));
  const addr = srv.address() as { port: number };
  try {
    const h = await (await fetch(`http://127.0.0.1:${addr.port}/api/health`)).json() as any;
    assert.deepEqual(h, { ok: true, agente: "ara1605", porta: 16050 });
    const d = await fetch(`http://127.0.0.1:${addr.port}/api/demo`);
    assert.equal(d.status, 200);
  } finally { srv.close(); }
});
