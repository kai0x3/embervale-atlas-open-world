// Embervale Atlas — the wayfarer: walking, sprinting, swimming, mounting.
import { WORLD, VEHICLES } from './world-data.js';
import { inWater } from './terrain.js';

export function makePlayer() {
  return {
    x: 660, y: 2260, vx: 0, vy: 0, facing: 1, walkPhase: 0,
    hp: 100, stamina: 100, coins: 48, xp: 0, level: 1,
    mounted: false, vehicle: VEHICLES[1], discovered: 0, questsDone: 0,
  };
}

export function movePlayer(player, keys, dt, waypoint) {
  let dx = (keys.right ? 1 : 0) - (keys.left ? 1 : 0);
  let dy = (keys.down ? 1 : 0) - (keys.up ? 1 : 0);
  if (dx === 0 && dy === 0 && waypoint) {
    const wx = waypoint.x - player.x;
    const wy = waypoint.y - player.y;
    if (Math.hypot(wx, wy) > 26) { dx = Math.sign(wx); dy = Math.sign(wy); }
  }
  const swimming = inWater(player.x, player.y) && !player.mounted;
  const sprinting = keys.sprint && player.stamina > 1 && (dx || dy);
  let speed = player.mounted ? 430 : swimming ? 105 : 235;
  if (sprinting && !player.mounted) speed = 360;
  const len = Math.hypot(dx, dy) || 1;
  player.vx = (dx / len) * speed;
  player.vy = (dy / len) * speed;
  player.x = Math.max(60, Math.min(WORLD.width - 60, player.x + player.vx * dt));
  player.y = Math.max(60, Math.min(WORLD.height - 60, player.y + player.vy * dt));
  if (dx !== 0) player.facing = dx;
  if (dx || dy) player.walkPhase += dt * (player.mounted ? 14 : 10);
  player.stamina = Math.max(0, Math.min(100, player.stamina + (sprinting ? -26 : 15) * dt));
  player.swimming = swimming;
  player.moving = Boolean(dx || dy);
  return player;
}

export function toggleMount(player) {
  player.mounted = !player.mounted;
  return player.mounted ? `Mounted the ${player.vehicle}` : 'Dismounted — on foot again';
}

export function gainXp(player, amount) {
  player.xp += amount;
  while (player.xp >= player.level * 220) {
    player.xp -= player.level * 220;
    player.level += 1;
    player.hp = 100;
  }
  return player.level;
}
