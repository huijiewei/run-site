import { getCollection, type CollectionEntry } from "astro:content";

export type BlogPost = CollectionEntry<"blog">;
export type Collection = CollectionEntry<"collections">;

export async function getPosts(): Promise<BlogPost[]> {
  const posts = await getCollection("blog", ({ data }) => !data.draft);

  return posts.sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}

export async function getCollections(): Promise<Collection[]> {
  const collections = await getCollection("collections");

  return collections.sort(
    (a, b) =>
      Number(b.data.featured) - Number(a.data.featured) ||
      b.data.date.getTime() - a.data.date.getTime(),
  );
}

export async function getFeaturedPost(): Promise<BlogPost | undefined> {
  const posts = await getPosts();

  return posts.find((post) => post.data.featured) ?? posts[0];
}

export async function getPostNeighbours(
  post: BlogPost,
): Promise<{ prev?: BlogPost; next?: BlogPost }> {
  const posts = await getPosts();
  const index = posts.findIndex((item) => item.id === post.id);

  return {
    prev: index === -1 ? undefined : posts[index + 1],
    next: index > 0 ? posts[index - 1] : undefined,
  };
}

export async function getRelatedPosts(post: BlogPost, limit = 3): Promise<BlogPost[]> {
  const posts = await getPosts();

  return posts
    .filter((item) => item.id !== post.id)
    .map((item) => {
      const sharedTags = item.data.tags.filter((tag) => post.data.tags.includes(tag)).length;
      const sameCategory = item.data.category === post.data.category ? 2 : 0;

      return { item, score: sharedTags * 3 + sameCategory };
    })
    .filter(({ score }) => score > 0)
    .sort((a, b) => b.score - a.score || b.item.data.date.getTime() - a.item.data.date.getTime())
    .slice(0, limit)
    .map(({ item }) => item);
}
