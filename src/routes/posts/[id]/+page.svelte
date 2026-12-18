<script lang="ts">
  import type { PageProps } from './$types';

  let { data }: PageProps = $props();
</script>

<a href="/posts">← Quay lại</a>
<h1>{data.post.title}</h1>
<p>{data.post.body}</p>

<h2>comments</h2>
<div>
  {#each data.comments as comment (comment.id)}
    <p>User: {comment.email}</p>
    <i>{comment.body}</i>
  {/each}
</div>
