// Calls `onenter` with the index of the element that crosses the middle line of the screen. Works for elements of any
// height, unlike a visible ratio: a scene taller than the screen never shows 60 % of itself.
export function observeMiddle(elements: Element[], onenter: (index: number) => void): () => void {
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries.filter(({ isIntersecting }) => isIntersecting)) {
        onenter(elements.indexOf(entry.target))
      }
    },
    { rootMargin: '-50% 0px -50% 0px' },
  )
  for (const element of elements) observer.observe(element)
  return () => {
    observer.disconnect()
  }
}
