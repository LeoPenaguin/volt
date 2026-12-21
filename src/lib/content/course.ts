// What makes this course a course about electricity rather than anything else: its name, the subjects its scenes are
// about with their colours, and the units its values are written in. All of it in course.json; the engine and the
// blocks know none of it.
import COURSE from './course.json' with { type: 'json' }

export const COURSE_NAME = COURSE.name
// The screen after the last scene of the last notion.
export const COURSE_END = COURSE.end

export type Subject = keyof typeof COURSE.subjects
// One colour per subject, for the decor of the presentations. See docs/03-direction-artistique.md.
export const SUBJECT_COLORS: Record<Subject, string> = COURSE.subjects
export const SUBJECTS = Object.keys(SUBJECT_COLORS) as Subject[]

export type Unit = keyof typeof COURSE.units
// Unit names read out by screen readers, singular and plural.
export const UNITS: Record<Unit, string[]> = COURSE.units
export const UNIT_NAMES = Object.keys(UNITS) as Unit[]
