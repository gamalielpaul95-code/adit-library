import { BadRequestException, Body, Controller, Module, NotFoundException, Post } from '@nestjs/common';
import { Injectable } from '@nestjs/common';
import { randomBytes } from 'crypto';
import * as bcrypt from 'bcryptjs';
import { DatabaseService } from '../database/database.service';
import { DatabaseModule } from '../database/database.module';
import { UsersModule } from '../users/users.module';
import { UsersService } from '../users/users.service';

@Injectable()
export class PasswordResetService {
  constructor(
    private db: DatabaseService,
    private usersService: UsersService,
  ) {
    // Create reset tokens table if not exists
    this.db.db.exec(`
      CREATE TABLE IF NOT EXISTS password_reset_tokens (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        user_id INTEGER NOT NULL,
        token TEXT UNIQUE NOT NULL,
        expires_at TEXT NOT NULL,
        used INTEGER NOT NULL DEFAULT 0,
        created_at TEXT NOT NULL DEFAULT (datetime('now'))
      );
    `);
  }

  /**
   * Request password reset. Returns token directly (in production,
   * this would be sent via email instead of returned in the response).
   */
  async requestReset(email: string): Promise<{ message: string; token?: string }> {
    const user = this.usersService.findByEmail(email);
    // Always return success to prevent email enumeration
    if (!user) return { message: 'Kama email ipo, ujumbe utumwe.' };

    // Invalidate old tokens
    this.db.db
      .prepare(`UPDATE password_reset_tokens SET used = 1 WHERE user_id = ?`)
      .run(user.id);

    const token = randomBytes(32).toString('hex');
    const expiresAt = new Date(Date.now() + 60 * 60 * 1000).toISOString(); // 1 hour

    this.db.db
      .prepare(
        `INSERT INTO password_reset_tokens (user_id, token, expires_at) VALUES (?, ?, ?)`,
      )
      .run(user.id, token, expiresAt);

    // In production: send email with reset link containing token
    // For dev: return token directly so frontend can use it
    return {
      message: 'Kama email ipo, ujumbe utumwe. (Dev mode: token inaonyeshwa hapa)',
      token, // Remove this in production
    };
  }

  async resetPassword(token: string, newPassword: string): Promise<{ message: string }> {
    const record = this.db.db
      .prepare(
        `SELECT * FROM password_reset_tokens WHERE token = ? AND used = 0`,
      )
      .get(token) as any;

    if (!record) throw new BadRequestException('Token si sahihi au imetumika tayari.');

    if (new Date(record.expires_at) < new Date()) {
      throw new BadRequestException('Token imekwisha muda wake. Omba upya.');
    }

    const hashed = await bcrypt.hash(newPassword, 10);
    this.usersService.updatePassword(record.user_id, hashed);

    // Mark token as used
    this.db.db
      .prepare(`UPDATE password_reset_tokens SET used = 1 WHERE id = ?`)
      .run(record.id);

    return { message: 'Nenosiri limebadilishwa. Unaweza kuingia sasa.' };
  }
}

@Controller('auth')
export class PasswordResetController {
  constructor(private passwordResetService: PasswordResetService) {}

  @Post('forgot-password')
  requestReset(@Body() body: { email: string }) {
    if (!body.email) throw new BadRequestException('Email inahitajika.');
    return this.passwordResetService.requestReset(body.email);
  }

  @Post('reset-password')
  resetPassword(@Body() body: { token: string; password: string }) {
    if (!body.token || !body.password) throw new BadRequestException('Token na nenosiri vinahitajika.');
    if (body.password.length < 6) throw new BadRequestException('Nenosiri lazima liwe na herufi 6 au zaidi.');
    return this.passwordResetService.resetPassword(body.token, body.password);
  }
}

@Module({
  imports: [DatabaseModule, UsersModule],
  controllers: [PasswordResetController],
  providers: [PasswordResetService],
})
export class PasswordResetModule {}
