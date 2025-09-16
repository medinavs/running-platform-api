import { User } from "@/models/user";

export interface UserRepository {
    create(user: User): Promise<{ data: User | null; error: Error | null }>;
    findById(id: string): Promise<User | null>;
}