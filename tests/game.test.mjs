import test from 'node:test';
import assert from 'node:assert/strict';
import { CARD_LIBRARY, mockMint, chooseCpuCard, resolveDuel } from '../src/game.js';

test('mockMint creates owned NFT cards with gameplay stats', () => {
  const receipt = mockMint(1780948000000);
  assert.equal(receipt.mode, 'mock');
  assert.equal(receipt.cards.length, 3);
  assert.match(receipt.txHash, /^mocktx_/);
  for (const card of receipt.cards) {
    assert.ok(card.tokenId.startsWith('HERMES-'));
    assert.ok(card.attack > 0);
    assert.ok(card.defense > 0);
    assert.ok(card.rarity);
  }
});

test('resolveDuel returns win/loss state and uses card stats', () => {
  const receipt = mockMint(1780948000000);
  const player = receipt.cards.find(card => card.id === 'solar-drake');
  const cpu = CARD_LIBRARY.find(card => card.id === 'moon-rogue');
  const result = resolveDuel(player, cpu, 1);
  assert.equal(result.result, 'win');
  assert.ok(result.playerPower > result.cpuPower);
  assert.ok(result.log.at(-1).includes('NFT stats decided'));
});

test('CPU card choice is deterministic for a round', () => {
  const first = chooseCpuCard(CARD_LIBRARY, 2);
  const second = chooseCpuCard(CARD_LIBRARY, 2);
  assert.deepEqual(first, second);
});
