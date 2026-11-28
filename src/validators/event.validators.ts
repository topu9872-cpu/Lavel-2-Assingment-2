import z from "zod";

export const eventValidation = z.object({
  title: z.string().min(1).min(1, "Title is required"),
  description: z.string().min(1, "Description is required"),
  category: z.string().min(1, "Category is required"),
  date: z.string().datetime(),
  location: z.string().min(1, "Location is required"),
  total_seats: z.number().int().positive(),
  price: z.number().nonnegative(),
});
