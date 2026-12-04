import { PortfolioData } from '../data/portfolioData';

/**
 * Generates a clean, valid PDF 1.4 binary document client-side from the
 * PortfolioData state so the "Download Resume" action works immediately with
 * zero external network dependencies.
 */

function sanitizePdfText(text: string): string {
  return text
    .replace(/[^\x20-\x7E]/g, (char) => {
      if (char === '—' || char === '–') return '-';
      if (char === '·') return '|';
      if (char === '’' || char === '‘') return "'";
      if (char === '“' || char === '”') return '"';
      return ' ';
    })
    .replace(/\\/g, '\\\\')
    .replace(/\(/g, '\\(')
    .replace(/\)/g, '\\)');
}

function wrapLine(text: string, maxChars: number): string[] {
  const words = text.trim().split(/\s+/);
  const lines: string[] = [];
  let current = '';

  for (const word of words) {
    if (!current) {
      current = word;
    } else if (current.length + 1 + word.length <= maxChars) {
      current += ` ${word}`;
    } else {
      lines.push(current);
      current = word;
    }
  }
  if (current) lines.push(current);
  return lines;
}

interface PdfLine {
  text: string;
  font: 'F1' | 'F2'; // F1 = Helvetica, F2 = Helvetica-Bold
  size: number;
  spaceAfter: number;
  indent?: number;
  ruleBelow?: boolean;
}

