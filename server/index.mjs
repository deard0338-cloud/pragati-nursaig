import 'dotenv/config';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import express from 'express';
import helmet from 'helmet';
import { createDatabase, getAllSiteContent } from './db.mjs';
import { getConfiguredFeedUrls, syncExternalFeeds } from './feedService.mjs';
import { isSmtpConfigured, sendEnquiryNotification } from './emailService.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.resolve(__dirname, '..');

export function createApp({ dbPath = path.join(ROOT_DIR, 'data', 'pragati.db') } = {}) {
  const db = createDatabase(dbPath);
  const app = express();

  app.use(
    helmet({
      contentSecurityPolicy: false,
    })
  );
  app.use(express.json({ limit: '1mb' }));

  // Simple in-memory rate limiter for public form submissions
  const submissionLog = new Map();
  function checkRateLimit(ip) {
    const now = Date.now();
    const recent = (submissionLog.get(ip) || []).filter((ts) => now - ts < 10 * 60 * 1000);
    if (recent.length >= 10) return false;
    recent.push(now);
    submissionLog.set(ip, recent);
    return true;
  }

  function requireAdmin(req, res, next) {
    const expected = process.env.ADMIN_PASSCODE || 'pragati0733';
    const provided = req.headers['x-admin-passcode'] || '';
    if (provided !== expected) {
      return res.status(401).json({ error: 'Invalid or missing administrator passcode.' });
    }
    return next();
  }

  app.get('/api/health', (_req, res) => {
    res.json({
      status: 'ok',
      institute: 'Pragati Nursing School',
      instituteCode: '0733',
      smtpConfigured: isSmtpConfigured(),
      configuredFeeds: getConfiguredFeedUrls().length,
    });
  });

  // Public editable site content
  app.get('/api/content', (_req, res) => {
    const content = getAllSiteContent(db);
    res.set('Cache-Control', 'public, max-age=60, stale-while-revalidate=300');
    res.json(content);
  });

  app.put('/api/content/:key', requireAdmin, (req, res) => {
    const { key } = req.params;
    const allowedKeys = new Set([
      'about',
      'syllabusNotice',
      'anmSyllabus',
      'gnmSyllabus',
      'facultyNotice',
      'faculty',
      'results',
    ]);
    if (!allowedKeys.has(key)) {
      return res.status(400).json({ error: 'Invalid content section key.' });
    }
    const { value } = req.body || {};
    if (value === undefined) {
      return res.status(400).json({ error: 'Missing content value.' });
    }
    db.prepare(
      `INSERT INTO site_content (key, value_json, updated_at)
       VALUES (?, ?, datetime('now'))
       ON CONFLICT(key) DO UPDATE SET value_json = excluded.value_json, updated_at = datetime('now')`
    ).run(key, JSON.stringify(value));

    return res.json({ updated: true, key, value });
  });

  // Admission Enquiries
  app.post('/api/enquiries', async (req, res) => {
    const ip = req.ip || 'unknown';
    if (!checkRateLimit(ip)) {
      return res.status(429).json({ error: 'Too many submissions. Please wait a few minutes and try again.' });
    }

    const {
      studentName,
      mobile,
      email = '',
      course,
      qualification,
      cityVillage,
      message = '',
      website = '', // honeypot field
    } = req.body || {};

    // Honeypot spam protection
    if (String(website).trim().length > 0) {
      return res.status(200).json({
        success: true,
        referenceCode: 'PNS-RECEIVED',
        message: 'Thank you. Your enquiry has been logged.',
      });
    }

    const cleanName = String(studentName || '').trim();
    const cleanMobile = String(mobile || '').replace(/\D/g, '');
    const cleanEmail = String(email || '').trim();
    const cleanCourse = String(course || '').trim().toUpperCase();
    const cleanQual = String(qualification || '').trim();
    const cleanCity = String(cityVillage || '').trim();
    const cleanMessage = String(message || '').trim().slice(0, 1000);

    const errors = {};
    if (cleanName.length < 2) errors.studentName = 'Please enter the student full name (at least 2 characters).';
    if (!/^[6-9]\d{9}$/.test(cleanMobile)) {
      errors.mobile = 'Please enter a valid 10-digit Indian mobile number starting with 6–9.';
    }
    if (cleanEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      errors.email = 'Please enter a valid email address.';
    }
    if (!['ANM', 'GNM'].includes(cleanCourse)) {
      errors.course = 'Please select either ANM or GNM.';
    }
    if (cleanQual.length < 2) {
      errors.qualification = 'Please specify your educational qualification (e.g., 12th Pass).';
    }
    if (cleanCity.length < 2) {
      errors.cityVillage = 'Please enter your city or village.';
    }

    if (Object.keys(errors).length > 0) {
      return res.status(400).json({ error: 'Please correct the highlighted fields.', fieldErrors: errors });
    }

    const referenceCode = `PNS-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;

    const stmt = db.prepare(`
      INSERT INTO enquiries (reference_code, student_name, mobile, email, course, qualification, city_village, message)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `);
    stmt.run(referenceCode, cleanName, cleanMobile, cleanEmail, cleanCourse, cleanQual, cleanCity, cleanMessage);

    let emailResult = { sent: false, mode: 'database_only' };
    try {
      emailResult = await sendEnquiryNotification({
        reference_code: referenceCode,
        student_name: cleanName,
        mobile: cleanMobile,
        email: cleanEmail,
        course: cleanCourse,
        qualification: cleanQual,
        city_village: cleanCity,
        message: cleanMessage,
      });
    } catch (err) {
      console.error('Optional SMTP notification failed:', err);
    }

    return res.status(201).json({
      success: true,
      referenceCode,
      deliveryMode: emailResult.mode,
      message: 'Your admission enquiry has been recorded. Our admission office will reach out to you.',
    });
  });

  app.get('/api/enquiries', requireAdmin, (_req, res) => {
    const rows = db.prepare('SELECT * FROM enquiries ORDER BY id DESC').all();
    res.json({ enquiries: rows });
  });

  app.patch('/api/enquiries/:id', requireAdmin, (req, res) => {
    const { status } = req.body || {};
    if (!['new', 'contacted', 'closed'].includes(status)) {
      return res.status(400).json({ error: 'Invalid status value.' });
    }
    const result = db.prepare('UPDATE enquiries SET status = ? WHERE id = ?').run(status, Number(req.params.id));
    if (result.changes === 0) return res.status(404).json({ error: 'Enquiry not found.' });
    return res.json({ updated: true });
  });

  // Contact Messages
  app.post('/api/contact', (req, res) => {
    const ip = req.ip || 'unknown';
    if (!checkRateLimit(ip)) {
      return res.status(429).json({ error: 'Too many submissions. Please wait a few minutes.' });
    }

    const { name, phone, email = '', subject, message, company = '' } = req.body || {};
    if (String(company).trim().length > 0) {
      return res.status(200).json({ success: true, message: 'Message received.' });
    }

    const cleanName = String(name || '').trim();
    const cleanPhone = String(phone || '').replace(/\D/g, '');
    const cleanEmail = String(email || '').trim();
    const cleanSubject = String(subject || '').trim();
    const cleanMessage = String(message || '').trim();

    if (cleanName.length < 2 || !/^[6-9]\d{9}$/.test(cleanPhone) || cleanSubject.length < 2 || cleanMessage.length < 5) {
      return res.status(400).json({ error: 'Please complete all required fields with a valid 10-digit phone number.' });
    }
    if (cleanEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      return res.status(400).json({ error: 'Please provide a valid email address.' });
    }

    db.prepare('INSERT INTO contacts (name, phone, email, subject, message) VALUES (?, ?, ?, ?, ?)').run(
      cleanName,
      cleanPhone,
      cleanEmail,
      cleanSubject,
      cleanMessage
    );

    return res.status(201).json({
      success: true,
      message: 'Your message has been sent to Pragati Nursing School.',
    });
  });

  app.get('/api/contact', requireAdmin, (_req, res) => {
    const rows = db.prepare('SELECT * FROM contacts ORDER BY id DESC').all();
    res.json({ contacts: rows });
  });

  // Live Notice Board & Automatic Feed Sync
  app.get('/api/notices', async (req, res) => {
    const category = String(req.query.category || 'All').trim();
    const search = String(req.query.q || '').trim().toLowerCase();

    // Trigger non-blocking or cached external sync
    await syncExternalFeeds(db, { force: false });

    let rows = db
      .prepare('SELECT * FROM notices ORDER BY is_pinned DESC, published_at DESC, id DESC')
      .all();

    if (category && category !== 'All') {
      rows = rows.filter((n) => n.category.toLowerCase() === category.toLowerCase());
    }
    if (search) {
      rows = rows.filter(
        (n) =>
          n.title.toLowerCase().includes(search) ||
          n.summary.toLowerCase().includes(search) ||
          n.source_name.toLowerCase().includes(search)
      );
    }

    const syncLog = db.prepare('SELECT * FROM feed_sync_log WHERE id = 1').get();
    res.set('Cache-Control', 'public, max-age=60, stale-while-revalidate=300');
    res.json({
      notices: rows,
      feedStatus: {
        configuredFeeds: getConfiguredFeedUrls().length,
        lastSyncedAt: syncLog?.last_synced_at || null,
        lastError: syncLog?.last_error || null,
      },
    });
  });

  app.post('/api/notices/refresh', async (_req, res) => {
    const result = await syncExternalFeeds(db, { force: true });
    res.json(result);
  });

  app.post('/api/notices', requireAdmin, (req, res) => {
    const { title, summary, category = 'General', publishedAt, sourceName = 'Pragati Nursing School', sourceUrl = '', isPinned = false } =
      req.body || {};

    if (!title || String(title).trim().length < 3 || !summary || String(summary).trim().length < 5) {
      return res.status(400).json({ error: 'Notice title and summary are required.' });
    }

    const allowedCategories = new Set(['ANM', 'GNM', 'Admissions', 'Examinations', 'General']);
    const validCategory = allowedCategories.has(category) ? category : 'General';
    const validDate = publishedAt && /^\d{4}-\d{2}-\d{2}$/.test(publishedAt)
      ? publishedAt
      : new Date().toISOString().slice(0, 10);

    const result = db
      .prepare(
        `INSERT INTO notices (title, summary, category, published_at, source_name, source_url, is_external, is_pinned)
         VALUES (?, ?, ?, ?, ?, ?, 0, ?)`
      )
      .run(
        String(title).trim(),
        String(summary).trim(),
        validCategory,
        validDate,
        String(sourceName).trim(),
        String(sourceUrl).trim(),
        isPinned ? 1 : 0
      );

    return res.status(201).json({ id: Number(result.lastInsertRowid), created: true });
  });

  app.delete('/api/notices/:id', requireAdmin, (req, res) => {
    const result = db.prepare('DELETE FROM notices WHERE id = ?').run(Number(req.params.id));
    if (result.changes === 0) return res.status(404).json({ error: 'Notice not found.' });
    return res.json({ deleted: true });
  });

  // Serve built frontend in production with long-term immutable caching for hashed bundles
  const distDir = path.join(ROOT_DIR, 'dist');
  if (fs.existsSync(distDir)) {
    app.use(
      '/assets',
      express.static(path.join(distDir, 'assets'), {
        maxAge: '365d',
        immutable: true,
      })
    );
    app.use(
      '/images',
      express.static(path.join(distDir, 'images'), {
        maxAge: '30d',
      })
    );
    app.use(
      express.static(distDir, {
        index: false,
        maxAge: '1h',
        setHeaders(res, filePath) {
          if (filePath.endsWith('.html')) {
            res.setHeader('Cache-Control', 'no-cache');
          }
        },
      })
    );
    app.get('*', (req, res, next) => {
      if (
        req.path.startsWith('/api') ||
        req.path.startsWith('/assets/') ||
        req.path.startsWith('/images/') ||
        req.path.startsWith('/downloads/')
      ) {
        return next();
      }
      res.set('Cache-Control', 'no-cache');
      return res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  return { app, db };
}

// Start server when run directly
const isDirectRun = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isDirectRun) {
  const PORT = Number(process.env.PORT || 3001);
  const { app, db } = createApp();

  // Optional background scheduled feed refresh (every 30 minutes when feeds are configured)
  const intervalMs = Math.max(5, Number(process.env.NOTICE_CACHE_MINUTES || 30)) * 60 * 1000;
  setInterval(() => {
    if (getConfiguredFeedUrls().length > 0) {
      syncExternalFeeds(db, { force: true }).catch((err) =>
        console.error('Scheduled feed sync error:', err)
      );
    }
  }, intervalMs).unref();

  app.listen(PORT, () => {
    console.log(`Pragati Nursing School server running at http://localhost:${PORT}`);
  });
}
