<script lang="ts">
  import { navigate } from "astro:transitions/client";
  import Dices from "@lucide/svelte/icons/dices";

  export interface DiceTableRow {
    results: Array<number>;
    description: string;
    link?: string | undefined;
  }
  interface Props {
    title: string;
    description?: string | undefined;
    data: Array<DiceTableRow>;
  }

  let { title, description, data }: Props = $props();
  let rolled: DiceTableRow | null = $state(null);
  let rows: Map<number, DiceTableRow> = $derived(
    new Map(
      data.flatMap((row) =>
        row.results.map((result) => [result, row] as const),
      ),
    ),
  );
  const id = $derived(
    title
      .toLowerCase()
      .trim()
      .replace(/[\s_-]+/g, "-"),
  );

  function roll() {
    const maxRoll = Math.max(...rows.keys().toArray());
    const randomIndex = Math.floor(Math.random() * maxRoll) + 1;
    rolled = rows.has(randomIndex) ? (rows.get(randomIndex) ?? null) : null;
    if (!rolled) {
      console.warn(
        `Failed to compute roll for index: ${randomIndex}. There is an issue with this table.`,
      );
    }
    if (rolled?.link) {
      navigate(rolled.link);
    }
  }
</script>

<div class="not-prose my-8 text-sm font-normal rounded">
  <table class="w-full">
    <thead class="border-b border-base-500">
      <!-- Height of 1 pixel to force browser to calculate child height properly -->
      <tr class="group h-px rounded">
        <th
          class="rounded-tl group-hover:text-base-700 group-hover:bg-base-400/25 mst"
        >
          <button
            onclick={roll}
            type="button"
            title="Roll on this table"
            class="flex w-full h-full p-2 justify-center items-end cursor-pointer"
          >
            <Dices size={20} class="block" />
          </button>
        </th>
        <th
          class="rounded-tr group-hover:text-base-700 group-hover:bg-base-400/25 mst"
        >
          <button
            onclick={roll}
            type="button"
            title="Roll on this table"
            class="w-full py-2 pl-2 text-left cursor-pointer"
          >
            <h3 {id} class="font-heading text-lg font-normal text-accent-700">
              {title}
            </h3>
            {#if description}
              <p class="font-normal italic">{description}</p>
            {/if}
          </button>
        </th>
      </tr>
    </thead>
    <tbody class="">
      {#each data as row}
        <tr
          class={[
            "mst",
            rolled?.results === row.results &&
              "group text-accent-100 bg-accent-700",
          ]}
        >
          <td
            class="w-11 p-2 text-center tabular-nums border-r border-base-500 group-[.bg-accent-700]:border-accent-400"
          >
            {row.results.length > 1
              ? `${row.results[0]}-${row.results.at(-1)}`
              : row.results[0]}
          </td>
          <td class="py-2 pl-2">{row.description}</td>
        </tr>
      {/each}
    </tbody>
  </table>
</div>
