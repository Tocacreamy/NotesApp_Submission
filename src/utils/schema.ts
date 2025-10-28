import * as z from 'zod';

export const NoteSchema = z.object({
  id: z.string(),
  title: z.string(),
  body: z.string(),
  createdAt: z.string(),
  archived: z.boolean(),
});

export type Note = z.infer<typeof NoteSchema>;