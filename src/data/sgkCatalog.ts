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
  fromSgk11CsImagePage,
  SGK11_CS_KNTT_LESSONS,
  SGK11_CS_MAX_PREVIEW_PRINTED_PAGE,
  SGK11_CS_TOC_PAGE,
  SGK11_CS_TOPICS,
  toSgk11CsImagePage,
} from './sgk11CsKnttData.ts';
import {
  fromSgk12PdfPage,
  SGK12_ICT_KNTT_LESSONS,
  SGK12_ICT_MAX_PREVIEW_PRINTED_PAGE,
  SGK12_ICT_TOC_PDF_PAGE,
  SGK12_ICT_TOPICS,
  toSgk12PdfPage,
} from './sgk12IctKnttData.ts';
import {
  fromSgk12CsImagePage,
  SGK12_CS_KNTT_LESSONS,
  SGK12_CS_MAX_PREVIEW_PRINTED_PAGE,
  SGK12_CS_TOC_PAGE,
  SGK12_CS_TOPICS,
  toSgk12CsImagePage,
} from './sgk12CsKnttData.ts';

export type LoadedSgkGrade = 10 | 11 | 12;
export type SgkTrackKey = 'unified' | 'ICT' | 'CS';
export type SgkBookDocId =
  | 'sgk-tin-10-kntt'
  | 'sgk-tin-11-ict-kntt'
  | 'sgk-tin-11-cs-kntt'
  | 'sgk-tin-12-ict-kntt'
  | 'sgk-tin-12-cs-kntt';

export interface SgkTopicMeta {
  number: number;
  code: string;
  name: string;
  trackHint: string;
}

export interface SgkBookMeta {
  docId: SgkBookDocId;
  grade: LoadedSgkGrade;
  track: SgkTrackKey;
  trackShortLabel: string;
  trackFullLabel: string;
  shortLabel: string;
  fullLabel: string;
  imageBasePath: string;
  defaultPdfPage: number;
  tocPdfPage: number;
  maxPdfPage: number;
  maxPrintedPageInPdf: number;
  lessonCount: number;
  topicCount: number;
  pdfHint: string;
  isPreviewPdf?: boolean;
  previewSummary?: string;
}

export const TEXTBOOK_PDF_DOCS: ReferencePdfDoc[] = REFERENCE_PDF_DOCS.filter(
  (doc) => doc.isPrimaryTextbook
);

export const MINISTRY_PDF_DOCS: ReferencePdfDoc[] = REFERENCE_PDF_DOCS.filter(
  (doc) => !doc.isPrimaryTextbook
);

export const SGK_BOOK_ORDER: SgkBookDocId[] = [
  'sgk-tin-10-kntt',
  'sgk-tin-11-ict-kntt',
  'sgk-tin-11-cs-kntt',
  'sgk-tin-12-ict-kntt',
  'sgk-tin-12-cs-kntt',
];

