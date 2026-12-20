// Keeps content inside its box, whatever it holds: while it is taller than the room the box leaves it, --fit goes down
// from 1 to MIN_FIT, and the block scales what can shrink with it (its main text), leaving small print alone. Past
// MIN_FIT it overflows, and e2e/fit.spec.ts fails: the scene is to be split.
export const MIN_FIT = 0.5
const FIT_STEP = 0.05

// A Svelte attachment for the content; its parent is the box, of a fixed height.
export function fit(content: HTMLElement): () => void {
  const box = content.parentElement ?? content
  const apply = () => {
    const style = getComputedStyle(box)
    const room = box.clientHeight - parseFloat(style.paddingTop) - parseFloat(style.paddingBottom)
    let scale = 1
    content.style.setProperty('--fit', '1')
    while (scale > MIN_FIT && content.scrollHeight > room) {
      scale = Math.max(scale - FIT_STEP, MIN_FIT)
      content.style.setProperty('--fit', String(scale))
    }
  }
  const resizes = new ResizeObserver(apply)
  resizes.observe(box)
  // Content that shows up takes room too: a note opening, an explanation once a question is answered. Not the style
  // attribute, which apply writes. Fonts arriving late change every size.
  const changes = new MutationObserver(apply)
  changes.observe(content, { childList: true, subtree: true, characterData: true, attributeFilter: ['open'] })
  void document.fonts.ready.then(apply)
  return () => {
    resizes.disconnect()
    changes.disconnect()
  }
}
