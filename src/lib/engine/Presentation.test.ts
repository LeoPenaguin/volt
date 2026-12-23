import { createRawSnippet } from 'svelte'
import { page } from 'vitest/browser'
import { render } from 'vitest-browser-svelte'
import { afterEach, expect, test, vi } from 'vitest'
import { SUBJECT_COLORS } from '#lib/content/course.ts'
import { feel } from '#lib/haptics.ts'
import { lookOf, parseColor, type Backdrop } from '#lib/dotField.ts'
import { themeOf } from '#lib/theme.ts'
import Presentation from './Presentation.svelte'

// The real feels, watched: on the web they do nothing.
vi.mock('#lib/haptics.ts', { spy: true })

afterEach(() => {
  vi.mocked(feel).mockClear()
})

type TestNotion = { slug: string; title: string; scenes: { id: string; backdrop?: Backdrop }[] }

const BACKDROP: Backdrop = { subjects: ['current'] }
// The blue of its background, over the dark paper of the page: the subject colour shows mostly in blue.
const BACKGROUND_BLUE = lookOf(BACKDROP, parseColor('#121110'), SUBJECT_COLORS).background[0][2]

const NOTIONS: TestNotion[] = [
  {
    slug: 'one',
    title: 'Notion one',
    scenes: [{ id: 'first', backdrop: BACKDROP }, { id: 'second' }, { id: 'third' }],
  },
  { slug: 'two', title: 'Notion two', scenes: [{ id: 'fourth' }, { id: 'fifth' }] },
]

const scene = createRawSnippet((item: () => { id: string }) => ({
  render: () => `<p style="height: 100dvh">${item().id} scene</p>`,
}))
const end = createRawSnippet(() => ({ render: () => '<p>The end</p>' }))

async function renderPresentation(start = 'one', onnotion = vi.fn(), onclose = vi.fn()) {
  const screen = await render(Presentation, {
    props: { notions: NOTIONS, start, scene, end, onnotion, onclose, subjectColors: SUBJECT_COLORS },
  })
  await expect.element(page.getByText('fourth scene')).toBeInTheDocument()
  // The scroller: the box every notion is laid in.
  return { screen, main: screen.container.querySelector<HTMLElement>('[data-notion]')!.parentElement!, onnotion }
}

function sectionOf(container: HTMLElement, id: string): HTMLElement {
  return container.querySelector<HTMLElement>(`section#${id}`)!
}

const progress = () => page.getByRole('progressbar', { name: 'Progression' })

test('renders every scene of every notion with its id as anchor', async () => {
  const { screen } = await renderPresentation()
  await expect.element(page.getByText('second scene')).toBeInTheDocument()
  expect(screen.container.querySelector('[data-notion="two"] > section#fifth')).not.toBeNull()
})

test('ends with one more screen after the last notion only', async () => {
  const { screen } = await renderPresentation()
  await expect.element(page.getByText('The end')).toBeInTheDocument()
  const notion = (slug: string) => screen.container.querySelector(`[data-notion="${slug}"]`)
  expect(notion('two')?.textContent).toContain('The end')
  expect(notion('one')?.textContent).not.toContain('The end')
})

test('names the notion on screen with a heading', async () => {
  await renderPresentation()
  await expect.element(page.getByRole('heading', { level: 1, name: 'Notion one' })).toBeInTheDocument()
})

test('starts on the first scene of the notion', async () => {
  await renderPresentation()
  await expect.element(progress()).toHaveAttribute('aria-valuenow', '1')
  await expect.element(progress()).toHaveAttribute('aria-valuemax', '3')
  await expect.element(progress()).toHaveAttribute('aria-valuetext', 'Scène 1 sur 3')
  await expect.element(page.getByText('Scène 1 sur 3')).toBeInTheDocument()
})

