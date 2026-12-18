import { error } from '@sveltejs/kit';
import type { PageLoad } from './$types';

export const load: PageLoad = async ({ fetch, params }) => {
  const [res1, res2] = await Promise.all([
    fetch(`https://jsonplaceholder.typicode.com/posts/${params.id}`),
    fetch(`https://jsonplaceholder.typicode.com/posts/${params.id}/comments`),
  ]);
  if (!res1.ok && !res2.ok) {
    error(404, 'Không tìm thấy bài viết và comment');
  }
  return { post: await res1.json(), comments: await res2.json() };
};