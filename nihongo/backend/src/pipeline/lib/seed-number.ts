/**
 * The number the next seed file takes: one past the highest numbered seed of
 * any kind. Counting only .sql once wrote 208-grammar-furigana.sql beside
 * 208-grammar-n2-quiz.seed.ts, and seed_history runs seeds in name order.
 */
export function nextSeedNumber(files: readonly string[]): string {
  const numbers = files.filter(f => /^\d{3}-/.test(f)).map(f => Number.parseInt(f.slice(0, 3), 10))
  return String(Math.max(0, ...numbers) + 1).padStart(3, '0')
}
