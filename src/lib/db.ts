import Database from 'better-sqlite3';
import path from 'path';

const DB_PATH = path.join(process.cwd(), 'konverge.db');

let _db: Database.Database | null = null;

export function getDb(): Database.Database {
    if (!_db) {
        _db = new Database(DB_PATH);
        _db.pragma('journal_mode = WAL');
        _db.pragma('foreign_keys = ON');
        initTables(_db);
    }
    return _db;
}

function initTables(db: Database.Database) {
    db.exec(`
        CREATE TABLE IF NOT EXISTS users (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            email TEXT NOT NULL UNIQUE,
            password_hash TEXT NOT NULL,
            role TEXT NOT NULL CHECK(role IN ('seeker', 'poster')),
            skills TEXT DEFAULT '{}',
            created_at TEXT DEFAULT (datetime('now'))
        );

        CREATE TABLE IF NOT EXISTS jobs (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            poster_id INTEGER NOT NULL,
            title TEXT NOT NULL,
            company TEXT NOT NULL,
            location TEXT NOT NULL,
            type TEXT NOT NULL DEFAULT 'fulltime',
            description TEXT DEFAULT '',
            skills TEXT DEFAULT '[]',
            salary TEXT DEFAULT '',
            duration TEXT DEFAULT '',
            requirements TEXT DEFAULT '',
            deadline TEXT DEFAULT '',
            max_applicants INTEGER DEFAULT 0,
            logo TEXT DEFAULT '',
            logo_bg TEXT DEFAULT '#635BFF',
            created_at TEXT DEFAULT (datetime('now')),
            FOREIGN KEY (poster_id) REFERENCES users(id)
        );

        CREATE TABLE IF NOT EXISTS applications (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            job_id INTEGER NOT NULL,
            user_id INTEGER NOT NULL,
            status TEXT NOT NULL DEFAULT 'applied' CHECK(status IN ('applied', 'interviewing', 'offered', 'rejected', 'hired')),
            match_score INTEGER DEFAULT 0,
            created_at TEXT DEFAULT (datetime('now')),
            FOREIGN KEY (job_id) REFERENCES jobs(id),
            FOREIGN KEY (user_id) REFERENCES users(id),
            UNIQUE(job_id, user_id)
        );
    `);
}
