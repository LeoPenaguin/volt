<!-- The lit loop of the circuit, then opened right after the bulb. Step 0: lit. Step 1: the wire after the bulb is
     apart, and everything stops at once, before the opening as well as after it. -->
<script lang="ts">
  import Circuit from './Circuit.svelte'
  import type { DiagramProps } from './types.ts'

  let { step, playing, label }: DiagramProps = $props()
</script>

<!-- Circuit tells the story the other way round: its step 0 is the open loop, its step 1 the lit one. -->
<Circuit step={step === 0 ? 1 : 0} {playing} {label} opening="after" />
