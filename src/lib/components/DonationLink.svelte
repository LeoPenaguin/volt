<!-- The pill that leads to Volt's donation page, out of the app: Capacitor opens a link to another site in the system
     browser, never in the app's web view. Cream on the dark home page
     (`light`); red on the cream of the banner and the card. -->
<script lang="ts">
  import { DONATION_URL } from '#lib/donation.ts'
  import DonationIcon from './DonationIcon.svelte'

  let { light = false }: { light?: boolean } = $props()
</script>

<!-- eslint-disable svelte/no-navigation-without-resolve -- an address outside the app, not a route -->
<a
  href={DONATION_URL}
  aria-label="Faire un don (ouvre Ko-fi dans le navigateur)"
  class={[
    'inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full px-4 font-display text-base font-bold whitespace-nowrap transition-transform active:scale-[0.98] motion-reduce:transition-none',
    light ? 'bg-donation-paper text-donation-ink' : 'bg-donation-red text-donation-paper',
  ]}
>
  <DonationIcon class={light ? 'size-4 text-donation-red' : 'size-4'} />
  Faire un don
</a>
<!-- eslint-enable svelte/no-navigation-without-resolve -->
