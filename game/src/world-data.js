// Embervale Atlas — the whole open world as data.
// One named valley, 12 regions, 48 landmarks, 36 quests, 24 named routes,
// 18 mounts and vehicles, 144 discoveries. Everything else renders from this.

export const WORLD = { width: 5200, height: 3400, name: 'Embervale' };
export const TITLE = 'EMBERVALE ATLAS';
export const SUBTITLE = '12 Regions · 48 Landmarks · 36 Quests · 24 Routes · 144 Discoveries';

// Each region is a rectangle of the valley with its own ground, weather and mood.
export const REGIONS = [
  { id: 'lantern-meadow', name: 'Lantern Meadow', x: 150, y: 1750, w: 1250, h: 950, ground: '#7fb069', dark: '#5d8a4c', sky: 'dawn' },
  { id: 'emberfall-town', name: 'Emberfall Town', x: 950, y: 1450, w: 900, h: 800, ground: '#c9b458', dark: '#a68f3e', sky: 'day' },
  { id: 'pinewatch', name: 'Pinewatch Forest', x: 250, y: 650, w: 1300, h: 1100, ground: '#3e6b48', dark: '#2c4f35', sky: 'day' },
  { id: 'glass-lake', name: 'Glass Lake', x: 1750, y: 1550, w: 1150, h: 950, ground: '#4f86a8', dark: '#38637f', sky: 'day' },
  { id: 'salt-coast', name: 'Salt Coast', x: 2850, y: 1750, w: 1250, h: 1050, ground: '#e3d29b', dark: '#c2ab6d', sky: 'golden' },
  { id: 'cinder-peaks', name: 'Cinder Peaks', x: 1550, y: 180, w: 1450, h: 1050, ground: '#8d8577', dark: '#665e50', sky: 'day' },
  { id: 'aurora-tundra', name: 'Aurora Tundra', x: 3050, y: 150, w: 1400, h: 1000, ground: '#dfe9ec', dark: '#b7c9cf', sky: 'night' },
  { id: 'orchard-belt', name: 'Orchard Belt', x: 1350, y: 2350, w: 1300, h: 850, ground: '#93b95c', dark: '#71913f', sky: 'day' },
  { id: 'mirage-dunes', name: 'Mirage Dunes', x: 4050, y: 1650, w: 1000, h: 1100, ground: '#e8c47c', dark: '#c99e4e', sky: 'golden' },
  { id: 'mist-marsh', name: 'Mist Marsh', x: 350, y: 2700, w: 1150, h: 600, ground: '#5f7d63', dark: '#435c47', sky: 'dawn' },
  { id: 'sky-isles', name: 'Sky-Isle Steps', x: 4450, y: 250, w: 650, h: 1250, ground: '#9db8c9', dark: '#7494a8', sky: 'dawn' },
  { id: 'festival-hollow', name: 'Festival Hollow', x: 2650, y: 2750, w: 1500, h: 550, ground: '#6d9a5b', dark: '#4f7740', sky: 'night' },
];

// 48 landmarks: the places the route line, the atlas and the quests all point at.
const LANDMARK_ROWS = [
  ['First Lantern', 'shrine', 620, 2150], ['Wayfarer Gate', 'gate', 1080, 1980],
  ['Emberfall Bell Tower', 'tower', 1400, 1780], ['Cartwright Yard', 'town', 1620, 2050],
  ['Old Mill Wheel', 'mill', 820, 1600], ['Pinewatch Lookout', 'tower', 700, 950],
  ['Moss Chapel', 'shrine', 1150, 1150], ['Stagstone Circle', 'stones', 450, 1350],
  ['Glass Lake Jetty', 'dock', 2050, 2050], ['Mirror Lighthouse', 'lighthouse', 2620, 1900],
  ['Sunken Bell', 'ruin', 2300, 2350], ['Salt Coast Harbor', 'dock', 3300, 2350],
  ['Gullspire Rock', 'spire', 3750, 2050], ['Tidepool Market', 'town', 3050, 2600],
  ['Cinder Summit', 'peak', 2250, 520], ['Ashen Observatory', 'tower', 2650, 760],
  ['Ember Vent', 'vent', 1900, 900], ['Frostgate Pass', 'gate', 2950, 1050],
  ['Aurora Shrine', 'shrine', 3650, 600], ['Iceglass Falls', 'falls', 3250, 950],
  ['Tundra Waystone', 'stones', 4100, 450], ['Orchard Grand Tree', 'tree', 1950, 2750],
  ['Cider Press Hall', 'town', 1600, 3000], ['Beehive Terraces', 'terraces', 2400, 2950],
  ['Mirage Oasis', 'oasis', 4550, 2150], ['Dune Observatory', 'tower', 4300, 2600],
  ['Caravan Rest', 'camp', 4750, 2550], ['Mist Marsh Boardwalk', 'dock', 800, 2980],
  ['Firefly Hollow', 'grove', 1250, 3120], ['Sky-Isle First Step', 'steps', 4650, 1250],
  ['Cloud Anchor', 'spire', 4850, 700], ['Windmill of Bells', 'mill', 4550, 350],
  ['Festival Stage', 'stage', 3400, 3020], ['Lantern Tree', 'tree', 3050, 2900],
  ['Riverbend Bridge', 'bridge', 1750, 1600], ['Stoneford Crossing', 'bridge', 2650, 1450],
  ['Ember Mine Mouth', 'mine', 2050, 1150], ['Crystal Cave', 'cave', 1450, 700],
  ['Whispering Falls', 'falls', 1050, 750], ['Thorn Maze Heart', 'maze', 550, 2550],
  ['Harbor Crane', 'dock', 3550, 2500], ['Sun Dial Plaza', 'plaza', 1350, 1900],
  ['Night Market Row', 'town', 1500, 2250], ['Glider Launch Cliff', 'cliff', 2850, 850],
  ['Hot Spring Pools', 'springs', 2450, 1250], ['Ancient Aqueduct', 'ruin', 3150, 1550],
  ['Starfall Crater', 'crater', 3950, 1150], ['The Last Lighthouse', 'lighthouse', 4950, 1750],
];
export const LANDMARKS = LANDMARK_ROWS.map(([name, kind, x, y], i) => ({
  id: i, name, kind, x, y,
  region: (REGIONS.find((r) => x >= r.x && x < r.x + r.w && y >= r.y && y < r.y + r.h) || REGIONS[0]).name,
}));

