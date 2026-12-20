import type { GeneratedLessonPlan } from '../types/lessonPlan.ts';

export function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

function slugifyFileName(title: string): string {
  const normalized = title
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'D')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
  return normalized || 'ke-hoach-bai-day-tin-hoc';
}

function triggerDownload(blob: Blob, fileName: string): void {
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = fileName;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function nlToHtmlLines(text: string): string {
  return escapeHtml(text).replace(/\n/g, '<br/>');
}

function buildPlanBodyHtml(plan: GeneratedLessonPlan): string {
  const { metadata, objectives, equipmentAndMaterials, teachingProgress, nlsAnalysisTable } = plan;
  const periodPlans = plan.periodPlans ?? [];
  const questions = plan.practiceItems?.questions ?? [];
  const exercises = plan.practiceItems?.exercises ?? [];
  const hasPracticeItems = questions.length > 0 || exercises.length > 0;
  const nlsRoman = hasPracticeItems ? 'V' : 'IV';

  const periodPlansHtml =
    periodPlans.length > 0
      ? `
  <h2>PHÂN BỔ NỘI DUNG THEO TỪNG TIẾT (${periodPlans.length} TIẾT)</h2>
  <table>
    <thead>
      <tr>
        <th style="width:14%;">Tiết / Trọng tâm</th>
        <th style="width:28%;">Nội dung dạy</th>
        <th style="width:36%;">GV &amp; HS làm gì</th>
        <th style="width:22%;">Đạt được cuối tiết</th>
      </tr>
    </thead>
    <tbody>
      ${periodPlans
        .map(
          (p) => `
        <tr>
          <td><strong>Tiết ${p.periodNumber}</strong><br/>${escapeHtml(p.title)}<br/><em>(${escapeHtml(p.focus)} · ${p.durationMinutes}p)</em></td>
          <td><ul>${p.mainContents.map((c) => `<li>${escapeHtml(c)}</li>`).join('')}</ul></td>
          <td><ul>${p.teacherAndStudentTasks.map((t) => `<li>${escapeHtml(t)}</li>`).join('')}</ul></td>
          <td>${escapeHtml(p.deliverable)}</td>
        </tr>
      `
        )
        .join('')}
    </tbody>
  </table>`
      : '';

  const practiceItemsHtml = hasPracticeItems
    ? `
  <h2>IV. CÂU HỎI VÀ BÀI TẬP CHO HỌC SINH</h2>
  ${
    questions.length > 0
      ? `<h3>A. Câu hỏi thảo luận / kiểm tra nhanh (${questions.length} câu)</h3>
  ${questions
    .map(
      (q) => `
    <p><strong>Câu ${q.index} (${escapeHtml(q.type)}):</strong> ${nlToHtmlLines(q.prompt)}</p>
    ${
      q.options && q.options.length > 0
        ? `<ul>${q.options.map((opt) => `<li>${escapeHtml(opt)}</li>`).join('')}</ul>`
        : ''
    }
    <p><em>Gợi ý đáp án:</em> ${escapeHtml(q.answerHint)}</p>
  `
    )
    .join('')}`
      : ''
  }
  ${
    exercises.length > 0
      ? `<h3>B. Bài tập / nhiệm vụ thực hành (${exercises.length} bài)</h3>
  ${exercises
    .map(
      (ex) => `
    <p><strong>Bài ${ex.index}. ${escapeHtml(ex.title)}:</strong> ${nlToHtmlLines(ex.prompt)}</p>
    <ul>
      <li><strong>Sản phẩm / Kết quả mong đợi:</strong> ${escapeHtml(ex.expectedResult)}</li>
      <li><strong>Hướng dẫn thực hiện:</strong> ${escapeHtml(ex.guidance)}</li>
    </ul>
  `
    )
    .join('')}`
      : ''
  }`
    : '';

  return `
  <p class="doc-kicker">KẾ HOẠCH BÀI DẠY</p>
  <h1>${escapeHtml(metadata.lessonTitle)}</h1>
  <div class="meta-center">
    <p><strong>Môn học:</strong> ${escapeHtml(metadata.subject)} &nbsp;|&nbsp; <strong>Lớp:</strong> ${metadata.grade} (${escapeHtml(metadata.trackLabel)}) &nbsp;|&nbsp; <strong>Thời lượng:</strong> ${metadata.durationPeriods} tiết${metadata.teachingModeLabel ? ` &nbsp;|&nbsp; <strong>Hình thức:</strong> ${escapeHtml(metadata.teachingModeLabel)}` : ''}</p>
    <p><strong>Bộ sách:</strong> ${escapeHtml(metadata.textbookSeries)} &nbsp;|&nbsp; <strong>Chủ đề:</strong> ${escapeHtml(metadata.topicName)}</p>
    <p><strong>Bậc Năng lực số (Thông tư 02/2025/TT-BGDĐT):</strong> ${escapeHtml(metadata.nlsLevelLabel)}</p>
  </div>

  <h2>I. MỤC TIÊU BÀI HỌC</h2>
  <h3>1. Kiến thức</h3>
  <ul>
    ${objectives.knowledge.map((item) => `<li>${escapeHtml(item)}</li>`).join('')}
  </ul>

  <h3>2. Năng lực</h3>
  <p><strong>a) Năng lực Tin học:</strong></p>
  <ul>
    ${objectives.competencies.informatics
      .map(
        (item) =>
          `<li><strong>${escapeHtml(item.componentCode)} (${escapeHtml(item.componentName)}):</strong> ${escapeHtml(item.description)}</li>`
      )
      .join('')}
  </ul>

  <p><strong>b) Năng lực chung:</strong></p>
  <ul>
    ${objectives.competencies.general
      .map((item) => `<li><strong>${escapeHtml(item.name)}:</strong> ${escapeHtml(item.description)}</li>`)
      .join('')}
  </ul>

  <p><strong>c) Năng lực số phát triển (TT 02/2025/TT-BGDĐT &amp; CV 3456/BGDĐT-GDPT):</strong></p>
  <ul>
    ${objectives.competencies.digitalCompetencies
      .map(
        (item) =>
          `<li><span class="code-tag">${escapeHtml(item.code)}</span> (${escapeHtml(item.officialIndicator)}): ${escapeHtml(item.manifestation)}</li>`
      )
      .join('')}
  </ul>

  <h3>3. Phẩm chất</h3>
  <ul>
    ${objectives.qualities
      .map((item) => `<li><strong>${escapeHtml(item.name)}:</strong> ${escapeHtml(item.description)}</li>`)
      .join('')}
  </ul>

  <h2>II. THIẾT BỊ DẠY HỌC VÀ HỌC LIỆU</h2>
  <p><strong>1. Thiết bị và phòng học:</strong></p>
  <ul>
    ${equipmentAndMaterials.classroomAndDevices.map((item) => `<li>${escapeHtml(item)}</li>`).join('')}
  </ul>
  <p><strong>2. Phần mềm và công cụ số:</strong></p>
  <ul>
    ${equipmentAndMaterials.softwareAndDigitalTools.map((item) => `<li>${escapeHtml(item)}</li>`).join('')}
  </ul>
  <p><strong>3. Học liệu của giáo viên:</strong></p>
  <ul>
    ${equipmentAndMaterials.teacherMaterials.map((item) => `<li>${escapeHtml(item)}</li>`).join('')}
  </ul>
  <p><strong>4. Học liệu của học sinh:</strong></p>
  <ul>
    ${equipmentAndMaterials.studentMaterials.map((item) => `<li>${escapeHtml(item)}</li>`).join('')}
  </ul>

  ${periodPlansHtml}

  <h2>III. TIẾN TRÌNH DẠY HỌC</h2>
  ${teachingProgress
    .map(
      (act) => `
    <h3>${act.periodLabel ? `[${escapeHtml(act.periodLabel)}] ` : ''}Hoạt động ${act.index}. ${escapeHtml(act.phaseName)}: ${escapeHtml(act.title)} (${act.durationMinutes} phút)</h3>
    <p><strong>a) Mục tiêu:</strong></p>
    <ul>
      ${act.objectives.map((o) => `<li>${escapeHtml(o)}</li>`).join('')}
    </ul>
    ${
      act.nlsCodesInActivity.length > 0
        ? `<p><strong>Mã Năng lực số tích hợp:</strong> <span class="code-tag">${act.nlsCodesInActivity.map(escapeHtml).join(', ')}</span></p>`
        : ''
    }
    <p><strong>b) Nội dung:</strong> ${nlToHtmlLines(act.content)}</p>
    <p><strong>c) Sản phẩm học tập:</strong> ${nlToHtmlLines(act.expectedProduct)}</p>
    <p><strong>d) Tổ chức thực hiện:</strong></p>
    <p><span class="step-label">Bước 1. Chuyển giao nhiệm vụ:</span> ${nlToHtmlLines(act.steps.giaoNhiemVu)}</p>
    <p><span class="step-label">Bước 2. Thực hiện nhiệm vụ:</span> ${nlToHtmlLines(act.steps.thucHienNhiemVu)}</p>
    <p><span class="step-label">Bước 3. Báo cáo, thảo luận:</span> ${nlToHtmlLines(act.steps.baoCaoThaoLuan)}</p>
    <p><span class="step-label">Bước 4. Kết luận, nhận định:</span> ${nlToHtmlLines(act.steps.nhanXetKetLuan)}</p>
  `
    )
    .join('')}

  ${practiceItemsHtml}

  <h2>${nlsRoman}. BẢNG PHÂN TÍCH PHÁT TRIỂN NĂNG LỰC SỐ CHO HỌC SINH</h2>
  <table>
    <thead>
      <tr>
        <th style="width:6%;">TT</th>
        <th style="width:22%;">Tên hoạt động</th>
        <th style="width:36%;">Tổ chức dạy học</th>
        <th style="width:36%;">Năng lực số phát triển kèm mã</th>
      </tr>
    </thead>
    <tbody>
      ${nlsAnalysisTable
        .map(
          (row) => `
        <tr>
          <td style="text-align:center;">${row.tt}</td>
          <td><strong>${escapeHtml(row.activityName)}</strong></td>
          <td>${nlToHtmlLines(row.teachingOrganization)}</td>
          <td>
            ${
              row.nlsDeveloped.length > 0
                ? row.nlsDeveloped
                    .map(
                      (nls) =>
                        `<p><span class="code-tag">${escapeHtml(nls.code)}</span>: ${escapeHtml(nls.manifestation)}</p>`
                    )
                    .join('')
                : '<p>Củng cố kiến thức nền tảng</p>'
            }
          </td>
        </tr>
      `
        )
        .join('')}
    </tbody>
  </table>`;
}

