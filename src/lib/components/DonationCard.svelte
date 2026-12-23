<!-- The call for donations between two courses. Counted as seen once it crosses the middle of the screen, so that it
     comes back the next day at the earliest. -->
<script lang="ts">
  import { markCardSeen } from '#lib/donation.ts'
  import { observeMiddle } from '#lib/observeMiddle.ts'
  import DonationIcon from './DonationIcon.svelte'
  import DonationLink from './DonationLink.svelte'
  import VoltShape from './VoltShape.svelte'

  let card: HTMLElement

  $effect(() => observeMiddle([card], markCardSeen))
</script>

<div
  bind:this={card}
  class="pebble flex flex-col items-center gap-4 bg-donation-paper px-6 py-8 text-center text-donation-ink"
>
  <VoltShape class="size-11.5" fill="fill-donation-red">
    <DonationIcon class="relative size-5 text-donation-paper" />
  </VoltShape>
  <p class="text-lg/snug text-balance">Volt est gratuit et sans publicité. Il vit des dons.</p>
  <DonationLink />
</div>
