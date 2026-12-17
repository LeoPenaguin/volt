<!-- Two values typed in, the third calculated: product = first × second, solved for the one the reader picks. -->
<script lang="ts">
  import { untrack } from 'svelte'
  import { equation, formatAmount, parseAmount, solve, type Quantity, type Unknown } from '#lib/calculator.ts'
  import { feel } from '#lib/haptics.ts'

  let { quantities }: { quantities: Quantity[] } = $props()
  const id = $props.id()
  let unknown: Unknown = $state(2)
  // Starting values only: the fields belong to the reader once shown.
  let texts = $state(untrack(() => quantities.map(({ value }) => formatAmount(value))))
  const values = $derived(texts.map((text, i) => (i === unknown ? undefined : parseAmount(text))))
  const result = $derived(solve(values, unknown))
  const written = $derived(
    result === undefined ? undefined : equation(quantities, values.with(unknown, result) as number[], unknown),
  )

  // The value calculated so far fills its field when it becomes an input.
  function choose(next: Unknown) {
    if (result !== undefined) texts[unknown] = formatAmount(result)
    unknown = next
    feel('tick')
  }
</script>

<div class="frame flex flex-col gap-4 bg-card p-4 shadow-hard">
  <fieldset>
    <legend class="mb-2 font-display text-lg font-bold">Calculer</legend>
    <div class="flex flex-wrap gap-2">
      {#each quantities as quantity, i (quantity.unit)}
        <label
          class="frame cursor-pointer px-3 py-1 hover:bg-highlight hover:text-accent-foreground has-checked:bg-foreground has-checked:text-background has-focus-visible:outline-3 has-focus-visible:outline-offset-2"
        >
          <input
            type="radio"
            name={id}
            class="sr-only"
            checked={unknown === i}
            onchange={() => {
              choose(i as Unknown)
            }}
          />
          <span>{quantity.label}</span>
        </label>
      {/each}
    </div>
  </fieldset>
  <div class="grid grid-cols-2 gap-3">
    {#each quantities as quantity, i (quantity.unit)}
      {#if i !== unknown}
        <label class="flex flex-col gap-1">
          {`${quantity.label} (${quantity.unit})`}
          <input
            type="text"
            inputmode="decimal"
            autocomplete="off"
            bind:value={texts[i]}
            class="frame w-full min-w-0 bg-background px-3 py-2 font-display text-2xl"
          />
        </label>
      {/if}
    {/each}
  </div>
  <output class="border-t-(length:--border-width) pt-4 font-display text-2xl font-extrabold">
    {#if written}
      <span aria-hidden="true">{written.shown}</span>
      <span class="sr-only">{written.spoken}</span>
    {:else}
      Pas de résultat avec ces valeurs.
    {/if}
  </output>
</div>
