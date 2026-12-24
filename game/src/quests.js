// Embervale Atlas — quest chain, discovery tracking and medals.
import { QUESTS, LANDMARKS, DISCOVERIES } from './world-data.js';
import { gainXp } from './player.js';

export function makeQuestState() {
  return { index: 0, done: new Set(), log: [], message: 'Light the First Lantern, wayfarer.' };
}
export function currentQuest(state) {
  return QUESTS[Math.min(state.index, QUESTS.length - 1)];
}
export function questTarget(state) {
  return LANDMARKS[currentQuest(state).landmark];
}

// Walking into a quest landmark completes it and points the route at the next.
export function checkQuestArrival(state, player) {
  if (state.index >= QUESTS.length) return null;
  const quest = currentQuest(state);
  const target = questTarget(state);
  if (Math.hypot(player.x - target.x, player.y - target.y) > 95) return null;
  state.done.add(quest.id);
  state.index += 1;
  player.questsDone += 1;
  player.coins += quest.coins;
  gainXp(player, quest.xp);
  const next = state.index < QUESTS.length ? currentQuest(state) : null;
  state.message = next
    ? `Quest complete: ${quest.title} (+${quest.xp} XP). Next: ${next.title}.`
    : 'The atlas is complete. Embervale is lit, shore to summit.';
  state.log.unshift(quest.title);
  return quest;
}

export function collectDiscoveries(player) {
  let found = null;
  for (const d of DISCOVERIES) {
    if (!d.taken && Math.hypot(player.x - d.x, player.y - d.y) < 55) {
      d.taken = true;
      player.discovered += 1;
      player.coins += 4;
      gainXp(player, 18);
      found = d;
    }
  }
  return found;
}

export function medals(player) {
  const earned = [];
  if (player.questsDone >= 1) earned.push('First Lantern');
  if (player.questsDone >= 9) earned.push('Lake Crosser');
  if (player.questsDone >= 18) earned.push('Summit Walker');
  if (player.questsDone >= 27) earned.push('Dune Cartographer');
  if (player.questsDone >= 36) earned.push('Keeper of the Atlas');
  if (player.discovered >= 36) earned.push('Shard Gatherer');
  if (player.discovered >= 144) earned.push('Every Discovery');
  if (player.level >= 5) earned.push('Seasoned Wayfarer');
  return earned;
}
