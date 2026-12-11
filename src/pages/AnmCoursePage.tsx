import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Baby,
  BriefcaseMedical,
  CheckCircle2,
  Clock,
  GraduationCap,
  HeartPulse,
  Stethoscope,
} from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { SyllabusAccordion } from '../components/SyllabusAccordion';
import { OptimizedImage } from '../components/OptimizedImage';
import { usePageMeta } from '../utils/usePageMeta';

export function AnmCoursePage() {
  usePageMeta(
    'Auxiliary Nurse Midwifery (A.N.M.) — 2 Years',
    'Auxiliary Nurse Midwifery (A.N.M.) at Pragati Nursing School (Institute Code: 0733), Patoda. Duration: 2 Years, Eligibility: 12th Pass. View curriculum, practical learning, and admission enquiry.'
  );

  return (
    <div>
      <PageHeader
        eyebrow="Pragati Nursing School · Institute Code: 0733"
        title="Auxiliary Nurse Midwifery (A.N.M.)"
        description="Gain essential nursing and midwifery skills for maternal care, child health, and community healthcare services."
        breadcrumbLabel="A.N.M. Course"
      />

      {/* Quick Specs Bar */}
      <section className="bg-[#F5F8FC] border-b border-slate-200 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { label: 'Course Duration', value: '2 Years', icon: Clock },
            { label: 'Eligibility', value: '12th Pass', icon: GraduationCap },
            { label: 'Institute Code', value: '0733', icon: Stethoscope },
            { label: 'Primary Focus', value: 'Maternal & Community Care', icon: Baby },
          ].map((stat) => (
            <div key={stat.label} className="bg-white p-4 rounded-xl border border-slate-200 flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-[#233E70]/10 text-[#233E70] flex items-center justify-center shrink-0">
                <stat.icon className="w-5 h-5 text-[#F15A0A]" aria-hidden="true" />
              </div>
              <div>
                <p className="text-xs text-slate-500 font-medium">{stat.label}</p>
                <p className="text-sm sm:text-base font-bold text-[#233E70]">{stat.value}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Course Overview & Image */}
      <section className="py-14 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#233E70]">
              Course Overview &amp; Objectives
            </h2>
            <p className="text-slate-700 leading-relaxed">
              The 2-year Auxiliary Nurse Midwifery (A.N.M.) program focuses on preparing front-line healthcare workers who support maternal wellness, safe childbirth assistance, newborn &amp; child health, and community primary healthcare.
            </p>

            <div className="space-y-3">
              <h3 className="text-lg font-bold text-[#233E70]">Key Course Objectives</h3>
              <ul className="space-y-2.5 text-sm text-slate-700">
                {[
                  'Develop foundational skills in primary healthcare nursing, vital signs assessment, and first aid.',
                  'Build competence in antenatal, intranatal, and postnatal maternal support and midwifery care.',
                  'Understand newborn care, growth monitoring, nutrition awareness, and immunization support.',
                  'Practice community outreach, health centre record maintenance, and patient communication.',
                ].map((obj) => (
                  <li key={obj} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#F15A0A] shrink-0 mt-1" aria-hidden="true" />
                    <span>{obj}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-2 flex flex-wrap gap-3">
              <Link
                to="/admissions?course=ANM#enquiry-form"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#F15A0A] hover:bg-[#D94E06] text-white font-semibold text-sm transition-colors"
              >
                <span>Enquire for A.N.M. Admission</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link
                to="/downloads"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg border border-slate-300 hover:bg-[#F5F8FC] text-[#233E70] font-semibold text-sm transition-colors"
              >
                <span>Download A.N.M. Template PDF</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-2xl overflow-hidden border border-slate-200 shadow-md">
              <OptimizedImage
                src="/images/anm-maternal-care.jpg"
                alt="ANM students practicing newborn and maternal care in nursing laboratory"
                sizes="(max-width: 1024px) 100vw, 600px"
                loading="eager"
                width={800}
                height={600}
                className="w-full h-auto object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Practical Learning & Career Pathways */}
      <section className="py-12 bg-[#F5F8FC] border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 space-y-2.5">
            <HeartPulse className="w-6 h-6 text-[#F15A0A]" aria-hidden="true" />
            <h3 className="text-lg font-bold text-[#233E70]">Practical Learning</h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Hands-on demonstration in the Nursing Skills Laboratory covering vital signs, sterile dressing, newborn care models, and community survey documentation.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 space-y-2.5">
            <BriefcaseMedical className="w-6 h-6 text-[#3159A5]" aria-hidden="true" />
            <h3 className="text-lg font-bold text-[#233E70]">Career Opportunities</h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Graduates typically explore roles as Auxiliary Nurse Midwives, community health workers, maternity clinic assistants, and primary health centre support staff (subject to registration norms).
            </p>
          </div>

          <div className="bg-[#233E70] text-white p-6 rounded-2xl space-y-2.5">
            <GraduationCap className="w-6 h-6 text-[#F15A0A]" aria-hidden="true" />
            <h3 className="text-lg font-bold">Admission Information</h3>
            <p className="text-sm text-slate-200 leading-relaxed">
              Eligibility: 12th Pass. Confirm exact admission dates, fee details, and document verification schedule directly with the Admission Office (8856084808).
            </p>
          </div>
        </div>
      </section>

      {/* Interactive ANM Syllabus */}
      <section className="py-14 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SyllabusAccordion initialCourse="ANM" lockCourse />
        </div>
      </section>
    </div>
  );
}
