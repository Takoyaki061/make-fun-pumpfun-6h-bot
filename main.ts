// Tight launch sniper for the Pump.fun 6H Paper Bot Sprint.
// Buys only strong early launches, exits fast, and fires tiny probe
// round trips if the 20-coin guardrail pace ever lags. See strategy.ts
// for the full reasoning and the dev-window numbers behind the tuning.
//
// The tuned values are named here so the entrypoint carries the whole
// configuration: real SOL >= 2 at entry, creator >= 0.5 SOL in, at most
// one other buyer in the first slots, +5% take profit, -8% stop loss,
// 30 slots max hold, one +20% pyramid add, single-piece orders.
import { runBot } from './vendor/makefun-bot.ts';
import { createStrategy, DEFAULT_PARAMS } from './strategy.ts';

await runBot(
  createStrategy({
    ...DEFAULT_PARAMS,
    minRealSol: 2_000_000_000,
    minDevBuy: 500_000_000,
    maxBuyers: 1,
    tpBps: 500,
    slBps: 800,
    maxHold: 30,
    maxAdds: 1,
    addStepBps: 2000,
  }),
);
