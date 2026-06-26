import { UsersService } from './users.service';
export declare class UsersController {
    private usersService;
    constructor(usersService: UsersService);
    getMe(req: any): {
        id: number;
        name: string;
        email: string;
        role: string;
        avatarUrl: string | null;
        isVerified: boolean;
        createdAt: string;
    };
    updateMe(req: any, body: {
        name?: string;
        avatarUrl?: string;
    }): {
        id: number;
        name: string;
        email: string;
        role: string;
        avatarUrl: string | null;
        isVerified: boolean;
        createdAt: string;
    };
    listAll(): {
        id: number;
        name: string;
        email: string;
        role: string;
        avatarUrl: string | null;
        isVerified: boolean;
        createdAt: string;
    }[];
    setRole(id: number, body: {
        roleId: number;
    }): {
        id: number;
        name: string;
        email: string;
        role: string;
        avatarUrl: string | null;
        isVerified: boolean;
        createdAt: string;
    };
    deleteUser(id: number, req: any): {
        success: boolean;
    } | {
        success: boolean;
        message: string;
    };
}
export declare class UsersModule {
}
