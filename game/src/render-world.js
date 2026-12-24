// Embervale Atlas — drawing the valley itself: ground, water, roads,
// landmarks, people and the wayfarer, all in plain canvas shapes.
import { REGIONS, LANDMARKS, ROUTES, NPCS, DISCOVERIES, WORLD } from './world-data.js';
import { TREES, PINES, ROCKS, FLOWERS, HOUSES, MOUNTAINS, LANTERN_POSTS, RIVER, LAKE, SEA } from './terrain.js';

export function makeCamera(player, view) {
  return {
    x: Math.max(0, Math.min(WORLD.width - view.w, player.x - view.w / 2)),
    y: Math.max(0, Math.min(WORLD.height - view.h, player.y - view.h / 2)),
    w: view.w, h: view.h,
  };
}
const onScreen = (cam, x, y, m = 90) => x > cam.x - m && x < cam.x + cam.w + m && y > cam.y - m && y < cam.y + cam.h + m;

export function drawGround(ctx, cam, time) {
  ctx.fillStyle = '#6f9a5c';
  ctx.fillRect(0, 0, cam.w, cam.h);
  for (const r of REGIONS) {
    const x = r.x - cam.x; const y = r.y - cam.y;
    if (x + r.w < 0 || y + r.h < 0 || x > cam.w || y > cam.h) continue;
    ctx.fillStyle = r.ground;
    ctx.beginPath();
    ctx.roundRect(x, y, r.w, r.h, 90);
    ctx.fill();
    ctx.fillStyle = r.dark;
    ctx.globalAlpha = 0.16;
    for (let i = 0; i < 7; i += 1) {
      const px = x + ((i * 173) % Math.max(1, r.w - 160)) + 80;
      const py = y + ((i * 211) % Math.max(1, r.h - 140)) + 70;
      ctx.beginPath(); ctx.ellipse(px, py, 130, 62, i, 0, 6.29); ctx.fill();
    }
    ctx.globalAlpha = 1;
  }
  // Water: Glass Lake and the Salt Coast sea, with moving light.
  for (const e of [LAKE, SEA]) {
    const x = e.x - cam.x; const y = e.y - cam.y;
    const grad = ctx.createRadialGradient(x, y, 40, x, y, e.rx);
    grad.addColorStop(0, '#7fc4d8'); grad.addColorStop(1, '#2f6d8f');
    ctx.fillStyle = grad;
    ctx.beginPath(); ctx.ellipse(x, y, e.rx, e.ry, 0, 0, 6.29); ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.5)'; ctx.lineWidth = 3;
    for (let i = 0; i < 6; i += 1) {
      ctx.beginPath();
      ctx.ellipse(x, y, e.rx * (0.35 + i * 0.11) + Math.sin(time * 1.4 + i) * 6, e.ry * (0.35 + i * 0.11), 0, 0.4, 2.4);
      ctx.stroke();
    }
  }
  // The river, a bright ribbon from the falls to Festival Hollow.
  ctx.strokeStyle = '#5fa8c9'; ctx.lineWidth = 34; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  ctx.beginPath();
  RIVER.forEach(([x, y], i) => (i ? ctx.lineTo(x - cam.x, y - cam.y) : ctx.moveTo(x - cam.x, y - cam.y)));
  ctx.stroke();
  ctx.strokeStyle = 'rgba(255,255,255,0.55)'; ctx.lineWidth = 5;
  ctx.stroke();
}

export function drawRoutes(ctx, cam) {
  for (const route of ROUTES) {
    const a = LANDMARKS[route.a]; const b = LANDMARKS[route.b];
    if (!onScreen(cam, a.x, a.y, 900) && !onScreen(cam, b.x, b.y, 900)) continue;
    const mx = (a.x + b.x) / 2 + ((route.a * 37) % 160) - 80;
    const my = (a.y + b.y) / 2 + ((route.b * 53) % 160) - 80;
    ctx.strokeStyle = '#d9c08a'; ctx.lineWidth = 17; ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(a.x - cam.x, a.y - cam.y);
    ctx.quadraticCurveTo(mx - cam.x, my - cam.y, b.x - cam.x, b.y - cam.y);
    ctx.stroke();
    ctx.strokeStyle = '#b89a5e'; ctx.lineWidth = 3; ctx.setLineDash([14, 18]);
    ctx.stroke();
    ctx.setLineDash([]);
  }
}

