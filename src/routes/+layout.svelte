<script lang="ts">
  import favicon from '#lib/assets/favicon.svg';
  import { theme } from '#lib/theme.svelte.ts';
  import type { LayoutProps } from './$types';

  let { children }: LayoutProps = $props();

  $effect(() => {
    document.documentElement.dataset.theme = theme.current;
  });
</script>

<svelte:head>
  <link rel="icon" href={favicon} />
</svelte:head>

<nav>
  <a href="/">Trang chủ</a>
  <a href="/todos">Việc cần làm</a>
  <a href="/about">Giới thiệu</a>
  <a href="/posts">Bài viết</a>
  <a href="/guestbook">Lưu bút</a>
  <button onclick={() => theme.toggle()}>
    Chế độ: {theme.current === 'light' ? 'Sáng' : 'Tối'}
  </button>
</nav>

<main>
  {@render children()}
</main>

<style>
  :global(html[data-theme='dark']) {
    background: #1a1a1a;
    color: #eee;
  }
  nav {
    display: flex;
    gap: 1rem;
    padding: 1rem;
    border-bottom: 1px solid #ddd;
  }
  main {
    padding: 1rem;
  }
</style>
