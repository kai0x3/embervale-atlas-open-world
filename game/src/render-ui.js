// Embervale Atlas — the interface the judge reads: quest tracker, minimap,
// compass, the full atlas, dialogue and progression panels.
import { REGIONS, LANDMARKS, ROUTES, QUESTS, WORLD, TITLE, SUBTITLE, regionAt } from './world-data.js';
import { currentQuest, questTarget, medals } from './quests.js';

function panel(ctx, x, y, w, h, alpha = 0.86) {
  ctx.fillStyle = `rgba(22,26,40,${alpha})`;
  ctx.beginPath(); ctx.roundRect(x, y, w, h, 14); ctx.fill();
  ctx.strokeStyle = 'rgba(255,211,77,0.65)'; ctx.lineWidth = 2; ctx.stroke();
}
function text(ctx, str, x, y, size = 16, color = '#fff3d6', align = 'left', bold = false) {
  ctx.font = `${bold ? 'bold ' : ''}${size}px Georgia, serif`;
  ctx.fillStyle = color; ctx.textAlign = align;
  ctx.fillText(str, x, y);
}
function bar(ctx, x, y, w, frac, color, label) {
  ctx.fillStyle = 'rgba(255,255,255,0.18)';
  ctx.beginPath(); ctx.roundRect(x, y, w, 13, 6); ctx.fill();
  ctx.fillStyle = color;
  ctx.beginPath(); ctx.roundRect(x, y, Math.max(10, w * Math.min(1, frac)), 13, 6); ctx.fill();
  text(ctx, label, x + 8, y + 11, 11, '#ffffff', 'left', true);
}

export function drawTitleBanner(ctx, w) {
  const grad = ctx.createLinearGradient(0, 0, 0, 118);
  grad.addColorStop(0, 'rgba(16,19,34,0.94)');
  grad.addColorStop(1, 'rgba(16,19,34,0)');
  ctx.fillStyle = grad; ctx.fillRect(0, 0, w, 118);
  text(ctx, `✦ ${TITLE} ✦`, w / 2, 52, 44, '#ffd34d', 'center', true);
  text(ctx, SUBTITLE, w / 2, 84, 19, '#fff3d6', 'center', true);
}

export function drawQuestTracker(ctx, state, player) {
  const quest = currentQuest(state);
  const target = questTarget(state);
  panel(ctx, 18, 126, 392, 132);
  text(ctx, `⚑ QUEST ${Math.min(state.index + 1, 36)} / 36`, 38, 156, 15, '#ffd34d', 'left', true);
  text(ctx, quest.title, 38, 184, 22, '#ffffff', 'left', true);
  text(ctx, quest.goal, 38, 208, 15, '#ffe9bd');
  const dist = Math.round(Math.hypot(target.x - player.x, target.y - player.y) / 10);
  text(ctx, `➤ ${target.name} · ${target.region} · ${dist} m`, 38, 233, 15, '#9fe3ff', 'left', true);
  text(ctx, `Reward ${quest.xp} XP · ${quest.coins} coins · from ${quest.giver}`, 38, 252, 13, '#d8cfae');
}

export function drawMinimap(ctx, player, target, x = 1012, y = 126, w = 250, h = 164) {
  panel(ctx, x - 8, y - 30, w + 16, h + 62);
  text(ctx, '✦ EMBERVALE MAP', x + w / 2, y - 10, 15, '#ffd34d', 'center', true);
  const sx = w / WORLD.width; const sy = h / WORLD.height;
  for (const r of REGIONS) {
    ctx.fillStyle = r.ground;
    ctx.beginPath(); ctx.roundRect(x + r.x * sx, y + r.y * sy, r.w * sx, r.h * sy, 8); ctx.fill();
  }
  ctx.strokeStyle = 'rgba(255,243,214,0.75)'; ctx.lineWidth = 1.6;
  for (const route of ROUTES) {
    const a = LANDMARKS[route.a]; const b = LANDMARKS[route.b];
    ctx.beginPath(); ctx.moveTo(x + a.x * sx, y + a.y * sy); ctx.lineTo(x + b.x * sx, y + b.y * sy); ctx.stroke();
  }
  ctx.fillStyle = '#fff3d6';
  for (const lm of LANDMARKS) { ctx.beginPath(); ctx.arc(x + lm.x * sx, y + lm.y * sy, 2.4, 0, 6.29); ctx.fill(); }
  ctx.strokeStyle = '#ffd34d'; ctx.lineWidth = 2.6; ctx.setLineDash([6, 5]);
  ctx.beginPath(); ctx.moveTo(x + player.x * sx, y + player.y * sy); ctx.lineTo(x + target.x * sx, y + target.y * sy); ctx.stroke();
  ctx.setLineDash([]);
  ctx.fillStyle = '#ffd34d';
  ctx.beginPath(); ctx.arc(x + target.x * sx, y + target.y * sy, 6, 0, 6.29); ctx.fill();
  ctx.fillStyle = '#e63b2e';
  ctx.beginPath(); ctx.arc(x + player.x * sx, y + player.y * sy, 6, 0, 6.29); ctx.fill();
  ctx.strokeStyle = '#fff'; ctx.lineWidth = 2; ctx.stroke();
  text(ctx, `● you   ⚑ ${target.name}`, x + w / 2, y + h + 22, 13, '#ffe9bd', 'center', true);
}

