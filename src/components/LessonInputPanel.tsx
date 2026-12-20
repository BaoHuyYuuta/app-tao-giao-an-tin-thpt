import { useMemo } from 'react';
import {
  BookOpen,
  CheckCircle2,
  ClipboardList,
  Compass,
  Cpu,
  HelpCircle,
  Laptop,
  Layers,
  Minus,
  Paperclip,
  Plus,
  SlidersHorizontal,
  Wrench,
} from 'lucide-react';
import { getTopicsForGradeAndTrack } from '../data/curriculumCatalog.ts';
import type { SgkLessonEntry } from '../data/sgk10KnttData.ts';
import { formatPeriodBreakdown } from '../data/sgkCatalog.ts';
import type {
  HighSchoolTrack,
  LessonPlanInput,
  QuestionStyle,
  TeachingMode,
  TeachingStyle,
  TextbookSeries,
} from '../types/lessonPlan.ts';

interface LessonInputPanelProps {
  input: LessonPlanInput;
  onChange: (next: LessonPlanInput) => void;
  matchedSgkLesson?: SgkLessonEntry | null;
  onOpenSgkLessonPdf?: (lesson: SgkLessonEntry) => void;
  onOpenPrebuiltLesson?: (lesson: SgkLessonEntry) => void;
  onChangeLesson?: () => void;
}

const GRADES = [10, 11, 12];
const PERIOD_CHIPS = [1, 2, 3, 4];
const QUESTION_CHIPS = [0, 3, 5, 10];
const EXERCISE_CHIPS = [0, 1, 2, 3, 5];

const TEXTBOOK_SERIES: TextbookSeries[] = [
  'Kết nối tri thức với cuộc sống',
  'Cánh diều',
  'Chân trời sáng tạo',
  'Khác',
];

