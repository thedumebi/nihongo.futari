/**
 * Browser-safe shared library.
 *
 * Everything re-exported here is PURE — no filesystem, no env, no Node
 * built-ins — because the Vue client imports it for offline grading and
 * scheduling. `pino` deliberately is NOT here: it reads the env module, which
 * pulls in `node:path`, and bundling that breaks the browser build. Import the
 * logger from the package root (`@nihongo/shared`) on the server instead.
 */
export * from './api-errors.js'
export * from './clips/index.js'
export * from './corrections/index.js'
export * from './crossword/index.js'
export * from './email-content/index.js'
export * from './enrichment/index.js'
export * from './friends/index.js'
export * from './games/index.js'
export * from './grading/index.js'
export * from './grading/twins.js'
export * from './handwriting/index.js'
export * from './imagery/index.js'
export * from './ja/annotate/index.js'
export * from './ja/conjugation/index.js'
// Apart from the barrel above: the table reads the verb engine, so the engine cannot re-export it.
export * from './ja/conjugation/table.js'
export * from './ja/furigana/index.js'
export * from './ja/line-reading/index.js'
export * from './ja/pitch/index.js'
export * from './ja/prose/index.js'
export * from './ja/rendaku/index.js'
export * from './ja/romaji/index.js'
export * from './ja/script/index.js'
export * from './ja/spelling/index.js'
export * from './ja/tokenise/index.js'
export * from './leagues/index.js'
export * from './notifications/index.js'
export * from './onboarding/index.js'
export * from './pitch/index.js'
export * from './progress/index.js'
export * from './push/index.js'
export * from './recall/index.js'
export * from './series/index.js'
export * from './speak/index.js'
export * from './srs/index.js'
export * from './study/index.js'