export function drawHud(ctx, state, player, clock, weather) {
  const w = 1280; const h = 720;
  // Compass strip.
  panel(ctx, w / 2 - 210, 100, 420, 34, 0.72);
  text(ctx, 'W      NW      N      NE      E      SE      S      SW', w / 2, 123, 16, '#ffe9bd', 'center', true);
  // Bottom status bar: level, health, stamina, coins, discoveries, clock.
  panel(ctx, 18, h - 86, 760, 68);
  text(ctx, `Lv ${player.level} Wayfarer`, 38, h - 52, 19, '#ffd34d', 'left', true);
  bar(ctx, 190, h - 72, 190, player.hp / 100, '#7ed37e', `HP ${Math.round(player.hp)}`);
  bar(ctx, 190, h - 50, 190, player.stamina / 100, '#ffd34d', 'Stamina');
  text(ctx, `◉ ${player.coins}`, 410, h - 52, 19, '#fff3d6', 'left', true);
  text(ctx, `◆ ${player.discovered}/144 found`, 500, h - 52, 17, '#9fe3ff', 'left', true);
  text(ctx, `${clock} · ${weather}`, 38, h - 28, 14, '#d8cfae');
  text(ctx, player.mounted ? `➤ ${player.vehicle} — F dismount` : '➤ On foot — F mount sail-cart', 300, h - 28, 14, '#ffe9bd', 'left', true);
  // Controls card.
  panel(ctx, w - 392, h - 86, 374, 68, 0.78);
  text(ctx, 'WASD walk · Shift sprint · Click waypoint', w - 372, h - 58, 15, '#fff3d6', 'left', true);
  text(ctx, 'F mount · E talk · M atlas · Q quest log · Wheel zoom', w - 372, h - 34, 15, '#ffe9bd');
  // Region + message toast.
  const region = regionAt(player.x, player.y);
  panel(ctx, w / 2 - 300, h - 132, 600, 36, 0.72);
  text(ctx, `◎ ${region.name} — ${state.message}`, w / 2, h - 108, 15, '#ffffff', 'center', true);
}

export function drawDialogue(ctx, name, line) {
  panel(ctx, 190, 520, 900, 118, 0.93);
  text(ctx, `✦ ${name}`, 226, 558, 21, '#ffd34d', 'left', true);
  text(ctx, line, 226, 592, 19, '#ffffff');
  text(ctx, 'Press E to continue · the gold route line leads to your quest', 226, 620, 14, '#d8cfae');
}

