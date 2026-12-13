// Scene descriptions: the data a notion is written in. Keys in English, displayed texts in French.

export type SideNoteContent = { label: string; text: string }

export type Scene = { id: string; type: 'title'; text: string; note?: SideNoteContent }