test('moves the bead along the wave, scene by scene up to the last', async () => {
  const { screen } = await renderPresentation()
  const beadAt = () => {
    const bead = page.getByTestId('bead').element().getBoundingClientRect()
    const wave = progress().element().getBoundingClientRect()
    return (bead.left + bead.width / 2 - wave.left) / wave.width
  }
  await expect.poll(beadAt).toBeCloseTo(1 / 3, 1)
  sectionOf(screen.container, 'second').scrollIntoView()
  await expect.element(progress()).toHaveAttribute('aria-valuenow', '2')
  await expect.poll(beadAt).toBeCloseTo(2 / 3, 1)
  sectionOf(screen.container, 'third').scrollIntoView()
  await expect.element(page.getByText('Scène 3 sur 3')).toBeInTheDocument()
  await expect.poll(beadAt).toBeCloseTo(332 / 342, 2)
})

test('writes the name of the notion without its unit, and the scene on screen', async () => {
  await render(Presentation, {
    props: {
      notions: [{ ...NOTIONS[0], title: 'La tension (volt)' }],
      start: 'one',
      scene,
      end,
      onnotion: vi.fn(),
      onclose: vi.fn(),
      subjectColors: SUBJECT_COLORS,
    },
  })
  await expect.element(page.getByText('La tension · 1 sur 3')).toBeInTheDocument()
})

