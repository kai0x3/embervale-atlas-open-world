// Embervale Atlas — game loop, input, weather, day cycle and screenshot scenes.
// Walk or ride across one named valley: follow the gold route line from quest
// to quest, open the atlas with M, mount the sail-cart with F.
import { LANDMARKS } from './world-data.js';
import { makePlayer, movePlayer, toggleMount } from './player.js';
import { makeQuestState, questTarget, checkQuestArrival, collectDiscoveries } from './quests.js';
import { makeCamera, drawGround, drawRoutes, drawDecor, drawLandmarks, drawNpcs, drawCharacter, drawRouteLine } from './render-world.js';
import { drawTitleBanner, drawQuestTracker, drawMinimap, drawHud, drawDialogue, drawAtlas, drawProgression, drawQuestLog } from './render-ui.js';
import { questChime, discoveryChime, mountChime } from './audio.js';

const canvas = document.getElementById('game');
document.getElementById('fallback').style.display = 'none';
const ctx = canvas.getContext('2d');
const view = { w: 1280, h: 720 };
const params = new URLSearchParams(location.search);
const shot = params.get('shot');

const player = makePlayer();
const state = makeQuestState();
const keys = { left: false, right: false, up: false, down: false, sprint: false };
let waypoint = null;
let showAtlas = false;
let showLog = false;
let dialogue = null;
let zoom = 1;
let time = 0;
let dayMinutes = 9 * 60 + 24;
const WEATHERS = ['☀ Clear', '🌤 Breezy', '🌦 Light rain', '🌫 Valley mist', '✨ Ember drift'];
let weather = WEATHERS[0];

function clockLabel() {
  const h = Math.floor(dayMinutes / 60) % 24;
  const m = Math.floor(dayMinutes % 60);
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
}
function isNight() {
  const h = (dayMinutes / 60) % 24;
  return h < 6 || h >= 19;
}

// Screenshot scenes: real game state, posed at four moments of the journey.
function poseShot(name) {
  if (name === 'cover') {
    player.x = 1240; player.y = 2080; player.moving = true; zoom = 0.82; player.walkPhase = 2.2;
    state.index = 3; player.questsDone = 3; player.discovered = 17; player.level = 3; player.coins = 126;
    state.message = 'Follow the Lantern Road east to Cartwright Yard.';
    dayMinutes = 9 * 60 + 24; time = 3.4;
  } else if (name === 'atlas') {
    player.x = 1180; player.y = 2070;
    state.index = 2; player.questsDone = 2; player.discovered = 17; player.level = 3; player.coins = 126;
    showAtlas = true; time = 3.4;
  } else if (name === 'vehicle') {
    player.x = 3040; player.y = 2520; zoom = 0.85; player.mounted = true; player.moving = true; player.walkPhase = 4.1;
    state.index = 11; player.questsDone = 11; player.discovered = 52; player.level = 6; player.coins = 342;
    state.message = 'Ride the Salt Coast road to the harbor.';
    dialogue = ['Harbormaster Rue', '“Your sail-cart, wayfarer! The harbor manifest is due before the tide turns — follow the gold route.”'];
    dayMinutes = 16 * 60 + 40; weather = WEATHERS[4]; time = 5.2;
  } else if (name === 'festival') {
    player.x = 3310; player.y = 3060; zoom = 0.9; player.moving = true; player.walkPhase = 1.3;
    state.index = 32; player.questsDone = 32; player.discovered = 118; player.level = 11; player.coins = 890;
    for (let i = 0; i < 32; i += 1) state.done.add(i);
    state.message = 'Festival night — perform on the Festival Stage.';
    dayMinutes = 20 * 60 + 15; weather = WEATHERS[4]; time = 7.7;
  }
}
if (shot) poseShot(shot);

