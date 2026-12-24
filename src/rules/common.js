// Shared by the browser (guests) and the server (signed-in players): one set of rules, tested once.
// Money is integer cents. `ctx` carries the randomness and settings: { rand, randInt, rtp, maxBet }.

// Payouts are whole cents, rounded down. On a bet of a cent or two that rounding eats most of the win (Plinko gave
// back about 24% at 0.01), so the smallest bet is one whole chip: there it can't cost a hundredth of the bet.
export const MIN_BET = 100;
export const DEFAULT_MAX_BET = 100000 * 100;

// A round that can't happen. `code` is stable (the UI turns it into words); `message` is a fallback.
export class RuleError extends Error {
  constructor(code, message) {
    super(message || code);
    this.code = code;
  }
}

export function checkBet(bet, balance, maxBet = DEFAULT_MAX_BET) {
  if (!Number.isInteger(bet) || bet < 1) throw new RuleError('bet', 'Enter a bet.');
  if (bet < MIN_BET) throw new RuleError('bet', 'The smallest bet is 1.');
  if (bet > maxBet) throw new RuleError('bet', 'That bet is over the limit.');
  if (bet > balance) throw new RuleError('balance', 'Not enough chips.');
}

// Whole cents, rounded down. toPrecision first, because 100 × 1.13 is 112.99999999999999 to a computer, and flooring
// that would keep a cent that belongs to the player.
export const payoutFor = (bet, multiplier) => Math.floor(+(bet * multiplier).toPrecision(14));
