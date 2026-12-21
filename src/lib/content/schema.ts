// The shape of the content files (notions/*.json, glossary.json): the types of the code come from it, notions.test.ts
// checks every file against it, and pnpm content:schema writes it as the JSON Schemas editors and agents validate with.
// Descriptions are in French: they are the documentation of whoever writes the content.
import { z } from 'zod'
import { DIAGRAM_NAMES } from '#lib/blocks/diagrams/names.ts'
import { BURSTS, EFFECTS, MAX_INTENSITY, SIZE_RANGE } from '#lib/dotField.ts'
import { TONES } from '#lib/theme.ts'
import { SUBJECTS, UNIT_NAMES } from './course.ts'

export const TEXT_SIZES = ['s', 'm', 'l', 'xl'] as const

const MARKUP =
  'Balises : [[terme]] ou [[terme|forme affichée]] pour un mot du glossaire, ==mots== surlignés, **gras**, ' +
  '*italique*, {1,5 V} pour une valeur et son unité, [texte](notion#scene) pour un lien vers une scène.'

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

// Folded under « La formule », and nothing else: the symbols for a calculation the scene has just made in words.
// Whatever else matters goes in the scene or a scene of its own. See docs/02-moteur-presentations.md.
const formulaSchema = richText(
  'La formule, repliée : la version en symboles d’un calcul que la scène vient de faire en mots. Rien d’autre.',
)

const quantitySchema = z.strictObject({
  label: z.string().min(1),
  unit: z.enum(UNIT_NAMES),
  value: z.number().describe('Valeur de départ.'),
})

const quantitiesSchema = z
  .tuple([quantitySchema, quantitySchema, quantitySchema])
  .describe('Trois grandeurs : la première × la deuxième = la troisième.')

const titleSchema = z.strictObject({
  id: sceneId,
  type: z.literal('title'),
  text: richText('Le texte de la scène. \\n passe à la ligne.'),
  formula: formulaSchema.optional(),
  backdrop: backdropSchema.optional(),
})

const calculatorSchema = z.strictObject({
  id: sceneId,
  type: z.literal('calculator'),
  text: richText('Le texte au-dessus de la calculette.'),
  formula: formulaSchema.optional(),
  quantities: quantitiesSchema,
  backdrop: backdropSchema.optional(),
})

const diagramSchema = z.strictObject({
  id: sceneId,
  type: z.literal('diagram'),
  diagram: z.enum(DIAGRAM_NAMES).describe('Le schéma animé, un composant de src/lib/blocks/diagrams/.'),
  label: z.string().min(1).describe('Ce que montre le dessin, pour les lecteurs d’écran.'),
  steps: z.array(richText('La légende d’une étape.')).min(1).describe('Une légende par étape du schéma.'),
})

const choiceSchema = z.strictObject({
  text: richText('Une réponse proposée.'),
  correct: z.boolean().optional().describe('Vrai pour la bonne réponse.'),
})

const answersSchema = {
  choices: z.array(choiceSchema).min(2).max(6).describe('Les réponses proposées, dont une seule bonne.'),
  explanation: richText('L’explication, montrée une fois la réponse donnée, bonne ou non.'),
}

const quizSchema = z.strictObject({
  id: sceneId,
  type: z.literal('quiz'),
  question: richText('La question.'),
  ...answersSchema,
  formula: formulaSchema.optional(),
  backdrop: backdropSchema.optional(),
})

export const SHAPES = ['circle', 'burst', 'slab'] as const

const posterImageSchema = z
  .strictObject({
    name: id('Nom du fichier dans content/images, sans extension.'),
    alt: z.string().min(1).describe('Ce que montre la photo, pour les lecteurs d’écran.'),
    shape: z.enum(SHAPES).optional().describe('L’aplat derrière la photo : circle (par défaut), burst ou slab.'),
  })
  .describe('Une photo découpée, au rendu de vieux tirage.')

const posterLineSchema = z.strictObject({
  text: z.string().min(1).describe('Quelques mots, sans balise.'),
  strip: z.boolean().optional().describe('Vrai : petite bande tapée à la machine. Sinon, la ligne remplit la largeur.'),
})

const posterSchema = z
  .strictObject({
    id: sceneId,
    type: z.literal('poster'),
    lines: z
      .array(posterLineSchema)
      .min(1)
      .max(5)
      .describe('Le titre, ligne par ligne. Une ligne courte s’écrit en grand.'),
    text: richText('Une ou deux phrases sous le titre.').optional(),
    image: posterImageSchema.optional(),
    formula: formulaSchema.optional(),
  })
  .describe('Une affiche : un titre en montage et une photo découpée, pour les moments forts.')

const size = (fallback: string) =>
  z.enum(TEXT_SIZES).optional().describe(`Taille, de s (petit) à xl (très grand). ${fallback} par défaut.`)

const headingPiece = z
  .strictObject({ kind: z.literal('heading'), text: richText('Le titre. \\n passe à la ligne.'), size: size('l') })
  .describe('Un titre, en gros caractères.')

const textPiece = z
  .strictObject({ kind: z.literal('text'), text: richText('Le paragraphe. \\n passe à la ligne.'), size: size('m') })
  .describe('Un paragraphe.')

