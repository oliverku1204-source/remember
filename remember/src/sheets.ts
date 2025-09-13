import { QAEntry } from './types';

function extractSheetInfo(url: string) {
  if (!url) {
    // Build 階段沒網址 → 回傳空 ID，避免 throw
    return { id: '', gid: '0' };
  }
  const id = url.match(/\/spreadsheets\/d\/([a-zA-Z0-9-_]+)/)?.[1] || '';
  const gid = url.match(/[?&]gid=(\d+)/)?.[1] || '0';
  return { id, gid };
}

export async function fetchSheet(url: string): Promise<{ name: string; qa: QAEntry[] }> {
  // 如果沒有傳網址，就給一個假題庫，確保 build 不會爆
  if (!url) {
    return {
      name: "Demo 項目",
      qa: [
        { q: "A", aName: "1", aText: "A1", col: 1, row: 1 },
        { q: "B", aName: "1", aText: "B1", col: 2, row: 1 },
        { q: "C", aName: "1", aText: "C1", col: 3, row: 1 },
        { q: "D", aName: "1", aText: "D1", col: 4, row: 1 }
      ]
    };
  }

  const { id, gid } = extractSheetInfo(url);
  if (!id) {
    // 如果網址不對，回傳假題庫，不要 throw error
    return {
      name: "Invalid Link",
      qa: [
        { q: "錯誤", aName: "1", aText: "請確認試算表網址格式", col: 1, row: 1 }
      ]
    };
  }

  const csvUrl = `https://docs.google.com/spreadsheets/d/${id}/export?format=csv&gid=${gid}`;
  const res = await fetch(csvUrl);
  const text = await res.text();
  const rows = text.split(/\r?\n/).map(r => r.split(','));
  const name = rows[0]?.[0] || '項目';

  const qa: QAEntry[] = [];
  for (let r = 1; r < rows.length; r++) {
    const aName = rows[r]?.[0]?.trim();
    if (!aName) continue;
    for (let c = 1; c < rows[r].length; c++) {
      const cell = rows[r][c]?.trim();
      const q = rows[0]?.[c]?.trim();
      if (!q || !cell) continue;
      qa.push({ q, aName, aText: cell, col: c, row: r });
    }
  }
  return { name, qa };
}