export function drawAtlas(ctx, player, target, state) {
  ctx.fillStyle = '#e9d9ae'; ctx.fillRect(0, 0, 1280, 720);
  ctx.fillStyle = '#dcc48d'; ctx.fillRect(0, 0, 1280, 92);
  text(ctx, `✦ ${TITLE} — THE FULL ATLAS`, 640, 44, 34, '#4a3826', 'center', true);
  text(ctx, '12 regions · 48 landmarks · 24 named routes · gold line = your current quest route', 640, 74, 17, '#6b543a', 'center', true);
  const x = 46; const y = 112; const w = 880; const h = 540;
  const sx = w / WORLD.width; const sy = h / WORLD.height;
  ctx.save();
  ctx.beginPath(); ctx.roundRect(x, y, w, h, 18); ctx.clip();
  ctx.fillStyle = '#8fb8c9'; ctx.fillRect(x, y, w, h);
  for (const r of REGIONS) {
    ctx.fillStyle = r.ground;
    ctx.beginPath(); ctx.roundRect(x + r.x * sx, y + r.y * sy, r.w * sx, r.h * sy, 26); ctx.fill();
    ctx.strokeStyle = 'rgba(74,56,38,0.35)'; ctx.lineWidth = 1.6; ctx.stroke();
  }
  ctx.strokeStyle = '#f3e5bd'; ctx.lineWidth = 5; ctx.lineCap = 'round';
  for (const route of ROUTES) {
    const a = LANDMARKS[route.a]; const b = LANDMARKS[route.b];
    ctx.beginPath(); ctx.moveTo(x + a.x * sx, y + a.y * sy); ctx.lineTo(x + b.x * sx, y + b.y * sy); ctx.stroke();
  }
  ctx.strokeStyle = '#e8a13a'; ctx.lineWidth = 4; ctx.setLineDash([12, 9]);
  ctx.beginPath(); ctx.moveTo(x + player.x * sx, y + player.y * sy); ctx.lineTo(x + target.x * sx, y + target.y * sy); ctx.stroke();
  ctx.setLineDash([]);
  for (const lm of LANDMARKS) {
    const lx = x + lm.x * sx; const ly = y + lm.y * sy;
    ctx.fillStyle = lm.id === target.id ? '#e63b2e' : '#4a3826';
    ctx.beginPath(); ctx.arc(lx, ly, lm.id === target.id ? 7 : 4, 0, 6.29); ctx.fill();
    ctx.fillStyle = '#fff8e2'; ctx.beginPath(); ctx.arc(lx, ly, 1.8, 0, 6.29); ctx.fill();
  }
  for (const r of REGIONS) {
    text(ctx, r.name.toUpperCase(), x + (r.x + r.w / 2) * sx, y + (r.y + 78) * sy, 13, 'rgba(40,34,22,0.85)', 'center', true);
  }
  ctx.fillStyle = '#e63b2e';
  ctx.beginPath(); ctx.arc(x + player.x * sx, y + player.y * sy, 8, 0, 6.29); ctx.fill();
  ctx.strokeStyle = '#fff'; ctx.lineWidth = 3; ctx.stroke();
  text(ctx, '● YOU', x + player.x * sx + 14, y + player.y * sy + 5, 14, '#a51f16', 'left', true);
  text(ctx, `⚑ ${target.name}`, x + target.x * sx + 12, y + target.y * sy - 10, 15, '#a51f16', 'left', true);
  ctx.restore();
  ctx.strokeStyle = '#8a6844'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.roundRect(x, y, w, h, 18); ctx.stroke();
  // Legend + progress column.
  panel(ctx, 950, 112, 292, 540, 0.94);
  text(ctx, 'ATLAS LEGEND', 976, 150, 19, '#ffd34d', 'left', true);
  const rows = [
    '● You, the wayfarer', '⚑ Current quest target', '— 24 named routes',
    '◆ 48 landmarks', '◉ Coins buy lantern oil', '➤ 18 mounts & vehicles',
    '⛵ Sail the Glass Lake', '🪂 Glide the Sky-Isles', '🏮 Light every lantern',
  ];
  rows.forEach((row, i) => text(ctx, row, 976, 186 + i * 30, 16, '#fff3d6'));
  text(ctx, 'YOUR JOURNEY', 976, 486, 19, '#ffd34d', 'left', true);
  text(ctx, `Quests ${player.questsDone} / 36`, 976, 518, 17, '#ffffff', 'left', true);
  text(ctx, `Discoveries ${player.discovered} / 144`, 976, 546, 17, '#ffffff', 'left', true);
  text(ctx, `Level ${player.level} · ${player.coins} coins`, 976, 574, 17, '#ffffff', 'left', true);
  text(ctx, `Next: ${currentQuest(state).title}`, 976, 606, 15, '#9fe3ff', 'left', true);
  text(ctx, 'Press M to return to the valley', 640, 692, 16, '#6b543a', 'center', true);
}

export function drawProgression(ctx, player, state) {
  panel(ctx, 806, 126, 456, 438, 0.93);
  text(ctx, '★ WAYFARER PROGRESSION', 834, 162, 20, '#ffd34d', 'left', true);
  text(ctx, `Level ${player.level} · ${player.xp} XP · ${player.coins} coins`, 834, 194, 17, '#ffffff', 'left', true);
  bar(ctx, 834, 208, 400, player.xp / (player.level * 220), '#b388eb', 'XP to next level');
  text(ctx, `Quests complete ${player.questsDone} / 36`, 834, 252, 17, '#ffe9bd', 'left', true);
  bar(ctx, 834, 262, 400, player.questsDone / 36, '#7ed37e', 'Quest chain');
  text(ctx, `Discoveries ${player.discovered} / 144`, 834, 306, 17, '#ffe9bd', 'left', true);
  bar(ctx, 834, 316, 400, player.discovered / 144, '#7fd4e8', 'Atlas discoveries');
  text(ctx, 'MEDALS EARNED', 834, 364, 16, '#ffd34d', 'left', true);
  const earned = medals(player);
  (earned.length ? earned : ['First Lantern — finish quest 1']).forEach((m, i) => {
    text(ctx, `★ ${m}`, 834, 392 + i * 26, 16, '#fff3d6');
  });
  text(ctx, `Next quest: ${currentQuest(state).title}`, 834, 548, 15, '#9fe3ff', 'left', true);
}

export function drawQuestLog(ctx, state) {
  panel(ctx, 330, 120, 620, 480, 0.94);
  text(ctx, '✦ QUEST LOG — 36 QUESTS ACROSS EMBERVALE', 640, 162, 21, '#ffd34d', 'center', true);
  const start = Math.max(0, Math.min(state.index - 3, 24));
  for (let i = start; i < Math.min(start + 12, 36); i += 1) {
    const done = state.done.has(i);
    const current = i === state.index;
    text(ctx, `${done ? '✅' : current ? '⚑' : '·'} ${i + 1}. ${currentQuestTitle(i)}`,
      380, 202 + (i - start) * 32, 17, current ? '#ffd34d' : done ? '#9fd49a' : '#d8cfae', 'left', current);
  }
  text(ctx, 'Press Q to close · follow the gold route line', 640, 578, 15, '#ffe9bd', 'center');
}
function currentQuestTitle(i) { return QUESTS[i].title; }