const formulaPiece = z.strictObject({ kind: z.literal('formula'), text: formulaSchema })

const cardPiece = z
  .strictObject({
    kind: z.literal('card'),
    pieces: z.array(z.discriminatedUnion('kind', [headingPiece, textPiece, formulaPiece])).min(1),
  })
  .describe('Un encadré qui regroupe des titres, des paragraphes et des formules.')

const pieceSchema = z.discriminatedUnion('kind', [
  headingPiece,
  textPiece,
  cardPiece,
  formulaPiece,
  z.strictObject({ kind: z.literal('quiz'), ...answersSchema }).describe('Les réponses à la question d’un titre.'),
  z.strictObject({ kind: z.literal('calculator'), quantities: quantitiesSchema }).describe('Une calculette.'),
])

const slideSchema = z
  .strictObject({
    id: sceneId,
    type: z.literal('slide'),
    pieces: z
      .array(pieceSchema)
      .min(1)
      .describe('De haut en bas. Hors d’un encadré, titres et paragraphes sont posés sur le fond.'),
    backdrop: backdropSchema.optional(),
  })
  .describe('Une scène composée librement. Le tout tient dans un écran : le texte rapetisse s’il le faut.')

export const sceneSchema = z.discriminatedUnion('type', [
  titleSchema,
  posterSchema,
  slideSchema,
  calculatorSchema,
  diagramSchema,
  quizSchema,
])

export const notionSchema = z
  .strictObject({
    $schema: z.string().optional(),
    slug: id('L’adresse de la notion (/notion/slug), en français, et le nom de son fichier.'),
    title: z.string().min(1),
    summary: z.string().min(1).describe('Une phrase, sous le titre sur la carte de l’accueil.'),
    apart: z
      .boolean()
      .optional()
      .describe('Vrai : un cours hors de la suite, sans numéro, dont la carte prend toute la largeur de la grille.'),
    color: z
      .string()
      .regex(/^#[0-9a-f]{6}$/i)
      .optional()
      .describe(
        'L’aplat de couleur de toute la notion ; le texte et l’interface s’y adaptent. Sans lui, le fond sombre.',
      ),
    tone: z
      .enum(TONES)
      .optional()
      .describe(
        'bright (par défaut) : la couleur en fond ; deep : un fond très sombre de sa teinte, la couleur pour le texte et l’interface.',
      ),
    accent: z
      .string()
      .regex(/^#[0-9a-f]{6}$/i)
      .optional()
      .describe('La seconde couleur : l’interface en bright, le fond en deep. Sans elle, elle est calculée.'),
    light: z
      .string()
      .regex(/^#[0-9a-f]{6}$/i)
      .optional()
      .describe('La teinte claire : perles du courant, eau, lumière. Sans elle, la couleur mêlée de 80 % de blanc.'),
    cover: z
      .strictObject({
        diagram: z.enum(DIAGRAM_NAMES),
        step: z.int().min(0).describe('L’étape montrée, à partir de 0 : la plus parlante.'),
      })
      .optional()
      .describe('Le schéma en image sur la carte de l’accueil. Sans lui, le numéro du cours dans une fleur.'),
    scenes: z
      .array(sceneSchema)
      .min(1)
      .describe('Dans l’ordre de lecture. La première et la dernière sont des scènes title, poster ou slide.'),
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

export const courseSchema = z
  .strictObject({
    $schema: z.string().optional(),
    name: z.string().min(1).describe('Le nom de l’appli, dans les titres des pages.'),
    end: z
      .strictObject({
        title: z.string().min(1).describe('Quelques mots.'),
        text: z.string().min(1).describe('Deux ou trois phrases.'),
      })
      .describe('L’écran après la dernière scène du dernier cours.'),
    subjects: z
      .record(
        id('Identifiant du sujet, cité par la trame des scènes.'),
        z
          .string()
          .regex(/^#[0-9a-f]{6}$/i)
          .describe('Sa couleur, en hexadécimal : #ff5a1f.'),
      )
      .describe('Les sujets du cours, chacun avec sa couleur. Voir docs/03-direction-artistique.md.'),
    units: z
      .record(z.string().min(1), z.tuple([z.string().min(1), z.string().min(1)]))
      .describe('Les unités des valeurs {1,5 V}, chacune avec son nom lu, au singulier puis au pluriel.'),
  })
  .describe('Le cours : ce qui le rend propre à son sujet. Le moteur et les blocs n’en savent rien.')

// The title page of a notion, without a number when it stands apart. Made by notions.ts from the notion itself, so never written in its file.
export type Opening = { id: string; type: 'opening'; number?: number; title: string; summary: string }
export type Scene = z.infer<typeof sceneSchema> | Opening
export type PosterImage = z.infer<typeof posterImageSchema>
export type PosterLine = z.infer<typeof posterLineSchema>
export type Choice = z.infer<typeof choiceSchema>
export type Piece = z.infer<typeof pieceSchema>
export type TextSize = (typeof TEXT_SIZES)[number]
export type Notion = Omit<z.infer<typeof notionSchema>, 'scenes'> & { number?: number; scenes: Scene[] }
export type Term = z.infer<typeof termSchema>
export type Backdrop = z.infer<typeof backdropSchema>
