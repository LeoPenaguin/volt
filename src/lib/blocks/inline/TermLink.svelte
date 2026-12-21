<!-- A glossary word: pressing it opens its card in a panel from the bottom of the screen. -->
<script lang="ts">
  import * as Drawer from '#lib/components/ui/drawer/index.ts'
  import { TERMS } from '#lib/content/glossary.ts'
  import { feel } from '#lib/haptics.ts'

  let { term, label }: { term: string; label: string } = $props()
  // The panel opens at the root of the page, out of the notion: it takes its colours along.
  let theme: string | undefined = $state()
  const entry = $derived(TERMS[term])
</script>

<Drawer.Root>
  <Drawer.Trigger
    onclick={(event: MouseEvent & { currentTarget: HTMLElement }) => {
      theme = event.currentTarget.closest('[data-flat]')?.getAttribute('style') ?? undefined
      feel('touch')
    }}
    class="cursor-pointer font-[inherit] whitespace-normal underline decoration-highlight decoration-4 underline-offset-4 hover:bg-highlight hover:text-accent-foreground"
  >
    {label}
  </Drawer.Trigger><Drawer.Content data-flat={theme && ''} style={theme}>
    <div class="mx-auto w-full max-w-xl p-6 pb-[max(env(safe-area-inset-bottom),1.5rem)]">
      <Drawer.Title>{entry.label}</Drawer.Title>
      <Drawer.Description class="mt-2 text-lg text-foreground">{entry.definition}</Drawer.Description>
      <!-- No way out of the course from here: reading stays linear. -->
      <Drawer.Close
        class="mt-6 cursor-pointer rounded-full border bg-muted px-5 py-2 font-bold hover:border-foreground"
      >
        Fermer
      </Drawer.Close>
    </div>
  </Drawer.Content>
</Drawer.Root>
