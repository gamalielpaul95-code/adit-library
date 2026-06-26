import { AuthService } from './auth.service';
import { RegisterDto, LoginDto, GoogleAuthDto } from './dto/auth.dto';
export declare class AuthController {
    private authService;
    constructor(authService: AuthService);
    register(dto: RegisterDto): Promise<{
        accessToken: string;
        user: {
            id: number;
            name: string;
            email: string;
            role: string;
            avatarUrl: string | null;
            isVerified: boolean;
            createdAt: string;
        };
    }>;
    login(dto: LoginDto): Promise<{
        accessToken: string;
        user: {
            id: number;
            name: string;
            email: string;
            role: string;
            avatarUrl: string | null;
            isVerified: boolean;
            createdAt: string;
        };
    }>;
    google(dto: GoogleAuthDto): Promise<{
        accessToken: string;
        user: {
            id: number;
            name: string;
            email: string;
            role: string;
            avatarUrl: string | null;
            isVerified: boolean;
            createdAt: string;
        };
    }>;
}
export declare class AuthModule {
}
