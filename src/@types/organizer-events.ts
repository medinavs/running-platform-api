import { Category } from "@/models/event";

export interface OrganizerEvents {
    name: string;
    event_date: string;
    location_city: string;
    location_state: string;
    current_participants: number;
    banner_url: string;
    categories: Category[];
    max_participants: number;
    registration_end_date: string;
}