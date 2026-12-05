import { FALLBACK_CONTENT } from '../src/data/fallbackContent';

interface D1PreparedStatement {
  bind(...values: unknown[]): D1PreparedStatement;
  first<T = Record<string, unknown>>(): Promise<T | null>;
  all<T = Record<string, unknown>>(): Promise<{ results: T[] }>;
  run(): Promise<{ success: boolean; meta?: { last_row_id?: number; changes?: number } }>;
}

interface D1Database {
  prepare(query: string): D1PreparedStatement;
  exec(query: string): Promise<unknown>;
}

interface Fetcher {
  fetch(input: RequestInfo | URL, init?: RequestInit): Promise<Response>;
}

interface Env {
  ASSETS: Fetcher;
  DB?: D1Database;
  ADMIN_PASSCODE?: string;
  NOTICE_FEED_URLS?: string;
  ENQUIRY_WEBHOOK_URL?: string;
}

const DEFAULT_NOTICES = [
  {
    id: 1,
    title: 'Admissions Enquiry Open — A.N.M. (2 Years) & G.N.M. (3 Years) | Institute Code: 0733',
    summary:
      'Prospective students who have passed 12th standard may submit an online admission enquiry or contact the Pragati Nursing School admission desk at Kranti Nagar, Patoda (9422536864, 9673323264, 8856084808, 9420411522).',
    category: 'Admissions',
    published_at: '2026-12-05',
    source_name: 'Pragati Nursing School (Confirmed)',
    source_url: '/admissions',
    is_external: 0,
    is_pinned: 1,
  },
  {
    id: 2,
    title: 'Required Documents Checklist for ANM & GNM Admission',
    summary:
      'Applicants should keep ready: 12th marksheet, 10th marksheet, Leaving certificate, Domicile / birth certificate, Nationality certificate, Caste certificate, Caste validity certificate, Family annual income certificate, and Aadhaar card.',
    category: 'Admissions',
    published_at: '2026-12-05',
    source_name: 'Pragati Nursing School (Confirmed)',
    source_url: '/admissions#documents',
    is_external: 0,
    is_pinned: 1,
  },
  {
    id: 3,
    title: 'Interactive Syllabus Structure Published (Pending Official Circular Confirmation)',
    summary:
      'Structured year-wise subject outlines for A.N.M. (2 Years) and G.N.M. (3 Years) are available for preview. Official subject codes and prescribed examination circulars should be confirmed with the institute office.',
    category: 'General',
    published_at: '2026-12-05',
    source_name: 'Pragati Nursing School (Academic Desk)',
    source_url: '/courses',
    is_external: 0,
    is_pinned: 0,
  },
];

function json(data: unknown, status = 200): Response {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
}

function isAuthorized(request: Request, env: Env): boolean {
  const expected = env.ADMIN_PASSCODE || 'pragati0733';
  const provided = request.headers.get('x-admin-passcode') || '';
  return provided === expected;
}

