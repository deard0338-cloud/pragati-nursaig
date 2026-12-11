import { CheckCircle2, Info } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { FACILITIES_DATA } from '../data/fallbackContent';
import { OptimizedImage } from '../components/OptimizedImage';
import { usePageMeta } from '../utils/usePageMeta';

export function FacilitiesPage() {
  usePageMeta(
    'Facilities & Learning Environment',
    'Explore nursing laboratories, library, classrooms, and practical training facilities at Pragati Nursing School (Institute Code: 0733), Patoda.'
  );

  return (
    <div>
      <PageHeader
        eyebrow="Learning Environment · Code 0733"
        title="Campus & Practical Facilities"
        description="Structured educational spaces supporting nursing theory instruction, skills laboratory practice, and student learning."
        breadcrumbLabel="Facilities"
      />

      <section className="py-14 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex items-start gap-3 p-4 rounded-xl bg-[#F5F8FC] border border-slate-200 text-xs sm:text-sm text-slate-700">
            <Info className="w-4 h-4 text-[#3159A5] shrink-0 mt-0.5" aria-hidden="true" />
            <p>
              <strong>Visual Transparency:</strong> Where actual campus photographs are pending upload from the institution, illustrative healthcare education images are displayed and labeled clearly.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {FACILITIES_DATA.map((facility) => (
              <article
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
                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded bg-[#233E70]/90 text-white text-xs font-bold">
                    {facility.category}
                  </span>
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <h2 className="text-xl font-bold text-[#233E70]">{facility.title}</h2>
                    <p className="text-sm text-slate-600 leading-relaxed">{facility.description}</p>
                    <ul className="space-y-1.5 pt-2">
                      {facility.highlights.map((item) => (
                        <li key={item} className="flex items-center gap-2 text-xs font-medium text-slate-700">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#F15A0A] shrink-0" aria-hidden="true" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <p className="text-[11px] text-slate-500 italic pt-3 border-t border-slate-100">
                    {facility.imageLabel}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
