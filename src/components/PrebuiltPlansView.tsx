import { useEffect, useMemo, useState } from 'react';
import {
  BookOpen,
  ChevronDown,
  ChevronRight,
  Download,
  FileCheck2,
  FileDown,
  FileText,
  Globe,
  Loader2,
  RefreshCw,
  RotateCcw,
  Search,
  Sparkles,
  Trash2,
  User,
  X,
} from 'lucide-react';
import bannerPrebuiltLibraryImg from '../assets/images/banner_prebuilt_library_1797763567812.jpg';
import { CommunityShareVector } from './FriendlyVectors.tsx';
import { getAllPrebuiltPlans } from '../data/prebuiltPlans10.ts';
import type { SgkLessonEntry } from '../data/sgk10KnttData.ts';
import {
  formatPeriodBreakdown,
  getBookDocId,
  getBooksForGrade,
  getSgkLessonsForBook,
  getSgkTopicsForBook,
  searchAllSgkLessons,
  SGK_BOOK_META,
  TOTAL_PREBUILT_PLAN_COUNT,
  type LoadedSgkGrade,
  type SgkTrackKey,
} from '../data/sgkCatalog.ts';
import type {
  GeneratedLessonPlan,
  PublicLessonPlanEntry,
  SavedLessonPlan,
  TeachingMode,
} from '../types/lessonPlan.ts';

interface PrebuiltPlansViewProps {
  initialGrade?: LoadedSgkGrade;
  initialTrack?: SgkTrackKey;
  savedPlans: SavedLessonPlan[];
  communityPlans: PublicLessonPlanEntry[];
  communityLoading: boolean;
  communityError: string | null;
  currentUserUid: string | null;
  onRefreshCommunity: () => Promise<void>;
  onOpenCommunityPlan: (entry: PublicLessonPlanEntry) => void;
  onDeleteCommunityPlan: (publicPlanId: string) => Promise<void>;
  onOpenPrebuiltPlan: (lesson: SgkLessonEntry) => void;
  onResetPrebuiltPlan: (lessonId: string) => void;
  onOpenSgkLessonPdf: (lesson: SgkLessonEntry) => void;
  onUseInComposer: (lesson: SgkLessonEntry) => void;
  onExportPrebuiltWord: (lesson: SgkLessonEntry, plan: GeneratedLessonPlan) => void;
  onExportPrebuiltPdf: (lesson: SgkLessonEntry, plan: GeneratedLessonPlan) => Promise<void>;
  onExportCommunityWord: (entry: PublicLessonPlanEntry) => void;
  onExportCommunityPdf: (entry: PublicLessonPlanEntry) => Promise<void>;
}

const MODE_FILTERS: { id: TeachingMode | 'all'; label: string }[] = [
  { id: 'all', label: 'Tất cả' },
  { id: 'theory', label: 'Lý thuyết' },
  { id: 'practice', label: 'Thực hành' },
  { id: 'mixed', label: 'Kết hợp' },
];

