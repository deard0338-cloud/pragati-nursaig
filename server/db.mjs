import fs from 'node:fs';
import path from 'node:path';
import { DatabaseSync } from 'node:sqlite';

const DEFAULT_CONTENT = {
  institution: {
    name: 'Pragati Nursing School',
    shortTagline: 'A.N.M. / G.N.M. Nursing Education',
    instituteCode: '0733',
    address: 'Kranti Nagar, Patoda, Tal. Patoda, Dist. Beed, Maharashtra.',
    phones: ['8856084808'],
    whatsappNumber: '8856084808',
    academicSessionStatus: 'Admissions Enquiry Open (Confirm exact dates with Admission Office)',
  },
  about: {
    introduction:
      'Pragati Nursing School (Institute Code: 0733), located at Kranti Nagar, Patoda, Dist. Beed, Maharashtra, is dedicated to preparing aspiring healthcare learners through structured A.N.M. and G.N.M. nursing education.',
    educationFocus:
      'Our academic approach emphasizes foundational medical sciences, maternal and child health, community healthcare outreach, and supervised clinical skill development.',
    philosophy:
      'We believe nursing education combines scientific accuracy with human empathy—training students to serve patients and families with dignity, clinical attentiveness, and professional discipline.',
    vision:
      'To contribute to the development of competent, compassionate, and responsible nursing professionals.',
    mission:
      'To provide nursing education that supports professional knowledge, practical learning, ethical responsibility, and quality healthcare service.',
    commitment:
      'Dedicated to supportive student mentorship, structured classroom instruction, practical laboratory readiness, and transparent admission guidance for prospective nursing students in Patoda, Beed, and surrounding regions.',
  },
  syllabusNotice:
    'Editable Syllabus Structure: The module outlines below serve as a structured academic template. Official subject codes, examination weightage, and prescribed university/council circulars should be confirmed directly with Pragati Nursing School (Institute Code: 0733).',
  anmSyllabus: [
    {
      year: 'First Year',
      status: 'Editable Academic Template — Confirm Official Prescribed Syllabus with Institute',
      subjects: [
        {
          code: 'ANM-101',
          title: 'Community Health Nursing',
          category: 'Theory & Community Field Practice',
          summary:
            'Foundations of community health, primary healthcare delivery, hygiene, sanitation, and rural health outreach.',
          theoryTopics: [
            'Concept of health, disease prevention, and primary healthcare principles (Placeholder — confirm official unit breakdown)',
            'Environmental sanitation, safe water, and waste disposal practices',
            'Home visiting techniques, family health records, and community assessment',
          ],
          practicalTopics: [
            'Community survey and family health folder preparation (Placeholder)',
            'Health education sessions for mothers and families',
          ],
        },
        {
          code: 'ANM-102',
          title: 'Health Promotion',
          category: 'Theory & Practical',
          summary:
            'Nutrition, human body basics, mental health awareness, and personal hygiene across life stages.',
          theoryTopics: [
            'Balanced diet, nutritional deficiency awareness, and maternal/child nutrition (Placeholder)',
            'Basic anatomy & physiology overview relevant to nursing care',
            'Personal hygiene, rest, and preventive health habits',
          ],
          practicalTopics: [
            'Anthropometric measurements and growth chart recording (Placeholder)',
            'Nutrition demonstration and dietary guidance',
          ],
        },
        {
          code: 'ANM-103',
          title: 'Primary Health Care Nursing',
          category: 'Theory & Clinical Skills',
          summary:
            'Infection control, basic nursing procedures, vital signs monitoring, first aid, and referral readiness.',
          theoryTopics: [
            'Vital signs assessment: temperature, pulse, respiration, blood pressure (Placeholder)',
            'Asepsis, sterilization, hand hygiene, and biomedical waste segregation',
            'First aid for common injuries, burns, dehydration, and emergencies',
          ],
          practicalTopics: [
            'Bed making, vital signs charting, and basic dressing techniques (Placeholder)',
            'First aid kit handling and emergency triage basics',
          ],
        },
        {
          code: 'ANM-104',
          title: 'Child Health Nursing',
          category: 'Theory & Pediatric Practice',
          summary:
            'Growth and development milestones, newborn care, immunization support, and common childhood illnesses.',
          theoryTopics: [
            'Normal growth and developmental milestones from infancy to childhood (Placeholder)',
            'Care of the newborn, breastfeeding support, and thermal protection',
            'Immunization schedule awareness and pediatric illness prevention',
          ],
          practicalTopics: [
            'Newborn assessment and weight monitoring (Placeholder)',
            'Oral rehydration therapy preparation and caregiver counseling',
          ],
        },
      ],
    },
    {
      year: 'Second Year',
      status: 'Editable Academic Template — Confirm Official Prescribed Syllabus with Institute',
      subjects: [
        {
          code: 'ANM-201',
          title: 'Midwifery',
          category: 'Theory & Maternal Care Practice',
          summary:
            'Antenatal, intranatal, and postnatal maternal care, safe delivery support, and high-risk referral awareness.',
          theoryTopics: [
            'Antenatal assessment, maternal nutrition, and warning signs during pregnancy (Placeholder)',
            'Normal labor stages, clean delivery practices, and immediate maternal care',
            'Postnatal care, lactation support, and maternal follow-up',
          ],
          practicalTopics: [
            'Antenatal check-up assistance and hemoglobin/BP monitoring (Placeholder)',
            'Maternal counseling and postnatal home care',
          ],
        },
        {
          code: 'ANM-202',
          title: 'Health Centre Management',
          category: 'Theory & Field Administration',
          summary:
            'Sub-centre organization, record keeping, stock maintenance, and coordination with community health programs.',
          theoryTopics: [
            'Organization of primary health centres and sub-centres (Placeholder)',
            'Maintenance of registers, clinic supplies, and cold-chain basics',
            'Coordination with ASHA, Anganwadi, and community health teams',
          ],
          practicalTopics: [
            'Health register documentation and clinic inventory logs (Placeholder)',
            'Community health camp planning and reporting',
          ],
        },
      ],
    },
  ],
  gnmSyllabus: [
    {
      year: 'First Year',
      status: 'Editable Academic Template — Confirm Official Prescribed Syllabus with Institute',
      subjects: [
        {
          code: 'GNM-101',
          title: 'Bio-Sciences (Anatomy, Physiology & Microbiology)',
          category: 'Theory & Lab Demonstration',
          summary:
            'Structure and function of human organ systems alongside microbiology and infection prevention principles.',
          theoryTopics: [
            'Skeletal, muscular, cardiovascular, respiratory, and digestive systems (Placeholder — confirm official hours)',
            'Basic microbiology, pathogens, immunity, and infection transmission',
            'Sterilization and disinfection methods in clinical settings',
          ],
          practicalTopics: [
            'Anatomical model identification and system demonstrations (Placeholder)',
            'Hand hygiene and aseptic handling drills',
          ],
        },
        {
          code: 'GNM-102',
          title: 'Behavioral Sciences (Psychology & Sociology)',
          category: 'Theory',
          summary:
            'Human behavior, patient communication, cultural sensitivity, and family dynamics in healthcare.',
          theoryTopics: [
            'Introduction to psychology, stress, coping, and therapeutic communication (Placeholder)',
            'Sociology of health, rural-urban healthcare factors, and community structure',
          ],
          practicalTopics: [
            'Patient communication and empathetic counseling role-plays (Placeholder)',
          ],
        },
        {
          code: 'GNM-103',
          title: 'Nursing Foundations',
          category: 'Theory & Nursing Lab',
          summary:
            'Core nursing principles, patient safety, comfort measures, vital signs, and basic clinical procedures.',
          theoryTopics: [
            'Evolution of nursing, professional ethics, and nurse-patient relationship (Placeholder)',
            'Admission, transfer, discharge, hygiene, and comfort devices',
            'Medication administration safety and clinical documentation',
          ],
          practicalTopics: [
            'Nursing skills lab procedures: bed making, vitals, catheter/wound care basics (Placeholder)',
            'First aid and basic life support orientation',
          ],
        },
        {
          code: 'GNM-104',
          title: 'Community Health Nursing – I',
          category: 'Theory & Field Practice',
          summary:
            'Community health concepts, epidemiology basics, environmental health, and preventive health education.',
          theoryTopics: [
            'Determinants of health, primary healthcare, and health education methods (Placeholder)',
            'Environmental health, nutrition education, and family assessment',
          ],
          practicalTopics: [
            'Community health mapping and health awareness talks (Placeholder)',
          ],
        },
      ],
    },
    {
      year: 'Second Year',
      status: 'Editable Academic Template — Confirm Official Prescribed Syllabus with Institute',
      subjects: [
        {
          code: 'GNM-201',
          title: 'Medical-Surgical Nursing – I & II',
          category: 'Theory & Hospital Clinical Training',
          summary:
            'Comprehensive adult patient nursing across medical, surgical, emergency, and specialty ward conditions.',
          theoryTopics: [
            'Pathophysiology and nursing management of cardiovascular, respiratory, and GI disorders (Placeholder)',
            'Pre-operative and post-operative nursing care and surgical asepsis',
            'Emergency, trauma, and critical care nursing principles',
          ],
          practicalTopics: [
            'Hospital ward clinical rotation, patient care plans, and IV/dressing observation (Placeholder)',
            'Operation theatre and recovery care orientation',
          ],
        },
        {
          code: 'GNM-202',
          title: 'Mental Health Nursing',
          category: 'Theory & Clinical Observation',
          summary:
            'Mental wellness, psychiatric nursing principles, therapeutic communication, and supportive care.',
          theoryTopics: [
            'Mental health concepts, common psychiatric conditions, and therapeutic environment (Placeholder)',
            'Crisis support and ethical legal considerations in mental health care',
          ],
          practicalTopics: [
            'Mental status observation and supportive communication exercises (Placeholder)',
          ],
        },
        {
          code: 'GNM-203',
          title: 'Child Health Nursing',
          category: 'Theory & Pediatric Clinical Practice',
          summary:
            'Neonatal care, pediatric assessment, congenital/acute conditions, and family-centered child nursing.',
          theoryTopics: [
            'Neonatal care, pediatric fluid therapy, and common childhood illnesses (Placeholder)',
            'Preventive pediatrics and immunization programs',
          ],
          practicalTopics: [
            'Pediatric ward care planning and growth monitoring (Placeholder)',
          ],
        },
      ],
    },
    {
      year: 'Third Year',
      status: 'Editable Academic Template — Confirm Official Prescribed Syllabus with Institute',
      subjects: [
        {
          code: 'GNM-301',
          title: 'Midwifery & Gynecological Nursing',
          category: 'Theory & Maternity Clinical Practice',
          summary:
            'Antenatal, intranatal, and postnatal care, obstetric emergencies, and women’s reproductive health.',
          theoryTopics: [
            'Normal and high-risk pregnancy nursing management (Placeholder)',
            'Labor room management, newborn resuscitation basics, and postnatal care',
          ],
          practicalTopics: [
            'Maternity ward & labor observation and antenatal clinic practice (Placeholder)',
          ],
        },
        {
          code: 'GNM-302',
          title: 'Community Health Nursing – II',
          category: 'Theory & Community Posting',
          summary:
            'National health programs, maternal-child outreach, school health, and rural health administration.',
          theoryTopics: [
            'National health programs, disease surveillance, and community leadership (Placeholder)',
            'School health, occupational health, and geriatric care in community',
          ],
          practicalTopics: [
            'Rural & urban community health postings and health camp coordination (Placeholder)',
          ],
        },
        {
          code: 'GNM-303',
          title: 'Nursing Education, Research & Ward Management',
          category: 'Theory & Clinical Internship',
          summary:
            'Introduction to nursing research, clinical teaching, ward supervision, and professional readiness.',
          theoryTopics: [
            'Principles of ward administration, shift handover, and quality care (Placeholder)',
            'Introduction to nursing research, ethics, and professional trends',
          ],
          practicalTopics: [
            'Supervised clinical internship, case presentations, and ward management practice (Placeholder)',
          ],
        },
      ],
    },
  ],
  facultyNotice:
    'Official faculty profiles, qualifications, and photographs are pending confirmation from Pragati Nursing School. Administrators can add and publish verified faculty records through the Institutional Content Portal without fabricating staff names.',
  faculty: [],
  results: {
    statusNote:
      'No examination statistics, pass percentages, or student rankings are published without official verification. Check official examination authority portals or contact the institute office for verified mark sheets and seat-number result updates.',
    officialLinks: [
      {
        id: 'res-office',
        title: 'Institute Examination & Result Desk',
        description:
          'Students can verify internal assessment notices, hall ticket schedules, and university/board result announcements directly at Kranti Nagar, Patoda office.',
        url: '',
        category: 'Institute Desk',
        requiresConfirmation: false,
      },
      {
        id: 'res-board',
        title: 'Official State Nursing Board / Examination Authority Portal',
        description:
          'Official external examination portal URL can be configured by the institute administrator once confirmed.',
        url: '',
        category: 'External Portal (Pending URL Confirmation)',
        requiresConfirmation: true,
      },
    ],
    announcements: [
      {
        id: 'exam-ann-1',
        title: 'Examination Schedule & Result Circulars',
        detail:
          'Official ANM and GNM examination timetables, practical schedules, and result links are updated here upon release by the examining authority.',
        dateLabel: 'Updated by Institute Office',
      },
    ],
  },
};

