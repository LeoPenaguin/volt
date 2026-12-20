<!-- A battery, a bulb and two copper wires, cut from paper. Step 0: one wire still apart, nothing happens. Step 1: the
     loop is closed, the bulb lights up and the current goes round. Step 2: a switch opens the loop, everything stops.
     Drawn as a stack of layers, one SVG each, so that a step change only fades whole layers in and out: the browser
     paints each layer once, then the step change costs no repaint. What a step changes is drawn in a layer of its own
     for each step, as a stop motion would. No SVG filter: they froze WebKit, hence iPhones, for seconds. -->
<script lang="ts">
  import type { DiagramProps } from './types.ts'

  let { step, playing, label }: DiagramProps = $props()

  const id = $props.id()
  const PARTICLE_COUNT = 8
  const LOOP_SECONDS = 5 // time for the current to go once round the loop
  const FRAMES_PER_SECOND = 12 // stop motion: the current moves by jolts
  // The timing applies between keyframes, one per side of the loop.
  const STEPS_PER_SIDE = (LOOP_SECONDS * FRAMES_PER_SECOND) / 4
  const flowing = $derived(step === 1)
  // ponytail: one GPU layer per state, about 1.5 MB each on a phone; draw states into fewer layers if memory bites.
  const LAYER = 'pointer-events-none absolute inset-0 size-full'
  const FADING = `${LAYER} transition-opacity duration-300 will-change-[opacity] motion-reduce:transition-none`
  // The wires that change with the steps: the left wire apart then joined, the switch closed then open.
  const STATES = [
    { wire: 'M22 60 V230', lever: 'M200 170 V122' },
    { wire: 'M40 60 V230', lever: 'M200 170 V122' },
    { wire: 'M40 60 V230', lever: 'M200 170 L172 130' },
  ]
</script>

