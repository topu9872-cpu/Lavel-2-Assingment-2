import z from "zod";

export const bookingsValidation = z.object({
  event_id: z.number().int().min(1, "Invalid event ID"),

  tickets_booked: z.number().int().min(1, "At least 1 ticket is required"),
});