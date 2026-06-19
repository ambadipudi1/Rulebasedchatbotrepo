import { faqs, FAQ } from '../data/faqs';

// Common English stopwords to filter out of token stream.
const STOPWORDS = new Set([
  'a', 'an', 'the', 'is', 'are', 'was', 'were', 'be', 'been', 'being',
  'have', 'has', 'had', 'do', 'does', 'did', 'will', 'would', 'should',
  'could', 'may', 'might', 'must', 'can', 'shall', 'i', 'you', 'he',
  'she', 'it', 'we', 'they', 'me', 'him', 'her', 'us', 'them', 'my',
  'your', 'his', 'its', 'our', 'their', 'this', 'that', 'these', 'those',
  'and', 'or', 'but', 'if', 'then', 'else', 'when', 'where', 'why', 'how',
  'what', 'which', 'who', 'whom', 'of', 'to', 'in', 'on', 'at', 'by',
  'for', 'with', 'about', 'against', 'between', 'into', 'through',
  'during', 'before', 'after', 'above', 'below', 'from', 'up', 'down',
  'out', 'off', 'over', 'under', 'again', 'further', 'once', 'here',
  'there', 'all', 'any', 'both', 'each', 'few', 'more', 'most', 'other',
  'some', 'such', 'no', 'nor', 'not', 'only', 'own', 'same', 'so', 'than',
  'too', 'very', 'just', 'as', 'because', 'also',
]);

// Minimal Porter-like suffix stripper to normalize tokens to a shared root.
// Targets the most common English plural and tense suffixes without full Porter complexity.
const SUFFIXES = ['ing', 'edly', 'ed', 'ly', 'es', 's', 'ment', 'ness', 'tion'];

// Handle a few irregular/variant mappings the suffix stripper misses,
// so queries worded differently than the FAQ still match.
const IRREGULAR: Record<string, string> = {
  lost: 'lose',
  losing: 'lose',
  losted: 'lose',
  better: 'good',
  best: 'good',
  charging: 'charg',
  charge: 'charg',
  charged: 'charg',
  blurred: 'blur',
  blurry: 'blur',
  photos: 'photo',
  photo: 'photo',
  pictures: 'pictur',
  picture: 'pictur',
  freezing: 'freez',
  frozen: 'freez',
  phones: 'phone',
  smartphone: 'phone',
  smartphones: 'phone',
  mobile: 'phone',
};

/**
 * Tokenize raw text: lowercase, strip punctuation, split on whitespace,
 * drop stopwords, and stem remaining tokens.
 */
export function tokenize(text: string): string[] {
  const tokens = text
    .toLowerCase()
    .replace(/[^\w\s]/g, ' ')
    .split(/\s+/)
    .filter(Boolean);

  return tokens
    .filter((word) => word.length > 1 && !STOPWORDS.has(word))
    .map((word) => IRREGULAR[word] ?? stem(word));
}

function stem(word: string): string {
  for (const suffix of SUFFIXES) {
    if (word.length > suffix.length + 2 && word.endsWith(suffix)) {
      return word.slice(0, -suffix.length);
    }
  }
  return word;
}

/** Compute term frequency (raw counts) for a token list. */
function termFrequency(tokens: string[]): Map<string, number> {
  const tf = new Map<string, number>();
  for (const token of tokens) {
    tf.set(token, (tf.get(token) ?? 0) + 1);
  }
  return tf;
}

/** Compute inverse document frequency across the FAQ corpus. */
function computeIdf(documents: string[][]): Map<string, number> {
  const docCount = documents.length;
  const freq = new Map<string, number>();
  for (const doc of documents) {
    const unique = new Set(doc);
    for (const term of unique) {
      freq.set(term, (freq.get(term) ?? 0) + 1);
    }
  }
  const idf = new Map<string, number>();
  for (const [term, count] of freq) {
    // smoothed idf to avoid zero for terms present in every doc
    idf.set(term, Math.log((docCount + 1) / (count + 1)) + 1);
  }
  return idf;
}

/** TF-IDF weighted vector for a token list given precomputed idf. */
function vectorize(tokens: string[], idf: Map<string, number>): Map<string, number> {
  const tf = termFrequency(tokens);
  const vec = new Map<string, number>();
  for (const [term, count] of tf) {
    vec.set(term, count * (idf.get(term) ?? 1));
  }
  return vec;
}

/** Cosine similarity between two sparse TF-IDF vectors. Returns 0 when either is empty. */
function cosineSimilarity(a: Map<string, number>, b: Map<string, number>): number {
  let dot = 0;
  let normA = 0;
  let normB = 0;
  for (const [term, weight] of a) {
    normA += weight * weight;
    const other = b.get(term);
    if (other !== undefined) dot += weight * other;
  }
  for (const weight of b.values()) {
    normB += weight * weight;
  }
  if (normA === 0 || normB === 0) return 0;
  return dot / (Math.sqrt(normA) * Math.sqrt(normB));
}

export interface MatchResult {
  faq: FAQ;
  score: number;
  confidence: 'high' | 'medium' | 'low';
}

const HIGH_THRESHOLD = 0.32;
const MEDIUM_THRESHOLD = 0.18;

// Precompute the corpus once per FAQ — tokenized question + answer + category,
// combined for richer document matching, plus the idf table over that corpus.
const corpusDocs = faqs.map((f) => [
  ...tokenize(f.question),
  ...tokenize(f.answer),
  ...tokenize(f.category),
]);

const corpusIdf = computeIdf(corpusDocs);
const corpusVectors = corpusDocs.map((doc) => vectorize(doc, corpusIdf));

/**
 * Find the best-matching FAQ for a user query.
 * Combines cosine similarity over the full corpus doc with a boosted match
 * against the question tokens to reward direct question paraphrasing.
 */
export function findBestMatch(query: string): MatchResult | null {
  if (!query.trim()) return null;

  const queryTokens = tokenize(query);
  if (queryTokens.length === 0) return null;

  const queryVec = vectorize(queryTokens, corpusIdf);
  const queryQuestionVec = vectorize(tokenize(query), corpusIdf);

  const scored = faqs.map((faq, i) => {
    const corpusScore = cosineSimilarity(queryVec, corpusVectors[i]);
    // boost: compare question-only against the FAQ question-only token overlap
    const questionTokens = tokenize(faq.question);
    const questionVec = vectorize(questionTokens, corpusIdf);
    const questionScore = cosineSimilarity(queryQuestionVec, questionVec);
    const combined = corpusScore * 0.45 + questionScore * 0.55;
    return { faq, score: combined };
  });

  scored.sort((a, b) => b.score - a.score);
  const best = scored[0];

  if (best.score >= HIGH_THRESHOLD) {
    return { faq: best.faq, score: best.score, confidence: 'high' };
  }
  if (best.score >= MEDIUM_THRESHOLD) {
    return { faq: best.faq, score: best.score, confidence: 'medium' };
  }
  return { faq: best.faq, score: best.score, confidence: 'low' };
}

/** Suggested follow-up questions pulled from the FAQ dataset for quick replies. */
export function suggestedQuestions(limit = 6): string[] {
  return faqs.slice(0, limit).map((f) => f.question);
}