export function exportToWordDoc(plan: GeneratedLessonPlan): void {
  const { metadata } = plan;
  const bodyHtml = buildPlanBodyHtml(plan);

  const html = `<!DOCTYPE html>
<html xmlns:o="urn:schemas-microsoft-com:office:office"
      xmlns:w="urn:schemas-microsoft-com:office:word"
      xmlns="http://www.w3.org/TR/REC-html40">
<head>
  <meta charset="utf-8" />
  <title>${escapeHtml(metadata.lessonTitle)}</title>
  <style>
    @page {
      size: A4;
      margin: 2cm 2cm 2cm 2.5cm;
    }
    body {
      font-family: "Times New Roman", serif;
      font-size: 13pt;
      line-height: 1.45;
      color: #111827;
    }
    h1 {
      font-size: 15pt;
      font-weight: bold;
      text-align: center;
      text-transform: uppercase;
      margin: 8pt 0 4pt 0;
    }
    h2 {
      font-size: 13.5pt;
      font-weight: bold;
      margin: 14pt 0 6pt 0;
      text-transform: uppercase;
    }
    h3 {
      font-size: 13pt;
      font-weight: bold;
      margin: 10pt 0 4pt 0;
    }
    h4 {
      font-size: 13pt;
      font-weight: bold;
      font-style: italic;
      margin: 6pt 0 3pt 0;
    }
    p {
      margin: 3pt 0;
    }
    ul {
      margin: 3pt 0 6pt 18pt;
      padding: 0;
    }
    li {
      margin: 2pt 0;
    }
    .meta-center {
      text-align: center;
      margin-bottom: 12pt;
    }
    .step-label {
      font-weight: bold;
      font-style: italic;
    }
    table {
      width: 100%;
      border-collapse: collapse;
      margin-top: 8pt;
      font-size: 12pt;
    }
    th, td {
      border: 1px solid #1f2937;
      padding: 6pt 7pt;
      vertical-align: top;
      text-align: left;
    }
    th {
      background-color: #f1f5f9;
      font-weight: bold;
      text-align: center;
    }
    .code-tag {
      font-family: "Courier New", monospace;
      font-weight: bold;
    }
  </style>
</head>
<body>
${bodyHtml}
</body>
</html>`;

  const blob = new Blob(['\ufeff', html], { type: 'application/msword;charset=utf-8' });
  triggerDownload(blob, `${slugifyFileName(metadata.lessonTitle)}.doc`);
}