export const SGK_BOOK_META: Record<SgkBookDocId, SgkBookMeta> = {
  'sgk-tin-10-kntt': {
    docId: 'sgk-tin-10-kntt',
    grade: 10,
    track: 'unified',
    trackShortLabel: 'Không chia định hướng',
    trackFullLabel: 'Chương trình chung Lớp 10 (không chia ICT/CS)',
    shortLabel: 'Lớp 10',
    fullLabel: 'Tin học 10 – Kết nối tri thức',
    imageBasePath: '/sgk-pages/sgk-tin-10-kntt',
    defaultPdfPage: 7,
    tocPdfPage: 5,
    maxPdfPage: 170,
    maxPrintedPageInPdf: 169,
    lessonCount: SGK10_KNTT_LESSONS.length,
    topicCount: SGK10_TOPICS.length,
    pdfHint: 'Đủ 170 trang ảnh · Trang ảnh = trang in + 1',
  },
  'sgk-tin-11-ict-kntt': {
    docId: 'sgk-tin-11-ict-kntt',
    grade: 11,
    track: 'ICT',
    trackShortLabel: 'Tin học ứng dụng (ICT)',
    trackFullLabel: 'Định hướng Tin học ứng dụng (ICT)',
    shortLabel: 'Lớp 11 ICT',
    fullLabel: 'Tin học 11 ICT – Kết nối tri thức',
    imageBasePath: '/sgk-pages/sgk-tin-11-ict-kntt',
    defaultPdfPage: 6,
    tocPdfPage: 5,
    maxPdfPage: 155,
    maxPrintedPageInPdf: 152,
    lessonCount: SGK11_ICT_KNTT_LESSONS.length,
    topicCount: SGK11_ICT_TOPICS.length,
    pdfHint: 'Đủ 155 trang ảnh · Tr.5–45 (+1) · Tr.46–150 (+2)',
  },
  'sgk-tin-11-cs-kntt': {
    docId: 'sgk-tin-11-cs-kntt',
    grade: 11,
    track: 'CS',
    trackShortLabel: 'Khoa học máy tính (CS)',
    trackFullLabel: 'Định hướng Khoa học máy tính (CS)',
    shortLabel: 'Lớp 11 CS',
    fullLabel: 'Tin học 11 CS – Kết nối tri thức',
    imageBasePath: '/sgk-pages/sgk-tin-11-cs-kntt',
    defaultPdfPage: 7,
    tocPdfPage: SGK11_CS_TOC_PAGE,
    maxPdfPage: 76,
    maxPrintedPageInPdf: SGK11_CS_MAX_PREVIEW_PRINTED_PAGE,
    lessonCount: SGK11_CS_KNTT_LESSONS.length,
    topicCount: SGK11_CS_TOPICS.length,
    pdfHint: 'Bản mẫu 76 trang ảnh (Bài 1–14, nửa đầu Bài 15 · tr.in 5–74) · Mục lục ảnh tr.6',
    isPreviewPdf: true,
    previewSummary: 'Ảnh mẫu: Bài 1–14 & tr.73–74 Bài 15 · Bài 16–31 đã có giáo án theo Mục lục',
  },
  'sgk-tin-12-ict-kntt': {
    docId: 'sgk-tin-12-ict-kntt',
    grade: 12,
    track: 'ICT',
    trackShortLabel: 'Tin học ứng dụng (ICT)',
    trackFullLabel: 'Định hướng Tin học ứng dụng (ICT)',
    shortLabel: 'Lớp 12 ICT',
    fullLabel: 'Tin học 12 ICT – Kết nối tri thức',
    imageBasePath: '/sgk-pages/sgk-tin-12-ict-kntt',
    defaultPdfPage: 7,
    tocPdfPage: SGK12_ICT_TOC_PDF_PAGE,
    maxPdfPage: 81,
    maxPrintedPageInPdf: SGK12_ICT_MAX_PREVIEW_PRINTED_PAGE,
    lessonCount: SGK12_ICT_KNTT_LESSONS.length,
    topicCount: SGK12_ICT_TOPICS.length,
    pdfHint: 'Bản mẫu 81 trang ảnh (Bài 1–14 · tr.in 5–78) · Mục lục ảnh tr.6',
    isPreviewPdf: true,
    previewSummary: 'Ảnh mẫu: Bài 1–14 (đến tr.78) · Bài 15–28 đã có giáo án theo Mục lục',
  },
  'sgk-tin-12-cs-kntt': {
    docId: 'sgk-tin-12-cs-kntt',
    grade: 12,
    track: 'CS',
    trackShortLabel: 'Khoa học máy tính (CS)',
    trackFullLabel: 'Định hướng Khoa học máy tính (CS)',
    shortLabel: 'Lớp 12 CS',
    fullLabel: 'Tin học 12 CS – Kết nối tri thức',
    imageBasePath: '/sgk-pages/sgk-tin-12-cs-kntt',
    defaultPdfPage: 7,
    tocPdfPage: SGK12_CS_TOC_PAGE,
    maxPdfPage: 85,
    maxPrintedPageInPdf: SGK12_CS_MAX_PREVIEW_PRINTED_PAGE,
    lessonCount: SGK12_CS_KNTT_LESSONS.length,
    topicCount: SGK12_CS_TOPICS.length,
    pdfHint: 'Bản mẫu 85 trang ảnh (đủ Bài 1–14 · tr.in 5–82) · Mục lục ảnh tr.6',
    isPreviewPdf: true,
    previewSummary: 'Ảnh mẫu: đủ Bài 1–14 (đến tr.82) · Bài 15–30 đã có giáo án theo Mục lục',
  },
};

