<!-- The app's name after its icon, in one colour: the flower in the text colour, the bolt cut out of it. Sized by the
     font size around it. -->
<script lang="ts">
  let { name }: { name: string } = $props()

  const id = $props.id()
</script>

<span class="inline-flex items-center gap-[0.3em]">
  <svg viewBox="130 130 764 764" class="size-[1.1em] shrink-0" aria-hidden="true">
    <mask id={`bolt-${id}`}>
      <rect width="1024" height="1024" fill="white" />
      <path
        d="M585,190 L345,555 H505 L440,835 L690,455 H530 Z"
        fill="black"
        stroke="black"
        stroke-width="56"
        stroke-linejoin="round"
        transform="translate(512 512) scale(0.82) translate(-517 -512)"
      />
    </mask>
    <!-- Masked by a group: the mask is read in the coordinates of what wears it, not of the scaled flower. -->
    <g mask={`url(#bolt-${id})`}>
      <path
        d="M174,100 A30,30 0 0 1 152,152 A30,30 0 0 1 100,174 A30,30 0 0 1 48,152 A30,30 0 0 1 26,100 A30,30 0 0 1 48,48 A30,30 0 0 1 100,26 A30,30 0 0 1 152,48 A30,30 0 0 1 174,100 Z"
        class="fill-current"
        transform="translate(92 92) scale(4.2)"
      />
    </g>
  </svg>
  {name}
</span>
