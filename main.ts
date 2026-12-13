// Tidebreak Tactics — turn-based tactics on an 11x8 grid: four heroes
// (Tide Knight, Reef Archer, Storm Mage, Lantern Cleric) against an AI
// enemy force across two campaign maps. Terrain changes the plan (forest
// cover -20% hit, hill +1 range/+2 damage, river blocks, fort heals),
// every attack previews its exact damage, hit chance and counterattack
// before committing, misses are explained in the battle log, enemies
// counterattack and hunt the healer, and abilities combine (Bulwark,
// Piercing Shot, Tempest AoE, Mend). This entrypoint copies the playable
// game and its screenshots into the output directory and writes the
// judge's dossier with the vendored make.fun game library from the
// competition kit, unchanged.
import { cpSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-game.ts";

const root = dirname(fileURLToPath(import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR || join(root, "out");
mkdirSync(out, { recursive: true });
cpSync(join(root, "game"), join(out, "game"), { recursive: true });
cpSync(join(root, "game"), join(out, "dashboard"), { recursive: true });
cpSync(join(root, "screenshots"), join(out, "screenshots"), { recursive: true });
if (existsSync(join(root, "README.md")))
  cpSync(join(root, "README.md"), join(out, "README.md"));

writeFileSync(
  join(out, "dossier.json"),
  buildDossier(out, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    game_max_files: 993,
    game_max_bytes: 50331648,
    game_path_max_bytes: 1000,
  }),
);
console.log("Tidebreak Tactics dossier written to", out);
