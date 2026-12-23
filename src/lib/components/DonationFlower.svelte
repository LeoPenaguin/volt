<!-- The heart laid in cream on a small red flower, the shape of the number on a course's cover. Decorative. -->
<script lang="ts">
  import { FLOWER } from '#lib/blocks/flower.ts'
  import DonationIcon from './DonationIcon.svelte'
</script>

<span aria-hidden="true" class="relative grid size-11.5 shrink-0 place-items-center">
  <svg viewBox="15 15 170 170" class="absolute inset-0 size-full">
    <path d={FLOWER} class="fill-donation-red" />
  </svg>
  <DonationIcon class="relative size-5 text-donation-paper" />
</span>
