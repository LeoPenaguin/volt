<!-- A question with one right choice. Pressing a choice answers at once: it says whether it was right, shows the right
     one and the explanation. A right answer throws confetti in the course's three colours. Any other choice can still be
     pressed afterwards: no checking, no starting over, no score. -->
<script lang="ts">
  import CheckIcon from '@lucide/svelte/icons/check'
  import XIcon from '@lucide/svelte/icons/x'
  import confetti from 'canvas-confetti'
  import { feel } from '#lib/haptics.ts'
  import RichText from './inline/RichText.svelte'
  import type { Choice } from '#lib/content/schema.ts'

  let { choices, explanation }: { choices: Choice[]; explanation: string } = $props()
  const id = $props.id()
  const right = $derived(choices.findIndex(({ correct }) => correct))
  let picked: number | undefined = $state()

  const CONFETTI_COUNT = 80
  const COLOURS = ['--ground', '--ui', '--light']

  function pick(index: number, label: HTMLElement) {
    picked = index
    if (index !== right) {
      feel('touch')
      return
    }
    feel('done')
    const style = getComputedStyle(label)
    const box = label.getBoundingClientRect()
    void confetti({
      particleCount: CONFETTI_COUNT,
      spread: 70,
      origin: { x: (box.left + box.width / 2) / innerWidth, y: (box.top + box.height / 2) / innerHeight },
      colors: COLOURS.map((name) => style.getPropertyValue(name).trim()),
      disableForReducedMotion: true,
    })
  }
</script>

<div class="flex flex-col gap-[calc(1rem*var(--fit,1))]">
  <fieldset class="flex flex-col gap-[calc(0.75rem*var(--fit,1))]">
    <legend class="sr-only">Une seule réponse</legend>
    {#each choices as choice, index (index)}
      {@const shown = picked !== undefined && (index === right || index === picked)}
      <label
        class={[
          'flex min-h-11 cursor-pointer items-center gap-3 rounded-full border-3 px-5 py-[calc(0.625rem*var(--fit,1))] text-[max(1rem,1.125rem*var(--fit,1))] leading-snug font-semibold transition-transform duration-200 ease-in-out active:scale-[0.98] has-focus-visible:outline-3 has-focus-visible:outline-offset-3 motion-reduce:transition-none',
          // Filled when picked, right or wrong; the icon and its words tell which.
          picked === index ? 'border-highlight bg-highlight text-accent-foreground' : 'border-foreground',
          shown && index !== right && 'line-through decoration-2',
        ]}
        onchange={(event) => {
          pick(index, event.currentTarget)
        }}
      >
        <input type="radio" name={id} class="sr-only" checked={picked === index} />
        <span class="flex-1"><RichText text={choice.text} /></span>
        {#if shown}
          {@const Icon = index === right ? CheckIcon : XIcon}
          <Icon aria-hidden="true" class="shrink-0" />
          <span class="sr-only">{index === right ? ', bonne réponse' : ', mauvaise réponse'}</span>
        {/if}
      </label>
    {/each}
  </fieldset>
  <div aria-live="polite" class="flex flex-col gap-[calc(1rem*var(--fit,1))] empty:hidden">
    {#if picked !== undefined}
      <p class="font-display text-[calc(1.75rem*var(--fit,1))] leading-tight font-bold">
        {picked === right ? 'Oui !' : 'Non.'}
      </p>
      <p class="text-[max(0.875rem,1rem*var(--fit,1))] leading-snug"><RichText text={explanation} /></p>
    {/if}
  </div>
</div>
