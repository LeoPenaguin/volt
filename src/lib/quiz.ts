// Grading a question: which choices the reader got right, picked wrongly or missed. One right choice makes a single
// choice question, several a multiple choice one, where every right choice is to be picked and no other.
export type Mark = 'right' | 'wrong' | 'missed' | undefined

export function isMultiple(answers: boolean[]): boolean {
  return answers.filter(Boolean).length > 1
}

// answers: for each choice, whether it is right; picked: whether the reader chose it.
export function grade(answers: boolean[], picked: boolean[]): { passed: boolean; marks: Mark[] } {
  const marks = answers.map((right, i): Mark => {
    if (picked[i]) return right ? 'right' : 'wrong'
    return right ? 'missed' : undefined
  })
  return { passed: marks.every((mark) => mark === undefined || mark === 'right'), marks }
}
