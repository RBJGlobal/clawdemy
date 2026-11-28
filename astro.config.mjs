// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import rehypeExternalLinks from 'rehype-external-links';
import remarkGfm from 'remark-gfm';
import { execSync } from 'node:child_process';
import { SIDEBAR } from './src/data/sidebar.mjs';
import { INDEXED_TRACK_PAGES, HAND_WRITTEN_TRACK_PAGES } from './src/data/track-videos.mjs';

// Track pages without editorial copy yet are noindex (see src/data/track-videos.mjs),
// so they stay out of the sitemap too. Theme pages (/tracks/<theme>/) are not track
// slugs and are unaffected; the hand-written hubs are not generated from this list.
const TRACK_PAGE = /\/tracks\/([a-z0-9-]+)\/?$/;
// Mirrors ThemeKey in src/data/tracks.ts (a .ts module this config cannot import).
const THEME_KEYS = new Set(['foundations', 'nn-dl', 'transformers', 'production', 'specialized', 'product']);
/** @param {string} page absolute page URL from the sitemap */
function isUnindexedTrackPage(page) {
	const m = new URL(page).pathname.match(TRACK_PAGE);
	if (!m || THEME_KEYS.has(m[1]) || HAND_WRITTEN_TRACK_PAGES.has(m[1])) return false;
	return !INDEXED_TRACK_PAGES.has(m[1]);
}

// Sitemap lastmod, per page, from the content's real last-commit date.
//
// WHY NOT BUILD TIME. Stamping every URL with the build timestamp tells Google
// all 939 pages changed on every deploy, which is false. Google learns to
// distrust the signal and ignores lastmod entirely, which is worse than having
// none (SEO Specialist's constraint, 2026-10-26). So this reads the actual last
// commit that touched each artifact's source file.
//
// WHY IT MAY RETURN NULL. A shallow clone (common on CI) has one commit, so
// every file would resolve to the same date: build time wearing a disguise.
// Rather than emit a date we cannot stand behind, we emit NO lastmod. Omitting
// is the status quo and is safe; lying is not.
//
// Dates the artifact's .mdx source, so ANY commit touching that file moves
// lastmod, including a frontmatter cacheVersion bump. What does NOT move it are
// the out-of-repo artifacts: the MP3 in R2 and the read-along timing JSON. That
// is the right boundary, since those do not change the indexable page.
function buildContentModifiedMap() {
	try {
		const shallow = execSync('git rev-parse --is-shallow-repository', {
			encoding: 'utf-8',
			stdio: ['ignore', 'pipe', 'ignore'],
		}).trim();
		if (shallow !== 'false') return null;

		const log = execSync(
			'git log --no-merges --pretty=format:%cI --name-only -- src/content src/pages',
			{ encoding: 'utf-8', maxBuffer: 256 * 1024 * 1024, stdio: ['ignore', 'pipe', 'ignore'] },
		);

		const map = new Map();
		let date = null;
		for (const line of log.split('\n')) {
			const trimmed = line.trim();
			if (!trimmed) continue;
			if (/^\d{4}-\d{2}-\d{2}T/.test(trimmed)) {
				date = trimmed;
				continue;
			}
			// git lists newest commits first, so the first date we see for a path
			// is its most recent change.
			if (date && !map.has(trimmed)) map.set(trimmed, date);
		}
		return map.size > 0 ? map : null;
	} catch {
		return null;
	}
}

const CONTENT_MODIFIED = buildContentModifiedMap();

/**
 * Maps a lesson-artifact URL back to the .mdx that produced it.
 *
 * @param {string} url Absolute URL of a built page, as the sitemap emits it.
 * @returns {string | null} Repo-relative .mdx path, or null when the URL is not
 *   a lesson artifact (or the tree is a shallow clone, where there is no map).
 */
function lessonSourceForUrl(url) {
	let pathname;
	try {
		pathname = new URL(url).pathname;
	} catch {
		return null;
	}
	const match = pathname.match(/^\/lessons\/([^/]+)\/([^/]+)\/([^/]+)\/?$/);
	if (!match) return null;
	return `src/content/docs/lessons/${match[1]}/${match[2]}/${match[3]}.mdx`;
}

