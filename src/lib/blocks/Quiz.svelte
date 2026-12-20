<!-- A question to answer: one right choice makes it single choice, several make it multiple choice. Once checked, every
     choice says whether it was right, picked wrongly or missed, in words and with an icon, then the explanation shows. -->
<script lang="ts">
  import CheckIcon from '@lucide/svelte/icons/check'
  import CircleDotIcon from '@lucide/svelte/icons/circle-dot'
  import XIcon from '@lucide/svelte/icons/x'
  import { untrack } from 'svelte'
  import { feel } from '#lib/haptics.ts'
  import { grade, isMultiple, type Mark } from '#lib/quiz.ts'
  import RichText from './inline/RichText.svelte'
  import type { Choice } from '#lib/content/schema.ts'

  let { choices, explanation }: { choices: Choice[]; explanation: string } = $props()
  const id = $props.id()
  const answers = $derived(choices.map(({ correct = false }) => correct))
  const multiple = $derived(isMultiple(answers))
  const none = () => choices.map(() => false)
  let picked = $state(untrack(none))
  let result: ReturnType<typeof grade> | undefined = $state()

  const MARKS = {
    right: { icon: CheckIcon, label: 'bonne réponse' },
    wrong: { icon: XIcon, label: 'mauvaise réponse' },
    missed: { icon: CircleDotIcon, label: 'réponse attendue' },
  }

  function pick(index: number, on: boolean) {
    picked = choices.map((_, i) => (i === index ? on : multiple && picked[i]))
    feel('tick')
  }

  function check(event: SubmitEvent) {
    event.preventDefault()
    result = grade(answers, picked)
    feel(result.passed ? 'done' : 'touch')
  }

  function retry() {
    picked = none()
    result = undefined
  }

  const markOf = (index: number): Mark => result?.marks[index]
</script>

<form class="flex flex-col gap-[calc(1rem*var(--fit,1))]" onsubmit={check}>
  <fieldset class="flex flex-col gap-[calc(0.75rem*var(--fit,1))]" disabled={result !== undefined}>
    <legend
      class="mb-[calc(0.75rem*var(--fit,1))] font-display text-[max(1rem,1.125rem*var(--fit,1))] leading-snug font-bold"
    >
      {multiple ? 'Plusieurs réponses possibles' : 'Une seule réponse'}
    </legend>
    {#each choices as choice, index (index)}
      {@const mark = markOf(index)}
      <label
        class={[
          'flex min-h-11 cursor-pointer items-center gap-3 rounded-full border-3 px-5 py-[calc(0.625rem*var(--fit,1))] text-[max(1rem,1.125rem*var(--fit,1))] leading-snug font-semibold transition-transform duration-200 ease-in-out has-focus-visible:outline-3 has-focus-visible:outline-offset-3 motion-reduce:transition-none',
          result === undefined && 'active:scale-[0.98]',
          // Filled when picked, right or wrong; the icon and its words tell which.
          picked[index] ? 'border-highlight bg-highlight text-accent-foreground' : 'border-foreground',
          mark === 'wrong' && 'line-through decoration-2',
        ]}
      >
        <input
          type={multiple ? 'checkbox' : 'radio'}
          name={id}
          class="sr-only"
          checked={picked[index]}
          onchange={(event) => {
            pick(index, event.currentTarget.checked)
          }}
        />
        <span class="flex-1"><RichText text={choice.text} /></span>
        {#if mark}
          {@const { icon: Icon, label } = MARKS[mark]}
          <Icon aria-hidden="true" class="shrink-0" />
          <span class="sr-only">{`, ${label}`}</span>
        {/if}
      </label>
    {/each}
  </fieldset>
  <p aria-live="polite" class="font-display text-[calc(1.75rem*var(--fit,1))] leading-tight font-bold empty:hidden">
    {#if result}{result.passed ? 'Bonne réponse.' : 'Pas tout à fait.'}{/if}
  </p>
  {#if result}
    <p class="text-[max(0.875rem,1rem*var(--fit,1))] leading-snug"><RichText text={explanation} /></p>
    <button
      type="button"
      class="self-start rounded-full border-3 border-foreground min-h-11 px-6 py-[calc(0.75rem*var(--fit,1))] font-display text-[max(1rem,1.25rem*var(--fit,1))] font-bold"
      onclick={retry}
    >
      Réessayer
    </button>
  {:else}
    <button
      type="submit"
      class="self-start rounded-full bg-highlight min-h-11 px-6 py-[calc(0.75rem*var(--fit,1))] font-display text-[max(1rem,1.25rem*var(--fit,1))] font-bold text-accent-foreground transition-transform active:scale-[0.98] disabled:bg-muted disabled:text-muted-foreground motion-reduce:transition-none"
      disabled={!picked.some(Boolean)}
    >
      Valider
    </button>
  {/if}
</form>
