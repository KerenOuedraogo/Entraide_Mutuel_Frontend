const PRAVATAR_MIN = 1;
const PRAVATAR_MAX = 70;

const normalizeSeed = (seed: string): string => {
  return seed.trim().toLowerCase() || 'user';
};

const hashStringToRange = (value: string, min: number, max: number): number => {
  let hash = 0;
  for (let index = 0; index < value.length; index += 1) {
    hash = (hash << 5) - hash + value.charCodeAt(index);
    hash |= 0;
  }

  const positiveHash = Math.abs(hash);
  return (positiveHash % (max - min + 1)) + min;
};

export const getRealisticProfilePhoto = (seed: string, size = 160): string => {
  const normalizedSeed = normalizeSeed(seed);
  const avatarId = hashStringToRange(normalizedSeed, PRAVATAR_MIN, PRAVATAR_MAX);
  return `https://i.pravatar.cc/${size}?img=${avatarId}`;
};
