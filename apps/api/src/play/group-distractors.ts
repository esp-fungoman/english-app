import type { CategoryChoice } from './round';

export type CatalogCategory = { id: string; slug: string; titleVi: string };

/** Catch-all groups: almost any word fits them, so they are never a wrong choice. */
const GENERIC_SLUGS = new Set(['objects']);

/**
 * Groups close in meaning. A wrong choice is never in a family shared with a
 * right group, so "juice" is not asked against Food and Drinks. A slug may sit
 * in several families; groups not listed are unrelated to every other group.
 */
const RELATED_FAMILIES: string[][] = [
  ['food', 'drinks', 'fruitsandvegetables'],
  ['clothes', 'appearance'],
  ['countries', 'nationality', 'countriesandnationalities', 'cities'],
  ['cities', 'places', 'directions', 'positions'],
  ['days', 'months', 'daysmonthsandtime', 'time', 'holidaysandfestivals'],
  ['sports', 'sportsandgames', 'hobbiesandinterests', 'toys'],
  ['hobbiesandinterests', 'musicalinstruments'],
  [
    'activitiesandactions',
    'dailyroutines',
    'hobbiesandinterests',
    'sportsandgames',
    'classroomcommands',
  ],
  ['school', 'schoolthings', 'schoolsubjects', 'classroomcommands'],
  ['furniture', 'houseandrooms', 'householditems'],
  ['family', 'friendsandpeople', 'personalinformation', 'jobsandoccupations'],
  [
    'feelingsandemotions',
    'personality',
    'adjectives',
    'appearance',
    'health',
  ],
  ['bodyparts', 'health', 'appearance'],
  ['nature', 'weatherandseasons'],
  ['clours', 'colours', 'adjectives'],
];

const familiesOf = new Map<string, Set<number>>();
RELATED_FAMILIES.forEach((family, index) => {
  for (const slug of family) {
    const families = familiesOf.get(slug) ?? new Set<number>();
    families.add(index);
    familiesOf.set(slug, families);
  }
});

function related(left: string, right: string) {
  if (left === right) return true;
  const families = familiesOf.get(right);
  return [...(familiesOf.get(left) ?? [])].some((index) =>
    families?.has(index),
  );
}

/**
 * Wrong choices from the whole category catalog: not one of `taken`, not a
 * catch-all group and not close in meaning to any group in `taken`.
 */
export function groupDistractors(
  taken: { id: string; slug: string }[],
  catalog: CatalogCategory[],
): CategoryChoice[] {
  const ids = new Set(taken.map((category) => category.id));
  return catalog
    .filter(
      (category) =>
        !ids.has(category.id) &&
        !GENERIC_SLUGS.has(category.slug) &&
        !taken.some((group) => related(group.slug, category.slug)),
    )
    .map(({ id, titleVi }) => ({ id, titleVi }));
}

/** One random wrong group for a board whose words all share one group. */
export function boardDecoy(
  taken: { id: string; slug: string }[],
  catalog: CatalogCategory[],
): CategoryChoice | null {
  const choices = groupDistractors(taken, catalog);
  return choices[Math.floor(Math.random() * choices.length)] ?? null;
}
