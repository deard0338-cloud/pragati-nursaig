import { Suspense, lazy, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  BookOpen,
  Building2,
  CheckCircle2,
  ClipboardEdit,
  Clock,
  Download,
  FileCheck2,
  GraduationCap,
  HeartHandshake,
  MapPin,
  MessageCircle,
  Phone,
  Stethoscope,
  Users,
} from 'lucide-react';
import { HeroSection } from '../components/HeroSection';
import { MotionReveal } from '../components/MotionReveal';
import { DocumentChecklist } from '../components/DocumentChecklist';
import { AdmissionForm } from '../components/AdmissionForm';
import { GallerySection } from '../components/GallerySection';
import { NoticeBoardSection } from '../components/NoticeBoardSection';
import { OptimizedImage } from '../components/OptimizedImage';
import { useSiteData } from '../context/SiteDataContext';
import { FACILITIES_DATA } from '../data/fallbackContent';
import { usePageMeta } from '../utils/usePageMeta';

const AdmissionEnquiryModal = lazy(() =>
  import('../components/AdmissionEnquiryModal').then((m) => ({
    default: m.AdmissionEnquiryModal,
  }))
);

export function HomePage() {
  usePageMeta(
    'A.N.M. & G.N.M. Nursing Education — Patoda, Dist. Beed',
    'Pragati Nursing School (Institute Code: 0733), Kranti Nagar, Patoda, Dist. Beed, Maharashtra. Explore 2-Year A.N.M. and 3-Year G.N.M. nursing courses and submit admission enquiries online.'
  );

  const { content } = useSiteData();
  const { about, institution } = content;
  const [enquiryModalCourse, setEnquiryModalCourse] = useState<'ANM' | 'GNM' | null>(null);

  const whatsappUrl = `https://wa.me/91${institution.whatsappNumber}?text=${encodeURIComponent(
    'Hello Pragati Nursing School (Institute Code: 0733), I would like to enquire about A.N.M. / G.N.M. admission.'
  )}`;

  return (
    <div>
      {/* 1. Cinematic Hero */}
      <HeroSection />

      {/* 2. About Pragati Nursing School */}
      <section id="about" className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <MotionReveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
              <div className="lg:col-span-5 space-y-4">
                <span className="text-xs font-bold uppercase tracking-[0.15em] text-[#F15A0A]">
                  About Institution
                </span>
                <h2 className="text-3xl sm:text-4xl font-extrabold text-[#233E70] leading-tight">
                  Committed to Responsible Nursing Education
                </h2>
                <p className="text-base text-slate-600 leading-relaxed">{about.introduction}</p>
                <p className="text-base text-slate-600 leading-relaxed">{about.philosophy}</p>
                <div className="pt-2">
                  <Link
                    to="/about"
                    className="inline-flex items-center gap-2 text-sm font-bold text-[#3159A5] hover:text-[#F15A0A] transition-colors"
                  >
                    <span>Read Full Institutional Profile</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="p-6 rounded-2xl bg-[#F5F8FC] border border-slate-200/80 space-y-3">
                  <div className="w-10 h-10 rounded-xl bg-[#233E70] text-white flex items-center justify-center">
                    <HeartHandshake className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <h3 className="text-lg font-bold text-[#233E70]">Our Vision</h3>
                  <p className="text-sm text-slate-700 leading-relaxed">{about.vision}</p>
                </div>

                <div className="p-6 rounded-2xl bg-[#F5F8FC] border border-slate-200/80 space-y-3">
                  <div className="w-10 h-10 rounded-xl bg-[#F15A0A] text-white flex items-center justify-center">
                    <Stethoscope className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <h3 className="text-lg font-bold text-[#233E70]">Our Mission</h3>
                  <p className="text-sm text-slate-700 leading-relaxed">{about.mission}</p>
                </div>

                <div className="sm:col-span-2 p-6 rounded-2xl bg-[#233E70] text-white flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="space-y-1">
                    <p className="text-xs font-bold uppercase tracking-wider text-[#F15A0A]">
                      Educational Focus
                    </p>
                    <p className="text-sm sm:text-base text-slate-100 leading-relaxed max-w-xl">
                      {about.educationFocus}
                    </p>
                  </div>
                  <Link
                    to="/admissions"
                    className="shrink-0 inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-white text-[#233E70] font-bold text-sm hover:bg-slate-100 transition-colors"
                  >
                    <span>Admission Info</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          </MotionReveal>
        </div>
      </section>

      {/* 3. Courses Showcase (Visually Distinct ANM & GNM Layouts) */}
      <section id="courses" className="py-16 sm:py-20 bg-[#F5F8FC] border-y border-slate-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <MotionReveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div>
                <span className="text-xs font-bold uppercase tracking-[0.15em] text-[#F15A0A]">
                  Academic Programs · Institute Code 0733
                </span>
                <h2 className="text-3xl sm:text-4xl font-extrabold text-[#233E70] mt-1">
                  Nursing Courses Offered
                </h2>
              </div>
              <Link
                to="/courses"
                className="inline-flex items-center gap-2 text-sm font-bold text-[#3159A5] hover:text-[#F15A0A]"
              >
                <span>Compare A.N.M. &amp; G.N.M.</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </MotionReveal>

          {/* ANM Course Feature Row */}
          <MotionReveal>
            <article className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm grid grid-cols-1 lg:grid-cols-12">
              <div className="lg:col-span-5 relative bg-slate-100 min-h-[260px]">
                <OptimizedImage
                  src="/images/anm-maternal-care.jpg"
                  alt="Nursing students practicing maternal and child care with an infant training model"
                  sizes="(max-width: 1024px) 100vw, 520px"
                  loading="lazy"
                  width={800}
                  height={600}
                  className="w-full h-full object-cover"
                />
                <span className="absolute top-4 left-4 px-3 py-1 rounded-md bg-[#233E70] text-white text-xs font-bold uppercase tracking-wider">
                  A.N.M. Program
                </span>
              </div>
              <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10 flex flex-col justify-between space-y-5">
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center gap-3 text-xs font-bold">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F5F8FC] text-[#233E70] border border-slate-200">
                      <Clock className="w-3.5 h-3.5 text-[#F15A0A]" aria-hidden="true" />
                      Duration: 2 Years
                    </span>
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F5F8FC] text-[#233E70] border border-slate-200">
                      <GraduationCap className="w-3.5 h-3.5 text-[#3159A5]" aria-hidden="true" />
                      Eligibility: 12th Pass
                    </span>
                  </div>

                  <h3 className="text-2xl sm:text-3xl font-bold text-[#233E70]">
                    Auxiliary Nurse Midwifery (A.N.M.)
                  </h3>
                  <p className="text-slate-600 leading-relaxed">
                    Gain essential nursing and midwifery skills for maternal care, child health, and community healthcare services.
                  </p>

                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-2 text-sm text-slate-700">
                    {[
                      'Maternal & Newborn Care',
                      'Community Health Outreach',
                      'Primary Healthcare Skills',
                      'Child Health & Immunization',
                    ].map((point) => (
                      <li key={point} className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-[#F15A0A] shrink-0" aria-hidden="true" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <Link
                    to="/courses/anm"
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#233E70] hover:bg-[#172A4E] text-white text-sm font-semibold transition-colors"
                  >
                    <span>Explore A.N.M. Details &amp; Syllabus</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                  <Link
                    to="/admissions?course=ANM#enquiry-form"
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-lg border border-[#F15A0A] text-[#F15A0A] hover:bg-[#F15A0A] hover:text-white text-sm font-semibold transition-colors"
                  >
                    <span>Enquire for A.N.M.</span>
                  </Link>
                  <button
                    type="button"
                    onClick={() => setEnquiryModalCourse('ANM')}
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#F15A0A] hover:bg-[#D94E06] text-white text-sm font-semibold shadow-xs transition-colors"
                  >
                    <ClipboardEdit className="w-4 h-4" aria-hidden="true" />
                    <span>Admission Enquiry</span>
                  </button>
                </div>
              </div>
            </article>
          </MotionReveal>

          {/* GNM Course Feature Row (Reversed Desktop Layout for Visual Rhythm) */}
          <MotionReveal>
            <article className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm grid grid-cols-1 lg:grid-cols-12">
              <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10 flex flex-col justify-between space-y-5 order-2 lg:order-1">
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center gap-3 text-xs font-bold">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F5F8FC] text-[#233E70] border border-slate-200">
                      <Clock className="w-3.5 h-3.5 text-[#F15A0A]" aria-hidden="true" />
                      Duration: 3 Years
                    </span>
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F5F8FC] text-[#233E70] border border-slate-200">
                      <GraduationCap className="w-3.5 h-3.5 text-[#3159A5]" aria-hidden="true" />
                      Eligibility: 12th Pass
                    </span>
                  </div>

                  <h3 className="text-2xl sm:text-3xl font-bold text-[#233E70]">
                    General Nursing &amp; Midwifery (G.N.M.)
                  </h3>
                  <p className="text-slate-600 leading-relaxed">
                    Comprehensive nursing education with clinical training in hospitals, emergency care, and community health services.
                  </p>

                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-2 text-sm text-slate-700">
                    {[
                      'Medical-Surgical Nursing',
                      'Hospital & Emergency Care',
                      'Midwifery & Pediatric Nursing',
                      'Ward Management & Internship',
                    ].map((point) => (
                      <li key={point} className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-[#3159A5] shrink-0" aria-hidden="true" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <Link
                    to="/courses/gnm"
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#233E70] hover:bg-[#172A4E] text-white text-sm font-semibold transition-colors"
                  >
                    <span>Explore G.N.M. Details &amp; Syllabus</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                  <Link
                    to="/admissions?course=GNM#enquiry-form"
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-lg border border-[#F15A0A] text-[#F15A0A] hover:bg-[#F15A0A] hover:text-white text-sm font-semibold transition-colors"
                  >
                    <span>Enquire for G.N.M.</span>
                  </Link>
                  <button
                    type="button"
                    onClick={() => setEnquiryModalCourse('GNM')}
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#F15A0A] hover:bg-[#D94E06] text-white text-sm font-semibold shadow-xs transition-colors"
                  >
                    <ClipboardEdit className="w-4 h-4" aria-hidden="true" />
                    <span>Admission Enquiry</span>
                  </button>
                </div>
              </div>

              <div className="lg:col-span-5 relative bg-slate-100 min-h-[260px] order-1 lg:order-2">
                <OptimizedImage
                  src="/images/gnm-clinical-training.jpg"
                  alt="Nursing students checking patient vitals beside a modern hospital training bed"
                  sizes="(max-width: 1024px) 100vw, 520px"
                  loading="lazy"
                  width={800}
                  height={600}
                  className="w-full h-full object-cover"
                />
                <span className="absolute top-4 left-4 px-3 py-1 rounded-md bg-[#F15A0A] text-white text-xs font-bold uppercase tracking-wider">
                  G.N.M. Program
                </span>
              </div>
            </article>
          </MotionReveal>
        </div>
      </section>

      {/* 4. Admissions Documents & Online Enquiry */}
      <section id="admissions" className="below-fold-section py-16 sm:py-20 bg-[#F5F8FC] border-y border-slate-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <MotionReveal>
            <div className="max-w-3xl">
              <span className="text-xs font-bold uppercase tracking-[0.15em] text-[#F15A0A]">
                Admissions · Institute Code 0733
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#233E70] mt-1">
                Admission Checklist &amp; Online Enquiry
              </h2>
              <p className="text-slate-600 mt-2 leading-relaxed">
                Students who have completed 12th standard can prepare the required documents below and submit an online admission enquiry directly to Pragati Nursing School.
              </p>
            </div>
          </MotionReveal>

          <MotionReveal>
            <DocumentChecklist />
          </MotionReveal>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7">
              <AdmissionForm />
            </div>

            <aside className="lg:col-span-5 space-y-5">
              <div className="bg-[#233E70] text-white rounded-2xl p-6 sm:p-8 space-y-5">
                <h3 className="text-xl font-bold">Direct Admission Helpline</h3>
                <p className="text-sm text-slate-200 leading-relaxed">
                  Speak directly with our admission desk for document verification guidance, seat availability, and campus visits at Kranti Nagar, Patoda.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {institution.phones.map((phone) => (
                    <a
                      key={phone}
                      href={`tel:+91${phone}`}
                      className="flex items-center gap-2.5 p-3 rounded-xl bg-white/10 hover:bg-white/20 text-white font-semibold text-sm transition-colors"
                    >
                      <Phone className="w-4 h-4 text-[#F15A0A] shrink-0" aria-hidden="true" />
                      <span>{phone}</span>
                    </a>
                  ))}
                </div>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-[#25D366] hover:bg-[#1FB857] text-slate-950 font-bold text-sm transition-colors"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>Enquire on WhatsApp</span>
                </a>
              </div>

              <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-3">
                <div className="flex items-center gap-2 text-[#233E70] font-bold">
                  <Download className="w-5 h-5 text-[#F15A0A]" aria-hidden="true" />
                  <h3>Admission Resources &amp; Results</h3>
                </div>
                <p className="text-sm text-slate-600">
                  Download the printable admission checklist, course overview templates, or check examination notices.
                </p>
                <div className="flex flex-wrap gap-3 pt-1">
                  <Link
                    to="/downloads"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#F5F8FC] hover:bg-slate-200/70 text-[#233E70] text-xs font-bold"
                  >
                    <FileCheck2 className="w-4 h-4 text-[#F15A0A]" aria-hidden="true" />
                    <span>Downloads Center</span>
                  </Link>
                  <Link
                    to="/results"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#F5F8FC] hover:bg-slate-200/70 text-[#233E70] text-xs font-bold"
                  >
                    <Award className="w-4 h-4 text-[#3159A5]" aria-hidden="true" />
                    <span>Results &amp; Exams</span>
                  </Link>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* 6. Facilities & Campus Learning Preview */}
      <section id="facilities" className="below-fold-section py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <MotionReveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div>
                <span className="text-xs font-bold uppercase tracking-[0.15em] text-[#F15A0A]">
                  Learning Environment
                </span>
                <h2 className="text-3xl sm:text-4xl font-extrabold text-[#233E70] mt-1">
                  Facilities &amp; Practical Training
                </h2>
              </div>
              <div className="flex items-center gap-4">
                <Link
                  to="/faculty"
                  className="inline-flex items-center gap-1.5 text-sm font-bold text-[#233E70] hover:text-[#F15A0A]"
                >
                  <Users className="w-4 h-4" aria-hidden="true" />
                  <span>Faculty &amp; Staff</span>
                </Link>
                <Link
                  to="/facilities"
                  className="inline-flex items-center gap-1.5 text-sm font-bold text-[#3159A5] hover:text-[#F15A0A]"
                >
                  <span>View All Facilities</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </MotionReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {FACILITIES_DATA.slice(0, 3).map((facility) => (
              <div
                key={facility.id}
                className="rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-xs hover:shadow-md transition-shadow flex flex-col"
              >
                <div className="aspect-[4/3] bg-slate-100 relative overflow-hidden">
                  <OptimizedImage
                    src={facility.image}
                    alt={facility.title}
                    sizes="(max-width: 768px) 100vw, 420px"
                    loading="lazy"
                    width={640}
                    height={480}
                    className="w-full h-full object-cover"
                  />
                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded bg-white/95 text-[#233E70] text-xs font-bold">
                    {facility.category}
                  </span>
                </div>
                <div className="p-5 space-y-2.5 flex-1">
                  <h3 className="text-lg font-bold text-[#233E70]">{facility.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{facility.description}</p>
                  <p className="text-[11px] text-slate-500 italic pt-1">{facility.imageLabel}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Campus & Training Gallery */}
      <section id="gallery" className="below-fold-section py-16 sm:py-20 bg-[#F5F8FC] border-y border-slate-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <MotionReveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div>
                <span className="text-xs font-bold uppercase tracking-[0.15em] text-[#F15A0A]">
                  Visual Showcase
                </span>
                <h2 className="text-3xl sm:text-4xl font-extrabold text-[#233E70] mt-1">
                  Nursing Education Gallery
                </h2>
                <p className="text-sm text-slate-600 mt-1">
                  Click any visual to inspect in high-resolution lightbox view.
                </p>
              </div>
              <Link
                to="/gallery"
                className="inline-flex items-center gap-1.5 text-sm font-bold text-[#3159A5] hover:text-[#F15A0A]"
              >
                <span>Open Full Gallery</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </MotionReveal>

          <GallerySection limit={4} />
        </div>
      </section>

      {/* 8. Latest News & Notice Board */}
      <section id="notices" className="below-fold-section py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <MotionReveal>
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.15em] text-[#F15A0A]">
                Announcements &amp; Circulars
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#233E70] mt-1">
                Latest News &amp; Notice Board
              </h2>
              <p className="text-sm sm:text-base text-slate-600 mt-1 max-w-2xl">
                Stay updated on A.N.M. &amp; G.N.M. admissions, examination schedules, and nursing education circulars.
              </p>
            </div>
          </MotionReveal>

          <NoticeBoardSection compact />
        </div>
      </section>

      {/* 9. Quick Campus Contact Strip */}
      <section className="py-14 bg-[#233E70] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="space-y-2 max-w-xl">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#F15A0A]">
              <Building2 className="w-4 h-4" aria-hidden="true" />
              <span>Visit Our Campus</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold">
              Pragati Nursing School — Patoda, Dist. Beed
            </h2>
            <p className="text-sm sm:text-base text-slate-200 inline-flex items-start gap-2">
              <MapPin className="w-4 h-4 text-[#F15A0A] shrink-0 mt-1" aria-hidden="true" />
              <span>{institution.address}</span>
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-white text-[#233E70] font-bold text-sm hover:bg-slate-100 transition-colors"
            >
              <BookOpen className="w-4 h-4 text-[#F15A0A]" aria-hidden="true" />
              <span>Contact &amp; Map</span>
            </Link>
            <Link
              to="/admissions#enquiry-form"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#F15A0A] hover:bg-[#D94E06] text-white font-bold text-sm transition-colors"
            >
              <span>Apply Now</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {enquiryModalCourse !== null && (
        <Suspense fallback={null}>
          <AdmissionEnquiryModal
            open={enquiryModalCourse !== null}
            course={enquiryModalCourse}
            onClose={() => setEnquiryModalCourse(null)}
          />
        </Suspense>
      )}
    </div>
  );
}
