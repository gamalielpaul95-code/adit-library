import { DatabaseService } from '../database/database.service';
export interface UserRecord {
    id: number;
    name: string;
    email: string;
    password: string | null;
    google_id: string | null;
    avatar_url: string | null;
    role_id: number;
    is_verified: number;
    created_at: string;
}
export declare class UsersService {
    private db;
    constructor(db: DatabaseService);
    findByEmail(email: string): UserRecord | undefined;
    findById(id: number): UserRecord | undefined;
    findByGoogleId(googleId: string): UserRecord | undefined;
    create(data: {
        name: string;
        email: string;
        password?: string | null;
        googleId?: string | null;
        avatarUrl?: string | null;
        isVerified?: boolean;
    }): UserRecord;
    updateProfile(id: number, data: {
        name?: string;
        avatarUrl?: string;
    }): UserRecord;
    updatePassword(id: number, hashedPassword: string): void;
    list(): UserRecord[];
    count(): number;
    toPublic(user: UserRecord): {
        id: number;
        name: string;
        email: string;
        role: string;
        avatarUrl: string | null;
        isVerified: boolean;
        createdAt: string;
    };
    setRole(id: number, roleId: number): UserRecord;
    deleteUser(id: number): {
        success: boolean;
    };
}
