<!-- A photo cut out, over a flat round shape in the colour of the interface. on: the shape pops in, then the photo; off, they wait out of sight. Takes the room left on the screen. -->
<script lang="ts">
  import { IMAGES } from '#lib/content/images.ts'
  import type { PosterImage } from '#lib/content/schema.ts'
  import { FLOWER } from './flower.ts'

  let { image, on }: { image: PosterImage; on: boolean } = $props()
</script>

<div class="relative min-h-24 flex-1" class:on>
  <svg viewBox="0 0 200 200" aria-hidden="true" class="pop absolute inset-0 size-full fill-shape">
    {#if image.shape === 'burst'}
      <path d={FLOWER} />
    {:else if image.shape === 'slab'}
      <path
        d="M52 14 H140 C176 12 190 34 186 68 L182 140 C182 176 162 190 128 188 H60 C26 190 12 166 14 132 L18 56 C20 28 30 14 52 14 Z"
      />
    {:else}
      <circle cx="100" cy="100" r="92" />
    {/if}
  </svg>
  <img
    src={IMAGES[image.name]}
    alt={image.alt}
    class="pop photo absolute inset-0 size-full object-contain"
    draggable="false"
  />
</div>

<style>
  .pop {
    opacity: 0;
  }

  .on .pop {
    animation: pop 420ms ease-in-out both;
  }

  .on .photo {
    animation-delay: 120ms;
  }

  @keyframes pop {
    from {
      opacity: 0;
      transform: translateY(12%) scale(0.8);
    }
    40% {
      opacity: 1;
    }
    to {
      opacity: 1;
      transform: none;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .pop,
    .on .pop {
      animation: none;
      opacity: 1;
    }
  }
</style>
