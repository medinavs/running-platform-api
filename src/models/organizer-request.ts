export interface OrganizerRequest {
    id?: string;
    full_name: string;
    email: string;
    phone: string;
    company: string;
    events_per_year: string;
    event_name: string;
    sport_type: string;
    has_regulation: string;
    region: string;
    referral_name?: string;
    status: 'PENDING' | 'APPROVED' | 'REFUSED';
}