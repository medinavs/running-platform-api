interface Pricing {
    from: string;
    price: number;
}

interface Category {
    name: string;
    slots: number;
    initial_slots: number;
    min_age: number;
    price_by_date: boolean;
    pricing: Pricing[];
}

export interface EventRequest {
    id: string;
    event_name: string;
    event_date: string;
    location_city: string;
    location_state: string;
    location_address?: string;
    location_zip?: string;
    registration_start_date: string;
    registration_end_date: string;
    categories: Category[];
    description?: string;
    banner_url?: string;
    logo_url?: string;
    contact_email?: string;
    contact_phone?: string;
    max_participants?: string;
    status: 'PENDING' | 'APPROVED' | 'REFUSED';
    type: 'EVENT';
    organizer_id: string;
    created_at?: string;
    banner?: File | null;
}