function findSafeCutRow(
  ctx: CanvasRenderingContext2D,
  canvasWidth: number,
  idealY: number,
  minY: number
): number {
  const sampleStep = 4;
  const searchTop = Math.max(minY, Math.floor(idealY - 140));
  const scanHeight = Math.max(1, Math.floor(idealY) - searchTop);
  const imgData = ctx.getImageData(0, searchTop, canvasWidth, scanHeight).data;

  // Prefer a completely white band of >= 3 consecutive rows between text blocks
  let consecutiveWhite = 0;
  for (let row = scanHeight - 1; row >= 0; row--) {
    const rowOffset = row * canvasWidth * 4;
    let isWhite = true;
    for (let x = 0; x < canvasWidth; x += sampleStep) {
      const idx = rowOffset + x * 4;
      if (imgData[idx] < 248 || imgData[idx + 1] < 248 || imgData[idx + 2] < 248) {
        isWhite = false;
        break;
      }
    }
    if (isWhite) {
      consecutiveWhite += 1;
      if (consecutiveWhite >= 4) {
        return searchTop + row + 2;
      }
    } else {
      consecutiveWhite = 0;
    }
  }

  // Fallback: single white row
  for (let row = scanHeight - 1; row >= 0; row--) {
    const rowOffset = row * canvasWidth * 4;
    let isWhite = true;
    for (let x = 0; x < canvasWidth; x += sampleStep) {
      const idx = rowOffset + x * 4;
      if (imgData[idx] < 245 || imgData[idx + 1] < 245 || imgData[idx + 2] < 245) {
        isWhite = false;
        break;
      }
    }
    if (isWhite) {
      return searchTop + row;
    }
  }

  return Math.floor(idealY);
}

