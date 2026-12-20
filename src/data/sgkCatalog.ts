import {
  normalizeVietnamese,
  REFERENCE_PDF_DOCS,
  SGK10_KNTT_LESSONS,
  SGK10_TOPICS,
  type ReferencePdfDoc,
  type SgkLessonEntry,
} from './sgk10KnttData.ts';
import {
  SGK11_ICT_KNTT_LESSONS,
  SGK11_ICT_TOPICS,
  toSgk11PdfPage,
} from './sgk11IctKnttData.ts';
import {
  fromSgk12PdfPage,
  SGK12_ICT_KNTT_LESSONS,
  SGK12_ICT_MAX_PREVIEW_PRINTED_PAGE,
  SGK12_ICT_TOC_PDF_PAGE,
  SGK12_ICT_TOPICS,
  toSgk12PdfPage,
} from './sgk12IctKnttData.ts';

export type LoadedSgkGrade = 10 | 11 | 12;

export interface SgkTopicMeta {
  number: number;
  code: string;
  name: string;
  trackHint: string;
}

export const TEXTBOOK_PDF_DOCS: ReferencePdfDoc[] = REFERENCE_PDF_DOCS.filter(
  (doc) => doc.isPrimaryTextbook
);

export const MINISTRY_PDF_DOCS: ReferencePdfDoc[] = REFERENCE_PDF_DOCS.filter(
  (doc) => !doc.isPrimaryTextbook
);

export const SGK_GRADE_META: Record<
  LoadedSgkGrade,
  {
    grade: LoadedSgkGrade;
    shortLabel: string;
    fullLabel: string;
    docId: string;
    defaultPdfPage: number;
    tocPdfPage: number;
    maxPdfPage: number;
    maxPrintedPageInPdf: number;
    lessonCount: number;
    topicCount: number;
    pdfHint: string;
    isPreviewPdf?: boolean;
  }
> = {
  10: {
    grade: 10,
    shortLabel: 'Lớp 10',
    fullLabel: 'Tin học 10 – Kết nối tri thức',
    docId: 'sgk-tin-10-kntt',
    defaultPdfPage: 7,
    tocPdfPage: 5,
    maxPdfPage: 170,
    maxPrintedPageInPdf: 169,
    lessonCount: SGK10_KNTT_LESSONS.length,
    topicCount: SGK10_TOPICS.length,
    pdfHint: 'Trang PDF = trang in + 1',
  },
  11: {
    grade: 11,
    shortLabel: 'Lớp 11 ICT',
    fullLabel: 'Tin học 11 ICT – Kết nối tri thức',
    docId: 'sgk-tin-11-ict-kntt',
    defaultPdfPage: 6,
    tocPdfPage: 5,
    maxPdfPage: 155,
    maxPrintedPageInPdf: 152,
    lessonCount: SGK11_ICT_KNTT_LESSONS.length,
    topicCount: SGK11_ICT_TOPICS.length,
    pdfHint: 'Tr.5–45 → PDF +1 · Tr.46–150 → PDF +2',
  },
  12: {
    grade: 12,
    shortLabel: 'Lớp 12 ICT',
    fullLabel: 'Tin học 12 ICT – Kết nối tri thức',
    docId: 'sgk-tin-12-ict-kntt',
    defaultPdfPage: 7,
    tocPdfPage: SGK12_ICT_TOC_PDF_PAGE,
    maxPdfPage: 81,
    maxPrintedPageInPdf: SGK12_ICT_MAX_PREVIEW_PRINTED_PAGE,
    lessonCount: SGK12_ICT_KNTT_LESSONS.length,
    topicCount: SGK12_ICT_TOPICS.length,
    pdfHint: 'Bản mẫu 81 tr.: Bài 1–14 (tr.5–78 → PDF +2) · Mục lục đủ 28 bài (PDF tr.6)',
    isPreviewPdf: true,
  },
};

export const ALL_SGK_LESSONS: SgkLessonEntry[] = [
  ...SGK10_KNTT_LESSONS,
  ...SGK11_ICT_KNTT_LESSONS,
  ...SGK12_ICT_KNTT_LESSONS,
];

export function getSgkTopicsForGrade(grade: LoadedSgkGrade): SgkTopicMeta[] {
  if (grade === 11) return SGK11_ICT_TOPICS;
  if (grade === 12) return SGK12_ICT_TOPICS;
  return SGK10_TOPICS;
}

export function getSgkLessonsForGrade(grade: LoadedSgkGrade): SgkLessonEntry[] {
  if (grade === 11) return SGK11_ICT_KNTT_LESSONS;
  if (grade === 12) return SGK12_ICT_KNTT_LESSONS;
  return SGK10_KNTT_LESSONS;
}

export function getSgkLessonById(id: string): SgkLessonEntry | undefined {
  return ALL_SGK_LESSONS.find((l) => l.id === id);
}

export function getPrimaryDocIdForGrade(grade: LoadedSgkGrade): string {
  return SGK_GRADE_META[grade].docId;
}

export function getLoadedGradeForDocId(docId: string): LoadedSgkGrade | null {
  if (docId === 'sgk-tin-10-kntt') return 10;
  if (docId === 'sgk-tin-11-ict-kntt') return 11;
  if (docId === 'sgk-tin-12-ict-kntt') return 12;
  return null;
}

/**
 * Chuyển đổi số trang in trên sách giấy sang số trang thực tế trong tệp PDF.
 */
