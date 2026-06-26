import { ConflictException, Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcryptjs';
import { UsersService } from '../users/users.service';
import { RegisterDto, LoginDto, GoogleAuthDto } from './dto/auth.dto';

const roleNames: Record<number, string> = {
  1: 'admin',
  2: 'registered_user',
  3: 'librarian',
  4: 'guest',
};

@Injectable()
export class AuthService {
  constructor(
    private usersService: UsersService,
    private jwtService: JwtService,
  ) {}

  private issueToken(user: { id: number; email: string; role_id: number }) {
    const payload = { sub: user.id, email: user.email, role: roleNames[user.role_id] };
    return this.jwtService.sign(payload);
  }

  async register(dto: RegisterDto) {
    const existing = this.usersService.findByEmail(dto.email);
    if (existing) throw new ConflictException('Email hii tayari imesajiliwa.');

    const hashed = await bcrypt.hash(dto.password, 10);
    const user = this.usersService.create({
      name: dto.name,
      email: dto.email,
      password: hashed,
      isVerified: false,
    });

    return {
      accessToken: this.issueToken(user),
      user: this.usersService.toPublic(user),
    };
  }

  async login(dto: LoginDto) {
    const user = this.usersService.findByEmail(dto.email);
    if (!user || !user.password) {
      throw new UnauthorizedException('Email au nenosiri sio sahihi.');
    }
    const valid = await bcrypt.compare(dto.password, user.password);
    if (!valid) throw new UnauthorizedException('Email au nenosiri sio sahihi.');

    return {
      accessToken: this.issueToken(user),
      user: this.usersService.toPublic(user),
    };
  }

  /**
   * Google OAuth sign-in.
   * NOTE: For production, verify `idToken` server-side using google-auth-library
   * against Google's public keys before trusting the email/profile data.
   * This MVP accepts profile fields directly from a verified client-side
   * Google Sign-In flow for development purposes.
   */
  async googleSignIn(dto: GoogleAuthDto) {
    if (!dto.email || !dto.googleId) {
      throw new UnauthorizedException('Taarifa za Google hazijakamilika.');
    }

    let user = this.usersService.findByGoogleId(dto.googleId);
    if (!user) {
      user = this.usersService.findByEmail(dto.email);
    }
    if (!user) {
      user = this.usersService.create({
        name: dto.name || dto.email.split('@')[0],
        email: dto.email,
        googleId: dto.googleId,
        avatarUrl: dto.avatarUrl,
        isVerified: true,
      });
    }

    return {
      accessToken: this.issueToken(user),
      user: this.usersService.toPublic(user),
    };
  }
}
