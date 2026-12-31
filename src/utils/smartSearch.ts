/**
 * Shared Urdu/Arabic diacritic-insensitive, phonetic, and fuzzy matching helpers
 * used across Khazain al-Mufradat's Unified Search and chapter catalogs.
 */

export function normalizeSearchText(input: string): string {
  return input
    .toLowerCase()
    .normalize('NFKD')
    // Strip Arabic/Urdu harakaat, combining marks, tatweel, and zero-width joiners
    .replace(/[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED\u0640\u0300-\u036F\u200C-\u200F]/g, '')
    // Harmonize common Arabic/Urdu letter variants
    .replace(/[أإآٱ]/g, 'ا')
    .replace(/[ىي]/g, 'ی')
    .replace(/ك/g, 'ک')
    .replace(/[ةه]/g, 'ہ')
    .replace(/ؤ/g, 'و')
    .replace(/ئ/g, 'ی')
    .replace(/\s+/g, ' ')
    .trim();
}

export function normalizePhonetic(word: string): string {
  return word
    .replace(/ph/g, 'f')
    .replace(/ck|kh|qu/g, 'k')
    .replace(/c([eiy])/g, 's$1')
    .replace(/c/g, 'k')
    .replace(/ee|ea|ie/g, 'i')
    .replace(/oo|ou/g, 'u')
    .replace(/aa/g, 'a')
    .replace(/q/g, 'k')
    // Collapse repeated characters (e.g., mecca -> meka)
    .replace(/(.)\1+/g, '$1')
    // Strip internal vowels after first char for fuzzy Latin phonetic recall (e.g., ginsing/ginseng -> gnsng, kahwa/qahwa -> kw)
    .replace(/(?!^)[aeiouy]/g, '');
}

export function withinEditDistance(a: string, b: string, maxDist: number): boolean {
  if (Math.abs(a.length - b.length) > maxDist) return false;
  if (a === b) return true;
  const prev = new Array<number>(b.length + 1);
  const curr = new Array<number>(b.length + 1);
  for (let j = 0; j <= b.length; j++) prev[j] = j;
  for (let i = 1; i <= a.length; i++) {
    curr[0] = i;
    let rowMin = curr[0];
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      const val = Math.min(prev[j] + 1, curr[j - 1] + 1, prev[j - 1] + cost);
      curr[j] = val;
      if (val < rowMin) rowMin = val;
    }
    if (rowMin > maxDist) return false;
    for (let j = 0; j <= b.length; j++) prev[j] = curr[j];
  }
  return prev[b.length] <= maxDist;
}

export function tokenMatchesList(token: string, words: string[], phonWords: string[]): boolean {
  const isLatin = /[a-z]/.test(token);
  const tokPhon = isLatin ? normalizePhonetic(token) : token;
  const maxDist = token.length >= 6 ? 2 : token.length >= 4 ? 1 : 0;

  for (let i = 0; i < words.length; i++) {
    const w = words[i];
    if (w.includes(token)) return true;
    if (isLatin && tokPhon.length >= 2 && phonWords[i] === tokPhon) return true;
    if (isLatin && tokPhon.length >= 4 && phonWords[i].startsWith(tokPhon)) return true;
    if (maxDist > 0 && w.length >= 3 && withinEditDistance(token, w, maxDist)) return true;
  }
  return false;
}

function bestTokenScore(token: string, fieldNorm: string, weightExact: number, weightPhon: number, weightFuzzy: number): number {
  if (!fieldNorm) return 0;
  const words = fieldNorm.split(/[\s,.;:()\/\-–—]+/).filter(Boolean);
  const isLatin = /[a-z]/.test(token);
  const tokPhon = isLatin ? normalizePhonetic(token) : token;
  const maxDist = token.length >= 6 ? 2 : token.length >= 4 ? 1 : 0;

  let best = 0;
  for (const w of words) {
    if (w === token) return weightExact + 25;
    if (w.startsWith(token)) best = Math.max(best, weightExact);
    else if (w.includes(token)) best = Math.max(best, Math.round(weightExact * 0.7));
    if (isLatin && tokPhon.length >= 2) {
      const wp = normalizePhonetic(w);
      if (wp === tokPhon) best = Math.max(best, weightPhon);
      else if (tokPhon.length >= 4 && wp.startsWith(tokPhon)) best = Math.max(best, Math.round(weightPhon * 0.75));
    }
    if (maxDist > 0 && w.length >= 3 && withinEditDistance(token, w, maxDist)) {
      best = Math.max(best, weightFuzzy);
    }
  }
  return best;
}

/**
 * Scores a searchable document against a tokenized query (higher = better; 0 = no match).
 */
export function scoreSearchMatch(
  queryNorm: string,
  tokens: string[],
  primaryTitleNorm: string,
  secondaryNorm: string,
  fullHayNorm: string
): number {
  if (!queryNorm || tokens.length === 0) return 0;

  const words = fullHayNorm.split(/[\s,.;:()\/\-–—]+/).filter(Boolean);
  const phonWords = words.map((w) => (/[a-z]/.test(w) ? normalizePhonetic(w) : w));

  // Verify every token matches somewhere
  for (const tok of tokens) {
    if (!fullHayNorm.includes(tok) && !tokenMatchesList(tok, words, phonWords)) {
      return 0;
    }
  }

  let score = 10;
  if (primaryTitleNorm === queryNorm) score += 300;
  else if (primaryTitleNorm.startsWith(queryNorm)) score += 200;
  else if (primaryTitleNorm.includes(queryNorm)) score += 140;
  else if (secondaryNorm.includes(queryNorm)) score += 80;
  else if (fullHayNorm.includes(queryNorm)) score += 30;

  for (const tok of tokens) {
    const p = bestTokenScore(tok, primaryTitleNorm, 70, 65, 35);
    const s = bestTokenScore(tok, secondaryNorm, 40, 35, 18);
    const h = bestTokenScore(tok, fullHayNorm, 12, 10, 4);
    score += Math.max(p, s, h);
  }
  return score;
}
