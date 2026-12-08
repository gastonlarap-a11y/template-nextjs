import { z } from "zod";

/**
 * Validation schema shared by the client form (zodResolver) and the server
 * action, so both sides always enforce identical rules.
 */
export const feedbackSchema = z.object({
  email: z.email({ error: "Enter a valid email address." }),
  message: z
    .string()
    .trim()
    .min(10, { error: "The message must be at least 10 characters long." })
    .max(1000, { error: "The message must be at most 1000 characters long." }),
});

export type FeedbackInput = z.infer<typeof feedbackSchema>;
