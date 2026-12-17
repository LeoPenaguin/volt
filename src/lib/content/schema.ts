// The shape of the content files (notions/*.json, glossary.json): the types of the code come from it, notions.test.ts
// checks every file against it, and pnpm content:schema writes it as the JSON Schemas editors and agents validate with.
// Descriptions are in French: they are the documentation of whoever writes the content.
import { z } from 'zod'
import { DIAGRAM_NAMES } from '#lib/blocks/diagrams/names.ts'
import { BURSTS, EFFECTS, MAX_INTENSITY, SIZE_RANGE } from '#lib/dotField.ts'
import { UNIT_NAMES } from '#lib/richText.ts'
import { SUBJECT_COLORS, type Subject } from '#lib/subjects.ts'

const SUBJECTS = Object.keys(SUBJECT_COLORS) as Subject[]

const MARKUP =
  'Balises : [[terme]] ou [[terme|forme affichée]] pour un mot du glossaire, ==mots== surlignés, {1,5 V} pour une ' +
  'valeur et son unité, [texte](notion#scene) pour un lien vers une scène.'

const id = (description: string) =>
  z
    .string()
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/)
    .describe(`${description} Minuscules sans accents et tirets.`)

const sceneId = id('Identifiant de la scène, en anglais, unique sur toutes les notions.')

const richText = (description: string) => z.string().min(1).describe(`${description} ${MARKUP}`)

export const backdropSchema = z
  .strictObject({
    subjects: z
      .array(z.enum(SUBJECTS))
      .nonempty()
      .describe('Les sujets de la scène : chacun apporte sa couleur à la trame.'),
    effects: z
      .partialRecord(z.enum(EFFECTS), z.number().min(0).max(MAX_INTENSITY))
      .optional()
      .describe(
        'Chaque effet et son intensité (1 par défaut). breathe : rien de particulier ; flow : un courant passe ; ' +
          'swing : il change de sens ; slope : une tension pousse ; bulge : quelque chose s’accumule.',
      ),
    angle: z.number().optional().describe('Sens des couleurs et des effets, en degrés (90 = vers le bas).'),
    size: z
      .number()
      .min(SIZE_RANGE[0])
      .max(SIZE_RANGE[1])
      .optional()
      .describe('Taille des points, pour une quantité : plus il y en a, plus ils sont gros. 1 par défaut.'),
    burst: z
      .enum(BURSTS)
      .optional()
      .describe('Joué une fois à l’arrivée : ripple, une onde ; surge, un sursaut (danger).'),
    restart: z.boolean().optional().describe('L’animation repart de zéro au lieu de continuer celle d’avant.'),
  })
  .describe('La trame de points derrière la scène. Voir docs/03-direction-artistique.md.')

const noteSchema = z
  .strictObject({ label: z.string().min(1), text: richText('Le texte de la note.') })
  .describe('Une note repliable en marge, par exemple pour une formule.')

const quantitySchema = z.strictObject({
  label: z.string().min(1),
  unit: z.enum(UNIT_NAMES),
  value: z.number().describe('Valeur de départ.'),
})

const titleSchema = z.strictObject({
  id: sceneId,
  type: z.literal('title'),
  text: richText('Le texte de la scène. \\n passe à la ligne.'),
  note: noteSchema.optional(),
  home: z.string().min(1).optional().describe('Libellé d’un lien vers la grille des notions (dernière scène).'),
  backdrop: backdropSchema.optional(),
})

const calculatorSchema = z.strictObject({
  id: sceneId,
  type: z.literal('calculator'),
  text: richText('Le texte au-dessus de la calculette.'),
  note: noteSchema.optional(),
  quantities: z
    .tuple([quantitySchema, quantitySchema, quantitySchema])
    .describe('Trois grandeurs : la première × la deuxième = la troisième.'),
  backdrop: backdropSchema.optional(),
})

const diagramSchema = z.strictObject({
  id: sceneId,
  type: z.literal('diagram'),
  diagram: z.enum(DIAGRAM_NAMES).describe('Le schéma animé, un composant de src/lib/blocks/diagrams/.'),
  label: z.string().min(1).describe('Ce que montre le dessin, pour les lecteurs d’écran.'),
  steps: z.array(richText('La légende d’une étape.')).min(1).describe('Une légende par étape du schéma.'),
})

export const sceneSchema = z.discriminatedUnion('type', [titleSchema, calculatorSchema, diagramSchema])

export const notionSchema = z
  .strictObject({
    $schema: z.string().optional(),
    slug: id('L’adresse de la notion (/notion/slug), en français, et le nom de son fichier.'),
    title: z.string().min(1),
    summary: z.string().min(1).describe('Une phrase, sous le titre sur la carte de l’accueil.'),
    scenes: z
      .array(sceneSchema)
      .min(1)
      .describe('Dans l’ordre de lecture. La première et la dernière sont des scènes title ; la dernière a home.'),
  })
  .describe('Une notion : une carte de l’accueil et la présentation qu’elle ouvre.')

const termSchema = z.strictObject({
  label: z.string().min(1),
  definition: z.string().min(1).describe('Une phrase.'),
  explained: z
    .strictObject({ notion: z.string(), scene: z.string() })
    .optional()
    .describe('La scène qui explique le terme.'),
})

export const glossarySchema = z
  .strictObject({
    $schema: z.string().optional(),
    terms: z.record(id('Identifiant du terme, en français, cité dans les textes par [[identifiant]].'), termSchema),
  })
  .describe('Le glossaire central.')

export type Scene = z.infer<typeof sceneSchema>
export type SideNoteContent = z.infer<typeof noteSchema>
export type Notion = z.infer<typeof notionSchema>
export type Term = z.infer<typeof termSchema>
export type Backdrop = z.infer<typeof backdropSchema>
