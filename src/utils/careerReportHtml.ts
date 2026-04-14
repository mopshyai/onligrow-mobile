/** HTML for react-native-html-to-pdf — escape all user-facing strings. */

function esc(s: string): string {
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export type CareerReportPdfMatch = { name: string; match: number; tagline: string };

export function buildCareerReportHtml(params: {
  studentName: string;
  gradeLabel: string;
  assessmentDate: string;
  top: CareerReportPdfMatch;
  second: CareerReportPdfMatch;
  third: CareerReportPdfMatch;
  subjects: string[];
  traits: string[];
  examsLine: string;
  reportVerifyUrl: string;
  qrImageUrl: string;
}): string {
  const {
    studentName,
    gradeLabel,
    assessmentDate,
    top,
    second,
    third,
    subjects,
    traits,
    examsLine,
    reportVerifyUrl,
    qrImageUrl,
  } = params;

  const subj = subjects.map((s) => `<span class="pill">${esc(s)}</span>`).join(' ');
  const tr = traits.map((s) => `<span class="pill t2">${esc(s)}</span>`).join(' ');

  return `<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8" />
  <link href="https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@9..40,400;9..40,600;9..40,700&display=swap" rel="stylesheet" />
  <style>
    * { box-sizing: border-box; }
    body { font-family: 'DM Sans', system-ui, sans-serif; margin: 0; padding: 28px; color: #1a1a1a; font-size: 11px; }
    .brand { color: #6C3FE8; font-weight: 700; font-size: 22px; letter-spacing: -0.5px; }
    .tag { color: #666; margin-top: 4px; font-size: 10px; }
    .meta { margin: 20px 0; padding: 14px; background: #f6f3ff; border-radius: 12px; border-left: 4px solid #6C3FE8; }
    .meta-row { margin: 4px 0; }
    .label { color: #555; font-weight: 600; display: inline-block; min-width: 88px; }
    h2 { color: #6C3FE8; font-size: 13px; margin: 22px 0 8px; }
    .top-card { background: linear-gradient(135deg, #6C3FE8 0%, #531ad0 100%); color: #fff; padding: 16px; border-radius: 14px; margin: 12px 0; }
    .top-card .pct { font-size: 26px; font-weight: 700; }
    .top-card .name { font-size: 15px; font-weight: 700; margin-top: 4px; }
    .top-card .tagline { opacity: 0.92; margin-top: 8px; line-height: 1.45; }
    .row2 { display: flex; gap: 10px; margin-top: 10px; }
    .sub { flex: 1; background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 10px; padding: 10px; }
    .sub .n { font-weight: 700; font-size: 12px; }
    .sub .p { color: #6C3FE8; font-weight: 700; margin-top: 4px; }
    .sub .t { color: #64748b; font-size: 9px; margin-top: 4px; line-height: 1.35; }
    .pill { display: inline-block; background: #ede7ff; color: #4318a8; padding: 4px 8px; border-radius: 999px; margin: 3px 4px 3px 0; font-size: 9px; }
    .pill.t2 { background: #e0f2fe; color: #0369a1; }
    .exams { background: #fff7ed; border: 1px solid #fed7aa; border-radius: 10px; padding: 10px; margin-top: 8px; line-height: 1.45; }
    .qr-wrap { text-align: center; margin-top: 22px; padding-top: 16px; border-top: 1px solid #e5e7eb; }
    .qr-wrap img { width: 120px; height: 120px; }
    .verify { font-size: 9px; color: #64748b; margin-top: 8px; word-break: break-all; }
    .footer { margin-top: 20px; text-align: center; color: #6C3FE8; font-size: 10px; font-weight: 600; }
  </style>
</head>
<body>
  <div class="brand">OnliGrow</div>
  <div class="tag">Career Discovery Assessment Report</div>

  <div class="meta">
    <div class="meta-row"><span class="label">Student</span> ${esc(studentName)}</div>
    <div class="meta-row"><span class="label">Grade</span> ${esc(gradeLabel)}</div>
    <div class="meta-row"><span class="label">Date</span> ${esc(assessmentDate)}</div>
  </div>

  <h2>Your top match</h2>
  <div class="top-card">
    <div class="pct">${esc(String(top.match))}%</div>
    <div class="name">${esc(top.name)}</div>
    <div class="tagline">${esc(top.tagline)}</div>
  </div>

  <h2>Also strong fits</h2>
  <div class="row2">
    <div class="sub">
      <div class="n">2nd — ${esc(second.name)}</div>
      <div class="p">${esc(String(second.match))}%</div>
      <div class="t">${esc(second.tagline)}</div>
    </div>
    <div class="sub">
      <div class="n">3rd — ${esc(third.name)}</div>
      <div class="p">${esc(String(third.match))}%</div>
      <div class="t">${esc(third.tagline)}</div>
    </div>
  </div>

  <h2>Recommended subjects</h2>
  <div>${subj}</div>

  <h2>Personality traits</h2>
  <div>${tr}</div>

  <h2>Exams to explore</h2>
  <div class="exams">${esc(examsLine)}</div>

  <div class="qr-wrap">
    <img src="${esc(qrImageUrl)}" alt="QR" />
    <div class="verify">Verify: ${esc(reportVerifyUrl)}</div>
  </div>

  <div class="footer">info@onligrow.com · onligrow.in</div>
</body>
</html>`;
}