export const SGK_GRADE_META: Record<LoadedSgkGrade, SgkBookMeta> = {
  10: SGK_BOOK_META['sgk-tin-10-kntt'],
  11: SGK_BOOK_META['sgk-tin-11-ict-kntt'],
  12: SGK_BOOK_META['sgk-tin-12-ict-kntt'],
};

export const ALL_SGK_LESSONS: SgkLessonEntry[] = [
  ...SGK10_KNTT_LESSONS,
  ...SGK11_ICT_KNTT_LESSONS,
  ...SGK11_CS_KNTT_LESSONS,
  ...SGK12_ICT_KNTT_LESSONS,
  ...SGK12_CS_KNTT_LESSONS,
];

export const TOTAL_SGK_BOOK_COUNT = SGK_BOOK_ORDER.length;
export const TOTAL_PREBUILT_PLAN_COUNT = ALL_SGK_LESSONS.length;

export function getBookPageImageUrl(docId: string, page: number): string {
  const safeDocId = isBookDocId(docId) ? docId : 'sgk-tin-10-kntt';
  const meta = SGK_BOOK_META[safeDocId];
  const clamped = Math.max(1, Math.min(meta.maxPdfPage, Math.round(page || 1)));
  return `${meta.imageBasePath}/page-${String(clamped).padStart(3, '0')}.jpg`;
}

export function isBookDocId(docId: string): docId is SgkBookDocId {
  return docId in SGK_BOOK_META;
}

export function getBookDocId(grade: LoadedSgkGrade, track?: SgkTrackKey): SgkBookDocId {
  if (grade === 10) return 'sgk-tin-10-kntt';
  if (grade === 11) return track === 'CS' ? 'sgk-tin-11-cs-kntt' : 'sgk-tin-11-ict-kntt';
  return track === 'CS' ? 'sgk-tin-12-cs-kntt' : 'sgk-tin-12-ict-kntt';
}

export function getBooksForGrade(grade: LoadedSgkGrade): SgkBookMeta[] {
  if (grade === 10) return [SGK_BOOK_META['sgk-tin-10-kntt']];
  if (grade === 11) {
    return [SGK_BOOK_META['sgk-tin-11-ict-kntt'], SGK_BOOK_META['sgk-tin-11-cs-kntt']];
  }
  return [SGK_BOOK_META['sgk-tin-12-ict-kntt'], SGK_BOOK_META['sgk-tin-12-cs-kntt']];
}

export function getTrackForDocId(docId: string): SgkTrackKey {
  if (docId === 'sgk-tin-11-cs-kntt' || docId === 'sgk-tin-12-cs-kntt') return 'CS';
  if (docId === 'sgk-tin-11-ict-kntt' || docId === 'sgk-tin-12-ict-kntt') return 'ICT';
  return 'unified';
}

export function getSgkTopicsForBook(docId: SgkBookDocId): SgkTopicMeta[] {
  switch (docId) {
    case 'sgk-tin-11-ict-kntt':
      return SGK11_ICT_TOPICS;
    case 'sgk-tin-11-cs-kntt':
      return SGK11_CS_TOPICS;
    case 'sgk-tin-12-ict-kntt':
      return SGK12_ICT_TOPICS;
    case 'sgk-tin-12-cs-kntt':
      return SGK12_CS_TOPICS;
    default:
      return SGK10_TOPICS;
  }
}

