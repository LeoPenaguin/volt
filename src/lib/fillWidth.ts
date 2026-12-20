// Sizes a line of text to the width of its container, as on a poster. --wide is the font size that fills it, in cqi;
// the stylesheet caps it and applies --fit. Pages start from an estimate, so that prerendered text is close already.
const AVERAGE_LETTER_EM = 0.44

export function estimatedWidth(text: string): number {
  return 100 / (text.length * AVERAGE_LETTER_EM)
}

// A Svelte attachment for the line, as wide as its text.
export function fillWidth(line: HTMLElement): void {
  const apply = () => {
    const widthInEm = line.offsetWidth / parseFloat(getComputedStyle(line).fontSize)
    // Rounded down: a line a hair too wide would stick out.
    line.style.setProperty('--wide', String(Math.floor(1000 / widthInEm) / 10))
  }
  apply()
  void document.fonts.ready.then(apply)
}
