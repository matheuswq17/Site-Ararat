// O pacote web é versionado em partes. O player recebe um MP4 único, com busca por bytes.
import { createHash } from "node:crypto";
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";

const arquivo = Buffer.concat(["00", "01", "02"].map(n =>
  readFileSync(new URL(`../media/viewer41/video.part${n}`, import.meta.url))
));
const hash = createHash("sha256").update(arquivo).digest("hex");
if (hash !== "4b2f89926b596fb5d4a13bb8fd1041c71413d931f5f956a0c265ea8e256bfd6a") {
  throw new Error("O vídeo do Viewer não corresponde à versão web aprovada.");
}
const destino = new URL("../public/ararat/video/viewer41/", import.meta.url);
mkdirSync(destino, { recursive: true });
writeFileSync(new URL("viewer.mp4", destino), arquivo);
