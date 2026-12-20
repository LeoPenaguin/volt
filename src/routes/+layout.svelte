<script lang="ts">
  import './layout.css'
  import favicon from '#lib/assets/favicon.svg'
  import type { LayoutProps } from './$types'

  let { children }: LayoutProps = $props()
</script>

<svelte:head>
  <link rel="icon" href={favicon} />
  <!-- What an iPhone shows when the site is added to its home screen. -->
  <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
</svelte:head>

{@render children()}
