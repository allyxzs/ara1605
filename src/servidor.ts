import { createServer } from "node:http";
import { analyze, demoResult, type Input } from "./core.ts";
import { pageHTML } from "./pagina.ts";

export function makeServer() {
  return createServer((req, res) => {
    const send = (code: number, type: string, body: string) => {
      res.writeHead(code, { "Content-Type": type }); res.end(body);
    };
    if (req.url === "/" && req.method === "GET") return send(200, "text/html; charset=utf-8", pageHTML);
    if (req.url === "/api/health") return send(200, "application/json", JSON.stringify({ ok: true, agente: "ara1605", porta: 16050 }));
    if (req.url === "/api/demo") return send(200, "application/json", JSON.stringify(demoResult(), null, 2));
    if (req.url === "/api/titrate" && req.method === "POST") {
      let data = "";
      req.on("data", (c) => { data += c; });
      req.on("end", () => {
        try {
          const out = analyze(JSON.parse(data) as Input);
          send(200, "application/json", JSON.stringify(out, null, 2));
        } catch (e) { send(400, "application/json", JSON.stringify({ error: String(e) })); }
      });
      return;
    }
    send(404, "application/json", JSON.stringify({ error: "not found" }));
  });
}

export function serve(): void {
  makeServer().listen(16050, "127.0.0.1", () =>
    console.log("ARA 1605 at http://127.0.0.1:16050"));
}
