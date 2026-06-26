"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.DatabaseService = void 0;
const common_1 = require("@nestjs/common");
const node_sqlite_1 = require("node:sqlite");
const bcrypt = __importStar(require("bcryptjs"));
const fs = __importStar(require("fs"));
const path = __importStar(require("path"));
let DatabaseService = class DatabaseService {
    db;
    constructor() {
        const dataDir = path.join(process.cwd(), 'data');
        if (!fs.existsSync(dataDir))
            fs.mkdirSync(dataDir, { recursive: true });
        this.db = new node_sqlite_1.DatabaseSync(path.join(dataDir, 'adit.sqlite'));
        this.db.exec('PRAGMA foreign_keys = ON;');
    }
    async onModuleInit() {
        this.createSchema();
        await this.seed();
    }
    createSchema() {
        this.db.exec(`
      CREATE TABLE IF NOT EXISTS roles (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT UNIQUE NOT NULL
      );

      CREATE TABLE IF NOT EXISTS users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        email TEXT UNIQUE NOT NULL,
        password TEXT,
        google_id TEXT,
        avatar_url TEXT,
        role_id INTEGER NOT NULL DEFAULT 2,
        is_verified INTEGER NOT NULL DEFAULT 0,
        created_at TEXT NOT NULL DEFAULT (datetime('now')),
        FOREIGN KEY (role_id) REFERENCES roles(id)
      );

      CREATE TABLE IF NOT EXISTS categories (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT UNIQUE NOT NULL,
        slug TEXT UNIQUE NOT NULL,
        description TEXT
      );

      CREATE TABLE IF NOT EXISTS documents (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        catalog_no TEXT UNIQUE NOT NULL,
        title TEXT NOT NULL,
        author TEXT,
        language TEXT NOT NULL DEFAULT 'Kiswahili',
        publisher TEXT,
        year INTEGER,
        category_id INTEGER,
        description TEXT,
        tags TEXT,
        file_path TEXT,
        cover_path TEXT,
        pages INTEGER DEFAULT 0,
        download_count INTEGER NOT NULL DEFAULT 0,
        uploaded_by INTEGER,
        created_at TEXT NOT NULL DEFAULT (datetime('now')),
        FOREIGN KEY (category_id) REFERENCES categories(id),
        FOREIGN KEY (uploaded_by) REFERENCES users(id)
      );

      CREATE TABLE IF NOT EXISTS downloads (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        user_id INTEGER NOT NULL,
        document_id INTEGER NOT NULL,
        downloaded_at TEXT NOT NULL DEFAULT (datetime('now')),
        FOREIGN KEY (user_id) REFERENCES users(id),
        FOREIGN KEY (document_id) REFERENCES documents(id)
      );

      CREATE TABLE IF NOT EXISTS favorites (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        user_id INTEGER NOT NULL,
        document_id INTEGER NOT NULL,
        created_at TEXT NOT NULL DEFAULT (datetime('now')),
        UNIQUE(user_id, document_id),
        FOREIGN KEY (user_id) REFERENCES users(id),
        FOREIGN KEY (document_id) REFERENCES documents(id)
      );

      CREATE TABLE IF NOT EXISTS notifications (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        title TEXT NOT NULL,
        message TEXT NOT NULL,
        created_at TEXT NOT NULL DEFAULT (datetime('now'))
      );

      CREATE TABLE IF NOT EXISTS activity_logs (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        user_id INTEGER,
        action TEXT NOT NULL,
        details TEXT,
        created_at TEXT NOT NULL DEFAULT (datetime('now'))
      );

      CREATE TABLE IF NOT EXISTS settings (
        key TEXT PRIMARY KEY,
        value TEXT
      );
    `);
    }
    async seed() {
        const roleCount = this.db.prepare('SELECT COUNT(*) as c FROM roles').get();
        if (roleCount.c === 0) {
            const insertRole = this.db.prepare('INSERT INTO roles (id, name) VALUES (?, ?)');
            insertRole.run(1, 'admin');
            insertRole.run(2, 'registered_user');
            insertRole.run(3, 'librarian');
            insertRole.run(4, 'guest');
        }
        const catCount = this.db.prepare('SELECT COUNT(*) as c FROM categories').get();
        if (catCount.c === 0) {
            const cats = [
                'Spirit of Prophecy', 'Sabbath School Lessons', 'Youth Ministries', 'Pathfinder',
                'Adventurer', 'Master Guide', 'Health Ministries', 'Family Ministries',
                'Stewardship', 'Evangelism', 'Church Manuals', 'Articles', 'Research Papers',
            ];
            const insertCat = this.db.prepare('INSERT INTO categories (name, slug) VALUES (?, ?)');
            for (const c of cats) {
                insertCat.run(c, c.toLowerCase().replace(/\s+/g, '-'));
            }
        }
        const userCount = this.db.prepare('SELECT COUNT(*) as c FROM users').get();
        if (userCount.c === 0) {
            const hash = await bcrypt.hash('Admin@123', 10);
            this.db
                .prepare('INSERT INTO users (name, email, password, role_id, is_verified) VALUES (?, ?, ?, ?, 1)')
                .run('ADiT Administrator', 'admin@adit.tz', hash, 1);
        }
        const docCount = this.db.prepare('SELECT COUNT(*) as c FROM documents').get();
        if (docCount.c === 0) {
            const getCatId = (name) => this.db.prepare('SELECT id FROM categories WHERE name = ?').get(name)?.id;
            const sample = [
                ['ADiT-0142', 'Anga la Utukufu', 'Gamaliel Paul', 'Kiswahili', 'Articles', 2025, 29, 'Mwongozo wa kuunganisha unajimu na maandiko matakatifu.'],
                ['ADiT-0089', 'Nukuu za Afya', 'Gamaliel Paul', 'Kiswahili', 'Health Ministries', 2024, 29, 'Kanuni za NEWSTART na maandiko ya Ellen G. White.'],
                ['ADiT-0211', 'Mwongozo wa Mafunzo ya Sabato', 'Idara ya Sabbath School', 'Kiswahili', 'Sabbath School Lessons', 2026, 96, 'Masomo ya robo mwaka kwa makanisa yote ya SDA Tanzania.'],
                ['ADiT-0305', 'Pathfinder Knot Tying Handbook', 'AY Ministries Department', 'English', 'Pathfinder', 2023, 54, 'Complete illustrated guide to lashing and pioneering skills.'],
                ['ADiT-0167', 'Ellen G. White: Maisha na Huduma', 'Ofisi ya Heritage', 'Kiswahili', 'Spirit of Prophecy', 2022, 212, 'Historia kamili ya maisha ya Ellen G. White.'],
                ['ADiT-0254', 'Church Manual 2025 Edition', 'General Conference of SDA', 'English', 'Church Manuals', 2025, 268, 'Official governing handbook for local church organization.'],
            ];
            const insertDoc = this.db.prepare(`
        INSERT INTO documents (catalog_no, title, author, language, category_id, year, pages, description)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?)
      `);
            for (const d of sample) {
                insertDoc.run(d[0], d[1], d[2], d[3], getCatId(d[4]), d[5], d[6], d[7]);
            }
        }
    }
};
exports.DatabaseService = DatabaseService;
exports.DatabaseService = DatabaseService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [])
], DatabaseService);
//# sourceMappingURL=database.service.js.map