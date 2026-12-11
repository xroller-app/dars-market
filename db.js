'use strict';
const path = require('path');
const fs = require('fs');
const crypto = require('crypto');
const { createClient } = require('@libsql/client');

const DB_URL = process.env.TURSO_DATABASE_URL || ('file:' + path.join(__dirname, 'data', 'app.db'));
const DB_TOKEN = process.env.TURSO_AUTH_TOKEN || undefined;

if (DB_URL.startsWith('file:')) {
  fs.mkdirSync(path.join(__dirname, 'data'), { recursive: true });
}

const client = createClient({ url: DB_URL, authToken: DB_TOKEN });

async function run(sql, args = []) {
  return client.execute({ sql, args });
}
async function all(sql, args = []) {
  const r = await client.execute({ sql, args });
  return r.rows;
}
async function one(sql, args = []) {
  const rows = await all(sql, args);
  return rows[0] || null;
}

const DEFAULTS = {
  name_ar: 'دَرس',
  name_en: 'Dars',
  contact_whatsapp: '',
};

async function getSetting(key, fallback = null) {
  const row = await one('SELECT value FROM settings WHERE key = ?', [key]);
  return row ? row.value : fallback;
}
async function setSetting(key, value) {
  await run(
    'INSERT INTO settings (key, value) VALUES (?, ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value',
    [key, String(value)]
  );
}

function hashPassword(password, salt) {
  return crypto.scryptSync(password, salt, 32).toString('hex');
}
function makePasswordHash(password) {
  const salt = crypto.randomBytes(16).toString('hex');
  return salt + ':' + hashPassword(password, salt);
}
function verifyPassword(password, stored) {
  if (!stored || !stored.includes(':')) return false;
  const [salt, digest] = stored.split(':');
  const calc = hashPassword(password, salt);
  const a = Buffer.from(digest, 'hex');
  const b = Buffer.from(calc, 'hex');
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}

async function init() {
  await run(`CREATE TABLE IF NOT EXISTS settings (key TEXT PRIMARY KEY, value TEXT NOT NULL)`);
  await run(`CREATE TABLE IF NOT EXISTS student_requests (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    created_at TEXT NOT NULL,
    name TEXT NOT NULL,
    phone TEXT NOT NULL,
    subject TEXT NOT NULL,
    stage TEXT NOT NULL,
    area TEXT NOT NULL,
    mode TEXT NOT NULL,
    preferred_time TEXT,
    budget TEXT,
    notes TEXT,
    lang TEXT,
    ip TEXT,
    status TEXT DEFAULT 'new'
  )`);
  await run(`CREATE TABLE IF NOT EXISTS teacher_applications (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    created_at TEXT NOT NULL,
    name TEXT NOT NULL,
    phone TEXT NOT NULL,
    subject TEXT NOT NULL,
    stages TEXT,
    years TEXT,
    rate TEXT,
    credential_url TEXT,
    consent INTEGER DEFAULT 0,
    lang TEXT,
    ip TEXT,
    status TEXT DEFAULT 'new'
  )`);
  if (!(await getSetting('name_ar'))) await setSetting('name_ar', DEFAULTS.name_ar);
  if (!(await getSetting('name_en'))) await setSetting('name_en', DEFAULTS.name_en);
  if (!(await getSetting('contact_whatsapp'))) await setSetting('contact_whatsapp', DEFAULTS.contact_whatsapp);
  // No default password: the owner sets one through the one-time setup link.
  if (!(await getSetting('admin_password_hash')) && process.env.SETUP_TOKEN) {
    if (!(await getSetting('setup_token'))) await setSetting('setup_token', process.env.SETUP_TOKEN);
  }
  if (!(await getSetting('session_secret'))) {
    await setSetting('session_secret', crypto.randomBytes(32).toString('hex'));
  }
}

async function config() {
  return {
    nameAr: await getSetting('name_ar', DEFAULTS.name_ar),
    nameEn: await getSetting('name_en', DEFAULTS.name_en),
    contactWhatsapp: await getSetting('contact_whatsapp', ''),
  };
}

module.exports = {
  db: client, run, all, one, init, config,
  getSetting, setSetting, makePasswordHash, verifyPassword,
};