export function generateResumePdfBlob(data: PortfolioData): Blob {
  const lines: PdfLine[] = [];

  // Header
  lines.push({
    text: data.profile.name.toUpperCase(),
    font: 'F2',
    size: 18,
    spaceAfter: 6,
  });
  lines.push({
    text: data.profile.role,
    font: 'F1',
    size: 11,
    spaceAfter: 4,
  });

  const contactParts = [
    data.profile.location,
    data.contact.email,
    data.contact.linkedinUrl ? `LinkedIn: ${data.contact.linkedinUrl}` : '',
    data.contact.githubUrl ? `GitHub: ${data.contact.githubUrl}` : '',
  ].filter(Boolean);

  for (const wrapped of wrapLine(contactParts.join('  |  '), 92)) {
    lines.push({ text: wrapped, font: 'F1', size: 9, spaceAfter: 3 });
  }
  lines.push({ text: '', font: 'F1', size: 4, spaceAfter: 8, ruleBelow: true });

  // Summary
  lines.push({ text: 'PROFILE SUMMARY', font: 'F2', size: 11, spaceAfter: 5 });
  for (const wrapped of wrapLine(data.profile.subheadline, 92)) {
    lines.push({ text: wrapped, font: 'F1', size: 9.5, spaceAfter: 4 });
  }
  lines.push({ text: '', font: 'F1', size: 4, spaceAfter: 6 });

  // Skills
  lines.push({ text: 'TECHNICAL SKILLS', font: 'F2', size: 11, spaceAfter: 5 });
  const skillNames = data.skills.map((s) =>
    s.tools.length > 0 ? `${s.name} (${s.tools.join(', ')})` : `${s.name} - ${s.levelLabel}`
  );
  for (const item of skillNames) {
    for (const wrapped of wrapLine(`- ${item}`, 90)) {
      lines.push({ text: wrapped, font: 'F1', size: 9.5, spaceAfter: 3.5, indent: 6 });
    }
  }
  lines.push({ text: '', font: 'F1', size: 4, spaceAfter: 6 });

  // Education
  lines.push({ text: 'EDUCATION', font: 'F2', size: 11, spaceAfter: 5 });
  for (const edu of data.education) {
    lines.push({
      text: `${edu.degree} (${edu.period})`,
      font: 'F2',
      size: 9.5,
      spaceAfter: 3,
    });
    lines.push({
      text: `${edu.institution} - ${edu.location}`,
      font: 'F1',
      size: 9,
      spaceAfter: 3,
    });
    for (const h of edu.highlights) {
      for (const wrapped of wrapLine(`- ${h}`, 88)) {
        lines.push({ text: wrapped, font: 'F1', size: 9, spaceAfter: 3, indent: 8 });
      }
    }
    lines.push({ text: '', font: 'F1', size: 3, spaceAfter: 4 });
  }

  // Internship Experience
  lines.push({ text: 'INTERNSHIP EXPERIENCE', font: 'F2', size: 11, spaceAfter: 5 });
  for (const exp of data.internships) {
    lines.push({
      text: exp.organization
        ? `${exp.role} - ${exp.organization} (${exp.period})`
        : `${exp.role} (${exp.period})`,
      font: 'F2',
      size: 9.5,
      spaceAfter: 3,
    });
    if (exp.summary) {
      for (const wrapped of wrapLine(exp.summary, 88)) {
        lines.push({ text: wrapped, font: 'F1', size: 9, spaceAfter: 3, indent: 8 });
      }
    }
    for (const c of exp.contributions) {
      for (const wrapped of wrapLine(`- ${c}`, 88)) {
        lines.push({ text: wrapped, font: 'F1', size: 9, spaceAfter: 3, indent: 8 });
      }
    }
    lines.push({ text: '', font: 'F1', size: 3, spaceAfter: 4 });
  }

  // Projects (only include completed/published projects on resume)
  const publishedProjects = data.projects.filter((proj) => proj.status !== 'coming-soon');
  if (publishedProjects.length > 0) {
    lines.push({ text: 'SELECTED PROJECTS', font: 'F2', size: 11, spaceAfter: 5 });
    for (const proj of publishedProjects) {
      lines.push({
        text: `${proj.title} (${proj.year}) - ${proj.stack.join(', ')}`,
        font: 'F2',
        size: 9.5,
        spaceAfter: 3,
      });
      for (const wrapped of wrapLine(`- ${proj.summary}`, 88)) {
        lines.push({ text: wrapped, font: 'F1', size: 9, spaceAfter: 3, indent: 8 });
      }
      lines.push({ text: '', font: 'F1', size: 3, spaceAfter: 4 });
    }
  }

  // Paginate lines onto US Letter (612 x 792 pt)
  const pageWidth = 612;
  const pageHeight = 792;
  const marginX = 48;
  const startY = 744;
  const minY = 48;

  const pages: string[][] = [[]];
  let currentY = startY;

  for (const line of lines) {
    const lineHeight = line.size + line.spaceAfter;
    if (currentY - lineHeight < minY) {
      pages.push([]);
      currentY = startY;
    }

    const pageOps = pages[pages.length - 1];
    if (line.text) {
      const x = marginX + (line.indent || 0);
      pageOps.push(
        `BT /${line.font} ${line.size} Tf 0.1 0.1 0.12 rg 1 0 0 1 ${x} ${currentY.toFixed(1)} Tm (${sanitizePdfText(
          line.text
        )}) Tj ET`
      );
    }
    if (line.ruleBelow) {
      const ruleY = (currentY - 2).toFixed(1);
      pageOps.push(`0.75 w 0.25 0.45 0.85 RG ${marginX} ${ruleY} m ${pageWidth - marginX} ${ruleY} l S`);
    }
    currentY -= lineHeight;
  }

  // Assemble PDF objects
  const objects: string[] = [];
  // 1: Catalog, 2: Pages, 3: F1 Helvetica, 4: F2 Helvetica-Bold
  const pageObjStart = 5;
  const pageIds: number[] = [];

  for (let i = 0; i < pages.length; i++) {
    pageIds.push(pageObjStart + i * 2);
  }

  objects.push(`1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n`);
  objects.push(
    `2 0 obj\n<< /Type /Pages /Kids [${pageIds.map((id) => `${id} 0 R`).join(' ')}] /Count ${pageIds.length
    } >>\nendobj\n`
  );
  objects.push(`3 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj\n`);
  objects.push(`4 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>\nendobj\n`);

  for (let i = 0; i < pages.length; i++) {
    const pageObjId = pageObjStart + i * 2;
    const contentObjId = pageObjId + 1;
    const streamContent = pages[i].join('\n');

    objects.push(
      `${pageObjId} 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${pageWidth} ${pageHeight}] /Resources << /Font << /F1 3 0 R /F2 4 0 R >> >> /Contents ${contentObjId} 0 R >>\nendobj\n`
    );
    objects.push(
      `${contentObjId} 0 obj\n<< /Length ${streamContent.length} >>\nstream\n${streamContent}\nendstream\nendobj\n`
    );
  }

  let pdf = '%PDF-1.4\n';
  const offsets: number[] = [0];

  for (const obj of objects) {
    offsets.push(pdf.length);
    pdf += obj;
  }

  const xrefOffset = pdf.length;
  pdf += `xref\n0 ${objects.length + 1}\n`;
  pdf += `0000000000 65535 f \n`;
  for (let i = 1; i <= objects.length; i++) {
    pdf += `${String(offsets[i]).padStart(10, '0')} 00000 n \n`;
  }
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF`;

  return new Blob([pdf], { type: 'application/pdf' });
}

export function triggerResumeDownload(data: PortfolioData): void {
  const blob = generateResumePdfBlob(data);
  const url = URL.createObjectURL(blob);
  const safeName = data.profile.name.trim().replace(/\s+/g, '_') || 'Resume';
  const link = document.createElement('a');
  link.href = url;
  link.download = `${safeName}_Resume.pdf`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
