<!-- A value and its unit, kept on one line, shown in a pill (a block, so that the line makes room for it) and read out in full (« 12 volts »). -->
<script lang="ts">
  import { spokenValue } from '#lib/richText.ts'

  let { amount, unit }: { amount: string; unit: string } = $props()
</script>

<span
  class="inline-block rounded-full border bg-card px-[0.6em] py-[0.08em] font-display leading-[1.15] whitespace-nowrap in-data-flat:bg-highlight in-data-flat:text-accent-foreground"
>
  <span aria-hidden="true">{`${amount} ${unit}`}</span><span class="sr-only">{spokenValue(amount, unit)}</span>
</span>
