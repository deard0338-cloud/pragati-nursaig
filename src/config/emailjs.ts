/**
 * Frontend EmailJS public configuration.
 * Note: EmailJS public keys are designed for client-side use only;
 * never store EmailJS private keys or secret tokens in frontend files.
 */
export const EMAILJS_CONFIG = {
  serviceId: (import.meta.env.VITE_EMAILJS_SERVICE_ID || 'service_0u0joj8').trim(),
  templateId: (import.meta.env.VITE_EMAILJS_TEMPLATE_ID || 'template_q4tqvyi').trim(),
  publicKey: (import.meta.env.VITE_EMAILJS_PUBLIC_KEY || 'QEscuUVvd1MbK9j5n').trim(),
} as const;