export default function PrebuiltPlansView({
  initialGrade = 10,
  initialTrack,
  savedPlans,
  communityPlans,
  communityLoading,
  communityError,
  currentUserUid,
  onRefreshCommunity,
  onOpenCommunityPlan,
  onDeleteCommunityPlan,
  onOpenPrebuiltPlan,
  onResetPrebuiltPlan,
  onOpenSgkLessonPdf,
  onUseInComposer,
  onExportPrebuiltWord,
  onExportPrebuiltPdf,
  onExportCommunityWord,
  onExportCommunityPdf,
}: PrebuiltPlansViewProps) {
  const [librarySection, setLibrarySection] = useState<'kntt' | 'community'>('kntt');
  const [selectedGrade, setSelectedGrade] = useState<LoadedSgkGrade>(initialGrade);
  const [selectedTrack, setSelectedTrack] = useState<SgkTrackKey>(
    initialGrade === 10 ? 'unified' : initialTrack === 'CS' ? 'CS' : 'ICT'
  );
  useEffect(() => {
    setSelectedGrade(initialGrade);
    setSelectedTrack(initialGrade === 10 ? 'unified' : initialTrack === 'CS' ? 'CS' : 'ICT');
  }, [initialGrade, initialTrack]);
  const [query, setQuery] = useState('');
  const [modeFilter, setModeFilter] = useState<TeachingMode | 'all'>('all');
  const [onlyEdited, setOnlyEdited] = useState(false);
  const [collapsedTopics, setCollapsedTopics] = useState<Record<string, boolean>>({});
  const [confirmResetId, setConfirmResetId] = useState<string | null>(null);
  const [exportingPdfId, setExportingPdfId] = useState<string | null>(null);

  // Community tab filters
  const [communityQuery, setCommunityQuery] = useState('');
  const [communityGrade, setCommunityGrade] = useState<'all' | 10 | 11 | 12>('all');
  const [communityOrigin, setCommunityOrigin] = useState<'all' | 'prebuilt' | 'new'>('all');
  const [confirmUnpubId, setConfirmUnpubId] = useState<string | null>(null);

  const handleExportPdf = async (lesson: SgkLessonEntry, plan: GeneratedLessonPlan) => {
    if (exportingPdfId) return;
    setExportingPdfId(lesson.id);
    try {
      await onExportPrebuiltPdf(lesson, plan);
    } finally {
      setExportingPdfId(null);
    }
  };

  const handleExportCommunityPdf = async (entry: PublicLessonPlanEntry) => {
    if (exportingPdfId) return;
    setExportingPdfId(entry.id);
    try {
      await onExportCommunityPdf(entry);
    } finally {
      setExportingPdfId(null);
    }
  };

  const filteredCommunity = useMemo(() => {
    const q = communityQuery.trim().toLowerCase();
    return communityPlans.filter((entry) => {
      if (communityGrade !== 'all' && entry.grade !== communityGrade) return false;
      if (communityOrigin === 'prebuilt' && !entry.isEditedFromPrebuilt) return false;
      if (communityOrigin === 'new' && entry.isEditedFromPrebuilt) return false;
      if (!q) return true;
      const hay = [
        entry.title,
        entry.topicName,
        entry.textbookSeries,
        entry.authorName,
        entry.summaryNote,
      ]
        .join(' ')
        .toLowerCase();
      return hay.includes(q);
    });
  }, [communityPlans, communityQuery, communityGrade, communityOrigin]);

  const formatShortDate = (iso: string) => {
    try {
      return new Intl.DateTimeFormat('vi-VN', {
        dateStyle: 'short',
      }).format(new Date(iso));
    } catch {
      return '';
    }
  };

  const activeDocId = getBookDocId(selectedGrade, selectedTrack);
  const gradeMeta = SGK_BOOK_META[activeDocId];
  const gradeBooks = useMemo(() => getBooksForGrade(selectedGrade), [selectedGrade]);
  const gradeTopics = useMemo(() => getSgkTopicsForBook(activeDocId), [activeDocId]);
  const gradeLessons = useMemo(() => getSgkLessonsForBook(activeDocId), [activeDocId]);

  const allPrebuilt = useMemo(() => getAllPrebuiltPlans(), []);
  const prebuiltById = useMemo(
    () => new Map(allPrebuilt.map((item) => [item.lesson.id, item.plan])),
    [allPrebuilt]
  );

  const customizedByLessonId = useMemo(() => {
    const map = new Map<string, SavedLessonPlan>();
    for (const saved of savedPlans) {
      if (saved.sourceLessonId && !map.has(saved.sourceLessonId)) {
        map.set(saved.sourceLessonId, saved);
      }
    }
    return map;
  }, [savedPlans]);

  const editedCountInGrade = useMemo(
    () => gradeLessons.filter((l) => customizedByLessonId.has(l.id)).length,
    [gradeLessons, customizedByLessonId]
  );

  const totalPeriodsInGrade = useMemo(
    () => gradeLessons.reduce((sum, l) => sum + l.periods, 0),
    [gradeLessons]
  );

  const groupedTopics = useMemo(() => {
    const base = query.trim()
      ? searchAllSgkLessons(
          query,
          selectedGrade,
          gradeLessons.length,
          selectedGrade === 10 ? undefined : selectedTrack
        )
      : gradeLessons;

    const matchedIds = new Set(
      base
        .filter((lesson) => {
          if (modeFilter !== 'all' && lesson.teachingMode !== modeFilter) return false;
          if (onlyEdited && !customizedByLessonId.has(lesson.id)) return false;
          return true;
        })
        .map((l) => l.id)
    );

    return gradeTopics
      .map((topic) => {
        const lessons = gradeLessons.filter(
          (l) => l.topicNumber === topic.number && matchedIds.has(l.id)
        );
        const totalPeriods = lessons.reduce((sum, l) => sum + l.periods, 0);
        const totalLt = lessons.reduce((sum, l) => sum + l.ltPeriods, 0);
        const totalTh = lessons.reduce((sum, l) => sum + l.thPeriods, 0);
        return { topic, lessons, totalPeriods, totalLt, totalTh };
      })
      .filter((group) => group.lessons.length > 0);
  }, [query, selectedGrade, selectedTrack, gradeLessons, gradeTopics, modeFilter, onlyEdited, customizedByLessonId]);

  const visibleCount = useMemo(
    () => groupedTopics.reduce((sum, g) => sum + g.lessons.length, 0),
    [groupedTopics]
  );

  const allCollapsed =
    groupedTopics.length > 0 &&
    groupedTopics.every((g) => collapsedTopics[`${activeDocId}-${g.topic.number}`]);

  const handleToggleTopic = (topicNumber: number) => {
    const key = `${activeDocId}-${topicNumber}`;
    setCollapsedTopics((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleToggleAll = () => {
    const next: Record<string, boolean> = { ...collapsedTopics };
    const targetState = !allCollapsed;
    for (const g of groupedTopics) {
      next[`${activeDocId}-${g.topic.number}`] = targetState;
    }
    setCollapsedTopics(next);
  };

  const getModeLabel = (mode: TeachingMode) => {
    if (mode === 'theory') return 'Lý thuyết';
    if (mode === 'practice') return 'Thực hành';
    return 'Kết hợp';
  };

  return (
    <div className="space-y-5">
      {/* Library Section Switcher: KNTT Ready-Made vs Community Public */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex rounded-2xl border border-[#E6D3C0] bg-white p-1 shadow-xs">
          <button
            type="button"
            onClick={() => setLibrarySection('kntt')}
            className={`inline-flex cursor-pointer items-center gap-2 rounded-xl px-4 py-2 text-xs font-bold transition-all sm:text-sm ${
              librarySection === 'kntt'
                ? 'bg-[#D96B38] text-white shadow-xs'
                : 'text-[#5C4D43] hover:bg-[#FFF5EA] hover:text-[#2D241E]'
            }`}
          >
            <FileCheck2 className="h-4 w-4" />
            <span>Giáo án sẵn KNTT ({TOTAL_PREBUILT_PLAN_COUNT})</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setLibrarySection('community');
              void onRefreshCommunity();
            }}
            className={`inline-flex cursor-pointer items-center gap-2 rounded-xl px-4 py-2 text-xs font-bold transition-all sm:text-sm ${
              librarySection === 'community'
                ? 'bg-[#D96B38] text-white shadow-xs'
                : 'text-[#5C4D43] hover:bg-[#FFF5EA] hover:text-[#2D241E]'
            }`}
          >
            <Globe className="h-4 w-4" />
            <span>Cộng đồng đóng góp</span>
            <span
              className={`rounded-md px-1.5 py-0.5 font-mono text-[11px] font-bold tabular-nums ${
                librarySection === 'community'
                  ? 'bg-white/20 text-white'
                  : 'bg-[#FDE6D2] text-[#9A4219]'
              }`}
            >
              {communityPlans.length}
            </span>
          </button>
        </div>

        {librarySection === 'community' && (
          <button
            type="button"
            disabled={communityLoading}
            onClick={() => void onRefreshCommunity()}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-[#E6D3C0] bg-white px-3.5 py-2 text-xs font-semibold text-[#5C4D43] hover:bg-[#FFF5EA] disabled:opacity-60"
          >
            <RefreshCw className={`h-3.5 w-3.5 text-[#D96B38] ${communityLoading ? 'animate-spin' : ''}`} />
            <span>Làm mới danh sách</span>
          </button>
        )}
      </div>

      {librarySection === 'community' ? (
        <section className="space-y-4">
          <div className="warm-card space-y-4 rounded-2xl p-5 sm:p-6">
            <div>
              <h1 className="font-display text-xl font-bold text-[#2D241E] sm:text-2xl">
                Giáo án cộng đồng đóng góp
              </h1>
              <p className="mt-1 text-sm text-[#5C4D43]">
                Tổng hợp các giáo án đã chỉnh sửa hoặc soạn mới được các tài khoản khác đăng công khai tham khảo. Thầy/cô có thể mở xem, chỉnh sửa thành bản riêng hoặc tải PDF/Word trực tiếp.
              </p>
            </div>

            <div className="flex flex-col gap-3 md:flex-row md:items-center">
              <div className="relative flex-1">
                <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#9B887A]" />
                <input
                  type="text"
                  value={communityQuery}
                  onChange={(e) => setCommunityQuery(e.target.value)}
                  placeholder="Tìm bài học, bộ sách, tên giáo viên chia sẻ..."
                  className="warm-input w-full rounded-xl py-2.5 pr-9 pl-10 text-sm"
                />
                {communityQuery && (
                  <button
                    type="button"
                    onClick={() => setCommunityQuery('')}
                    aria-label="Xoá từ khoá"
                    className="absolute top-1/2 right-2.5 -translate-y-1/2 cursor-pointer p-1 text-[#8A796E]"
                  >
                    <X className="h-4 w-4" />
                  </button>
                )}
              </div>

              <select
                value={communityGrade}
                onChange={(e) =>
                  setCommunityGrade(
                    e.target.value === 'all' ? 'all' : (Number(e.target.value) as 10 | 11 | 12)
                  )
                }
                aria-label="Lọc khối lớp"
                className="rounded-xl border border-[#E6D3C0] bg-[#FFF9F2] px-3 py-2.5 text-sm font-medium text-[#2D241E]"
              >
                <option value="all">Tất cả lớp (10–12)</option>
                <option value={10}>Lớp 10</option>
                <option value={11}>Lớp 11</option>
                <option value={12}>Lớp 12</option>
              </select>

              <select
                value={communityOrigin}
                onChange={(e) =>
                  setCommunityOrigin(e.target.value as 'all' | 'prebuilt' | 'new')
                }
                aria-label="Lọc nguồn giáo án"
                className="rounded-xl border border-[#E6D3C0] bg-[#FFF9F2] px-3 py-2.5 text-sm font-medium text-[#2D241E]"
              >
                <option value="all">Mọi nguồn</option>
                <option value="prebuilt">Sửa từ KNTT sẵn</option>
                <option value="new">Soạn mới</option>
              </select>
            </div>
          </div>

          {communityError && (
            <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs text-rose-800">
              {communityError}
            </div>
          )}

          {communityLoading && communityPlans.length === 0 ? (
            <div className="warm-card flex items-center justify-center gap-2.5 rounded-2xl py-14 text-sm text-[#7D6B5E]">
              <Loader2 className="h-5 w-5 animate-spin text-[#D96B38]" />
              <span>Đang tải giáo án cộng đồng...</span>
            </div>
          ) : filteredCommunity.length === 0 ? (
            <div className="warm-card flex flex-col items-center rounded-2xl px-6 py-12 text-center">
              <CommunityShareVector className="h-24 w-32" />
              <p className="mt-3 font-display text-base font-bold text-[#2D241E]">
                Chưa có giáo án công khai phù hợp
              </p>
              <p className="mt-1 max-w-md text-sm text-[#6B5A4E]">
                Khi giáo viên đăng nhập tài khoản, tạo hoặc chỉnh sửa giáo án và chọn{' '}
                <strong>Đăng công khai tham khảo</strong>, bài sẽ xuất hiện tại đây cho mọi người cùng xem.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {filteredCommunity.map((entry) => {
                const isMine = Boolean(currentUserUid && entry.authorUid === currentUserUid);
                const confirmingDelete = confirmUnpubId === entry.id;
                return (
                  <article
                    key={entry.id}
                    className="warm-card flex flex-col justify-between gap-3 rounded-2xl p-4 sm:p-5"
                  >
                    <div className="space-y-2">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="rounded-md bg-[#FFF3E6] px-2 py-0.5 font-mono text-[11px] font-bold text-[#9A4219]">
                          Lớp {entry.grade} · {entry.durationPeriods} tiết
                        </span>
                        <span
                          className={`rounded-md px-2 py-0.5 text-[11px] font-semibold ${
                            entry.isEditedFromPrebuilt
                              ? 'bg-amber-50 text-amber-900 ring-1 ring-amber-200'
                              : 'bg-emerald-50 text-emerald-900 ring-1 ring-emerald-200'
                          }`}
                        >
                          {entry.isEditedFromPrebuilt ? 'Sửa từ KNTT' : 'Soạn mới'}
                        </span>
                        <span className="rounded-md bg-[#F6EFE8] px-2 py-0.5 text-[11px] text-[#5C4D43]">
                          {entry.textbookSeries}
                        </span>
                      </div>

                      <h3 className="font-display text-[15px] font-bold leading-snug text-[#2D241E]">
                        {entry.title}
                      </h3>

                      {entry.topicName && (
                        <p className="line-clamp-1 text-xs text-[#6B5A4E]">
                          Chủ đề: {entry.topicName}
                        </p>
                      )}

                      {entry.summaryNote && (
                        <p className="rounded-xl bg-[#FFF9F2] px-3 py-2 text-xs leading-relaxed text-[#5C4D43] ring-1 ring-[#EFE2D5]">
                          {entry.summaryNote}
                        </p>
                      )}

                      <div className="flex items-center gap-2 pt-0.5 text-[11px] text-[#7D6B5E]">
                        <User className="h-3.5 w-3.5 text-[#D96B38]" />
                        <span className="font-semibold text-[#4A3D34]">
                          {entry.authorName}
                          {isMine ? ' (bạn)' : ''}
                        </span>
                        <span>·</span>
                        <span>{formatShortDate(entry.updatedAt)}</span>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#F1E4D7] pt-3">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => onOpenCommunityPlan(entry)}
                          className="warm-btn-primary inline-flex cursor-pointer items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-bold"
                        >
                          <FileText className="h-3.5 w-3.5" />
                          <span>Mở xem / Sửa</span>
                        </button>

                        <button
                          type="button"
                          disabled={exportingPdfId !== null}
                          onClick={() => void handleExportCommunityPdf(entry)}
                          className="inline-flex cursor-pointer items-center gap-1 rounded-xl border border-[#E0A98A] bg-[#FFF4EA] px-2.5 py-1.5 text-xs font-bold text-[#9A4219] hover:bg-[#FDE6D2]/80 disabled:opacity-60"
                        >
                          {exportingPdfId === entry.id ? (
                            <Loader2 className="h-3.5 w-3.5 animate-spin text-[#D96B38]" />
                          ) : (
                            <FileDown className="h-3.5 w-3.5 text-[#D96B38]" />
                          )}
                          <span>PDF</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => onExportCommunityWord(entry)}
                          title="Tải file Word (.doc)"
                          className="inline-flex cursor-pointer items-center justify-center rounded-xl border border-[#E6D6C5] bg-white p-1.5 text-[#5C4D43] hover:bg-[#FFF9F2]"
                        >
                          <Download className="h-3.5 w-3.5" />
                        </button>
                      </div>

                      {isMine && (
                        confirmingDelete ? (
                          <div className="flex items-center gap-1">
                            <button
                              type="button"
                              onClick={async () => {
                                await onDeleteCommunityPlan(entry.id);
                                setConfirmUnpubId(null);
                              }}
                              className="cursor-pointer rounded-lg bg-rose-600 px-2.5 py-1 text-[11px] font-bold text-white"
                            >
                              Xác nhận gỡ
                            </button>
                            <button
                              type="button"
                              onClick={() => setConfirmUnpubId(null)}
                              className="cursor-pointer rounded-lg border border-[#E6D3C0] px-2 py-1 text-[11px] text-[#5C4D43]"
                            >
                              Huỷ
                            </button>
                          </div>
                        ) : (
                          <button
                            type="button"
                            onClick={() => setConfirmUnpubId(entry.id)}
                            title="Gỡ khỏi mục công khai"
                            className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-rose-200 bg-rose-50/70 px-2 py-1 text-[11px] font-semibold text-rose-700 hover:bg-rose-100"
                          >
                            <Trash2 className="h-3 w-3" />
                            <span>Gỡ</span>
                          </button>
                        )
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>
      ) : (
      <>
      {/* Warm Illustrated Header & Grade Switch */}
      <section className="warm-card overflow-hidden rounded-2xl">
        <div className="grid grid-cols-1 items-stretch lg:grid-cols-12">
          <div className="flex flex-col justify-between gap-4 p-5 sm:p-6 lg:col-span-8">
            <div>
              <h1 className="font-display text-xl font-bold text-[#2D241E] sm:text-2xl">
                Kho giáo án soạn sẵn THPT
              </h1>
              <p className="mt-1 text-sm leading-relaxed text-[#5C4D43]">
                Đã cập nhật sẵn <strong>5 cuốn sách Kết nối tri thức</strong> ({TOTAL_PREBUILT_PLAN_COUNT} giáo án chuẩn CV 5512, gắn mã NLS NC1). <strong>Lớp 10</strong> học chung không chia định hướng; <strong>Lớp 11 &amp; 12</strong> tách riêng <strong>Tin học ứng dụng (ICT)</strong> và <strong>Khoa học máy tính (CS)</strong>.
              </p>
            </div>

            <div className="space-y-2.5">
              {/* Grade Selector */}
              <div className="flex flex-wrap gap-2">
                {([10, 11, 12] as LoadedSgkGrade[]).map((g) => {
                  const active = selectedGrade === g;
                  const books = getBooksForGrade(g);
                  const badge =
                    g === 10
                      ? `${books[0].lessonCount} bài`
                      : `ICT (${books[0].lessonCount}) · CS (${books[1].lessonCount})`;
                  return (
                    <button
                      key={g}
                      type="button"
                      onClick={() => {
                        setSelectedGrade(g);
                        setSelectedTrack(g === 10 ? 'unified' : selectedTrack === 'CS' ? 'CS' : 'ICT');
                        setOnlyEdited(false);
                        setConfirmResetId(null);
                      }}
                      className={`inline-flex cursor-pointer items-center gap-2 rounded-xl border px-3.5 py-2 text-sm font-semibold transition-all ${
                        active
                          ? 'border-[#D96B38] bg-[#D96B38] text-white shadow-sm'
                          : 'border-[#E6D6C5] bg-[#FFF9F2] text-[#5C4D43] hover:border-[#D96B38]/50 hover:bg-[#FDE6D2]/45 hover:text-[#2D241E]'
                      }`}
                    >
                      <span>Lớp {g}</span>
                      <span
                        className={`rounded-md px-1.5 py-0.5 font-mono text-[10px] font-bold tabular-nums ${
                          active ? 'bg-white/20 text-white' : 'bg-[#EFE2D5] text-[#5C4D43]'
                        }`}
                      >
                        {badge}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Track Selector — ONLY for Grades 11 & 12 (Grade 10 is unified!) */}
              {selectedGrade !== 10 ? (
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-[11px] font-semibold text-[#7D6B5E]">
                    Định hướng lớp {selectedGrade}:
                  </span>
                  {gradeBooks.map((book) => {
                    const isTrackActive = book.track === selectedTrack;
                    return (
                      <button
                        key={book.docId}
                        type="button"
                        onClick={() => {
                          setSelectedTrack(book.track);
                          setOnlyEdited(false);
                          setConfirmResetId(null);
                        }}
                        className={`inline-flex cursor-pointer items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-bold transition-all ${
                          isTrackActive
                            ? book.track === 'CS'
                              ? 'border-[#2B5D9E] bg-[#2B5D9E] text-white shadow-xs'
                              : 'border-[#3E7051] bg-[#3E7051] text-white shadow-xs'
                            : 'border-[#E6D6C5] bg-white text-[#5C4D43] hover:bg-[#FFF9F2]'
                        }`}
                      >
                        <span>
                          {book.track === 'CS' ? 'Khoa học máy tính (CS)' : 'Tin học ứng dụng (ICT)'}
                        </span>
                        <span
                          className={`rounded px-1.5 py-0.5 font-mono text-[10px] tabular-nums ${
                            isTrackActive ? 'bg-white/20 text-white' : 'bg-[#F3E8DC] text-[#5C4D43]'
                          }`}
                        >
                          {book.lessonCount}
                        </span>
                      </button>
                    );
                  })}
                </div>
              ) : (
                <p className="text-[11px] font-medium text-[#7D6B5E]">
                  Lớp 10 học theo chương trình chung — không chia định hướng ICT / CS.
                </p>
              )}
            </div>
          </div>

          <div className="relative hidden min-h-[160px] bg-[#FFF4E8] lg:col-span-4 lg:block">
            <img
              src={bannerPrebuiltLibraryImg}
              alt="Minh họa kệ sách giáo khoa và giáo án soạn sẵn"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover"
            />
          </div>
        </div>

        {/* Grade Summary Strip + Filter Bar */}
        <div className="border-t border-[#F0E3D6] px-5 pb-5 pt-3.5 sm:px-6">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-[#6B5A4E]">
            <span className="font-semibold text-[#2D241E]">{gradeMeta.fullLabel}</span>
            <span className="font-mono tabular-nums">
              {gradeMeta.topicCount} chủ đề · {gradeMeta.lessonCount} bài · {totalPeriodsInGrade} tiết
            </span>
            {gradeMeta.isPreviewPdf && gradeMeta.previewSummary && (
              <span className="rounded-md bg-amber-100 px-2 py-0.5 font-medium text-amber-900">
                {gradeMeta.previewSummary}
              </span>
            )}
          </div>

          {/* Filter Bar */}
          <div className="mt-3.5 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div className="relative flex-1 md:max-w-md">
            <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#9B887A]" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={`Tìm nhanh bài học lớp ${selectedGrade} (vd: Bài 7, HTML, AI, SQL)...`}
              className="warm-input w-full rounded-xl py-2.5 pr-9 pl-10 text-sm"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Xoá từ khoá"
                className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded-lg p-1 text-[#8A796E] hover:bg-[#FDE6D2]/60 hover:text-[#2D241E] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="flex rounded-xl border border-[#E9D9C8] bg-[#FFF9F2] p-0.5">
              {MODE_FILTERS.map((f) => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setModeFilter(f.id)}
                  className={`rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                    modeFilter === f.id
                      ? 'bg-white text-[#B64E20] shadow-sm font-semibold'
                      : 'text-[#6B5A4E] hover:text-[#2D241E]'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => setOnlyEdited((v) => !v)}
              className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                onlyEdited
                  ? 'border-[#D96B38] bg-[#FDE6D2] text-[#9E4116]'
                  : 'border-[#E9D9C8] bg-white text-[#5C4D43] hover:bg-[#FFF9F2]'
              }`}
            >
              <FileCheck2 className="h-3.5 w-3.5" />
              <span>Đã sửa ({editedCountInGrade})</span>
            </button>

            {groupedTopics.length > 0 && (
              <button
                type="button"
                onClick={handleToggleAll}
                className="rounded-xl border border-[#E9D9C8] bg-white px-3 py-1.5 text-xs font-medium text-[#5C4D43] transition-colors hover:bg-[#FFF9F2] cursor-pointer"
              >
                {allCollapsed ? 'Mở tất cả' : 'Thu gọn'}
              </button>
            )}
          </div>
        </div>
        </div>
      </section>

      {/* Topic-Grouped Lesson Cards */}
      {groupedTopics.length === 0 ? (
        <div className="warm-card rounded-2xl p-10 text-center">
          <FileText className="mx-auto h-10 w-10 text-[#CBB5A2]" />
          <p className="mt-3 text-sm font-semibold text-[#2D241E]">
            Không tìm thấy giáo án phù hợp
          </p>
          <p className="mt-1 text-xs text-[#6B5A4E]">
            Thử xoá bộ lọc hoặc nhập từ khoá khác ngắn gọn hơn.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setModeFilter('all');
              setOnlyEdited(false);
            }}
            className="mt-4 rounded-xl border border-[#E6D6C5] bg-[#FFF9F2] px-4 py-2 text-xs font-semibold text-[#B64E20] hover:bg-[#FDE6D2]/60 cursor-pointer"
          >
            Xoá bộ lọc
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="flex items-center justify-between px-1 text-xs text-[#6B5A4E]">
            <span>
              Hiển thị <strong className="text-[#2D241E]">{visibleCount}</strong> / {gradeLessons.length} bài học thuộc{' '}
              <strong className="text-[#2D241E]">{groupedTopics.length}</strong> chủ đề
            </span>
          </div>

          {groupedTopics.map(({ topic, lessons, totalPeriods, totalLt, totalTh }) => {
            const key = `${activeDocId}-${topic.number}`;
            const isCollapsed = !!collapsedTopics[key] && !query.trim();

            return (
              <section key={key} className="warm-card overflow-hidden rounded-2xl">
                <button
                  type="button"
                  onClick={() => handleToggleTopic(topic.number)}
                  className="flex w-full items-center justify-between gap-3 bg-[#FFF8F0] px-5 py-3.5 text-left transition-colors hover:bg-[#FDE6D2]/40 cursor-pointer"
                >
                  <div className="min-w-0 flex-1">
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
                    {isCollapsed ? (
                      <ChevronRight className="h-4 w-4 text-[#8A796E]" />
                    ) : (
                      <ChevronDown className="h-4 w-4 text-[#8A796E]" />
                    )}
                  </div>
                </button>

                {!isCollapsed && (
                  <div className="grid grid-cols-1 gap-3 border-t border-[#F2E5D8] p-4 md:grid-cols-2 xl:grid-cols-3">
                    {lessons.map((lesson) => {
                      const edited = customizedByLessonId.get(lesson.id);
                      const planToExport = edited?.plan ?? prebuiltById.get(lesson.id);
                      const isOnlyToc = lesson.pdfAvailable === false;
                      const isPartialPdf = Boolean(lesson.pdfNote && lesson.pdfAvailable !== false);

                      return (
                        <article
                          key={lesson.id}
                          className="flex flex-col justify-between rounded-xl border border-[#EFE2D5] bg-white p-4 transition-all hover:border-[#D96B38]/45 hover:shadow-[0_6px_18px_rgba(180,100,40,0.08)]"
                        >
                          <div>
                            <div className="flex flex-wrap items-center justify-between gap-1.5">
                              <div className="flex flex-wrap items-center gap-1.5">
                                <span className="rounded-md bg-[#FFF3E6] px-2 py-0.5 font-mono text-[11px] font-bold text-[#B64E20]">
                                  {lesson.shortCode}
                                </span>
                                <span className="rounded-md bg-[#F7F1EB] px-2 py-0.5 text-[11px] font-medium text-[#5C4D43]">
                                  {getModeLabel(lesson.teachingMode)}
                                </span>
                                {edited && (
                                  <span className="rounded-md bg-emerald-50 px-2 py-0.5 text-[11px] font-semibold text-emerald-800 ring-1 ring-emerald-200">
                                    Đã sửa
                                  </span>
                                )}
                                {isOnlyToc && (
                                  <span className="rounded-md bg-amber-50 px-2 py-0.5 text-[11px] font-medium text-amber-800 ring-1 ring-amber-200">
                                    Theo Mục lục
                                  </span>
                                )}
                                {isPartialPdf && (
                                  <span className="rounded-md bg-amber-50 px-2 py-0.5 text-[11px] font-medium text-amber-800 ring-1 ring-amber-200">
                                    Ảnh đến tr.{gradeMeta.maxPrintedPageInPdf}
                                  </span>
                                )}
                              </div>
                              <span className="font-mono text-[11px] text-[#7D6B5E] tabular-nums">
                                tr.{lesson.printedPageStart}–{lesson.printedPageEnd}
                              </span>
                            </div>

                            <h3 className="mt-2.5 text-[15px] leading-snug font-semibold text-[#2D241E]">
                              {lesson.title}
                            </h3>

                            <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[#6B5A4E]">
                              {lesson.objectives[0]}
                            </p>

                            <div className="mt-2.5 flex flex-wrap items-center gap-1.5 text-[11px] text-[#6B5A4E]">
                              <span className="font-mono font-semibold text-[#5C4D43] tabular-nums">
                                {lesson.periods} tiết ({formatPeriodBreakdown(lesson)})
                              </span>
                              <span aria-hidden="true">·</span>
                              <div className="flex flex-wrap gap-1">
                                {lesson.nlsCodes.slice(0, 3).map((code) => (
                                  <span
                                    key={code}
                                    className="rounded bg-[#FFF6EB] px-1.5 py-0.5 font-mono text-[10px] font-semibold text-[#9E4116] ring-1 ring-[#F2DFCB]"
                                  >
                                    {code}
                                  </span>
                                ))}
                                {lesson.nlsCodes.length > 3 && (
                                  <span className="font-mono text-[10px] text-[#8A796E]">
                                    +{lesson.nlsCodes.length - 3}
                                  </span>
                                )}
                              </div>
                            </div>
                          </div>

                          <div className="mt-3.5 border-t border-[#F4E9DE] pt-3">
                            {confirmResetId === lesson.id ? (
                              <div className="flex items-center justify-between gap-2 text-xs">
                                <span className="font-medium text-rose-700">Khôi phục bản gốc?</span>
                                <div className="flex gap-1.5">
                                  <button
                                    type="button"
                                    onClick={() => setConfirmResetId(null)}
                                    className="rounded-lg border border-[#E6D6C5] px-2.5 py-1 font-medium text-[#5C4D43] hover:bg-[#FFF9F2] cursor-pointer"
                                  >
                                    Huỷ
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => {
                                      onResetPrebuiltPlan(lesson.id);
                                      setConfirmResetId(null);
                                    }}
                                    className="rounded-lg bg-rose-600 px-2.5 py-1 font-semibold text-white hover:bg-rose-700 cursor-pointer"
                                  >
                                    Đồng ý
                                  </button>
                                </div>
                              </div>
                            ) : (
                              <div className="flex flex-wrap items-center gap-1.5">
                                <button
                                  type="button"
                                  onClick={() => onOpenPrebuiltPlan(lesson)}
                                  className="warm-btn-primary inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold whitespace-nowrap cursor-pointer"
                                >
                                  <FileText className="h-3.5 w-3.5" />
                                  <span>{edited ? 'Mở bản đã sửa' : 'Mở giáo án'}</span>
                                </button>

                                <button
                                  type="button"
                                  onClick={() => onOpenSgkLessonPdf(lesson)}
                                  title={
                                    isOnlyToc
                                      ? 'Mở ảnh Mục lục SGK (ảnh tr.6)'
                                      : `Mở ảnh SGK trang in ${lesson.printedPageStart} (ảnh tr.${lesson.pdfPageStart})`
                                  }
                                  className="inline-flex items-center gap-1 rounded-lg border border-[#E6D6C5] bg-[#FFF9F2] px-2.5 py-1.5 text-xs font-medium text-[#5C4D43] transition-colors hover:bg-[#FDE6D2]/60 hover:text-[#2D241E] cursor-pointer"
                                >
                                  <BookOpen className="h-3.5 w-3.5 text-[#D96B38]" />
                                  <span>{isOnlyToc ? 'Mục lục' : 'Ảnh SGK'}</span>
                                </button>

                                <button
                                  type="button"
                                  onClick={() => onUseInComposer(lesson)}
                                  title="Đưa bài này sang mục Soạn giáo án AI để tuỳ biến"
                                  className="inline-flex items-center justify-center rounded-lg border border-[#E6D6C5] bg-white p-1.5 text-[#B64E20] transition-colors hover:bg-[#FDE6D2]/50 cursor-pointer"
                                >
                                  <Sparkles className="h-3.5 w-3.5" />
                                </button>

                                {planToExport && (
                                  <>
                                    <button
                                      type="button"
                                      onClick={() => void handleExportPdf(lesson, planToExport)}
                                      disabled={exportingPdfId !== null}
                                      title="Tải xuống file PDF (.pdf)"
                                      className="inline-flex items-center gap-1 rounded-lg border border-[#E0A98A] bg-[#FFF4EA] px-2 py-1.5 text-[11px] font-bold text-[#9A4219] transition-colors hover:border-[#D96B38] hover:bg-[#FDE6D2]/80 disabled:cursor-wait disabled:opacity-60 cursor-pointer"
                                    >
                                      {exportingPdfId === lesson.id ? (
                                        <Loader2 className="h-3.5 w-3.5 animate-spin text-[#D96B38]" />
                                      ) : (
                                        <FileDown className="h-3.5 w-3.5 text-[#D96B38]" />
                                      )}
                                      <span>PDF</span>
                                    </button>

                                    <button
                                      type="button"
                                      onClick={() => onExportPrebuiltWord(lesson, planToExport)}
                                      title="Tải xuống file Word (.doc)"
                                      className="inline-flex items-center justify-center rounded-lg border border-[#E6D6C5] bg-white p-1.5 text-[#5C4D43] transition-colors hover:bg-[#FFF9F2] hover:text-[#2D241E] cursor-pointer"
                                    >
                                      <Download className="h-3.5 w-3.5" />
                                    </button>
                                  </>
                                )}

                                {edited && (
                                  <button
                                    type="button"
                                    onClick={() => setConfirmResetId(lesson.id)}
                                    title="Khôi phục giáo án gốc"
                                    className="inline-flex items-center justify-center rounded-lg border border-rose-200 bg-rose-50/70 p-1.5 text-rose-700 transition-colors hover:bg-rose-100 cursor-pointer"
                                  >
                                    <RotateCcw className="h-3.5 w-3.5" />
                                  </button>
                                )}
                              </div>
                            )}
                          </div>
                        </article>
                      );
                    })}
                  </div>
                )}
              </section>
            );
          })}
        </div>
      )}
      </>
      )}
    </div>
  );
}
