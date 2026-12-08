// Tight launch sniper for the Pump.fun 6H Paper Bot Sprint.
// Buys only strong early launches, exits fast, and fires tiny probe
// round trips if the 20-coin guardrail pace ever lags. See strategy.ts.
import { runBot } from './vendor/makefun-bot.ts';
import { createStrategy, DEFAULT_PARAMS } from './strategy.ts';

await runBot(createStrategy(DEFAULT_PARAMS));
