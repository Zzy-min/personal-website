import { onsiteMarkdownPosts } from '@/lib/content/generated-onsite-posts';
import { sourceData } from '@/lib/content/source';

// A site full-text essay and its original CSDN entry share one list entry.
const onsiteSources = new Set(onsiteMarkdownPosts.map((post) => post.sourceUrl));
export const posts = [
  ...onsiteMarkdownPosts,
  ...sourceData.posts.filter((post) => !onsiteSources.has(post.sourceUrl)),
];
export const featuredPosts = posts.filter((post) => post.featured);
export const onsitePosts = posts.filter((post) => Boolean(post.slug));
export const externalArchivePosts = posts.filter((post) => !post.slug);
