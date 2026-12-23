<!-- The call for donations between two rows of the home page, a quarter of the screen at most, with a cross to hide
     it: `onhide`. -->
<script lang="ts">
  import XIcon from '@lucide/svelte/icons/x'
  import DonationIcon from './DonationIcon.svelte'
  import DonationLink from './DonationLink.svelte'
  import VoltShape from './VoltShape.svelte'

  let { onhide }: { onhide: () => void } = $props()
</script>

<div
  class="pebble relative flex max-h-[25dvh] items-center gap-4 bg-donation-paper py-4 pr-12 pl-4 text-donation-ink sm:gap-6 sm:p-6 sm:pr-14"
>
  <VoltShape class="size-11.5" fill="fill-donation-red">
    <DonationIcon class="relative size-5 text-donation-paper" />
  </VoltShape>
  <div class="flex flex-col items-start gap-3">
    <p class="text-sm/snug text-pretty sm:text-base">
      Volt est gratuit et sans publicité. Il tient grâce aux dons de celles et ceux qui l’utilisent.
    </p>
    <DonationLink />
  </div>
  <button
    type="button"
    onclick={onhide}
    aria-label="Masquer l’appel aux dons"
    class="absolute top-1 right-1 grid size-11 place-items-center rounded-full"
  >
    <XIcon aria-hidden="true" class="size-5" strokeWidth={2.5} />
  </button>
</div>
