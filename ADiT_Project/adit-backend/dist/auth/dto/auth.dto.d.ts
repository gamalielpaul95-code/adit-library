export declare class RegisterDto {
    name: string;
    email: string;
    password: string;
}
export declare class LoginDto {
    email: string;
    password: string;
}
export declare class GoogleAuthDto {
    idToken: string;
    name?: string;
    email?: string;
    avatarUrl?: string;
    googleId?: string;
}
