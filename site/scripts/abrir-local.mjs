// Servidor do build do Next, restrito ao loopback. Não interfere em outro preview aberto.
import { spawn } from "node:child_process";
import { createServer } from "node:net";
import { fileURLToPath } from "node:url";
import { setTimeout as aguardar } from "node:timers/promises";
const host = "127.0.0.1";
function livre(port) {
  return new Promise((resolve, reject) => {
    const probe = createServer();
    probe.once("error", (e) =>
      e.code === "EADDRINUSE" ? resolve(false) : reject(e),
    );
    probe.listen(port, host, () => probe.close(() => resolve(true)));
  });
}
const base = Number(process.argv[2] || 3300);
if (!Number.isInteger(base) || base < 1024 || base > 65525)
  throw new Error("Porta inválida");
let port = base;
while (!(await livre(port))) {
  if (++port > base + 10) throw new Error("Portas locais ocupadas.");
}
const url = "http://" + host + ":" + port + "/pt";
const cwd = fileURLToPath(new URL("..", import.meta.url));
const next = spawn(
  process.execPath,
  ["node_modules/next/dist/bin/next", "start", "-H", host, "-p", String(port)],
  { cwd, stdio: "inherit" },
);
next.on("exit", (code) => {
  process.exitCode = code ?? 1;
});
process.on("SIGINT", () => next.kill("SIGINT"));
for (let i = 0; i < 90 && next.exitCode === null; i++) {
  try {
    const res = await fetch(url, { signal: AbortSignal.timeout(1500) });
    if (res.ok && (await res.text()).includes('id="hero"')) {
      console.log(
        "ARARAT em " +
          url +
          "\nMantenha esta janela aberta. Ctrl+C para encerrar.",
      );
      if (process.platform === "win32")
        spawn("explorer.exe", [url], { stdio: "ignore", detached: true })
          .on("error", () => console.log("Abra " + url))
          .unref();
      break;
    }
  } catch {}
  await aguardar(500);
  if (i === 89) {
    next.kill();
    throw new Error("A página não ficou pronta em " + url);
  }
}
