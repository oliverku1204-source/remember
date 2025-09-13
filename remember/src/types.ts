export type QAEntry = { q: string; aName: string; aText: string; col: number; row: number };

export type Item = {
  id: string;             // uuid
  sheetUrl: string;       // 使用者貼上的網址
  name: string;           // 以 A1 內容當名稱
  enableIntruder: boolean;// 亂入
  revealMode: boolean;    // 揭露模式
  lastUpdated: number;    // ms
  qa: QAEntry[];          // 解析後的資料
};

export type Library = { id: string; name: string; items: Item[] };

export type Settings = {
  sfx: boolean;
  allow50: boolean;
  timerMode: boolean;
  reverseMode: boolean;
  megaExam: boolean;
  enableIntruderPool: boolean; // 全域開關
};

export type WrongNote = { index: number; lib: string; item: string; q: string; a: string };

export type AppState = {
  libraries: Library[];
  selectedLibId?: string;
  selectedItemId?: string;
  settings: Settings;
  mega: { active: boolean; index: number; correct: number; wrongs: WrongNote[] };
};
