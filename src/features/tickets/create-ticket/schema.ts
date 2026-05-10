import z from "zod";

export const createTicketSchema = z.object({
    title: z.string().min(5, "Title must be at least 5 characters"),
    description: z.string().min(1, "Description is required"),
    priority: z.enum(["Low", "Medium", "High"]),
});

export type CreateTicketFormValues = z.infer<typeof createTicketSchema>;