export interface Order {
    id: string;
    user_id: string;
    event_id: string;
    category: string;
    payment_status: 'paid' | 'pending' | 'failed' | 'expired';
    payment_method: string;
    boleto_url?: string;
    checkout_session_id: string;
    bib_number: string;
    t_shirt_size: string;
    age_group: string;
    amount: number;
    platform_fee?: number;
    organizer_amount?: number;
    participant_name: string;
    participant_cpf: string;
    created_at: Date;
    updated_at?: Date;
}