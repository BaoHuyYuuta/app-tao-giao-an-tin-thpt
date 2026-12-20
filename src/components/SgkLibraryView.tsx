import { useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  BookOpen,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Download,
  FileImage,
  FileText,
  Layers,
  ListTree,
  RefreshCw,
  Search,
  Sparkles,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { TextbookStackVector } from './FriendlyVectors.tsx';
import type { SgkLessonEntry } from '../data/sgk10KnttData.ts';
import {
  bookPageToPrintedPage,
  findLessonAtBookPage,
  getBookDocId,
  getBookPageImageUrl,
  getBooksForGrade,
  getSgkLessonsForBook,
  getSgkTopicsForBook,
  isBookDocId,
  printedToBookPage,
  searchAllSgkLessons,
  SGK_BOOK_META,
  TEXTBOOK_PDF_DOCS,
  type LoadedSgkGrade,
  type SgkBookDocId,
  type SgkTrackKey,
} from '../data/sgkCatalog.ts';

interface SgkLibraryViewProps {
  initialDocId?: string;
  initialPdfPage?: number;
  jumpNonce?: number;
  onOpenPrebuiltPlan: (lesson: SgkLessonEntry) => void;
  onUseInComposer: (lesson: SgkLessonEntry) => void;
}

type ViewMode = 'lesson' | 'page';
const ZOOM_LEVELS = [100, 125, 150] as const;

export default function SgkLibraryView({
  initialDocId = 'sgk-tin-10-kntt',
  initialPdfPage = 7,
  jumpNonce = 0,
  onOpenPrebuiltPlan,
  onUseInComposer,
}: SgkLibraryViewProps) {
  const safeInitialDocId: SgkBookDocId = isBookDocId(initialDocId)
    ? initialDocId
    : 'sgk-tin-10-kntt';

  const [activeDocId, setActiveDocId] = useState<SgkBookDocId>(safeInitialDocId);
  const [activePage, setActivePage] = useState<number>(initialPdfPage);
  const [pageInput, setPageInput] = useState<string>(String(initialPdfPage));
  const [printedPageInput, setPrintedPageInput] = useState<string>(() => {
    const p = bookPageToPrintedPage(safeInitialDocId, initialPdfPage);
    return p ? String(p) : '';
  });
  const [viewMode, setViewMode] = useState<ViewMode>('lesson');
  const [zoomIndex, setZoomIndex] = useState<number>(0);
  const [lookupHint, setLookupHint] = useState<string | null>(null);
  const [sidebarQuery, setSidebarQuery] = useState<string>('');
  const [collapsedTopics, setCollapsedTopics] = useState<Record<string, boolean>>({});
  const [selectedOutsideLesson, setSelectedOutsideLesson] = useState<SgkLessonEntry | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, number>>({});

  const activeMeta = SGK_BOOK_META[activeDocId];
  const activeGrade: LoadedSgkGrade = activeMeta.grade;
  const activeTrack: SgkTrackKey = activeMeta.track;
  const activePdfDoc = useMemo(
    () => TEXTBOOK_PDF_DOCS.find((d) => d.id === activeDocId),
    [activeDocId]
  );

  // Sync external jump requests (e.g. clicking "SGK" on a lesson card)
  useEffect(() => {
    if (!isBookDocId(initialDocId)) return;
    const meta = SGK_BOOK_META[initialDocId];
    const clampedPage = Math.max(1, Math.min(meta.maxPdfPage, Math.round(initialPdfPage || 1)));
    setActiveDocId(initialDocId);
    setActivePage(clampedPage);
    setPageInput(String(clampedPage));
    const printed = bookPageToPrintedPage(initialDocId, clampedPage);
    setPrintedPageInput(printed ? String(printed) : '');
    setLookupHint(null);
    setSelectedOutsideLesson(null);
    setViewMode(clampedPage === meta.tocPdfPage ? 'page' : 'lesson');
  }, [initialDocId, initialPdfPage, jumpNonce]);

  const currentPrintedPage = useMemo(
    () => bookPageToPrintedPage(activeDocId, activePage),
    [activeDocId, activePage]
  );

  const currentLessonOnPage = useMemo(
    () => findLessonAtBookPage(activeDocId, activePage),
    [activeDocId, activePage]
  );

  const bookTopics = useMemo(() => getSgkTopicsForBook(activeDocId), [activeDocId]);
  const bookLessons = useMemo(() => getSgkLessonsForBook(activeDocId), [activeDocId]);
  const gradeBooks = useMemo(() => getBooksForGrade(activeGrade), [activeGrade]);

  const groupedSidebarTopics = useMemo(() => {
    const matched = sidebarQuery.trim()
      ? searchAllSgkLessons(
          sidebarQuery,
          activeGrade,
          bookLessons.length,
          activeTrack === 'unified' ? undefined : activeTrack
        )
      : bookLessons;
    const matchSet = new Set(matched.map((l) => l.id));

    return bookTopics
      .map((topic) => ({
        topic,
        lessons: bookLessons.filter(
          (l) => l.topicNumber === topic.number && matchSet.has(l.id)
        ),
      }))
      .filter((g) => g.lessons.length > 0);
  }, [sidebarQuery, activeGrade, activeTrack, bookLessons, bookTopics]);

  // Preload adjacent images in single-page mode for instant page turns
  useEffect(() => {
    if (viewMode !== 'page') return;
    const candidates = [activePage - 1, activePage + 1, activePage + 2].filter(
      (p) => p >= 1 && p <= activeMeta.maxPdfPage
    );
    candidates.forEach((p) => {
      const img = new Image();
      img.src = getBookPageImageUrl(activeDocId, p);
    });
  }, [activeDocId, activePage, activeMeta.maxPdfPage, viewMode]);

  // Keyboard arrow navigation in single-page mode
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (viewMode !== 'page') return;
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      if (e.key === 'ArrowLeft' && activePage > 1) {
        jumpToPage(activePage - 1);
      } else if (e.key === 'ArrowRight' && activePage < activeMeta.maxPdfPage) {
        jumpToPage(activePage + 1);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  const jumpToPage = (page: number, hint: string | null = null) => {
    const clamped = Math.max(1, Math.min(activeMeta.maxPdfPage, Math.round(page)));
    setActivePage(clamped);
    setPageInput(String(clamped));
    const printed = bookPageToPrintedPage(activeDocId, clamped);
    setPrintedPageInput(printed ? String(printed) : '');
    setLookupHint(hint);
    setSelectedOutsideLesson(null);
  };

  const handleSwitchBook = (docId: SgkBookDocId) => {
    const meta = SGK_BOOK_META[docId];
    setActiveDocId(docId);
    setActivePage(meta.defaultPdfPage);
    setPageInput(String(meta.defaultPdfPage));
    const printed = bookPageToPrintedPage(docId, meta.defaultPdfPage);
    setPrintedPageInput(printed ? String(printed) : '');
    setSidebarQuery('');
    setLookupHint(null);
    setSelectedOutsideLesson(null);
    setZoomIndex(0);
    setViewMode('lesson');
  };

  const handleSwitchGrade = (grade: LoadedSgkGrade) => {
    const nextDocId = getBookDocId(grade, grade === 10 ? 'unified' : 'ICT');
    handleSwitchBook(nextDocId);
  };

  const handleSubmitPrintedPage = (e: React.FormEvent) => {
    e.preventDefault();
    const num = Number(printedPageInput.trim());
    if (!Number.isFinite(num) || num < 1) {
      setLookupHint('Nhập số trang in hợp lệ (vd: 5, 12, 46).');
      return;
    }
    const { pdfPage, clamped, outsidePreview } = printedToBookPage(activeDocId, num);
    if (outsidePreview) {
      setActivePage(pdfPage);
      setPageInput(String(pdfPage));
      setViewMode('page');
      setLookupHint(
        `Trang in ${Math.round(num)} nằm ngoài bản ảnh mẫu ${activeMeta.shortLabel} (đến tr.${activeMeta.maxPrintedPageInPdf}). Đang mở Mục lục (ảnh tr.${pdfPage}).`
      );
      return;
    }
    setViewMode('page');
    jumpToPage(
      pdfPage,
      clamped
        ? `Số trang vượt phạm vi nên đã mở trang ảnh cuối (ảnh tr.${pdfPage}).`
        : `Trang in ${Math.round(num)} → ảnh tr.${pdfPage}.`
    );
  };

  const handleSubmitImagePage = (e: React.FormEvent) => {
    e.preventDefault();
    const num = Number(pageInput.trim());
    if (!Number.isFinite(num) || num < 1) {
      setLookupHint(`Nhập số trang ảnh từ 1 đến ${activeMeta.maxPdfPage}.`);
      return;
    }
    const clamped = Math.max(1, Math.min(activeMeta.maxPdfPage, Math.round(num)));
    const printed = bookPageToPrintedPage(activeDocId, clamped);
    setViewMode('page');
    jumpToPage(
      clamped,
      printed
        ? `Ảnh tr.${clamped} ≈ trang in ${printed}.`
        : activeDocId === 'sgk-tin-11-ict-kntt' && clamped === 47
        ? 'Ảnh tr.47 là ảnh xen rời không đánh số trong SGK lớp 11 ICT.'
        : null
    );
  };

  const handleSelectLesson = (lesson: SgkLessonEntry) => {
    if (lesson.pdfAvailable === false) {
      setActivePage(activeMeta.tocPdfPage);
      setPageInput(String(activeMeta.tocPdfPage));
      setPrintedPageInput('');
      setSelectedOutsideLesson(lesson);
      setLookupHint(null);
      setViewMode('page');
      return;
    }
    setViewMode('lesson');
    jumpToPage(
      lesson.pdfPageStart,
      lesson.pdfNote ??
        `Đang xem ${lesson.shortCode} (${lesson.pdfPageEnd - lesson.pdfPageStart + 1} trang ảnh: tr.in ${lesson.printedPageStart}–${Math.min(lesson.printedPageEnd, activeMeta.maxPrintedPageInPdf)}).`
    );
  };

  const activeContextLesson = selectedOutsideLesson ?? currentLessonOnPage ?? null;
  const zoomPercent = ZOOM_LEVELS[zoomIndex];

  // Determine exact pages to render in current view
  const displayedPages = useMemo(() => {
    if (viewMode === 'lesson' && !selectedOutsideLesson && currentLessonOnPage && currentLessonOnPage.pdfAvailable !== false) {
      const start = Math.max(1, currentLessonOnPage.pdfPageStart);
      const end = Math.min(activeMeta.maxPdfPage, currentLessonOnPage.pdfPageEnd);
      const pages: number[] = [];
      for (let p = start; p <= end; p++) pages.push(p);
      return pages;
    }
    return [activePage];
  }, [viewMode, selectedOutsideLesson, currentLessonOnPage, activeMeta.maxPdfPage, activePage]);

  const renderPageCard = (pageNum: number, priority: boolean) => {
    const baseUrl = getBookPageImageUrl(activeDocId, pageNum);
    const retryKey = `${activeDocId}-${pageNum}`;
    const attempt = failedImages[retryKey] ?? 0;
    const isFailed = attempt < 0; // negative marks current error state
    const src = attempt > 0 ? `${baseUrl}?retry=${attempt}` : baseUrl;
    const printed = bookPageToPrintedPage(activeDocId, pageNum);

    return (
      <figure
        key={retryKey}
        className="mx-auto overflow-hidden rounded-xl border border-[#E5D5C5] bg-white shadow-[0_6px_22px_rgba(90,56,30,0.08)] transition-all"
        style={{
          width: zoomPercent === 100 ? '100%' : `${zoomPercent}%`,
          maxWidth: zoomPercent === 100 ? '860px' : 'none',
        }}
      >
        <figcaption className="flex items-center justify-between gap-2 border-b border-[#F2E5D8] bg-[#FFFBF6] px-3.5 py-2 text-[11px] text-[#6B5A4E]">
          <span className="font-semibold text-[#2D241E]">
            {printed ? `Trang in ${printed}` : pageNum === activeMeta.tocPdfPage ? 'Mục lục gốc' : `Trang ảnh ${pageNum}`}
          </span>
          <span className="font-mono tabular-nums text-[#8A796E]">
            Ảnh {pageNum} / {activeMeta.maxPdfPage}
          </span>
        </figcaption>

        {isFailed ? (
          <div className="flex flex-col items-center justify-center gap-2 px-6 py-16 text-center">
            <AlertCircle className="h-7 w-7 text-amber-600" />
            <p className="text-sm font-semibold text-[#2D241E]">
              Không tải được ảnh trang {pageNum}
            </p>
            <button
              type="button"
              onClick={() =>
                setFailedImages((prev) => ({
                  ...prev,
                  [retryKey]: Math.abs(prev[retryKey] ?? 0) + 1,
                }))
              }
              className="mt-1 inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-[#E6D6C5] bg-[#FFF9F2] px-3 py-1.5 text-xs font-semibold text-[#B64E20] hover:bg-[#FDE6D2]"
            >
              <RefreshCw className="h-3.5 w-3.5" />
              <span>Tải lại ảnh</span>
            </button>
          </div>
        ) : (
          <img
            src={src}
            alt={`${activeMeta.shortLabel} - ${printed ? `Trang in ${printed}` : `Ảnh ${pageNum}`}`}
            loading={priority ? 'eager' : 'lazy'}
            decoding="async"
            onError={() =>
              setFailedImages((prev) => ({ ...prev, [retryKey]: -(Math.abs(prev[retryKey] ?? 0) + 1) }))
            }
            className="block h-auto w-full select-none bg-[#FAF4ED]"
          />
        )}
      </figure>
    );
  };

  return (
    <div className="space-y-4">
      {/* Header + Grade Selector (Lớp 10 unified, Lớp 11 & 12 split ICT / CS) */}
      <section className="warm-card rounded-2xl p-4 sm:p-5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="font-display text-xl font-bold text-[#2D241E] sm:text-2xl">
              Kho SGK Tin học (10 – 12) dạng ảnh
            </h1>
            <p className="mt-0.5 text-sm text-[#5C4D43]">
              Toàn bộ trang sách bộ <strong>Kết nối tri thức</strong> đã được trích xuất thành <strong>ảnh JPEG nhẹ</strong> để xem trực tiếp theo từng bài nhanh và ổn định (không tải file PDF nặng). <strong>Lớp 10</strong> học chung; <strong>Lớp 11 &amp; 12</strong> tách riêng <strong>Tin học ứng dụng (ICT)</strong> và <strong>Khoa học máy tính (CS)</strong>.
            </p>
          </div>
          <div className="hidden shrink-0 sm:block">
            <TextbookStackVector className="h-20 w-28" />
          </div>
        </div>

        {/* Grade Tabs: 10 (no split) | 11 (ICT/CS) | 12 (ICT/CS) */}
        <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-3">
          {([10, 11, 12] as LoadedSgkGrade[]).map((grade) => {
            const isActive = activeGrade === grade;
            const books = getBooksForGrade(grade);
            const totalImages = books.reduce((sum, b) => sum + b.maxPdfPage, 0);
            const isSplit = grade === 11 || grade === 12;

            return (
              <div
                key={grade}
                className={`flex flex-col rounded-xl border p-3.5 transition-all ${
                  isActive
                    ? 'border-[#D96B38] bg-[#FFF4E8] shadow-[0_6px_18px_rgba(217,107,56,0.12)]'
                    : 'border-[#EBDCCE] bg-white hover:border-[#D96B38]/45 hover:bg-[#FFF9F2]'
                }`}
              >
                <button
                  type="button"
                  onClick={() => handleSwitchGrade(grade)}
                  className="flex w-full cursor-pointer items-center justify-between gap-2 text-left"
                >
                  <span
                    className={`rounded-md px-2 py-0.5 text-[11px] font-bold ${
                      isActive ? 'bg-[#D96B38] text-white' : 'bg-[#FDE6D2] text-[#9E4116]'
                    }`}
                  >
                    Lớp {grade}
                  </span>
                  <span className="font-mono text-[11px] text-[#7D6B5E] tabular-nums">
                    {isSplit ? '2 sách (ICT · CS)' : '1 sách chung'}
                  </span>
                </button>

                {isSplit ? (
                  <div className="mt-2.5 grid grid-cols-2 gap-1.5">
                    {books.map((book) => {
                      const bookActive = book.docId === activeDocId;
                      return (
                        <button
                          key={book.docId}
                          type="button"
                          onClick={() => handleSwitchBook(book.docId)}
                          className={`flex cursor-pointer flex-col items-start rounded-lg border px-2.5 py-2 text-left transition-colors ${
                            bookActive
                              ? 'border-[#D96B38] bg-[#D96B38] text-white'
                              : 'border-[#EBDCCE] bg-white text-[#4C3F36] hover:border-[#D96B38]/50 hover:bg-[#FFF9F2]'
                          }`}
                        >
                          <span className="text-[11px] font-bold leading-tight">
                            {book.track === 'CS' ? 'KHMT (CS)' : 'THƯD (ICT)'}
                          </span>
                          <span
                            className={`mt-0.5 font-mono text-[10px] tabular-nums ${
                              bookActive ? 'text-white/85' : 'text-[#7D6B5E]'
                            }`}
                          >
                            {book.maxPdfPage} ảnh · {book.lessonCount} bài
                          </span>
                        </button>
                      );
                    })}
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => handleSwitchBook(books[0].docId)}
                    className="mt-2.5 flex cursor-pointer flex-col items-start text-left"
                  >
                    <p className="text-sm font-semibold text-[#2D241E]">
                      Tin học 10 – Không chia định hướng
                    </p>
                    <p className="mt-0.5 font-mono text-[11px] text-[#6B5A4E] tabular-nums">
                      {books[0].topicCount} chủ đề · {books[0].lessonCount} bài · {totalImages} trang ảnh đầy đủ
                    </p>
                  </button>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Main Split Lookup Workspace: Topic Sidebar + Fast Image Viewer */}
      <div className="grid grid-cols-1 gap-4 xl:grid-cols-[330px_minmax(0,1fr)]">
        {/* Searchable Topic -> Lesson Sidebar */}
        <aside className="warm-card flex max-h-[80vh] flex-col overflow-hidden rounded-2xl">
          <div className="border-b border-[#F0E3D6] p-3.5">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-1.5 min-w-0">
                <ListTree className="h-4 w-4 shrink-0 text-[#D96B38]" />
                <h2 className="truncate text-sm font-bold text-[#2D241E]">
                  Mục lục {activeMeta.shortLabel}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => {
                  setViewMode('page');
                  jumpToPage(
                    activeMeta.tocPdfPage,
                    `Đang mở ảnh Mục lục ${activeMeta.shortLabel} (ảnh tr.${activeMeta.tocPdfPage}).`
                  );
                }}
                className="shrink-0 cursor-pointer rounded-lg bg-[#FFF3E6] px-2 py-1 text-[11px] font-semibold text-[#B64E20] hover:bg-[#FDE6D2]"
              >
                Mục lục gốc
              </button>
            </div>

            <div className="relative mt-2.5">
              <Search className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-[#9B887A]" />
              <input
                type="text"
                value={sidebarQuery}
                onChange={(e) => setSidebarQuery(e.target.value)}
                placeholder={`Lọc bài ${activeMeta.shortLabel}...`}
                className="warm-input w-full rounded-xl py-2 pr-8 pl-8 text-xs"
              />
              {sidebarQuery && (
                <button
                  type="button"
                  onClick={() => setSidebarQuery('')}
                  aria-label="Xoá từ khoá"
                  className="absolute top-1/2 right-2 -translate-y-1/2 cursor-pointer text-[#8A796E] hover:text-[#2D241E]"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          </div>

          <div className="flex-1 space-y-2 overflow-y-auto p-2.5">
            {groupedSidebarTopics.length === 0 ? (
              <p className="py-8 text-center text-xs text-[#7D6B5E]">
                Không tìm thấy bài học phù hợp.
              </p>
            ) : (
              groupedSidebarTopics.map(({ topic, lessons }) => {
                const key = `${activeDocId}-${topic.number}`;
                const isCollapsed = !!collapsedTopics[key] && !sidebarQuery.trim();

                return (
                  <div
                    key={key}
                    className="overflow-hidden rounded-xl border border-[#F0E3D6] bg-white"
                  >
                    <button
                      type="button"
                      onClick={() =>
                        setCollapsedTopics((prev) => ({ ...prev, [key]: !prev[key] }))
                      }
                      className="flex w-full cursor-pointer items-center justify-between gap-2 bg-[#FFF9F2] px-3 py-2 text-left hover:bg-[#FDE6D2]/40"
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5">
                          <span className="text-[11px] font-bold text-[#B64E20]">
                            {topic.code}
                          </span>
                          <span className="rounded bg-white px-1.5 py-0.5 text-[10px] font-medium text-[#6B5A4E] ring-1 ring-[#EBDCCE]">
                            {topic.trackHint}
                          </span>
                        </div>
                        <p className="mt-0.5 truncate text-xs font-semibold text-[#2D241E]">
                          {topic.name}
                        </p>
                      </div>
                      {isCollapsed ? (
                        <ChevronRight className="h-3.5 w-3.5 shrink-0 text-[#8A796E]" />
                      ) : (
                        <ChevronDown className="h-3.5 w-3.5 shrink-0 text-[#8A796E]" />
                      )}
                    </button>

                    {!isCollapsed && (
                      <div className="divide-y divide-[#F6EDE4]">
                        {lessons.map((lesson) => {
                          const isOnlyToc = lesson.pdfAvailable === false;
                          const isSelected =
                            (selectedOutsideLesson && selectedOutsideLesson.id === lesson.id) ||
                            (!selectedOutsideLesson &&
                              !isOnlyToc &&
                              activePage >= lesson.pdfPageStart &&
                              activePage <= lesson.pdfPageEnd);
                          const imgCount = isOnlyToc
                            ? 0
                            : lesson.pdfPageEnd - lesson.pdfPageStart + 1;

                          return (
                            <button
                              key={lesson.id}
                              type="button"
                              onClick={() => handleSelectLesson(lesson)}
                              className={`flex w-full cursor-pointer items-start justify-between gap-2 px-3 py-2 text-left transition-colors ${
                                isSelected
                                  ? 'bg-[#FDE6D2]/70 text-[#2D241E]'
                                  : 'text-[#4C3F36] hover:bg-[#FFF9F2]'
                              }`}
                            >
                              <div className="min-w-0">
                                <p className="text-xs font-medium leading-snug">
                                  <span
                                    className={`mr-1 font-mono font-bold ${
                                      isSelected ? 'text-[#B64E20]' : 'text-[#8A5434]'
                                    }`}
                                  >
                                    {lesson.shortCode}:
                                  </span>
                                  {lesson.title}
                                </p>
                                <div className="mt-1 flex flex-wrap items-center gap-1.5 font-mono text-[10px] text-[#7D6B5E] tabular-nums">
                                  <span>
                                    tr.{lesson.printedPageStart}–{lesson.printedPageEnd}
                                  </span>
                                  {isOnlyToc ? (
                                    <span className="rounded bg-amber-100 px-1.5 py-0.5 font-sans font-semibold text-amber-800">
                                      Chỉ mục lục
                                    </span>
                                  ) : (
                                    <span className="rounded bg-[#E6EFE7] px-1.5 py-0.5 font-sans font-semibold text-[#2E583D]">
                                      {imgCount} ảnh
                                    </span>
                                  )}
                                </div>
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </div>
                );
              })
            )}
          </div>
        </aside>

        {/* Fast Image Gallery / Page Viewer */}
        <section className="warm-card flex flex-col overflow-hidden rounded-2xl">
          {/* Controls Toolbar */}
          <div className="space-y-2.5 border-b border-[#F0E3D6] bg-[#FFF8F0] p-3.5 sm:p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <BookOpen className="h-4 w-4 shrink-0 text-[#D96B38]" />
                  <h2 className="truncate text-sm font-bold text-[#2D241E]">
                    {activeMeta.fullLabel}
                  </h2>
                  <span
                    className={`rounded-md px-2 py-0.5 text-[10px] font-bold ${
                      activeTrack === 'CS'
                        ? 'bg-[#E6EEF8] text-[#1D4E89]'
                        : activeTrack === 'ICT'
                        ? 'bg-[#E6EFE7] text-[#2E583D]'
                        : 'bg-[#FDE6D2] text-[#9E4116]'
                    }`}
                  >
                    {activeMeta.trackShortLabel}
                  </span>
                </div>
                <p className="mt-0.5 text-[11px] text-[#6B5A4E]">
                  {activeMeta.pdfHint}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-1.5">
                {/* Mode switcher: By Lesson (all pages stacked) vs Single Page */}
                <div className="inline-flex rounded-lg border border-[#E6D6C5] bg-white p-0.5">
                  <button
                    type="button"
                    onClick={() => setViewMode('lesson')}
                    className={`inline-flex cursor-pointer items-center gap-1 rounded-md px-2 py-1 text-[11px] font-semibold transition-colors ${
                      viewMode === 'lesson'
                        ? 'bg-[#D96B38] text-white'
                        : 'text-[#5C4D43] hover:bg-[#FFF9F2]'
                    }`}
                  >
                    <Layers className="h-3.5 w-3.5" />
                    <span>Theo bài</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewMode('page')}
                    className={`inline-flex cursor-pointer items-center gap-1 rounded-md px-2 py-1 text-[11px] font-semibold transition-colors ${
                      viewMode === 'page'
                        ? 'bg-[#D96B38] text-white'
                        : 'text-[#5C4D43] hover:bg-[#FFF9F2]'
                    }`}
                  >
                    <FileImage className="h-3.5 w-3.5" />
                    <span>Từng trang</span>
                  </button>
                </div>

                {/* Zoom controls */}
                <div className="inline-flex items-center rounded-lg border border-[#E6D6C5] bg-white">
                  <button
                    type="button"
                    disabled={zoomIndex <= 0}
                    onClick={() => setZoomIndex((z) => Math.max(0, z - 1))}
                    aria-label="Thu nhỏ"
                    className="cursor-pointer p-1.5 text-[#5C4D43] hover:bg-[#FFF9F2] disabled:cursor-not-allowed disabled:opacity-35"
                  >
                    <ZoomOut className="h-3.5 w-3.5" />
                  </button>
                  <span className="min-w-[40px] text-center font-mono text-[11px] font-semibold text-[#2D241E] tabular-nums">
                    {zoomPercent}%
                  </span>
                  <button
                    type="button"
                    disabled={zoomIndex >= ZOOM_LEVELS.length - 1}
                    onClick={() => setZoomIndex((z) => Math.min(ZOOM_LEVELS.length - 1, z + 1))}
                    aria-label="Phóng to"
                    className="cursor-pointer p-1.5 text-[#5C4D43] hover:bg-[#FFF9F2] disabled:cursor-not-allowed disabled:opacity-35"
                  >
                    <ZoomIn className="h-3.5 w-3.5" />
                  </button>
                </div>

                {activePdfDoc && (
                  <a
                    href={activePdfDoc.url}
                    download={activePdfDoc.fileName}
                    title="Tải file PDF gốc về máy (không bắt buộc để xem sách)"
                    className="inline-flex items-center gap-1 rounded-lg border border-[#E6D6C5] bg-white px-2.5 py-1.5 text-[11px] font-medium text-[#5C4D43] hover:bg-[#FFF9F2] hover:text-[#2D241E]"
                  >
                    <Download className="h-3.5 w-3.5" />
                    <span className="hidden sm:inline">Tải PDF gốc</span>
                  </a>
                )}
              </div>
            </div>

            {/* Dual Page Jump Bar */}
            <div className="flex flex-wrap items-center gap-2">
              <form
                onSubmit={handleSubmitPrintedPage}
                className="flex items-center gap-1.5 rounded-xl border border-[#E6D6C5] bg-white px-2.5 py-1"
              >
                <label
                  htmlFor="sgk-printed-page"
                  className="whitespace-nowrap text-[11px] font-semibold text-[#5C4D43]"
                >
                  Trang in SGK:
                </label>
                <input
                  id="sgk-printed-page"
                  type="number"
                  min={1}
                  max={200}
                  value={printedPageInput}
                  onChange={(e) => setPrintedPageInput(e.target.value)}
                  placeholder="vd: 12"
                  className="w-14 bg-transparent font-mono text-xs font-semibold text-[#2D241E] outline-none tabular-nums"
                />
                <button
                  type="submit"
                  className="cursor-pointer rounded-md bg-[#FDE6D2] px-2 py-0.5 text-[11px] font-bold text-[#9E4116] hover:bg-[#F7D1AE]"
                >
                  Tới
                </button>
              </form>

              <form
                onSubmit={handleSubmitImagePage}
                className="flex items-center gap-1.5 rounded-xl border border-[#E6D6C5] bg-white px-2.5 py-1"
              >
                <label
                  htmlFor="sgk-image-page"
                  className="whitespace-nowrap text-[11px] font-semibold text-[#5C4D43]"
                >
                  Trang ảnh:
                </label>
                <input
                  id="sgk-image-page"
                  type="number"
                  min={1}
                  max={activeMeta.maxPdfPage}
                  value={pageInput}
                  onChange={(e) => setPageInput(e.target.value)}
                  className="w-14 bg-transparent font-mono text-xs font-semibold text-[#2D241E] outline-none tabular-nums"
                />
                <span className="font-mono text-[11px] text-[#8A796E] tabular-nums">
                  / {activeMeta.maxPdfPage}
                </span>
                <button
                  type="submit"
                  className="cursor-pointer rounded-md bg-[#F4EAE0] px-2 py-0.5 text-[11px] font-semibold text-[#4C3F36] hover:bg-[#EBDAC9]"
                >
                  Đi
                </button>
              </form>

              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => {
                    setViewMode('page');
                    jumpToPage(activePage - 1);
                  }}
                  disabled={activePage <= 1}
                  aria-label="Trang ảnh trước"
                  className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-[#E6D6C5] bg-white text-[#5C4D43] transition-colors hover:bg-[#FDE6D2]/60 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setViewMode('page');
                    jumpToPage(activePage + 1);
                  }}
                  disabled={activePage >= activeMeta.maxPdfPage}
                  aria-label="Trang ảnh sau"
                  className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-[#E6D6C5] bg-white text-[#5C4D43] transition-colors hover:bg-[#FDE6D2]/60 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>

              {currentPrintedPage && !lookupHint && (
                <span className="font-mono text-[11px] text-[#6B5A4E] tabular-nums">
                  ≈ tr. in {currentPrintedPage}
                </span>
              )}
            </div>

            {lookupHint && (
              <p className="text-[11px] font-medium text-[#9E4116]">{lookupHint}</p>
            )}

            {/* Contextual Lesson Bar */}
            {activeContextLesson && (
              <div className="flex flex-col gap-2 rounded-xl border border-[#F0D6BE] bg-white px-3 py-2.5 sm:flex-row sm:items-center sm:justify-between">
                <div className="min-w-0">
                  <p className="truncate text-xs font-semibold text-[#2D241E]">
                    <span className="mr-1.5 font-mono text-[#D96B38]">
                      {activeContextLesson.shortCode}
                    </span>
                    {activeContextLesson.title}
                    <span className="ml-2 font-mono text-[11px] font-normal text-[#7D6B5E]">
                      (tr.{activeContextLesson.printedPageStart}–{activeContextLesson.printedPageEnd})
                    </span>
                  </p>
                  {selectedOutsideLesson && (
                    <p className="mt-0.5 flex items-center gap-1 text-[11px] font-medium text-amber-800">
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                      <span>
                        Bản ảnh mẫu {activeMeta.shortLabel} hiện có đến tr.in {activeMeta.maxPrintedPageInPdf} — đang hiển thị Mục lục gốc (ảnh tr.{activeMeta.tocPdfPage}). Giáo án soạn sẵn vẫn đầy đủ!
                      </span>
                    </p>
                  )}
                  {!selectedOutsideLesson && activeContextLesson.pdfNote && (
                    <p className="mt-0.5 text-[11px] font-medium text-amber-800">
                      {activeContextLesson.pdfNote}
                    </p>
                  )}
                </div>

                <div className="flex shrink-0 items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => onOpenPrebuiltPlan(activeContextLesson)}
                    className="warm-btn-primary inline-flex cursor-pointer items-center gap-1 rounded-lg px-2.5 py-1.5 text-[11px] font-semibold whitespace-nowrap"
                  >
                    <FileText className="h-3.5 w-3.5" />
                    <span>Mở giáo án sẵn</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onUseInComposer(activeContextLesson)}
                    className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-[#E6D6C5] bg-[#FFF9F2] px-2.5 py-1.5 text-[11px] font-semibold text-[#B64E20] hover:bg-[#FDE6D2]/60 whitespace-nowrap"
                  >
                    <Sparkles className="h-3.5 w-3.5" />
                    <span>Soạn AI</span>
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Direct JPEG Image Reader Area (NO PDF iframe!) */}
          <div className="max-h-[72vh] min-h-[520px] flex-1 overflow-auto bg-[#F3E9DD] p-3 sm:p-5">
            <div className="space-y-4">
              {viewMode === 'lesson' && displayedPages.length > 1 && currentLessonOnPage && (
                <div className="mx-auto flex max-w-[860px] items-center justify-between rounded-xl bg-white/85 px-3.5 py-2 text-[11px] text-[#5C4D43] shadow-xs">
                  <span>
                    Hiển thị trọn bộ <strong>{displayedPages.length} trang ảnh</strong> của{' '}
                    <strong>{currentLessonOnPage.shortCode}</strong>
                  </span>
                  <button
                    type="button"
                    onClick={() => setViewMode('page')}
                    className="cursor-pointer font-semibold text-[#B64E20] hover:underline"
                  >
                    Chuyển xem từng trang
                  </button>
                </div>
              )}

              {displayedPages.map((pageNum, idx) => renderPageCard(pageNum, idx < 2))}

              {/* Quick Lesson Prev/Next Footer */}
              <div className="mx-auto flex max-w-[860px] items-center justify-between gap-2 pt-2">
                <button
                  type="button"
                  disabled={activePage <= 1}
                  onClick={() => {
                    const prevPage = Math.max(1, displayedPages[0] - 1);
                    jumpToPage(prevPage);
                  }}
                  className="inline-flex cursor-pointer items-center gap-1 rounded-xl border border-[#E0CEBC] bg-white px-3.5 py-2 text-xs font-semibold text-[#4C3F36] shadow-xs hover:bg-[#FFF9F2] disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <ChevronLeft className="h-4 w-4" />
                  <span>Trang trước</span>
                </button>

                <span className="font-mono text-[11px] text-[#6B5A4E] tabular-nums">
                  {viewMode === 'lesson' && displayedPages.length > 1
                    ? `Ảnh ${displayedPages[0]}–${displayedPages[displayedPages.length - 1]} / ${activeMeta.maxPdfPage}`
                    : `Ảnh ${activePage} / ${activeMeta.maxPdfPage}`}
                </span>

                <button
                  type="button"
                  disabled={displayedPages[displayedPages.length - 1] >= activeMeta.maxPdfPage}
                  onClick={() => {
                    const nextPage = Math.min(
                      activeMeta.maxPdfPage,
                      displayedPages[displayedPages.length - 1] + 1
                    );
                    jumpToPage(nextPage);
                  }}
                  className="inline-flex cursor-pointer items-center gap-1 rounded-xl border border-[#E0CEBC] bg-white px-3.5 py-2 text-xs font-semibold text-[#4C3F36] shadow-xs hover:bg-[#FFF9F2] disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <span>Trang sau</span>
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
