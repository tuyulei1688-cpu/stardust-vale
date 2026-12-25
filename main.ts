// Stardust Vale — dossier generator for the make.fun open-world bounty.
// Node 22, standard library only, no network. Deterministic output.
import { readFileSync, mkdirSync, writeFileSync, existsSync } from "node:fs";
import { createHash } from "node:crypto";

const html = readFileSync(new URL("./game/index.html", import.meta.url), "utf8");
const shots = [1, 2, 3, 4].map((n) => `screenshots/shot-${n}.png`).filter((p) =>
  existsSync(new URL("./" + p, import.meta.url)),
);
const dossier = {
  title: "Stardust Vale — an open-world errand",
  bounty: "Make the best open world game",
  summary:
    "A complete original open-world game in one static HTML file: a 3400x2300 valley " +
    "with 7 named landmarks, roads, a lake, houses, NPCs, a drivable buggy, a minimap " +
    "and big map, a gold route to the current task, a 4-stage quest (talk, collect 5 " +
    "crystals, drive to the lighthouse, return), stamina, day/night cycle, synthesized " +
    "sound, pause and restart. Keyboard and mouse, fully offline, no network requests.",
  controls: "WASD/arrows move, Shift run, E talk/enter buggy, M map, P pause",
  gameFile: "game/index.html",
  gameBytes: Buffer.byteLength(html),
  gameSha256: createHash("sha256").update(html).digest("hex"),
  screenshots: shots,
  networkRequests: 0,
};
mkdirSync(new URL("./out/", import.meta.url), { recursive: true });
writeFileSync(
  new URL("./out/dossier.json", import.meta.url),
  JSON.stringify(dossier, null, 2) + "\n",
);
console.log(JSON.stringify(dossier, null, 2));
