import z from "zod";
export const userShema = z.object({
  name: z.string().min(1, '"Name must be at least 3 characters'),
  email: z.string().email("Invalid email address"),
  role: z.enum(["attendee", "organizer"]).default("attendee"),
  password: z.string().min(8, "Password must be at least 8 characters"),
});
