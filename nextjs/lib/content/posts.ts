import { sourceData, type Post } from '@/lib/content/source';

const seen = new Set<string>();
export const posts: Post[] = sourceData.posts.filter((post) => {
  if (seen.has(post.sourceUrl)) return false;
  seen.add(post.sourceUrl);
  return true;
});

export const featuredPosts = posts.filter((post) => post.featured);
