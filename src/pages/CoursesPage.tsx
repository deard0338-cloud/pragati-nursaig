import { Suspense, lazy, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ClipboardEdit, Clock, GraduationCap } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { SyllabusAccordion } from '../components/SyllabusAccordion';
import { OptimizedImage } from '../components/OptimizedImage';
import { usePageMeta } from '../utils/usePageMeta';

const AdmissionEnquiryModal = lazy(() =>
  import('../components/AdmissionEnquiryModal').then((m) => ({
    default: m.AdmissionEnquiryModal,
  }))
);

export function CoursesPage() {
  usePageMeta(
    'A.N.M. & G.N.M. Nursing Courses',
    'Explore A.N.M. (2 Years) and G.N.M. (3 Years) nursing courses at Pragati Nursing School, Patoda (Institute Code: 0733), including eligibility and interactive syllabus.'
  );
  const [enquiryModalCourse, setEnquiryModalCourse] = useState<'ANM' | 'GNM' | null>(null);

  return (
    <div>
      <PageHeader
        eyebrow="Academic Programs · Code 0733"
        title="A.N.M. & G.N.M. Nursing Courses"
        description="Structured nursing programs designed for 12th Pass students aspiring to serve in maternal care, child health, community healthcare, and hospital nursing."
        breadcrumbLabel="Courses"
      />

      <section className="py-14 bg-[#F5F8FC] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-8">
          <article className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm flex flex-col">
            <OptimizedImage
              src="/images/anm-maternal-care.jpg"
              alt="ANM maternal and child nursing training"
              sizes="(max-width: 1024px) 100vw, 600px"
              loading="eager"
              width={800}
              height={600}
              className="aspect-[16/10] w-full object-cover"
            />
            <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between space-y-4">
              <div className="space-y-3">
                <div className="flex flex-wrap gap-2 text-xs font-bold">
                  <span className="px-2.5 py-1 rounded bg-[#233E70] text-white">A.N.M.</span>
                  <span className="px-2.5 py-1 rounded bg-slate-100 text-[#233E70] inline-flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-[#F15A0A]" aria-hidden="true" /> 2 Years
                  </span>
                  <span className="px-2.5 py-1 rounded bg-slate-100 text-[#233E70] inline-flex items-center gap-1">
                    <GraduationCap className="w-3.5 h-3.5 text-[#3159A5]" aria-hidden="true" /> 12th Pass
                  </span>
                </div>
                <h2 className="text-2xl font-bold text-[#233E70]">
                  Auxiliary Nurse Midwifery (A.N.M.)
                </h2>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Gain essential nursing and midwifery skills for maternal care, child health, and community healthcare services.
                </p>
              </div>
              <div className="flex flex-wrap gap-3 pt-2">
                <Link
                  to="/courses/anm"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#233E70] hover:bg-[#172A4E] text-white text-sm font-semibold"
                >
                  <span>Full A.N.M. Page</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <Link
                  to="/admissions?course=ANM#enquiry-form"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-[#F15A0A] text-[#F15A0A] hover:bg-[#F15A0A] hover:text-white text-sm font-semibold transition-colors"
                >
                  <span>Apply for A.N.M.</span>
                </Link>
                <button
                  type="button"
                  onClick={() => setEnquiryModalCourse('ANM')}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#F15A0A] hover:bg-[#D94E06] text-white text-sm font-semibold transition-colors"
                >
                  <ClipboardEdit className="w-4 h-4" aria-hidden="true" />
                  <span>Admission Enquiry</span>
                </button>
              </div>
            </div>
          </article>

          <article className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm flex flex-col">
            <OptimizedImage
              src="/images/gnm-clinical-training.jpg"
              alt="GNM hospital clinical training"
              sizes="(max-width: 1024px) 100vw, 600px"
              loading="eager"
              width={800}
              height={600}
              className="aspect-[16/10] w-full object-cover"
            />
            <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between space-y-4">
              <div className="space-y-3">
                <div className="flex flex-wrap gap-2 text-xs font-bold">
                  <span className="px-2.5 py-1 rounded bg-[#F15A0A] text-white">G.N.M.</span>
                  <span className="px-2.5 py-1 rounded bg-slate-100 text-[#233E70] inline-flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-[#F15A0A]" aria-hidden="true" /> 3 Years
                  </span>
                  <span className="px-2.5 py-1 rounded bg-slate-100 text-[#233E70] inline-flex items-center gap-1">
                    <GraduationCap className="w-3.5 h-3.5 text-[#3159A5]" aria-hidden="true" /> 12th Pass
                  </span>
                </div>
                <h2 className="text-2xl font-bold text-[#233E70]">
                  General Nursing &amp; Midwifery (G.N.M.)
                </h2>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Comprehensive nursing education with clinical training in hospitals, emergency care, and community health services.
                </p>
              </div>
              <div className="flex flex-wrap gap-3 pt-2">
                <Link
                  to="/courses/gnm"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#233E70] hover:bg-[#172A4E] text-white text-sm font-semibold"
                >
                  <span>Full G.N.M. Page</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <Link
                  to="/admissions?course=GNM#enquiry-form"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-[#F15A0A] text-[#F15A0A] hover:bg-[#F15A0A] hover:text-white text-sm font-semibold transition-colors"
                >
                  <span>Apply for G.N.M.</span>
                </Link>
                <button
                  type="button"
                  onClick={() => setEnquiryModalCourse('GNM')}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#F15A0A] hover:bg-[#D94E06] text-white text-sm font-semibold transition-colors"
                >
                  <ClipboardEdit className="w-4 h-4" aria-hidden="true" />
                  <span>Admission Enquiry</span>
                </button>
              </div>
            </div>
          </article>
        </div>
      </section>

      <section className="py-14 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SyllabusAccordion />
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
