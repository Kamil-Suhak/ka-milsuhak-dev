import {getCollection, type CollectionEntry} from 'astro:content';

export type EssayCollectionEntry = CollectionEntry<'essays'>;
export type EssayTopic = EssayCollectionEntry['data']['topic'];

export const ESSAY_TOPICS: Array<'All' | EssayTopic> = ['All', 'Systems', 'Craft', 'Notes'];

export function formatIsoDate(date: Date): string {
  return date.toISOString().slice(0, 10);
}

export async function getSortedEssays(): Promise<EssayCollectionEntry[]> {
  const entries = await getCollection('essays', ({data}) => !data.draft);
  return entries.sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}