// 24 named routes: roads, river runs, coast paths and sky steps between landmarks.
const ROUTE_ROWS = [
  ['Lantern Road', 0, 1], ['Bell Tower Causeway', 1, 2], ['Millrace Path', 4, 2],
  ['Pinewatch Trail', 5, 6], ['Stagstone Walk', 7, 6], ['Jetty Boardwalk', 8, 9],
  ['Sunken Bell Dive Line', 8, 10], ['Harbor Coast Road', 11, 13], ['Gullspire Climb', 11, 12],
  ['Summit Switchbacks', 16, 14], ['Observatory Stair', 14, 15], ['Frostgate Road', 17, 18],
  ['Aurora Pilgrim Path', 18, 20], ['Orchard Lane', 21, 22], ['Beehive Terraces Walk', 21, 23],
  ['Oasis Caravan Track', 24, 26], ['Dune Star Road', 25, 24], ['Boardwalk of Mists', 27, 28],
  ['Sky Steps Ascent', 29, 30], ['Cloud Anchor Chain', 30, 31], ['Festival Promenade', 33, 32],
  ['Riverbend Crossing', 2, 34], ['Stoneford Highway', 34, 35], ['Aqueduct Service Road', 35, 45],
];
export const ROUTES = ROUTE_ROWS.map(([name, a, b]) => ({ name, a, b }));

