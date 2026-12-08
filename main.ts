// Boost-X entry program (Node 22, standard library only).
//
// The entry itself is the four X posts listed in POSTS.json: each one quotes
// a different @makefunai post, carries make.fun (or @makefunai) and the
// entrant's play code. The house reads POSTS.json from this repository and
// the posts' reposts, quotes and likes from X, so all this program has to
// do is hand the list over: it checks the list is well formed, copies it to
// the output folder, and exits 0. It never touches the network, so two runs
// always agree.
//
// Local run: mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const botDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const source = join(botDir, 'POSTS.json');

const parsed: unknown = JSON.parse(readFileSync(source, 'utf8'));
if (!parsed || typeof parsed !== 'object' || !Array.isArray((parsed as { posts?: unknown }).posts)) {
  console.error('POSTS.json must be an object with a "posts" array');
  process.exit(1);
}
const posts = (parsed as { posts: unknown[] }).posts;
if (posts.length < 1 || posts.length > 4) {
  console.error(`POSTS.json must list 1 to 4 posts, found ${posts.length}`);
  process.exit(1);
}
for (const post of posts) {
  if (typeof post !== 'string' || !/^https:\/\/(www\.|mobile\.)?(x\.com|twitter\.com)\/\w+\/status\/\d+$/.test(post)) {
    console.error(`not an X post address: ${String(post)}`);
    process.exit(1);
  }
}
if (new Set(posts).size !== posts.length) {
  console.error('POSTS.json lists the same post more than once');
  process.exit(1);
}

mkdirSync(outputDir, { recursive: true });
copyFileSync(source, join(outputDir, 'POSTS.json'));
console.log(`handed in ${posts.length} posts`);