test('spreads the colour of a notion over its scenes and the bar above, and over no other notion', async () => {
  const colored = [{ ...NOTIONS[0], color: '#ffe600' }, NOTIONS[1]]
  const ink = /--ui: (#\w+)/.exec(themeOf({ color: '#ffe600' })!)![1]
  const { container } = await render(Presentation, {
    props: {
      notions: colored,
      start: 'one',
      scene,
      end,
      onnotion: vi.fn(),
      onclose: vi.fn(),
      subjectColors: SUBJECT_COLORS,
    },
  })
  await expect.element(page.getByText('fourth scene')).toBeInTheDocument()
  const notion = (slug: string) => container.querySelector(`[data-notion="${slug}"]`)
  expect(notion('one')).toHaveStyle({ backgroundColor: 'rgb(255, 230, 0)', color: ink })
  expect(container.querySelector('header')).toHaveStyle({ color: ink })
  expect(notion('two')).toHaveStyle({ backgroundColor: 'rgba(0, 0, 0, 0)', color: 'rgb(242, 239, 232)' })
})

test('names the next notion in its own colours, and rounds the top of every notion like the sheet', async () => {
  const colored = [NOTIONS[0], { ...NOTIONS[1], color: '#ffe600' }]
  const { container } = await render(Presentation, {
    props: {
      notions: colored,
      start: 'one',
      scene,
      end,
      onnotion: vi.fn(),
      onclose: vi.fn(),
      subjectColors: SUBJECT_COLORS,
    },
  })
  container.style.setProperty('--sheet-radius', '34px')
  const link = page.getByRole('link', { name: 'Cours suivant : Notion two' })
  await expect.element(link).toHaveStyle({ backgroundColor: 'rgb(255, 230, 0)' })
  const notion = (slug: string) => container.querySelector(`[data-notion="${slug}"]`)
  expect(notion('two')).toHaveStyle({ borderTopLeftRadius: '34px', borderTopRightRadius: '34px' })
  // Runs on under the next one by a radius, without moving it.
  expect(notion('one')).toHaveStyle({ paddingBottom: '34px', marginBottom: '-34px' })
  expect(notion('two')).not.toHaveStyle({ paddingBottom: '34px' })
})

test('glides up to the next notion when it is pressed, rather than jumping', async () => {
  const { screen, main, onnotion } = await renderPresentation()
  expect(getComputedStyle(main).scrollBehavior).toBe('smooth')
  sectionOf(screen.container, 'third').scrollIntoView()
  await page.getByRole('link', { name: 'Cours suivant : Notion two' }).click()
  await vi.waitFor(() => {
    expect(main.scrollTop).toBe(sectionOf(screen.container, 'fourth').offsetTop)
  })
  expect(onnotion).toHaveBeenCalledWith(NOTIONS[1])
})

test('closes the course with the cross', async () => {
  const onclose = vi.fn()
  await renderPresentation('one', vi.fn(), onclose)
  const cross = page.getByRole('link', { name: 'Fermer le cours' })
  // A plain link home, until the page runs.
  await expect.element(cross).toHaveAttribute('href', '/')
  await cross.click()
  expect(onclose).toHaveBeenCalledOnce()
})

test('names the next notion at the bottom of the last scene, within its screen, and none after the last notion', async () => {
  const { screen } = await renderPresentation()
  const link = page.getByRole('link', { name: 'Cours suivant : Notion two' })
  await expect.element(link).toHaveAttribute('href', '/notion/two')
  const last = sectionOf(screen.container, 'third')
  expect(last.contains(link.element())).toBe(true)
  expect(last.getBoundingClientRect().height).toBe(innerHeight)
  expect(sectionOf(screen.container, 'fifth').textContent).not.toContain('Cours suivant')
})

test('stops at every scene, however strong the swipe', async () => {
  const { screen } = await renderPresentation()
  expect(getComputedStyle(sectionOf(screen.container, 'first')).scrollSnapStop).toBe('always')
})

test('leaves snapping to the steps of a scene that has its own snap points', async () => {
  const steps = createRawSnippet((item: () => { id: string }) => ({
    render: () =>
      `<div><p class="h-dvh snap-start">${item().id} step</p><p class="h-dvh snap-start">next step</p></div>`,
  }))
  const screen = await render(Presentation, {
    props: {
      notions: NOTIONS,
      start: 'one',
      scene: steps,
      end,
      onnotion: vi.fn(),
      onclose: vi.fn(),
      subjectColors: SUBJECT_COLORS,
    },
  })
  expect(getComputedStyle(sectionOf(screen.container, 'first')).scrollSnapAlign).toBe('none')
})

test('opens on the notion it starts from, below the ones before it', async () => {
  const { screen, main } = await renderPresentation('two')
  await vi.waitFor(() => {
    expect(main.scrollTop).toBe(sectionOf(screen.container, 'fourth').offsetTop)
  })
  await expect.element(page.getByRole('heading', { level: 1, name: 'Notion two' })).toBeInTheDocument()
  await expect.element(progress()).toHaveAttribute('aria-valuenow', '1')
})

test('moves into the next notion with one more scroll', async () => {
  const { screen, onnotion } = await renderPresentation()
  sectionOf(screen.container, 'fourth').scrollIntoView()
  await vi.waitFor(() => {
    expect(onnotion).toHaveBeenCalledWith(NOTIONS[1])
  })
  await expect.element(page.getByRole('heading', { level: 1, name: 'Notion two' })).toBeInTheDocument()
  await expect.element(page.getByText('Scène 1 sur 2')).toBeInTheDocument()
  await expect.element(progress()).toHaveAttribute('aria-valuenow', '1')
})

test('goes back into the previous notion by scrolling up', async () => {
  const { screen, onnotion } = await renderPresentation('two')
  await expect.element(page.getByRole('heading', { level: 1, name: 'Notion two' })).toBeInTheDocument()
  sectionOf(screen.container, 'third').scrollIntoView()
  await vi.waitFor(() => {
    expect(onnotion).toHaveBeenCalledWith(NOTIONS[0])
  })
  await expect.element(progress()).toHaveAttribute('aria-valuenow', '3')
})

test('brings up the first scene of another notion when the address names it', async () => {
  const { screen, main } = await renderPresentation()
  await screen.rerender({ start: 'two' })
  await vi.waitFor(() => {
    expect(main.scrollTop).toBe(sectionOf(screen.container, 'fourth').offsetTop)
  })
})

test('opens on the scene the address names, in any notion', async () => {
  history.replaceState(null, '', '#fifth')
  const { screen, main } = await renderPresentation('two')
  await vi.waitFor(() => {
    expect(main.scrollTop).toBe(sectionOf(screen.container, 'fifth').offsetTop)
  })
  await expect.element(page.getByText('Scène 2 sur 2')).toBeInTheDocument()
  history.replaceState(null, '', location.pathname)
})

// Colour of the backdrop canvas at a point of the screen.
function backdropAt(container: HTMLElement, x: number, y: number): number[] {
  const canvas = container.querySelector('canvas')!
  const ratio = canvas.width / innerWidth
  return [
    ...canvas
      .getContext('2d')!
      .getImageData(x * ratio, y * ratio, 1, 1)
      .data.slice(0, 3),
  ]
}

test('paints the backdrop of the scene on screen behind the scenes', async () => {
  const { screen, main } = await renderPresentation()
  const canvas = screen.container.querySelector('canvas')!
  expect(canvas.compareDocumentPosition(main) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy()
  await vi.waitFor(() => {
    expect(backdropAt(screen.container, 1, 1)[2]).toBeCloseTo(BACKGROUND_BLUE, -1)
  })
})

test('ripples the dots of the backdrop where the reader taps', async () => {
  const { screen } = await renderPresentation()
  const middle = [innerWidth / 2, innerHeight / 2] as const
  await vi.waitFor(() => {
    expect(backdropAt(screen.container, 1, 1)[2]).toBeCloseTo(BACKGROUND_BLUE, -1)
  })
  const before = backdropAt(screen.container, ...middle)
  await page.getByText('first scene').click()
  await vi.waitFor(() => {
    expect(backdropAt(screen.container, ...middle)).not.toEqual(before)
  })
})

test('feels each new scene as a notch and the way into another notion as a border', async () => {
  const { screen } = await renderPresentation()
  await expect.element(page.getByText('Scène 1 sur 3')).toBeInTheDocument()
  expect(feel).not.toHaveBeenCalledWith('tick')
  sectionOf(screen.container, 'second').scrollIntoView()
  await expect.poll(() => vi.mocked(feel).mock.lastCall).toEqual(['tick'])
  sectionOf(screen.container, 'fourth').scrollIntoView()
  await expect.poll(() => vi.mocked(feel).mock.calls).toContainEqual(['boundary'])
})

test('feels the end of a notion once, until it is left', async () => {
  const { screen } = await renderPresentation()
  const doneCount = () => vi.mocked(feel).mock.calls.filter(([name]) => name === 'done').length
  sectionOf(screen.container, 'third').scrollIntoView()
  await expect.poll(doneCount).toBe(1)
  sectionOf(screen.container, 'second').scrollIntoView()
  await expect.element(progress()).toHaveAttribute('aria-valuenow', '2')
  sectionOf(screen.container, 'third').scrollIntoView()
  await expect.poll(doneCount).toBe(2)
})

const pause = createRawSnippet(() => ({ render: () => '<p style="height: 200px">The pause</p>' }))

async function renderPaused() {
  const screen = await render(Presentation, {
    props: {
      notions: NOTIONS,
      start: 'one',
      scene,
      end,
      onnotion: vi.fn(),
      onclose: vi.fn(),
      subjectColors: SUBJECT_COLORS,
      pause,
      pauseAfter: 'one',
    },
  })
  screen.container.style.setProperty('--sheet-radius', '34px')
  await expect.element(page.getByText('fourth scene')).toBeInTheDocument()
  const card = screen.container.querySelector<HTMLElement>('[data-pause]')!
  return { screen, card, main: card.parentElement! }
}

test('stops the reader on the pause between two notions, rounded on each side', async () => {
  const { screen, card } = await renderPaused()
  const notion = (slug: string) => screen.container.querySelector<HTMLElement>(`[data-notion="${slug}"]`)!
  expect(notion('one').nextElementSibling).toBe(card)
  expect(card.textContent).toBe('The pause')
  expect(notion('one')).toHaveStyle({ borderBottomLeftRadius: '34px', marginBottom: '0px', paddingBottom: '0px' })
  expect(notion('two')).toHaveStyle({ borderTopLeftRadius: '34px' })
  expect(card).toHaveStyle({ padding: '12px', scrollSnapAlign: 'center', scrollSnapStop: 'always' })
})

test('glides to the pause, in the middle of the screen, when the next notion is pressed', async () => {
  const { screen, card, main } = await renderPaused()
  sectionOf(screen.container, 'third').scrollIntoView()
  await page.getByRole('link', { name: 'Cours suivant : Notion two' }).click()
  await vi.waitFor(() => {
    const { top, height } = card.getBoundingClientRect()
    const middle = main.getBoundingClientRect().top + main.clientHeight / 2
    expect(Math.abs(top + height / 2 - middle)).toBeLessThanOrEqual(1)
  })
})
