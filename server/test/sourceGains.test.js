import test from 'node:test';
import assert from 'node:assert/strict';
import {
  BOOSTED_VOLUME_USER_ID,
  parseSourceGains,
  sourceGainLimit,
} from '../src/sourceGains.js';

test('allows the selected Discord user up to 5x gain', () => {
  const gains = parseSourceGains({ [BOOSTED_VOLUME_USER_ID]: 8 });

  assert.equal(sourceGainLimit(BOOSTED_VOLUME_USER_ID), 5);
  assert.equal(gains.get(`voice-${BOOSTED_VOLUME_USER_ID}`), 5);
});

test('keeps every other Discord user at the existing 2x limit', () => {
  const userId = '123456789012345678';
  const gains = parseSourceGains({ [userId]: 5 });

  assert.equal(sourceGainLimit(userId), 2);
  assert.equal(gains.get(`voice-${userId}`), 2);
});

test('rejects invalid gains and clamps negative gain to zero', () => {
  const gains = parseSourceGains({
    invalid: 4,
    '123': -1,
    '456': 'not-a-number',
  });

  assert.deepEqual([...gains], [['voice-123', 0]]);
});
