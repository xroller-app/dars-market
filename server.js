'use strict';
const express = require('express');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const db = require('./db');
const views = require('./admin-views');

const PORT = process.env.PORT || 3000;
const app = express();
app.disable('x-powered-by');
app.set('trust proxy', 1);
app.use(express.urlencoded({ extended: false, limit: '96kb' }));
app.use(express.json({ limit: '96kb' }));

const PUBLIC_DIR = path.join(__dirname, 'public');
const SESSION_COOKIE = 'dars_session';
const SESSION_HOURS = 12;

/* ---------------- helpers ---------------- */

function normalizePhone(raw) {
  const digits = String(raw || '').replace(/[^\d+]/g, '');
  let d = digits.replace(/\+/g, '');
  if (d.startsWith('00966')) d = d.slice(5);
  else if (d.startsWith('966')) d = d.slice(3);
  if (d.startsWith('0')) d = d.slice(1);
  if (!/^5\d{8}$/.test(d)) return null;
  return '+966' + d;
}

function clean(value, max) {
  const s = String(value == null ? '' : value).trim().replace(/\s+/g, ' ');
  return s.slice(0, max);
}

function isHttpUrl(value) {
  try {
    const u = new URL(value);
    return u.protocol === 'http:' || u.protocol === 'https:';
  } catch (_) {
    return false;
  }
}

/* naive in-memory rate limiting */
const hits = new Map();
function limited(key, max, windowMs) {
  const now = Date.now();
  const list = (hits.get(key) || []).filter((t) => now - t < windowMs);
  list.push(now);
  hits.set(key, list);
  return list.length > max;
}

async function setupTokenState() {
  const stored = await db.getSetting('setup_token');
  const expires = await db.getSetting('setup_token_expires');
  const hash = await db.getSetting('admin_password_hash');
  if (hash) return { mode: 'login' };
  if (!stored) return { mode: 'none' };
  if (expires && Date.parse(expires) < Date.now()) return { mode: 'expired' };
  return { mode: 'ready', stored };
}

function safeEqual(a, b) {
  const ab = Buffer.from(String(a || ''));
  const bb = Buffer.from(String(b || ''));
  if (!ab.length || ab.length !== bb.length) return false;
  return crypto.timingSafeEqual(ab, bb);
}

function clientIp(req) {
  return (req.headers['x-forwarded-for'] || '').toString().split(',')[0].trim() || req.socket.remoteAddress || 'unknown';
}

/* ---------------- auth ---------------- */

async function sessionSecret() {
  return db.getSetting('session_secret');
}

async function issueSession(req, res) {
  const secret = await sessionSecret();
  const exp = Date.now() + SESSION_HOURS * 3600 * 1000;
  const sig = crypto.createHmac('sha256', secret).update(String(exp)).digest('hex');
  res.cookie(SESSION_COOKIE, `${exp}.${sig}`, {
    httpOnly: true,
    sameSite: 'lax',
    secure: req.protocol === 'https',
    maxAge: SESSION_HOURS * 3600 * 1000,
    path: '/',
  });
}

async function isAdmin(req) {
  const raw = req.headers.cookie || '';
  const match = raw.match(new RegExp(SESSION_COOKIE + '=([^;]+)'));
  if (!match) return false;
  const [expRaw, sig] = decodeURIComponent(match[1]).split('.');
  const exp = Number(expRaw);
  if (!exp || !sig || exp < Date.now()) return false;
  const secret = await sessionSecret();
  const expected = crypto.createHmac('sha256', secret).update(String(exp)).digest('hex');
  const a = Buffer.from(sig, 'hex');
  const b = Buffer.from(expected, 'hex');
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}

async function requireAdmin(req, res, next) {
  if (await isAdmin(req)) return next();
  return res.redirect('/admin');
}

/* ---------------- landing page ---------------- */

function renderLanding(cfg) {
  const html = fs.readFileSync(path.join(PUBLIC_DIR, 'index.html'), 'utf8');
  const cfgJson = JSON.stringify(cfg).replace(/</g, '\\u003c');
  return html
    .replace(/\{\{NAME_AR\}\}/g, views.esc(cfg.nameAr))
    .replace(/\{\{NAME_EN\}\}/g, views.esc(cfg.nameEn))
    .replace('{{CFG_JSON}}', cfgJson);
}

