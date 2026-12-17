
import { createServer } from "node:http";
import { readFileSync, writeFileSync } from "node:fs";
import { guide, graficoSVG, DEMO } from "./core.ts";
import { PAGINA } from "./pagina.ts";
const PORT = 10210;
const args = process.argv.slice(2);
const cmd = args[0] || "demo";
function out(v: unknown) { console.log(JSON.stringify(v, null, 2)); }
if (cmd === "--version" || cmd === "version") console.log("ara1021 1.0.0");
else if (cmd === "--help" || cmd === "help") console.log("ARA 1021 Air Quality Guide\nUsage: ara1021 demo|guide <file.json>|grafico [path]|serve|--version");
else if (cmd === "demo") out(guide(DEMO));
else if (cmd === "guide") {
  if (!args[1]) { console.error("usage: ara1021 guide <file.json>"); process.exit(2); }
  out(guide(JSON.parse(readFileSync(args[1], "utf8"))));
} else if (cmd === "grafico") {
  const svg = graficoSVG();
  if (args[1]) { writeFileSync(args[1], svg); console.log(args[1]); } else process.stdout.write(svg);
} else if (cmd === "serve") {
  const server = createServer((req, res) => {
    const url = req.url || "/";
    if (url === "/") { res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" }); res.end(PAGINA); }
    else if (url === "/api/health") { res.writeHead(200, { "Content-Type": "application/json" }); res.end(JSON.stringify({ ok: true, agente: "ara1021", porta: PORT })); }
    else if (url === "/api/demo") { res.writeHead(200, { "Content-Type": "application/json" }); res.end(JSON.stringify(guide(DEMO))); }
    else if (url === "/api/guide" && req.method === "POST") {
      let body = ""; req.on("data", (c) => { body += c; if (body.length > 1e6) req.destroy(); });
      req.on("end", () => { try { res.writeHead(200, { "Content-Type": "application/json" }); res.end(JSON.stringify(guide(JSON.parse(body)))); } catch (e) { res.writeHead(400); res.end(String(e)); } });
    } else { res.writeHead(404); res.end("not found"); }
  });
  server.listen(PORT, "127.0.0.1", () => console.log(`ARA 1021 at http://127.0.0.1:${PORT}`));
} else { console.error("unknown command: " + cmd); process.exit(2); }