function drawTree(ctx, x, y, s, pine) {
  ctx.fillStyle = '#6b4a2f';
  ctx.fillRect(x - 3 * s, y, 6 * s, 14 * s);
  if (pine) {
    ctx.fillStyle = '#26513a';
    for (let i = 0; i < 3; i += 1) {
      ctx.beginPath();
      ctx.moveTo(x, y - (46 - i * 12) * s);
      ctx.lineTo(x - (20 - i * 4) * s, y - i * 12 * s);
      ctx.lineTo(x + (20 - i * 4) * s, y - i * 12 * s);
      ctx.closePath(); ctx.fill();
    }
  } else {
    ctx.fillStyle = '#3f7a3a';
    ctx.beginPath(); ctx.arc(x, y - 18 * s, 19 * s, 0, 6.29); ctx.fill();
    ctx.fillStyle = '#57a047';
    ctx.beginPath(); ctx.arc(x - 9 * s, y - 26 * s, 13 * s, 0, 6.29); ctx.fill();
    ctx.beginPath(); ctx.arc(x + 10 * s, y - 28 * s, 12 * s, 0, 6.29); ctx.fill();
    ctx.fillStyle = '#e8a13a';
    ctx.beginPath(); ctx.arc(x + 4 * s, y - 16 * s, 3.4 * s, 0, 6.29); ctx.fill();
  }
}

export function drawDecor(ctx, cam, night) {
  for (const f of FLOWERS) {
    if (!onScreen(cam, f.x, f.y, 20)) continue;
    ctx.fillStyle = f.c;
    ctx.beginPath(); ctx.arc(f.x - cam.x, f.y - cam.y, 3.2, 0, 6.29); ctx.fill();
  }
  for (const m of MOUNTAINS) {
    if (!onScreen(cam, m.x, m.y, 160)) continue;
    const x = m.x - cam.x; const y = m.y - cam.y; const s = m.s;
    ctx.fillStyle = '#7a7264';
    ctx.beginPath(); ctx.moveTo(x, y - 86 * s); ctx.lineTo(x - 62 * s, y + 26 * s); ctx.lineTo(x + 62 * s, y + 26 * s); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#f4f7f7';
    ctx.beginPath(); ctx.moveTo(x, y - 86 * s); ctx.lineTo(x - 22 * s, y - 46 * s); ctx.lineTo(x + 22 * s, y - 46 * s); ctx.closePath(); ctx.fill();
  }
  for (const h of HOUSES) {
    if (!onScreen(cam, h.x, h.y, 90)) continue;
    const x = h.x - cam.x; const y = h.y - cam.y; const s = h.s;
    ctx.fillStyle = 'rgba(0,0,0,0.18)';
    ctx.beginPath(); ctx.ellipse(x, y + 24 * s, 34 * s, 9 * s, 0, 0, 6.29); ctx.fill();
    ctx.fillStyle = '#f0e2c4'; ctx.fillRect(x - 26 * s, y - 8 * s, 52 * s, 32 * s);
    ctx.fillStyle = h.roof;
    ctx.beginPath(); ctx.moveTo(x - 32 * s, y - 8 * s); ctx.lineTo(x, y - 38 * s); ctx.lineTo(x + 32 * s, y - 8 * s); ctx.closePath(); ctx.fill();
    ctx.fillStyle = night ? '#ffd97a' : '#7a5a36';
    ctx.fillRect(x - 6 * s, y + 6 * s, 12 * s, 18 * s);
    ctx.fillRect(x - 19 * s, y + 2 * s, 9 * s, 9 * s);
    ctx.fillRect(x + 11 * s, y + 2 * s, 9 * s, 9 * s);
  }
  for (const t of TREES) if (onScreen(cam, t.x, t.y, 70)) drawTree(ctx, t.x - cam.x, t.y - cam.y, t.s, false);
  for (const t of PINES) if (onScreen(cam, t.x, t.y, 70)) drawTree(ctx, t.x - cam.x, t.y - cam.y, t.s, true);
  for (const r of ROCKS) {
    if (!onScreen(cam, r.x, r.y, 60)) continue;
    ctx.fillStyle = '#8d8577';
    ctx.beginPath(); ctx.ellipse(r.x - cam.x, r.y - cam.y, 15 * r.s, 10 * r.s, r.a, 0, 6.29); ctx.fill();
  }
  for (const post of LANTERN_POSTS) {
    if (!onScreen(cam, post.x, post.y, 60)) continue;
    const x = post.x - cam.x; const y = post.y - cam.y;
    if (night) {
      const g = ctx.createRadialGradient(x, y - 26, 2, x, y - 26, 46 * post.glow);
      g.addColorStop(0, 'rgba(255,205,110,0.75)'); g.addColorStop(1, 'rgba(255,205,110,0)');
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.arc(x, y - 26, 46 * post.glow, 0, 6.29); ctx.fill();
    }
    ctx.strokeStyle = '#4a3826'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y - 30); ctx.stroke();
    ctx.fillStyle = '#ffca6a';
    ctx.beginPath(); ctx.arc(x, y - 34, 6, 0, 6.29); ctx.fill();
  }
  for (const d of DISCOVERIES) {
    if (d.taken || !onScreen(cam, d.x, d.y, 40)) continue;
    const x = d.x - cam.x; const y = d.y - cam.y;
    ctx.fillStyle = d.kind === 'ember shard' ? '#ff9a3c' : d.kind === 'vista point' ? '#7fd4e8' : '#c9b8e8';
    ctx.save(); ctx.translate(x, y); ctx.rotate(0.78);
    ctx.fillRect(-5, -5, 10, 10); ctx.restore();
  }
}