app.get('/', async (req, res, next) => {
  try {
    const cfg = await db.config();
    res.set('Content-Type', 'text/html; charset=utf-8');
    res.send(renderLanding(cfg));
  } catch (err) { next(err); }
});

app.use(express.static(PUBLIC_DIR, { index: false, maxAge: '1h' }));

app.get('/healthz', async (req, res) => {
  try {
    await db.one('SELECT 1 AS ok');
    res.json({ ok: true });
  } catch (err) {
    res.status(500).json({ ok: false });
  }
});

/* ---------------- public form APIs ---------------- */

app.post('/api/request', async (req, res) => {
  const ip = clientIp(req);
  if (limited('req:' + ip, 8, 3600 * 1000)) {
    return res.status(429).json({ ok: false, error: 'too_many' });
  }
  const body = req.body || {};
  if (clean(body.hp, 40)) return res.json({ ok: true }); // honeypot

  const name = clean(body.name, 60);
  const phone = normalizePhone(body.phone);
  const subject = clean(body.subject, 60);
  const stage = clean(body.stage, 60);
  const area = clean(body.area, 60);
  const mode = clean(body.mode, 20);
  const preferredTime = clean(body.preferred_time, 160);
  const budget = clean(body.budget, 40);
  const notes = clean(body.notes, 600);
  const lang = clean(body.lang, 5) === 'en' ? 'en' : 'ar';

  const errors = [];
  if (name.length < 2) errors.push('name');
  if (!phone) errors.push('phone');
  if (!subject) errors.push('subject');
  if (!stage) errors.push('stage');
  if (area.length < 2) errors.push('area');
  if (!['online', 'inperson', 'both'].includes(mode)) errors.push('mode');
  if (errors.length) return res.status(400).json({ ok: false, error: 'invalid', fields: errors });

  await db.run(
    `INSERT INTO student_requests
      (created_at, name, phone, subject, stage, area, mode, preferred_time, budget, notes, lang, ip)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [new Date().toISOString(), name, phone, subject, stage, area, mode, preferredTime, budget, notes, lang, ip]
  );
  return res.json({ ok: true });
});

app.post('/api/teacher', async (req, res) => {
  const ip = clientIp(req);
  if (limited('tch:' + ip, 8, 3600 * 1000)) {
    return res.status(429).json({ ok: false, error: 'too_many' });
  }
  const body = req.body || {};
  if (clean(body.hp, 40)) return res.json({ ok: true });

  const name = clean(body.name, 60);
  const phone = normalizePhone(body.phone);
  const subject = clean(body.subject, 60);
  const stages = Array.isArray(body.stages) ? body.stages.map((s) => clean(s, 40)).filter(Boolean).slice(0, 8) : [];
  const years = clean(body.years, 10);
  const rate = clean(body.rate, 20);
  const credentialUrl = clean(body.credential_url, 300);
  const consent = body.consent === true || body.consent === 'true' || body.consent === 'on' || body.consent === 1;
  const lang = clean(body.lang, 5) === 'en' ? 'en' : 'ar';

  const errors = [];
  if (name.length < 2) errors.push('name');
  if (!phone) errors.push('phone');
  if (!subject) errors.push('subject');
  if (!stages.length) errors.push('stages');
  if (!/^\d{0,2}$/.test(years)) errors.push('years');
  if (rate && !/^\d{1,4}$/.test(rate)) errors.push('rate');
  if (credentialUrl && !isHttpUrl(credentialUrl)) errors.push('credential_url');
  if (!consent) errors.push('consent');
  if (errors.length) return res.status(400).json({ ok: false, error: 'invalid', fields: errors });

  await db.run(
    `INSERT INTO teacher_applications
      (created_at, name, phone, subject, stages, years, rate, credential_url, consent, lang, ip)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [new Date().toISOString(), name, phone, subject, stages.join('، '), years, rate, credentialUrl, 1, lang, ip]
  );
  return res.json({ ok: true });
});

/* ---------------- admin ---------------- */