/**
 * Xuất Kế hoạch bài dạy trực tiếp thành file PDF (.pdf) khổ A4
 * với phông tiếng Việt đầy đủ, màu hex thuần (tách biệt hoàn toàn khỏi CSS Tailwind v4)
 * và ngắt trang thông minh theo khoảng trắng để không cắt ngang dòng chữ.
 */
export async function exportToPdf(plan: GeneratedLessonPlan): Promise<void> {
  const [{ jsPDF }, html2canvasModule] = await Promise.all([
    import('jspdf'),
    import('html2canvas'),
  ]);
  const html2canvas = html2canvasModule.default;

  const { metadata } = plan;
  const bodyHtml = buildPlanBodyHtml(plan);
  const pageWidthPx = 794; // A4 width at 96 DPI

  const iframe = document.createElement('iframe');
  iframe.setAttribute('aria-hidden', 'true');
  iframe.style.position = 'fixed';
  iframe.style.left = '-10000px';
  iframe.style.top = '0';
  iframe.style.width = `${pageWidthPx}px`;
  iframe.style.height = '1200px';
  iframe.style.opacity = '0';
  iframe.style.pointerEvents = 'none';
  iframe.style.border = '0';
  iframe.style.background = '#ffffff';
  document.body.appendChild(iframe);

  try {
    const iframeDoc = iframe.contentDocument || iframe.contentWindow?.document;
    if (!iframeDoc) {
      throw new Error('Không thể khởi tạo vùng kết xuất PDF.');
    }

    iframeDoc.open();
    iframeDoc.write(`<!DOCTYPE html>
<html lang="vi">
<head>
  <meta charset="utf-8" />
  <title>${escapeHtml(metadata.lessonTitle)}</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:ital,wght@0,400;0,500;0,600;0,700;1,400&family=IBM+Plex+Mono:wght@400;600&display=swap" rel="stylesheet" />
  <style>
    * { box-sizing: border-box; }
    html, body {
      margin: 0;
      padding: 0;
      width: ${pageWidthPx}px;
      background-color: #ffffff;
      color: #1f2937;
      font-family: "Be Vietnam Pro", Arial, Helvetica, sans-serif;
      font-size: 12.5px;
      line-height: 1.55;
      -webkit-font-smoothing: antialiased;
    }
    .pdf-page-inner {
      padding: 28px 46px 32px 46px;
      width: ${pageWidthPx}px;
      background-color: #ffffff;
    }
    .doc-kicker {
      text-align: center;
      font-size: 12px;
      font-weight: 700;
      letter-spacing: 1px;
      color: #b64e20;
      margin: 0 0 4px 0;
      text-transform: uppercase;
    }
    h1 {
      font-size: 18px;
      font-weight: 700;
      text-align: center;
      text-transform: uppercase;
      color: #111827;
      margin: 0 0 10px 0;
      line-height: 1.35;
    }
    .meta-center {
      text-align: center;
      background-color: #fff8f1;
      border: 1px solid #ead8c6;
      border-radius: 8px;
      padding: 10px 14px;
      margin: 0 0 16px 0;
      font-size: 11.5px;
      color: #374151;
    }
    .meta-center p {
      margin: 2px 0;
    }
    h2 {
      font-size: 13.5px;
      font-weight: 700;
      color: #9a4219;
      text-transform: uppercase;
      margin: 18px 0 8px 0;
      padding-bottom: 4px;
      border-bottom: 1.5px solid #e6c6a8;
    }
    h3 {
      font-size: 12.5px;
      font-weight: 700;
      color: #111827;
      margin: 12px 0 5px 0;
    }
    p {
      margin: 3.5px 0;
      color: #1f2937;
    }
    ul {
      margin: 4px 0 7px 0;
      padding-left: 20px;
    }
    li {
      margin: 2.5px 0;
      color: #1f2937;
    }
    .step-label {
      font-weight: 700;
      font-style: italic;
      color: #111827;
    }
    table {
      width: 100%;
      border-collapse: collapse;
      margin: 8px 0 10px 0;
      font-size: 11.2px;
      line-height: 1.45;
    }
    th, td {
      border: 1px solid #cbd5e1;
      padding: 6px 8px;
      vertical-align: top;
      text-align: left;
      color: #1f2937;
      word-break: break-word;
    }
    th {
      background-color: #f8f1e9;
      color: #2d241e;
      font-weight: 700;
      text-align: center;
    }
    td ul {
      margin: 0;
      padding-left: 16px;
    }
    td li {
      margin: 2px 0;
    }
    td p {
      margin: 2px 0;
    }
    .code-tag {
      font-family: "IBM Plex Mono", "Courier New", monospace;
      font-size: 11px;
      font-weight: 600;
      color: #9a4219;
      background-color: #fff3e6;
      padding: 1px 4px;
      border-radius: 3px;
    }
  </style>
</head>
<body>
  <div class="pdf-page-inner" id="pdf-root">${bodyHtml}</div>
</body>
</html>`);
    iframeDoc.close();

    // Wait for fonts (up to 1.5s so offline environments never hang)
    await Promise.race([
      iframeDoc.fonts?.ready ?? Promise.resolve(),
      new Promise<void>((resolve) => setTimeout(resolve, 1500)),
    ]);
    await new Promise<void>((resolve) => setTimeout(resolve, 120));

    const rootEl = iframeDoc.getElementById('pdf-root') || iframeDoc.body;
    const totalHeight = Math.max(rootEl.scrollHeight, iframeDoc.body.scrollHeight);
    iframe.style.height = `${totalHeight + 40}px`;

    const renderScale = 2;
    const fullCanvas = await html2canvas(rootEl, {
      scale: renderScale,
      useCORS: true,
      allowTaint: false,
      backgroundColor: '#ffffff',
      logging: false,
      width: pageWidthPx,
      height: totalHeight,
      windowWidth: pageWidthPx,
      windowHeight: totalHeight + 40,
    });

    const fullCtx = fullCanvas.getContext('2d');
    if (!fullCtx) {
      throw new Error('Không thể xử lý dữ liệu ảnh trang PDF.');
    }

    const pdf = new jsPDF({
      orientation: 'portrait',
      unit: 'mm',
      format: 'a4',
      compress: true,
    });

    const pageWidthMm = 210;
    const pageHeightMm = 297;
    const topMarginMm = 10;
    const bottomMarginMm = 14;
    const printableHeightMm = pageHeightMm - topMarginMm - bottomMarginMm;

    const pxPerMm = fullCanvas.width / pageWidthMm;
    const maxSliceHeightPx = Math.floor(printableHeightMm * pxPerMm);

    const slices: { startY: number; height: number }[] = [];
    let currentY = 0;

    while (currentY < fullCanvas.height) {
      const remaining = fullCanvas.height - currentY;
      if (remaining <= maxSliceHeightPx) {
        slices.push({ startY: currentY, height: remaining });
        break;
      }

      const idealEndY = currentY + maxSliceHeightPx;
      const minEndY = currentY + Math.floor(maxSliceHeightPx * 0.52);
      const cutY = findSafeCutRow(fullCtx, fullCanvas.width, idealEndY, minEndY);
      const sliceHeight = Math.max(1, cutY - currentY);

      slices.push({ startY: currentY, height: sliceHeight });
      currentY = cutY;
    }

    const sliceCanvas = document.createElement('canvas');
    const sliceCtx = sliceCanvas.getContext('2d');
    if (!sliceCtx) {
      throw new Error('Không thể tạo trang PDF.');
    }

    slices.forEach((slice, index) => {
      if (index > 0) {
        pdf.addPage();
      }
      sliceCanvas.width = fullCanvas.width;
      sliceCanvas.height = slice.height;
      sliceCtx.fillStyle = '#ffffff';
      sliceCtx.fillRect(0, 0, sliceCanvas.width, sliceCanvas.height);
      sliceCtx.drawImage(
        fullCanvas,
        0,
        slice.startY,
        fullCanvas.width,
        slice.height,
        0,
        0,
        fullCanvas.width,
        slice.height
      );

      const sliceHeightMm = slice.height / pxPerMm;
      const imgData = sliceCanvas.toDataURL('image/jpeg', 0.94);
      pdf.addImage(imgData, 'JPEG', 0, topMarginMm, pageWidthMm, sliceHeightMm, undefined, 'FAST');

      // Subtle footer divider + ASCII-safe page number
      pdf.setDrawColor(232, 218, 204);
      pdf.setLineWidth(0.25);
      pdf.line(12, pageHeightMm - 9.5, pageWidthMm - 12, pageHeightMm - 9.5);
      pdf.setFont('helvetica', 'normal');
      pdf.setFontSize(8.5);
      pdf.setTextColor(125, 107, 94);
      pdf.text(`Trang ${index + 1} / ${slices.length}`, pageWidthMm - 12, pageHeightMm - 5.2, {
        align: 'right',
      });
    });

    pdf.save(`${slugifyFileName(metadata.lessonTitle)}.pdf`);
  } finally {
    if (iframe.parentNode) {
      iframe.parentNode.removeChild(iframe);
    }
  }
}

