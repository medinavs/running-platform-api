import z from "zod";

const categorySchema = z.object({
    name: z.string(),
    slots: z.number(),
    initial_slots: z.number(),
    min_age: z.number(),
    price_by_date: z.boolean(),
    pricing: z.array(z.object({
        from: z.string(),
        price: z.number()
    }))
});

export const createEventRequestSchema = z.object({
    event_name: z.string().min(1, "Event name must be at least 1 characters"),
    event_date: z.string(),
    location_city: z.string().min(2, "City name required"),
    location_state: z.string().min(2, "State required"),
    location_address: z.string().optional(),
    location_zip: z.string().optional(),
    registration_start_date: z.string(),
    registration_end_date: z.string(),
    categories: z.array(categorySchema),
    description: z.string().optional(),
    banner_url: z.url().optional().nullable(),
    logo_url: z.url().optional().nullable(),
    contact_email: z.email().optional(),
    contact_phone: z.string().optional(),
    max_participants: z.string().optional(),
    banner: z.any(),
});