// 36 quests: a chain across the whole valley, each with a giver, a goal and a reward.
const QUEST_ROWS = [
  ['Light the First Lantern', 'Keeper Wren', 0, 'Reach the First Lantern and kindle it'],
  ['A Gate Left Open', 'Gatekeeper Bram', 1, 'Close the Wayfarer Gate before dusk'],
  ['Ring the Emberfall Bell', 'Bellkeeper Sella', 2, 'Climb the tower and ring the bell'],
  ['The Cartwright\'s Wheel', 'Cartwright Odo', 3, 'Fetch a spare wheel from the yard'],
  ['Millstones at Dawn', 'Miller Ana', 4, 'Start the Old Mill Wheel turning'],
  ['Pinewatch Signal', 'Ranger Fen', 5, 'Light the lookout signal fire'],
  ['Moss Chapel Candles', 'Sister Vale', 6, 'Place three candles in the chapel'],
  ['Count the Stagstones', 'Sage Ivo', 7, 'Count every stone in the circle'],
  ['First Crossing', 'Ferryman Cole', 8, 'Cross Glass Lake from the jetty'],
  ['Mirror Light', 'Keeper Wren', 9, 'Polish the Mirror Lighthouse lens'],
  ['The Sunken Bell Tolls', 'Diver Mira', 10, 'Dive to the Sunken Bell and strike it'],
  ['Harbor Manifest', 'Harbormaster Rue', 11, 'Deliver the manifest to the harbor'],
  ['Gulls of Gullspire', 'Watcher Tam', 12, 'Climb Gullspire Rock at noon'],
  ['Tidepool Bargains', 'Trader Nia', 13, 'Trade three shells at the market'],
  ['Cinder Summit Flag', 'Climber Ash', 14, 'Plant the flag on Cinder Summit'],
  ['Chart the Ashen Stars', 'Astronomer Lyra', 15, 'Chart five stars from the observatory'],
  ['Ember Vent Steam', 'Smith Kor', 16, 'Forge a lantern hook in the vent steam'],
  ['Frostgate Toll', 'Gatekeeper Bram', 17, 'Pay the Frostgate toll in pinecones'],
  ['Aurora Offering', 'Sister Vale', 18, 'Leave an offering at the Aurora Shrine'],
  ['Iceglass Song', 'Bard Elowen', 19, 'Sing where the Iceglass Falls freeze'],
  ['Waystone Rubbing', 'Sage Ivo', 20, 'Take a rubbing of the Tundra Waystone'],
  ['The Grand Tree Harvest', 'Orchardist Pem', 21, 'Harvest twelve ember-apples'],
  ['Cider for the Festival', 'Miller Ana', 22, 'Roll a cider barrel to the press hall'],
  ['Beehive Diplomacy', 'Beekeeper June', 23, 'Move the hives without a single sting'],
  ['Mirage or Oasis', 'Caravaner Sef', 24, 'Prove the Mirage Oasis is real'],
  ['Dune Observatory Lens', 'Astronomer Lyra', 25, 'Align the dune lens at sunset'],
  ['Caravan Rest Watch', 'Caravaner Sef', 26, 'Keep the night watch at Caravan Rest'],
  ['Boardwalk Lanterns', 'Keeper Wren', 27, 'Relight the Mist Marsh boardwalk'],
  ['Firefly Census', 'Ranger Fen', 28, 'Count one hundred fireflies'],
  ['First Sky Step', 'Glider Pilot Rue', 29, 'Climb to the Sky-Isle First Step'],
  ['Cloud Anchor Chain', 'Glider Pilot Rue', 30, 'Secure the Cloud Anchor chain'],
  ['Bells of the Windmill', 'Bard Elowen', 31, 'Tune the Windmill of Bells'],
  ['Festival Stage Debut', 'Bard Elowen', 32, 'Perform on the Festival Stage'],
  ['Hang the Last Lantern', 'Keeper Wren', 33, 'Hang the last lantern on the Lantern Tree'],
  ['Bridge Keeper\'s Riddle', 'Gatekeeper Bram', 34, 'Answer the Riverbend riddle'],
  ['The Last Lighthouse', 'Keeper Wren', 47, 'Light the Last Lighthouse and finish the atlas'],
];
export const QUESTS = QUEST_ROWS.map(([title, giver, landmark, goal], i) => ({
  id: i, title, giver, landmark, goal,
  xp: 40 + i * 15, coins: 12 + i * 3,
}));

// 18 mounts and vehicles, from a meadow pony to the cloud anchor glider.
export const VEHICLES = [
  'Meadow Pony', 'Emberfall Sail-Cart', 'Glass Lake Skiff', 'Salt Coast Schooner',
  'Pinewatch Elk', 'Cinder Pack Mule', 'Aurora Sled', 'Orchard Hay Wagon',
  'Dune Sand-Sailer', 'Marsh Reed Raft', 'Sky-Isle Glider', 'Festival Lantern Balloon',
  'Riverbend Ferry', 'Stoneford Coach', 'Crystal Cave Mine Cart', 'Harbor Crane Lift',
  'Thorn Maze Tortoise', 'Last Lighthouse Keeper\'s Boat',
];

// People who live in the valley and hand out its quests.
export const NPCS = [
  ['Keeper Wren', 640, 2200, '#b5533c'], ['Gatekeeper Bram', 1120, 2040, '#4c6b8a'],
  ['Bellkeeper Sella', 1440, 1840, '#8a6d3b'], ['Cartwright Odo', 1660, 2100, '#6b4c8a'],
  ['Ranger Fen', 740, 1010, '#3e6b48'], ['Ferryman Cole', 2090, 2100, '#38637f'],
  ['Harbormaster Rue', 3340, 2410, '#a63d40'], ['Astronomer Lyra', 2690, 820, '#3b3f6b'],
  ['Orchardist Pem', 1990, 2810, '#71913f'], ['Caravaner Sef', 4790, 2610, '#c99e4e'],
  ['Bard Elowen', 3440, 3080, '#7a3b5e'], ['Glider Pilot Rue', 4690, 1310, '#7494a8'],
];

// 144 discoveries: ember shards, vista points and lore stones scattered by a seeded hand.
export function seededRandom(seed) {
  let s = seed >>> 0;
  return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
}
export const DISCOVERIES = (() => {
  const rand = seededRandom(20261224);
  const kinds = ['ember shard', 'vista point', 'lore stone'];
  return Array.from({ length: 144 }, (_, i) => ({
    id: i, kind: kinds[i % 3],
    x: 220 + rand() * (WORLD.width - 440),
    y: 220 + rand() * (WORLD.height - 440),
    taken: false,
  }));
})();

export function regionAt(x, y) {
  return REGIONS.find((r) => x >= r.x && x < r.x + r.w && y >= r.y && y < r.y + r.h) || REGIONS[0];
}
export function landmarkById(id) { return LANDMARKS[id]; }
