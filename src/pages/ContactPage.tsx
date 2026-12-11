import { Link } from 'react-router-dom';
import { ExternalLink, Info, MapPin, MessageCircle, Phone } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { ContactForm } from '../components/ContactForm';
import { useSiteData } from '../context/SiteDataContext';
import { usePageMeta } from '../utils/usePageMeta';

export function ContactPage() {
  usePageMeta(
    'Contact Us',
    'Contact Pragati Nursing School (Institute Code: 0733) at Kranti Nagar, Patoda, Tal. Patoda, Dist. Beed, Maharashtra. Call 8856084808.'
  );

  const { content } = useSiteData();
  const { institution } = content;

  const whatsappUrl = `https://wa.me/91${institution.whatsappNumber}?text=${encodeURIComponent(
    'Hello Pragati Nursing School (Institute Code: 0733), I have an enquiry regarding admissions.'
  )}`;

  const mapsQuery = encodeURIComponent('Kranti Nagar, Patoda, Dist. Beed, Maharashtra');

  return (
    <div>
      <PageHeader
        eyebrow={`Contact Us · Institute Code ${institution.instituteCode}`}
        title="Reach Pragati Nursing School"
        description="Visit our campus in Patoda, Dist. Beed, call our admission helplines, connect on WhatsApp, or send a message online."
        breadcrumbLabel="Contact"
      />

      <section className="py-14 bg-[#F5F8FC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Info Column */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-7 space-y-5 shadow-xs">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#F15A0A]">
                  Campus Address
                </span>
                <h2 className="text-xl font-bold text-[#233E70] mt-1">
                  {institution.name}
                </h2>
                <div className="flex items-start gap-2.5 mt-3 text-slate-700 text-sm leading-relaxed">
                  <MapPin className="w-5 h-5 text-[#F15A0A] shrink-0 mt-0.5" aria-hidden="true" />
                  <p>{institution.address}</p>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 space-y-3">
                <span className="text-xs font-bold uppercase tracking-wider text-[#233E70]">
                  Admission Contact Numbers
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {institution.phones.map((phone) => (
                    <a
                      key={phone}
                      href={`tel:+91${phone}`}
                      className="flex items-center gap-2.5 p-3 rounded-xl bg-[#F5F8FC] hover:bg-[#233E70] text-[#233E70] hover:text-white font-bold text-sm border border-slate-200 transition-colors"
                    >
                      <Phone className="w-4 h-4 text-[#F15A0A] shrink-0" aria-hidden="true" />
                      <span>{phone}</span>
                    </a>
                  ))}
                </div>
              </div>

              <div className="pt-2 flex flex-col sm:flex-row gap-3">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[#25D366] hover:bg-[#1FB857] text-slate-950 font-bold text-sm transition-colors"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>WhatsApp Enquiry</span>
                </a>
                <Link
                  to="/admissions#enquiry-form"
                  className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[#F15A0A] hover:bg-[#D94E06] text-white font-bold text-sm transition-colors"
                >
                  <span>Admission Form</span>
                </Link>
              </div>
            </div>

            {/* Map Card */}
            <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs">
              <div className="p-4 border-b border-slate-100 flex items-center justify-between gap-2">
                <h3 className="font-bold text-sm text-[#233E70]">Patoda, Dist. Beed Location Map</h3>
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${mapsQuery}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#3159A5] hover:text-[#F15A0A]"
                >
                  <span>Open Google Maps</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
              <div className="aspect-[16/10] bg-slate-100">
                <iframe
                  title="Map of Patoda, Dist. Beed, Maharashtra"
                  src={`https://maps.google.com/maps?q=${mapsQuery}&t=&z=14&ie=UTF8&iwloc=&output=embed`}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full h-full border-0"
                />
              </div>
              <div className="p-3 bg-[#F5F8FC] text-[11px] text-slate-600 flex items-start gap-2">
                <Info className="w-3.5 h-3.5 text-[#3159A5] shrink-0 mt-0.5" aria-hidden="true" />
                <span>
                  Map centers on Kranti Nagar, Patoda, Dist. Beed area. Call 8856084808 before visiting for exact campus directions.
                </span>
              </div>
            </div>
          </div>

          {/* Right Contact Form Column */}
          <div className="lg:col-span-7">
            <ContactForm />
          </div>
        </div>
      </section>
    </div>
  );
}
