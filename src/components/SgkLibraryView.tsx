import { useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  BookOpen,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Download,
  ExternalLink,
  FileText,
  ListTree,
  Search,
  Sparkles,
  X,
} from 'lucide-react';
import { TextbookStackVector } from './FriendlyVectors.tsx';
import type { SgkLessonEntry } from '../data/sgk10KnttData.ts';
import {
  findLessonAtPdfPage,
  getLoadedGradeForDocId,
  getSgkLessonsForGrade,
  getSgkTopicsForGrade,
  pdfToPrintedPage,
  printedToPdfPage,
  searchAllSgkLessons,
  SGK_GRADE_META,
  TEXTBOOK_PDF_DOCS,
  type LoadedSgkGrade,
} from '../data/sgkCatalog.ts';

interface SgkLibraryViewProps {
  initialDocId?: string;
  initialPdfPage?: number;
  jumpNonce?: number;
  onOpenPrebuiltPlan: (lesson: SgkLessonEntry) => void;
  onUseInComposer: (lesson: SgkLessonEntry) => void;
}

export default function SgkLibraryView({
  initialDocId = 'sgk-tin-10-kntt',
  initialPdfPage = 7,
  jumpNonce = 0,
  onOpenPrebuiltPlan,
  onUseInComposer,
}: SgkLibraryViewProps) {
  const safeInitialDoc =
    TEXTBOOK_PDF_DOCS.find((doc) => doc.id === initialDocId) ?? TEXTBOOK_PDF_DOCS[0];

  const [activeDocId, setActiveDocId] = useState(safeInitialDoc.id);
  const [activePdfPage, setActivePdfPage] = useState(initialPdfPage);
  const [pdfPageInput, setPdfPageInput] = useState(String(initialPdfPage));
  const [printedPageInput, setPrintedPageInput] = useState(() => {
    const g = getLoadedGradeForDocId(safeInitialDoc.id) ?? 10;
    const p = pdfToPrintedPage(g, initialPdfPage);
    return p ? String(p) : '';
  });
  const [lookupHint, setLookupHint] = useState<string | null>(null);
  const [sidebarQuery, setSidebarQuery] = useState('');
  const [collapsedTopics, setCollapsedTopics] = useState<Record<string, boolean>>({});
  const [selectedOutsideLesson, setSelectedOutsideLesson] = useState<SgkLessonEntry | null>(null);

  const activeDoc =
    TEXTBOOK_PDF_DOCS.find((doc) => doc.id === activeDocId) ?? TEXTBOOK_PDF_DOCS[0];
  const activeGrade: LoadedSgkGrade = getLoadedGradeForDocId(activeDoc.id) ?? 10;
  const activeMeta = SGK_GRADE_META[activeGrade];

  useEffect(() => {
    const targetDoc = TEXTBOOK_PDF_DOCS.find((d) => d.id === initialDocId);
    if (!targetDoc) return;
    const g = getLoadedGradeForDocId(targetDoc.id) ?? 10;
    const maxP = SGK_GRADE_META[g].maxPdfPage;
    const clampedPage = Math.max(1, Math.min(maxP, Math.round(initialPdfPage || 1)));
    setActiveDocId(targetDoc.id);
    setActivePdfPage(clampedPage);
    setPdfPageInput(String(clampedPage));
    const printed = pdfToPrintedPage(g, clampedPage);
    setPrintedPageInput(printed ? String(printed) : '');
    setLookupHint(null);
    setSelectedOutsideLesson(null);
  }, [initialDocId, initialPdfPage, jumpNonce]);

  const currentPrintedPage = useMemo(
    () => pdfToPrintedPage(activeGrade, activePdfPage),
    [activeGrade, activePdfPage]
  );

  const currentLessonOnPage = useMemo(
    () => findLessonAtPdfPage(activeGrade, activePdfPage),
    [activeGrade, activePdfPage]
  );

  const gradeTopics = useMemo(() => getSgkTopicsForGrade(activeGrade), [activeGrade]);
  const gradeLessons = useMemo(() => getSgkLessonsForGrade(activeGrade), [activeGrade]);

  const groupedSidebarTopics = useMemo(() => {
    const matched = sidebarQuery.trim()
      ? searchAllSgkLessons(sidebarQuery, activeGrade, gradeLessons.length)
      : gradeLessons;
    const matchSet = new Set(matched.map((l) => l.id));

    return gradeTopics
      .map((topic) => ({
        topic,
        lessons: gradeLessons.filter(
          (l) => l.topicNumber === topic.number && matchSet.has(l.id)
        ),
      }))
      .filter((g) => g.lessons.length > 0);
  }, [sidebarQuery, activeGrade, gradeLessons, gradeTopics]);

  const jumpToPdfPage = (page: number, hint: string | null = null) => {
    const clamped = Math.max(1, Math.min(activeMeta.maxPdfPage, Math.round(page)));
    setActivePdfPage(clamped);
    setPdfPageInput(String(clamped));
    const printed = pdfToPrintedPage(activeGrade, clamped);
    setPrintedPageInput(printed ? String(printed) : '');
    setLookupHint(hint);
    setSelectedOutsideLesson(null);
  };

  const handleSwitchTextbook = (docId: string) => {
    const grade = getLoadedGradeForDocId(docId) ?? 10;
    const meta = SGK_GRADE_META[grade];
    setActiveDocId(docId);
    setActivePdfPage(meta.defaultPdfPage);
    setPdfPageInput(String(meta.defaultPdfPage));
    const printed = pdfToPrintedPage(grade, meta.defaultPdfPage);
    setPrintedPageInput(printed ? String(printed) : '');
    setSidebarQuery('');
    setLookupHint(null);
    setSelectedOutsideLesson(null);
  };

  const handleSubmitPrintedPage = (e: React.FormEvent) => {
    e.preventDefault();
    const num = Number(printedPageInput.trim());
    if (!Number.isFinite(num) || num < 1) {
      setLookupHint('Nhập số trang in hợp lệ (vd: 12, 46, 76).');
      return;
    }
    const { pdfPage, clamped, outsidePreview } = printedToPdfPage(activeGrade, num);
    if (outsidePreview) {
      setActivePdfPage(pdfPage);
      setPdfPageInput(String(pdfPage));
      setLookupHint(
        `Trang in ${Math.round(num)} nằm ngoài bản PDF mẫu lớp 12 (hiển thị đến tr.${activeMeta.maxPrintedPageInPdf}). Đang mở Mục lục (PDF tr.${pdfPage}).`
      );
      return;
    }
    jumpToPdfPage(
      pdfPage,
      clamped
        ? `Số trang vượt phạm vi tệp PDF nên đã mở trang cuối (PDF tr.${pdfPage}).`
        : `Trang in ${Math.round(num)} → PDF tr.${pdfPage}.`
    );
  };

  const handleSubmitPdfPage = (e: React.FormEvent) => {
    e.preventDefault();
    const num = Number(pdfPageInput.trim());
    if (!Number.isFinite(num) || num < 1) {
      setLookupHint(`Nhập số trang PDF từ 1 đến ${activeMeta.maxPdfPage}.`);
      return;
    }
    const clamped = Math.max(1, Math.min(activeMeta.maxPdfPage, Math.round(num)));
    const printed = pdfToPrintedPage(activeGrade, clamped);
    jumpToPdfPage(
      clamped,
      printed
        ? `PDF tr.${clamped} ≈ trang in ${printed}.`
        : activeGrade === 11 && clamped === 47
        ? 'PDF tr.47 là ảnh xen rời không đánh số trong tệp SGK lớp 11.'
        : null
    );
  };

  const handleSelectLesson = (lesson: SgkLessonEntry) => {
    if (lesson.pdfAvailable === false) {
      setActivePdfPage(activeMeta.tocPdfPage);
      setPdfPageInput(String(activeMeta.tocPdfPage));
      setPrintedPageInput('');
      setSelectedOutsideLesson(lesson);
      setLookupHint(null);
      return;
    }
    jumpToPdfPage(
      lesson.pdfPageStart,
      lesson.pdfNote ?? `Đang mở ${lesson.shortCode} (tr. in ${lesson.printedPageStart} → PDF tr.${lesson.pdfPageStart}).`
    );
  };

  const activeContextLesson = selectedOutsideLesson ?? currentLessonOnPage ?? null;
  const pdfSrc = `${activeDoc.url}#page=${activePdfPage}&view=FitH`;

  return (
    <div className="space-y-4">
      {/* Compact Header + 3 Textbook Selector Cards ONLY */}
      <section className="warm-card rounded-2xl p-4 sm:p-5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="font-display text-xl font-bold text-[#2D241E] sm:text-2xl">
              Kho tài liệu SGK Tin học (10 – 12)
            </h1>
            <p className="mt-0.5 text-sm text-[#5C4D43]">
              Hiện chỉ mới có sẵn bộ <strong>Kết nối tri thức với cuộc sống</strong> để tra cứu nhanh theo <strong>trang in</strong> hoặc <strong>trang PDF</strong>. Với <strong>Cánh diều</strong> / <strong>Chân trời sáng tạo</strong>, vui lòng tự chụp ảnh hoặc tải trang SGK ở mục <strong>Soạn giáo án</strong>.
            </p>
          </div>
          <div className="hidden shrink-0 sm:block">
            <TextbookStackVector className="h-20 w-28" />
          </div>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-3">
          {TEXTBOOK_PDF_DOCS.map((doc) => {
            const g = getLoadedGradeForDocId(doc.id) ?? 10;
            const meta = SGK_GRADE_META[g];
            const isActive = doc.id === activeDoc.id;

            return (
              <button
                key={doc.id}
                type="button"
                onClick={() => handleSwitchTextbook(doc.id)}
                className={`flex flex-col items-start rounded-xl border p-3.5 text-left transition-all cursor-pointer ${
                  isActive
                    ? 'border-[#D96B38] bg-[#FFF4E8] shadow-[0_6px_18px_rgba(217,107,56,0.12)]'
                    : 'border-[#EBDCCE] bg-white hover:border-[#D96B38]/45 hover:bg-[#FFF9F2]'
                }`}
              >
                <div className="flex w-full items-center justify-between gap-2">
                  <span
                    className={`rounded-md px-2 py-0.5 text-[11px] font-bold ${
                      isActive ? 'bg-[#D96B38] text-white' : 'bg-[#FDE6D2] text-[#9E4116]'
                    }`}
                  >
                    {meta.shortLabel}
                  </span>
                  <span className="font-mono text-[11px] text-[#7D6B5E] tabular-nums">
                    {doc.pagesCount} tr. PDF
                  </span>
                </div>
                <p className="mt-2 text-sm font-semibold text-[#2D241E]">
                  {meta.fullLabel}
                </p>
                <p className="mt-1 text-[11px] text-[#6B5A4E]">
                  {meta.topicCount} chủ đề · {meta.lessonCount} bài
                  {meta.isPreviewPdf ? ' · Bản PDF mẫu (Bài 1–14)' : ' · Đầy đủ'}
                </p>
              </button>
            );
          })}
        </div>
      </section>

      {/* Main Split Lookup Workspace: Topic Sidebar + PDF Viewer with Dual Jump */}
      <div className="grid grid-cols-1 gap-4 xl:grid-cols-[330px_minmax(0,1fr)]">
        {/* Searchable Topic -> Lesson Sidebar */}
        <aside className="warm-card flex max-h-[78vh] flex-col overflow-hidden rounded-2xl">
          <div className="border-b border-[#F0E3D6] p-3.5">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-1.5">
                <ListTree className="h-4 w-4 text-[#D96B38]" />
                <h2 className="text-sm font-bold text-[#2D241E]">
                  Mục lục theo chủ đề
                </h2>
              </div>
              <button
                type="button"
                onClick={() =>
                  jumpToPdfPage(
                    activeMeta.tocPdfPage,
                    `Đang mở trang Mục lục ${activeMeta.shortLabel} (PDF tr.${activeMeta.tocPdfPage}).`
                  )
                }
                className="rounded-lg bg-[#FFF3E6] px-2 py-1 text-[11px] font-semibold text-[#B64E20] hover:bg-[#FDE6D2] cursor-pointer"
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
                placeholder={`Lọc bài lớp ${activeGrade} (vd: Bài 5, HTML)...`}
                className="warm-input w-full rounded-xl py-2 pr-8 pl-8 text-xs"
              />
              {sidebarQuery && (
                <button
                  type="button"
                  onClick={() => setSidebarQuery('')}
                  aria-label="Xoá từ khoá"
                  className="absolute top-1/2 right-2 -translate-y-1/2 text-[#8A796E] hover:text-[#2D241E] cursor-pointer"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          </div>

          <div className="flex-1 overflow-y-auto p-2.5 space-y-2">
            {groupedSidebarTopics.length === 0 ? (
              <p className="py-8 text-center text-xs text-[#7D6B5E]">
                Không tìm thấy bài học phù hợp.
              </p>
            ) : (
              groupedSidebarTopics.map(({ topic, lessons }) => {
                const key = `${activeGrade}-${topic.number}`;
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
                      className="flex w-full items-center justify-between gap-2 bg-[#FFF9F2] px-3 py-2 text-left hover:bg-[#FDE6D2]/40 cursor-pointer"
                    >
                      <div className="min-w-0">
                        <span className="text-[11px] font-bold text-[#B64E20]">
                          {topic.code}
                        </span>
                        <p className="truncate text-xs font-semibold text-[#2D241E]">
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
                              activePdfPage >= lesson.pdfPageStart &&
                              activePdfPage <= lesson.pdfPageEnd);

                          return (
                            <button
                              key={lesson.id}
                              type="button"
                              onClick={() => handleSelectLesson(lesson)}
                              className={`flex w-full items-start justify-between gap-2 px-3 py-2 text-left transition-colors cursor-pointer ${
                                isSelected
                                  ? 'bg-[#FDE6D2]/70 text-[#2D241E]'
                                  : 'hover:bg-[#FFF9F2] text-[#4C3F36]'
                              }`}
                            >
                              <div className="min-w-0">
                                <p className="text-xs leading-snug font-medium">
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
                                    <span>PDF {lesson.pdfPageStart}</span>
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

        {/* PDF Viewer + Super Flexible Dual Jump Bar */}
        <section className="warm-card flex flex-col overflow-hidden rounded-2xl">
          {/* Flexible Controls Toolbar */}
          <div className="space-y-2.5 border-b border-[#F0E3D6] bg-[#FFF8F0] p-3.5 sm:p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <BookOpen className="h-4 w-4 shrink-0 text-[#D96B38]" />
                  <h2 className="truncate text-sm font-bold text-[#2D241E]">
                    {activeMeta.fullLabel}
                  </h2>
                </div>
                <p className="mt-0.5 text-[11px] text-[#6B5A4E]">
                  {activeMeta.pdfHint}
                </p>
              </div>

              <div className="flex items-center gap-1.5">
                <a
                  href={activeDoc.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-lg border border-[#E6D6C5] bg-white px-2.5 py-1.5 text-xs font-medium text-[#5C4D43] hover:bg-[#FFF9F2] hover:text-[#2D241E]"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">Mở tab riêng</span>
                </a>
                <a
                  href={activeDoc.url}
                  download={activeDoc.fileName}
                  className="inline-flex items-center gap-1 rounded-lg border border-[#E6D6C5] bg-white px-2.5 py-1.5 text-xs font-medium text-[#5C4D43] hover:bg-[#FFF9F2] hover:text-[#2D241E]"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">Tải PDF</span>
                </a>
              </div>
            </div>

            {/* Dual Page Jump Bar: Trang in SGK <-> Trang PDF + Prev/Next */}
            <div className="flex flex-wrap items-center gap-2">
              <form
                onSubmit={handleSubmitPrintedPage}
                className="flex items-center gap-1.5 rounded-xl border border-[#E6D6C5] bg-white px-2.5 py-1"
              >
                <label
                  htmlFor="sgk-printed-page"
                  className="text-[11px] font-semibold text-[#5C4D43] whitespace-nowrap"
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
                  className="rounded-md bg-[#FDE6D2] px-2 py-0.5 text-[11px] font-bold text-[#9E4116] hover:bg-[#F7D1AE] cursor-pointer"
                >
                  Tới
                </button>
              </form>

              <form
                onSubmit={handleSubmitPdfPage}
                className="flex items-center gap-1.5 rounded-xl border border-[#E6D6C5] bg-white px-2.5 py-1"
              >
                <label
                  htmlFor="sgk-pdf-page"
                  className="text-[11px] font-semibold text-[#5C4D43] whitespace-nowrap"
                >
                  Trang PDF:
                </label>
                <input
                  id="sgk-pdf-page"
                  type="number"
                  min={1}
                  max={activeMeta.maxPdfPage}
                  value={pdfPageInput}
                  onChange={(e) => setPdfPageInput(e.target.value)}
                  className="w-14 bg-transparent font-mono text-xs font-semibold text-[#2D241E] outline-none tabular-nums"
                />
                <span className="font-mono text-[11px] text-[#8A796E] tabular-nums">
                  / {activeMeta.maxPdfPage}
                </span>
                <button
                  type="submit"
                  className="rounded-md bg-[#F4EAE0] px-2 py-0.5 text-[11px] font-semibold text-[#4C3F36] hover:bg-[#EBDAC9] cursor-pointer"
                >
                  Đi
                </button>
              </form>

              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => jumpToPdfPage(activePdfPage - 1)}
                  disabled={activePdfPage <= 1}
                  aria-label="Trang PDF trước"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#E6D6C5] bg-white text-[#5C4D43] transition-colors hover:bg-[#FDE6D2]/60 disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => jumpToPdfPage(activePdfPage + 1)}
                  disabled={activePdfPage >= activeMeta.maxPdfPage}
                  aria-label="Trang PDF sau"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#E6D6C5] bg-white text-[#5C4D43] transition-colors hover:bg-[#FDE6D2]/60 disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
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

            {/* Contextual Lesson Bar: Jump right to Prebuilt Plan or AI Composer! */}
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
                        Bản PDF mẫu chưa gồm nội dung sau tr.78 — đang mở Mục lục (PDF tr.6). Giáo án soạn sẵn vẫn đầy đủ!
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
                    className="warm-btn-primary inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-[11px] font-semibold whitespace-nowrap cursor-pointer"
                  >
                    <FileText className="h-3.5 w-3.5" />
                    <span>Mở giáo án sẵn</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onUseInComposer(activeContextLesson)}
                    className="inline-flex items-center gap-1 rounded-lg border border-[#E6D6C5] bg-[#FFF9F2] px-2.5 py-1.5 text-[11px] font-semibold text-[#B64E20] hover:bg-[#FDE6D2]/60 whitespace-nowrap cursor-pointer"
                  >
                    <Sparkles className="h-3.5 w-3.5" />
                    <span>Soạn AI</span>
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Embedded PDF Viewer */}
          <div className="relative flex-1 bg-[#F5ECE2]">
            <iframe
              key={`${activeDoc.id}-${activePdfPage}`}
              src={pdfSrc}
              title={`${activeDoc.shortTitle} - PDF trang ${activePdfPage}`}
              className="h-[68vh] min-h-[520px] w-full border-0"
            />
          </div>
        </section>
      </div>
    </div>
  );
}