app.get('/admin', async (req, res, next) => {
  try {
    if (await isAdmin(req)) return res.redirect('/admin/panel');
    const cfg = await db.config();
    const hash = await db.getSetting('admin_password_hash');
    if (!hash) return res.redirect('/admin/setup');
    res.send(views.loginPage(cfg, null));
  } catch (err) { next(err); }
});

app.get('/admin/setup', async (req, res, next) => {
  try {
    const state = await setupTokenState();
    if (state.mode === 'login') return res.redirect('/admin');
    const cfg = await db.config();
    const token = String(req.query.token || '');
    const tokenOk = state.mode === 'ready' && safeEqual(token, state.stored);
    res.send(views.setupPage(cfg, { token, tokenOk, hasStored: state.mode === 'ready', expired: state.mode === 'expired' }));
  } catch (err) { next(err); }
});

app.post('/admin/setup', async (req, res, next) => {
  try {
    const cfg = await db.config();
    const hash = await db.getSetting('admin_password_hash');
    if (hash) return res.redirect('/admin');
    const ip = clientIp(req);
    if (limited('setup:' + ip, 8, 15 * 60 * 1000)) {
      return res.status(429).send(views.setupPage(cfg, { token: '', tokenOk: false, hasStored: true, error: 'محاولات كتير. استنى ربع ساعة وجرب تاني.' }));
    }
    const body = req.body || {};
    const token = String(body.token || '');
    const pw = String(body.password || '');
    const pw2 = String(body.password2 || '');
    const state = await setupTokenState();
    const tokenOk = state.mode === 'ready' && safeEqual(token, state.stored);

    if (state.mode === 'none') {
      return res.status(403).send(views.setupPage(cfg, { token: '', tokenOk: false, hasStored: false, error: 'مفيش رابط إعداد شغال دلوقتي.' }));
    }
    if (state.mode === 'expired') {
      return res.status(403).send(views.setupPage(cfg, { token: '', tokenOk: false, hasStored: false, expired: true, error: 'الرابط انتهت صلاحيته.' }));
    }
    if (!tokenOk) {
      return res.status(403).send(views.setupPage(cfg, { token, tokenOk: false, hasStored: true, error: 'الرابط غلط أو مستخدم قبل كده.' }));
    }
    if (pw.length < 8 || pw !== pw2) {
      return res.status(400).send(views.setupPage(cfg, { token, tokenOk: true, hasStored: true, error: 'كلمة السر لازم ٨ حروف على الأقل، ومتطابقة في الخانتين.' }));
    }
    await db.setSetting('admin_password_hash', db.makePasswordHash(pw));
    await db.setSetting('setup_token', '');
    await db.setSetting('setup_token_expires', '');
    await issueSession(req, res);
    return res.redirect('/admin/panel?msg=welcome');
  } catch (err) { next(err); }
});

app.post('/admin/login', async (req, res, next) => {
  try {
    const cfg = await db.config();
    const ip = clientIp(req);
    if (limited('login:' + ip, 12, 15 * 60 * 1000)) {
      return res.status(429).send(views.loginPage(cfg, 'محاولات كتير. استنى ربع ساعة وجرب تاني.'));
    }
    const password = String((req.body && req.body.password) || '');
    const stored = await db.getSetting('admin_password_hash');
    if (!db.verifyPassword(password, stored)) {
      return res.status(401).send(views.loginPage(cfg, 'كلمة السر غلط.'));
    }
    await issueSession(req, res);
    return res.redirect('/admin/panel');
  } catch (err) { next(err); }
});

app.post('/admin/logout', (req, res) => {
  res.clearCookie(SESSION_COOKIE, { path: '/' });
  res.redirect('/admin');
});

