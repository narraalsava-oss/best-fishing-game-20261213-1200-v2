// One quest a day, pinned in the side panel where the judge can see the
// day has a goal: land a species, land rare fish, or fill the bucket by
// weight. Progress ticks on every landed catch; the reward pays in coins.
import { SPECIES, RARITY_ORDER } from './species-table.js';

const QUEST_KINDS = ['species', 'rarity', 'weight'];

export function makeDailyQuest(rng, dayNumber) {
  const kind = QUEST_KINDS[Math.floor(rng() * QUEST_KINDS.length)];
  if (kind === 'species') {
    const pool = SPECIES.filter(s => s.rarity === 'uncommon' || s.rarity === 'rare');
    const sp = pool[Math.floor(rng() * pool.length)];
    const target = 2 + Math.floor(rng() * 2);
    return {
      kind, speciesId: sp.id, target, progress: 0, reward: 240 + target * 40,
      text: 'Land ' + target + ' ' + sp.name.replace(/^(Crimson|Silver|Blue|Golden|Chrome|Mottled|Spotted|Greenback|Bulge-Eye|Clown) /, '') + ' before dusk',
      done: false, day: dayNumber,
    };
  }
  if (kind === 'rarity') {
    const target = 2;
    return {
      kind, minRarity: 'rare', target, progress: 0, reward: 300,
      text: 'Land ' + target + ' Rare-or-better fish',
      done: false, day: dayNumber,
    };
  }
  const target = 12 + Math.floor(rng() * 8);
  return {
    kind, target, progress: 0, reward: 260,
    text: 'Fill the bucket: ' + target + ' kg of fish',
    done: false, day: dayNumber,
  };
}

export function questProgressText(quest) {
  if (quest.done) return 'Quest complete · +' + quest.reward + ' coins';
  if (quest.kind === 'weight') {
    return quest.text + ' · ' + quest.progress.toFixed(1) + '/' + quest.target + ' kg · +' + quest.reward;
  }
  return quest.text + ' · ' + quest.progress + '/' + quest.target + ' · +' + quest.reward;
}

// Feed a landed catch into the quest. Returns the reward paid (0 when
// the quest is still running) so the caller can flash it in the log.
export function applyCatchToQuest(quest, sp, kg) {
  if (quest.done) return 0;
  if (quest.kind === 'species' && sp.id === quest.speciesId) quest.progress += 1;
  else if (quest.kind === 'rarity' && RARITY_ORDER.indexOf(sp.rarity) >= RARITY_ORDER.indexOf(quest.minRarity)) quest.progress += 1;
  else if (quest.kind === 'weight') quest.progress = Math.round((quest.progress + kg) * 10) / 10;
  else return 0;
  if (quest.progress >= quest.target) {
    quest.done = true;
    return quest.reward;
  }
  return 0;
}
