import z from "zod";

export const createOrganizerRequestSchema = z.object({
    fullName: z.string().min(3, "Full name must be at least 3 characters"),
    email: z.email("Invalid email address"),
    phone: z.string().min(10, "Phone number must be at least 10 characters"),
    company: z.string().min(2, "Company name required"),
    eventsPerYear: z.string(),
    eventName: z.string().min(2, "Event name required"),
    sportType: z.string().min(2, "Sport type required"),
    hasRegulation: z.string(),
    region: z.string().min(2, "Region required"),
    referralName: z.string().optional(),
});