export default function LessonInputPanel({
  input,
  onChange,
  matchedSgkLesson = null,
  onOpenSgkLessonPdf,
  onOpenPrebuiltLesson,
  onChangeLesson,
}: LessonInputPanelProps) {
  const isKntt = input.textbookSeries === 'Kết nối tri thức với cuộc sống';

  const availableTopics = useMemo(
    () => getTopicsForGradeAndTrack(input.grade, input.track),
    [input.grade, input.track]
  );

  const activeTopicMatch = useMemo(
    () =>
      availableTopics.find(
        (t) =>
          t.subTopicTitle === input.topicName ||
          `${t.topicCode}. ${t.topicName}` === input.topicName
      ),
    [availableTopics, input.topicName]
  );

  const handleGradeChange = (newGrade: number) => {
    onChange({
      ...input,
      grade: newGrade,
      selectedNlsCodes: [],
    });
  };

  const adjustPeriods = (delta: number) => {
    const next = Math.max(1, Math.min(8, input.durationPeriods + delta));
    onChange({ ...input, durationPeriods: next });
  };

  const adjustQuestions = (delta: number) => {
    const next = Math.max(0, Math.min(20, input.questionCount + delta));
    onChange({ ...input, questionCount: next });
  };

  const adjustExercises = (delta: number) => {
    const next = Math.max(0, Math.min(10, input.exerciseCount + delta));
    onChange({ ...input, exerciseCount: next });
  };

  const trackOptions: {
    value: HighSchoolTrack;
    label: string;
    icon: typeof Compass;
  }[] = [
    { value: 'chung', label: 'Phần chung', icon: Compass },
    { value: 'ICT', label: 'Ứng dụng (ICT)', icon: Laptop },
    { value: 'CS', label: 'Khoa học MT (CS)', icon: Cpu },
  ];

  const teachingModeOptions: {
    value: TeachingMode;
    label: string;
    hint: string;
    icon: typeof BookOpen;
  }[] = [
    { value: 'theory', label: 'Lý thuyết', hint: 'Trọng tâm khám phá kiến thức', icon: BookOpen },
    { value: 'practice', label: 'Thực hành', hint: 'Ưu tiên thao tác phòng máy', icon: Wrench },
    { value: 'mixed', label: 'Kết hợp LT + TH', hint: 'Linh hoạt cả hai phần', icon: Layers },
  ];

  const teachingStyleOptions: {
    value: TeachingStyle;
    label: string;
    hint: string;
  }[] = [
    {
      value: 'linh-hoat',
      label: 'Linh hoạt, thực tế',
      hint: 'Giữ tinh thần CV 5512, ưu tiên ý tưởng giáo viên',
    },
    {
      value: 'chuan-muc',
      label: 'Bám sát CV 5512',
      hint: 'Cấu trúc 4 hoạt động chuẩn mực đầy đủ',
    },
  ];

  const questionStyleOptions: { value: QuestionStyle; label: string }[] = [
    { value: 'trac-nghiem', label: 'Trắc nghiệm' },
    { value: 'tu-luan', label: 'Tự luận' },
    { value: 'ket-hop', label: 'Kết hợp' },
  ];

  return (
    <section className="warm-card space-y-6 rounded-2xl p-5 sm:p-6">
      {/* Compact Source Banner */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#EFE0D0] bg-[#FFF8F0] px-4 py-3">
        <div className="flex items-start gap-2.5 text-xs">
          {matchedSgkLesson ? (
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
          ) : (
            <Paperclip className="mt-0.5 h-4 w-4 shrink-0 text-[#D96B38]" />
          )}
          <div>
            <p className="font-bold text-[#2D241E]">
              {matchedSgkLesson
                ? `${matchedSgkLesson.fullTitle} (KNTT Lớp ${matchedSgkLesson.grade})`
                : `${input.lessonTitle || 'Bài học tự nhập'} (${input.textbookSeries})`}
            </p>
            <p className="mt-0.5 text-[11px] text-[#6B5A4E]">
              {matchedSgkLesson
                ? `In tr.${matchedSgkLesson.printedPageStart}–${matchedSgkLesson.printedPageEnd} · ${matchedSgkLesson.periods} tiết (${formatPeriodBreakdown(matchedSgkLesson)}) · NC1: ${matchedSgkLesson.nlsCodes.join(', ')}`
                : input.attachments.length > 0
                  ? `Đã đính kèm ${input.attachments.length} trang ảnh/PDF SGK để AI tham khảo`
                  : 'Soạn mới theo thông tin bạn chỉnh bên dưới'}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {matchedSgkLesson && onOpenSgkLessonPdf && (
            <button
              type="button"
              onClick={() => onOpenSgkLessonPdf(matchedSgkLesson)}
              className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-[#E6CEB8] bg-white px-2.5 py-1 text-[11px] font-semibold text-[#5C4D43] hover:bg-[#FFF4E8]"
            >
              <BookOpen className="h-3 w-3 text-[#D96B38]" />
              <span>Xem SGK</span>
            </button>
          )}
          {matchedSgkLesson && onOpenPrebuiltLesson && (
            <button
              type="button"
              onClick={() => onOpenPrebuiltLesson(matchedSgkLesson)}
              className="inline-flex cursor-pointer items-center gap-1 rounded-lg bg-[#D96B38] px-2.5 py-1 text-[11px] font-semibold text-white hover:bg-[#C25C2C]"
            >
              <span>Mở bản sẵn</span>
            </button>
          )}
          {onChangeLesson && (
            <button
              type="button"
              onClick={onChangeLesson}
              className="cursor-pointer rounded-lg border border-[#E6CEB8] bg-white px-2.5 py-1 text-[11px] font-semibold text-[#9A4219] hover:bg-[#FDE6D2]/60"
            >
              Đổi bài
            </button>
          )}
        </div>
      </div>

      {/* 1. Thông tin cơ bản */}
      <div className="space-y-4">
        <h2 className="font-display text-sm font-bold text-[#2D241E]">
          Thông tin bài dạy
        </h2>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-12">
          <div className="sm:col-span-7">
            <label className="mb-1.5 block text-sm font-medium text-[#2D241E]">
              Tên bài học <span className="text-[#D96B38]">*</span>
            </label>
            <input
              type="text"
              value={input.lessonTitle}
              onChange={(e) => onChange({ ...input, lessonTitle: e.target.value })}
              placeholder="Nhập tên bài học..."
              className="w-full rounded-xl border border-[#E6D3C0] bg-[#FFF9F2]/60 px-3.5 py-2.5 text-sm font-medium text-[#2D241E] placeholder:text-[#9A897E] focus:border-[#D96B38] focus:bg-white focus:outline-none"
            />
          </div>

          <div className="sm:col-span-5">
            <label className="mb-1.5 block text-sm font-medium text-[#2D241E]">Chủ đề</label>
            <input
              type="text"
              value={input.topicName}
              onChange={(e) => onChange({ ...input, topicName: e.target.value })}
              placeholder="VD: Chủ đề 4. HTML & CSS"
              className="w-full rounded-xl border border-[#E6D3C0] bg-[#FFF9F2]/60 px-3.5 py-2.5 text-sm text-[#2D241E] placeholder:text-[#9A897E] focus:border-[#D96B38] focus:bg-white focus:outline-none"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-sm font-medium text-[#2D241E]">Lớp</label>
            <div className="grid grid-cols-3 gap-2">
              {GRADES.map((g) => {
                const active = input.grade === g;
                return (
                  <button
                    key={g}
                    type="button"
                    onClick={() => handleGradeChange(g)}
                    className={`flex h-10 cursor-pointer items-center justify-center rounded-xl border text-sm font-semibold tabular-nums transition-all ${
                      active
                        ? 'border-[#D96B38] bg-[#D96B38] text-white shadow-xs'
                        : 'border-[#E6D3C0] bg-[#FFF9F2]/60 text-[#5C4D43] hover:border-[#D96B38]/50 hover:bg-white'
                    }`}
                  >
                    Lớp {g}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-sm font-medium text-[#2D241E]">
              Số tiết <span className="font-normal text-[#8A796E]">(sẽ chia rõ từng tiết)</span>
            </label>
            <div className="flex flex-wrap items-center gap-2">
              <div className="inline-flex items-center overflow-hidden rounded-xl border border-[#E6D3C0] bg-[#FFF9F2]/60">
                <button
                  type="button"
                  onClick={() => adjustPeriods(-1)}
                  disabled={input.durationPeriods <= 1}
                  aria-label="Giảm 1 tiết"
                  className="flex h-10 w-9 cursor-pointer items-center justify-center text-[#5C4D43] hover:bg-[#FDE6D2]/60 disabled:opacity-40"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <span className="min-w-[58px] text-center font-mono text-sm font-bold tabular-nums text-[#2D241E]">
                  {input.durationPeriods} tiết
                </span>
                <button
                  type="button"
                  onClick={() => adjustPeriods(1)}
                  disabled={input.durationPeriods >= 8}
                  aria-label="Tăng 1 tiết"
                  className="flex h-10 w-9 cursor-pointer items-center justify-center text-[#5C4D43] hover:bg-[#FDE6D2]/60 disabled:opacity-40"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>
              <div className="flex gap-1">
                {PERIOD_CHIPS.map((p) => (
                  <button
                    key={p}
                    type="button"
                    onClick={() => onChange({ ...input, durationPeriods: p })}
                    className={`h-10 cursor-pointer rounded-xl px-2.5 text-xs font-semibold tabular-nums transition-colors ${
                      input.durationPeriods === p
                        ? 'bg-[#FDE6D2] text-[#B64E20]'
                        : 'bg-[#F5E8DC]/70 text-[#5C4D43] hover:bg-[#FDE6D2]/70'
                    }`}
                  >
                    {p}t
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-12">
          <div className="sm:col-span-5">
            <label className="mb-1.5 block text-sm font-medium text-[#2D241E]">Bộ SGK</label>
            <select
              value={input.textbookSeries}
              onChange={(e) =>
                onChange({ ...input, textbookSeries: e.target.value as TextbookSeries })
              }
              className="h-10 w-full rounded-xl border border-[#E6D3C0] bg-[#FFF9F2]/60 px-3 text-sm font-medium text-[#2D241E] focus:border-[#D96B38] focus:bg-white focus:outline-none"
            >
              {TEXTBOOK_SERIES.map((series) => (
                <option key={series} value={series}>
                  {series === 'Kết nối tri thức với cuộc sống'
                    ? 'Kết nối tri thức (có sẵn)'
                    : `${series} (tự chụp ảnh)`}
                </option>
              ))}
            </select>
          </div>

          <div className="sm:col-span-7">
            <label className="mb-1.5 block text-sm font-medium text-[#2D241E]">
              Định hướng THPT
            </label>
            <div className="grid grid-cols-3 gap-2">
              {trackOptions.map((opt) => {
                const Icon = opt.icon;
                const active = input.track === opt.value;
                return (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => onChange({ ...input, track: opt.value })}
                    className={`flex h-10 cursor-pointer items-center justify-center gap-1.5 rounded-xl border px-2 text-xs font-semibold whitespace-nowrap transition-all ${
                      active
                        ? 'border-[#D96B38] bg-[#FFF1E4] text-[#9A4219]'
                        : 'border-[#E6D3C0] bg-[#FFF9F2]/60 text-[#5C4D43] hover:bg-white'
                    }`}
                  >
                    <Icon
                      className={`h-3.5 w-3.5 shrink-0 ${active ? 'text-[#D96B38]' : 'text-[#8A796E]'}`}
                    />
                    <span className="truncate">{opt.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {activeTopicMatch && (
          <div className="rounded-xl bg-[#FFF6EC] px-3.5 py-2.5 text-xs text-[#5C4D43]">
            <span className="font-semibold text-[#2D241E]">
              YCCĐ tham chiếu ({activeTopicMatch.topicCode}):{' '}
            </span>
            {activeTopicMatch.yccd.slice(0, 2).join(' ')}
          </div>
        )}
      </div>

      <div className="border-t border-[#F1E4D7]" />

      {/* 2. Hình thức học, Câu hỏi & Bài tập tách riêng */}
      <div className="space-y-4">
        <h2 className="font-display text-sm font-bold text-[#2D241E]">
          Hình thức học, số lượng câu hỏi &amp; bài tập
        </h2>

        <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
          {teachingModeOptions.map((opt) => {
            const Icon = opt.icon;
            const active = input.teachingMode === opt.value;
            return (
              <button
                key={opt.value}
                type="button"
                onClick={() => onChange({ ...input, teachingMode: opt.value })}
                className={`flex cursor-pointer items-start gap-2.5 rounded-xl border p-3 text-left transition-all ${
                  active
                    ? 'border-[#D96B38] bg-[#FFF1E4] text-[#9A4219]'
                    : 'border-[#E6D3C0] bg-[#FFF9F2]/60 text-[#5C4D43] hover:bg-white'
                }`}
              >
                <Icon
                  className={`mt-0.5 h-4 w-4 shrink-0 ${active ? 'text-[#D96B38]' : 'text-[#8A796E]'}`}
                />
                <div className="min-w-0">
                  <p className="text-xs font-bold">{opt.label}</p>
                  <p className="mt-0.5 text-[11px] leading-snug text-[#8A796E]">{opt.hint}</p>
                </div>
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
          {/* Câu hỏi */}
          <div className="space-y-3 rounded-2xl border border-[#EFE2D5] bg-[#FFF9F2] p-4">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#FDE6D2] text-[#D96B38]">
                  <HelpCircle className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-[#2D241E]">Số câu hỏi</p>
                  <p className="text-[11px] text-[#8A796E]">Thảo luận / kiểm tra nhanh</p>
                </div>
              </div>
              <span className="font-mono text-sm font-bold tabular-nums text-[#B64E20]">
                {input.questionCount}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <div className="inline-flex items-center overflow-hidden rounded-xl border border-[#E6D3C0] bg-white">
                <button
                  type="button"
                  onClick={() => adjustQuestions(-1)}
                  disabled={input.questionCount <= 0}
                  aria-label="Giảm 1 câu hỏi"
                  className="flex h-9 w-8 cursor-pointer items-center justify-center text-[#5C4D43] hover:bg-[#FDE6D2]/60 disabled:opacity-40"
                >
                  <Minus className="h-3.5 w-3.5" />
                </button>
                <span className="min-w-[44px] text-center font-mono text-xs font-bold tabular-nums text-[#2D241E]">
                  {input.questionCount} câu
                </span>
                <button
                  type="button"
                  onClick={() => adjustQuestions(1)}
                  disabled={input.questionCount >= 20}
                  aria-label="Tăng 1 câu hỏi"
                  className="flex h-9 w-8 cursor-pointer items-center justify-center text-[#5C4D43] hover:bg-[#FDE6D2]/60 disabled:opacity-40"
                >
                  <Plus className="h-3.5 w-3.5" />
                </button>
              </div>
              <div className="flex gap-1">
                {QUESTION_CHIPS.map((q) => (
                  <button
                    key={q}
                    type="button"
                    onClick={() => onChange({ ...input, questionCount: q })}
                    className={`h-9 cursor-pointer rounded-lg px-2.5 text-xs font-semibold tabular-nums transition-colors ${
                      input.questionCount === q
                        ? 'bg-[#D96B38] text-white'
                        : 'bg-white text-[#5C4D43] ring-1 ring-[#E6D3C0] hover:bg-[#FDE6D2]/70'
                    }`}
                  >
                    {q}
                  </button>
                ))}
              </div>
            </div>

            {input.questionCount > 0 && (
              <div className="grid grid-cols-3 gap-1.5">
                {questionStyleOptions.map((qs) => (
                  <button
                    key={qs.value}
                    type="button"
                    onClick={() => onChange({ ...input, questionStyle: qs.value })}
                    className={`cursor-pointer rounded-lg px-2 py-1.5 text-[11px] font-semibold transition-colors ${
                      input.questionStyle === qs.value
                        ? 'bg-[#FDE6D2] text-[#9A4219] ring-1 ring-[#D96B38]/40'
                        : 'bg-white text-[#5C4D43] ring-1 ring-[#E6D3C0] hover:bg-[#FFF1E4]'
                    }`}
                  >
                    {qs.label}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Bài tập */}
          <div className="space-y-3 rounded-2xl border border-[#EFE2D5] bg-[#FFF9F2] p-4">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#F2B138]/25 text-[#9A6504]">
                  <ClipboardList className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-[#2D241E]">Số bài tập / thực hành</p>
                  <p className="text-[11px] text-[#8A796E]">Tách riêng khỏi câu hỏi</p>
                </div>
              </div>
              <span className="font-mono text-sm font-bold tabular-nums text-[#9A6504]">
                {input.exerciseCount}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <div className="inline-flex items-center overflow-hidden rounded-xl border border-[#E6D3C0] bg-white">
                <button
                  type="button"
                  onClick={() => adjustExercises(-1)}
                  disabled={input.exerciseCount <= 0}
                  aria-label="Giảm 1 bài tập"
                  className="flex h-9 w-8 cursor-pointer items-center justify-center text-[#5C4D43] hover:bg-[#FDE6D2]/60 disabled:opacity-40"
                >
                  <Minus className="h-3.5 w-3.5" />
                </button>
                <span className="min-w-[44px] text-center font-mono text-xs font-bold tabular-nums text-[#2D241E]">
                  {input.exerciseCount} bài
                </span>
                <button
                  type="button"
                  onClick={() => adjustExercises(1)}
                  disabled={input.exerciseCount >= 10}
                  aria-label="Tăng 1 bài tập"
                  className="flex h-9 w-8 cursor-pointer items-center justify-center text-[#5C4D43] hover:bg-[#FDE6D2]/60 disabled:opacity-40"
                >
                  <Plus className="h-3.5 w-3.5" />
                </button>
              </div>
              <div className="flex gap-1">
                {EXERCISE_CHIPS.map((ex) => (
                  <button
                    key={ex}
                    type="button"
                    onClick={() => onChange({ ...input, exerciseCount: ex })}
                    className={`h-9 cursor-pointer rounded-lg px-2.5 text-xs font-semibold tabular-nums transition-colors ${
                      input.exerciseCount === ex
                        ? 'bg-[#D96B38] text-white'
                        : 'bg-white text-[#5C4D43] ring-1 ring-[#E6D3C0] hover:bg-[#FDE6D2]/70'
                    }`}
                  >
                    {ex}
                  </button>
                ))}
              </div>
            </div>

            <p className="text-[11px] leading-relaxed text-[#8A796E]">
              Kèm yêu cầu cụ thể, sản phẩm đầu ra mong đợi và gợi ý hướng dẫn HS.
            </p>
          </div>
        </div>

        <div>
          <label className="mb-1.5 flex items-center gap-1.5 text-sm font-medium text-[#2D241E]">
            <SlidersHorizontal className="h-3.5 w-3.5 text-[#D96B38]" />
            <span>Phong cách soạn giáo án</span>
          </label>
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            {teachingStyleOptions.map((st) => (
              <button
                key={st.value}
                type="button"
                onClick={() => onChange({ ...input, teachingStyle: st.value })}
                className={`cursor-pointer rounded-xl border px-3.5 py-2.5 text-left transition-all ${
                  input.teachingStyle === st.value
                    ? 'border-[#D96B38] bg-[#FFF1E4] text-[#9A4219]'
                    : 'border-[#E6D3C0] bg-[#FFF9F2]/60 text-[#5C4D43] hover:bg-white'
                }`}
              >
                <p className="text-xs font-bold">{st.label}</p>
                <p className="mt-0.5 text-[11px] text-[#8A796E]">{st.hint}</p>
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="border-t border-[#F1E4D7]" />

      {/* 3. Nội dung & ý tưởng riêng */}
      <div className="space-y-4">
        <div>
          <label className="mb-1.5 block text-sm font-medium text-[#2D241E]">
            Nội dung tóm tắt từ SGK{' '}
            <span className="font-normal text-[#8A796E]">
              ({isKntt ? 'đã tự điền nếu chọn KNTT' : 'đã tự đọc từ ảnh SGK hoặc bạn nhập thêm'})
            </span>
          </label>
          <textarea
            rows={5}
            value={input.sgkContent}
            onChange={(e) => onChange({ ...input, sgkContent: e.target.value })}
            placeholder="Mục tiêu bài học, các mục lý thuyết và phần thực hành cốt lõi..."
            className="w-full rounded-xl border border-[#E6D3C0] bg-[#FFF9F2]/60 p-3.5 text-sm leading-relaxed text-[#2D241E] placeholder:text-[#9A897E] focus:border-[#D96B38] focus:bg-white focus:outline-none"
          />
        </div>

        <div>
          <label className="mb-1.5 block text-sm font-medium text-[#2D241E]">
            Ý tưởng dạy học riêng của bạn{' '}
            <span className="font-normal text-[#8A796E]">(ưu tiên đưa vào giáo án)</span>
          </label>
          <textarea
            rows={2}
            value={input.teacherNotes}
            onChange={(e) => onChange({ ...input, teacherNotes: e.target.value })}
            placeholder="VD: Tiết 1 cho HS chơi trò chơi khởi động 5 phút rồi thảo luận nhóm; tiết 2 thực hành theo cặp..."
            className="w-full rounded-xl border border-[#E6D3C0] bg-[#FFF9F2]/60 p-3.5 text-sm leading-relaxed text-[#2D241E] placeholder:text-[#9A897E] focus:border-[#D96B38] focus:bg-white focus:outline-none"
          />
        </div>
      </div>
    </section>
  );
}
