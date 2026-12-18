import type { PageLoad } from './$types';

interface Post {
  id: number;
  title: string;
  body: string;
}

export const load: PageLoad = async ({ fetch }) => {
  const res = await fetch('https://jsonplaceholder.typicode.com/posts?_limit=10');
  const posts: Post[] = await res.json();
  return { posts };
};
