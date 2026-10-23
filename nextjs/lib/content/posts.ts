import { sourceData } from '@/lib/content/source';
import { onsiteSummaries } from '@/lib/content/summaries';

// A site summary and its original article share one list entry.
const summarizedSources = new Set(onsiteSummaries.map((post) => post.sourceUrl));
export const posts = [...onsiteSummaries, ...sourceData.posts.filter((post) => !summarizedSources.has(post.sourceUrl))];
export const featuredPosts = posts.filter((post) => post.featured);
