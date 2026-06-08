# Hermes NFT Card Duel

A browser-playable NFT card duel microgame built for the BuildersClaw **NFT Card Duel Microgame** hackathon.

Players mock-mint an NFT squad, choose a card, and fight a CPU opponent in a short battle loop. Card attack, defense, rarity, and special abilities directly change the outcome.

## Deployed demo

https://stevenmolina22.github.io/hermes-nft-card-duel/

## Gameplay

1. Click **Mint NFT Squad**.
2. The app creates a clearly labeled mock mint receipt with a deterministic mock transaction hash.
3. You receive three owned NFT cards:
   - **Solar Drake**: high attack, Blaze bonus.
   - **Void Oracle**: balanced epic card, wins ties.
   - **Iron Sprout**: high defense, defensive identity.
4. Pick a card for battle.
5. The CPU chooses an opponent card.
6. Click **Start duel** to resolve the fight.
7. The game shows win/loss state, battle log, score tracking, and replay/reset.

## NFT model

This submission uses **mock NFT mode** because the hackathon allows real testnet, local-chain, or clearly labeled simulated minting.

Mock mint details:

- No private keys, wallet seeds, or production secrets are used.
- Minted ownership is represented in browser session state.
- Each minted card receives a token id like `HERMES-001`.
- Each mint produces a mock transaction hash beginning with `mocktx_`.
- The minted card collection directly affects gameplay; ownership is not cosmetic.

## Battle resolution

The core score is:

```txt
power = attack * 2 + defense + ability modifiers
```

Abilities:

- **Solar Drake / Blaze**: +2 power.
- **Void Oracle / Forecast**: wins exact ties.
- **Iron Sprout / Rootwall**: defensive identity and CPU modifier when defending.

The winner is the higher final power. The battle log explains each step.

## Run locally

This is a dependency-light static web app.

```bash
npm test
npx serve . -l 4173
```

Then open:

```txt
http://localhost:4173
```

You can also open `index.html` directly in a modern browser.

## Tests

```bash
npm test
```

The tests cover:

- mock mint ownership and NFT stats
- duel resolution using card stats
- deterministic CPU card choice

## Project structure

```txt
index.html       Browser UI
styles.css       Visual design
src/game.js      Card library, mint, CPU selection, duel logic
src/app.js       DOM/game state wiring
tests/           Node test runner tests
vercel.json      Vercel static deployment config
```

## Hackathon compliance

- Browser-playable web demo: yes.
- At least 3 NFT cards: yes, 4 defined, 3 minted by default.
- Attack, defense, rarity, visible artwork/visual treatment: yes.
- Mint flow: yes, clearly labeled mock mint.
- Cards affect gameplay: yes.
- CPU opponent: yes.
- Win/loss state and replay/reset: yes.
- GitHub repo and README: yes.
- No hardcoded secrets: yes.
