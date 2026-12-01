// Track preview videos and the track pages that show them.
//
// Plain JavaScript so astro.config.mjs can read it too: track pages without a
// video carry no editorial copy yet, so they are noindex and stay out of the
// sitemap, and the sitemap filter needs this list.
//
// Videos are self-hosted. The mp4 lives in the public R2 bucket behind
// audio.clawdemy.org (already allowed by media-src in public/_headers) and plays
// in a plain <video> element, so no third-party player, script or cookie loads.
// Captions (WebVTT) and the poster image ship with the site under
// public/videos/tracks/, because a cross-origin caption track needs CORS and the
// bucket allows only the production origin.
//
// The object key carries a version (-v7), so a re-cut gets a new key instead of
// fighting the CDN cache. During `astro dev` the page plays a local copy from
// public/videos-local/ (gitignored), so a preview never needs the upload.

export const VIDEO_BASE = 'https://audio.clawdemy.org/videos/tracks/';

/**
 * @typedef {object} TrackVideo
 * @property {string} file      mp4 object name in the bucket (and in public/videos-local/ for dev)
 * @property {string} poster    path of the poster image under public/
 * @property {string} captions  path of the WebVTT captions under public/
 * @property {number} seconds   running time, for the player's accessible label
 * @property {string} intro     one paragraph of editorial copy shown under the title
 * @property {string} uploaded  date the video first went live on clawdemy.org (YYYY-MM-DD), for the
 *                              page's VideoObject structured data
 * @property {string} [youtube] public YouTube address of the same film; set only once it is uploaded,
 *                              and the page then shows a "Watch on YouTube" link under the player
 */

/** @type {Record<string, TrackVideo>} */
export const TRACK_VIDEOS = {
	'ai-foundations': {
		file: 'ai-foundations-preview-v7.mp4',
		poster: '/videos/tracks/ai-foundations-poster.jpg',
		captions: '/videos/tracks/ai-foundations.vtt',
		seconds: 83,
		uploaded: '2026-11-28',
		youtube: 'https://www.youtube.com/watch?v=5QaINaYQlkc',
		intro:
			'How does an AI chatbot actually come up with its answers? This track explains it in plain language, one idea at a time: how a model reads text, how it works out which words belong together, how it is trained, how it learns to be helpful, how it is steered while it answers, how it reasons and uses tools, and how we judge it and where to be careful.',
	},
	'visual-math-linear-algebra': {
		file: 'visual-math-linear-algebra-preview-v1.mp4',
		poster: '/videos/tracks/visual-math-linear-algebra-poster.jpg',
		captions: '/videos/tracks/visual-math-linear-algebra.vtt',
		seconds: 70,
		uploaded: '2026-11-28',
		youtube: 'https://www.youtube.com/watch?v=UQQNWzTdo30',
		intro:
			'How can a matrix turn a square into a slanted shape? This track answers it with pictures instead of formulas: what a vector is, how a matrix moves the whole plane, what the determinant and the dot product measure, and why some vectors, the eigenvectors, stay on their own line.',
	},
	'visual-math-calculus': {
		file: 'visual-math-calculus-preview-v1.mp4',
		poster: '/videos/tracks/visual-math-calculus-poster.jpg',
		captions: '/videos/tracks/visual-math-calculus.vtt',
		seconds: 71,
		uploaded: '2026-11-29',
		youtube: 'https://www.youtube.com/watch?v=WBN5N1_feX4',
		intro:
			'How can cutting a circle into thin rings tell you its area? This track answers it with pictures instead of formulas: what a derivative is, the rules that make derivatives easy to work out, including the chain rule that neural networks use to work out how each weight affects the error, and how integrals add up thin slices and undo derivatives.',
	},
	'git-workflow': {
		file: 'git-workflow-preview-v1.mp4',
		poster: '/videos/tracks/git-workflow-poster.jpg',
		captions: '/videos/tracks/git-workflow.vtt',
		seconds: 84,
		uploaded: '2026-11-29',
		youtube: 'https://www.youtube.com/watch?v=ECDR2I3R93Y',
		intro:
			'How can several AI agents work on the same project at once without overwriting each other? This track builds the answer step by step: commits as snapshots you can revisit, branches and pull requests, the workflows real teams use, and finally worktrees and review habits for working alongside AI agents.',
	},
	'privacy-local-first': {
		file: 'privacy-local-first-preview-v1.mp4',
		poster: '/videos/tracks/privacy-local-first-poster.jpg',
		captions: '/videos/tracks/privacy-local-first.vtt',
		seconds: 58,
		uploaded: '2026-11-29',
		youtube: 'https://www.youtube.com/watch?v=O0rfSbsiZQk',
		intro:
			'When you click Send in a cloud AI tool, where do your words go? This short track helps you name what actually worries you, decide what you are protecting and from whom, and follow a prompt from your keyboard to the provider and back, so you can check what you share before you paste it.',
	},
	'statistics-and-probability': {
		file: 'statistics-and-probability-preview-v1.mp4',
		poster: '/videos/tracks/statistics-and-probability-poster.jpg',
		captions: '/videos/tracks/statistics-and-probability.vtt',
		seconds: 78,
		uploaded: '2026-12-01',
		youtube: 'https://www.youtube.com/watch?v=SYu9Sg6r7hg',
		intro:
			'Why does the average salary look so high, when most people earn less? This track teaches the math of uncertainty that machine learning runs on, in plain language: describing data by its center, spread and shape, the laws of chance and how Bayes\' theorem updates a belief when new evidence arrives, random variables and the bell curve, and how sure you can be that a result is not just luck.',
	},
	'classical-machine-learning': {
		file: 'classical-machine-learning-preview-v1.mp4',
		poster: '/videos/tracks/classical-machine-learning-poster.jpg',
		captions: '/videos/tracks/classical-machine-learning.vtt',
		seconds: 77,
		uploaded: '2026-12-01',
		youtube: 'https://www.youtube.com/watch?v=SlRc31teruI',
		intro:
			'A fraud detector gets 99 percent right. How could it miss every case of fraud? This track covers the machine learning methods that came before deep learning: fitting lines, decision trees and forests of trees that vote, finding groups in data that has no answers attached, and testing a model on data it has never seen so you can tell whether it is honestly any good.',
	},
	'neural-network-intuition': {
		file: 'neural-network-intuition-preview-v1.mp4',
		poster: '/videos/tracks/neural-network-intuition-poster.jpg',
		captions: '/videos/tracks/neural-network-intuition.vtt',
		seconds: 75,
		uploaded: '2026-12-01',
		youtube: 'https://www.youtube.com/watch?v=kEtgbaEc2Os',
		intro:
			'Why can\'t you just give a computer the rules for reading a handwritten 3? This track explains what a neural network is and how it learns, starting from one handwritten digit: how layers of neurons pass numbers forward, how one number scores how wrong the network is and training walks downhill to make it small, and how backpropagation works out how each weight affects the error.',
	},
};

/** Track pages that are indexed and listed in the sitemap: the ones with editorial copy. */
export const INDEXED_TRACK_PAGES = new Set(Object.keys(TRACK_VIDEOS));

/** Tracks that keep their own hand-written page under src/pages/tracks/. */
export const HAND_WRITTEN_TRACK_PAGES = new Set(['ai-agent-teams', 'engineering-agentic-systems']);
