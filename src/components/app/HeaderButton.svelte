<script lang="ts">
  import type { Snippet } from "svelte";

  interface Props {
    children: Snippet;
    onClick?: (event: MouseEvent) => void;
    title?: string | undefined;
  }

  let { children, onClick, title }: Props = $props();

  function handleClick(event: MouseEvent) {
    onClick?.(event);
  }
</script>

<button
  type="button"
  onclick={handleClick}
  {title}
  class="flex size-12 items-center justify-center border-l border-base-500 text-accent-800 hover:text-accent-100 hover:bg-accent-700 mst cursor-pointer"
>
  {@render children()}
</button>
