import { test, expect } from '@playwright/test';

// Track pages at /tracks/<track>/ are generated from the sidebar tree, so the
// sections and lessons they list must match the menu, and every lesson link must
// open a real lesson. AI Foundations also carries its preview video.

test('AI Foundations track page: video, seven phases, every lesson, start button', async ({ page, request }) => {
	await page.goto('/tracks/ai-foundations/');
	await expect(page.locator('h1')).toHaveText('AI Foundations');

	// The video plays from our own storage with captions and a poster from this site.
	const video = page.locator('.trk-video video');
	await expect(video).toHaveCount(1);
	const src = await video.locator('source').getAttribute('src');
	expect(src).toMatch(/\/videos(-local)?\/(tracks\/)?ai-foundations-preview-v\d+\.mp4$/);
	for (const attr of [await video.getAttribute('poster'), await video.locator('track').getAttribute('src')]) {
		expect(attr).toBeTruthy();
		expect((await request.get(attr!)).status()).toBe(200);
	}
	const vtt = await (await request.get((await video.locator('track').getAttribute('src'))!)).text();
	expect(vtt.startsWith('WEBVTT')).toBe(true);

	// Search engines get the video as schema.org VideoObject, and the same film links to YouTube.
	const ld = await page.locator('script[type="application/ld+json"]').allTextContents();
	const vo = ld.map((t) => JSON.parse(t)).find((d) => d['@type'] === 'VideoObject');
	expect(vo).toBeTruthy();
	expect(vo.contentUrl).toMatch(/^https:\/\/audio\.clawdemy\.org\/videos\/tracks\/ai-foundations-preview-v\d+\.mp4$/);
	expect(vo.thumbnailUrl).toBe('https://clawdemy.org/videos/tracks/ai-foundations-poster.jpg');
	expect(vo.duration).toMatch(/^PT\d+M\d+S$/);
	expect(vo.uploadDate).toMatch(/^\d{4}-\d{2}-\d{2}$/);
	await expect(page.locator('.trk-video figcaption a')).toHaveAttribute('href', /^https:\/\/www\.youtube\.com\/watch\?v=/);

	// Seven phases, in order, each with lessons.
	const kickers = await page.locator('.trk-section__kicker').allTextContents();
	expect(kickers).toEqual(['Phase 1', 'Phase 2', 'Phase 3', 'Phase 4', 'Phase 5', 'Phase 6', 'Phase 7']);

	// Every lesson link opens a lesson's brief (its first page) in this track, none twice, and the last opens.
	const hrefs = await page.locator('a.trk-lesson').evaluateAll((as) => as.map((a) => a.getAttribute('href')));
	expect(hrefs.length).toBeGreaterThan(30);
	expect(new Set(hrefs).size).toBe(hrefs.length);
	for (const h of hrefs) expect(h).toMatch(/^\/lessons\/ai-foundations\/[a-z0-9-]+\/brief\/$/);
	expect(hrefs.some((h) => h!.includes('coming-soon'))).toBe(false);
	const facts = await page.locator('.trk-facts').textContent();
	expect(facts).toContain(`${hrefs.length} lessons`);

	const start = page.locator('a.trk-start__cta').first();
	await expect(start).toHaveAttribute('href', '/lessons/ai-foundations/how-ai-reads-tokens/brief/');
	expect((await request.get(hrefs[hrefs.length - 1]!)).status()).toBe(200);

	// It has editorial copy and a video, so it is indexed.
	await expect(page.locator('meta[name="robots"][content*="noindex"]')).toHaveCount(0);
});

test('a track page without a video lists its lessons and is kept out of search', async ({ page }) => {
	// Getting Started (Track 1) is the one live track whose video waits for its product launch.
	await page.goto('/tracks/getting-started/');
	await expect(page.locator('.trk-video')).toHaveCount(0);
	expect(await page.locator('a.trk-lesson').count()).toBeGreaterThanOrEqual(3);
	await expect(page.locator('meta[name="robots"][content="noindex, follow"]')).toHaveCount(1);
});

test('theme pages and hand-written track hubs still have their own pages', async ({ page }) => {
	for (const [path, marker] of [
		['/tracks/foundations/', '.path-list'],
		['/tracks/ai-agent-teams/', '.hub-lessons'],
	] as const) {
		await page.goto(path);
		await expect(page.locator(marker)).toHaveCount(1);
		await expect(page.locator('.trk-lessons')).toHaveCount(0);
	}
});

test('the hand-written track hubs show their preview video too', async ({ page }) => {
	for (const slug of ['ai-agent-teams', 'engineering-agentic-systems']) {
		await page.goto(`/tracks/${slug}/`);
		await expect(page.locator('.trk-video video')).toHaveCount(1);
		await expect(page.locator('.trk-video video source')).toHaveAttribute('src', new RegExp(`${slug}-preview-v\\d+\\.mp4$`));
		await expect(page.locator('.trk-video video track[kind="captions"]')).toHaveAttribute('src', `/videos/tracks/${slug}.vtt`);
		const schemas = await page.locator('script[type="application/ld+json"]').allTextContents();
		expect(schemas.some((j) => JSON.parse(j)['@type'] === 'VideoObject')).toBe(true);
	}
});

test('every track in the sidebar opens with a link to its track page, and each one loads', async ({ page, request }) => {
	await page.goto('/lessons/ai-foundations/how-ai-reads-tokens/lesson/');
	const overview = page.locator('nav.sidebar a', { hasText: 'Track overview' });
	const hrefs = await overview.evaluateAll((as) => as.map((a) => a.getAttribute('href')));
	expect(hrefs.length).toBeGreaterThan(20);
	expect(hrefs).toContain('/tracks/ai-foundations/');
	expect(new Set(hrefs).size).toBe(hrefs.length);
	for (const h of hrefs) {
		expect(h).toMatch(/^\/tracks\/[a-z0-9-]+\/$/);
		expect((await request.get(h!)).status()).toBe(200);
	}
});

test('track cards on the All Tracks page and the homepage open the track page', async ({ page }) => {
	await page.goto('/tracks/');
	await expect(page.locator('a.track-list-by-number__link[href="/tracks/ai-foundations/"]')).toHaveCount(1);
	await expect(page.locator('a.track-list-by-number__link[href^="/lessons/"]')).toHaveCount(0);
	await page.goto('/');
	await expect(page.locator('a.wt-in[href="/tracks/ai-foundations/"]')).toHaveCount(1);
	await expect(page.locator('a.wt-in[href^="/lessons/"]')).toHaveCount(0);
});
