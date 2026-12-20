// The cut-out photos of the poster scenes, by file name. Their faded print look is part of the files.
const FILES = import.meta.glob<string>('./images/*.webp', { eager: true, query: '?url', import: 'default' })

export const IMAGES: Record<string, string> = Object.fromEntries(
  Object.entries(FILES).map(([path, url]) => [path.replace('./images/', '').replace('.webp', ''), url]),
)
