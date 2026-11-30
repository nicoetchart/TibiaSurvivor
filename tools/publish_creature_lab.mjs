#!/usr/bin/env node
/**
 * Publica export del Creature lab para todos los jugadores (no solo localStorage).
 *
 *   node tools/publish_creature_lab.mjs [export.json]
 *
 * export.json: { "byLookType": {...}, "creatureOverrides": {...} }
 * Por defecto: tools/creature-lab-export.json
 */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const DEFAULT_IN = path.join(ROOT, 'tools', 'creature-lab-export.json');
const TUNING = path.join(ROOT, 'js', 'data', 'tibia-sprite-tuning.js');
const PUBLISHED = path.join(ROOT, 'js', 'data', 'creature-lab-published.js');
const DEV_HTML = path.join(ROOT, 'dev.html');

const inPath = process.argv[2] ? path.resolve(process.argv[2]) : DEFAULT_IN;
if (!fs.existsSync(inPath)) {
  console.error(`Falta ${inPath}. Exporta desde el lab o pasa la ruta al JSON.`);
  process.exit(1);
}

const data = JSON.parse(fs.readFileSync(inPath, 'utf8'));
const byLookType = data.byLookType && typeof data.byLookType === 'object' ? data.byLookType : {};
const creatureOverrides = data.creatureOverrides && typeof data.creatureOverrides === 'object'
  ? data.creatureOverrides
  : {};

const ltCount = Object.keys(byLookType).length;
const crCount = Object.keys(creatureOverrides).length;
const at = new Date().toISOString().slice(0, 10);

let tuningSrc = fs.readFileSync(TUNING, 'utf8');
const byJson = JSON.stringify(byLookType, null, 2).replace(/\n/g, '\n  ');
const byBlock = `  byLookType: ${byJson},\n`;
const byRe = /  byLookType:\s*\{[\s\S]*?\n  \},/;
if (!byRe.test(tuningSrc)) {
  console.error('tibia-sprite-tuning.js: no encontré bloque byLookType');
  process.exit(1);
}
tuningSrc = tuningSrc.replace(byRe, byBlock.trimEnd());
fs.writeFileSync(TUNING, tuningSrc);

const pubBody = `/* GENERADO: tools/publish_creature_lab.mjs — ${at}
 * Overrides de gameplay del Creature lab (todos los jugadores).
 * Volver a publicar tras cambiar el lab y exportar JSON. */
G.CREATURE_LAB_PUBLISHED = {
  creatureOverrides: ${JSON.stringify(creatureOverrides, null, 2)}
};
`;
fs.writeFileSync(PUBLISHED, pubBody);

const scriptTag = '<script defer src="js/data/creature-lab-published.js"></script>';
let devHtml = fs.readFileSync(DEV_HTML, 'utf8');
if (!devHtml.includes('creature-lab-published.js')) {
  devHtml = devHtml.replace(
    '<script defer src="js/data/creature-dev-overrides.js"></script>',
    '<script defer src="js/data/creature-dev-overrides.js"></script>\n' + scriptTag
  );
  fs.writeFileSync(DEV_HTML, devHtml);
}

console.log(`ok: publicado ${ltCount} lookTypes en tibia-sprite-tuning.js, ${crCount} criaturas en creature-lab-published.js`);