// __tests__/about.test.ts

import { PROFILE_SECTIONS } from '../data/about';

function collectIds(obj: any): string[] {
  let ids: string[] = [];
  if (obj && typeof obj === 'object') {
    if ('id' in obj && typeof obj.id === 'string') {
      ids.push(obj.id);
    }
    for (const key of Object.keys(obj)) {
      const value = obj[key];
      if (Array.isArray(value)) {
        for (const item of value) {
          ids = ids.concat(collectIds(item));
        }
      } else if (typeof value === 'object' && value !== null) {
        ids = ids.concat(collectIds(value));
      }
    }
  }
  return ids;
}

test('all IDs in PROFILE_SECTIONS are unique', () => {
  const allIds: string[] = [];
  for (const section of PROFILE_SECTIONS) {
    allIds.push(...collectIds(section));
  }
  const seen = new Set<string>();
  const duplicates: string[] = [];
  for (const id of allIds) {
    if (seen.has(id)) {
      duplicates.push(id);
    } else {
      seen.add(id);
    }
  }
  expect(duplicates).toEqual([]);
});