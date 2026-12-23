<!-- The call for donations between two courses. Counted as seen once it crosses the middle of the screen, so that it
     comes back the next day at the earliest. -->
<script lang="ts">
  import { markCardSeen } from '#lib/donation.ts'
  import { observeMiddle } from '#lib/observeMiddle.ts'
  import DonationFlower from './DonationFlower.svelte'
  import DonationLink from './DonationLink.svelte'

  let card: HTMLElement

  $effect(() => observeMiddle([card], markCardSeen))
</script>

<div
  bind:this={card}
  class="pebble flex flex-col items-center gap-4 bg-donation-paper px-6 py-8 text-center text-donation-ink"
>
  <DonationFlower />
  <p class="text-lg/snug text-balance">Volt est gratuit et sans publicité. Il vit des dons.</p>
  <DonationLink />
</div>