export function printedToPdfPage(
  grade: LoadedSgkGrade,
  printedPage: number
): { pdfPage: number; clamped: boolean; outsidePreview: boolean } {
  const meta = SGK_GRADE_META[grade];
  const p = Math.round(printedPage);
  if (!Number.isFinite(p) || p < 1) {
    return { pdfPage: 1, clamped: true, outsidePreview: false };
  }
  if (grade === 10) {
    const raw = p + 1;
    const clamped = raw > meta.maxPdfPage;
    return { pdfPage: Math.min(raw, meta.maxPdfPage), clamped, outsidePreview: false };
  }
  if (grade === 11) {
    const raw = toSgk11PdfPage(p);
    const clamped = raw > meta.maxPdfPage;
    return { pdfPage: Math.min(raw, meta.maxPdfPage), clamped, outsidePreview: false };
  }
  // Grade 12 preview PDF (81 pages, covers printed 5..78)
  if (p > SGK12_ICT_MAX_PREVIEW_PRINTED_PAGE) {
    return { pdfPage: SGK12_ICT_TOC_PDF_PAGE, clamped: false, outsidePreview: true };
  }
  return { pdfPage: toSgk12PdfPage(p), clamped: false, outsidePreview: false };
}

/**
 * Chuyển đổi số trang PDF sang số trang in tương ứng trên sách giấy (nếu xác định được).
 */
export function pdfToPrintedPage(grade: LoadedSgkGrade, pdfPage: number): number | null {
  const p = Math.round(pdfPage);
  if (!Number.isFinite(p) || p < 1) return null;
  if (grade === 10) {
    return p >= 2 && p <= 169 ? p - 1 : null;
  }
  if (grade === 11) {
    if (p >= 2 && p <= 46) return p - 1;
    if (p === 47) return null; // Ảnh xen rời không đánh số
    if (p >= 48 && p <= 154) return p - 2;
    return null;
  }
  return fromSgk12PdfPage(p);
}

/**
 * Tìm bài học SGK đang nằm tại một trang PDF cụ thể của sách.
 */
export function findLessonAtPdfPage(
  grade: LoadedSgkGrade,
  pdfPage: number
): SgkLessonEntry | undefined {
  const lessons = getSgkLessonsForGrade(grade);
  return lessons.find(
    (l) => l.pdfAvailable !== false && pdfPage >= l.pdfPageStart && pdfPage <= l.pdfPageEnd
  );
}

export function searchAllSgkLessons(
  query: string,
  gradeFilter?: LoadedSgkGrade | 'all',
  limit = 10
): SgkLessonEntry[] {
  const pool =
    gradeFilter === 10
      ? SGK10_KNTT_LESSONS
      : gradeFilter === 11
      ? SGK11_ICT_KNTT_LESSONS
      : gradeFilter === 12
      ? SGK12_ICT_KNTT_LESSONS
      : ALL_SGK_LESSONS;

  const trimmed = query.trim();
  if (!trimmed) return pool.slice(0, limit);

  const norm = normalizeVietnamese(trimmed);
  if (!norm) return pool.slice(0, limit);

  // Detect optional grade mention like "10", "11", "12", "lop 12", "tin 11"
  const gradeMention = /(?:lop|tin)?\s*(10|11|12)\b/.exec(norm);
  const preferredGrade = gradeMention ? Number(gradeMention[1]) : null;

  // Detect lesson number (avoid treating "10" / "11" / "12" in "lop 12" as lesson number)
  const strippedForLesson = norm.replace(/\b(?:lop|tin)\s*(10|11|12)\b/g, '').trim();
  const numMatch = /(?:bai|b)?\s*(\d{1,2})\b/.exec(strippedForLesson);
  const targetNum = numMatch ? Number(numMatch[1]) : null;

  const scored = pool
    .map((lesson) => {
      const hayTitle = normalizeVietnamese(lesson.title);
      const hayFull = normalizeVietnamese(lesson.fullTitle);
      const hayTopic = normalizeVietnamese(`${lesson.topicCode} ${lesson.topicName}`);
      const hayKeywords = lesson.keywords.map(normalizeVietnamese).join(' ');

      let score = 0;
      if (preferredGrade && lesson.grade === preferredGrade) score += 28;
      if (targetNum !== null && lesson.number === targetNum) score += 100;
      if (hayFull === norm || hayTitle === norm) score += 90;
      if (hayTitle.includes(norm)) score += 60;
      if (hayFull.includes(norm)) score += 50;
      if (hayKeywords.includes(norm)) score += 40;
      if (hayTopic.includes(norm)) score += 20;

      const words = strippedForLesson
        .split(' ')
        .filter((w) => w.length >= 2 && w !== 'bai');
      if (words.length > 0) {
        let hitCount = 0;
        for (const w of words) {
          if (hayTitle.includes(w) || hayKeywords.includes(w)) hitCount += 1;
          else if (hayTopic.includes(w)) hitCount += 0.5;
        }
        score += (hitCount / words.length) * 35;
      }

      return { lesson, score };
    })
    .filter((item) => item.score > 0)
    .sort(
      (a, b) =>
        b.score - a.score ||
        a.lesson.grade - b.lesson.grade ||
        a.lesson.number - b.lesson.number
    );

  return scored.slice(0, limit).map((item) => item.lesson);
}

export function formatPeriodBreakdown(lesson: SgkLessonEntry): string {
  if (lesson.ltPeriods > 0 && lesson.thPeriods > 0) {
    return `${lesson.ltPeriods}LT+${lesson.thPeriods}TH`;
  }
  if (lesson.thPeriods > 0) return `${lesson.thPeriods}TH`;
  return `${lesson.ltPeriods}LT`;
}
