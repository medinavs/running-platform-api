interface Pricing {
    from: string;
    price: number;
}

export interface Category {
    name: string;
    slots: number;
    initial_slots: number;
    min_age: number;
    price_by_date: boolean;
    pricing: Pricing[];
}

export interface Event {
    id?: string;
    request_id?: string;
    name: string;
    description: string;
    event_date: string;
    location_city: string;
    location_state: string;
    location_address?: string;
    location_zip?: string;
    coordinates?: string;
    registration_start_date: string;
    registration_end_date: string;
    categories: Category[];
    max_participants?: string;
    current_participants?: string;
    is_public?: boolean;
    banner_url?: string;
    logo_url?: string;
    contact_email?: string;
    contact_phone?: string;
    is_active?: boolean;
    is_featured?: boolean;
    created_at?: string;
    updated_at?: string;
    results_url?: string;
    organizer_stripe_account_id: string;
    organizer_name: string;
}

export interface PublicEvent {
    id: string;
    name: string;
    description: string;
    event_date: string;
    location_city: string;
    location_state: string;
    location_address?: string;
    location_zip?: string;
    coordinates?: string;
    registration_start_date: string;
    registration_end_date: string;
    categories: Category[];
    max_participants?: string;
    current_participants?: string;
    is_public?: boolean;
    banner_url?: string;
    logo_url?: string;
    contact_email?: string;
    contact_phone?: string;
    is_active?: boolean;
    is_featured?: boolean;
    created_at?: string;
    updated_at?: string;
    results_url?: string;
    organizer_name: string;
}