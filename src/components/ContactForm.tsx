import { useEffect, useId, useRef, useState } from 'react';
import { AlertCircle, CheckCircle2, Loader2, Send } from 'lucide-react';
import { attachAccessibleValidation } from '../utils/formValidation';

export function ContactForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const headingId = useId();
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [sent, setSent] = useState(false);

  useEffect(() => {
    return attachAccessibleValidation(formRef.current);
  }, []);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);
    const form = e.currentTarget;
    if (!form.checkValidity()) {
      form.querySelectorAll<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>(
        'input, select, textarea'
      ).forEach((el) => {
        if (!el.validity.valid) {
          el.classList.add('user-invalid-fallback');
          el.dispatchEvent(new Event('invalid', { bubbles: false }));
        }
      });
      const firstInvalid = form.querySelector<HTMLElement>(':invalid');
      firstInvalid?.focus();
      return;
    }

    const fd = new FormData(form);
    setSubmitting(true);
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: String(fd.get('name') || '').trim(),
          phone: String(fd.get('phone') || '').trim(),
          email: String(fd.get('email') || '').trim(),
          subject: String(fd.get('subject') || '').trim(),
          message: String(fd.get('message') || '').trim(),
          company: String(fd.get('company') || '').trim(),
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'Could not send message.');
        return;
      }
      setSent(true);
      form.reset();
    } catch {
      setError('Unable to connect to server. Please call 8856084808 directly.');
    } finally {
      setSubmitting(false);
    }
  };

  if (sent) {
    return (
      <div role="status" aria-live="polite" className="p-6 rounded-2xl bg-emerald-50 border border-emerald-200 space-y-3">
        <div className="flex items-center gap-2.5 text-emerald-900">
          <CheckCircle2 className="w-6 h-6 text-emerald-700" aria-hidden="true" />
          <h3 className="text-lg font-bold">Message Sent Successfully</h3>
        </div>
        <p className="text-sm text-emerald-800">
          Thank you for contacting Pragati Nursing School. Our office team will respond shortly.
        </p>
        <button
          type="button"
          onClick={() => setSent(false)}
          className="px-4 py-2 rounded-lg bg-[#233E70] text-white text-sm font-semibold"
        >
          Send Another Message
        </button>
      </div>
    );
  }

  return (
    <form
      ref={formRef}
      method="POST"
      action="/api/contact"
      aria-labelledby={headingId}
      onSubmit={handleSubmit}
      className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-sm space-y-4"
      noValidate
    >
      <h3 id={headingId} className="text-xl font-bold text-[#233E70]">
        Send a General Message
      </h3>

      {error && (
        <div role="alert" className="p-3 rounded-lg bg-red-50 border border-red-200 text-red-900 text-sm flex items-center gap-2">
          <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>{error}</span>
        </div>
      )}

      <div className="visually-hidden" aria-hidden="true">
        <label htmlFor="contact-company">Company</label>
        <input type="text" id="contact-company" name="company" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-1">
          <label htmlFor="contact-name" className="block text-sm font-semibold text-[#233E70]">
            Your Name <span className="text-red-600">*</span>
          </label>
          <input
            type="text"
            id="contact-name"
            name="name"
            required
            minLength={2}
            autoComplete="name"
            data-error="contact-name-err"
            className="w-full px-3.5 py-2.5 rounded-lg border border-slate-400 text-base min-h-[48px]"
          />
          <p id="contact-name-err" className="field-error-msg text-xs text-red-700">
            Please enter your name.
          </p>
        </div>

        <div className="space-y-1">
          <label htmlFor="contact-phone" className="block text-sm font-semibold text-[#233E70]">
            Phone Number <span className="text-red-600">*</span>
          </label>
          <input
            type="tel"
            id="contact-phone"
            name="phone"
            required
            inputMode="numeric"
            pattern="[6-9][0-9]{9}"
            maxLength={10}
            autoComplete="tel-national"
            data-error="contact-phone-err"
            placeholder="10-digit number"
            className="w-full px-3.5 py-2.5 rounded-lg border border-slate-400 text-base min-h-[48px]"
          />
          <p id="contact-phone-err" className="field-error-msg text-xs text-red-700">
            Enter a valid 10-digit mobile number.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-1">
          <label htmlFor="contact-email" className="block text-sm font-semibold text-[#233E70]">
            Email <span className="text-xs font-normal text-slate-500">(Optional)</span>
          </label>
          <input
            type="email"
            id="contact-email"
            name="email"
            autoComplete="email"
            data-error="contact-email-err"
            className="w-full px-3.5 py-2.5 rounded-lg border border-slate-400 text-base min-h-[48px]"
          />
          <p id="contact-email-err" className="field-error-msg text-xs text-red-700">
            Enter a valid email address.
          </p>
        </div>

        <div className="space-y-1">
          <label htmlFor="contact-subject" className="block text-sm font-semibold text-[#233E70]">
            Subject <span className="text-red-600">*</span>
          </label>
          <input
            type="text"
            id="contact-subject"
            name="subject"
            required
            minLength={2}
            data-error="contact-subject-err"
            placeholder="e.g., Campus Visit / Document Query"
            className="w-full px-3.5 py-2.5 rounded-lg border border-slate-400 text-base min-h-[48px]"
          />
          <p id="contact-subject-err" className="field-error-msg text-xs text-red-700">
            Please enter a subject.
          </p>
        </div>
      </div>

      <div className="space-y-1">
        <label htmlFor="contact-message" className="block text-sm font-semibold text-[#233E70]">
          Message <span className="text-red-600">*</span>
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={4}
          required
          minLength={5}
          data-error="contact-msg-err"
          className="w-full px-3.5 py-2.5 rounded-lg border border-slate-400 text-base"
        />
        <p id="contact-msg-err" className="field-error-msg text-xs text-red-700">
          Please enter your message (at least 5 characters).
        </p>
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#233E70] hover:bg-[#172A4E] text-white font-semibold text-sm min-h-[48px] transition-colors"
      >
        {submitting ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
            <span>Sending...</span>
          </>
        ) : (
          <>
            <Send className="w-4 h-4" aria-hidden="true" />
            <span>Send Message</span>
          </>
        )}
      </button>
    </form>
  );
}