// https://astro.build/config
export default defineConfig({
	site: 'https://clawdemy.org',
	markdown: {
		/*
		 * GitHub Flavored Markdown, registered EXPLICITLY.
		 *
		 * This is not belt-and-braces. Astro 6.4 deprecated `markdown.gfm` by
		 * dropping its schema default (`z.boolean().default(...)` became
		 * `z.boolean().optional()`), so the resolved config now carries
		 * `gfm: undefined`.
		 *
		 * For .md that is harmless: @astrojs/markdown-remark falls back to its
		 * own `markdownConfigDefaults`, where gfm is still true. But
		 * @astrojs/mdx reads the Astro config value directly
		 * (`gfm: options.gfm ?? defaults.gfm`) and then gates the plugin on it
		 * (`if (mdxOptions.gfm)`). Undefined is falsy, so remark-gfm was never
		 * added for .mdx at all. Every file we publish is .mdx.
		 *
		 * The visible cost while it was off: 1,244 table separator rows and
		 * 7,512 table rows across 362 files rendered as literal pipes and
		 * dashes in a paragraph, worst on cheatsheets, plus 49 task-list items.
		 *
		 * Registering the plugin here instead of setting `gfm: true` is
		 * deliberate: the flag is deprecated and will be removed, which would
		 * silently break tables a second time. A plugin in this array cannot be
		 * deprecated out from under us. There are zero .md files in
		 * src/content, so nothing receives remark-gfm twice; if a .md is ever
		 * added, set `gfm: false` here so this stays the only registration.
		 *
		 * Gated by tests/gfm.spec.ts, which asserts against the built page that
		 * a known table renders as a <table> and that no page serves a literal
		 * separator row. It broke silently because nothing checked.
		 */
		remarkPlugins: [remarkGfm],

		// Every external link in MDX content gets target=_blank + secure rel attrs.
		// Required for security per Doc/lesson-framework.md done-criteria; protects
		// against tabnabbing and unwanted referrer leakage.
		// Starlight's social/header links use rel="me" (microformats) and are
		// emitted by component code, not markdown — they bypass this plugin
		// correctly.
		rehypePlugins: [
			[
				rehypeExternalLinks,
				{
					target: '_blank',
					rel: ['noopener', 'noreferrer'],
				},
			],
		],
	},
	vite: {
		plugins: [tailwindcss()],
		ssr: {
			noExternal: ['@astrojs/starlight-tailwind'],
		},
	},
	integrations: [
		// Sitemap with utility pages excluded (RBJ Global family rule: legal +
		// utility pages get noindex,follow AND are omitted from sitemap; footer
		// links remain). Starlight registers @astrojs/sitemap internally; this
		// explicit registration runs after Starlight's build:done hook so its
		// filter is the one that lands on disk. Utility pages also carry noindex
		// meta in their frontmatter head: block; sitemap exclusion is hygiene,
		// noindex is enforcement.
		sitemap({
			// Noindex lesson-artifact types (summary / practice / references)
				// carry robots=noindex,follow (see src/components/Head.astro), so
				// they must NOT appear in the sitemap: a noindexed URL in the
				// sitemap makes Google flag "Submitted URL marked 'noindex'" in
				// Coverage. Same hygiene rule as the legal/utility pages below
				// (noindex => omit from sitemap). The indexed artifacts
				// (lesson / brief / cheatsheet) stay in. GSD-flagged 2026-06-27.
				// Every /legal/ page, /legal/licensing/ included, is noindex and
				// excluded from the sitemap. Licensing was an indexable exception
				// until 2026-11-12; the founder reversed it so a search for
				// Clawdemy lands on lessons, not policy pages.
				// The Track 5 "Coming soon" placeholder is noindex too (SEO
				// Specialist 2026-11-11), so it is omitted here.
				filter: (page) =>
					!/\/(summary|practice|references)\/?$/.test(page) &&
					!page.includes('/lessons/ai-foundations/coming-soon/') &&
					!page.includes('/legal/') &&
					!page.includes('/trust/') &&
					!isUnindexedTrackPage(page),
			// lastmod per lesson artifact, from its source file's last commit.
			// Pages we cannot date (hubs, legal) get no lastmod rather than a
			// guess. See buildContentModifiedMap above for why never build time.
			serialize: (item) => {
				if (!CONTENT_MODIFIED) return item;
				const source = lessonSourceForUrl(item.url);
				if (!source) return item;
				const modified = CONTENT_MODIFIED.get(source);
				if (modified) item.lastmod = modified;
				return item;
			},
		}),
		starlight({
			title: 'Clawdemy',
			description:
				'Free AI literacy for everyday users. From zero to autonomous, one lesson at a time.',
			// Brand wordmark replaces the plain-text title (brand-integration spec
			// 2026-06-07). Light/dark variants; sizing in src/styles/global.css.
			logo: {
				light: './src/assets/brand/Clawdemy-wordmark-color.png',
				dark: './src/assets/brand/Clawdemy-wordmark-color-white.png',
				replacesTitle: true,
			},
			customCss: ['./src/styles/global.css'],
			social: [
				{
					icon: 'rss',
					label: 'Podcast feed (RSS)',
					href: '/podcast/feed.xml',
				},
				{
					icon: 'github',
					label: 'GitHub',
					href: 'https://github.com/RBJGlobal/clawdemy',
				},
			],
			// Sidebar grows as lessons land. Each lesson is a directory under
			// src/content/docs/lessons/<track>/<slug>/ with six artifact files.
			// Sidebar entries are explicit per-lesson for now; Phase 2 (Authoring DX)
			// may switch to autogenerate. The tree itself lives in src/data/sidebar.mjs.
			sidebar: SIDEBAR,
			components: {
				// Makes LIGHT the first-visit default (founder, 2026-11-07).
				// Starlight's own provider falls back to dark unless the OS asks
				// for light. This override branches on localStorage returning
				// null (never chose) versus '' (chose Auto), which is the only
				// way to change the default without breaking Auto. Full
				// reasoning is in the component.
				// These two are ONE change and must stay in sync. Stock ThemeSelect
				// re-applies the theme and rewrites storage on every page load,
				// so overriding the provider alone does nothing. See the comment
				// block in ThemeSelect.astro.
				// Full-bleed canvas for the marketing routes (homepage today,
				// /tracks/ next). Stock caps its container at 45rem, which is what
				// made the homepage read as a document. This override REPRODUCES the
				// stock CSS, because overriding a component stops its own <style>
				// from shipping; re-diff it on a Starlight upgrade.
				// The homepage hero. Starlight renders its own PageTitle when a page
				// has no hero, so the marketing hero had to be an override rather than
				// a component in the page body, which would have put a second h1 on
				// the homepage. The stock markup AND the stock styles are reproduced
				// inside it for every other hero page; re-diff on a Starlight upgrade.
				Hero: './src/components/overrides/Hero.astro',
				ContentPanel: './src/components/overrides/ContentPanel.astro',
				ThemeProvider: './src/components/overrides/ThemeProvider.astro',
				ThemeSelect: './src/components/overrides/ThemeSelect.astro',
				// Adds og:image and twitter:image to every page; Starlight 0.38
				// already emits the rest of the OG / Twitter Card meta automatically.
				Head: './src/components/Head.astro',
				// Adds a legal-links row + parent-company line under Starlight's
				// default footer (edit-link / last-updated / pagination stay).
				Footer: './src/components/Footer.astro',
				// Adds a persistent site nav (Mission / Tracks / Podcast / Trust) to
				// the header so orientation pages are reachable from the homepage,
				// which renders no sidebar (founder, 2026-07-07).
				Header: './src/components/Header.astro',
				// Adds an auto-detected acronym glossary under the right-rail
				// table of contents. See src/components/overrides/PageSidebar.astro
				// + src/data/acronyms.ts.
				PageSidebar: './src/components/overrides/PageSidebar.astro',
			},
			// Pagefind index built at build time via package.json build script.
			// Starlight surfaces it as the search UI.
			pagefind: true,
			// editLink intentionally disabled in Phase 1.
			// Community contributions open in Phase 11 (Doc/roadmap.md);
			// re-enable then with a defined PR-triage process. Inviting
			// PRs before we can handle them well creates noise for the
			// non-technical primary reader (Doc/strategy.md §1).
			lastUpdated: true,
			favicon: '/favicon-32.png',
		}),
	],
});
