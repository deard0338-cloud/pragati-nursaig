import { EMAILJS_CONFIG } from '../config/emailjs';

export interface AdmissionEmailPayload {
  referenceCode: string;
  studentName: string;
  mobile: string;
  email: string;
  course: 'ANM' | 'GNM';
  qualification: string;
  cityVillage: string;
  message: string;
}

const COURSE_METADATA: Record<
  'ANM' | 'GNM',
  { fullName: string; shortLabel: string; duration: string; eligibility: string }
> = {
  ANM: {
    fullName: 'Auxiliary Nurse Midwifery (A.N.M.)',
    shortLabel: 'A.N.M. (2 Years)',
    duration: '2 Years',
    eligibility: '12th Pass',
  },
  GNM: {
    fullName: 'General Nursing & Midwifery (G.N.M.)',
    shortLabel: 'G.N.M. (3 Years)',
    duration: '3 Years',
    eligibility: '12th Pass',
  },
};

export function buildAdmissionTemplateParams(payload: AdmissionEmailPayload): Record<string, string> {
  const meta = COURSE_METADATA[payload.course];
  const admissionYear = String(new Date().getFullYear());
  const submittedAt = new Date().toLocaleString('en-IN', {
    dateStyle: 'medium',
    timeStyle: 'short',
  });
  const cleanEmail = payload.email.trim() || 'Not provided';
  const cleanMessage = payload.message.trim() || 'No additional message provided';
  const subject = `Admission Enquiry – ${meta.shortLabel} | ${payload.studentName} (${payload.referenceCode})`;

  const formattedSummary = [
    `PRAGATI NURSING SCHOOL (Institute Code: 0733) — ADMISSION ENQUIRY`,
    `Reference Code: ${payload.referenceCode}`,
    `Submitted At: ${submittedAt}`,
    ``,
    `Student Full Name: ${payload.studentName}`,
    `Mobile Number: ${payload.mobile}`,
    `Email Address: ${cleanEmail}`,
    `Selected Course: ${meta.fullName} (${meta.duration} | ${meta.eligibility})`,
    `Admission Year: ${admissionYear}`,
    `Qualification: ${payload.qualification}`,
    `City / Village (Address): ${payload.cityVillage}`,
    `Student Message: ${cleanMessage}`,
  ].join('\n');

  return {
    // Email subject & title aliases
    subject,
    title: subject,

    // Reference & institution context
    reference_code: payload.referenceCode,
    institute_name: 'Pragati Nursing School',
    institute_code: '0733',
    admission_year: admissionYear,
    submitted_at: submittedAt,

    // Student details (supports custom & default EmailJS variable conventions)
    student_name: payload.studentName,
    full_name: payload.studentName,
    from_name: payload.studentName,
    name: payload.studentName,

    mobile: payload.mobile,
    mobile_number: payload.mobile,
    phone: payload.mobile,

    email: cleanEmail,
    student_email: cleanEmail,
    from_email: cleanEmail,
    reply_to: payload.email.trim() || 'adarshseva411@gmail.com',

    course: payload.course,
    selected_course: `${meta.fullName} — ${meta.duration}`,
    course_name: meta.fullName,
    course_duration: meta.duration,

    qualification: payload.qualification,
    city_village: payload.cityVillage,
    city: payload.cityVillage,
    address: payload.cityVillage,

    student_message: cleanMessage,
    enquiry_message: cleanMessage,
    message: formattedSummary,
  };
}

export async function sendAdmissionEnquiryEmail(
  payload: AdmissionEmailPayload
): Promise<{ status: number; text: string }> {
  const { serviceId, templateId, publicKey } = EMAILJS_CONFIG;
  if (!serviceId || !templateId || !publicKey) {
    throw new Error('EmailJS configuration is incomplete. Please contact the administrator.');
  }

  const emailjsModule = await import('@emailjs/browser');
  const emailjs = emailjsModule.default ?? emailjsModule;

  const templateParams = buildAdmissionTemplateParams(payload);
  const response = await emailjs.send(serviceId, templateId, templateParams, {
    publicKey,
  });

  if (response.status < 200 || response.status >= 300) {
    throw new Error(response.text || `EmailJS returned unexpected status ${response.status}`);
  }

  return { status: response.status, text: response.text };
}