app.get('/admin/panel', requireAdmin, async (req, res, next) => {
  try {
    const cfg = await db.config();
    const requests = await db.all('SELECT * FROM student_requests ORDER BY id DESC LIMIT 500');
    const teachers = await db.all('SELECT * FROM teacher_applications ORDER BY id DESC LIMIT 500');
    const requestCount = (await db.one('SELECT COUNT(*) AS c FROM student_requests')).c;
    const teacherCount = (await db.one('SELECT COUNT(*) AS c FROM teacher_applications')).c;
    const msgMap = {
      saved: 'تم حفظ الإعدادات.',
      password: 'تم تغيير كلمة السر.',
      welcome: 'تم تعيين كلمة السر. لوحة المالك بقت شغالة.',
    };
    const errMap = {
      current: 'كلمة السر الحالية غلط، فمتغيرش.',
      weak: 'كلمة السر الجديدة لازم ٨ حروف على الأقل ومتطابقة.',
    };
    const msg = msgMap[String(req.query.msg || '')] || null;
    const errMsg = errMap[String(req.query.err || '')] || null;
    res.send(views.dashboardPage(cfg, { requests, teachers, requestCount, teacherCount }, msg, errMsg));
  } catch (err) { next(err); }
});

function csvEscape(value) {
  const s = value == null ? '' : String(value);
  return '"' + s.replace(/"/g, '""') + '"';
}

app.get('/admin/export.csv', requireAdmin, async (req, res, next) => {
  try {
    const type = String(req.query.type || 'requests');
    let header;
    let rows;
    if (type === 'teachers') {
      header = ['id', 'created_at', 'name', 'phone', 'subject', 'stages', 'years', 'rate_sar_per_hour', 'credential_url', 'consent', 'lang'];
      rows = await db.all('SELECT * FROM teacher_applications ORDER BY id DESC');
    } else {
      header = ['id', 'created_at', 'name', 'phone', 'subject', 'stage', 'area', 'mode', 'preferred_time', 'budget', 'notes', 'lang'];
      rows = await db.all('SELECT * FROM student_requests ORDER BY id DESC');
    }
    const lines = [header.join(',')];
    for (const row of rows) {
      lines.push(header.map((key) => csvEscape(row[key])).join(','));
    }
    res.set('Content-Type', 'text/csv; charset=utf-8');
    res.set('Content-Disposition', `attachment; filename="${type}-${new Date().toISOString().slice(0, 10)}.csv"`);
    res.send('\uFEFF' + lines.join('\r\n'));
  } catch (err) { next(err); }
});

app.post('/admin/settings', requireAdmin, async (req, res, next) => {
  try {
    const body = req.body || {};
    const nameAr = clean(body.name_ar, 40);
    const nameEn = clean(body.name_en, 40);
    const contact = clean(body.contact_whatsapp, 20).replace(/[^\d+]/g, '');
    const pw = String(body.new_password || '');
    const pw2 = String(body.new_password2 || '');

    if (nameAr.length >= 2) await db.setSetting('name_ar', nameAr);
    if (nameEn.length >= 2) await db.setSetting('name_en', nameEn);
    await db.setSetting('contact_whatsapp', contact);

    if (pw || pw2) {
      const current = String(body.current_password || '');
      const stored = await db.getSetting('admin_password_hash');
      if (!db.verifyPassword(current, stored)) {
        return res.redirect('/admin/panel?err=current');
      }
      if (pw.length < 8 || pw !== pw2) {
        return res.redirect('/admin/panel?err=weak');
      }
      await db.setSetting('admin_password_hash', db.makePasswordHash(pw));
      await issueSession(req, res);
      return res.redirect('/admin/panel?msg=password');
    }
    return res.redirect('/admin/panel?msg=saved');
  } catch (err) { next(err); }
});

/* ---------------- errors ---------------- */

app.use((req, res) => {
  res.status(404).send('<!doctype html><meta charset="utf-8"><body style="background:#07080b;color:#ece9e2;font-family:sans-serif;text-align:center;padding:80px">الصفحة غير موجودة · <a style="color:#d8b56a" href="/">الرئيسية</a></body>');
});

app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).send('<!doctype html><meta charset="utf-8"><body style="background:#07080b;color:#ece9e2;font-family:sans-serif;text-align:center;padding:80px">حصل خطأ مؤقت. جرب تاني بعد شوية.</body>');
});

db.init()
  .then(() => {
    app.listen(PORT, () => console.log('listening on ' + PORT));
  })
  .catch((err) => {
    console.error('init failed', err);
    process.exit(1);
  });