const KIND_ICON = {
  shrine: '✦', gate: '⌂', tower: '♜', town: '⌂', mill: '✿', stones: '◆', dock: '⚓',
  lighthouse: '☀', ruin: '▦', spire: '▲', peak: '▲', vent: '♨', falls: '≋', tree: '♣',
  terraces: '▤', oasis: '◍', camp: '△', grove: '✿', steps: '☁', stage: '★', bridge: '⌒',
  mine: '⛏', cave: '◗', maze: '▩', plaza: '☀', cliff: '➤', springs: '♨', crater: '◎',
};

export function drawLandmarks(ctx, cam, targetId, time) {
  for (const lm of LANDMARKS) {
    if (!onScreen(cam, lm.x, lm.y, 170)) continue;
    const x = lm.x - cam.x; const y = lm.y - cam.y;
    const isTarget = lm.id === targetId;
    if (isTarget) {
      const pulse = 34 + Math.sin(time * 4) * 7;
      ctx.strokeStyle = '#ffd34d'; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.arc(x, y - 18, pulse, 0, 6.29); ctx.stroke();
      ctx.fillStyle = '#ffd34d';
      ctx.beginPath(); ctx.moveTo(x, y - 92); ctx.lineTo(x - 11, y - 70); ctx.lineTo(x + 11, y - 70); ctx.closePath(); ctx.fill();
    }
    ctx.fillStyle = 'rgba(0,0,0,0.2)';
    ctx.beginPath(); ctx.ellipse(x, y + 8, 30, 9, 0, 0, 6.29); ctx.fill();
    // A little building per landmark kind: tower, shrine, dock, tree…
    if (lm.kind === 'tower' || lm.kind === 'lighthouse' || lm.kind === 'spire') {
      ctx.fillStyle = lm.kind === 'lighthouse' ? '#f2ede0' : '#9a8a72';
      ctx.beginPath(); ctx.moveTo(x - 15, y + 6); ctx.lineTo(x - 9, y - 58); ctx.lineTo(x + 9, y - 58); ctx.lineTo(x + 15, y + 6); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#a63d40';
      ctx.beginPath(); ctx.moveTo(x - 14, y - 58); ctx.lineTo(x, y - 80); ctx.lineTo(x + 14, y - 58); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#ffd97a'; ctx.fillRect(x - 5, y - 52, 10, 12);
      if (lm.kind === 'lighthouse') {
        ctx.fillStyle = 'rgba(255,230,150,0.35)';
        ctx.beginPath(); ctx.moveTo(x, y - 46); ctx.lineTo(x + 130, y - 78); ctx.lineTo(x + 130, y - 14); ctx.closePath(); ctx.fill();
      }
    } else if (lm.kind === 'tree' || lm.kind === 'grove') {
      drawTree(ctx, x, y + 6, 2.1, false);
      ctx.fillStyle = '#ffca6a';
      for (let i = 0; i < 9; i += 1) {
        ctx.beginPath();
        ctx.arc(x + Math.sin(i * 2.4) * 30, y - 44 + Math.cos(i * 1.7) * 22, 4.5, 0, 6.29);
        ctx.fill();
      }
    } else if (lm.kind === 'peak' || lm.kind === 'cliff') {
      ctx.fillStyle = '#7a7264';
      ctx.beginPath(); ctx.moveTo(x, y - 92); ctx.lineTo(x - 56, y + 10); ctx.lineTo(x + 56, y + 10); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#fff';
      ctx.beginPath(); ctx.moveTo(x, y - 92); ctx.lineTo(x - 19, y - 56); ctx.lineTo(x + 19, y - 56); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = '#a63d40'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(x, y - 92); ctx.lineTo(x, y - 116); ctx.stroke();
      ctx.fillStyle = '#e86a5e';
      ctx.beginPath(); ctx.moveTo(x, y - 116); ctx.lineTo(x + 24, y - 109); ctx.lineTo(x, y - 102); ctx.closePath(); ctx.fill();
    } else if (lm.kind === 'dock' || lm.kind === 'bridge') {
      ctx.fillStyle = '#8a6844';
      ctx.fillRect(x - 44, y - 6, 88, 13);
      for (let i = -3; i <= 3; i += 1) ctx.fillRect(x + i * 13 - 3, y + 4, 6, 20);
      ctx.fillStyle = '#f0e2c4'; ctx.fillRect(x - 16, y - 34, 32, 28);
      ctx.fillStyle = '#4c6b8a';
      ctx.beginPath(); ctx.moveTo(x - 21, y - 34); ctx.lineTo(x, y - 52); ctx.lineTo(x + 21, y - 34); ctx.closePath(); ctx.fill();
    } else if (lm.kind === 'stage') {
      ctx.fillStyle = '#7a4a6b'; ctx.fillRect(x - 58, y - 12, 116, 18);
      ctx.fillStyle = '#a63d40'; ctx.fillRect(x - 58, y - 66, 14, 56); ctx.fillRect(x + 44, y - 66, 14, 56);
      ctx.fillStyle = '#e8b84b';
      ctx.beginPath(); ctx.moveTo(x - 66, y - 66); ctx.lineTo(x, y - 96); ctx.lineTo(x + 66, y - 66); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#ffd97a';
      for (let i = 0; i < 7; i += 1) { ctx.beginPath(); ctx.arc(x - 48 + i * 16, y - 60 + Math.sin(i) * 5, 5, 0, 6.29); ctx.fill(); }
    } else {
      ctx.fillStyle = '#efe3c2'; ctx.fillRect(x - 24, y - 30, 48, 36);
      ctx.fillStyle = '#a63d40';
      ctx.beginPath(); ctx.moveTo(x - 30, y - 30); ctx.lineTo(x, y - 56); ctx.lineTo(x + 30, y - 30); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#ffd97a'; ctx.fillRect(x - 6, y - 14, 12, 20);
    }
    // Name plate, readable at a glance.
    ctx.font = 'bold 15px Georgia, serif';
    const w = ctx.measureText(lm.name).width + 18;
    ctx.fillStyle = isTarget ? 'rgba(120,72,10,0.92)' : 'rgba(24,28,40,0.78)';
    ctx.beginPath(); ctx.roundRect(x - w / 2, y + 14, w, 23, 7); ctx.fill();
    ctx.fillStyle = '#fff3d6'; ctx.textAlign = 'center';
    ctx.fillText(`${KIND_ICON[lm.kind] || '✦'} ${lm.name}`, x, y + 30);
  }
}

