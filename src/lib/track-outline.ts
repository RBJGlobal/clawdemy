// One track's outline (its groups and lessons, in order), read from the same
// sidebar tree the site shows, so a track page can never disagree with the menu.
//
// In src/data/sidebar.mjs a track is a top-level group labelled "Track N: ...".
// Inside it, a lesson is a group whose items include a slug ending in /lesson.
// Any other group is a section (a phase or a block of lectures); its label may
// be two lines, "Phase 1\nHow models read text", which becomes kicker + title.
import { SIDEBAR } from '../data/sidebar.mjs';

export interface OutlineLesson {
	/** Lesson directory slug, e.g. how-ai-reads-tokens. */
	slug: string;
	/** Short label from the sidebar. */
	label: string;
}

export interface OutlineSection {
	/** Small top line, e.g. "Phase 1"; empty when the label is one line. */
	kicker: string;
	/** Section title, e.g. "How models read text". */
	title: string;
	lessons: OutlineLesson[];
}

interface SidebarItem {
	label?: string;
	slug?: string;
	items?: SidebarItem[];
}

const LESSON_SLUG = /^lessons\/([^/]+)\/([^/]+)\/lesson$/;

function lessonOf(item: SidebarItem, trackSlug: string): OutlineLesson | null {
	for (const child of item.items ?? []) {
		const m = child.slug?.match(LESSON_SLUG);
		if (m && m[1] === trackSlug) return { slug: m[2], label: item.label ?? m[2] };
	}
	return null;
}

function collectLessons(items: SidebarItem[], trackSlug: string, out: OutlineLesson[]): void {
	for (const item of items) {
		const lesson = lessonOf(item, trackSlug);
		if (lesson) out.push(lesson);
		else if (item.items) collectLessons(item.items, trackSlug, out);
	}
}

/**
 * Sections of one track, in sidebar order. Lessons that sit directly under the
 * track (no section) are gathered into one untitled section. Placeholder pages
 * such as Track 5's "coming soon" have no /lesson child and so never appear.
 */
export function trackOutline(trackId: number, trackSlug: string): OutlineSection[] {
	const group = (SIDEBAR as SidebarItem[]).find((g) =>
		new RegExp(`^Track ${trackId}:`).test(g.label ?? ''),
	);
	if (!group) throw new Error(`[track-outline] no sidebar group for Track ${trackId}`);

	const sections: OutlineSection[] = [];
	let loose: OutlineSection | null = null;
	for (const item of group.items ?? []) {
		const lesson = lessonOf(item, trackSlug);
		if (lesson) {
			if (!loose) {
				loose = { kicker: '', title: '', lessons: [] };
				sections.push(loose);
			}
			loose.lessons.push(lesson);
			continue;
		}
		if (!item.items) continue;
		const lessons: OutlineLesson[] = [];
		collectLessons(item.items, trackSlug, lessons);
		if (lessons.length === 0) continue;
		const [first, ...rest] = (item.label ?? '').split('\n');
		sections.push(
			rest.length > 0
				? { kicker: first.trim(), title: rest.join(' ').trim(), lessons }
				: { kicker: '', title: first.trim(), lessons },
		);
		loose = null;
	}
	return sections;
}