export function getSgkLessonsForBook(docId: SgkBookDocId): SgkLessonEntry[] {
  switch (docId) {
    case 'sgk-tin-11-ict-kntt':
      return SGK11_ICT_KNTT_LESSONS;
    case 'sgk-tin-11-cs-kntt':
      return SGK11_CS_KNTT_LESSONS;
    case 'sgk-tin-12-ict-kntt':
      return SGK12_ICT_KNTT_LESSONS;
    case 'sgk-tin-12-cs-kntt':
      return SGK12_CS_KNTT_LESSONS;
    default:
      return SGK10_KNTT_LESSONS;
  }
}

export function getSgkTopicsForGrade(
  grade: LoadedSgkGrade,
  track?: SgkTrackKey
): SgkTopicMeta[] {
  return getSgkTopicsForBook(getBookDocId(grade, track));
}

export function getSgkLessonsForGrade(
  grade: LoadedSgkGrade,
  track?: SgkTrackKey
): SgkLessonEntry[] {
  return getSgkLessonsForBook(getBookDocId(grade, track));
}

export function getSgkLessonById(id: string): SgkLessonEntry | undefined {
  return ALL_SGK_LESSONS.find((l) => l.id === id);
}

export function getPrimaryDocIdForGrade(
  grade: LoadedSgkGrade,
  track?: SgkTrackKey
): SgkBookDocId {
  return getBookDocId(grade, track);
}

export function getLoadedGradeForDocId(docId: string): LoadedSgkGrade | null {
  if (docId === 'sgk-tin-10-kntt') return 10;
  if (docId === 'sgk-tin-11-ict-kntt' || docId === 'sgk-tin-11-cs-kntt') return 11;
  if (docId === 'sgk-tin-12-ict-kntt' || docId === 'sgk-tin-12-cs-kntt') return 12;
  return null;
}

/**
 * Chuyển đổi số trang in trên sách giấy sang số trang ảnh tương ứng của từng cuốn SGK.
 */
export function printedToBookPage(
  docId: SgkBookDocId,
  printedPage: number
): { pdfPage: number; clamped: boolean; outsidePreview: boolean } {
  const meta = SGK_BOOK_META[docId];
  const p = Math.round(printedPage);
  if (!Number.isFinite(p) || p < 1) {
    return { pdfPage: 1, clamped: true, outsidePreview: false };
  }
  if (docId === 'sgk-tin-10-kntt') {
    const raw = p + 1;
    const clamped = raw > meta.maxPdfPage;
    return { pdfPage: Math.min(raw, meta.maxPdfPage), clamped, outsidePreview: false };
  }
  if (docId === 'sgk-tin-11-ict-kntt') {
    const raw = toSgk11PdfPage(p);
    const clamped = raw > meta.maxPdfPage;
    return { pdfPage: Math.min(raw, meta.maxPdfPage), clamped, outsidePreview: false };
  }
  if (docId === 'sgk-tin-11-cs-kntt') {
    if (p > SGK11_CS_MAX_PREVIEW_PRINTED_PAGE) {
      return { pdfPage: SGK11_CS_TOC_PAGE, clamped: false, outsidePreview: true };
    }
    return { pdfPage: toSgk11CsImagePage(p), clamped: false, outsidePreview: false };
  }
  if (docId === 'sgk-tin-12-cs-kntt') {
    if (p > SGK12_CS_MAX_PREVIEW_PRINTED_PAGE) {
      return { pdfPage: SGK12_CS_TOC_PAGE, clamped: false, outsidePreview: true };
    }
    return { pdfPage: toSgk12CsImagePage(p), clamped: false, outsidePreview: false };
  }
  // sgk-tin-12-ict-kntt
  if (p > SGK12_ICT_MAX_PREVIEW_PRINTED_PAGE) {
    return { pdfPage: SGK12_ICT_TOC_PDF_PAGE, clamped: false, outsidePreview: true };
  }
  return { pdfPage: toSgk12PdfPage(p), clamped: false, outsidePreview: false };
}

