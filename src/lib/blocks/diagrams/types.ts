// Every diagram draws itself for a given step; `playing` is false off screen, so looping animations pause.
export type DiagramProps = { step: number; playing: boolean; label: string }
