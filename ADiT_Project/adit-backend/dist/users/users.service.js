"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.UsersService = void 0;
const common_1 = require("@nestjs/common");
const database_service_1 = require("../database/database.service");
let UsersService = class UsersService {
    db;
    constructor(db) {
        this.db = db;
    }
    findByEmail(email) {
        return this.db.db.prepare('SELECT * FROM users WHERE email = ?').get(email);
    }
    findById(id) {
        return this.db.db.prepare('SELECT * FROM users WHERE id = ?').get(id);
    }
    findByGoogleId(googleId) {
        return this.db.db.prepare('SELECT * FROM users WHERE google_id = ?').get(googleId);
    }
    create(data) {
        const stmt = this.db.db.prepare(`
      INSERT INTO users (name, email, password, google_id, avatar_url, role_id, is_verified)
      VALUES (?, ?, ?, ?, ?, 2, ?)
    `);
        const result = stmt.run(data.name, data.email, data.password ?? null, data.googleId ?? null, data.avatarUrl ?? null, data.isVerified ? 1 : 0);
        return this.findById(Number(result.lastInsertRowid));
    }
    updateProfile(id, data) {
        const current = this.findById(id);
        this.db.db
            .prepare('UPDATE users SET name = ?, avatar_url = ? WHERE id = ?')
            .run(data.name ?? current.name, data.avatarUrl ?? current.avatar_url, id);
        return this.findById(id);
    }
    updatePassword(id, hashedPassword) {
        this.db.db.prepare('UPDATE users SET password = ? WHERE id = ?').run(hashedPassword, id);
    }
    list() {
        return this.db.db.prepare('SELECT * FROM users ORDER BY created_at DESC').all();
    }
    count() {
        return this.db.db.prepare('SELECT COUNT(*) as c FROM users').get().c;
    }
    toPublic(user) {
        const roleNames = {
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
    setRole(id, roleId) {
        this.db.db.prepare('UPDATE users SET role_id = ? WHERE id = ?').run(roleId, id);
        return this.findById(id);
    }
    deleteUser(id) {
        this.db.db.prepare('DELETE FROM favorites WHERE user_id = ?').run(id);
        this.db.db.prepare('DELETE FROM downloads WHERE user_id = ?').run(id);
        this.db.db.prepare('DELETE FROM activity_logs WHERE user_id = ?').run(id);
        this.db.db.prepare('DELETE FROM users WHERE id = ?').run(id);
        return { success: true };
    }
};
exports.UsersService = UsersService;
exports.UsersService = UsersService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [database_service_1.DatabaseService])
], UsersService);
//# sourceMappingURL=users.service.js.map