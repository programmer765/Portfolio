import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().trim().min(2).max(100),
  email: z.string().trim().max(254).pipe(z.email()),
  subject: z.string().trim().min(2).max(100).regex(/^[^\r\n]+$/),
  message: z.string().trim().min(2).max(1000),
});
