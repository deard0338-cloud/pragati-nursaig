import type { NoticeItem, SiteContent } from '../types/site';

export const FALLBACK_NOTICES: NoticeItem[] = [
  {
    id: 1,
    title: 'Admissions Enquiry Open — A.N.M. (2 Years) & G.N.M. (3 Years) | Institute Code: 0733',
    summary:
      'Prospective students who have passed 12th standard may submit an online admission enquiry or contact the Pragati Nursing School admission desk at Kranti Nagar, Patoda (8856084808).',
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

export const REQUIRED_ADMISSION_DOCUMENTS = [
  '12th Marksheet',
  '10th Marksheet',
  'Leaving Certificate',
  'Domicile / Birth Certificate',
  'Nationality Certificate',
  'Caste Certificate',
  'Caste Validity Certificate',
  'Family Annual Income Certificate',
  'Aadhaar Card',
];

export const FACILITIES_DATA = [
  {
    id: 'nursing-lab',
    title: 'Nursing Foundation & Skills Laboratory',
    category: 'Clinical Practice',
    image: '/images/nursing-skills-lab.jpg',
    imageLabel: 'Illustrative healthcare education environment (actual campus photos pending upload)',
    description:
      'Dedicated practical learning space equipped for vital signs assessment, bedside care demonstrations, maternal-child care mannequins, and aseptic technique drills.',
    highlights: ['Clinical demonstration beds', 'Anatomical & nursing models', 'Sterile procedure practice'],
  },
  {
    id: 'maternal-child-lab',
    title: 'Maternal & Child Health Training Area',
    category: 'ANM & Midwifery Focus',
    image: '/images/anm-maternal-care.jpg',
    imageLabel: 'Illustrative maternal & child nursing simulation (actual campus photos pending upload)',
    description:
      'Focused training setup supporting antenatal care orientation, newborn care simulation, growth monitoring, and community health outreach preparation.',
    highlights: ['Newborn care simulation', 'Antenatal assessment practice', 'Community health education'],
  },
  {
    id: 'clinical-ward-sim',
    title: 'Hospital Ward & Emergency Care Readiness',
    category: 'GNM Clinical Training',
    image: '/images/gnm-clinical-training.jpg',
    imageLabel: 'Illustrative clinical ward training (actual campus photos pending upload)',
    description:
      'Structured clinical orientation helping students transition smoothly into hospital wards, patient monitoring, chart documentation, and emergency nursing assistance.',
    highlights: ['Patient monitoring orientation', 'Nursing care plan charting', 'Ward discipline & hygiene'],
  },
  {
    id: 'library-study',
    title: 'Nursing Library & Academic Reading Space',
    category: 'Academic Resources',
    image: '/images/nursing-skills-lab.jpg',
    imageLabel: 'Illustrative academic reading environment (actual campus photos pending upload)',
    description:
      'Quiet academic study area supporting nursing reference textbooks, anatomy atlases, and exam preparation for ANM and GNM students.',
    highlights: ['Core nursing textbooks', 'Quiet individual study desks', 'Reference materials'],
  },
  {
    id: 'classrooms',
    title: 'Structured Lecture Classrooms',
    category: 'Theory Instruction',
    image: '/images/hero-nursing.jpg',
    imageLabel: 'Illustrative nursing education setting (actual campus photos pending upload)',
    description:
      'Dedicated classrooms designed for interactive theory lectures, audio-visual anatomical presentations, and small-group case discussions.',
    highlights: ['Interactive theory sessions', 'Small-group mentorship', 'Focused learning atmosphere'],
  },
  {
    id: 'hostel-support',
    title: 'Student Accommodation & Support Guidance',
    category: 'Student Welfare',
    image: '/images/anm-maternal-care.jpg',
    imageLabel: 'Illustrative student environment (confirm hostel availability with office)',
    description:
      'Prospective outstation students can enquire directly with the Kranti Nagar, Patoda campus office regarding student accommodation and local support options.',
    highlights: ['Confirm availability with office', 'Safe student guidance', 'Patoda campus proximity'],
  },
];

export const GALLERY_ITEMS = [
  {
    id: 'gal-1',
    title: 'Clinical Ward Readiness & Compassionate Patient Care',
    category: 'Clinical Training',
    src: '/images/hero-nursing.jpg',
    caption: 'Illustrative Nursing Education Visual — Clinical ward orientation and patient care documentation (actual Pragati Nursing School campus photos can be uploaded via the Content Portal).',
  },
  {
    id: 'gal-2',
    title: 'Maternal & Newborn Care Demonstration (ANM Focus)',
    category: 'Nursing Laboratory',
    src: '/images/anm-maternal-care.jpg',
    caption: 'Illustrative Healthcare Training Visual — Practical newborn and maternal care skill demonstration.',
  },
  {
    id: 'gal-3',
    title: 'Bedside Vitals Monitoring & Hospital Care Practice (GNM Focus)',
    category: 'Clinical Training',
    src: '/images/gnm-clinical-training.jpg',
    caption: 'Illustrative Healthcare Training Visual — Students practicing vitals monitoring and patient care planning.',
  },
  {
    id: 'gal-4',
    title: 'Nursing Skills Laboratory & Academic Library Environment',
    category: 'Learning Environment',
    src: '/images/nursing-skills-lab.jpg',
    caption: 'Illustrative Campus Learning Visual — Organized clinical skills stations and quiet academic study area.',
  },
];

export const FALLBACK_CONTENT: SiteContent = {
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
          practicalTopics: ['Patient communication and empathetic counseling role-plays (Placeholder)'],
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
          practicalTopics: ['Community health mapping and health awareness talks (Placeholder)'],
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
          practicalTopics: ['Mental status observation and supportive communication exercises (Placeholder)'],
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
          practicalTopics: ['Pediatric ward care planning and growth monitoring (Placeholder)'],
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
          practicalTopics: ['Maternity ward & labor observation and antenatal clinic practice (Placeholder)'],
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
          practicalTopics: ['Rural & urban community health postings and health camp coordination (Placeholder)'],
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
