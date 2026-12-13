<!-- A value and its unit, kept on one line, shown like a display and read out in full (« 12 volts »). -->
<script lang="ts">
  import { spokenValue } from '#lib/richText.ts'

  let { amount, unit }: { amount: string; unit: string } = $props()
</script>

<span class="frame bg-card px-1 font-display whitespace-nowrap">
  <span aria-hidden="true">{`${amount} ${unit}`}</span><span class="sr-only">{spokenValue(amount, unit)}</span>
</span>
