import { JwtService } from '@nestjs/jwt';
import { UsersService } from '../users/users.service';
import { RegisterDto, LoginDto, GoogleAuthDto } from './dto/auth.dto';
export declare class AuthService {
    private usersService;
    private jwtService;
    constructor(usersService: UsersService, jwtService: JwtService);
    private issueToken;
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
    googleSignIn(dto: GoogleAuthDto): Promise<{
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
