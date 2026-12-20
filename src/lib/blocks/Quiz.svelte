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

  // Picked or right: the strong colour; right but missed: in reverse; the rest stays quiet.
  function tintOf(index: number): string {
    const mark = markOf(index)
    if (mark === 'missed') return 'bg-foreground text-background'
    const strong = mark === 'right' || (result === undefined && picked[index])
    return strong ? 'bg-highlight text-accent-foreground' : 'bg-card text-foreground'
  }

  const markOf = (index: number): Mark => result?.marks[index]
</script>

<form class="flex flex-col gap-4" onsubmit={check}>
  <fieldset class="flex flex-col gap-3" disabled={result !== undefined}>
    <legend class="mb-3 font-typewriter text-lg">
      {multiple ? 'Plusieurs réponses possibles' : 'Une seule réponse'}
    </legend>
    {#each choices as choice, index (index)}
      {@const mark = markOf(index)}
      <label
        class={[
          'scrap flex cursor-pointer items-center gap-3 px-4 py-3 text-lg/snug font-semibold transition-transform duration-200 ease-[cubic-bezier(0.2,1.8,0.4,1)] has-focus-visible:outline-3 has-focus-visible:-outline-offset-6 has-focus-visible:outline-current motion-reduce:transition-none',
          index % 2 === 0 ? '-rotate-1' : 'rotate-1',
          result === undefined && 'has-checked:scale-[1.03] has-checked:rotate-0 active:scale-[0.97]',
          tintOf(index),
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
  <p aria-live="polite" class="font-display text-3xl font-extrabold empty:hidden">
    {#if result}{result.passed ? 'Bonne réponse.' : 'Pas tout à fait.'}{/if}
  </p>
  {#if result}
    <p><RichText text={explanation} /></p>
    <button
      type="button"
      class="self-start rounded-full border bg-card px-6 py-3 font-display text-xl font-bold hover:border-foreground"
      onclick={retry}
    >
      Réessayer
    </button>
  {:else}
    <button
      type="submit"
      class="self-start rounded-full bg-highlight px-6 py-3 font-display text-xl font-bold text-accent-foreground transition-transform active:scale-[0.98] disabled:bg-card disabled:text-muted-foreground motion-reduce:transition-none"
      disabled={!picked.some(Boolean)}
    >
      Valider
    </button>
  {/if}
</form>
