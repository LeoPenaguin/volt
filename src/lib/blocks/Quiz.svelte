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

  const markOf = (i: number): Mark => result?.marks[i]
</script>

<form class="frame flex flex-col gap-4 bg-card p-4 shadow-soft" onsubmit={check}>
  <fieldset class="flex flex-col gap-2" disabled={result !== undefined}>
    <legend class="mb-2 font-display text-lg font-bold">
      {multiple ? 'Plusieurs réponses possibles' : 'Une seule réponse'}
    </legend>
    {#each choices as choice, i (i)}
      {@const mark = markOf(i)}
      <label
        class={[
          'flex cursor-pointer items-center gap-3 rounded-xl border px-3 py-2 transition-colors has-focus-visible:outline-2 has-focus-visible:outline-offset-2 motion-reduce:transition-none',
          result === undefined && 'hover:border-foreground has-checked:border-highlight has-checked:bg-highlight/10',
          mark === 'right' && 'border-highlight bg-highlight/10',
          mark === 'wrong' && 'border-error bg-error/10',
          mark === 'missed' && 'border-dashed border-foreground',
        ]}
      >
        <input
          type={multiple ? 'checkbox' : 'radio'}
          name={id}
          class="sr-only"
          checked={picked[i]}
          onchange={(event) => {
            pick(i, event.currentTarget.checked)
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
  <p aria-live="polite" class="font-display text-xl font-extrabold empty:hidden">
    {#if result}{result.passed ? 'Bonne réponse.' : 'Pas tout à fait.'}{/if}
  </p>
  {#if result}
    <p><RichText text={explanation} /></p>
    <button
      type="button"
      class="self-start rounded-full border px-5 py-2 font-bold hover:border-foreground"
      onclick={retry}
    >
      Réessayer
    </button>
  {:else}
    <button
      type="submit"
      class="self-start rounded-full bg-highlight px-5 py-2 font-bold text-accent-foreground transition-transform active:scale-[0.98] disabled:bg-muted disabled:text-muted-foreground motion-reduce:transition-none"
      disabled={!picked.some(Boolean)}
    >
      Valider
    </button>
  {/if}
</form>
