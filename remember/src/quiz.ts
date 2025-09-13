import { Item, QAEntry, WrongNote } from './types';

export type PreparedQuestion = {
  mode: 'normal' | 'reveal';
  qText: string;
  options: { key: string; text: string; aName: string; col: number; row: number }[];
  correctKey: string;
  correctAnswerText: string;
};

function rand<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}
function shuffle<T>(a: T[]): T[] {
  return a.map(x => ({ x, r: Math.random() })).sort((p, q) => p.r - q.r).map(p => p.x);
}

function pickWrongOptions(pool: QAEntry[], correct: QAEntry): QAEntry[] {
  const sameA = pool.filter(x => x.aName === correct.aName && x.col !== correct.col && x.aText !== correct.aText);
  const uniq = Array.from(new Map(sameA.map(x => [x.aText, x])).values());
  return shuffle(uniq).slice(0, 3);
}

export function prepareQuestionFromItems(items: Item[]): PreparedQuestion | undefined {
  const item = rand(items);
  if (!item || item.qa.length === 0) return undefined;

  if (item.revealMode) {
    const cell = rand(item.qa);
    return {
      mode: 'reveal',
      qText: cell.q,
      options: [{ key: 'only', text: cell.aText, aName: cell.aName, col: cell.col, row: cell.row }],
      correctKey: 'only',
      correctAnswerText: cell.aText,
    };
  }

  const correct = rand(item.qa);
  const wrongs = pickWrongOptions(item.qa, correct);
  if (wrongs.length < 3) return undefined;

  const opts = shuffle([correct, ...wrongs]).map((c, i) => ({
    key: `k${i}`,
    text: c.aText,
    aName: c.aName,
    col: c.col,
    row: c.row,
  }));
  const correctKey = opts.find(o => o.text === correct.aText && o.col === correct.col && o.row === correct.row)!.key;

  return { mode: 'normal', qText: correct.q, options: opts, correctKey, correctAnswerText: correct.aText };
}

export function toWrongNote(index: number, lib: string, item: string, q: PreparedQuestion): WrongNote {
  return { index, lib, item, q: q.qText, a: q.correctAnswerText };
}
