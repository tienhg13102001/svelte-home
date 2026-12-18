<script lang="ts">
  import { enhance } from '$app/forms';
  import type { PageProps } from './$types';

  let { data, form }: PageProps = $props();
</script>

<h1>Sổ lưu bút</h1>

<form method="POST" use:enhance action="?/add">
  <input name="name" placeholder="Tên của bạn" value={form?.name ?? ''} />
  <textarea name="message" placeholder="Lời nhắn..." value={form?.message ?? ''} maxlength="200"></textarea>
  <button>Gửi</button>

  {#if form?.error}
    <p class="error">{form.error}</p>
  {/if}
</form>

<ul>
  {#each data.entries as entry (entry.id)}
    <li>
      <strong>{entry.name}</strong>: {entry.message}
      <form method="POST" action="?/remove" use:enhance style="display: inline">
        <input type="hidden" name="id" value={entry.id} />
        <button>Xóa</button>
      </form>
    </li>
  {/each}
</ul>

<style>
  .error {
    color: crimson;
  }
</style>
