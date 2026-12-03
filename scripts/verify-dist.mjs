import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const distDir = path.join(root, 'dist');

function assertExists(relPath) {
  const full = path.join(distDir, relPath);
  if (!fs.existsSync(full)) {
    throw new Error(`Missing expected build artifact: dist/${relPath}`);
  }
}

const coreRoutes = [
  'index.html',
  'me/index.html',
  'projects/index.html',
  'blog/index.html',
  '404.html',
  'rss.xml',
  'sitemap-index.xml',
  'robots.txt',
  'og/default.png',
];

for (const route of coreRoutes) {
  assertExists(route);
}

const projectsDir = path.join(root, 'src/data/projects');
const projectSlugs = fs
  .readdirSync(projectsDir)
  .filter((f) => f.endsWith('.ts'))
  .map((f) => f.replace(/\.ts$/, ''));

for (const slug of projectSlugs) {
  assertExists(`projects/${slug}/index.html`);
  assertExists(`og/projects/${slug}.png`);
}

const essaysDir = path.join(root, 'src/content/essays');
const essayFiles = fs.readdirSync(essaysDir).filter((f) => f.endsWith('.md'));
let publishedEssays = 0;

for (const file of essayFiles) {
  const raw = fs.readFileSync(path.join(essaysDir, file), 'utf8');
  const isDraft = /^draft:\s*true\b/m.test(raw);
  if (isDraft) continue;

  publishedEssays += 1;
  const slug = file.replace(/\.md$/, '');
  assertExists(`blog/${slug}/index.html`);
  assertExists(`og/${slug}.png`);
}

console.log(
  `Verified dist/: ${coreRoutes.length} core routes, ${projectSlugs.length} projects, ${publishedEssays} published essays.`,
);