export function drawNpcs(ctx, cam, time) {
  for (const [name, x0, y0, color] of NPCS) {
    if (!onScreen(cam, x0, y0, 80)) continue;
    const x = x0 - cam.x; const y = y0 - cam.y + Math.sin(time * 2 + x0) * 2;
    ctx.fillStyle = 'rgba(0,0,0,0.22)';
    ctx.beginPath(); ctx.ellipse(x, y + 16, 13, 5, 0, 0, 6.29); ctx.fill();
    ctx.fillStyle = color;
    ctx.beginPath(); ctx.moveTo(x - 11, y + 16); ctx.lineTo(x - 7, y - 12); ctx.lineTo(x + 7, y - 12); ctx.lineTo(x + 11, y + 16); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#f2c9a0';
    ctx.beginPath(); ctx.arc(x, y - 20, 9, 0, 6.29); ctx.fill();
    ctx.fillStyle = '#3a2c1e';
    ctx.beginPath(); ctx.arc(x, y - 24, 9, 3.14, 6.29); ctx.fill();
    ctx.font = '12px Georgia, serif'; ctx.textAlign = 'center';
    ctx.fillStyle = 'rgba(24,28,40,0.72)';
    const w = ctx.measureText(name).width + 12;
    ctx.beginPath(); ctx.roundRect(x - w / 2, y + 20, w, 17, 6); ctx.fill();
    ctx.fillStyle = '#ffeec2';
    ctx.fillText(name, x, y + 33);
    ctx.fillStyle = '#ffd34d'; ctx.font = 'bold 17px Georgia, serif';
    ctx.fillText('!', x, y - 36 + Math.sin(time * 3 + x0) * 3);
  }
}

