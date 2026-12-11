import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import PDFDocument from 'pdfkit';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.resolve(__dirname, '..');
const OUT_DIR = path.join(ROOT_DIR, 'public', 'downloads');
fs.mkdirSync(OUT_DIR, { recursive: true });

function writePdf(filename, buildFn) {
  return new Promise((resolve, reject) => {
    const filePath = path.join(OUT_DIR, filename);
    const doc = new PDFDocument({ size: 'A4', margin: 48 });
    const stream = fs.createWriteStream(filePath);
    doc.pipe(stream);

    // Header band
    doc.rect(0, 0, doc.page.width, 92).fill('#233E70');
    doc.fillColor('#F15A0A').fontSize(10).font('Helvetica-Bold').text('INSTITUTE CODE: 0733', 48, 22);
    doc.fillColor('#FFFFFF').fontSize(20).font('Helvetica-Bold').text('PRAGATI NURSING SCHOOL', 48, 38);
    doc
      .fillColor('#DCE6F7')
      .fontSize(10)
      .font('Helvetica')
      .text('A.N.M. / G.N.M. Nursing Education  |  Kranti Nagar, Patoda, Tal. Patoda, Dist. Beed, Maharashtra', 48, 65);

    doc.moveDown(3);
    doc.fillColor('#1E293B');

    buildFn(doc);

    // Footer
    doc
      .fontSize(8.5)
      .fillColor('#64748B')
      .text(
        'Pragati Nursing School (Institute Code: 0733) — Admission Contact: 8856084808',
        48,
        doc.page.height - 48,
        { align: 'center', width: doc.page.width - 96 }
      );

    doc.end();
    stream.on('finish', () => {
      const stats = fs.statSync(filePath);
      resolve({ filename, bytes: stats.size });
    });
    stream.on('error', reject);
  });
}

function sectionHeading(doc, text) {
  doc.moveDown(0.7);
  doc.fillColor('#233E70').font('Helvetica-Bold').fontSize(13).text(text);
  doc.moveTo(48, doc.y + 2).lineTo(doc.page.width - 48, doc.y + 2).strokeColor('#F15A0A').lineWidth(1.5).stroke();
  doc.moveDown(0.5);
  doc.fillColor('#1E293B').font('Helvetica').fontSize(10.5);
}

