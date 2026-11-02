export const BOOSTED_VOLUME_USER_ID = '1472397502622859436';

export const sourceGainLimit = (userId) =>
  userId === BOOSTED_VOLUME_USER_ID ? 5 : 2;

export const parseSourceGains = (value) => {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return new Map();

  const sourceGains = new Map();
  for (const [userId, rawGain] of Object.entries(value).slice(0, 100)) {
    if (!/^\d{1,20}$/.test(userId)) continue;
    const gain = Number(rawGain);
    if (!Number.isFinite(gain)) continue;
    sourceGains.set(
      `voice-${userId}`,
      Math.max(0, Math.min(sourceGainLimit(userId), gain)),
    );
  }
  return sourceGains;
};
