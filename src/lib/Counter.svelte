<script lang="ts">
  interface Props {
    title: string;
    start?: number;
    step?: number;
  }

  let { title, start = 0, step = 1 }: Props = $props();

  let count = $state(start);
</script>

<h2>{title}</h2>
<button onclick={() => (count -= step)}>-</button>
<span>{count}</span>
<button onclick={() => (count += step)}>+</button>