async function ensureD1Tables(db: D1Database) {
  await db.exec(`
    CREATE TABLE IF NOT EXISTS enquiries (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      reference_code TEXT NOT NULL UNIQUE,
      student_name TEXT NOT NULL,
      mobile TEXT NOT NULL,
      email TEXT,
      course TEXT NOT NULL,
      qualification TEXT NOT NULL,
      city_village TEXT NOT NULL,
      message TEXT,
      status TEXT NOT NULL DEFAULT 'new',
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );
    CREATE TABLE IF NOT EXISTS contacts (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      phone TEXT NOT NULL,
      email TEXT,
      subject TEXT NOT NULL,
      message TEXT NOT NULL,
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );
    CREATE TABLE IF NOT EXISTS notices (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      summary TEXT NOT NULL,
      category TEXT NOT NULL,
      published_at TEXT NOT NULL,
      source_name TEXT NOT NULL,
      source_url TEXT,
      is_external INTEGER NOT NULL DEFAULT 0,
      is_pinned INTEGER NOT NULL DEFAULT 0,
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );
    CREATE TABLE IF NOT EXISTS site_content (
      key TEXT PRIMARY KEY,
      value_json TEXT NOT NULL,
      updated_at TEXT NOT NULL DEFAULT (datetime('now'))
    );
  `);
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);
    const { pathname } = url;

    if (!pathname.startsWith('/api/')) {
      return env.ASSETS.fetch(request);
    }

    if (pathname === '/api/health' && request.method === 'GET') {
      return json({
        status: 'ok',
        runtime: 'cloudflare-workers',
        institute: 'Pragati Nursing School',
        instituteCode: '0733',
        d1Configured: Boolean(env.DB),
        webhookConfigured: Boolean(env.ENQUIRY_WEBHOOK_URL),
      });
    }

    if (pathname === '/api/content' && request.method === 'GET') {
      if (env.DB) {
        await ensureD1Tables(env.DB);
        const rows = await env.DB.prepare('SELECT key, value_json FROM site_content').all<{
          key: string;
          value_json: string;
        }>();
        const merged: Record<string, unknown> = { ...FALLBACK_CONTENT };
        for (const r of rows.results) {
          try {
            merged[r.key] = JSON.parse(r.value_json);
          } catch {
            // Keep default
          }
        }
        return json(merged);
      }
      return json(FALLBACK_CONTENT);
    }

    if (pathname.startsWith('/api/content/') && request.method === 'PUT') {
      if (!isAuthorized(request, env)) {
        return json({ error: 'Invalid or missing administrator passcode.' }, 401);
      }
      if (!env.DB) {
        return json(
          { error: 'Bind a Cloudflare D1 database (binding name: DB) in Workers settings to persist content edits.' },
          503
        );
      }
      await ensureD1Tables(env.DB);
      const key = pathname.replace('/api/content/', '');
      const body = (await request.json().catch(() => ({}))) as { value?: unknown };
      if (body.value === undefined) return json({ error: 'Missing content value.' }, 400);
      await env.DB.prepare(
        `INSERT INTO site_content (key, value_json, updated_at)
         VALUES (?, ?, datetime('now'))
         ON CONFLICT(key) DO UPDATE SET value_json = excluded.value_json, updated_at = datetime('now')`
      )
        .bind(key, JSON.stringify(body.value))
        .run();
      return json({ updated: true, key, value: body.value });
    }

    if (pathname === '/api/notices' && request.method === 'GET') {
      const category = (url.searchParams.get('category') || 'All').trim();
      const q = (url.searchParams.get('q') || '').trim().toLowerCase();

      let list = [...DEFAULT_NOTICES];
      if (env.DB) {
        await ensureD1Tables(env.DB);
        const rows = await env.DB.prepare(
          'SELECT * FROM notices ORDER BY is_pinned DESC, published_at DESC, id DESC'
        ).all<(typeof DEFAULT_NOTICES)[number]>();
        if (rows.results.length > 0) {
          list = rows.results;
        }
      }

      if (category && category !== 'All') {
        list = list.filter((n) => n.category.toLowerCase() === category.toLowerCase());
      }
      if (q) {
        list = list.filter(
          (n) =>
            n.title.toLowerCase().includes(q) ||
            n.summary.toLowerCase().includes(q) ||
            n.source_name.toLowerCase().includes(q)
        );
      }

      return json({
        notices: list,
        feedStatus: {
          configuredFeeds: (env.NOTICE_FEED_URLS || '').split(',').filter((u) => u.trim()).length,
          lastSyncedAt: null,
          lastError: null,
        },
      });
    }

    if (pathname === '/api/notices/refresh' && request.method === 'POST') {
      return json({
        configuredFeeds: (env.NOTICE_FEED_URLS || '').split(',').filter((u) => u.trim()).length,
        synced: false,
        lastSyncedAt: null,
      });
    }

    if (pathname === '/api/notices' && request.method === 'POST') {
      if (!isAuthorized(request, env)) return json({ error: 'Unauthorized.' }, 401);
      if (!env.DB) {
        return json({ error: 'Bind a Cloudflare D1 database (DB) to add notices online.' }, 503);
      }
      await ensureD1Tables(env.DB);
      const body = (await request.json().catch(() => ({}))) as Record<string, string>;
      if (!body.title || !body.summary) return json({ error: 'Title and summary are required.' }, 400);
      const res = await env.DB.prepare(
        `INSERT INTO notices (title, summary, category, published_at, source_name, source_url, is_external, is_pinned)
         VALUES (?, ?, ?, ?, ?, ?, 0, 0)`
      )
        .bind(
          body.title.trim(),
          body.summary.trim(),
          body.category || 'General',
          new Date().toISOString().slice(0, 10),
          body.sourceName || 'Pragati Nursing School',
          body.sourceUrl || ''
        )
        .run();
      return json({ id: res.meta?.last_row_id || 1, created: true }, 201);
    }

    if (pathname.startsWith('/api/notices/') && request.method === 'DELETE') {
      if (!isAuthorized(request, env)) return json({ error: 'Unauthorized.' }, 401);
      if (!env.DB) return json({ error: 'D1 database not bound.' }, 503);
      await ensureD1Tables(env.DB);
      const id = Number(pathname.replace('/api/notices/', ''));
      await env.DB.prepare('DELETE FROM notices WHERE id = ?').bind(id).run();
      return json({ deleted: true });
    }

    if (pathname === '/api/enquiries' && request.method === 'POST') {
      const body = (await request.json().catch(() => ({}))) as Record<string, string>;
      if (String(body.website || '').trim().length > 0) {
        return json({ success: true, referenceCode: 'PNS-RECEIVED', message: 'Enquiry received.' });
      }

      const cleanName = String(body.studentName || '').trim();
      const cleanMobile = String(body.mobile || '').replace(/\D/g, '');
      const cleanEmail = String(body.email || '').trim();
      const cleanCourse = String(body.course || '').trim().toUpperCase();
      const cleanQual = String(body.qualification || '').trim();
      const cleanCity = String(body.cityVillage || '').trim();
      const cleanMsg = String(body.message || '').trim().slice(0, 1000);

      if (cleanName.length < 2 || !/^[6-9]\d{9}$/.test(cleanMobile) || !['ANM', 'GNM'].includes(cleanCourse) || cleanQual.length < 2 || cleanCity.length < 2) {
        return json({ error: 'Please complete all required fields with a valid 10-digit mobile number.' }, 400);
      }

      const referenceCode = `PNS-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;
      let saved = false;

      if (env.DB) {
        await ensureD1Tables(env.DB);
        await env.DB.prepare(
          `INSERT INTO enquiries (reference_code, student_name, mobile, email, course, qualification, city_village, message)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?)`
        )
          .bind(referenceCode, cleanName, cleanMobile, cleanEmail, cleanCourse, cleanQual, cleanCity, cleanMsg)
          .run();
        saved = true;
      }

      if (env.ENQUIRY_WEBHOOK_URL) {
        await fetch(env.ENQUIRY_WEBHOOK_URL, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            referenceCode,
            studentName: cleanName,
            mobile: cleanMobile,
            email: cleanEmail,
            course: cleanCourse,
            qualification: cleanQual,
            cityVillage: cleanCity,
            message: cleanMsg,
          }),
        });
        saved = true;
      }

      if (!saved) {
        return json(
          {
            error:
              'Online storage (D1 database or webhook) is not connected yet on this Cloudflare deployment. Please call 9422536864 / 9673323264 or use WhatsApp.',
          },
          503
        );
      }

      return json(
        {
          success: true,
          referenceCode,
          deliveryMode: env.DB ? 'd1_database' : 'webhook',
          message: 'Your admission enquiry has been recorded. Our admission office will reach out to you.',
        },
        201
      );
    }

    if (pathname === '/api/enquiries' && request.method === 'GET') {
      if (!isAuthorized(request, env)) return json({ error: 'Unauthorized.' }, 401);
      if (!env.DB) return json({ enquiries: [] });
      await ensureD1Tables(env.DB);
      const rows = await env.DB.prepare('SELECT * FROM enquiries ORDER BY id DESC').all();
      return json({ enquiries: rows.results });
    }

    if (pathname.startsWith('/api/enquiries/') && request.method === 'PATCH') {
      if (!isAuthorized(request, env)) return json({ error: 'Unauthorized.' }, 401);
      if (!env.DB) return json({ error: 'D1 database not bound.' }, 503);
      await ensureD1Tables(env.DB);
      const id = Number(pathname.replace('/api/enquiries/', ''));
      const body = (await request.json().catch(() => ({}))) as { status?: string };
      if (!['new', 'contacted', 'closed'].includes(body.status || '')) {
        return json({ error: 'Invalid status' }, 400);
      }
      await env.DB.prepare('UPDATE enquiries SET status = ? WHERE id = ?').bind(body.status, id).run();
      return json({ updated: true });
    }

    if (pathname === '/api/contact' && request.method === 'POST') {
      const body = (await request.json().catch(() => ({}))) as Record<string, string>;
      if (String(body.company || '').trim().length > 0) {
        return json({ success: true, message: 'Message received.' });
      }
      const cleanName = String(body.name || '').trim();
      const cleanPhone = String(body.phone || '').replace(/\D/g, '');
      const cleanSubject = String(body.subject || '').trim();
      const cleanMessage = String(body.message || '').trim();
      if (cleanName.length < 2 || !/^[6-9]\d{9}$/.test(cleanPhone) || cleanSubject.length < 2 || cleanMessage.length < 5) {
        return json({ error: 'Please complete all required fields with a valid 10-digit phone number.' }, 400);
      }

      if (env.DB) {
        await ensureD1Tables(env.DB);
        await env.DB.prepare(
          'INSERT INTO contacts (name, phone, email, subject, message) VALUES (?, ?, ?, ?, ?)'
        )
          .bind(cleanName, cleanPhone, String(body.email || '').trim(), cleanSubject, cleanMessage)
          .run();
        return json({ success: true, message: 'Your message has been sent to Pragati Nursing School.' }, 201);
      }

      if (env.ENQUIRY_WEBHOOK_URL) {
        await fetch(env.ENQUIRY_WEBHOOK_URL, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ type: 'contact', ...body }),
        });
        return json({ success: true, message: 'Your message has been sent to Pragati Nursing School.' }, 201);
      }

      return json(
        {
          error:
            'Online contact storage (D1 database or webhook) is not connected yet on this Cloudflare deployment. Please call 9422536864 directly.',
        },
        503
      );
    }

    if (pathname === '/api/contact' && request.method === 'GET') {
      if (!isAuthorized(request, env)) return json({ error: 'Unauthorized.' }, 401);
      if (!env.DB) return json({ contacts: [] });
      await ensureD1Tables(env.DB);
      const rows = await env.DB.prepare('SELECT * FROM contacts ORDER BY id DESC').all();
      return json({ contacts: rows.results });
    }

    return json({ error: 'API endpoint not found.' }, 404);
  },
};
