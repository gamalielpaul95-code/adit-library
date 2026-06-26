import { DatabaseService } from '../database/database.service';
import { UsersService } from '../users/users.service';
export declare class PasswordResetService {
    private db;
    private usersService;
    constructor(db: DatabaseService, usersService: UsersService);
    requestReset(email: string): Promise<{
        message: string;
        token?: string;
    }>;
    resetPassword(token: string, newPassword: string): Promise<{
        message: string;
    }>;
}
export declare class PasswordResetController {
    private passwordResetService;
    constructor(passwordResetService: PasswordResetService);
    requestReset(body: {
        email: string;
    }): Promise<{
        message: string;
        token?: string;
    }>;
    resetPassword(body: {
        token: string;
        password: string;
    }): Promise<{
        message: string;
    }>;
}
export declare class PasswordResetModule {
}