export function createDatabase(dbPath) {
  const dir = path.dirname(dbPath);
  fs.mkdirSync(dir, { recursive: true });

  const db = new DatabaseSync(dbPath);
  db.exec('PRAGMA journal_mode = WAL;');
  db.exec('PRAGMA foreign_keys = ON;');

  db.exec(`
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
      external_guid TEXT UNIQUE,
      is_pinned INTEGER NOT NULL DEFAULT 0,
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS site_content (
      key TEXT PRIMARY KEY,
      value_json TEXT NOT NULL,
      updated_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS feed_sync_log (
      id INTEGER PRIMARY KEY CHECK (id = 1),
      configured_feeds INTEGER NOT NULL DEFAULT 0,
      last_synced_at TEXT,
      last_error TEXT,
      last_items_added INTEGER NOT NULL DEFAULT 0
    );
  `);

  seedDefaults(db);
  return db;
}

function seedDefaults(db) {
  const existingContent = db.prepare('SELECT COUNT(*) as count FROM site_content').get();
  if (existingContent.count === 0) {
    const insertContent = db.prepare('INSERT INTO site_content (key, value_json) VALUES (?, ?)');
    for (const [key, value] of Object.entries(DEFAULT_CONTENT)) {
      insertContent.run(key, JSON.stringify(value));
    }
  }

  const existingNotices = db.prepare('SELECT COUNT(*) as count FROM notices').get();
  if (existingNotices.count === 0) {
    const insertNotice = db.prepare(`
      INSERT INTO notices (title, summary, category, published_at, source_name, source_url, is_external, external_guid, is_pinned)
      VALUES (?, ?, ?, ?, ?, ?, 0, NULL, ?)
    `);

    insertNotice.run(
      'Admissions Enquiry Open — A.N.M. (2 Years) & G.N.M. (3 Years) | Institute Code: 0733',
      'Prospective students who have passed 12th standard may submit an online admission enquiry or contact the Pragati Nursing School admission desk at Kranti Nagar, Patoda (8856084808).',
      'Admissions',
      new Date().toISOString().slice(0, 10),
      'Pragati Nursing School (Confirmed)',
      '/admissions',
      1
    );

    insertNotice.run(
      'Required Documents Checklist for ANM & GNM Admission',
      'Applicants should keep ready: 12th marksheet, 10th marksheet, Leaving certificate, Domicile / birth certificate, Nationality certificate, Caste certificate, Caste validity certificate, Family annual income certificate, and Aadhaar card.',
      'Admissions',
      new Date().toISOString().slice(0, 10),
      'Pragati Nursing School (Confirmed)',
      '/admissions#documents',
      1
    );

    insertNotice.run(
      'Interactive Syllabus Structure Published (Pending Official Circular Confirmation)',
      'Structured year-wise subject outlines for A.N.M. (2 Years) and G.N.M. (3 Years) are available for preview. Official subject codes and prescribed examination circulars should be confirmed with the institute office.',
      'General',
      new Date().toISOString().slice(0, 10),
      'Pragati Nursing School (Academic Desk)',
      '/courses',
      0
    );
  }

  const syncRow = db.prepare('SELECT COUNT(*) as count FROM feed_sync_log').get();
  if (syncRow.count === 0) {
    db.prepare(
      'INSERT INTO feed_sync_log (id, configured_feeds, last_synced_at, last_error, last_items_added) VALUES (1, 0, NULL, NULL, 0)'
    ).run();
  }

  // Ensure existing databases reflect the single official contact number 8856084808
  const instRow = db.prepare("SELECT value_json FROM site_content WHERE key = 'institution'").get();
  if (instRow?.value_json) {
    try {
      const parsed = JSON.parse(instRow.value_json);
      if (parsed.whatsappNumber !== '8856084808' || !Array.isArray(parsed.phones) || parsed.phones.length !== 1 || parsed.phones[0] !== '8856084808') {
        parsed.phones = ['8856084808'];
        parsed.whatsappNumber = '8856084808';
        db.prepare("UPDATE site_content SET value_json = ?, updated_at = datetime('now') WHERE key = 'institution'").run(JSON.stringify(parsed));
      }
    } catch {
      // Ignore parse errors
    }
  }
  db.prepare(
    "UPDATE notices SET summary = ? WHERE title LIKE 'Admissions Enquiry Open%0733%' AND summary LIKE '%9422536864%'"
  ).run(
    'Prospective students who have passed 12th standard may submit an online admission enquiry or contact the Pragati Nursing School admission desk at Kranti Nagar, Patoda (8856084808).'
  );
}

export function getAllSiteContent(db) {
  const rows = db.prepare('SELECT key, value_json, updated_at FROM site_content').all();
  const result = {};
  for (const row of rows) {
    try {
      result[row.key] = JSON.parse(row.value_json);
    } catch {
      result[row.key] = row.value_json;
    }
  }
  return result;
}
