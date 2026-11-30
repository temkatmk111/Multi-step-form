import { z } from "zod";

export const draft = z.object({
  step: z.literal([1, 2, 3]),
  values: z.object({
    firstname: z.string(),
    lastname: z.string(),
    email: z.string(),
   
  }),
});
