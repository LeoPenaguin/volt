<!-- A photo cut out with scissors, over a flat shape in the colour of the notion. on: the shape pops in, then the photo; off, they wait out of sight. Takes the room left on the screen. -->
<script lang="ts">
  import { IMAGES } from '#lib/content/images.ts'
  import type { PosterImage } from '#lib/content/schema.ts'

  let { image, on }: { image: PosterImage; on: boolean } = $props()
</script>

<div class="relative min-h-24 flex-1" class:on>
  <svg viewBox="0 0 200 200" aria-hidden="true" class="pop absolute inset-0 size-full fill-shape">
    {#if image.shape === 'burst'}
      <path
        d="M100 4 L116 52 L158 24 L146 74 L196 78 L154 106 L188 146 L138 140 L134 192 L102 152 L64 190 L64 140 L12 148 L48 108 L4 76 L56 72 L44 22 L86 54 Z"
      />
    {:else if image.shape === 'slab'}
      <path d="M34 2 L182 12 L168 198 L18 188 Z" />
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
    animation: pop 420ms cubic-bezier(0.2, 1.4, 0.4, 1) both;
  }

  .on .photo {
    animation-delay: 120ms;
  }

  @keyframes pop {
    from {
      opacity: 0;
      transform: translateY(18%) rotate(-14deg) scale(0.6);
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
