// Writes the JSON Schemas of the content files from src/lib/content/schema.ts: pnpm content:schema, after a change there.
import { writeFileSync } from 'node:fs'
import { z } from 'zod'
import { courseSchema, glossarySchema, notionSchema } from '../src/lib/content/schema.ts'

for (const [name, schema] of Object.entries({ course: courseSchema, notion: notionSchema, glossary: glossarySchema })) {
  const file = new URL(`../src/lib/content/${name}.schema.json`, import.meta.url)
  writeFileSync(file, `${JSON.stringify(z.toJSONSchema(schema), null, 2)}\n`)
}
