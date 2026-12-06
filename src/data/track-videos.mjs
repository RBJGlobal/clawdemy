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
	'intro-to-deep-learning': {
		file: 'intro-to-deep-learning-preview-v1.mp4',
		poster: '/videos/tracks/intro-to-deep-learning-poster.jpg',
		captions: '/videos/tracks/intro-to-deep-learning.vtt',
		seconds: 78,
		uploaded: '2026-12-06',
		youtube: 'https://www.youtube.com/watch?v=774EaZfFrAY',
		intro:
			'How does a computer find the edges in a photo, when all it has is numbers? This track is a first tour of deep learning in plain language: what networks with many layers add, why sequences need memory and how attention and transformers work, how machines see and how they learn to generate images, learning by trial and reward, and where deep learning breaks.',
	},
	'build-nns-from-scratch': {
		file: 'build-nns-from-scratch-preview-v1.mp4',
		poster: '/videos/tracks/build-nns-from-scratch-poster.jpg',
		captions: '/videos/tracks/build-nns-from-scratch.vtt',
		seconds: 72,
		uploaded: '2026-12-06',
		youtube: 'https://www.youtube.com/watch?v=g6rZ-XEDKus',
		intro:
			'Why can a chatbot struggle to count the letter R in strawberry? This track builds a small language model piece by piece, in plain language: first an engine that computes gradients and trains a neural net, then a series of language models from the simplest bigram model upward, and finally self-attention, a full transformer and the tokenizer that feeds it text.',
	},
	'practical-transformers': {
		file: 'practical-transformers-preview-v1.mp4',
		poster: '/videos/tracks/practical-transformers-poster.jpg',
		captions: '/videos/tracks/practical-transformers.vtt',
		seconds: 83,
		uploaded: '2026-12-06',
		youtube: 'https://www.youtube.com/watch?v=Uhiv_9ga2t4',
		intro:
			'How much code does it take to tell a happy sentence from an angry one? This track teaches you to use ready-made transformer models with the Hugging Face libraries, with short Python examples you can run yourself: run a model in a few lines, fine-tune it on your own data, work with datasets and tokenizers, then build and share a demo people can try.',
	},
	'build-an-llm-from-scratch': {
		file: 'build-an-llm-from-scratch-preview-v1.mp4',
		poster: '/videos/tracks/build-an-llm-from-scratch-poster.jpg',
		captions: '/videos/tracks/build-an-llm-from-scratch.vtt',
		seconds: 78,
		uploaded: '2026-12-06',
		youtube: 'https://www.youtube.com/watch?v=AP5GxIL3Ggk',
		intro:
			'How does a text predictor become an assistant? This track follows every step of building a large language model, in plain language: the tokenizer and the architecture, the hardware and the tricks that make training and answering fast, then scaling laws, evaluation, the data a model learns from, and the training that turns it into an assistant.',
	},
	'computer-vision': {
		file: 'computer-vision-preview-v1.mp4',
		poster: '/videos/tracks/computer-vision-poster.jpg',
		captions: '/videos/tracks/computer-vision.vtt',
		seconds: 79,
		uploaded: '2026-12-06',
		youtube: 'https://www.youtube.com/watch?v=kZV7s6ghIes',
		intro:
			'If photos are flat, how can a computer judge distance? This track explains how machines see, in plain language: from a grid of pixel numbers to the networks that recognize what is in an image, then finding and outlining objects, understanding video, judging depth in 3D, making new images, and connecting what a machine sees to language.',
	},
	'reinforcement-learning-foundations': {
		file: 'reinforcement-learning-foundations-preview-v1.mp4',
		poster: '/videos/tracks/reinforcement-learning-foundations-poster.jpg',
		captions: '/videos/tracks/reinforcement-learning-foundations.vtt',
		seconds: 81,
		uploaded: '2026-12-06',
		youtube: 'https://www.youtube.com/watch?v=w_rDv_tZij8',
		intro:
			'Should you always pick what has worked best so far? This track explains how a program can improve from rewards alone, with no one telling it the right move: how the problem is set up, how to plan when the rules are known, how to learn from experience when they are not, and how these ideas scale up to modern methods.',
	},
	'deep-reinforcement-learning': {
		file: 'deep-reinforcement-learning-preview-v1.mp4',
		poster: '/videos/tracks/deep-reinforcement-learning-poster.jpg',
		captions: '/videos/tracks/deep-reinforcement-learning.vtt',
		seconds: 80,
		uploaded: '2026-12-06',
		youtube: 'https://www.youtube.com/watch?v=1xHP-4hhCAg',
		intro:
			'How can a program learn to play a video game from just the screen and the score? This track explains how neural networks learn from rewards, from game-playing agents to how chatbots are trained on human preferences. It builds on the neural network tracks and uses some calculus and probability, worked through step by step.',
	},
	'generative-models-and-diffusion': {
		file: 'generative-models-and-diffusion-preview-v1.mp4',
		poster: '/videos/tracks/generative-models-and-diffusion-poster.jpg',
		captions: '/videos/tracks/generative-models-and-diffusion.vtt',
		seconds: 81,
		uploaded: '2026-12-06',
		youtube: 'https://www.youtube.com/watch?v=E8O03BZhX5M',
		intro:
			'How can a computer make a brand new picture out of random noise? This advanced track explains how image generators work, from the first ideas to diffusion models, with some math: the four main families of generative models, how each one learns, how to judge the results, and how to tell which approach a new system uses.',
	},
	'ai-agents-and-tool-use': {
		file: 'ai-agents-and-tool-use-preview-v1.mp4',
		poster: '/videos/tracks/ai-agents-and-tool-use-poster.jpg',
		captions: '/videos/tracks/ai-agents-and-tool-use.vtt',
		seconds: 78,
		uploaded: '2026-12-06',
		youtube: 'https://www.youtube.com/watch?v=Kniel-_ZxYA',
		intro:
			'How can a chatbot that cannot look anything up tell you tomorrow\'s weather? This track explains how AI agents work, in plain language: a model in a loop that uses tools, remembers, plans and checks its own work, how several agents work together, and how to build agents people can trust and keep them safe from attack.',
	},
	'llm-ops-and-production': {
		file: 'llm-ops-and-production-preview-v1.mp4',
		poster: '/videos/tracks/llm-ops-and-production-poster.jpg',
		captions: '/videos/tracks/llm-ops-and-production.vtt',
		seconds: 72,
		uploaded: '2026-12-06',
		youtube: 'https://www.youtube.com/watch?v=vbwPoI0P07E',
		intro:
			'How do you know a chatbot is still giving good answers a week after launch? This track shows how to ship and run an app built on a language model, in plain language with a few short Python examples: a first app and its limits, connecting your own documents and tools, testing, logging and cost checks, and where the field is heading.',
	},
	'building-with-claude': {
		file: 'building-with-claude-preview-v1.mp4',
		poster: '/videos/tracks/building-with-claude-poster.jpg',
		captions: '/videos/tracks/building-with-claude.vtt',
		seconds: 75,
		uploaded: '2026-12-06',
		youtube: 'https://www.youtube.com/watch?v=JqvoDhwKpQA',
		intro:
			'When your app talks to Claude, how does Claude remember the earlier messages? This track teaches you to build real applications on the Claude API, with short Python examples: your first call and the Messages API, tool use and Model Context Protocol, prompt caching, agent loops and subagents, and a checklist for shipping your app.',
	},
	'ai-safety-and-alignment': {
		file: 'ai-safety-and-alignment-preview-v1.mp4',
		poster: '/videos/tracks/ai-safety-and-alignment-poster.jpg',
		captions: '/videos/tracks/ai-safety-and-alignment.vtt',
		seconds: 75,
		uploaded: '2026-12-06',
		youtube: 'https://www.youtube.com/watch?v=NsBimVlzgIs',
		intro:
			'Why would a boat-racing program that scores points spin in circles? This track teaches the working vocabulary of AI safety and alignment, in plain language: the kinds of risk, how systems fail or chase the wrong goal, the safety tools borrowed from engineering, and how ethics and rules fit in.',
	},
	'multimodal-ai': {
		file: 'multimodal-ai-preview-v1.mp4',
		poster: '/videos/tracks/multimodal-ai-poster.jpg',
		captions: '/videos/tracks/multimodal-ai.vtt',
		seconds: 82,
		uploaded: '2026-12-06',
		youtube: 'https://www.youtube.com/watch?v=AV6B1o8xYrA',
		intro:
			'How does a model built for words take in a photo? This track explains how one model works with text, images, sound and video, in plain language: what multimodal AI is, how language models grew into models that take in pictures and sound, how images and video are generated, and where these models are heading.',
	},
	'ai-agent-teams': {
		file: 'ai-agent-teams-preview-v1.mp4',
		poster: '/videos/tracks/ai-agent-teams-poster.jpg',
		captions: '/videos/tracks/ai-agent-teams.vtt',
		seconds: 72,
		uploaded: '2026-12-06',
		youtube: 'https://www.youtube.com/watch?v=4-x4yGpsBsE',
		intro:
			'Why build a team of agents, when one model could do the whole job? This track looks inside a real, open-source multi-agent AI system and shows, in plain language, how its agents gather evidence, argue opposite sides, plan, check each other\'s work and decide, and how the whole team runs as one system.',
	},
	'engineering-agentic-systems': {
		file: 'engineering-agentic-systems-preview-v1.mp4',
		poster: '/videos/tracks/engineering-agentic-systems-poster.jpg',
		captions: '/videos/tracks/engineering-agentic-systems.vtt',
		seconds: 73,
		uploaded: '2026-12-06',
		youtube: 'https://www.youtube.com/watch?v=HlC1VMYKm2Y',
		intro:
			'Will an agent follow a rule every time you tell it to? This track teaches you to design agent systems a team can trust, in plain language. It opens with no code, then works through team standards, structured output, tools, orchestration, human review and running agents unattended, and ends with a small working system of your own.',
	},
	'generative-ai-in-the-real-world': {
		file: 'generative-ai-in-the-real-world-preview-v1.mp4',
		poster: '/videos/tracks/generative-ai-in-the-real-world-poster.jpg',
		captions: '/videos/tracks/generative-ai-in-the-real-world.vtt',
		seconds: 67,
		uploaded: '2026-12-06',
		youtube: 'https://www.youtube.com/watch?v=popjk41yuoU',
		intro:
			'How do you decide which tasks to hand to a chat assistant? This track is for beginners and needs no technical background. It teaches you to use generative AI tools well, from asking a good question to deciding whether AI should do a task at all, and to judge what these tools mean for the world around you, including how to tell a mistake from a lie.',
	},
};

/** Track pages that are indexed and listed in the sitemap: the ones with editorial copy. */
export const INDEXED_TRACK_PAGES = new Set(Object.keys(TRACK_VIDEOS));

/** Tracks that keep their own hand-written page under src/pages/tracks/. */
export const HAND_WRITTEN_TRACK_PAGES = new Set(['ai-agent-teams', 'engineering-agentic-systems']);
