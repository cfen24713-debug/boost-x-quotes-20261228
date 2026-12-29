// Entry program for the make.fun "Boost make.fun's newest posts on X" bounty.
// The entry itself is the four quote posts listed in POSTS.json; this program
// simply copies that list to the output directory and exits 0.

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const botDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Validate the post list before copying it out: 1-4 unique X status URLs.
let posts: unknown;
try {
  posts = JSON.parse(readFileSync(join(botDir, 'POSTS.json'), 'utf8')).posts;
} catch (err) {
  console.error(`could not read POSTS.json from ${botDir}: ${(err as Error).message}`);
  process.exit(1);
}
const statusUrl = /^https:\/\/x\.com\/[A-Za-z0-9_]+\/status\/\d+$/;
if (
  !Array.isArray(posts) ||
  posts.length < 1 ||
  posts.length > 4 ||
  new Set(posts).size !== posts.length ||
  !posts.every((p) => typeof p === 'string' && statusUrl.test(p))
) {
  console.error('POSTS.json must list 1-4 unique X status URLs');
  process.exit(1);
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'POSTS.json'), JSON.stringify({ posts }) + '\n');
console.log(`wrote ${posts.length} post URLs to ${join(outputDir, 'POSTS.json')}`);
