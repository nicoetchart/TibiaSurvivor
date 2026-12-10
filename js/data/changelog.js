/* ============ changelog.js — novedades TibiaSurvivor ============
 *   new  · chg  · fix  — cada línea [es, en]
 */
G.CHANGELOG = [
  { d: '2026-12-10', title: ['Herramientas', 'Tools'], new: [
    ['Creature lab: modo jugador para afinar sprite de outfit (out_*) con las mismas herramientas Idle/Walk.',
     'Creature lab: player mode to tune outfit sprites (out_*) with the same Idle/Walk tools.'],
  ] },
  { d: '2026-11-29', title: ['Sprites', 'Sprites'], chg: [
    ['Creature lab publicado: 137 tuning por lookType en repo y 67 overrides de gameplay para todos los jugadores.',
     'Published Creature lab: 137 per-lookType tunings in repo and 67 gameplay overrides for all players.'],
  ] },
  { d: '2026-11-29', title: ['Herramientas', 'Tools'], chg: [
    ['Creature lab: ajustes de sprite y gameplay guardados en localStorage se aplican también en index.html sin ?dev.',
     'Creature lab: sprite and gameplay tweaks saved to localStorage now apply on index.html without ?dev too.'],
    ['Export publicable: creature-lab-export.json + node tools/publish_creature_lab.mjs.',
     'Publishable export: creature-lab-export.json + node tools/publish_creature_lab.mjs.'],
  ] },
  { d: '2026-11-23', title: ['Bestiario', 'Bestiary'], chg: [
    ['Retiradas del juego 7 criaturas sin walk animado fiable (Hero, Gargoyle, infernoids, Pirate Gunner, Toad): roster, bestiario, sprites y mapa.',
     'Removed 7 creatures without reliable walk animation (Hero, Gargoyle, infernoids, Pirate Gunner, Toad): roster, bestiary, sprites and map.'],
  ] },
  { d: '2026-11-22', title: ['Sprites', 'Sprites'], fix: [
    ['Elf Scout (64): PNG idle 128×32 y walk 1024×32 recortados (mitad inferior del grouped); meta 32×32 y 7 fases walk.',
     'Elf Scout (64): idle/walk PNGs cropped to 128×32 and 1024×32 (lower grouped half); 32×32 meta, 7 walk phases.'],
  ] },
  { d: '2026-11-22', title: ['Herramientas', 'Tools'], fix: [
    ['Creature lab: footDx/Dy por columna (N/W/S/E) ya no se mezclan entre direcciones ni con el offset global del bucket.',
     'Creature lab: per-column footDx/Dy (N/W/S/E) no longer bleed across facings or bucket-level offsets.'],
  ] },
  { d: '2026-11-21', title: ['Sprites', 'Sprites'], fix: [
    ['Humanoides compuestos (amazon, hunter, nómadas…): colores y addons Tibia vía tibia-creature-outfits.js; dibujo con TibiaOutfitDraw.',
     'Composite humanoids (amazon, hunter, nomads…): Tibia colours and addons via tibia-creature-outfits.js; drawn with TibiaOutfitDraw.'],
  ] },
  { d: '2026-11-21', title: ['Combate', 'Combat'], chg: [
    ['Golpes de jefes (Bane + Nemesis): máximo 30 % de tu vida máxima por impacto (mín. 2 golpes desde vida llena).',
     'Boss hits (Bane + Nemesis): capped at 30% of your max HP per impact (at least ~2 hits from full HP).'],
  ] },
  { d: '2026-11-21', title: ['Bosstiary', 'Bosstiary'], chg: [
    ['Encuentro recurrente Bosstiary Bane (Black Knight): nomenclatura Bane boss en código; ya no “centinela/élite” en spawn ni etiqueta.',
     'Recurring Bosstiary Bane encounter (Black Knight): Bane boss naming in code; no more elite/sentinel spawn labels or flags.'],
  ] },
  { d: '2026-11-21', title: ['Herramientas', 'Tools'], new: [
    ['Creature lab (?dev): 4 facing strip (N/NE…), arrastre del sprite con sombra fija, ejes X/Y y tuning por Idle/Walk.',
     'Creature lab (?dev): 4 strip facings (N/NE…), drag sprite with fixed shadow, X/Y axes and Idle/Walk tuning.'],
  ] },
  { d: '2026-11-21', title: ['Sprites', 'Sprites'], fix: [
    ['Bestiario lote 3 (99085–99152): 61 PNG idle/walk y meta lt_* importados desde el cliente (TSEXP grouped).',
     'Bestiary batch 3 (99085–99152): 61 idle/walk PNGs and lt_* meta imported from client (TSEXP grouped).'],
    ['Idle 32 + walk 64 (zorro, cobra, ardilla…): mismo tamaño en pantalla; idle escalado al walk, walk sin encoger.',
     'Idle 32 + walk 64 (fox, cobra, squirrel…): matched on-screen size; idle scaled up to walk, walk at full cell.'],
    ['Walk híbrido: fila del PNG automática, fallback a Idle si el frame va vacío; anclas Idle recalculadas (82 lookTypes).',
     'Hybrid walk: auto strip row, Idle fallback when frame is empty; idle anchors refreshed (82 lookTypes).'],
    ['Strips walk híbridos (solo mitad inferior, p. ej. ardilla); zorro/cobra siguen en celdas 64×64 para no romper direcciones.',
     'Hybrid walk strips (lower half only, e.g. squirrel); fox/cobra keep 64×64 cells so all facing directions animate.'],
    ['Anclas al suelo (fila inferior del sprite): ardilla idle/walk; tejón sin efecto flotante. Import actualizado para próximas reimportaciones.',
     'Ground anchors (bottom sprite row): squirrel idle/walk; badger no longer floats. Import script updated for future reimports.'],
  ] },
  { d: '2026-11-21', title: ['Bestiario', 'Bestiary'], new: [
    ['68 criaturas (marsh stalker, crocodile, mummy, carniphila…): bestiario 99085–99152, HP Wiki y 61 lookTypes nuevos para import.',
     '68 creatures (marsh stalker, crocodile, mummy, carniphila…): bestiary 99085–99152, Wiki HP and 61 new lookTypes for import.'],
    ['40 criaturas más (trol de pantano, orco, elfo, infernoid…): bestiario 99045–99084, sprites y tips.',
     '40 more creatures (swamp troll, orc, elf, infernoid…): bestiary 99045–99084, sprites and tips.'],
    ['26 criaturas clásicas de Tibia (pollo, rata, esqueleto, goblin…): HP Wiki, spawn y entradas de bestiario (99019–99044).',
     '26 classic Tibia creatures (chicken, rat, skeleton, goblin…): Wiki HP, spawn pool and bestiary entries (99019–99044).'],
  ] },
  { d: '2026-11-21', title: ['Combate', 'Combat'], fix: [
    ['Pathing en esquinas: slide por ejes, LOS con colisión, nudge si siguen pegados a roca/props.',
     'Corner pathing: axis slide, LOS collision check, nudge when still pinned to rock/props.'],
  ] },
  { d: '2026-11-21', title: ['Cyclopedia', 'Cyclopedia'], fix: [
    ['Sin banner de daily boss al iniciar run; toast «sighted»/«tracked» solo la primera vez en el save.',
     'No daily boss banner on run start; bestiary sighted/tracked toasts only on first-ever progress in save.'],
  ] },
  { d: '2026-11-21', title: ['Combate', 'Combat'], fix: [
    ['Black Knight ya no aparece al inicio (?dev); Bane boss con el timer habitual (1:45–2:15, luego ~2:30).',
     'Black Knight no longer spawns at run start (?dev); Bane boss uses the normal timer (1:45–2:15, then ~2:30).'],
    ['Orshabaal solo al minuto final (FINAL_BOSS_AT); quitado spawn al inicio en ?dev.',
     'Orshabaal only at final boss timer (FINAL_BOSS_AT); removed ?dev spawn at run start.'],
  ] },
  { d: '2026-11-21', title: ['Combate', 'Combat'], chg: [
    ['MVP: menos XP por baja (xpK 1,35) tras HP literales del bestiario; ritmo de nivel más parecido.',
     'MVP: lower kill XP (xpK 1.35) after literal bestiary HP; leveling pace closer to before.'],
  ] },
  { d: '2026-11-21', title: ['Bestiary', 'Bestiary'], chg: [
    ['HP del bestiario alineados a Tibia Wiki (Fandom); curva de spawn por banda acoplada al catálogo.',
     'Bestiary creature HP matched to Tibia Wiki (Fandom); hp_band spawn curve tuned to roster.'],
  ] },
  { d: '2026-11-21', title: ['Cyclopedia', 'Cyclopedia'], chg: [
    ['Menú: retratos del boost diario (criatura y boss) en panel aparte de las estadísticas.',
     'Menu: daily boost creature and boss portraits in a panel separate from run stats.'],
  ] },
  { d: '2026-11-21', title: ['Cyclopedia', 'Cyclopedia'], fix: [
    ['Filtros: estados por pestaña (Bestiary/Bosstiary); sin dificultad en Bosstiary ni Elite/Boss en Bestiary.',
     'Filters: status chips per tab (Bestiary/Bosstiary); no difficulty on Bosstiary; Bestiary omits Elite/Boss difficulty.'],
  ] },
  { d: '2026-11-21', title: ['Cyclopedia (CYC-12)', 'Cyclopedia (CYC-12)'], chg: [
    ['Save schemaVersion 2: bloque cyclopedia (puntos, daily), migración automática desde bestiary v1.',
     'Save schemaVersion 2: cyclopedia block (points, daily), automatic migration from bestiary v1.'],
  ] },
  { d: '2026-11-21', title: ['Cyclopedia (CYC-11)', 'Cyclopedia (CYC-11)'], chg: [
    ['Autoría: validate-cyclopedia, report de contenidos y plantilla de criatura; intake enlaza herramientas.',
     'Authoring: validate-cyclopedia, content report, creature template; intake doc links tools.'],
  ] },
  { d: '2026-11-21', title: ['Cyclopedia (CYC-10)', 'Cyclopedia (CYC-10)'], chg: [
    ['Cyclopedia UI: panel diario, búsqueda por nombre, resaltado boost y ficha con bonos del día.',
     'Cyclopedia UI: daily boost panel, name search, boosted entries highlight, detail shows today’s bonuses.'],
  ] },
  { d: '2026-11-21', title: ['Cyclopedia (CYC-9)', 'Cyclopedia (CYC-9)'], chg: [
    ['Boss potenciado diario: rotación Bane/Archfoe, bonus bosstiary y puntos; Bane boss antes; más daño recibido.',
     'Daily boosted boss: Bane/Archfoe rotation, bosstiary and boss-point bonuses; earlier Bane boss spawn; extra damage taken.'],
  ] },
  { d: '2026-11-21', title: ['Cyclopedia (CYC-8)', 'Cyclopedia (CYC-8)'], chg: [
    ['Criatura potenciada diaria (UTC): save cyclopedia.daily, más spawn, XP y progreso de bestiario; aviso en menú y Cyclopedia.',
     'Daily boosted creature (UTC): save cyclopedia.daily, extra spawn weight, XP and bestiary progress; banner in menu and Cyclopedia.'],
  ] },
  { d: '2026-11-21', title: ['Cyclopedia (CYC-7)', 'Cyclopedia (CYC-7)'], chg: [
    ['Charms: 8 efectos Wilderness, anti-recursión, telemetría charm/boss en runs.',
     'Charms: 8 Wilderness effects, anti-recursion guards, charm/boss telemetry per run.'],
  ] },
  { d: '2026-11-21', title: ['Cyclopedia (CYC-6)', 'Cyclopedia (CYC-6)'], chg: [
    ['Bosstiary: pestaña propia, primera victoria, boss points; charm points separados en save.cyclopedia.',
     'Bosstiary: dedicated tab, first victory flag, boss points; charm points in save.cyclopedia.'],
  ] },
  { d: '2026-11-21', title: ['Bestiary', 'Bestiary'], fix: [
    ['Cyclopedia / bestiario: textos de jugador solo en inglés (etapas, filtros, toasts en run).',
     'Cyclopedia / bestiary: player-facing copy in English only (stages, filters, run toasts).'],
  ] },
  { d: '2026-11-21', title: ['Cyclopedia (CYC-5)', 'Cyclopedia (CYC-5)'], chg: [
    ['BossRegistry: definiciones Black Knight y Orshabaal; kit de ataques fuera de enemy.js.',
     'BossRegistry: Black Knight and Orshabaal definitions; attack kit moved out of enemy.js.'],
  ] },
  { d: '2026-11-21', title: ['Cyclopedia (CYC-4)', 'Cyclopedia (CYC-4)'], chg: [
    ['Bestiario: etapas Sighted/Tracked/Studied/Mastered, ocurrencia en datos y filtros; revelación por tier.',
     'Bestiary: Sighted/Tracked/Studied/Mastered stages, occurrence data and filters; tier-based reveal.'],
  ] },
  { d: '2026-11-21', title: ['Cyclopedia (CYC-3)', 'Cyclopedia (CYC-3)'], chg: [
    ['Bestiary: avistamiento al spawn (runsEncountered), bajas por run y resumen de caza.',
     'Bestiary: sighting on spawn (runsEncountered), per-run kill tally and hunt summary.'],
  ] },
  { d: '2026-11-21', title: ['Cyclopedia (CYC-2)', 'Cyclopedia (CYC-2)'], chg: [
    ['Spawn hp_band (D7): HP del bestiario en combate; presión de run por selección de criatura.',
     'hp_band spawn (D7): bestiary HP in combat; run pressure via which creature spawns.'],
  ] },
  { d: '2026-11-21', title: ['Cyclopedia (CYC-1)', 'Cyclopedia (CYC-1)'], chg: [
    ['Enums y facade G.Cyclopedia: taxonomía, getDefinition, validación de criaturas (sin cambios de combate).',
     'Enums and G.Cyclopedia facade: taxonomy, getDefinition, creature validation (no combat changes).'],
  ] },
  { d: '2026-11-21', title: ['Objetos', 'Items'], chg: [
    ['Al recoger el primer objeto equipable de la run: pantalla de elección (equipar o dejarlo), igual que al cambiar de objeto.',
     'First equippable pickup in a run: choice screen (equip or leave it), same as when swapping items.'],
  ] },
  { d: '2026-11-21', title: ['Arte', 'Art'], chg: [
    ['Eliminados placeholders geométricos (`geo-sprites`); criaturas y UI usan solo sprites Tibia.',
     'Removed geometric placeholders (`geo-sprites`); creatures and UI use Tibia sprites only.'],
    ['Retirado `?sprites=geo`; `?sprites=off` queda para depuración.',
     'Removed `?sprites=geo`; `?sprites=off` remains for debugging.'],
  ] },
  { d: '2026-11-20', title: ['Combate', 'Combat'], fix: [
    ['Al morir una criatura se cancelan sus avisos de ataque en el suelo (el bomber sigue explotando al completar la mecha).',
     'When a creature dies, its ground telegraphs are cancelled (bomber still detonates when the fuse completes).'],
  ] },
  { d: '2026-11-20', title: ['Criaturas', 'Creatures'], chg: [
    ['Varios patrones por criatura (`behaviors`): Orc Shaman cura y dispara si no hay aliados heridos.',
     'Multiple patterns per creature (`behaviors`): Orc Shaman heals and shoots when no injured allies.'],
    ['Jefe final: Demon → Orshabaal (Bosstiary Nemesis; hielo/sagrado, inv. fuego/tierra; rayo energía, lluvia de fuego, demonios, huida y cura).',
     'Final boss: Demon → Orshabaal (Bosstiary Nemesis; ice/holy weak, fire/earth immune; energy beam, fire rain, demons, flee and heal).'],
    ['?dev: Orshabaal aparece al iniciar la partida (para probar el jefe sin esperar al minuto final).',
     '?dev: Orshabaal spawns at run start (boss testing without waiting for the final minute).'],
    ['Sprites Tibia: import lookType 201 (Orshabaal) en creatures/ y meta.',
     'Tibia sprites: import lookType 201 (Orshabaal) into creatures/ and meta.'],
    ['Centinela élite: Minotaur Guard → Black Knight (Bosstiary Bane, lookType 131, boss AI). `boss: true` en datos = kit de jefe; `finalBoss` solo Orshabaal (victoria).',
     'Elite sentinel: Minotaur Guard → Black Knight (Bosstiary Bane, lookType 131, boss AI). `boss: true` on data = boss kit; `finalBoss` only on Orshabaal (victory).'],
    ['?dev: Black Knight al iniciar partida junto a Orshabaal.',
     '?dev: Black Knight at run start alongside Orshabaal.'],
    ['Sprite Black Knight (lookType 131): composite plantilla+máscara y colores en sprite-map; melee sin ranged en datos.',
     'Black Knight sprite (lookType 131): template+mask composite with outfit colors; melee-only data (no ranged behavior).'],
    ['Orshabaal: behavior melee en datos; IA de jefe prioriza cuerpo a cuerpo (hechizos sigue en kit custom).',
     'Orshabaal: melee behavior in data; boss AI prefers close combat (custom kit still has spells).'],
    ['Black Knight: sprite con addons 1+2 (`addons: 3`), como en el cliente Tibia.',
     'Black Knight: sprite with both addons (`addons: 3`), matching the Tibia client.'],
  ] },
  { d: '2026-11-19', title: ['QA', 'QA'], fix: [
    ['Smoke Fase 6: tiempos 600/900 s; G.Game.debugTick; 17/17 PASS con MS-9.',
     'Phase 6 smoke: 600/900s timings; G.Game.debugTick; 17/17 PASS with MS-9.'],
  ] },
  { d: '2026-11-19', title: ['Copy', 'Copy'], chg: [
    ['PSR-15: lang-en podado a claves referenciadas; fuera test personalidad y bloques legacy.',
     'PSR-15: lang-en pruned to referenced keys; removed personality test and legacy blocks.'],
    ['PSR-13: comentarios y cableado runtime sin marcas legacy; validate-psr13; ui sin tickets-pill.',
     'PSR-13: runtime comments and wiring without legacy marks; validate-psr13; ui without tickets-pill.'],
    ['PSR-14: lang-en sin bloques tipos/movimientos Pokémon; tools/prune-lang-en-tibia.js.',
     'PSR-14: lang-en without Pokémon type/move blocks; tools/prune-lang-en-tibia.js.'],
    ['PSR-11: lang-en sin Pokémon/gacha/Arceus en textos EN; saneador tools/sanitize-lang-en-psr11.js.',
     'PSR-11: lang-en without Pokémon/gacha/Arceus in EN copy; sanitizer tools/sanitize-lang-en-psr11.js.'],
    ['PSR-12: fuera menu-shiny y tickets-pill del HTML; menú y spawner sin copy legacy.',
     'PSR-12: removed menu-shiny and tickets-pill from HTML; menu and spawner without legacy copy.'],
  ] },
  { d: '2026-11-19', title: ['Runtime', 'Runtime'], chg: [
    ['PSR-10: fuera G.DEX/G.DEX_BY; eventos mid-run solo horda y hora dorada.',
     'PSR-10: removed G.DEX/G.DEX_BY; mid-run events are horde and golden hour only.'],
    ['Sin hooks onRescue/onShinyCaught; stubs mínimos en runtime-stubs.js.',
     'No onRescue/onShinyCaught hooks; minimal runtime-stubs.js.'],
  ] },
  { d: '2026-11-18', title: ['Identidad', 'Identity'], chg: [
    ['PSR-9: SEO en /bestiario/ y /en/bestiary/; redirect desde /pokedex/ y /shinies/; sin sprites Pokémon en runtime.',
     'PSR-9: SEO at /bestiario/ and /en/bestiary/; redirect from /pokedex/ and /shinies/; no Pokémon sprites in runtime.'],
    ['Iconos de rareza en G.Icons (sin gacha-stub); grietas y eventos sin código legacy.',
     'Rarity icons on G.Icons (no gacha-stub); rifts and events without legacy code paths.'],
  ] },
  { d: '2026-11-18', title: ['Repo limpio', 'Clean repo'], chg: [
    ['PSR-8: fuera pokedex, moves, types, enemies, gacha y judgment del repo; Content solo neutral.',
     'PSR-8: removed pokedex, moves, types, enemies, gacha and judgment from repo; Content is neutral-only.'],
  ] },
  { d: '2026-11-18', title: ['Migración', 'Migration'], chg: [
    ['PSR-7: al arrancar se borran claves ps.* del navegador; menú/goals sin UI Pokédex legacy.',
     'PSR-7: boot purges ps.* localStorage keys; menu/goals drop legacy Pokédex UI.'],
  ] },
  { d: '2026-11-18', title: ['SEO y assets', 'SEO & assets'], chg: [
    ['PSR-6: export_data y páginas SEO sin pokedex/sprites-meta; dominio canónico en tools/site-config.json.',
     'PSR-6: export_data and SEO pages without pokédex/sprites-meta; canonical URL in tools/site-config.json.'],
    ['Sprites legacy (assets/pokemon, shiny) desactivados en modo neutral.',
     'Legacy sprites (assets/pokemon, shiny) disabled in neutral mode.'],
  ] },
  { d: '2026-11-18', title: ['Misiones', 'Missions'], chg: [
    ['PSR-5: sin Collection/Upgrades/test en boot; perfil con favoritos del Bestiary y Cyclopedia.',
     'PSR-5: no Collection/Upgrades/test in boot; profile favorites from Bestiary and Cyclopedia.'],
  ] },
  { d: '2026-11-18', title: ['Menú', 'Menu'], fix: [
    ['Arreglo: el menú principal ya no queda en blanco si el save tenía partner inválido (PSR-4).',
     'Fix: main menu no longer stays blank when save had an invalid partner (PSR-4).'],
    ['UI: `G.UI.show` ya no falla si falta `scr-gacha` u otras pantallas legacy en el HTML.',
     'UI: `G.UI.show` no longer crashes when legacy screens like `scr-gacha` are absent from HTML.'],
  ] },
  { d: '2026-11-18', title: ['Sin gacha', 'No gacha'], chg: [
    ['PSR-4: gacha y tickets fuera del boot; save con `selectedVocation` y mejoras en `upgrades`.',
     'PSR-4: gacha and tickets removed from boot; save uses `selectedVocation` and vocation `upgrades`.'],
    ['Sin shiny salvaje ni drops de tickets en runs neutrales (DEC-027/030).',
     'No wild shinies or ticket drops in neutral runs (DEC-027/030).'],
  ] },
  { d: '2026-11-18', title: ['Boot Tibia', 'Tibia boot'], chg: [
    ['PSR-3: sin moves.js, types.js, enemies.js, starters ni Judgment en dev.html; hechizos vía spell-runtime.',
     'PSR-3: dev.html drops moves.js, types.js, enemies.js, starters, Judgment; spells via spell-runtime.'],
    ['Spawns solo NeutralRoster; rift preparado para bosstiary Tibia (sigue desactivado en MVP).',
     'Spawns use NeutralRoster only; rift wired for Tibia bosstiary bosses (still off in MVP).'],
  ] },
  { d: '2026-11-18', title: ['Motor neutral', 'Neutral runtime'], chg: [
    ['PSR-2: partidas y menú usan G.CREATURES vía G.Content (sin rellenar G.DEX_BY).',
     'PSR-2: runs and menu use G.CREATURES via G.Content (no G.DEX_BY population).'],
    ['syncFromSave fuerza modo neutral (legacy solo con ?content=legacy en dev).',
     'syncFromSave locks neutral mode (legacy only with ?content=legacy in dev).'],
  ] },
  { d: '2026-11-18', title: ['Cyclopedia', 'Cyclopedia'], chg: [
    ['Bestiary vs Bosstiary: sección `bestiary`/`bosstiary`, categorías Bane/Archfoe/Nemesis (wiki Tibia).',
     'Bestiary vs Bosstiary: `bestiary`/`bosstiary` sections, Bane/Archfoe/Nemesis boss categories (Tibia wiki).'],
    ['Minotaur Guard → Bosstiary Archfoe; Demon → Bosstiary Nemesis; Minotaur → Bestiary normal.',
     'Minotaur Guard → Bosstiary Archfoe; Demon → Bosstiary Nemesis; Minotaur → normal Bestiary.'],
  ], fix: [
    ['Duplicado de catálogo Minotaur Guard corregido.',
     'Fixed duplicate Minotaur Guard catalog entry.'],
  ] },
  { d: '2026-11-17', title: ['Avisos en partida', 'Run banners'], fix: [
    ['Oleada, centinela de élite y eventos (hordas, cofres, clima): avisos en inglés; bundle de producción regenerado.',
     'Cave surge, elite sentinel and events (hordes, traps, weather): English banners; production bundle rebuilt.'],
  ] },
  { d: '2026-11-17', title: ['Aspecto', 'Outfit'], fix: [
    ['Pantalla personalizar aspecto: filtros, colores, suelo y bloqueos en inglés.',
     'Customize character screen: filters, colors, floor and lock hints in English.'],
  ] },
  { d: '2026-11-17', title: ['Bestiario', 'Bestiary'], fix: [
    ['Descripciones de criaturas, charms y tienda del bestiario en inglés; consejos usan texto EN.',
     'Creature descriptions, charms and bestiary shop in English; tips always use EN copy.'],
  ] },
  { d: '2026-11-17', title: ['Ajustes', 'Settings'], chg: [
    ['Pestaña Acerca de: créditos alineados con sprites Tibia, geo y MIT; aviso legal actualizado.',
     'About tab: credits aligned with Tibia sprites, geo fallback and MIT; legal notice updated.'],
    ['Créditos sin rutas a ficheros del repo (LICENSE, geo-sprites, etc.).',
     'Credits no longer cite repo file paths (LICENSE, geo-sprites, etc.).'],
    ['Aviso legal: sin referencias a ficheros del repositorio (LICENSE, OFL, LICENSE.md).',
     'Legal notice: no references to repository files (LICENSE, OFL txt, LICENSE.md).'],
  ] },
  { d: '2026-11-17', title: ['Misiones', 'Missions'], fix: [
    ['Pestaña Perfil: quitado «Ver mi perfil público» hasta tener cierre atrás fiable.',
     'Profile tab: removed "View my public profile" until back/close works reliably.'],
  ] },
  { d: '2026-11-17', title: ['Run start', 'Run start'], fix: [
    ['Quitados drops de objetos y centinela de élite al iniciar (?dev); Flame Strike arranca en nv. 1.',
     'Removed test item drops and start elite sentinel (?dev); Flame Strike now starts at Lv. 1.'],
  ] },
  { d: '2026-11-17', title: ['Idioma', 'Language'], chg: [
    ['El juego queda solo en inglés: sin selector de idioma; traducción automática siempre activa.',
     'English-only UI: no language picker; automatic translation always on.'],
    ['Textos Tibia en objetos, mejoras legacy y enlaces GitHub/donaciones actualizados.',
     'Tibia copy on items, legacy upgrades, GitHub and support links updated.'],
    ['HUD, menús, ajustes, misiones, logros, bestiario y páginas guía en inglés (sin español visible).',
     'HUD, menus, settings, missions, achievements, bestiary and guide pages in English (no visible Spanish).'],
    ['Pantalla de vocación (invitado/cuenta nueva): descripción y hechizo inicial en inglés.',
     'Vocation screen (guest/new account): description and starter spell copy in English.'],
    ['Cartas de subida MS: título con incantation; sin subtítulo ni pie de stats.',
     'MS level-up cards: incantation in the title; no subtitle or stats footer.'],
  ] },
  { d: '2026-11-17', title: ['Interfaz', 'UI'], chg: [
    ['Icono moneda en toda la UI (tienda, gacha, progreso, canvas): sprite Tibia 201280.',
     'Coin icon across UI (shop, gacha, progress, canvas): Tibia sprite 201280.'],
    ['Menú principal: iconos Tibia (mochila, libro, Mirror, Golden Goblet, Gear Wheel).',
     'Main menu: Tibia item icons (backpack, book, Mirror, Golden Goblet, Gear Wheel).'],
  ] },
  { d: '2026-11-17', title: ['Botín', 'Loot'], chg: [
    ['En partida ya no caen tickets del gacha (criaturas, jefes, cofres, eventos legacy).',
     'In-run gacha tickets no longer drop (creatures, bosses, chests, legacy events).'],
  ] },
  { d: '2026-11-17', title: ['HUD', 'HUD'], fix: [
    ['Hechizos vinculados: iconos centrados dentro de la ranura (sin solapar el título).',
     'Fused spells: icons centered inside the slot (no longer overlap the title).'],
  ] },
  { d: '2026-11-17', title: ['Sprites', 'Sprites'], fix: [
    ['Meta Tibia: clave lt_25 restaurada (el insert de lt_29 había roto el objeto; sin sprites ni outfit).',
     'Tibia meta: restored lt_25 key (lt_29 insert had broken the object; no creature or outfit sprites).'],
    ['Minotaur Guard: import lookType 29 con meta/anclas correctas; dibujo strip sin suavizado.',
     'Minotaur Guard: lookType 29 import with proper meta/anchors; nearest-neighbor strip draw.'],
    ['Sprites strip Tibia: cada fotograma a canvas aislado antes de escalar (sin costura negra lateral).',
     'Tibia strip sprites: each frame blitted to isolated canvas before scale (no black side seam).'],
  ] },
  { d: '2026-11-17', title: ['Centinela', 'Sentinel'], chg: [
    ['Centinela de élite: sprite Minotaur Guard (lookType 29) en lugar del Minotaur común.',
     'Elite sentinel: Minotaur Guard lookType 29 sprite instead of common Minotaur.'],
    ['?dev: centinela de élite al iniciar la partida (junto a los drops de prueba).',
     '?dev: elite sentinel at run start (with other test drops).'],
  ] },
  { d: '2026-11-17', title: ['Pickups', 'Pickups'], new: [
    ['Orbes de XP en suelo: sprites Tibia 207453 (xp) y 210950 (xpBig).',
     'Floor XP orbs: Tibia sprites 207453 (xp) and 210950 (xpBig).'],
    ['Hechizos y pasivas MS: iconos Tibia (14 PNG en spell-icons/) en HUD y cartas de subida.',
     'MS spells and passives: Tibia icons (14 PNGs in spell-icons/) in HUD and level-up cards.'],
  ], fix: [
    ['Iconos de hechizo: recorte con fórmula OTClient getImageClip (id cliente 1-based, 12 columnas).',
     'Spell icons: crop uses OTClient getImageClip (1-based client id, 12 columns).'],
    ['Great Death Beam y Death Echo: iconos oficiales (atlas 32×32 clientId 157 y 192).',
     'Great Death Beam and Death Echo: official icons (32×32 strip clientId 157 and 192).'],
    ['Pasivas MS (Strong Haste, Aura of Exposed Weakness, etc.): iconos de lista de hechizos Tibia.',
     'MS passives (Strong Haste, Aura of Exposed Weakness, etc.): Tibia spell-list icons.'],
  ], chg: [
    ['Barra superior y fin de run: icono moneda sprite 201280 a 32×32 (hueco 18×18).',
     'Top bar and run end screen: coin icon sprite 201280 at 32×32 (18×18 slot).'],
    ['Gemas de XP en suelo: 50 % del tamaño base (0.36 / 0.46 sobre 32×PX).',
     'Floor XP gems: 50% of base scale (0.36 / 0.46 on 32×PX).'],
  ] },
  { d: '2026-11-16', title: ['Master Sorcerer', 'Master Sorcerer'], chg: [
    ['Pantalla «¿Qué objeto?»: icono vía PNG Tibia directo (sin caché del pixel antiguo).',
     'Item choice screen: Tibia item PNG in DOM (no stale legacy pixel cache).'],
    ['Magical Torch: sprite Tibia (207124, 1.º frame); en ?dev cae al iniciar (más a la izquierda).',
     'Magical Torch: Tibia sprite (207124, frame 0); ?dev drops at run start (farther left).'],
    ['Blue Sphere: sprite Tibia (217640); en ?dev cae al iniciar (más a la derecha, fuera del imán).',
     'Blue Sphere: Tibia sprite (217640); ?dev drops at run start (farther right, outside magnet).'],
    ['Skull: sprite Tibia (201478); en ?dev cae al iniciar (arriba-derecha, fuera del imán).',
     'Skull: Tibia sprite (201478); ?dev drops at run start (top-right, outside magnet).'],
    ['Glowing Mushroom: sprite Tibia (212064); en ?dev cae al iniciar (arriba-izquierda, fuera del imán).',
     'Glowing Mushroom: Tibia sprite (212064); ?dev drops at run start (top-left, outside magnet).'],
    ['Frozen Starlight: sprite Tibia (201619); en ?dev cae al iniciar (abajo-izquierda, fuera del imán).',
     'Frozen Starlight: Tibia sprite (201619); ?dev drops at run start (bottom-left, outside magnet).'],
    ['Sun Catcher: sprite Tibia (218728); en ?dev cae al iniciar (abajo-derecha, fuera del imán).',
     'Sun Catcher: Tibia sprite (218728); ?dev drops at run start (bottom-right, outside magnet).'],
    ['Moon Mirror: sprite Tibia (218724); en ?dev cae al iniciar (abajo, fuera del imán).',
     'Moon Mirror: Tibia sprite (218724); ?dev drops at run start (below, outside magnet).'],
    ['Bone Fiddle: sprite Tibia (219552); en ?dev cae al iniciar (arriba, fuera del imán).',
     'Bone Fiddle: Tibia sprite (219552); ?dev drops at run start (above, outside magnet).'],
    ['Cursed Coin: sprite Tibia (241367); en ?dev cae al iniciar (izquierda, fuera del imán).',
     'Cursed Coin: Tibia sprite (241367); ?dev drops at run start (left, outside magnet).'],
    ['Starlight Vial: sprite Tibia (218726) en HUD, botín y mapa item; en ?dev cae uno al iniciar la run.',
     'Starlight Vial: Tibia sprite (218726) in HUD, loot and item pickup; ?dev drops one at run start.'],
    ['Objetos de run renombrados al estilo Tibia (10 piezas); eliminada Vidasfera.',
     'Run items renamed to Tibia-style loot (10 pieces); Life Orb–style item removed.'],
    ['Altares de poder: activos 8 fotogramas; usados PNG 236687/688/682/684 según kind.',
     'Power altars: active 8-frame strip; used state 236687/688/682/684 by kind.'],
    ['Altares de poder: sprites Tibia 8 fotogramas (0→236424–431, …) al 100 % del arte 32×32.',
     'Power altars: Tibia 8-frame strips at full 32×32 sprite scale (100%).'],
    ['Monedas en suelo: sprite por valor (1→201280 … 8→201285 en items/).',
     'Floor coins: sprite per pickup value (1→201280 … 8→201285 in items/).'],
    ['Imán en suelo: animación Tibia 209160–209162 (3 fotogramas).',
     'Floor magnet pickup: Tibia animation 209160–209162 (3 frames).'],
    ['Bomba en suelo: animación Tibia 203847–203849 (3 fotogramas) en lugar del icono pixel.',
     'Floor bomb pickup: Tibia animation 203847–203849 (3 frames) instead of pixel icon.'],
    ['Fire Wave: orientación continua como Energy Beam / Great Death Beam (sin snap a 8 direcciones).',
     'Fire Wave: continuous aim like Energy Beam / Great Death Beam (no 8-direction snap).'],
    ['Manantial: animación Tibia 215435–215437; vacío (carga ≤2 %): fijo en gris.',
     'Healing spring: Tibia animation 215435–215437; empty (charge ≤2%): static grayscale.'],
    ['Trampa pegajosa: animación 265028–265033; al saltar 196373–196379; tú 25% vel. 5 s («¡Paralized!»); enemigos Electrified 5 s.',
     'Sticky trap: 265028–265033; burst 196373–196379; you 25% speed 5s (Paralyzed!); enemies Electrified 5s.'],
    ['Flame Strike nv.3: +5% críticos del hechizo (ya no +1 proyectil); radio +15% se mantiene.',
     'Flame Strike L3: +5% crit chance for this spell (no extra projectile); +15% splash radius kept.'],
    ['Flame Strike: proyectil 197242–197249 e impacto 195450–195457 (mismas direcciones que Energy/Death Strike).',
     'Flame Strike: projectile 197242–197249 and impact 195450–195457 (same directional map as Energy/Death Strike).'],
    ['Dev: Flame Strike como hechizo inicial (nv. 5).',
     'Dev: Flame Strike as starter spell (level 5).'],
    ['Golpe crítico: animación Tibia 195765–195778 sobre la criatura impactada.',
     'Critical hits: Tibia animation 195765–195778 on the struck creature.'],
    ['Energy Strike: encadenamiento 195004–195009 en la primera víctima, entre saltos y en cada objetivo.',
     'Energy Strike: chain FX 195004–195009 on first hit, between targets, and on each hop target.'],
    ['Energy Strike: proyectil 197250–197257 (9 direcciones, mismo mapa que Death Strike).',
     'Energy Strike: projectile 197250–197257 (9 directions, same map as Death Strike).'],
    ['Rage of the Skies: cada rayo usa el strip Tibia 195458–195474 (17 fotogramas).',
     'Rage of the Skies: each strike uses Tibia strip 195458–195474 (17 frames).'],
  ] },
  { d: '2026-11-15', title: ['Master Sorcerer', 'Master Sorcerer'], chg: [
    ['Death Echo: rejilla 5×5 con paso sqm Tibia (antes radius 50 amontonaba los 25 FX).',
     'Death Echo: 5×5 grid uses full Tibia sqm step (radius 50 had collapsed all 25 FX).'],
    ['Death Echo: animación 195010–195017 al 50 % en cada sqm del 5×5.',
     'Death Echo: animation 195010–195017 at 50% scale per 5×5 sqm cell.'],
    ['Death Echo (exevo mort ora): ultimate death nv.10 con 2 hechizos death; área 5×5 en el más cercano.',
     'Death Echo (exevo mort ora): death ultimate at run level 10 with 2 death spells; 5×5 on nearest target.'],
    ['Death Echo: hechizo inicial dev al nv. 5 (eco doble activo).',
     'Death Echo: dev starter spell at level 5 (second echo unlock active).'],
    ['Death Strike: proyectil 197384–197391 (9 celdas; la 5ª vacía) con mapa NW…SE e impacto 194131–194141.',
     'Death Strike: projectile 197384–197391 (9 slots; 5th empty) NW…SE map and 194131–194141 impact.'],
    ['Death Strike nv.5: ejecución en criaturas normales con ≤30% vida (antes 15%).',
     'Death Strike L5: execute on normal creatures at ≤30% HP (was 15%).'],
    ['Great Death Beam: hechizo inicial dev; dmg 28; nv.5 +40% daño y sigue 1×7 (sin forma T).',
     'Great Death Beam: dev starter; base 28 dmg; L5 +40% dmg, stays 1×7 line (no T pattern).'],
    ['Great Death Beam (exevo gran mort lux): misma lógica que Energy Beam, daño death y sprite 194131–194141.',
     'Great Death Beam: same grid logic as Energy Beam, death damage, sprite strip 194131–194141.'],
    ['MS: eliminados Great Fire Wave, Energy Wave, Great Energy Beam, Intense Healing y Magic Shield del pool.',
     'MS: removed Great Fire Wave, Energy Wave, Great Energy Beam, Intense Healing, and Magic Shield from the pool.'],
    ['MS: Master of Flames/Thunder/Decay unificados en Master of Elements (+8% fire/energy/death por nivel).',
     'MS: Master of Flames/Thunder/Decay merged into Master of Elements (+8% fire/energy/death damage per level).'],
    ['Ultimate Healing: +8% vida máx. y +0,2 HP/s por nivel; al aprender o subir, cura a vida máxima.',
     'Ultimate Healing: +8% max HP and +0.2 HP/s per level; full heal on acquire or level-up.']
  ] },
  { d: '2026-11-14', title: ['Combate', 'Combat'], chg: [
    ['Hell\'s Core: área 11×11 sqm con esquinas vacías (patrón Tibia), no diamante lleno; animación 195395–195408 (13 fotogramas) por celda.',
     'Hell\'s Core: 11×11 sqm Tibia pattern with empty corners (not a solid diamond); 195395–195408 animation (13 frames) per cell.'],
    ['Hell\'s Core: mismo paso de rejilla, escala y stripOffX que Fire Wave (efecto centrado en cada sqm y en el personaje).',
     'Hell\'s Core: same grid step, draw scale, and stripOffX as Fire Wave (FX centered on each sqm and on the caster).'],
    ['Hell\'s Core: de nuevo tamaño de dibujo como Fire Wave; stripOffY baja el arte para centrarlo en el sqm sin encoger la explosión.',
     'Hell\'s Core: Fire Wave draw size again; stripOffY shifts art down to center on sqm without shrinking the blast.'],
    ['Energy Beam nv.5: punta 1×3, cuerpo 3×3 (6 sqm); nv.4 aplica Electrified 2 s a los golpeados.',
     'Energy Beam L5: 1×3 tip, 3-wide ×3 body (6 sqm); L4 applies 2s Electrified on hit.'],
    ['Energy Beam: solo se lanza si el más cercano cabe en la hitbox del rayo.',
     'Energy Beam: casts only when the nearest valid enemy is inside the beam hitbox.'],
    ['Energy Beam: dirección libre hacia el más cercano (sin rejilla de 8 direcciones); sprite al 75 %.',
     'Energy Beam: free aim at nearest target (no 8-dir snap); sprite drawn at 75% scale.'],
    ['Energy Beam: rayo 1×5 sqm con animación 194043–194058 por sqm.',
     'Energy Beam: 1×5 sqm line with 194043–194058 animation per sqm.'],
    ['Energy Beam: hechizo inicial para pruebas en dev (sustituye Hell\'s Core).',
     'Energy Beam: starter spell for dev testing (replaces Hell\'s Core).'],
    ['Fire Wave (5 niveles): daño base 17, recarga 0,95 s; nv.3 −20% cd, nv.4 +25% daño y Burning, nv.5 −20% cd y patrón 1·3·3·5·5.',
     'Fire Wave (5 levels): base dmg 17, 0.95 s cooldown; L3 −20% cd, L4 +25% dmg and Burning, L5 −20% cd and 1·3·3·5·5 pattern.'],
    ['Fire Wave: cada llama 32×32 (arte Tibia × PX) y cono con el mismo paso entre celdas.',
     'Fire Wave: each flame at 32×32 (Tibia art × PX); cone grid step matches flame size.'],
    ['Fire Wave: llamas al 75 %, strip 9×64 px y 10 fps (menos parpadeo).',
     'Fire Wave: flames at 75%, 9×64 strip at 10 fps (less flicker).'],
    ['Fire Wave: llama más grande en pantalla, cono más compacto y hitbox = celdas del patrón; hechizo inicial para pruebas.',
     'Fire Wave: larger on-screen flame, tighter cone, hitbox matches pattern cells; starter spell for testing.'],
    ['Fire Wave: solo se lanza si hay enemigos dentro del cono (no alcance cuerpo a cuerpo).',
     'Fire Wave: casts only when enemies are inside the wave pattern (not melee reach).'],
  ], fix: [
    ['Hell\'s Core: el último fotograma del strip (195408) ya no se recortaba al dibujar con stripFrame0.',
     'Hell\'s Core: last strip frame (195408) was no longer clipped when drawing with stripFrame0.'],
    ['Fire Wave en dev: strip 32×32 (18 fotogramas), recorte en la banda inferior y FX tras cargar firewave.png.',
     'Fire Wave in dev: 32×32 strip (18 frames), bottom-band crop, VFX after firewave.png loads.'],
    ['Render: si el canvas arranca a 0 px (vista previa), ya no deja la cámara en escala 0 ni corta el mapa.',
     'Render: zero-size canvas on first frame (embedded preview) no longer leaves camera scale at 0 or clips the map.'],
  ] },
  { d: '2026-11-13', title: ['Mapa', 'World'], chg: [
    ['Fire Wave: área en rejilla al estilo Tibia (1·3·3·5 sqm) y animación firewave.png (assets/tibia/spells/).',
     'Fire Wave: Tibia-style tile pattern (1·3·3·5 sqm) and firewave.png animation (assets/tibia/spells/).'],
    ['Trampa de veneno: animación Tibia 197955–197960 (6 fotogramas) en lugar del dibujo procedural.',
     'Poison trap: Tibia animation 197955–197960 (6 frames) instead of procedural art.'],
    ['Trampa de veneno: sprite al 75 % del tamaño nativo (32×32 × PX).',
     'Poison trap: sprite at 75% of native size (32×32 × PX).'],
    ['Trampa explosiva: animación Tibia 200644–200647 (4 fotogramas) al 75 % y radio al pisar ~24 px.',
     'Explosive trap: Tibia animation 200644–200647 (4 frames) at 75% with ~24px step radius.'],
    ['Trampa explosiva al activarse: fuego Tibia 195409–195410 (9 fotogramas 64×64) en lugar del efecto procedural.',
     'Explosive trap trigger: Tibia fire 195409–195410 (9 frames 64×64) instead of procedural VFX.'],
    ['Trampa de veneno al activarse: nube Tibia 194164–194175 (12 fotogramas) en lugar del efecto procedural.',
     'Poison trap trigger: Tibia cloud 194164–194175 (12 frames) instead of procedural VFX.'],
    ['Activar trampa: el efecto sigue a quien la pisa (tu personaje o la criatura), no al sprite del suelo.',
     'Trap trigger: VFX follows whoever stepped on it (your character or the creature), not the ground trap.'],
    ['Trampa de veneno: 35 % de vida máx en 10 s (DoT) y números de daño en verde.',
     'Poison trap: 35% max HP over 10s (DoT) with green damage numbers.'],
    ['Trampa de veneno en enemigos: golpe inicial y ticks de veneno muestran números en verde.',
     'Poison trap on enemies: initial hit and poison ticks use green damage numbers.'],
  ], fix: [
    ['FX de strips Tibia (trampas, Fire Wave): si falla el dibujo ya no tumba el menú ni cierra la partida.',
     'Tibia strip FX (traps, Fire Wave): draw failures no longer blank the menu or auto-end the run.'],
    ['Activar trampa: efecto Tibia desplazado a la izquierda en pantalla (PNG intacto) para centrarlo en el activador.',
     'Trap trigger: Tibia VFX shifted left on screen (full PNG) to center on whoever triggered it.'],
    ['Trampa de veneno: un fallo al dibujarla ya no deja el menú sin personaje ni cierra la partida sola.',
     'Poison trap: a draw failure no longer blanks the menu character or auto-ends the run.'],
    ['Trampa de veneno: radio al pisarla ~24 px (mitad del sprite al 75 %), también para enemigos.',
     'Poison trap: step radius ~24px (half of 75% sprite), same for enemies.'],
  ] },
  { d: '2026-11-11', title: ['Menú', 'Main menu'], chg: [
    ['Curación: sprite 198250 en el suelo, 198233 en la carta de nivel Poción de vida (assets/tibia/items/).',
     'Heal pickups: sprite 198250 on ground, 198233 on Health potion level-up card (assets/tibia/items/).'],
    ['Loot de curación en suelo: sprite 198250 al 80 % del tamaño nativo (32×32 × PX).',
     'Ground heal pickup: sprite 198250 at 80% of native size (32×32 × PX).'],
    ['Cofres Plains of Havoc: PNG 200889/197986/197985 (aleatorio) y candado 200894.',
     'Plains of Havoc chests: PNG 200889/197986/197985 (random) and locked chest 200894.'],
    ['Cofre con candado: arco de apertura centrado en el sprite Tibia (foot 14).',
     'Locked chest: unlock progress arc centered on Tibia sprite (foot 14).'],
  ], fix: [
    ['Fondo del menú al volver de una partida: mismo bioma y props Tibia (antes quedaba en bioma 0).',
     'Menu backdrop after a run: same biome and Tibia props (was stuck on biome 0).'],
  ] },
  { d: '2026-11-10', title: ['Plains of Havoc', 'Plains of Havoc'], new: [
    ['Bioma procedural Plains of Havoc (superficie Tibia): hierba, tierra, piedra, agua azul y props árbol/roca sin cristales.',
     'Procedural Plains of Havoc biome (Tibia surface): grass, dirt, stone, classic blue water, tree/rock props; no crystals.'],
    ['Props Tibia en Plains of Havoc: árboles verdes/otoño y arbustos; peñascos grises con brillo (variantes por casilla).',
     'Tibia props on Plains of Havoc: green/autumn trees and bushes; gray boulders with highlights (per-tile variants).'],
  ], fix: [
    ['Plains of Havoc: 6 siluetas de árbol y 4 de roca (variante fija al generar; antes el hash en [0,1) dejaba casi todo igual).',
     'Plains of Havoc: 6 tree silhouettes and 4 rock shapes (variant set at spawn; hash in [0,1) used to look like one type).'],
    ['Rocas Plains of Havoc: sprites reales del cliente (200423, 200428, 200438, 200431) en lugar del dibujo procedural.',
     'Plains of Havoc rocks: real client sprites (200423, 200428, 200438, 200431) instead of procedural drawing.'],
    ['Rocas Tibia en mapa: 75 % del tamaño clásico, colisión acorde (r≈9) y anclaje al suelo.',
     'Tibia map rocks: 75% of classic size, matching collision (r≈9), grounded foot anchor.'],
    ['Árboles Plains of Havoc: sprites del cliente (202216–202225), 75 % y foot 14 como las rocas.',
     'Plains of Havoc trees: client sprites (202216–202225), 75% scale and foot 14 like rocks.'],
    ['Árboles Tibia: solo PNG (sin procedural); caché de props se invalida al cargar sprites.',
     'Tibia trees: PNG only (no procedural fallback); prop cache clears when sprites load.'],
    ['Hierba Plains of Havoc: sprites 204365–204368 y 204371, 75 %, foot 14; cortable con mismos drops.',
     'Plains of Havoc grass: sprites 204365–204368 and 204371, 75% scale, foot 14; cuttable with same drops.'],
    ['Hierba: sin animación de mecido; cinco siluetas retiradas del conjunto.',
     'Grass: no wind sway animation; five silhouettes removed from the set.'],
  ] },
  { d: '2026-11-09', title: ['Criaturas oficiales de Tibia', 'Official Tibia creatures'], chg: [
    ['Mapa procedural por defecto (`mapTiles.floors/walls` en tuning); criaturas y personajes siguen con PNG Tibia. `?tiles=tibia` prueba suelo.',
     'Procedural map by default (mapTiles.floors/walls in tuning); creatures and player keep Tibia PNGs. ?tiles=tibia tests floors.'],
  ], fix: [
    ['Vista de aspecto: sprite más grande y centrado en la silueta (pivote UI, sin scaleMul de juego).',
     'Outfit preview: larger sprite centered on silhouette (UI pivot, without in-game scaleMul).'],
    ['Vista de aspecto: centrado midiendo la silueta opaca y la dirección de giro.',
     'Outfit preview: centering uses opaque silhouette bounds and facing direction.'],
    ['Vista de aspecto y miniaturas abren mirando al sur (dir 0 del motor).',
     'Outfit preview and thumbnails open facing south (engine dir 0).'],
    ['Miniaturas de la galería usan los colores y addons que llevas seleccionados.',
     'Gallery thumbnails use your current colour and addon choices.'],
    ['Al cambiar de outfit se conservan los addons activos (antes se reiniciaban a 0).',
     'Switching outfit keeps active addons (they used to reset to 0).'],
    ['Menú principal: el outfit Tibia rellena el escenario (misma escala/centro que en Aspecto).',
     'Main menu: Tibia outfit fills the stage (same scale/center as Outfit screen).'],
    ['Sprites Tibia: ancla al centro del tile (no de la tira) y direcciones N/S alineadas con el cliente.',
     'Tibia sprites: anchor at tile center (not full strip) and N/S directions match the client.'],
    ['Walk en criaturas Tibia: el Animator ya no fuerza Idle sin SPRITE_META; pies afinados en tiles 64px.',
     'Tibia creature Walk: Animator no longer forces Idle without SPRITE_META; 64px foot anchor tuned.'],
    ['Sprites Tibia: tiras idle/walk separadas, escala drawMul, anclas y recorte seguro (sin huecos al parar/atacar).',
     'Tibia sprites: separate idle/walk strips, drawMul scale, anchors and safe clip (no gaps on stop/attack).'],
    ['Ajuste global de sprites Tibia (`tibia-sprite-tuning.js`): escala 32/64, offset pies/sombra y atajos Ctrl en ?dev.',
     'Global Tibia sprite tuning (tibia-sprite-tuning.js): 32/64 scale, foot/shadow offset and Ctrl shortcuts in ?dev.'],
    ['Atajos ?dev: Ctrl+Shift/Alt con [ ] y ; \' afinan escala y footDy por tile 32 o 64 sin tocar cada lookType.',
     'Dev shortcuts: Ctrl+Shift/Alt with [ ] and ; \' tune scale and footDy per 32 or 64 tile without per lookType edits.'],
    ['Sprites Tibia: anclas desde bbox del PNG al importar; tiers visualTiers/big igualan criaturas 32px y 64px (minotaur vs troll).',
     'Tibia sprites: bbox PNG anchors on import; visualTiers/big normalizes 32px and 64px creatures (minotaur vs troll).'],
    ['Sprites Tibia modo natural (como Pokémon): `naturalSize` por defecto, meta w/h/ax/ay/s por criatura; tiers opcionales si `naturalSize: false`.',
     'Tibia natural sprite mode (Pokémon-like): naturalSize default, per-creature w/h/ax/ay/s meta; optional tiers when naturalSize: false.']
  ], new: [
    ['Mapa Tibia (fase 2): G.TibiaTiles pinta suelo/pared con PNG del cliente si existen; si no, terreno procedural.',
     'Tibia map (phase 2): G.TibiaTiles draws floor/wall from client PNGs when present; else procedural terrain.'],
    ['Importador `tools/import_tibia_tiles.mjs` para copiar clientIds del mapa desde grouped.',
     'Importer tools/import_tibia_tiles.mjs copies map clientIds from grouped export.'],
    ['Tiles de mapa: PNG por nombre grouped (198xxx) + tiras; `refresh_tibia_tiles_meta.mjs`.',
     'Map tiles: PNGs by grouped name (198xxx) and strips; refresh_tibia_tiles_meta.mjs.'],
    ['Paredes del mapa: autotile con sprites 198412–198448 según vecinos N/E/S/O.',
     'Map walls: autotile from sprites 198412–198448 by N/E/S/W neighbours.'],
    ['Aspecto Mage (lookType 132): menú principal · Outfit con paleta 7×19, zonas Head/Primary/Secondary/Detail y addons como el cliente Tibia.',
     'Mage look (132): main menu Outfit screen with 7×19 palette, body zones and addons like the Tibia client.'],
    ['Paleta de outfit: fórmula HSI del cliente (pastel, saturados y grises); tinte multiply plantilla×color con sombras.',
     'Outfit palette: client HSI formula (pastels, saturated, grays); multiply template×color tint preserving shading.'],
    ['Addons de outfit: base + capas addon 1/2 apiladas (pattern_y del cliente), no un sprite alternativo.',
     'Outfit addons: base plus stacked addon layers (client pattern_y), not a swapped sprite.'],
    ['Segundo aspecto: Citizen (128) importado; selector ◀ ▶ entre Citizen y Mage en menú Aspecto.',
     'Second outfit: Citizen (128) import; ◀ ▶ selector between Citizen and Mage in Outfit screen.'],
    ['Pantalla Personalizar personaje: rejilla de outfits a la derecha, bloqueados visibles (misión/tienda), filtro y paleta abajo.',
     'Customise character screen: outfit grid on the right, locked outfits visible (mission/shop), filter and palette below.'],
    ['Outfit Master Sorcerer (138): import a `assets/tibia/outfits/`, meta `out_138` y jugador 99001 con G.TibiaSprites.',
     'Master Sorcerer outfit (138): import to assets/tibia/outfits/, meta out_138, player 99001 via G.TibiaSprites.'],
    ['Sprites Tibia activos por defecto en TibiaSurvivor (`data-ui=tibia`); modo neutral por defecto. `?sprites=geo` vuelve a formas geométricas.',
     'Tibia sprites on by default in TibiaSurvivor (data-ui=tibia); neutral mode default. ?sprites=geo restores geo shapes.'],
    ['Línea base de sprites Tibia: mapa lookType/outfit, `G.TibiaSprites` y export offline; geo como fallback si falta PNG.',
     'Tibia sprite baseline: lookType/outfit map, G.TibiaSprites and offline export; geo fallback when PNG missing.'],
    ['Importador `tools/import_tibia_grouped.mjs`: copia strips agrupados a `assets/tibia/creatures/` y metadatos de animación.',
     'Importer tools/import_tibia_grouped.mjs: copies grouped strips to assets/tibia/creatures/ with animation meta.'],
    ['Las 15 plantillas enemigas del MVP son criaturas de Tibia (Cat, Demon, etc.; nombres siempre en inglés) con dificultad de bestiario, descripciones y consejos alineados a TibiaWiki.',
     'MVP’s 15 enemy templates are Tibia creatures (Cat, Demon, etc.) with bestiary difficulty, descriptions and tips aligned to TibiaWiki.'],
    ['Debilidades, fortalezas e inmunidades elementales por criatura; el daño en combate y el detalle del bestiario las muestran.',
     'Per-creature elemental weaknesses, resistances and immunities; combat damage and bestiary detail reflect them.'],
    ['Élite Very Rare: Minotaur Guard. Jefe Nemesis: Demon.',
     'Very Rare elite: Minotaur Guard. Nemesis boss: Demon.']
  ], chg: [
    ['Pantalla de aspecto más compacta: preview ~192px, miniaturas 64px y galería más estrecha.',
     'Outfit screen more compact: ~192px preview, 64px thumbs and narrower gallery.'],
    ['Comportamientos del roster Tibia revisados (p. ej. Orc Shaman curador, Minotaur Guard escudero, Ghoul tanque).',
     'Tibia roster behaviors revised (e.g. Orc Shaman healer, Minotaur Guard shielder, Ghoul tank).'],
    ['Umbrales de muertes y charm points por dificultad alineados con TibiaWiki (Harmless → Challenging; élite Very Rare; jefe Nemesis).',
     'Kill thresholds and charm points per difficulty aligned with TibiaWiki (Harmless → Challenging; elite Very Rare; boss Nemesis).'],
    ['Interfaz estilo cliente RPG (piedra/cueva): menú, bestiario, vocación, ajustes y HUD en partida; tema azul PMD sustituido en modo TibiaSurvivor.',
     'RPG-client UI (stone/cave): menu, bestiary, vocation, settings and in-run HUD; blue PMD theme replaced in TibiaSurvivor mode.'],
    ['HUD y DOM comparten tokens CSS; moneda de la barra superior en oro apilado; títulos en serif; pantallas de nivel, pausa y fin de run alineadas al tema.',
     'HUD and DOM share CSS tokens; top bar gold-stack coin icon; serif panel titles; level-up, pause and run-end screens match the theme.'],
    ['Toda la interfaz usa la misma serif (Georgia); texto en canvas vía tibia-theme; monedas en suelo con icono goldcoin; landings SEO con pages.css alineado.',
     'Full UI uses the same serif (Georgia); canvas text via tibia-theme; floor coins use goldcoin icon; SEO landings use aligned pages.css.'],
    ['Interfaz con Crimson Pro (OFL) empaquetada en lugar de Georgia; precarga y canvas alineados.',
     'UI uses bundled Crimson Pro (OFL) instead of Georgia; preload and canvas text aligned.']
  ], fix: [] },
  { d: '2026-11-05', title: ['Bestiario en menú', 'Bestiary screen'], new: [
    ['Nueva pantalla Bestiario en el menú (MVP neutral): catálogo, filtros, detalle por etapas y saldo de puntos.',
     'New Bestiary screen in the menu (neutral MVP): catalog, filters, stage-based detail and point balance.'],
    ['Durante la run, avisos breves al descubrir criaturas o subir etapas; al terminar, resumen de avances del bestiario.',
     'During a run, short toasts when you discover creatures or reach stages; end-of-run summary of bestiary progress.'],
    ['Pestaña «Mejoras y desbloqueos» en el Bestiario: compra con puntos, topes de balance y efectos al empezar cada run.',
     'Bestiary tab «Upgrades and unlocks»: spend points, balance caps and perks applied at each run start.'],
    ['Amuletos del bestiario: desbloqueo, equipamiento (1 ranura) y efectos en combate (Herida, Parada, Zancada).',
     'Bestiary charms: unlock, equip (1 slot) and combat procs (Wound, Parry, Stride).'],
    ['Catálogo del bioma MVP completo en el bestiario: descripciones, consejos tácticos y validación del roster.',
     'Full MVP biome bestiary catalog: descriptions, tactical tips and roster validation.'],
    ['Telemetría local del bestiario (solo ?dev): resumen por run, sesión exportable y validador de balance.',
     'Local bestiary telemetry (?dev only): per-run summary, session export and balance validator.']
  ], chg: [
    ['Los amuletos registran daño extra por tipo (normal / élite / jefe) en la telemetría de run.',
     'Charms track bonus damage by enemy tier (normal / elite / boss) in run telemetry.']
  ], fix: [] },
  { d: '2026-11-05', title: ['Bestiario (backend)', 'Bestiary (backend)'], chg: [
    ['Completar una entrada del bestiario otorga puntos una sola vez y actualiza el saldo persistente (sin tienda ni pantalla todavía).',
     'Completing a bestiary entry awards points once and updates your persistent balance (no shop or screen yet).'],
    ['Las muertes válidas en run registran progreso del bestiario en el guardado local.',
     'Valid run kills update bestiary progress in the local save.']
  ], new: [], fix: [] },
  { d: '2026-11-03', title: ['Rage of the Skies', 'Rage of the Skies'], chg: [
    ['Rage of the Skies: radio de impacto 50 px.', 'Rage of the Skies: strike radius 50 px.']
  ], new: [], fix: [] },
  { d: '2026-11-03', title: ['Ultimates MS', 'MS ultimates'], chg: [
    ["Hell's Core y Rage of the Skies: daño base a la mitad (140 / 110).",
     "Hell's Core and Rage of the Skies: half base damage (140 / 110)."]
  ], new: [], fix: [] },
  { d: '2026-11-03', title: ['Inicio MS', 'MS start'], chg: [
    ['Vuelve Flame Strike (exori flam) al inicio; Hell\'s Core y Rage of the Skies solo en cartas (nv. run 10).',
     'Flame Strike (exori flam) is the starter again; ultimates only from level-up cards (run level 10).']
  ], new: [], fix: [] },
  { d: '2026-11-03', title: ['Ultimates MS — radio', 'MS ultimates — radius'], chg: [
    ["Hell's Core: radio 200 px; Rage of the Skies: 80 px por rayo.",
     "Hell's Core: 200 px radius; Rage of the Skies: 80 px per strike."]
  ], new: [], fix: [] },
  { d: '2026-11-03', title: ['Ultimates MS', 'MS ultimates'], chg: [
    ["Hell's Core y Rage of the Skies: radio 500 px, cooldown a la mitad y daño ×10 (base).",
     "Hell's Core and Rage of the Skies: 500 px radius, half cooldown and ×10 base damage."]
  ], new: [], fix: [] },
  { d: '2026-11-03', title: ['Centinelas de élite', 'Elite sentinels'], chg: [
    ['Centinelas: primer spawn aleatorio entre 1:45 y 2:15; luego uno cada ~2:30 (con variación). No se apilan si sigue vivo el anterior.',
     'Elite sentinels: first spawn random between 1:45–2:15; then about every 2:30 (with jitter). Skips spawn while one is still alive.']
  ], new: [], fix: [] },
  { d: '2026-11-03', title: ['Vínculo del centinela', 'Elite sentinel bond'], fix: [
    ['Al matar al centinela de élite se otorgaba mal el vínculo (G.Game.player); ahora abre la elección al instante si puedes unir dos hechizos.',
     'Elite sentinel bond grant was broken (G.Game.player); bond picker opens right away when two spells can be fused.']
  ], new: [], chg: [] },
  { d: '2026-11-03', title: ['Vocero de veta (abanico)', 'Seam Speaker (fan attack)'], fix: [
    ['Vocero de veta: cono más estrecho, proyectiles más lentos, menos daño y más tiempo entre disparos.',
     'Seam Speaker: narrower cone, slower shots, less damage and longer cooldown.']
  ], new: [], chg: [] },
  { d: '2026-11-03', title: ['Centinela de élite', 'Elite sentinel'], chg: [
    ['El centinela de élite aparece a 1:45; al derrotarlo ganas un vínculo para unir dos hechizos.',
     'Elite sentinel spawns at 1:45; defeating it grants a bond to fuse two spells.']
  ], new: [], fix: [] },
  { d: '2026-11-03', title: ['Nivel de run', 'Run level'], chg: [
    ['Cada nivel de XP: +5 de vida máxima (curada) y más velocidad de movimiento (crece en log, fuerte al principio).',
     'Each XP level: +5 max HP (healed) and more move speed (log growth, strong early, softer late).']
  ], new: [], fix: [] },
  { d: '2026-11-03', title: ['Energy Strike', 'Energy Strike'], chg: [
    ['Energy Strike (exori vis): cadena desde nv. 1 (2 saltos); nv. 3 +1 salto (3); nv. 5 +2 saltos (5) y Electrified; sin perforación.',
     'Energy Strike (exori vis): chain from Lv.1 (2 hops); Lv.3 +1 hop (3); Lv.5 +2 hops (5) and Electrified; pierce removed.']
  ], new: [], fix: [] },
  { d: '2026-11-03', title: ['Flame / Death Strike', 'Flame / Death Strike'], chg: [
    ['Flame Strike (exori flam): Burning y onda de fuego desde nv. 1; el radio crece al subir nivel.',
     'Flame Strike (exori flam): Burning and fire splash from level 1; radius grows on upgrades.'],
    ['Death Strike (exori mort): solo daño al blanco (sin área).',
     'Death Strike (exori mort): single-target only (no splash).']
  ], new: [], fix: [] },
  { d: '2026-11-03', title: ['Death Strike y oleadas', 'Death Strike and spawns'], chg: [
    ['Death Strike (exori mort): apunta al más cercano y más daño.',
     'Death Strike (exori mort): targets nearest with higher damage.'],
    ['Spawn neutral: curva más suave hacia el minuto 3 (menos pico de criaturas).',
     'Neutral spawn: smoother curve around minute 3 (fewer creature spike).']
  ], new: [], fix: [] },
  { d: '2026-11-03', title: ['Primer minuto', 'First minute'], chg: [
    ['Más apariciones en el primer minuto (warmup 60 s, spawn inicial acumulado).',
     'More spawns in the first minute (60s warmup, opening spawn accumulator).']
  ], new: [], fix: [] },
  { d: '2026-11-03', title: ['Inicio más accesible', 'Easier early game'], chg: [
    ['Run neutral: menos horda al principio, enemigos más blandos y sin el multiplicador de vida legacy (×3,3).',
     'Neutral run: fewer early spawns, softer enemies, no legacy ×3.3 HP multiplier.'],
    ['Master Sorcerer: un poco más de vida, velocidad y daño base.',
     'Master Sorcerer: slightly more HP, speed and base damage.'],
    ['Los primeros 30 s tienen algo más de apariciones (luego sigue la curva suave).',
     'First 30 seconds spawn slightly more enemies, then the softer curve continues.']
  ], new: [], fix: [] },
  { d: '2026-11-03', title: ['Master Sorcerer — Vertical slice (MS-9)', 'Master Sorcerer — Vertical slice (MS-9)'], new: [
    ['Validación MS-9: smoke `tools/ms9-smoke.js`, guía de builds y `G.Game.debugMsBuild` en ?dev.',
     'MS-9 validation: ms9-smoke script, build guide and G.Game.debugMsBuild on ?dev.']
  ], chg: [
    ['Al terminar la run se limpian proyectiles y VFX (segunda partida sin restos).',
     'Run end clears projectiles and VFX (clean second run).']
  ], fix: [] },
  { d: '2026-11-02', title: ['Master Sorcerer — UI y balance (MS-8)', 'Master Sorcerer — UI and balance (MS-8)'], new: [
    ['Cartas de nivel MS: elemento, incantation y comparativa numérica actual → siguiente.',
     'MS level-up cards: element, incantation and numeric current → next comparison.'],
    ['Telemetría por hechizo al acabar la run (daño, lanzamientos, bajas, jefe/élite).',
     'Per-spell telemetry at run end (damage, casts, kills, boss/elite).']
  ], chg: [
    ['Run neutral: tope 15 min, jefe ~10 min, élite ~6 min; curva de XP ligeramente ajustada.',
     'Neutral run: 15 min cap, boss ~10 min, elite ~6 min; slightly tuned XP curve.']
  ], fix: [] },
  { d: '2026-11-02', title: ['Master Sorcerer — Pasivas (MS-7)', 'Master Sorcerer — Passives (MS-7)'], new: [
    ['Nueve pasivas MS con efecto real: daño elemental, velocidad, curación, escudo mágico y penetración.',
     'Nine MS passives with real effects: elemental damage, speed, healing, magic shield and penetration.']
  ], chg: [
    ['Level-up: pasivas al máximo fuera del pool; evita tres cartas defensivas con un solo hechizo ofensivo.',
     'Level-up: max passives leave the pool; avoids three defensive cards with only one offensive spell.']
  ], fix: [] },
  { d: '2026-11-02', title: ['Master Sorcerer — Ultimates (MS-6)', 'Master Sorcerer — Ultimates (MS-6)'], new: [
    ["Hell's Core y Rage of the Skies (5 niveles): explosión radial, tormenta eléctrica y requisitos de carta.",
     "Hell's Core and Rage of the Skies (5 levels): radial blast, lightning storm and card requirements."]
  ], chg: [
    ['Campos de combate (tormenta, eco de fuego) se limpian al pausar, morir o terminar la partida.',
     'Combat fields (storm, fire echo) clear on pause, death or run end.']
  ], fix: [] },
  { d: '2026-11-02', title: ['Master Sorcerer — Beams (MS-5)', 'Master Sorcerer — Beams (MS-5)'], new: [
    ['Great Fire Wave, Energy Beam y Great Energy Beam (5 niveles): reverse wave, pulso doble y cuatro cardinales.',
     'Great Fire Wave, Energy Beam and Great Energy Beam (5 levels): reverse wave, double pulse and four cardinals.']
  ], chg: [], fix: [] },
  { d: '2026-11-02', title: ['Master Sorcerer — Waves (MS-4)', 'Master Sorcerer — Waves (MS-4)'], new: [
    ['Fire Wave y Energy Wave jugables (5 niveles): cono alineado, zona de fuego y triple onda de energía.',
     'Fire Wave and Energy Wave playable (5 levels): aligned cone, fire ground and triple energy wave.']
  ], chg: [], fix: [] },
  { d: '2026-11-02', title: ['Master Sorcerer — Strikes (MS-3)', 'Master Sorcerer — Strikes (MS-3)'], new: [
    ['Energy Strike y Death Strike completos (5 niveles): cadena, Curse, Electrified y ejecución acotada.',
     'Energy Strike and Death Strike complete (5 levels): chain, Curse, Electrified and capped execute.']
  ], chg: [
    ['Death Strike apunta al enemigo con más vida en rango; Flame/Energy al más cercano.',
     'Death Strike targets highest HP in range; Flame/Energy use nearest.']
  ], fix: [] },
  { d: '2026-11-02', title: ['Master Sorcerer — Flame Strike (MS-2)', 'Master Sorcerer — Flame Strike (MS-2)'], new: [
    ['Partida neutral: stats de vocación, Flame Strike inicial y pool de hechizos/pasivas MS.',
     'Neutral runs: vocation base stats, Flame Strike starter and MS spell/passive card pool.'],
    ['Flame Strike niveles 1–5: multiobjetivo, Burning y explosión al matar enemigos ardiendo.',
     'Flame Strike levels 1–5: multi-target, Burning and burn-kill explosion.']
  ], chg: [
    ['HUD muestra vocación, elemento e incantation del hechizo activo.',
     'HUD shows vocation, element and active spell incantation.']
  ], fix: [] },
  { d: '2026-11-02', title: ['Nombre del avatar', 'Avatar name'], chg: [
    ['La criatura del jugador (99001) se muestra como Master Sorcerer, igual que la vocación.',
     'The player creature (99001) is shown as Master Sorcerer, matching the vocation name.']
  ], new: [], fix: [] },
  { d: '2026-11-01', title: ['Fase 6 — vertical slice MVP', 'Phase 6 — MVP vertical slice'], new: [
    ['Victoria al derrotar al Custodio del umbral; el reloj de 12 min es límite, no premio por supervivencia.',
     'Win by defeating the Vault Warden; the 12-minute clock is a limit, not a survival win.'],
    ['Centinela de élite telegrafado a mitad de run, con brillo y etiqueta visible.',
     'Mid-run elite sentinel with visible glow and ÉLITE tag.'],
    ['Curva temporal ajustada: jefe a los 9 min, tiers desbloqueados por tramos.',
     'Tuned timeline: boss at 9 min, enemy tiers unlock in stages.']
  ], chg: [
    ['Agotar el tiempo sin vencer al jefe cuenta como derrota.',
     'Running out of time without beating the boss counts as defeat.'],
    ['Carta de curación renombrada a Frasco vital (sin referencias legacy en level-up).',
     'Heal level-up card renamed to Vital Flask (no legacy berry name).']
  ], fix: [] },
  { d: '2026-11-01', title: ['Fase 5 — pulido post-MVP', 'Phase 5 — post-MVP polish'], new: [
    ['Identidad TibiaSurvivor: textos, legal, PWA y documentación alineados con contenido original.',
     'TibiaSurvivor identity: UI copy, legal notice, PWA and docs aligned with original content.'],
    ['Misiones y logros reescritos con objetivos medibles del MVP (expediciones, criaturas, jefes, monedas).',
     'Missions and achievements rewritten around measurable MVP goals (runs, creatures, bosses, coins).'],
    ['Pipeline de arte documentado: placeholders geométricos con fallback seguro (docs/ART_PIPELINE.md).',
     'Documented art pipeline: geometric placeholders with safe fallback (docs/ART_PIPELINE.md).']
  ], chg: [
    ['El menú neutral muestra Misiones y Logros; gacha y colección legacy quedan ocultos.',
     'Neutral menu shows Missions and Achievements; legacy gacha and collection stay hidden.'],
    ['Service worker actualizado (ts-code-v2): ya no cachea rutas de sprites de terceros.',
     'Updated service worker (ts-code-v2): no longer caches third-party sprite paths.']
  ], fix: [
    ['Misiones antiguas con ids heredados se renuevan solas si ya no existen en las plantillas.',
     'Old mission ids from previous saves refresh automatically when templates no longer define them.']
  ] },
  { d: '2026-10-31', title: ['Vertical slice MVP jugable', 'Playable MVP vertical slice'], new: [
    ['Partida completa en la Cueva Cristal: menú → cacería de 15 min → victoria o derrota → resumen → guardado local (ts.*).',
     'Full run in Crystal Cave: menu → 15-minute hunt → win or loss → summary → local save (ts.*).'],
    ['15 enemigos originales, 10 habilidades mejorables y jefe élite Custodio del umbral.',
     '15 original enemies, 10 upgradeable abilities and elite boss Vault Warden.'],
    ['Perfil local sin login obligatorio: Jugar, Ajustes y estadísticas persistentes.',
     'Local profile without mandatory login: Play, Settings and persistent stats.']
  ], chg: [
    ['HUD con tiempo restante de cacería y bioma fijo Cueva Cristal en el camino neutral.',
     'HUD shows remaining hunt time and fixed Crystal Cave biome on the neutral path.'],
    ['Juicio final, grietas y rotación de biomas desactivados en el MVP neutral.',
     'Final judgment, rifts and biome rotation disabled in the neutral MVP.']
  ], fix: [
    ['Cartas de nivel usan el pool de habilidades originales; la simulación se pausa al elegir.',
     'Level-up cards use the original ability pool; simulation pauses while you choose.']
  ] },
  { d: '2026-10-31', title: ['Guardado TibiaSurvivor', 'TibiaSurvivor save data'], chg: [
    ['Partidas nuevas bajo el prefijo ts.*. Saves ps.* no se importan; ajustes locales pueden copiarse una vez.',
     'New progress under ts.* prefix. ps.* saves are not imported; local settings may copy once.']
  ], fix: [
    ['Save corrupto o incompatible: partida nueva y copia de respaldo en localStorage.',
     'Corrupt or incompatible save: fresh profile and backup copy in localStorage.']
  ] }
];
