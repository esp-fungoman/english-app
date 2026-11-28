export type Activity = 'group' | 'odd_letter' | 'scramble' | 'listen_spell';

export const GAME_DETAILS: Record<
  Activity,
  { label: string; instruction: string }
> = {
  group: { label: 'Ghép từ theo nhóm', instruction: 'Từ này thuộc nhóm nào?' },
  odd_letter: {
    label: 'Tìm chữ cái thừa',
    instruction: 'Chữ nào không thuộc từ này?',
  },
  scramble: {
    label: 'Sắp xếp chữ cái',
    instruction: 'Nghe rồi xếp các chữ thành từ.',
  },
  listen_spell: {
    label: 'Nghe và chọn chữ cái',
    instruction: 'Nghe thật kỹ rồi điền từ nhé.',
  },
};

export function letterChoices(
  activity: Activity,
  prompt: Record<string, unknown>,
) {
  const isScramble = activity === 'scramble';
  const slots = isScramble
    ? ((prompt.letters as string[]) ?? []).length
    : Number(prompt.blanks ?? 0);
  // Phrases group slots per word ("fish and chips" → [4, 3, 5]); older prompts are one word.
  const lengths = prompt.wordLengths as number[] | undefined;
  const wordLengths =
    Array.isArray(lengths) &&
    lengths.length > 0 &&
    lengths.reduce((sum, length) => sum + length, 0) === slots
      ? lengths
      : [slots];
  // Mark after each word but the last: space, hyphen ("yo-yo") or apostrophe ("o'clock").
  const marks = prompt.separators as unknown;
  const separators =
    Array.isArray(marks) &&
    marks.length === wordLengths.length - 1 &&
    marks.every((mark) => [' ', '-', "'"].includes(mark))
      ? (marks as string[])
      : wordLengths.slice(1).map(() => ' ');
  // Both spelling games pick from the full A–Z board; a letter can repeat.
  return {
    bank: 'abcdefghijklmnopqrstuvwxyz'.split(''),
    slots,
    wordLengths,
    separators,
  };
}

export type Correction = {
  categoryId?: string;
  label?: string;
  letterIndex?: number;
  letter?: string;
  word?: string;
};

export type GameItem = {
  attemptId: string;
  wordId: string;
  sortOrder: number;
  correct: boolean | null;
  correction: Correction | null;
  selectedCategoryId: string | null;
  imageKey: string | null;
  prompt: Record<string, unknown>;
};

export type GameSession = {
  id: string;
  unitId: string;
  activityType: Activity;
  groupMode: 'single' | 'board';
  boardGroups: { id: string; titleVi: string }[] | null;
  endedAt: string | null;
  activeMs: number;
  items: GameItem[];
};

export type AnswerResult = {
  id: string;
  correct: boolean;
  correction: Correction;
};

export function sessionKey(
  studentId: string,
  unitId: string,
  activity: Activity,
) {
  return `english-game:${studentId}:${unitId}:${activity}`;
}

function gameTipKey(studentId: string, activity: Activity) {
  return `english-tip-dismissed:${studentId}:${activity}`;
}

export function isGameTipDismissed(studentId: string, activity: Activity) {
  if (!studentId || typeof window === 'undefined') return false;
  try {
    return localStorage.getItem(gameTipKey(studentId, activity)) === '1';
  } catch {
    return false;
  }
}

export function setGameTipDismissed(
  studentId: string,
  activity: Activity,
  dismissed: boolean,
) {
  if (!studentId || typeof window === 'undefined') return;
  try {
    const key = gameTipKey(studentId, activity);
    if (dismissed) localStorage.setItem(key, '1');
    else localStorage.removeItem(key);
  } catch {
    // Tips remain usable when the browser cannot save preferences.
  }
}