export function drawVehicle(ctx, x, y, facing, time) {
  // The Emberfall sail-cart: wooden cart, big wheels, a striped sail.
  ctx.save(); ctx.translate(x, y); ctx.scale(facing, 1);
  ctx.fillStyle = 'rgba(0,0,0,0.25)';
  ctx.beginPath(); ctx.ellipse(0, 20, 52, 11, 0, 0, 6.29); ctx.fill();
  ctx.strokeStyle = '#5a4028'; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.moveTo(0, 4); ctx.lineTo(0, -78); ctx.stroke();
  const billow = Math.sin(time * 2.2) * 5;
  ctx.fillStyle = '#f6ecd2';
  ctx.beginPath(); ctx.moveTo(2, -76); ctx.quadraticCurveTo(52 + billow, -48, 4, -14); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#e86a5e';
  ctx.beginPath(); ctx.moveTo(2, -62); ctx.quadraticCurveTo(38 + billow, -46, 4, -28); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#8a6844'; ctx.fillRect(-42, -8, 84, 20);
  ctx.fillStyle = '#a67c52'; ctx.fillRect(-42, -16, 84, 10);
  for (const wx of [-28, 28]) {
    ctx.strokeStyle = '#4a3826'; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.arc(wx, 18, 15, 0, 6.29); ctx.stroke();
    ctx.lineWidth = 3;
    for (let i = 0; i < 4; i += 1) {
      const a = time * 3 + (i * Math.PI) / 2;
      ctx.beginPath(); ctx.moveTo(wx, 18); ctx.lineTo(wx + Math.cos(a) * 14, 18 + Math.sin(a) * 14); ctx.stroke();
    }
  }
  ctx.restore();
}