async function main() {
  const results = [];

  results.push(
    await writePdf('pragati-admission-checklist-and-guide.pdf', (doc) => {
      doc.font('Helvetica-Bold').fontSize(16).fillColor('#233E70').text('Admission Information & Document Checklist');
      doc.moveDown(0.4);
      doc.font('Helvetica').fontSize(10.5).fillColor('#334155').text(
        'Verified institutional details for prospective A.N.M. and G.N.M. nursing students.'
      );

      sectionHeading(doc, 'Courses Offered');
      doc.text('1. Auxiliary Nurse Midwifery (A.N.M.) — Duration: 2 Years | Eligibility: 12th Pass');
      doc.moveDown(0.3);
      doc.text('2. General Nursing & Midwifery (G.N.M.) — Duration: 3 Years | Eligibility: 12th Pass');

      sectionHeading(doc, 'Required Documents Checklist');
      const docs = [
        '12th Marksheet',
        '10th Marksheet',
        'Leaving Certificate',
        'Domicile / Birth Certificate',
        'Nationality Certificate',
        'Caste Certificate',
        'Caste Validity Certificate',
        'Family Annual Income Certificate',
        'Aadhaar Card',
      ];
      docs.forEach((item, idx) => {
        doc.text(`[  ]  ${idx + 1}. ${item}`);
        doc.moveDown(0.2);
      });

      sectionHeading(doc, 'Campus Address & Admission Contacts');
      doc.text('Address: Kranti Nagar, Patoda, Tal. Patoda, Dist. Beed, Maharashtra.');
      doc.moveDown(0.2);
      doc.text('Admission Helpline: 8856084808');
      doc.moveDown(0.4);
      doc.fillColor('#64748B').fontSize(9.5).text(
        'Note: Exact admission dates, fee structure, and university/council circulars should be confirmed directly with the Admission Office.'
      );
    })
  );

  results.push(
    await writePdf('pragati-anm-course-overview-template.pdf', (doc) => {
      doc.font('Helvetica-Bold').fontSize(16).fillColor('#233E70').text('A.N.M. Course Overview & Syllabus Template');
      doc.moveDown(0.3);
      doc.font('Helvetica-Bold').fontSize(10).fillColor('#F15A0A').text('Auxiliary Nurse Midwifery (A.N.M.)  |  Duration: 2 Years  |  Eligibility: 12th Pass');

      sectionHeading(doc, 'Program Focus');
      doc.text(
        'Gain essential nursing and midwifery skills for maternal care, child health, and community healthcare services.'
      );

      sectionHeading(doc, 'Editable Academic Syllabus Template (Pending Official Confirmation)');
      doc.font('Helvetica-Bold').text('First Year (Template Modules):');
      doc.font('Helvetica').text('- Community Health Nursing\n- Health Promotion\n- Primary Health Care Nursing\n- Child Health Nursing');
      doc.moveDown(0.5);
      doc.font('Helvetica-Bold').text('Second Year (Template Modules):');
      doc.font('Helvetica').text('- Midwifery\n- Health Centre Management');
      doc.moveDown(0.6);
      doc.fillColor('#B45309').fontSize(9.5).text(
        'Disclaimer: This document provides a structured curriculum template. Confirm the official prescribed syllabus and practical hours with Pragati Nursing School (Institute Code: 0733).'
      );
    })
  );

  results.push(
    await writePdf('pragati-gnm-course-overview-template.pdf', (doc) => {
      doc.font('Helvetica-Bold').fontSize(16).fillColor('#233E70').text('G.N.M. Course Overview & Syllabus Template');
      doc.moveDown(0.3);
      doc.font('Helvetica-Bold').fontSize(10).fillColor('#F15A0A').text('General Nursing & Midwifery (G.N.M.)  |  Duration: 3 Years  |  Eligibility: 12th Pass');

      sectionHeading(doc, 'Program Focus');
      doc.text(
        'Comprehensive nursing education with clinical training in hospitals, emergency care, and community health services.'
      );

      sectionHeading(doc, 'Editable Academic Syllabus Template (Pending Official Confirmation)');
      doc.font('Helvetica-Bold').text('First Year (Template Modules):');
      doc.font('Helvetica').text('- Bio-Sciences (Anatomy, Physiology & Microbiology)\n- Behavioral Sciences\n- Nursing Foundations\n- Community Health Nursing - I');
      doc.moveDown(0.4);
      doc.font('Helvetica-Bold').text('Second Year (Template Modules):');
      doc.font('Helvetica').text('- Medical-Surgical Nursing - I & II\n- Mental Health Nursing\n- Child Health Nursing');
      doc.moveDown(0.4);
      doc.font('Helvetica-Bold').text('Third Year (Template Modules):');
      doc.font('Helvetica').text('- Midwifery & Gynecological Nursing\n- Community Health Nursing - II\n- Nursing Education, Research & Ward Management');
      doc.moveDown(0.6);
      doc.fillColor('#B45309').fontSize(9.5).text(
        'Disclaimer: This document provides a structured curriculum template. Confirm the official prescribed syllabus and hospital clinical hours with Pragati Nursing School (Institute Code: 0733).'
      );
    })
  );

  results.push(
    await writePdf('pragati-offline-admission-enquiry-form.pdf', (doc) => {
      doc.font('Helvetica-Bold').fontSize(16).fillColor('#233E70').text('Admission Enquiry Form (Printable Office Copy)');
      doc.moveDown(0.3);
      doc.font('Helvetica').fontSize(10).fillColor('#475569').text(
        'Submit completed form at Pragati Nursing School, Kranti Nagar, Patoda, Tal. Patoda, Dist. Beed or enquire online.'
      );

      sectionHeading(doc, 'Applicant Details');
      const fields = [
        '1. Student Full Name: ___________________________________________________________',
        '2. Course Applied For:   [  ] A.N.M. (2 Years)     [  ] G.N.M. (3 Years)',
        '3. Mobile Number: _______________________   Email: ________________________________',
        '4. Last Qualification (e.g., 12th Pass): _____________________________________________',
        '5. City / Village & Taluka: _______________________________________________________',
        '6. Enquiry Notes / Questions: ____________________________________________________',
        '   ____________________________________________________________________________',
      ];
      fields.forEach((line) => {
        doc.text(line);
        doc.moveDown(0.6);
      });

      sectionHeading(doc, 'Documents Verification (For Office Use)');
      doc.text(
        '12th Marksheet | 10th Marksheet | Leaving Cert. | Domicile/Birth | Nationality | Caste | Caste Validity | Annual Income | Aadhaar Card'
      );
      doc.moveDown(1.2);
      doc.text('Applicant Signature: _____________________       Date: ____ / ____ / 20____');
    })
  );

  // Write manifest JSON so frontend displays exact byte sizes accurately
  fs.mkdirSync(path.join(ROOT_DIR, 'src', 'data'), { recursive: true });
  fs.writeFileSync(
    path.join(ROOT_DIR, 'src', 'data', 'downloadsManifest.json'),
    JSON.stringify(results, null, 2)
  );
  console.log('Generated PDFs:', results);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
