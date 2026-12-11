import { useEffect, useId, useRef, useState } from 'react';
import { AlertCircle, CheckCircle2, Loader2, Send } from 'lucide-react';
import { attachAccessibleValidation } from '../utils/formValidation';
import { sendAdmissionEnquiryEmail } from '../services/emailService';

interface AdmissionFormProps {
  defaultCourse?: 'ANM' | 'GNM';
}

function generateFallbackReferenceCode(): string {
  const year = new Date().getFullYear();
  const suffix = Math.floor(1000 + Math.random() * 9000);
  return `PNS-${year}-${suffix}`;
}

export function AdmissionForm({ defaultCourse = 'ANM' }: AdmissionFormProps) {
  const formRef = useRef<HTMLFormElement>(null);
  const submitLockRef = useRef(false);
  const lastSubmittedRef = useRef<{ signature: string; at: number } | null>(null);
  const uid = useId();
  const headingId = `${uid}-heading`;
  const [course, setCourse] = useState<'ANM' | 'GNM'>(defaultCourse);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [successInfo, setSuccessInfo] = useState<{
    referenceCode: string;
    message: string;
    deliveryMode: string;
  } | null>(null);

  useEffect(() => {
    setCourse(defaultCourse);
  }, [defaultCourse]);

  useEffect(() => {
    return attachAccessibleValidation(formRef.current);
  }, []);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (submitLockRef.current || submitting) return;
    setSubmitError(null);

    const form = e.currentTarget;
    if (!form.checkValidity()) {
      // Trigger invalid state on all failing controls without spawning native overlapping tooltips
      form
        .querySelectorAll<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>(
          'input, select, textarea'
        )
        .forEach((el) => {
          if (!el.validity.valid) {
            el.classList.add('user-invalid-fallback');
            el.dispatchEvent(new Event('invalid', { bubbles: false }));
          }
        });
      const firstInvalid = form.querySelector<HTMLElement>(':invalid');
      firstInvalid?.focus();
      return;
    }

    const formData = new FormData(form);
    const selectedCourse = (String(formData.get('course') || course).toUpperCase() === 'GNM'
      ? 'GNM'
      : 'ANM') as 'ANM' | 'GNM';

    const payload = {
      studentName: String(formData.get('studentName') || '').trim(),
      mobile: String(formData.get('mobile') || '').replace(/\D/g, ''),
      email: String(formData.get('email') || '').trim(),
      course: selectedCourse,
      qualification: String(formData.get('qualification') || '').trim(),
      cityVillage: String(formData.get('cityVillage') || '').trim(),
      message: String(formData.get('message') || '').trim(),
      website: String(formData.get('website') || '').trim(),
    };

    // Honeypot spam protection: do not dispatch EmailJS if hidden trap field is filled
    if (payload.website.length > 0) {
      setSuccessInfo({
        referenceCode: 'PNS-RECEIVED',
        message: 'Thank you. Your enquiry has been logged.',
        deliveryMode: 'filtered',
      });
      form.reset();
      return;
    }

    // Prevent accidental duplicate submissions within 30 seconds
    const signature = JSON.stringify([
      payload.course,
      payload.studentName.toLowerCase(),
      payload.mobile,
      payload.email.toLowerCase(),
      payload.qualification.toLowerCase(),
      payload.cityVillage.toLowerCase(),
      payload.message.toLowerCase(),
    ]);
    const now = Date.now();
    if (
      lastSubmittedRef.current &&
      lastSubmittedRef.current.signature === signature &&
      now - lastSubmittedRef.current.at < 30_000
    ) {
      setSubmitError(
        'This admission enquiry was already sent just now. Please wait before submitting duplicate details.'
      );
      return;
    }

    submitLockRef.current = true;
    setSubmitting(true);
    try {
      let referenceCode = generateFallbackReferenceCode();
      let backendSaved = false;

      try {
        const res = await fetch('/api/enquiries', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });
        const data = await res.json().catch(() => ({}));
        if (res.ok && data.referenceCode) {
          referenceCode = data.referenceCode;
          backendSaved = true;
        } else if (res.status === 400 || res.status === 429) {
          setSubmitError(data.error || 'Could not submit enquiry. Please verify your details.');
          return;
        }
      } catch {
        // Proceed with EmailJS delivery even when optional backend API is unavailable
      }

      await sendAdmissionEnquiryEmail({
        referenceCode,
        studentName: payload.studentName,
        mobile: payload.mobile,
        email: payload.email,
        course: payload.course,
        qualification: payload.qualification,
        cityVillage: payload.cityVillage,
        message: payload.message,
      });

      lastSubmittedRef.current = { signature, at: Date.now() };
      setSuccessInfo({
        referenceCode,
        message:
          'Your admission enquiry has been sent to our admission office email. Our team will contact you shortly.',
        deliveryMode: backendSaved ? 'emailjs_and_database' : 'emailjs',
      });
      form.reset();
    } catch (err) {
      const detail =
        err && typeof err === 'object' && 'text' in err && typeof err.text === 'string'
          ? err.text
          : err instanceof Error
            ? err.message
            : '';
      setSubmitError(
        detail
          ? `Could not send admission email (${detail}). Please verify the EmailJS configuration or call 8856084808 directly.`
          : 'Unable to send admission email right now. Please check your connection or call 8856084808 directly.'
      );
    } finally {
      submitLockRef.current = false;
      setSubmitting(false);
    }
  };

  if (successInfo) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="bg-emerald-50 border border-emerald-200 rounded-2xl p-6 sm:p-8 space-y-4"
      >
        <div className="flex items-start gap-3">
          <CheckCircle2 className="w-7 h-7 text-emerald-700 shrink-0 mt-0.5" aria-hidden="true" />
          <div>
            <h3 className="text-xl font-bold text-emerald-950">Admission Enquiry Submitted</h3>
            <p className="text-sm text-emerald-800 mt-1">{successInfo.message}</p>
          </div>
        </div>

        <div className="bg-white border border-emerald-200 rounded-xl p-4 flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Enquiry Reference Code
            </p>
            <p className="text-lg font-extrabold font-mono text-[#233E70]">
              {successInfo.referenceCode}
            </p>
          </div>
          <span className="text-xs font-medium px-2.5 py-1 rounded bg-emerald-100 text-emerald-900">
            {successInfo.deliveryMode === 'emailjs_and_database'
              ? 'Email Sent & Saved to Database'
              : successInfo.deliveryMode === 'emailjs'
                ? 'Email Sent via EmailJS'
                : 'Enquiry Received'}
          </span>
        </div>

        <p className="text-xs text-emerald-900">
          For urgent admission guidance, call Pragati Nursing School at{' '}
          <a href="tel:+918856084808" className="font-bold underline">
            8856084808
          </a>
          .
        </p>

        <button
          type="button"
          onClick={() => setSuccessInfo(null)}
          className="px-4 py-2.5 rounded-lg bg-[#233E70] text-white text-sm font-semibold hover:bg-[#172A4E] transition-colors"
        >
          Submit Another Enquiry
        </button>
      </div>
    );
  }

  return (
    <form
      ref={formRef}
      method="POST"
      action="/api/enquiries"
      aria-labelledby={headingId}
      onSubmit={handleSubmit}
      className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-sm space-y-5"
      noValidate
    >
      <div>
        <span className="text-xs font-bold uppercase tracking-wider text-[#F15A0A]">
          Online Admission Desk · Code 0733
        </span>
        <h3 id={headingId} className="text-2xl font-bold text-[#233E70] mt-1">
          Admission Enquiry Form
        </h3>
        <p className="text-sm text-slate-600 mt-1">
          Submit your details for A.N.M. or G.N.M. admission counseling. Fields marked{' '}
          <span className="text-red-600 font-semibold">*</span> are required.
        </p>
      </div>

      {submitError && (
        <div
          role="alert"
          className="flex items-start gap-2.5 p-3.5 rounded-xl bg-red-50 border border-red-200 text-red-900 text-sm"
        >
          <AlertCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" aria-hidden="true" />
          <span>{submitError}</span>
        </div>
      )}

      {/* Honeypot spam protection */}
      <div className="visually-hidden" aria-hidden="true">
        <label htmlFor={`${uid}-website`}>Website</label>
        <input
          type="text"
          id={`${uid}-website`}
          name="website"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      {/* Course Radio Group */}
      <fieldset className="space-y-2">
        <legend className="text-sm font-semibold text-[#233E70]">
          Select Course <span className="text-red-600" aria-hidden="true">*</span>
        </legend>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <label
            htmlFor={`${uid}-course-anm`}
            className={`flex items-center gap-3 p-3.5 rounded-xl border cursor-pointer transition-colors min-h-[48px] ${
              course === 'ANM'
                ? 'border-[#F15A0A] bg-[#F15A0A]/5'
                : 'border-slate-300 hover:bg-slate-50'
            }`}
          >
            <input
              type="radio"
              id={`${uid}-course-anm`}
              name="course"
              value="ANM"
              checked={course === 'ANM'}
              onChange={() => setCourse('ANM')}
              className="w-4 h-4 accent-[#F15A0A]"
              required
            />
            <div>
              <span className="block font-bold text-sm text-[#233E70]">A.N.M. (2 Years)</span>
              <span className="block text-xs text-slate-600">Auxiliary Nurse Midwifery · 12th Pass</span>
            </div>
          </label>

          <label
            htmlFor={`${uid}-course-gnm`}
            className={`flex items-center gap-3 p-3.5 rounded-xl border cursor-pointer transition-colors min-h-[48px] ${
              course === 'GNM'
                ? 'border-[#F15A0A] bg-[#F15A0A]/5'
                : 'border-slate-300 hover:bg-slate-50'
            }`}
          >
            <input
              type="radio"
              id={`${uid}-course-gnm`}
              name="course"
              value="GNM"
              checked={course === 'GNM'}
              onChange={() => setCourse('GNM')}
              className="w-4 h-4 accent-[#F15A0A]"
              required
            />
            <div>
              <span className="block font-bold text-sm text-[#233E70]">G.N.M. (3 Years)</span>
              <span className="block text-xs text-slate-600">General Nursing &amp; Midwifery · 12th Pass</span>
            </div>
          </label>
        </div>
      </fieldset>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <label htmlFor={`${uid}-studentName`} className="block text-sm font-semibold text-[#233E70]">
            Student Full Name <span className="text-red-600" aria-hidden="true">*</span>
          </label>
          <input
            type="text"
            id={`${uid}-studentName`}
            name="studentName"
            required
            minLength={2}
            autoComplete="name"
            enterKeyHint="next"
            data-error={`${uid}-studentName-error`}
            placeholder="e.g., Priya Deshmukh"
            className="w-full px-3.5 py-2.5 rounded-lg border border-slate-400 text-base text-slate-900 bg-white min-h-[48px]"
          />
          <p id={`${uid}-studentName-error`} className="field-error-msg items-center gap-1.5 text-xs text-red-700 mt-1">
            <span role="img" aria-label="Error">⚠️</span> Please enter the student&apos;s full name.
          </p>
        </div>

        <div className="space-y-1.5">
          <label htmlFor={`${uid}-mobile`} className="block text-sm font-semibold text-[#233E70]">
            Mobile Number <span className="text-red-600" aria-hidden="true">*</span>
          </label>
          <span id={`${uid}-mobile-hint`} className="block text-xs text-slate-500">
            10-digit Indian mobile number (e.g., 8856084808)
          </span>
          <input
            type="tel"
            id={`${uid}-mobile`}
            name="mobile"
            required
            inputMode="numeric"
            pattern="[6-9][0-9]{9}"
            maxLength={10}
            autoComplete="tel-national"
            enterKeyHint="next"
            aria-describedby={`${uid}-mobile-hint`}
            data-error={`${uid}-mobile-error`}
            placeholder="10-digit mobile number"
            className="w-full px-3.5 py-2.5 rounded-lg border border-slate-400 text-base text-slate-900 bg-white min-h-[48px]"
          />
          <p id={`${uid}-mobile-error`} className="field-error-msg items-center gap-1.5 text-xs text-red-700 mt-1">
            <span role="img" aria-label="Error">⚠️</span> Enter a valid 10-digit mobile number starting with 6–9.
          </p>
        </div>

        <div className="space-y-1.5">
          <label htmlFor={`${uid}-email`} className="block text-sm font-semibold text-[#233E70]">
            Email Address <span className="text-xs font-normal text-slate-500">(Optional)</span>
          </label>
          <span id={`${uid}-email-hint`} className="block text-xs text-slate-500">
            Format: name@example.com
          </span>
          <input
            type="email"
            id={`${uid}-email`}
            name="email"
            autoComplete="email"
            autoCorrect="off"
            autoCapitalize="none"
            spellCheck={false}
            enterKeyHint="next"
            aria-describedby={`${uid}-email-hint`}
            data-error={`${uid}-email-error`}
            placeholder="student@example.com"
            className="w-full px-3.5 py-2.5 rounded-lg border border-slate-400 text-base text-slate-900 bg-white min-h-[48px]"
          />
          <p id={`${uid}-email-error`} className="field-error-msg items-center gap-1.5 text-xs text-red-700 mt-1">
            <span role="img" aria-label="Error">⚠️</span> Enter a valid email address in the format name@example.com.
          </p>
        </div>

        <div className="space-y-1.5">
          <label htmlFor={`${uid}-qualification`} className="block text-sm font-semibold text-[#233E70]">
            Qualification <span className="text-red-600" aria-hidden="true">*</span>
          </label>
          <span id={`${uid}-qual-hint`} className="block text-xs text-slate-500">
            e.g., 12th Pass (Science / Arts / Commerce)
          </span>
          <input
            type="text"
            id={`${uid}-qualification`}
            name="qualification"
            required
            minLength={2}
            enterKeyHint="next"
            aria-describedby={`${uid}-qual-hint`}
            data-error={`${uid}-qualification-error`}
            placeholder="e.g., 12th Pass"
            className="w-full px-3.5 py-2.5 rounded-lg border border-slate-400 text-base text-slate-900 bg-white min-h-[48px]"
          />
          <p id={`${uid}-qualification-error`} className="field-error-msg items-center gap-1.5 text-xs text-red-700 mt-1">
            <span role="img" aria-label="Error">⚠️</span> Please enter your qualification.
          </p>
        </div>
      </div>

      <div className="space-y-1.5">
        <label htmlFor={`${uid}-cityVillage`} className="block text-sm font-semibold text-[#233E70]">
          City or Village <span className="text-red-600" aria-hidden="true">*</span>
        </label>
        <input
          type="text"
          id={`${uid}-cityVillage`}
          name="cityVillage"
          required
          minLength={2}
          autoComplete="address-level2"
          enterKeyHint="next"
          data-error={`${uid}-city-error`}
          placeholder="e.g., Patoda, Dist. Beed"
          className="w-full px-3.5 py-2.5 rounded-lg border border-slate-400 text-base text-slate-900 bg-white min-h-[48px]"
        />
        <p id={`${uid}-city-error`} className="field-error-msg items-center gap-1.5 text-xs text-red-700 mt-1">
          <span role="img" aria-label="Error">⚠️</span> Please enter your city or village name.
        </p>
      </div>

      <div className="space-y-1.5">
        <label htmlFor={`${uid}-message`} className="block text-sm font-semibold text-[#233E70]">
          Message / Questions <span className="text-xs font-normal text-slate-500">(Optional)</span>
        </label>
        <textarea
          id={`${uid}-message`}
          name="message"
          rows={3}
          maxLength={1000}
          placeholder="Ask about document verification, hostel guidance, or admission counseling..."
          className="w-full px-3.5 py-2.5 rounded-lg border border-slate-400 text-base text-slate-900 bg-white"
        />
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#F15A0A] hover:bg-[#D94E06] disabled:opacity-60 text-white font-bold text-base shadow-sm transition-colors min-h-[52px]"
      >
        {submitting ? (
          <>
            <Loader2 className="w-5 h-5 animate-spin" aria-hidden="true" />
            <span>Submitting Enquiry...</span>
          </>
        ) : (
          <>
            <Send className="w-4 h-4" aria-hidden="true" />
            <span>Submit Admission Enquiry</span>
          </>
        )}
      </button>
    </form>
  );
}
