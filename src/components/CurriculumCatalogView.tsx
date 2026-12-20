import { useEffect, useMemo, useState } from 'react';
import {
  BookOpen,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Cpu,
  Download,
  ExternalLink,
  FileText,
  Laptop,
  Scale,
  Search,
  Sparkles,
  X,
} from 'lucide-react';
import {
  EQUIPMENT_NORMS,
  GENERAL_COMPETENCIES,
  INFORMATICS_COMPETENCY_COMPONENTS,
  MAIN_QUALITIES,
  TRACK_SUPPLEMENT_COMPETENCIES,
} from '../data/curriculumCatalog.ts';
import type { SgkLessonEntry } from '../data/sgk10KnttData.ts';
import {
  formatPeriodBreakdown,
  getSgkLessonsForGrade,
  getSgkTopicsForGrade,
  MINISTRY_PDF_DOCS,
  searchAllSgkLessons,
  SGK_GRADE_META,
  type LoadedSgkGrade,
} from '../data/sgkCatalog.ts';
import type { SavedLessonPlan } from '../types/lessonPlan.ts';

export type CurriculumSubTab = 'syllabus' | 'circulars' | 'framework';

interface CurriculumCatalogViewProps {
  initialSubTab?: CurriculumSubTab;
  initialCircularDocId?: string;
  savedPlans: SavedLessonPlan[];
  onOpenPrebuiltPlan: (lesson: SgkLessonEntry) => void;
  onOpenSgkLessonPdf: (lesson: SgkLessonEntry) => void;
  onUseSgkInComposer: (lesson: SgkLessonEntry) => void;
}

const CIRCULAR_SHORTCUTS: Record<string, { label: string; page: number }[]> = {
  'ct-2018-tin-hoc': [
    { label: 'Mục lục', page: 2 },
    { label: 'Năng lực NLa–NLe', page: 7 },
    { label: 'Nội dung Lớp 10', page: 42 },
    { label: 'Nội dung Lớp 11', page: 52 },
    { label: 'Nội dung Lớp 12', page: 63 },
  ],
  'tt-02-2025-nls': [
    { label: 'Điều khoản chính', page: 1 },
    { label: '6 miền năng lực', page: 5 },
    { label: 'Phụ lục mức độ', page: 10 },
  ],
  'tap-huan-nls-thpt': [
    { label: 'Hướng dẫn Tin 10–12 (tr.25)', page: 25 },
    { label: 'Bảng mã NC1 (tr.131)', page: 131 },
    { label: 'Tình huống sư phạm', page: 55 },
  ],
};

