import assert from 'node:assert/strict';
import { calculateRetryDelay as delay } from './retry-delay.ts';
assert.equal(delay(null, 20), 60000);
assert.equal(delay({strategy:'Fixed', baseDelayMs:120}, 4), 120);
assert.equal(delay({strategy:'Linear'}, 3), 4000);
assert.equal(delay({strategy:'ExponentialBackoff'}, 3), 8000);
assert.equal(delay({strategy:'ExponentialBackoff', jitter:true}, 20), 60000);