<!-- A copper wire: a dark edge, its colour, and a light reflection along it. -->
{#snippet copper(path: string)}
  <path d={path} fill="none" stroke-width="6" stroke-linecap="round" class="stroke-copper-dark" />
  <path d={path} fill="none" stroke-width="3" stroke-linecap="round" class="stroke-copper" />
  <path
    d={path}
    fill="none"
    stroke-width="1"
    stroke-linecap="round"
    class="stroke-copper-light"
    transform="translate(-0.8 -0.8)"
  />
{/snippet}

<!-- A typed label on a scrap of cream paper. -->
{#snippet tag(x: number, y: number, text: string, turn: number)}
  <g transform={`rotate(${String(turn)} ${String(x)} ${String(y)})`}>
    <rect x={x - text.length * 3.3 - 7} y={y - 9} width={text.length * 6.6 + 14} height="17" class="fill-cream" />
    <text {x} y={y + 3.5} text-anchor="middle" class="fill-kraft font-typewriter text-[11px]">{text}</text>
  </g>
{/snippet}

<!-- The bulb's glass, its filament and a reflection, unlit or lit. -->
{#snippet bulb(glass: string)}
  <circle cx="120" cy="60" r="21" class={glass} />
  <path
    d="M111 66 L115.5 53 L120 66 L124.5 53 L129 66"
    fill="none"
    stroke-width="2"
    stroke-linecap="round"
    stroke-linejoin="round"
    class="stroke-copper-dark"
  />
  <ellipse cx="112" cy="51" rx="5" ry="3" transform="rotate(-35 112 51)" class="fill-cream" opacity="0.7" />
{/snippet}

<div role="img" aria-label={label} class="relative size-full" data-step={step}>
  <svg viewBox="0 0 240 280" aria-hidden="true" data-testid="glow" class={FADING} style:opacity={flowing ? 1 : 0}>
    <defs>
      <radialGradient id={`${id}-glow`}>
        <stop offset="0.3" stop-color="var(--color-paper-yellow)" stop-opacity="0.6" />
        <stop offset="1" stop-color="var(--color-paper-yellow)" stop-opacity="0" />
      </radialGradient>
    </defs>
    <circle cx="120" cy="62" r="60" fill={`url(#${id}-glow)`} />
  </svg>
  <!-- The wires that never change: top, right down to the switch, right from the switch to the battery, bottom. -->
  <svg viewBox="0 0 240 280" aria-hidden="true" class={LAYER}>
    {@render copper('M102 60 H40 M138 60 H200 V122 M200 170 V230 H160 M86 230 H40')}
  </svg>
  {#each STATES as state, index (index)}
    <svg
      viewBox="0 0 240 280"
      aria-hidden="true"
      data-testid="wires"
      data-shown={index === step}
      class={FADING}
      style:opacity={index === step ? 1 : 0}
    >
      {@render copper(`${state.wire} ${state.lever}`)}
      <circle cx="200" cy="170" r="5" class="fill-metal" />
    </svg>
  {/each}
  <svg
    viewBox="0 0 240 280"
    aria-hidden="true"
    data-testid="flow"
    class={`${FADING} will-change-transform`}
    style:opacity={flowing ? 1 : 0}
    style:animation-play-state={playing && flowing ? 'running' : 'paused'}
  >
    {#each Array.from({ length: PARTICLE_COUNT }, (_, index) => index) as index (index)}
      <circle
        r="4.5"
        stroke-width="1"
        class="fill-paper-blue stroke-background"
        style:animation-duration={`${String(LOOP_SECONDS)}s`}
        style:animation-timing-function={`steps(${String(STEPS_PER_SIDE)})`}
        style:animation-delay={`${String((-index * LOOP_SECONDS) / PARTICLE_COUNT)}s`}
      />
    {/each}
  </svg>
  <!-- On top of the current: the bulb unlit with its screw base, the battery, and the labels. -->
  <svg viewBox="0 0 240 280" aria-hidden="true" class={LAYER}>
    <pattern id={`${id}-dots`} width="6" height="6" patternUnits="userSpaceOnUse">
      <circle cx="3" cy="3" r="1.4" class="fill-background" opacity="0.6" />
    </pattern>
    <rect x="110" y="80" width="20" height="16" class="fill-metal" />
    <path d="M110 84 H130 M110 88 H130 M110 92 H130" stroke-width="1.5" class="stroke-kraft" />
    {@render bulb('fill-kraft')}
    <g transform="rotate(-2 122 230)">
      <rect x="86" y="216" width="72" height="28" class="fill-paper-orange" />
      <rect x="86" y="216" width="18" height="28" class="fill-kraft" />
      <rect x="158" y="224" width="5" height="12" class="fill-metal" />
      <rect x="128" y="216" width="30" height="28" fill={`url(#${id}-dots)`} />
      <text x="95" y="235" text-anchor="middle" class="fill-cream font-display text-[15px] font-bold">−</text>
      <text x="146" y="235" text-anchor="middle" class="fill-kraft font-display text-[15px] font-bold">+</text>
    </g>
    {@render tag(120, 20, 'ampoule', -2)}
    {@render tag(122, 264, 'pile', 3)}
  </svg>
  <svg viewBox="0 0 240 280" aria-hidden="true" data-testid="lit" class={FADING} style:opacity={flowing ? 1 : 0}>
    {@render bulb('fill-bulb-lit')}
    {@render tag(166, 150, 'courant', -4)}
  </svg>
</div>

<style>
  circle[r='4.5'] {
    animation-name: current;
    animation-iteration-count: infinite;
    animation-play-state: inherit;
  }

  /* Reduced motion: the current stays still, spread round the loop by the negative delays. */
  @media (prefers-reduced-motion: reduce) {
    circle[r='4.5'] {
      animation-play-state: paused;
    }
  }

  /* Out of the + end, up the right wire, through the bulb, down the left wire, back in. Transform only. */
  @keyframes current {
    0% {
      transform: translate(200px, 230px);
    }
    25% {
      transform: translate(200px, 60px);
    }
    50% {
      transform: translate(40px, 60px);
    }
    75% {
      transform: translate(40px, 230px);
    }
    100% {
      transform: translate(200px, 230px);
    }
  }
</style>