function draw() {
  const target = questTarget(state);
  if (showAtlas) { drawAtlas(ctx, player, target, state); return; }
  const cam = makeCamera(player, { w: view.w / zoom, h: view.h / zoom });
  ctx.save();
  ctx.scale(zoom, zoom);
  drawGround(ctx, cam, time);
  drawRoutes(ctx, cam);
  drawDecor(ctx, cam, isNight());
  drawLandmarks(ctx, cam, target.id, time);
  drawNpcs(ctx, cam, time);
  drawRouteLine(ctx, player, target, cam, time);
  drawCharacter(ctx, player, cam, time);
  ctx.restore();
  if (isNight()) {
    ctx.fillStyle = 'rgba(18,22,52,0.34)';
    ctx.fillRect(0, 0, view.w, view.h);
    // Fireflies over Festival Hollow.
    ctx.fillStyle = '#ffe98a';
    for (let i = 0; i < 70; i += 1) {
      const fx = (i * 173 + Math.sin(time * 0.9 + i) * 26) % view.w;
      const fy = 140 + ((i * 97) % 430) + Math.cos(time * 1.3 + i) * 12;
      ctx.globalAlpha = 0.45 + 0.4 * Math.sin(time * 2.4 + i * 1.7);
      ctx.beginPath(); ctx.arc(fx, fy, 2.6, 0, 6.29); ctx.fill();
    }
    ctx.globalAlpha = 1;
  }
  drawTitleBanner(ctx, view.w);
  drawQuestTracker(ctx, state, player);
  if (shot === 'festival') drawProgression(ctx, player, state);
  else drawMinimap(ctx, player, target);
  drawHud(ctx, state, player, clockLabel(), weather);
  if (dialogue) drawDialogue(ctx, dialogue[0], dialogue[1]);
  if (showLog) drawQuestLog(ctx, state);
}

let last = performance.now();
function frame(now) {
  const dt = Math.min(0.05, (now - last) / 1000);
  last = now;
  if (!shot) {
    time += dt;
    dayMinutes += dt * 2.2;
    if (Math.floor(time) % 90 === 0) weather = WEATHERS[Math.floor(time / 90) % WEATHERS.length];
    if (!showAtlas && !showLog) {
      movePlayer(player, keys, dt, waypoint);
      if (checkQuestArrival(state, player)) questChime();
      const found = collectDiscoveries(player);
      if (found) {
        discoveryChime();
        state.message = `Found a ${found.kind}! ${player.discovered}/144 discoveries.`;
      }
    }
  }
  draw();
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);

const KEYMAP = {
  ArrowLeft: 'left', KeyA: 'left', ArrowRight: 'right', KeyD: 'right',
  ArrowUp: 'up', KeyW: 'up', ArrowDown: 'down', KeyS: 'down',
  ShiftLeft: 'sprint', ShiftRight: 'sprint',
};
addEventListener('keydown', (event) => {
  if (KEYMAP[event.code]) { keys[KEYMAP[event.code]] = true; waypoint = null; }
  if (event.code === 'KeyM') showAtlas = !showAtlas;
  if (event.code === 'KeyQ') showLog = !showLog;
  if (event.code === 'KeyF') { state.message = toggleMount(player); mountChime(); }
  if (event.code === 'KeyE') {
    dialogue = dialogue ? null : ['Keeper Wren', '“Every lantern you light makes the valley smaller and kinder. Follow the gold line.”'];
  }
  if (event.code === 'Space') { player.stamina = Math.min(100, player.stamina + 8); event.preventDefault(); }
});
addEventListener('keyup', (event) => { if (KEYMAP[event.code]) keys[KEYMAP[event.code]] = false; });
canvas.addEventListener('pointerdown', (event) => {
  const rect = canvas.getBoundingClientRect();
  const cam = makeCamera(player, { w: view.w / zoom, h: view.h / zoom });
  waypoint = {
    x: cam.x + ((event.clientX - rect.left) / rect.width) * cam.w,
    y: cam.y + ((event.clientY - rect.top) / rect.height) * cam.h,
  };
  state.message = 'Waypoint set — walking the route there.';
});
canvas.addEventListener('wheel', (event) => {
  zoom = Math.max(0.72, Math.min(1.45, zoom - Math.sign(event.deltaY) * 0.08));
  event.preventDefault();
}, { passive: false });

// A tiny handle for play-testing from the console.
window.embervale = { player, state, landmarks: LANDMARKS };
