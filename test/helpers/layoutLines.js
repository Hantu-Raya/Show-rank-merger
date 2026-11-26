import assert from "node:assert/strict";

// One entry per markup line with its nesting depth, comments dropped, so order and nesting are both compared.
export function lines(xml) {
  let depth = 0;
  const result = xml
    .replace(/<!--[\s\S]*?-->/g, "")
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line) => {
      if (line.startsWith("</")) {
        depth -= 1;
        return { text: line, depth };
      }
      const open = /^<([A-Za-z0-9_]+)((?:\s+[A-Za-z_:-]+="[^"]*")*)\s*(\/?)>$/.exec(line);
      assert.ok(open, `unexpected layout line: ${line}`);
      const attrs = Object.fromEntries([...open[2].matchAll(/([A-Za-z_:-]+)="([^"]*)"/g)].map((match) => [match[1], match[2]]));
      const entry = { text: line, depth, tag: open[1], attrs, selfClosing: open[3] === "/" };
      if (!entry.selfClosing) depth += 1;
      return entry;
    });
  assert.equal(depth, 0, "layout elements must be balanced");
  return result;
}

// A merged line covers a source line at the same depth when it is the same line,
// or the same element with every source attribute kept.
export function covers(merged, source) {
  if (merged.depth !== source.depth) return false;
  if (merged.text === source.text) return true;
  if (!merged.tag || merged.tag !== source.tag || merged.selfClosing !== source.selfClosing) return false;
  return Object.entries(source.attrs).every(([key, value]) => merged.attrs[key] === value);
}

export function assertSubsequence(mergedLines, sourceLines, label) {
  let index = 0;
  for (const line of mergedLines) {
    if (index < sourceLines.length && covers(line, sourceLines[index])) index += 1;
  }
  assert.equal(index, sourceLines.length, `${label}: merged layout drops or reorders "${sourceLines[index]?.text}"`);
}

// Index pairs [i, j] of a longest common subsequence of two line lists (same text, same depth).
export function matchedPairs(a, b) {
  const table = Array.from({ length: a.length + 1 }, () => new Array(b.length + 1).fill(0));
  for (let i = a.length - 1; i >= 0; i -= 1) {
    for (let j = b.length - 1; j >= 0; j -= 1) {
      table[i][j] = a[i].text === b[j].text && a[i].depth === b[j].depth
        ? table[i + 1][j + 1] + 1
        : Math.max(table[i + 1][j], table[i][j + 1]);
    }
  }
  const pairs = [];
  for (let i = 0, j = 0; i < a.length && j < b.length;) {
    if (a[i].text === b[j].text && a[i].depth === b[j].depth) {
      pairs.push([i, j]);
      i += 1;
      j += 1;
    } else if (table[i + 1][j] >= table[i][j + 1]) i += 1;
    else j += 1;
  }
  return pairs;
}
