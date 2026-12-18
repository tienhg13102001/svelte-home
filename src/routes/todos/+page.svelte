<script lang="ts">
  import { onMount } from 'svelte';

  interface Todo {
    id: number;
    text: string;
    done: boolean;
  }

  const KEY = 'todos';

  let todos = $state<Todo[]>([]);
  let newText = $state('');
  let loaded = false;

  let remaining = $derived(todos.filter((t) => !t.done).length);

  onMount(() => {
    const saved = localStorage.getItem(KEY);
    if (saved) todos = JSON.parse(saved);
    loaded = true;
  });

  $effect(() => {
    const json = JSON.stringify(todos);
    if (loaded) localStorage.setItem(KEY, json);
  });

  function addTodo() {
    if (!newText.trim()) return;
    todos.push({ id: Date.now(), text: newText, done: false });
    newText = '';
  }

  function removeTodo(id: number) {
    todos = todos.filter((t) => t.id !== id);
  }

  function removeDoneTodo() {
    todos = todos.filter((t) => !t.done);
  }
</script>

<h1>Việc cần làm</h1>

<form
  onsubmit={(e) => {
    e.preventDefault();
    addTodo();
  }}
>
  <input bind:value={newText} placeholder="Thêm việc mới..." />
  <button>Thêm</button>
</form>

<p>Tổng: {todos.length} việc</p>

<button onclick={() => removeDoneTodo()}>Xóa công việc đã xong!</button>

{#if todos.length === 0}
  <p>Chưa có việc nào. Nghỉ ngơi đi!</p>
{:else}
  <p>Còn {remaining} việc chưa xong</p>

  <ul>
    {#each todos as todo (todo.id)}
      <li>
        <input type="checkbox" bind:checked={todo.done} />
        <a href="/todos/{todo.id}" class:done={todo.done}>{todo.text}</a>
        <button onclick={() => removeTodo(todo.id)}>Xóa</button>
      </li>
    {/each}
  </ul>
{/if}

<style>
  .done {
    text-decoration: line-through;
    color: gray;
  }
</style>
