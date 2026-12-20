<!-- A glossary word: pressing it opens its card in a panel from the bottom of the screen. -->
<script lang="ts">
  import { resolve } from '$app/paths'
  import * as Drawer from '#lib/components/ui/drawer/index.ts'
  import { TERMS } from '#lib/content/glossary.ts'
  import { feel } from '#lib/haptics.ts'

  let { term, label }: { term: string; label: string } = $props()
  let open = $state(false)
  const entry = $derived(TERMS[term])
</script>

<Drawer.Root bind:open>
  <Drawer.Trigger
    onclick={() => {
      feel('touch')
    }}
    class="cursor-pointer font-[inherit] underline decoration-highlight decoration-4 underline-offset-4 hover:bg-highlight hover:text-accent-foreground"
  >
    {label}
  </Drawer.Trigger><Drawer.Content>
    <div class="mx-auto w-full max-w-xl p-6 pb-[max(env(safe-area-inset-bottom),1.5rem)]">
      <Drawer.Title>{entry.label}</Drawer.Title>
      <Drawer.Description class="mt-2 text-lg text-foreground">{entry.definition}</Drawer.Description>
      <div class="mt-6 flex flex-wrap gap-3">
        {#if entry.explained}
          <a
            href={resolve(`/notion/[slug]#${entry.explained.scene}`, { slug: entry.explained.notion })}
            class="rounded-full bg-highlight px-5 py-2 font-bold text-accent-foreground"
            onclick={() => (open = false)}
          >
            Revoir l’explication
          </a>
        {/if}
        <Drawer.Close class="cursor-pointer rounded-full border px-5 py-2 font-bold hover:border-foreground">
          Fermer
        </Drawer.Close>
      </div>
    </div>
  </Drawer.Content>
</Drawer.Root>
