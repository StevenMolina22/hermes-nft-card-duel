export const CARD_LIBRARY = [
  {
    id: 'solar-drake',
    name: 'Solar Drake',
    rarity: 'Legendary',
    attack: 9,
    defense: 5,
    art: '🐉',
    color: '#f97316',
    ability: 'Blaze: +2 damage when attacking first.'
  },
  {
    id: 'void-oracle',
    name: 'Void Oracle',
    rarity: 'Epic',
    attack: 6,
    defense: 8,
    art: '🔮',
    color: '#8b5cf6',
    ability: 'Forecast: wins ties by reading the enemy move.'
  },
  {
    id: 'iron-sprout',
    name: 'Iron Sprout',
    rarity: 'Rare',
    attack: 5,
    defense: 10,
    art: '🌱',
    color: '#22c55e',
    ability: 'Rootwall: reflects 2 damage when defending.'
  },
  {
    id: 'moon-rogue',
    name: 'Moon Rogue',
    rarity: 'Uncommon',
    attack: 7,
    defense: 4,
    art: '🌙',
    color: '#38bdf8',
    ability: 'Ambush: high-risk burst card with low defense.'
  }
];

export function mockMint(seed = Date.now()) {
  const owned = CARD_LIBRARY.slice(0, 3).map((card, index) => ({
    ...card,
    tokenId: `HERMES-${String(index + 1).padStart(3, '0')}`,
    owner: 'browser-player',
    mintedAt: new Date(seed + index).toISOString()
  }));

  const txHash = `mocktx_${Math.abs(Math.sin(seed)).toString(16).slice(2, 18)}${owned.length}cards`;
  return { mode: 'mock', txHash, cards: owned };
}

export function chooseCpuCard(cards, round = 1) {
  const pool = cards.length ? cards : CARD_LIBRARY;
  return pool[(round * 7 + 1) % pool.length];
}

export function resolveDuel(playerCard, cpuCard, round = 1) {
  if (!playerCard || !cpuCard) throw new Error('Both cards are required to duel.');

  let playerPower = playerCard.attack * 2 + playerCard.defense;
  let cpuPower = cpuCard.attack * 2 + cpuCard.defense;
  const log = [];

  log.push(`${playerCard.name} attacks with ${playerCard.attack} ATK / ${playerCard.defense} DEF.`);
  log.push(`CPU reveals ${cpuCard.name} with ${cpuCard.attack} ATK / ${cpuCard.defense} DEF.`);

  if (playerCard.id === 'solar-drake') {
    playerPower += 2;
    log.push('Solar Drake triggers Blaze for +2 power.');
  }
  if (cpuCard.id === 'iron-sprout') {
    cpuPower += 2;
    log.push('CPU Iron Sprout triggers Rootwall for +2 power.');
  }
  if (playerCard.id === 'void-oracle' && playerPower === cpuPower) {
    playerPower += 1;
    log.push('Void Oracle breaks the tie with Forecast.');
  }

  const result = playerPower >= cpuPower ? 'win' : 'loss';
  log.push(result === 'win'
    ? `You win ${playerPower} to ${cpuPower}. NFT stats decided the duel.`
    : `CPU wins ${cpuPower} to ${playerPower}. Try another card matchup.`);

  return { result, playerPower, cpuPower, log, round };
}
