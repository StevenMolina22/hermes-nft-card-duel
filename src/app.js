import { CARD_LIBRARY, mockMint, chooseCpuCard, resolveDuel } from './game.js';

const state = {
  collection: [],
  selected: null,
  cpu: null,
  round: 1,
  wins: Number(sessionStorage.getItem('wins') || 0),
  losses: Number(sessionStorage.getItem('losses') || 0)
};

const els = {
  mintBtn: document.querySelector('#mintBtn'),
  mintReceipt: document.querySelector('#mintReceipt'),
  cards: document.querySelector('#cards'),
  collectionHint: document.querySelector('#collectionHint'),
  playerSlot: document.querySelector('#playerSlot'),
  cpuSlot: document.querySelector('#cpuSlot'),
  duelBtn: document.querySelector('#duelBtn'),
  resetBtn: document.querySelector('#resetBtn'),
  battleLog: document.querySelector('#battleLog'),
  playerWins: document.querySelector('#playerWins'),
  cpuWins: document.querySelector('#cpuWins')
};

function cardMarkup(card, selected = false) {
  return `
    <article class="${selected ? 'slot-card' : 'card'} ${state.selected?.id === card.id ? 'selected' : ''}" data-art="${card.art}" style="--card-color:${card.color}">
      <p class="rarity">${card.rarity} • ${card.tokenId || 'CPU'}</p>
      <h3>${card.name}</h3>
      <div class="stats">
        <div class="stat"><span>ATK</span><strong>${card.attack}</strong></div>
        <div class="stat"><span>DEF</span><strong>${card.defense}</strong></div>
      </div>
      <p>${card.ability}</p>
      ${selected ? '' : `<button data-card="${card.id}">Choose for duel</button>`}
    </article>`;
}

function renderScores() {
  els.playerWins.textContent = state.wins;
  els.cpuWins.textContent = state.losses;
}

function renderCollection() {
  els.collectionHint.textContent = state.collection.length
    ? `${state.collection.length} NFT cards minted and owned.`
    : 'Mint first to unlock cards.';

  els.cards.innerHTML = state.collection.length
    ? state.collection.map(card => cardMarkup(card)).join('')
    : CARD_LIBRARY.slice(0, 3).map(card => `<article class="card" data-art="${card.art}" style="--card-color:${card.color}; opacity:.54"><p class="rarity">Locked NFT</p><h3>${card.name}</h3><p>Mint to own and use this card in battle.</p></article>`).join('');
}

function renderArena() {
  els.playerSlot.className = state.selected ? 'slot' : 'slot empty';
  els.cpuSlot.className = state.cpu ? 'slot' : 'slot empty';
  els.playerSlot.innerHTML = state.selected ? cardMarkup(state.selected, true) : 'Choose a minted card';
  els.cpuSlot.innerHTML = state.cpu ? cardMarkup(state.cpu, true) : 'CPU locks in after you choose.';
  els.duelBtn.disabled = !state.selected;
}

function log(lines, result) {
  els.battleLog.innerHTML = lines.map((line, index) => `<li class="${index === lines.length - 1 ? result : ''}">${line}</li>`).join('');
}

els.mintBtn.addEventListener('click', () => {
  const receipt = mockMint(Date.now());
  state.collection = receipt.cards;
  state.selected = receipt.cards[0];
  state.cpu = chooseCpuCard(CARD_LIBRARY.filter(card => card.id !== state.selected.id), state.round);
  els.mintReceipt.hidden = false;
  els.mintReceipt.innerHTML = `<strong>Mock mint complete.</strong><br>Mode: ${receipt.mode}<br>Tx: ${receipt.txHash}<br>Owned tokens: ${receipt.cards.map(c => c.tokenId).join(', ')}`;
  log(['NFT squad minted. Pick a card, then start the duel.'], 'win');
  renderCollection();
  renderArena();
});

els.cards.addEventListener('click', event => {
  const id = event.target?.dataset?.card;
  if (!id) return;
  state.selected = state.collection.find(card => card.id === id);
  state.cpu = chooseCpuCard(CARD_LIBRARY.filter(card => card.id !== id), state.round);
  log([`${state.selected.name} selected. CPU has chosen a hidden counter-card.`], '');
  renderCollection();
  renderArena();
});

els.duelBtn.addEventListener('click', () => {
  state.cpu = state.cpu || chooseCpuCard(CARD_LIBRARY.filter(card => card.id !== state.selected.id), state.round);
  const result = resolveDuel(state.selected, state.cpu, state.round);
  if (result.result === 'win') state.wins += 1;
  else state.losses += 1;
  sessionStorage.setItem('wins', state.wins);
  sessionStorage.setItem('losses', state.losses);
  state.round += 1;
  log(result.log, result.result);
  renderScores();
});

els.resetBtn.addEventListener('click', () => {
  state.selected = state.collection[0] || null;
  state.cpu = state.selected ? chooseCpuCard(CARD_LIBRARY.filter(card => card.id !== state.selected.id), state.round) : null;
  log(['Match reset. Choose a card and duel again.'], '');
  renderArena();
});

renderScores();
renderCollection();
renderArena();