export function exportToMarkdown(plan: GeneratedLessonPlan): void {
  const { metadata, objectives, equipmentAndMaterials, teachingProgress, nlsAnalysisTable } = plan;
  const periodPlans = plan.periodPlans ?? [];
  const questions = plan.practiceItems?.questions ?? [];
  const exercises = plan.practiceItems?.exercises ?? [];
  const hasPracticeItems = questions.length > 0 || exercises.length > 0;
  const nlsRoman = hasPracticeItems ? 'V' : 'IV';

  const lines: string[] = [
    `# KẾ HOẠCH BÀI DẠY: ${metadata.lessonTitle}`,
    '',
    `- **Môn học:** ${metadata.subject}`,
    `- **Lớp:** ${metadata.grade} (${metadata.trackLabel})`,
    `- **Bộ sách:** ${metadata.textbookSeries}`,
    `- **Chủ đề:** ${metadata.topicName}`,
    `- **Thời lượng:** ${metadata.durationPeriods} tiết`,
    ...(metadata.teachingModeLabel ? [`- **Hình thức:** ${metadata.teachingModeLabel}`] : []),
    `- **Bậc Năng lực số (TT 02/2025/TT-BGDĐT):** ${metadata.nlsLevelLabel}`,
    '',
    '## I. MỤC TIÊU BÀI HỌC',
    '',
    '### 1. Kiến thức',
    ...objectives.knowledge.map((item) => `- ${item}`),
    '',
    '### 2. Năng lực',
    '**a) Năng lực Tin học:**',
    ...objectives.competencies.informatics.map(
      (item) => `- **${item.componentCode} (${item.componentName}):** ${item.description}`
    ),
    '',
    '**b) Năng lực chung:**',
    ...objectives.competencies.general.map((item) => `- **${item.name}:** ${item.description}`),
    '',
    '**c) Năng lực số phát triển (TT 02/2025/TT-BGDĐT & CV 3456/BGDĐT-GDPT):**',
    ...objectives.competencies.digitalCompetencies.map(
      (item) => `- \`${item.code}\` (${item.officialIndicator}): ${item.manifestation}`
    ),
    '',
    '### 3. Phẩm chất',
    ...objectives.qualities.map((item) => `- **${item.name}:** ${item.description}`),
    '',
    '## II. THIẾT BỊ DẠY HỌC VÀ HỌC LIỆU',
    '**1. Thiết bị và phòng học:**',
    ...equipmentAndMaterials.classroomAndDevices.map((item) => `- ${item}`),
    '',
    '**2. Phần mềm và công cụ số:**',
    ...equipmentAndMaterials.softwareAndDigitalTools.map((item) => `- ${item}`),
    '',
    '**3. Học liệu của giáo viên:**',
    ...equipmentAndMaterials.teacherMaterials.map((item) => `- ${item}`),
    '',
    '**4. Học liệu của học sinh:**',
    ...equipmentAndMaterials.studentMaterials.map((item) => `- ${item}`),
    '',
  ];

  if (periodPlans.length > 0) {
    lines.push(`## PHÂN BỔ NỘI DUNG THEO TỪNG TIẾT (${periodPlans.length} TIẾT)`, '');
    for (const p of periodPlans) {
      lines.push(
        `### Tiết ${p.periodNumber}: ${p.title} (${p.focus} · ${p.durationMinutes} phút)`,
        '**Nội dung dạy:**',
        ...p.mainContents.map((c) => `- ${c}`),
        '**GV & HS làm gì:**',
        ...p.teacherAndStudentTasks.map((t) => `- ${t}`),
        `**Đạt được cuối tiết:** ${p.deliverable}`,
        ''
      );
    }
  }

  lines.push('## III. TIẾN TRÌNH DẠY HỌC', '');

  for (const act of teachingProgress) {
    lines.push(
      `### ${act.periodLabel ? `[${act.periodLabel}] ` : ''}Hoạt động ${act.index}. ${act.phaseName}: ${act.title} (${act.durationMinutes} phút)`,
      '**a) Mục tiêu:**',
      ...act.objectives.map((o) => `- ${o}`),
      ...(act.nlsCodesInActivity.length > 0
        ? [`- **Mã NLS tích hợp:** ${act.nlsCodesInActivity.map((c) => `\`${c}\``).join(', ')}`]
        : []),
      `**b) Nội dung:** ${act.content}`,
      `**c) Sản phẩm học tập:** ${act.expectedProduct}`,
      '**d) Tổ chức thực hiện:**',
      `- *Bước 1. Giao nhiệm vụ:* ${act.steps.giaoNhiemVu}`,
      `- *Bước 2. Thực hiện nhiệm vụ:* ${act.steps.thucHienNhiemVu}`,
      `- *Bước 3. Báo cáo, thảo luận:* ${act.steps.baoCaoThaoLuan}`,
      `- *Bước 4. Nhận xét, kết luận:* ${act.steps.nhanXetKetLuan}`,
      ''
    );
  }

  if (hasPracticeItems) {
    lines.push('## IV. CÂU HỎI VÀ BÀI TẬP CHO HỌC SINH', '');
    if (questions.length > 0) {
      lines.push(`### A. Câu hỏi thảo luận / kiểm tra nhanh (${questions.length} câu)`, '');
      for (const q of questions) {
        lines.push(`**Câu ${q.index} (${q.type}):** ${q.prompt}`);
        if (q.options && q.options.length > 0) {
          lines.push(...q.options.map((opt) => `- ${opt}`));
        }
        lines.push(`*Gợi ý đáp án:* ${q.answerHint}`, '');
      }
    }
    if (exercises.length > 0) {
      lines.push(`### B. Bài tập / nhiệm vụ thực hành (${exercises.length} bài)`, '');
      for (const ex of exercises) {
        lines.push(
          `**Bài ${ex.index}. ${ex.title}:** ${ex.prompt}`,
          `- *Sản phẩm mong đợi:* ${ex.expectedResult}`,
          `- *Hướng dẫn:* ${ex.guidance}`,
          ''
        );
      }
    }
  }

  lines.push(
    `## ${nlsRoman}. BẢNG PHÂN TÍCH PHÁT TRIỂN NĂNG LỰC SỐ CHO HỌC SINH`,
    '',
    '| TT | Tên hoạt động | Tổ chức dạy học | Năng lực số phát triển kèm mã |',
    '| --- | --- | --- | --- |'
  );

  for (const row of nlsAnalysisTable) {
    const cleanOrg = row.teachingOrganization.replace(/\n+/g, '<br/>').replace(/\|/g, '\\|');
    const cleanNls =
      row.nlsDeveloped.length > 0
        ? row.nlsDeveloped
            .map((nls) => `**${nls.code}**: ${nls.manifestation.replace(/\n+/g, ' ').replace(/\|/g, '\\|')}`)
            .join('<br/>')
        : 'Củng cố kiến thức nền tảng';
    lines.push(`| ${row.tt} | ${row.activityName.replace(/\|/g, '\\|')} | ${cleanOrg} | ${cleanNls} |`);
  }

  const blob = new Blob([lines.join('\n')], { type: 'text/markdown;charset=utf-8' });
  triggerDownload(blob, `${slugifyFileName(metadata.lessonTitle)}.md`);
}

