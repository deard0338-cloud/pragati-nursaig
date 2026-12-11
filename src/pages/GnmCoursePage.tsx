import { Link } from 'react-router-dom';
import {
  Activity,
  ArrowRight,
  CheckCircle2,
  Clock,
  GraduationCap,
  Hospital,
  Stethoscope,
} from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { SyllabusAccordion } from '../components/SyllabusAccordion';
import { OptimizedImage } from '../components/OptimizedImage';
import { usePageMeta } from '../utils/usePageMeta';

export function GnmCoursePage() {
  usePageMeta(
    'General Nursing & Midwifery (G.N.M.) — 3 Years',
    'General Nursing & Midwifery (G.N.M.) at Pragati Nursing School (Institute Code: 0733), Patoda. Duration: 3 Years, Eligibility: 12th Pass. View curriculum, clinical training, and admission enquiry.'
  );

  return (
    <div>
      <PageHeader
        eyebrow="Pragati Nursing School · Institute Code: 0733"
        title="General Nursing & Midwifery (G.N.M.)"
        description="Comprehensive nursing education with clinical training in hospitals, emergency care, and community health services."
        breadcrumbLabel="G.N.M. Course"
      />

      {/* Distinct Dark-Accent Clinical Overview Header */}
      <section className="py-14 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 order-2 lg:order-1">
            <div className="rounded-2xl overflow-hidden border border-slate-200 shadow-md">
              <OptimizedImage
                src="/images/gnm-clinical-training.jpg"
                alt="GNM nursing students checking vitals beside hospital clinical training bed"
                sizes="(max-width: 1024px) 100vw, 600px"
                loading="eager"
                width={800}
                height={600}
                className="w-full h-auto object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-6 order-1 lg:order-2 space-y-5">
            <div className="flex flex-wrap gap-2.5 text-xs font-bold">
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#233E70] text-white">
                <Clock className="w-3.5 h-3.5 text-[#F15A0A]" aria-hidden="true" />
                Duration: 3 Years
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#F5F8FC] text-[#233E70] border border-slate-200">
                <GraduationCap className="w-3.5 h-3.5 text-[#3159A5]" aria-hidden="true" />
                Eligibility: 12th Pass
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#F5F8FC] text-[#233E70] border border-slate-200">
                <Stethoscope className="w-3.5 h-3.5 text-[#F15A0A]" aria-hidden="true" />
                Institute Code: 0733
              </span>
            </div>

            <h2 className="text-2xl sm:text-3xl font-bold text-[#233E70]">
              Course Overview &amp; Clinical Scope
            </h2>
            <p className="text-slate-700 leading-relaxed">
              The 3-year General Nursing &amp; Midwifery (G.N.M.) program builds broad clinical proficiency across medical-surgical wards, pediatric care, midwifery, mental health nursing, and community health outreach.
            </p>

            <div className="space-y-3">
              <h3 className="text-lg font-bold text-[#233E70]">Program Objectives</h3>
              <ul className="space-y-2.5 text-sm text-slate-700">
                {[
                  'Master foundational bio-sciences, anatomy, physiology, microbiology, and nursing foundations.',
                  'Develop bedside clinical competence across medical, surgical, emergency, and pediatric wards.',
                  'Gain structured maternal-child health and midwifery clinical training.',
                  'Learn ward management, patient documentation, clinical ethics, and team coordination.',
                ].map((obj) => (
                  <li key={obj} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#3159A5] shrink-0 mt-1" aria-hidden="true" />
                    <span>{obj}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-2 flex flex-wrap gap-3">
              <Link
                to="/admissions?course=GNM#enquiry-form"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#F15A0A] hover:bg-[#D94E06] text-white font-semibold text-sm transition-colors"
              >
                <span>Enquire for G.N.M. Admission</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link
                to="/downloads"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg border border-slate-300 hover:bg-[#F5F8FC] text-[#233E70] font-semibold text-sm transition-colors"
              >
                <span>Download G.N.M. Template PDF</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Curriculum Highlights & Career Opportunities */}
      <section className="py-12 bg-[#F5F8FC] border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 space-y-2.5">
            <Hospital className="w-6 h-6 text-[#3159A5]" aria-hidden="true" />
            <h3 className="text-lg font-bold text-[#233E70]">Practical Clinical Training</h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Progressive learning from Nursing Foundation labs to clinical observation in medical-surgical wards, maternity care, pediatrics, and supervised final-year internship.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 space-y-2.5">
            <Activity className="w-6 h-6 text-[#F15A0A]" aria-hidden="true" />
            <h3 className="text-lg font-bold text-[#233E70]">Career Opportunities</h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Prepares learners for clinical nursing roles in hospitals, emergency care units, maternity centres, clinics, and community healthcare programs (subject to council registration).
            </p>
          </div>

          <div className="bg-[#233E70] text-white p-6 rounded-2xl space-y-2.5">
            <GraduationCap className="w-6 h-6 text-[#F15A0A]" aria-hidden="true" />
            <h3 className="text-lg font-bold">Admission Guidance</h3>
            <p className="text-sm text-slate-200 leading-relaxed">
              Eligibility: 12th Pass. Contact Pragati Nursing School admission helpline (8856084808) to confirm document requirements and admission counseling.
            </p>
          </div>
        </div>
      </section>

      {/* Interactive GNM Syllabus */}
      <section className="py-14 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SyllabusAccordion initialCourse="GNM" lockCourse />
        </div>
      </section>
    </div>
  );
}