export function drawCharacter(ctx, player, cam, time) {
  const x = player.x - cam.x; const y = player.y - cam.y;
  if (player.mounted) drawVehicle(ctx, x, y + 6, player.facing, time);
  const bob = player.moving ? Math.abs(Math.sin(player.walkPhase)) * 4 : Math.sin(time * 2) * 1.5;
  const baseY = y - bob - (player.mounted ? 26 : 0);
  ctx.fillStyle = 'rgba(0,0,0,0.28)';
  ctx.beginPath(); ctx.ellipse(x, y + 20, 17, 6, 0, 0, 6.29); ctx.fill();
  if (player.swimming) {
    ctx.strokeStyle = 'rgba(255,255,255,0.8)'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.ellipse(x, y + 8, 26 + Math.sin(time * 5) * 4, 10, 0, 0, 6.29); ctx.stroke();
  }
  // Cloak, tunic, head, hat, backpack and the signature lantern.
  ctx.fillStyle = '#b5533c';
  ctx.beginPath();
  ctx.moveTo(x - 14, baseY + 20); ctx.quadraticCurveTo(x - 20, baseY - 14, x - 6, baseY - 24);
  ctx.lineTo(x + 8, baseY - 24); ctx.quadraticCurveTo(x + 17, baseY - 6, x + 14, baseY + 20);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#2e5e6b'; ctx.fillRect(x - 8, baseY - 22, 16, 26);
  ctx.fillStyle = '#e8b84b'; ctx.fillRect(x - 8, baseY - 4, 16, 5);
  ctx.fillStyle = '#f2c9a0';
  ctx.beginPath(); ctx.arc(x, baseY - 34, 11, 0, 6.29); ctx.fill();
  ctx.fillStyle = '#5a4028';
  ctx.beginPath(); ctx.ellipse(x, baseY - 42, 17, 5, 0, 0, 6.29); ctx.fill();
  ctx.fillRect(x - 9, baseY - 56, 18, 15);
  ctx.fillStyle = '#e86a5e'; ctx.fillRect(x - 9, baseY - 45, 18, 4);
  const lx = x + player.facing * 24; const ly = baseY - 6 + Math.sin(time * 3) * 2;
  const glow = ctx.createRadialGradient(lx, ly, 2, lx, ly, 52);
  glow.addColorStop(0, 'rgba(255,205,110,0.85)'); glow.addColorStop(1, 'rgba(255,205,110,0)');
  ctx.fillStyle = glow;
  ctx.beginPath(); ctx.arc(lx, ly, 52, 0, 6.29); ctx.fill();
  ctx.strokeStyle = '#3a2c1e'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(x + player.facing * 9, baseY - 16); ctx.lineTo(lx, ly - 10); ctx.stroke();
  ctx.fillStyle = '#ffca6a'; ctx.fillRect(lx - 6, ly - 9, 12, 17);
  ctx.strokeStyle = '#3a2c1e'; ctx.lineWidth = 2; ctx.strokeRect(lx - 6, ly - 9, 12, 17);
  // Name plate so the character reads instantly in a screenshot.
  ctx.font = 'bold 14px Georgia, serif'; ctx.textAlign = 'center';
  ctx.fillStyle = 'rgba(24,28,40,0.8)';
  ctx.beginPath(); ctx.roundRect(x - 52, baseY - 84, 104, 21, 7); ctx.fill();
  ctx.fillStyle = '#ffeec2';
  ctx.fillText('✦ You · Wayfarer', x, baseY - 69);
}

export function drawRouteLine(ctx, player, target, cam, time) {
  const x1 = player.x - cam.x; const y1 = player.y - cam.y;
  const x2 = target.x - cam.x; const y2 = target.y - cam.y;
  const mx = (x1 + x2) / 2; const my = Math.min(y1, y2) - 70;
  ctx.strokeStyle = '#ffd34d'; ctx.lineWidth = 5; ctx.setLineDash([16, 13]);
  ctx.lineDashOffset = -time * 46;
  ctx.beginPath(); ctx.moveTo(x1, y1 - 10); ctx.quadraticCurveTo(mx, my, x2, y2 - 24); ctx.stroke();
  ctx.setLineDash([]);
  const dist = Math.round(Math.hypot(target.x - player.x, target.y - player.y) / 10);
  ctx.font = 'bold 15px Georgia, serif'; ctx.textAlign = 'center';
  const label = `➤ ${target.name} · ${dist} m`;
  const w = ctx.measureText(label).width + 20;
  const lx = Math.max(w / 2 + 8, Math.min(cam.w - w / 2 - 8, (x1 + x2) / 2));
  const ly = Math.max(86, Math.min(cam.h - 90, my + 26));
  ctx.fillStyle = 'rgba(120,72,10,0.92)';
  ctx.beginPath(); ctx.roundRect(lx - w / 2, ly - 17, w, 26, 8); ctx.fill();
  ctx.fillStyle = '#fff3d6';
  ctx.fillText(label, lx, ly + 1);
}
