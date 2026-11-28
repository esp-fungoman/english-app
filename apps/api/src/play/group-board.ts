import { boardDecoy, type CatalogCategory } from './group-distractors';
import { CategoryChoice, isGameLemma, RoundWord, shuffle } from './round';

export type BoardWord = RoundWord & { id: string };

/** The word has a group on the board and at least one other group to avoid. */
function fitsBoard(word: RoundWord, groups: CategoryChoice[]) {
  const accepted = new Set(word.categories.map((c) => c.categoryId));
  return (
    isGameLemma(word.lemma) &&
    accepted.size > 0 &&
    groups.some((group) => accepted.has(group.id)) &&
    groups.some((group) => !accepted.has(group.id))
  );
}

/**
 * Groups come from the words. When every word shares one group, one wrong
 * group from `catalog` (not a catch-all, not close in meaning) is added so the
 * board still has two groups to choose between.
 */
export function buildGroupBoard<T extends BoardWord>(
  words: T[],
  categories: CategoryChoice[],
  includeAll = false,
  catalog: CatalogCategory[] = [],
): { words: T[]; groups: CategoryChoice[] } | null {
  if (categories.length === 1) {
    const [only] = categories;
    const inGroup = words.filter(
      (word) =>
        isGameLemma(word.lemma) &&
        word.categories.some((entry) => entry.categoryId === only.id),
    );
    const decoy = boardDecoy(
      inGroup.flatMap((word) => word.categories.map((entry) => entry.category)),
      catalog,
    );
    if (inGroup.length < 2 || !decoy) return null;
    return {
      words: shuffle(inGroup).slice(0, includeAll ? undefined : 8),
      groups: shuffle([only, decoy]),
    };
  }
  const usable = words.filter((word) => fitsBoard(word, categories));
  const choices = shuffle(categories);
  if (usable.length < 2 || choices.length < 2) return null;

  if (includeAll) {
    let all = usable;
    while (all.length >= 2) {
      const used = new Set(
        all.flatMap((word) => word.categories.map((entry) => entry.categoryId)),
      );
      const groups = choices.filter((choice) => used.has(choice.id));
      const playable = all.filter((word) => fitsBoard(word, groups));
      if (groups.length >= 2 && playable.length === all.length)
        return { words: shuffle(all), groups };
      if (playable.length === all.length) break;
      all = playable;
    }
    return null;
  }

  for (
    let size = Math.min(4, choices.length, usable.length);
    size >= 2;
    size--
  ) {
    const find = (
      start: number,
      selected: CategoryChoice[],
    ): {
      words: T[];
      groups: CategoryChoice[];
    } | null => {
      if (selected.length === size) {
        const groupIds = new Set(selected.map((group) => group.id));
        const candidates = shuffle(
          usable.filter((word) => {
            const accepted = word.categories.filter((entry) =>
              groupIds.has(entry.categoryId),
            );
            return accepted.length > 0 && accepted.length < selected.length;
          }),
        );
        const matched: T[] = [];
        const used = new Set<string>();
        const match = (index: number): boolean => {
          if (index === selected.length) return true;
          for (const word of candidates) {
            if (
              used.has(word.id) ||
              !word.categories.some(
                (entry) => entry.categoryId === selected[index].id,
              )
            )
              continue;
            used.add(word.id);
            matched.push(word);
            if (match(index + 1)) return true;
            matched.pop();
            used.delete(word.id);
          }
          return false;
        };
        if (!match(0)) return null;
        const remaining = candidates.filter((word) => !used.has(word.id));
        return {
          words: shuffle([
            ...matched,
            ...remaining.slice(0, 8 - matched.length),
          ]),
          groups: shuffle(selected),
        };
      }
      for (let i = start; i <= choices.length - (size - selected.length); i++) {
        const board = find(i + 1, [...selected, choices[i]]);
        if (board) return board;
      }
      return null;
    };
    const board = find(0, []);
    if (board) return board;
  }
  return null;
}