export function planToPlainText(plan: GeneratedLessonPlan): string {
  const { metadata, objectives, equipmentAndMaterials, teachingProgress, nlsAnalysisTable } = plan;
  const periodPlans = plan.periodPlans ?? [];
  const questions = plan.practiceItems?.questions ?? [];
  const exercises = plan.practiceItems?.exercises ?? [];
  const hasPracticeItems = questions.length > 0 || exercises.length > 0;
  const nlsRoman = hasPracticeItems ? 'V' : 'IV';

  const parts: string[] = [
    `KẾ HOẠCH BÀI DẠY: ${metadata.lessonTitle.toUpperCase()}`,
    `Môn học: ${metadata.subject} | Lớp: ${metadata.grade} (${metadata.trackLabel}) | Thời lượng: ${metadata.durationPeriods} tiết${metadata.teachingModeLabel ? ` | Hình thức: ${metadata.teachingModeLabel}` : ''}`,
    `Bộ sách: ${metadata.textbookSeries} | Chủ đề: ${metadata.topicName}`,
    `Bậc Năng lực số (TT 02/2025/TT-BGDĐT): ${metadata.nlsLevelLabel}`,
    '',
    'I. MỤC TIÊU BÀI HỌC',
    '1. Kiến thức:',
    ...objectives.knowledge.map((item) => `- ${item}`),
    '',
    '2. Năng lực:',
    'a) Năng lực Tin học:',
    ...objectives.competencies.informatics.map(
      (item) => `- ${item.componentCode} (${item.componentName}): ${item.description}`
    ),
    'b) Năng lực chung:',
    ...objectives.competencies.general.map((item) => `- ${item.name}: ${item.description}`),
    'c) Năng lực số phát triển:',
    ...objectives.competencies.digitalCompetencies.map(
      (item) => `- ${item.code} (${item.officialIndicator}): ${item.manifestation}`
    ),
    '',
    '3. Phẩm chất:',
    ...objectives.qualities.map((item) => `- ${item.name}: ${item.description}`),
    '',
    'II. THIẾT BỊ DẠY HỌC VÀ HỌC LIỆU',
    '- Thiết bị và phòng học: ' + equipmentAndMaterials.classroomAndDevices.join('; '),
    '- Phần mềm và công cụ số: ' + equipmentAndMaterials.softwareAndDigitalTools.join('; '),
    '- Học liệu giáo viên: ' + equipmentAndMaterials.teacherMaterials.join('; '),
    '- Học liệu học sinh: ' + equipmentAndMaterials.studentMaterials.join('; '),
    '',
  ];

  if (periodPlans.length > 0) {
    parts.push(`PHÂN BỔ NỘI DUNG THEO TỪNG TIẾT (${periodPlans.length} TIẾT)`);
    for (const p of periodPlans) {
      parts.push(
        `Tiết ${p.periodNumber}: ${p.title} (${p.focus} · ${p.durationMinutes} phút)`,
        '  Nội dung dạy: ' + p.mainContents.join('; '),
        '  GV & HS làm gì: ' + p.teacherAndStudentTasks.join('; '),
        '  Đạt được cuối tiết: ' + p.deliverable,
        ''
      );
    }
  }

  parts.push('III. TIẾN TRÌNH DẠY HỌC');

  for (const act of teachingProgress) {
    parts.push(
      `${act.periodLabel ? `[${act.periodLabel}] ` : ''}Hoạt động ${act.index}. ${act.phaseName}: ${act.title} (${act.durationMinutes} phút)`,
      'Mục tiêu: ' + act.objectives.join(' '),
      ...(act.nlsCodesInActivity.length > 0 ? [`Mã NLS: ${act.nlsCodesInActivity.join(', ')}`] : []),
      `Nội dung: ${act.content}`,
      `Sản phẩm học tập: ${act.expectedProduct}`,
      `Bước 1 (Giao nhiệm vụ): ${act.steps.giaoNhiemVu}`,
      `Bước 2 (Thực hiện nhiệm vụ): ${act.steps.thucHienNhiemVu}`,
      `Bước 3 (Báo cáo, thảo luận): ${act.steps.baoCaoThaoLuan}`,
      `Bước 4 (Nhận xét, kết luận): ${act.steps.nhanXetKetLuan}`,
      ''
    );
  }

  if (hasPracticeItems) {
    parts.push('IV. CÂU HỎI VÀ BÀI TẬP CHO HỌC SINH');
    if (questions.length > 0) {
      parts.push(`A. Câu hỏi (${questions.length} câu):`);
      for (const q of questions) {
        parts.push(
          `Câu ${q.index} (${q.type}): ${q.prompt}`,
          ...(q.options && q.options.length > 0 ? q.options.map((o) => `  ${o}`) : []),
          `Gợi ý đáp án: ${q.answerHint}`,
          ''
        );
      }
    }
    if (exercises.length > 0) {
      parts.push(`B. Bài tập thực hành (${exercises.length} bài):`);
      for (const ex of exercises) {
        parts.push(
          `Bài ${ex.index}. ${ex.title}: ${ex.prompt}`,
          `Sản phẩm mong đợi: ${ex.expectedResult}`,
          `Hướng dẫn: ${ex.guidance}`,
          ''
        );
      }
    }
  }

  parts.push(`${nlsRoman}. BẢNG PHÂN TÍCH PHÁT TRIỂN NĂNG LỰC SỐ CHO HỌC SINH`);
  for (const row of nlsAnalysisTable) {
    const nlsStr =
      row.nlsDeveloped.length > 0
        ? row.nlsDeveloped.map((n) => `${n.code}: ${n.manifestation}`).join(' | ')
        : 'Củng cố kiến thức nền tảng';
    parts.push(`${row.tt}. ${row.activityName} | Tổ chức: ${row.teachingOrganization} | NLS: ${nlsStr}`);
  }

  return parts.join('\n');
}

