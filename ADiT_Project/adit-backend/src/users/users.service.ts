import { Injectable } from '@nestjs/common';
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

@Injectable()
export class UsersService {
  constructor(private db: DatabaseService) {}

  findByEmail(email: string): UserRecord | undefined {
    return this.db.db.prepare('SELECT * FROM users WHERE email = ?').get(email) as
      | UserRecord
      | undefined;
  }

  findById(id: number): UserRecord | undefined {
    return this.db.db.prepare('SELECT * FROM users WHERE id = ?').get(id) as
      | UserRecord
      | undefined;
  }

  findByGoogleId(googleId: string): UserRecord | undefined {
    return this.db.db.prepare('SELECT * FROM users WHERE google_id = ?').get(googleId) as
      | UserRecord
      | undefined;
  }

  create(data: {
    name: string;
    email: string;
    password?: string | null;
    googleId?: string | null;
    avatarUrl?: string | null;
    isVerified?: boolean;
  }): UserRecord {
    const stmt = this.db.db.prepare(`
      INSERT INTO users (name, email, password, google_id, avatar_url, role_id, is_verified)
      VALUES (?, ?, ?, ?, ?, 2, ?)
    `);
    const result = stmt.run(
      data.name,
      data.email,
      data.password ?? null,
      data.googleId ?? null,
      data.avatarUrl ?? null,
      data.isVerified ? 1 : 0,
    );
    return this.findById(Number(result.lastInsertRowid))!;
  }

  updateProfile(id: number, data: { name?: string; avatarUrl?: string }): UserRecord {
    const current = this.findById(id)!;
    this.db.db
      .prepare('UPDATE users SET name = ?, avatar_url = ? WHERE id = ?')
      .run(data.name ?? current.name, data.avatarUrl ?? current.avatar_url, id);
    return this.findById(id)!;
  }

  updatePassword(id: number, hashedPassword: string) {
    this.db.db.prepare('UPDATE users SET password = ? WHERE id = ?').run(hashedPassword, id);
  }

  list(): UserRecord[] {
    return this.db.db.prepare('SELECT * FROM users ORDER BY created_at DESC').all() as unknown as UserRecord[];
  }

  count(): number {
    return (this.db.db.prepare('SELECT COUNT(*) as c FROM users').get() as any).c;
  }

  toPublic(user: UserRecord) {
    const roleNames: Record<number, string> = {
      1: 'admin',
      2: 'registered_user',
      3: 'librarian',
      4: 'guest',
    };
    return {
      id: user.id,
      name: user.name,
      email: user.email,
      role: roleNames[user.role_id] ?? 'registered_user',
      avatarUrl: user.avatar_url,
      isVerified: !!user.is_verified,
      createdAt: user.created_at,
    };
  }

  setRole(id: number, roleId: number) {
    this.db.db.prepare('UPDATE users SET role_id = ? WHERE id = ?').run(roleId, id);
    return this.findById(id)!;
  }

  deleteUser(id: number) {
    this.db.db.prepare('DELETE FROM favorites WHERE user_id = ?').run(id);
    this.db.db.prepare('DELETE FROM downloads WHERE user_id = ?').run(id);
    this.db.db.prepare('DELETE FROM activity_logs WHERE user_id = ?').run(id);
    this.db.db.prepare('DELETE FROM users WHERE id = ?').run(id);
    return { success: true };
  }
}