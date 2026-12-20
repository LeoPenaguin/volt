<!-- The collage look every diagram shares, as SVG filters and a pattern named after the diagram's id, since every
     notion shares one page: cut paper (wobbly edge, grain, short shadow), a hand-drawn line, a blur for glows, and a
     Ben-Day dot shading. Filters go on still pieces only: the browser draws them once, and what moves stays plain.
     Their region is the whole drawing (every diagram is 240 × 280), not each piece's box, which a straight wire has
     zero wide. -->
<svelte:options namespace="svg" />

<script lang="ts">
  let { id }: { id: string } = $props()
</script>

<defs>
  <filter id={`${id}-cut`} filterUnits="userSpaceOnUse" x="-40" y="-40" width="320" height="360">
    <feTurbulence type="fractalNoise" baseFrequency="0.04" numOctaves="2" seed="3" result="warp" />
    <feDisplacementMap
      in="SourceGraphic"
      in2="warp"
      scale="5"
      xChannelSelector="R"
      yChannelSelector="G"
      result="edge"
    />
    <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="8" result="noise" />
    <feColorMatrix in="noise" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.45 0" result="dust" />
    <feComposite in="dust" in2="edge" operator="in" result="grain" />
    <feMerge result="paper">
      <feMergeNode in="edge" />
      <feMergeNode in="grain" />
    </feMerge>
    <feDropShadow in="paper" dx="1.5" dy="2.5" stdDeviation="1.2" flood-color="#000" flood-opacity="0.75" />
  </filter>
  <filter id={`${id}-hand`} filterUnits="userSpaceOnUse" x="-40" y="-40" width="320" height="360">
    <feTurbulence type="fractalNoise" baseFrequency="0.06" numOctaves="2" seed="5" result="warp" />
    <feDisplacementMap in="SourceGraphic" in2="warp" scale="3.5" xChannelSelector="R" yChannelSelector="G" />
  </filter>
  <filter id={`${id}-glow`} x="-100%" y="-100%" width="300%" height="300%">
    <feGaussianBlur stdDeviation="10" />
  </filter>
  <pattern id={`${id}-dots`} width="6" height="6" patternUnits="userSpaceOnUse">
    <circle cx="3" cy="3" r="1.4" class="fill-background" opacity="0.6" />
  </pattern>
</defs>