export function bookPageToPrintedPage(docId: SgkBookDocId, imagePage: number): number | null {
  const p = Math.round(imagePage);
  if (!Number.isFinite(p) || p < 1) return null;
  if (docId === 'sgk-tin-10-kntt') {
    return p >= 2 && p <= 169 ? p - 1 : null;
  }
  if (docId === 'sgk-tin-11-ict-kntt') {
    if (p >= 2 && p <= 46) return p - 1;
    if (p === 47) return null; // Ảnh xen rời không đánh số
    if (p >= 48 && p <= 154) return p - 2;
    return null;
  }
  if (docId === 'sgk-tin-11-cs-kntt') {
    return fromSgk11CsImagePage(p);
  }
  if (docId === 'sgk-tin-12-cs-kntt') {
    return fromSgk12CsImagePage(p);
  }
  return fromSgk12PdfPage(p);
}

export function findLessonAtBookPage(
  docId: SgkBookDocId,
  imagePage: number
): SgkLessonEntry | undefined {
  const lessons = getSgkLessonsForBook(docId);
  return lessons.find(
    (l) => l.pdfAvailable !== false && imagePage >= l.pdfPageStart && imagePage <= l.pdfPageEnd
  );
}

export function printedToPdfPage(
  grade: LoadedSgkGrade,
  printedPage: number,
  track?: SgkTrackKey
): { pdfPage: number; clamped: boolean; outsidePreview: boolean } {
  return printedToBookPage(getBookDocId(grade, track), printedPage);
}

export function pdfToPrintedPage(
  grade: LoadedSgkGrade,
  pdfPage: number,
  track?: SgkTrackKey
): number | null {
  return bookPageToPrintedPage(getBookDocId(grade, track), pdfPage);
}

export function findLessonAtPdfPage(
  grade: LoadedSgkGrade,
  pdfPage: number,
  track?: SgkTrackKey
): SgkLessonEntry | undefined {
  return findLessonAtBookPage(getBookDocId(grade, track), pdfPage);
}

export function searchAllSgkLessons(
  query: string,
  gradeFilter?: LoadedSgkGrade | 'all',
  limit = 10,
  trackFilter?: SgkTrackKey
): SgkLessonEntry[] {
  const pool =
    gradeFilter === 10
      ? SGK10_KNTT_LESSONS
      : gradeFilter === 11
      ? trackFilter === 'CS'
        ? SGK11_CS_KNTT_LESSONS
        : trackFilter === 'ICT'
        ? SGK11_ICT_KNTT_LESSONS
        : [...SGK11_ICT_KNTT_LESSONS, ...SGK11_CS_KNTT_LESSONS.filter((l) => l.track === 'CS')]
      : gradeFilter === 12
      ? trackFilter === 'CS'
        ? SGK12_CS_KNTT_LESSONS
        : trackFilter === 'ICT'
        ? SGK12_ICT_KNTT_LESSONS
        : [...SGK12_ICT_KNTT_LESSONS, ...SGK12_CS_KNTT_LESSONS.filter((l) => l.track === 'CS')]
      : [
          ...SGK10_KNTT_LESSONS,
          ...SGK11_ICT_KNTT_LESSONS,
          ...SGK11_CS_KNTT_LESSONS.filter((l) => l.track === 'CS'),
          ...SGK12_ICT_KNTT_LESSONS,
          ...SGK12_CS_KNTT_LESSONS.filter((l) => l.track === 'CS'),
        ];

  const trimmed = query.trim();
  if (!trimmed) return pool.slice(0, limit);

  const norm = normalizeVietnamese(trimmed);
  if (!norm) return pool.slice(0, limit);

  const gradeMention = /(?:lop|tin)?\s*(10|11|12)\b/.exec(norm);
  const preferredGrade = gradeMention ? Number(gradeMention[1]) : null;
  const preferCs = /\b(cs|khoa hoc may tinh|khmt)\b/.test(norm);
  const preferIct = /\b(ict|ung dung|thud)\b/.test(norm);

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
      if (preferCs && lesson.track === 'CS') score += 22;
      if (preferIct && lesson.track === 'ICT') score += 22;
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
