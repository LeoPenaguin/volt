// How long a notion takes, estimated from its content for its card on the home page.
import type { Notion, Piece, Scene } from './schema.ts'

// Averages, to adjust once real readings are measured.
const WORDS_PER_MINUTE = 200
const SCREEN_S = 4 // looking at a screen and scrolling to the next one
const QUIZ_S = 15 // thinking, on top of reading the choices
const CALCULATOR_S = 20 // trying a few values

// Every piece of a slide, those of its cards included.
export function piecesOf(scene: Scene): Piece[] {
  if (scene.type !== 'slide') return []
  return scene.pieces.flatMap((piece): Piece[] => (piece.kind === 'card' ? [piece, ...piece.pieces] : [piece]))
}

function textsOfPiece(piece: Piece): string[] {
  if (piece.kind === 'heading' || piece.kind === 'text' || piece.kind === 'note') return [piece.text]
  if (piece.kind === 'quiz') return [piece.explanation, ...piece.choices.map(({ text }) => text)]
  return []
}

// Every rich text of a scene, its folded note included.
export function textsOf(scene: Scene): string[] {
  if (scene.type === 'opening') return [scene.title, scene.summary]
  if (scene.type === 'slide') return piecesOf(scene).flatMap(textsOfPiece)
  if (scene.type === 'diagram') return scene.steps
  if (scene.type === 'poster') {
    return [...scene.lines.map(({ text }) => text), scene.text ?? '', scene.note?.text ?? '']
  }
  if (scene.type === 'quiz') {
    return [scene.question, scene.explanation, ...scene.choices.map(({ text }) => text), scene.note?.text ?? '']
  }
  return [scene.text, scene.note?.text ?? '']
}

// A diagram takes one screen per step, any other scene a single one.
export function screenCount({ scenes }: Pick<Notion, 'scenes'>): number {
  return scenes.reduce((sum, scene) => sum + (scene.type === 'diagram' ? scene.steps.length : 1), 0)
}

// The markup stays in: it sticks to its words, so it hardly changes their count. French punctuation standing alone
// (« : », « ? ») is no word.
const wordCount = (text: string) => text.split(/\s+/).filter((word) => /[\p{L}\d]/u.test(word)).length

export function readingMinutes(notion: Pick<Notion, 'scenes'>): number {
  const words = notion.scenes.flatMap(textsOf).reduce((sum, text) => sum + wordCount(text), 0)
  const parts = notion.scenes.flatMap((scene) => [scene, ...piecesOf(scene)])
  const quizzes = parts.filter((part) => 'choices' in part).length
  const calculators = parts.filter((part) => 'quantities' in part).length
  const seconds =
    (words / WORDS_PER_MINUTE) * 60 + screenCount(notion) * SCREEN_S + quizzes * QUIZ_S + calculators * CALCULATOR_S
  return Math.max(1, Math.round(seconds / 60))
}