export default function CurriculumCatalogView({
  initialSubTab = 'syllabus',
  initialCircularDocId,
  savedPlans,
  onOpenPrebuiltPlan,
  onOpenSgkLessonPdf,
  onUseSgkInComposer,
}: CurriculumCatalogViewProps) {
  const [subTab, setSubTab] = useState<CurriculumSubTab>(initialSubTab);
  const [gradeTab, setGradeTab] = useState<LoadedSgkGrade>(10);
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedTopics, setExpandedTopics] = useState<Record<string, boolean>>({
    '10-1': true,
    '11-1': true,
    '12-1': true,
    '12-4': true,
  });
  const [expandedLessonId, setExpandedLessonId] = useState<string | null>(null);

  const [activeCircularId, setActiveCircularId] = useState<string>(
    initialCircularDocId ?? MINISTRY_PDF_DOCS[0].id
  );
  const [circularPage, setCircularPage] = useState<number>(1);
  const [circularPageInput, setCircularPageInput] = useState<string>('1');

  useEffect(() => {
    setSubTab(initialSubTab);
    if (initialCircularDocId) {
      setActiveCircularId(initialCircularDocId);
      setCircularPage(1);
      setCircularPageInput('1');
    }
  }, [initialSubTab, initialCircularDocId]);

  const customizedLessonIds = useMemo(() => {
    const set = new Set<string>();
    for (const saved of savedPlans) {
      if (saved.sourceLessonId) set.add(saved.sourceLessonId);
    }
    return set;
  }, [savedPlans]);

  const groupedTextbookTopics = useMemo(() => {
    const topics = getSgkTopicsForGrade(gradeTab);
    const baseLessons = getSgkLessonsForGrade(gradeTab);
    const matchedLessons = searchQuery.trim()
      ? searchAllSgkLessons(searchQuery, gradeTab, baseLessons.length)
      : baseLessons;
    const matchSet = new Set(matchedLessons.map((l) => l.id));

    return topics
      .map((topic) => {
        const lessons = baseLessons.filter(
          (l) => l.topicNumber === topic.number && matchSet.has(l.id)
        );
        const totalPeriods = lessons.reduce((sum, l) => sum + l.periods, 0);
        const totalLt = lessons.reduce((sum, l) => sum + l.ltPeriods, 0);
        const totalTh = lessons.reduce((sum, l) => sum + l.thPeriods, 0);
        return { topic, lessons, totalPeriods, totalLt, totalTh };
      })
      .filter((group) => group.lessons.length > 0);
  }, [gradeTab, searchQuery]);

  const totalGradePeriods = useMemo(
    () => getSgkLessonsForGrade(gradeTab).reduce((s, l) => s + l.periods, 0),
    [gradeTab]
  );

  const activeCircularDoc =
    MINISTRY_PDF_DOCS.find((d) => d.id === activeCircularId) ?? MINISTRY_PDF_DOCS[0];
  const circularShortcuts = CIRCULAR_SHORTCUTS[activeCircularDoc.id] ?? [];

  const jumpCircularPage = (page: number) => {
    const clamped = Math.max(1, Math.min(activeCircularDoc.pagesCount, Math.round(page)));
    setCircularPage(clamped);
    setCircularPageInput(String(clamped));
  };

  const handleSelectCircularDoc = (docId: string) => {
    setActiveCircularId(docId);
    setCircularPage(1);
    setCircularPageInput('1');
  };

  const handleCircularPageSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const num = Number(circularPageInput.trim());
    if (Number.isFinite(num) && num >= 1) jumpCircularPage(num);
  };

  const toggleTopic = (key: string) => {
    setExpandedTopics((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div className="space-y-5">
      {/* Header + 3 Crisp Sub-tabs separating Syllabus, Circulars, and Framework */}
      <section className="warm-card rounded-2xl p-5 sm:p-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h1 className="font-display text-xl font-bold text-[#2D241E] sm:text-2xl">
              Chương trình, Thông tư &amp; Tài liệu tập huấn
            </h1>
            <p className="mt-1 text-sm text-[#5C4D43]">
              Tách biệt rõ khung chương trình Tin học 10–12 (hiện bám sát bộ <strong>Kết nối tri thức với cuộc sống</strong>; sách khác cần tự chụp ảnh ở mục Soạn giáo án), văn bản Thông tư / Tập huấn và bảng năng lực chuyên môn.
            </p>
          </div>

          <div className="flex flex-wrap rounded-xl border border-[#E6D6C5] bg-[#FFF9F2] p-1">
            {[
              { id: 'syllabus' as const, label: 'Khung CT Tin học', icon: BookOpen },
              { id: 'circulars' as const, label: 'Thông tư & Tập huấn', icon: Scale },
              { id: 'framework' as const, label: 'Năng lực & Thiết bị', icon: Cpu },
            ].map((tab) => {
              const Icon = tab.icon;
              const active = subTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setSubTab(tab.id)}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-semibold transition-all cursor-pointer sm:text-sm ${
                    active
                      ? 'bg-white text-[#B64E20] shadow-sm'
                      : 'text-[#5C4D43] hover:text-[#2D241E]'
                  }`}
                >
                  <Icon className={`h-4 w-4 ${active ? 'text-[#D96B38]' : 'text-[#8A796E]'}`} />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* SUB-TAB 1: KHUNG CT TIN HỌC (Lớp 10, 11 ICT, 12 ICT bám sát SGK) */}
      {subTab === 'syllabus' && (
        <div className="space-y-4">
          <section className="warm-card rounded-2xl p-4 sm:p-5">
            <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
              <div className="flex flex-wrap gap-2">
                {([10, 11, 12] as LoadedSgkGrade[]).map((g) => {
                  const meta = SGK_GRADE_META[g];
                  const active = gradeTab === g;
                  return (
                    <button
                      key={g}
                      type="button"
                      onClick={() => {
                        setGradeTab(g);
                        setExpandedLessonId(null);
                      }}
                      className={`inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 text-sm font-semibold transition-all cursor-pointer ${
                        active
                          ? 'border-[#D96B38] bg-[#D96B38] text-white shadow-sm'
                          : 'border-[#E6D6C5] bg-[#FFF9F2] text-[#5C4D43] hover:bg-[#FDE6D2]/45 hover:text-[#2D241E]'
                      }`}
                    >
                      <span>{meta.shortLabel}</span>
                      <span
                        className={`rounded-md px-1.5 py-0.5 font-mono text-[11px] font-bold tabular-nums ${
                          active ? 'bg-white/20 text-white' : 'bg-[#EFE2D5] text-[#5C4D43]'
                        }`}
                      >
                        {meta.lessonCount}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="relative md:w-80">
                <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#9B887A]" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={`Tìm bài học, chủ đề lớp ${gradeTab}...`}
                  className="warm-input w-full rounded-xl py-2 pr-9 pl-10 text-sm"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    aria-label="Xoá từ khoá"
                    className="absolute top-1/2 right-2.5 -translate-y-1/2 text-[#8A796E] hover:text-[#2D241E] cursor-pointer"
                  >
                    <X className="h-4 w-4" />
                  </button>
                )}
              </div>
            </div>

            <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#6B5A4E]">
              <span className="font-semibold text-[#2D241E]">
                {SGK_GRADE_META[gradeTab].fullLabel}
              </span>
              <span className="font-mono tabular-nums">
                {SGK_GRADE_META[gradeTab].topicCount} chủ đề · {SGK_GRADE_META[gradeTab].lessonCount} bài · {totalGradePeriods} tiết
              </span>
              {SGK_GRADE_META[gradeTab].isPreviewPdf && (
                <span className="rounded bg-amber-100 px-2 py-0.5 font-medium text-amber-900">
                  Bài 1–14 có trang PDF mẫu · Bài 15–28 lập chỉ mục &amp; có giáo án sẵn theo Mục lục
                </span>
              )}
            </div>
          </section>

          {groupedTextbookTopics.length === 0 ? (
            <div className="warm-card rounded-2xl p-10 text-center text-sm text-[#6B5A4E]">
              Không tìm thấy chủ đề/bài học nào khớp từ khoá.
            </div>
          ) : (
            <div className="space-y-3">
              {groupedTextbookTopics.map(({ topic, lessons, totalPeriods, totalLt, totalTh }) => {
                const key = `${gradeTab}-${topic.number}`;
                const isOpen = Boolean(searchQuery.trim()) || Boolean(expandedTopics[key]);

                return (
                  <section key={key} className="warm-card overflow-hidden rounded-2xl">
                    <button
                      type="button"
                      onClick={() => toggleTopic(key)}
                      className="flex w-full items-center justify-between gap-3 bg-[#FFF8F0] px-5 py-3.5 text-left transition-colors hover:bg-[#FDE6D2]/40 cursor-pointer"
                    >
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="rounded-md bg-[#FDE6D2] px-2 py-0.5 text-[11px] font-bold text-[#9E4116]">
                            {topic.code}
                          </span>
                          <span className="rounded-md bg-white px-2 py-0.5 text-[11px] font-medium text-[#6B5A4E] ring-1 ring-[#EBDCCE]">
                            {topic.trackHint}
                          </span>
                          <h2 className="font-display text-sm font-bold text-[#2D241E] sm:text-[15px]">
                            {topic.name}
                          </h2>
                        </div>
                      </div>
                      <div className="flex shrink-0 items-center gap-3">
                        <span className="hidden font-mono text-xs text-[#6B5A4E] tabular-nums sm:inline">
                          {lessons.length} bài · {totalPeriods} tiết ({totalLt}LT/{totalTh}TH)
                        </span>
                        {isOpen ? (
                          <ChevronDown className="h-4 w-4 text-[#8A796E]" />
                        ) : (
                          <ChevronRight className="h-4 w-4 text-[#8A796E]" />
                        )}
                      </div>
                    </button>

                    {isOpen && (
                      <div className="divide-y divide-[#F2E5D8] border-t border-[#F2E5D8]">
                        {lessons.map((lesson) => {
                          const isExpanded = expandedLessonId === lesson.id;
                          const isEdited = customizedLessonIds.has(lesson.id);
                          const isOnlyToc = lesson.pdfAvailable === false;

                          return (
                            <div key={lesson.id} className="bg-white px-5 py-3.5">
                              <div className="flex flex-col gap-2.5 lg:flex-row lg:items-center lg:justify-between">
                                <button
                                  type="button"
                                  onClick={() =>
                                    setExpandedLessonId(isExpanded ? null : lesson.id)
                                  }
                                  className="min-w-0 flex-1 text-left cursor-pointer"
                                >
                                  <div className="flex flex-wrap items-center gap-2">
                                    <span className="rounded-md bg-[#FFF3E6] px-2 py-0.5 font-mono text-[11px] font-bold text-[#B64E20]">
                                      {lesson.shortCode}
                                    </span>
                                    <span className="text-sm font-semibold text-[#2D241E]">
                                      {lesson.title}
                                    </span>
                                    {isEdited && (
                                      <span className="rounded bg-emerald-50 px-1.5 py-0.5 text-[10px] font-semibold text-emerald-800 ring-1 ring-emerald-200">
                                        Đã sửa
                                      </span>
                                    )}
                                    {isOnlyToc && (
                                      <span className="rounded bg-amber-50 px-1.5 py-0.5 text-[10px] font-medium text-amber-800 ring-1 ring-amber-200">
                                        Chỉ mục lục PDF
                                      </span>
                                    )}
                                  </div>
                                  <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-[#6B5A4E]">
                                    <span className="font-mono tabular-nums">
                                      tr.{lesson.printedPageStart}–{lesson.printedPageEnd} · {lesson.periods} tiết ({formatPeriodBreakdown(lesson)})
                                    </span>
                                    <span aria-hidden="true">·</span>
                                    <div className="flex flex-wrap gap-1">
                                      {lesson.nlsCodes.map((code) => (
                                        <span
                                          key={code}
                                          className="rounded bg-[#FFF6EB] px-1.5 py-0.5 font-mono text-[10px] font-semibold text-[#9E4116] ring-1 ring-[#F2DFCB]"
                                        >
                                          {code}
                                        </span>
                                      ))}
                                    </div>
                                    <span className="text-[11px] font-medium text-[#B64E20]">
                                      {isExpanded ? 'Thu gọn mục tiêu' : 'Xem mục tiêu ▾'}
                                    </span>
                                  </div>
                                </button>

                                <div className="flex shrink-0 flex-wrap items-center gap-1.5">
                                  <button
                                    type="button"
                                    onClick={() => onOpenPrebuiltPlan(lesson)}
                                    className="warm-btn-primary inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-semibold cursor-pointer"
                                  >
                                    <FileText className="h-3.5 w-3.5" />
                                    <span>Giáo án sẵn</span>
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => onOpenSgkLessonPdf(lesson)}
                                    className="inline-flex items-center gap-1 rounded-lg border border-[#E6D6C5] bg-[#FFF9F2] px-2.5 py-1.5 text-xs font-medium text-[#5C4D43] hover:bg-[#FDE6D2]/60 cursor-pointer"
                                  >
                                    <BookOpen className="h-3.5 w-3.5 text-[#D96B38]" />
                                    <span>{isOnlyToc ? 'Mục lục' : 'SGK'}</span>
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => onUseSgkInComposer(lesson)}
                                    className="inline-flex items-center gap-1 rounded-lg border border-[#E6D6C5] bg-white px-2.5 py-1.5 text-xs font-medium text-[#B64E20] hover:bg-[#FDE6D2]/50 cursor-pointer"
                                  >
                                    <Sparkles className="h-3.5 w-3.5" />
                                    <span>Soạn mới</span>
                                  </button>
                                </div>
                              </div>

                              {isExpanded && (
                                <div className="mt-3 rounded-xl border border-[#F2E5D8] bg-[#FFFBF6] p-3.5 text-xs text-[#4C3F36]">
                                  <p className="font-semibold text-[#2D241E]">
                                    Sau bài học này em sẽ:
                                  </p>
                                  <ul className="mt-1.5 list-disc space-y-1 pl-4 leading-relaxed">
                                    {lesson.objectives.map((obj, idx) => (
                                      <li key={idx}>{obj}</li>
                                    ))}
                                  </ul>
                                  <p className="mt-2.5 font-semibold text-[#2D241E]">
                                    Mục chính SGK:
                                  </p>
                                  <div className="mt-1 flex flex-wrap gap-1.5">
                                    {lesson.sections.map((sec, idx) => (
                                      <span
                                        key={idx}
                                        className="rounded-md bg-white px-2 py-1 text-[11px] text-[#5C4D43] ring-1 ring-[#EFE2D5]"
                                      >
                                        {sec}
                                      </span>
                                    ))}
                                  </div>
                                </div>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </section>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* SUB-TAB 2: THÔNG TƯ & TẬP HUẤN (Dedicated PDF Reader — separated from SGK!) */}
      {subTab === 'circulars' && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
            {MINISTRY_PDF_DOCS.map((doc) => {
              const active = doc.id === activeCircularDoc.id;
              return (
                <button
                  key={doc.id}
                  type="button"
                  onClick={() => handleSelectCircularDoc(doc.id)}
                  className={`flex flex-col items-start rounded-2xl border p-4 text-left transition-all cursor-pointer ${
                    active
                      ? 'border-[#D96B38] bg-[#FFF4E8] shadow-[0_6px_18px_rgba(217,107,56,0.12)]'
                      : 'border-[#EBDCCE] bg-white hover:border-[#D96B38]/45 hover:bg-[#FFF9F2]'
                  }`}
                >
                  <div className="flex w-full items-center justify-between gap-2">
                    <span
                      className={`rounded-md px-2 py-0.5 text-[11px] font-bold ${
                        active ? 'bg-[#D96B38] text-white' : 'bg-[#FDE6D2] text-[#9E4116]'
                      }`}
                    >
                      {doc.category}
                    </span>
                    <span className="font-mono text-[11px] text-[#7D6B5E] tabular-nums">
                      {doc.pagesCount} tr.
                    </span>
                  </div>
                  <h2 className="mt-2 text-sm font-bold text-[#2D241E]">
                    {doc.shortTitle}
                  </h2>
                  <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[#6B5A4E]">
                    {doc.description}
                  </p>
                </button>
              );
            })}
          </div>

          <section className="warm-card overflow-hidden rounded-2xl">
            <div className="space-y-2.5 border-b border-[#F0E3D6] bg-[#FFF8F0] p-3.5 sm:p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="min-w-0">
                  <h3 className="text-sm font-bold text-[#2D241E]">
                    {activeCircularDoc.title}
                  </h3>
                  <p className="text-[11px] text-[#6B5A4E]">
                    {activeCircularDoc.gradeLabel} · {activeCircularDoc.pagesCount} trang PDF
                  </p>
                </div>

                <div className="flex items-center gap-1.5">
                  <a
                    href={activeCircularDoc.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded-lg border border-[#E6D6C5] bg-white px-2.5 py-1.5 text-xs font-medium text-[#5C4D43] hover:bg-[#FFF9F2]"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    <span className="hidden sm:inline">Mở tab riêng</span>
                  </a>
                  <a
                    href={activeCircularDoc.url}
                    download={activeCircularDoc.fileName}
                    className="inline-flex items-center gap-1 rounded-lg border border-[#E6D6C5] bg-white px-2.5 py-1.5 text-xs font-medium text-[#5C4D43] hover:bg-[#FFF9F2]"
                  >
                    <Download className="h-3.5 w-3.5" />
                    <span className="hidden sm:inline">Tải PDF</span>
                  </a>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <form
                  onSubmit={handleCircularPageSubmit}
                  className="flex items-center gap-1.5 rounded-xl border border-[#E6D6C5] bg-white px-2.5 py-1"
                >
                  <label
                    htmlFor="circular-pdf-page"
                    className="text-[11px] font-semibold text-[#5C4D43]"
                  >
                    Trang PDF:
                  </label>
                  <input
                    id="circular-pdf-page"
                    type="number"
                    min={1}
                    max={activeCircularDoc.pagesCount}
                    value={circularPageInput}
                    onChange={(e) => setCircularPageInput(e.target.value)}
                    className="w-14 bg-transparent font-mono text-xs font-semibold text-[#2D241E] outline-none tabular-nums"
                  />
                  <span className="font-mono text-[11px] text-[#8A796E] tabular-nums">
                    / {activeCircularDoc.pagesCount}
                  </span>
                  <button
                    type="submit"
                    className="rounded-md bg-[#FDE6D2] px-2 py-0.5 text-[11px] font-bold text-[#9E4116] hover:bg-[#F7D1AE] cursor-pointer"
                  >
                    Đi
                  </button>
                </form>

                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => jumpCircularPage(circularPage - 1)}
                    disabled={circularPage <= 1}
                    aria-label="Trang trước"
                    className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#E6D6C5] bg-white text-[#5C4D43] hover:bg-[#FDE6D2]/60 disabled:opacity-40 cursor-pointer"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => jumpCircularPage(circularPage + 1)}
                    disabled={circularPage >= activeCircularDoc.pagesCount}
                    aria-label="Trang sau"
                    className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#E6D6C5] bg-white text-[#5C4D43] hover:bg-[#FDE6D2]/60 disabled:opacity-40 cursor-pointer"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>

                {circularShortcuts.map((sc) => (
                  <button
                    key={sc.label}
                    type="button"
                    onClick={() => jumpCircularPage(sc.page)}
                    className={`rounded-lg border px-2.5 py-1 text-[11px] font-semibold transition-colors cursor-pointer ${
                      circularPage === sc.page
                        ? 'border-[#D96B38] bg-[#FDE6D2] text-[#9E4116]'
                        : 'border-[#E6D6C5] bg-white text-[#5C4D43] hover:bg-[#FFF9F2]'
                    }`}
                  >
                    {sc.label}
                  </button>
                ))}
              </div>
            </div>

            <iframe
              key={`${activeCircularDoc.id}-${circularPage}`}
              src={`${activeCircularDoc.url}#page=${circularPage}&view=FitH`}
              title={`${activeCircularDoc.shortTitle} - trang ${circularPage}`}
              className="h-[70vh] min-h-[540px] w-full border-0 bg-[#F5ECE2]"
            />
          </section>
        </div>
      )}

      {/* SUB-TAB 3: NĂNG LỰC & THIẾT BỊ */}
      {subTab === 'framework' && (
        <div className="space-y-5">
          <section className="warm-card rounded-2xl p-5">
            <h2 className="font-display text-base font-bold text-[#2D241E]">
              1. Năm thành phần Năng lực Tin học (NLa – NLe)
            </h2>
            <div className="mt-3.5 grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-3">
              {(['NLa', 'NLb', 'NLc', 'NLd', 'NLe'] as const).map((code) => {
                const thpt = INFORMATICS_COMPETENCY_COMPONENTS.thpt.find((c) => c.code === code);
                return (
                  <div
                    key={code}
                    className="rounded-2xl border border-[#EFE2D5] bg-[#FFF9F2]/80 p-4"
                  >
                    <div className="flex items-center gap-2">
                      <span className="rounded-lg bg-[#D96B38] px-2 py-0.5 font-mono text-xs font-bold text-white">
                        {code}
                      </span>
                      <h3 className="text-sm font-semibold text-[#2D241E]">
                        {thpt?.name ?? code}
                      </h3>
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-[#5C4D43]">
                      {thpt?.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </section>

          <section className="warm-card rounded-2xl p-5">
            <h2 className="font-display text-base font-bold text-[#2D241E]">
              2. Yêu cầu năng lực bổ sung ICT &amp; CS
            </h2>
            <div className="mt-3.5 grid grid-cols-1 gap-3 md:grid-cols-2">
              <div className="rounded-2xl border border-[#F2DCB5] bg-[#FFF8EB] p-4">
                <div className="flex items-center gap-2">
                  <Laptop className="h-4 w-4 text-[#C88416]" />
                  <h3 className="text-sm font-semibold text-[#8A5404]">
                    Tin học ứng dụng (ICT)
                  </h3>
                </div>
                <ul className="mt-2 list-disc space-y-1 pl-4 text-xs leading-relaxed text-[#5C4D43]">
                  {TRACK_SUPPLEMENT_COMPETENCIES.ICT.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
              </div>
              <div className="rounded-2xl border border-[#F3D3B8] bg-[#FFF1E4] p-4">
                <div className="flex items-center gap-2">
                  <Cpu className="h-4 w-4 text-[#D96B38]" />
                  <h3 className="text-sm font-semibold text-[#9A4219]">
                    Khoa học máy tính (CS)
                  </h3>
                </div>
                <ul className="mt-2 list-disc space-y-1 pl-4 text-xs leading-relaxed text-[#5C4D43]">
                  {TRACK_SUPPLEMENT_COMPETENCIES.CS.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
            <section className="warm-card rounded-2xl p-5">
              <h2 className="font-display text-base font-bold text-[#2D241E]">
                3. Năng lực chung &amp; Phẩm chất
              </h2>
              <div className="mt-3 space-y-3 text-xs leading-relaxed text-[#5C4D43]">
                <ul className="space-y-1.5">
                  {GENERAL_COMPETENCIES.map((g) => (
                    <li key={g.name}>
                      <strong className="text-[#2D241E]">{g.name}:</strong> {g.guide}
                    </li>
                  ))}
                </ul>
                <ul className="space-y-1.5 border-t border-[#F1E4D7] pt-3">
                  {MAIN_QUALITIES.map((q) => (
                    <li key={q.name}>
                      <strong className="text-[#2D241E]">{q.name}:</strong> {q.guide}
                    </li>
                  ))}
                </ul>
              </div>
            </section>

            <section className="warm-card rounded-2xl p-5">
              <h2 className="font-display text-base font-bold text-[#2D241E]">
                4. Định mức thiết bị phòng máy THPT
              </h2>
              <p className="mt-3 rounded-xl bg-[#FFF9F2] p-3.5 text-xs leading-relaxed text-[#5C4D43]">
                {EQUIPMENT_NORMS.thpt}
              </p>
            </section>
          </div>
        </div>
      )}
    </div>
  );
}
