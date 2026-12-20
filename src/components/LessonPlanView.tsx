import React, { useState } from 'react';
import {
  AlertTriangle,
  BookOpen,
  Bookmark,
  Check,
  CheckCircle2,
  ClipboardCopy,
  Download,
  Edit3,
  FileCode2,
  FileDown,
  Globe,
  Loader2,
  Printer,
  RotateCcw,
  Save,
  Sparkles,
} from 'lucide-react';
import type { SgkLessonEntry } from '../data/sgk10KnttData.ts';
import type {
  GeneratedLessonPlan,
  LessonActivity,
  NlsAnalysisRow,
  PeriodPlan,
  PracticeExercise,
  PracticeQuestion,
} from '../types/lessonPlan.ts';
import {
  exportToMarkdown,
  exportToPdf,
  exportToWordDoc,
  planToPlainText,
} from '../utils/exportPlan.ts';

interface LessonPlanViewProps {
  plan: GeneratedLessonPlan;
  savedPlanId: string | null;
  onSavePlan: () => void;
  onUpdatePlan: (nextPlan: GeneratedLessonPlan) => void;
  onRefine: (instruction: string) => void;
  isRefining: boolean;
  sourceSgkLesson?: SgkLessonEntry | null;
  onOpenSgkPdfPage?: (pdfPage: number) => void;
  onResetPrebuilt?: () => void;
  isPublished?: boolean;
  isPublishing?: boolean;
  isGoogleUser?: boolean;
  communityAuthorName?: string | null;
  onPublishPublic?: (summaryNote: string) => Promise<void>;
  onUnpublishPublic?: () => Promise<void>;
  onRequestGoogleLogin?: () => void;
}

const REFINE_PRESETS = [
  'Bổ sung phiếu học tập chi tiết cho Hoạt động 2 và Hoạt động 3',
  'Tăng thời lượng thực hành trên máy tính và mô tả rõ thao tác học sinh',
  'Thêm tiêu chí đánh giá (Rubric) sản phẩm học tập ở phần Vận dụng',
  'Làm rõ biểu hiện cụ thể của từng mã Năng lực số trong tiến trình dạy học',
];

export default function LessonPlanView({
  plan,
  savedPlanId,
  onSavePlan,
  onUpdatePlan,
  onRefine,
  isRefining,
  sourceSgkLesson = null,
  onOpenSgkPdfPage,
  onResetPrebuilt,
  isPublished = false,
  isPublishing = false,
  isGoogleUser = false,
  communityAuthorName = null,
  onPublishPublic,
  onUnpublishPublic,
  onRequestGoogleLogin,
}: LessonPlanViewProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [copied, setCopied] = useState(false);
  const [isExportingPdf, setIsExportingPdf] = useState(false);
  const [pdfError, setPdfError] = useState<string | null>(null);
  const [showPublishBox, setShowPublishBox] = useState(false);
  const [publishNote, setPublishNote] = useState('');
  const [refineInstruction, setRefineInstruction] = useState('');

  const handleCopyPlainText = async () => {
    try {
      await navigator.clipboard.writeText(planToPlainText(plan));
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const handleDownloadPdf = async () => {
    if (isExportingPdf) return;
    setPdfError(null);
    setIsExportingPdf(true);
    try {
      await exportToPdf(plan);
    } catch (err) {
      setPdfError(
        err instanceof Error && err.message
          ? `Không thể tạo file PDF: ${err.message}`
          : 'Không thể tạo file PDF. Thầy/cô có thể thử nút "In" và chọn Lưu dưới dạng PDF.'
      );
    } finally {
      setIsExportingPdf(false);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  const handleRefineSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = refineInstruction.trim();
    if (!trimmed || isRefining) return;
    onRefine(trimmed);
    setRefineInstruction('');
  };

  const updateTitle = (lessonTitle: string) => {
    onUpdatePlan({
      ...plan,
      metadata: { ...plan.metadata, lessonTitle },
    });
  };

  const updateKnowledgeText = (value: string) => {
    const knowledge = value
      .split('\n')
      .map((line) => line.trim())
      .filter((line) => line.length > 0);
    onUpdatePlan({
      ...plan,
      objectives: { ...plan.objectives, knowledge },
    });
  };

  const updateEquipmentList = (
    field: keyof GeneratedLessonPlan['equipmentAndMaterials'],
    value: string
  ) => {
    const items = value
      .split('\n')
      .map((line) => line.trim())
      .filter((line) => line.length > 0);
    onUpdatePlan({
      ...plan,
      equipmentAndMaterials: {
        ...plan.equipmentAndMaterials,
        [field]: items,
      },
    });
  };

  const updateActivity = (index: number, patch: Partial<LessonActivity>) => {
    const nextProgress = plan.teachingProgress.map((act, idx) =>
      idx === index ? { ...act, ...patch } : act
    );
    onUpdatePlan({
      ...plan,
      teachingProgress: nextProgress,
    });
  };

  const updateActivityStep = (
    index: number,
    stepKey: keyof LessonActivity['steps'],
    value: string
  ) => {
    const nextProgress = plan.teachingProgress.map((act, idx) =>
      idx === index
        ? {
            ...act,
            steps: { ...act.steps, [stepKey]: value },
          }
        : act
    );
    onUpdatePlan({
      ...plan,
      teachingProgress: nextProgress,
    });
  };

  const updateAnalysisRow = (rowIdx: number, patch: Partial<NlsAnalysisRow>) => {
    const nextRows = plan.nlsAnalysisTable.map((row, idx) =>
      idx === rowIdx ? { ...row, ...patch } : row
    );
    onUpdatePlan({
      ...plan,
      nlsAnalysisTable: nextRows,
    });
  };

  const updateAnalysisManifestation = (rowIdx: number, itemIdx: number, manifestation: string) => {
    const nextRows = plan.nlsAnalysisTable.map((row, rIdx) => {
      if (rIdx !== rowIdx) return row;
      const nextDeveloped = row.nlsDeveloped.map((item, iIdx) =>
        iIdx === itemIdx ? { ...item, manifestation } : item
      );
      return { ...row, nlsDeveloped: nextDeveloped };
    });
    onUpdatePlan({
      ...plan,
      nlsAnalysisTable: nextRows,
    });
  };

  const updatePeriodPlan = (pIdx: number, patch: Partial<PeriodPlan>) => {
    const list = plan.periodPlans ?? [];
    const nextPeriods = list.map((p, idx) => (idx === pIdx ? { ...p, ...patch } : p));
    onUpdatePlan({ ...plan, periodPlans: nextPeriods });
  };

  const updatePracticeQuestion = (qIdx: number, patch: Partial<PracticeQuestion>) => {
    const current = plan.practiceItems ?? { questions: [], exercises: [] };
    const nextQuestions = current.questions.map((q, idx) =>
      idx === qIdx ? { ...q, ...patch } : q
    );
    onUpdatePlan({
      ...plan,
      practiceItems: { ...current, questions: nextQuestions },
    });
  };

  const updatePracticeExercise = (eIdx: number, patch: Partial<PracticeExercise>) => {
    const current = plan.practiceItems ?? { questions: [], exercises: [] };
    const nextExercises = current.exercises.map((ex, idx) =>
      idx === eIdx ? { ...ex, ...patch } : ex
    );
    onUpdatePlan({
      ...plan,
      practiceItems: { ...current, exercises: nextExercises },
    });
  };

  const periodPlans = plan.periodPlans ?? [];
  const questions = plan.practiceItems?.questions ?? [];
  const exercises = plan.practiceItems?.exercises ?? [];
  const hasPracticeItems = questions.length > 0 || exercises.length > 0;
  const nlsSectionRoman = hasPracticeItems ? 'V' : 'IV';

  return (
    <div className="space-y-5">
      {/* Toolbar */}
      <div className="no-print warm-card space-y-3 p-4 sm:px-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 rounded-xl bg-[#FFF1E4] px-3.5 py-2 text-xs font-medium text-[#9A4219] sm:text-sm">
            <CheckCircle2 className="h-4 w-4 shrink-0 text-[#D96B38]" />
            <span>
              Đã đối chiếu{' '}
              <strong className="font-mono tabular-nums">
                {plan.validationReport.verifiedCodeCount}
              </strong>{' '}
              mã NLS bậc{' '}
              <strong className="font-mono">{plan.metadata.nlsLevelCode}</strong> theo Thông tư
              02/2025
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={onSavePlan}
              className="warm-btn-primary inline-flex cursor-pointer items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold whitespace-nowrap"
            >
              {savedPlanId ? (
                <>
                  <Save className="h-3.5 w-3.5" />
                  Cập nhật kho
                </>
              ) : (
                <>
                  <Bookmark className="h-3.5 w-3.5" />
                  Lưu vào kho
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => setIsEditing((prev) => !prev)}
              className={`inline-flex cursor-pointer items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap ${
                isEditing
                  ? 'border-[#2D241E] bg-[#2D241E] text-white'
                  : 'border-[#E6D3C0] bg-white text-[#5C4D43] hover:bg-[#FFF9F2] hover:text-[#2D241E]'
              }`}
            >
              <Edit3 className="h-3.5 w-3.5" />
              {isEditing ? 'Hoàn tất sửa' : 'Chỉnh sửa trực tiếp'}
            </button>

            {sourceSgkLesson && onOpenSgkPdfPage && (
              <button
                type="button"
                onClick={() => onOpenSgkPdfPage(sourceSgkLesson.pdfPageStart)}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-[#E6D3C0] bg-[#FFF9F2] px-3.5 py-2 text-xs font-semibold text-[#9A4219] transition-colors hover:border-[#D96B38]/60 hover:bg-[#FDE6D2]/60 whitespace-nowrap"
              >
                <BookOpen className="h-3.5 w-3.5 text-[#D96B38]" />
                {sourceSgkLesson.pdfAvailable === false
                  ? 'Xem Mục lục SGK (PDF tr.6)'
                  : `Xem trang SGK (tr.${sourceSgkLesson.printedPageStart})`}
              </button>
            )}

            {sourceSgkLesson && savedPlanId && onResetPrebuilt && (
              <button
                type="button"
                onClick={onResetPrebuilt}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-[#E6D3C0] bg-white px-3.5 py-2 text-xs font-semibold text-[#8A796E] transition-colors hover:border-rose-200 hover:bg-rose-50 hover:text-rose-700 whitespace-nowrap"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Khôi phục gốc
              </button>
            )}

            {onPublishPublic && (
              <button
                type="button"
                disabled={isPublishing}
                onClick={() => {
                  if (!isGoogleUser) {
                    onRequestGoogleLogin?.();
                    return;
                  }
                  setShowPublishBox((v) => !v);
                }}
                className={`inline-flex cursor-pointer items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap disabled:opacity-60 ${
                  isPublished
                    ? 'border-emerald-300 bg-emerald-50 text-emerald-900 hover:bg-emerald-100'
                    : 'border-[#E6D3C0] bg-white text-[#5C4D43] hover:border-[#D96B38]/60 hover:bg-[#FFF5EA] hover:text-[#9A4219]'
                }`}
              >
                {isPublishing ? (
                  <Loader2 className="h-3.5 w-3.5 animate-spin" />
                ) : (
                  <Globe
                    className={`h-3.5 w-3.5 ${isPublished ? 'text-emerald-700' : 'text-[#D96B38]'}`}
                  />
                )}
                {isPublished ? 'Đã đăng công khai' : 'Đăng công khai'}
              </button>
            )}

            <button
              type="button"
              onClick={() => void handleDownloadPdf()}
              disabled={isExportingPdf}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-[#E0A98A] bg-[#FFF4EA] px-3.5 py-2 text-xs font-semibold text-[#9A4219] transition-colors hover:border-[#D96B38] hover:bg-[#FDE6D2]/80 disabled:cursor-wait disabled:opacity-65 whitespace-nowrap"
            >
              {isExportingPdf ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin text-[#D96B38]" />
              ) : (
                <FileDown className="h-3.5 w-3.5 text-[#D96B38]" />
              )}
              {isExportingPdf ? 'Đang tạo PDF...' : 'Tải PDF (.pdf)'}
            </button>

            <button
              type="button"
              onClick={() => exportToWordDoc(plan)}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-[#E6D3C0] bg-white px-3.5 py-2 text-xs font-semibold text-[#5C4D43] transition-colors hover:border-[#D96B38]/60 hover:bg-[#FFF9F2] hover:text-[#2D241E] whitespace-nowrap"
            >
              <Download className="h-3.5 w-3.5 text-[#D96B38]" />
              Tải Word (.doc)
            </button>

            <button
              type="button"
              onClick={() => exportToMarkdown(plan)}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-[#E6D3C0] bg-white px-3.5 py-2 text-xs font-semibold text-[#5C4D43] transition-colors hover:bg-[#FFF9F2] hover:text-[#2D241E] whitespace-nowrap"
            >
              <FileCode2 className="h-3.5 w-3.5 text-[#8A796E]" />
              Markdown
            </button>

            <button
              type="button"
              onClick={handleCopyPlainText}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-[#E6D3C0] bg-white px-3.5 py-2 text-xs font-semibold text-[#5C4D43] transition-colors hover:bg-[#FFF9F2] hover:text-[#2D241E] whitespace-nowrap"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-[#D96B38]" />
                  Đã sao chép
                </>
              ) : (
                <>
                  <ClipboardCopy className="h-3.5 w-3.5 text-[#8A796E]" />
                  Sao chép
                </>
              )}
            </button>

            <button
              type="button"
              onClick={handlePrint}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-[#E6D3C0] bg-white px-3.5 py-2 text-xs font-semibold text-[#5C4D43] transition-colors hover:bg-[#FFF9F2] hover:text-[#2D241E] whitespace-nowrap"
            >
              <Printer className="h-3.5 w-3.5 text-[#8A796E]" />
              In
            </button>
          </div>
        </div>

        {communityAuthorName && (
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-emerald-200 bg-emerald-50/70 px-3.5 py-2.5 text-xs text-emerald-950">
            <span className="inline-flex items-center gap-1.5">
              <Globe className="h-3.5 w-3.5 text-emerald-700" />
              <span>
                Đang xem giáo án tham khảo do <strong>{communityAuthorName}</strong> chia sẻ. Thầy/cô có thể chỉnh sửa và bấm <strong>Lưu giáo án</strong> để lưu bản riêng.
              </span>
            </span>
          </div>
        )}

        {showPublishBox && isGoogleUser && onPublishPublic && (
          <div className="space-y-2.5 rounded-2xl border border-[#EAD4BE] bg-[#FFF8F0] p-4">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs font-bold text-[#2D241E]">
                  {isPublished
                    ? 'Giáo án này đang hiển thị công khai trong mục Cộng đồng đóng góp'
                    : 'Đăng giáo án lên mục Công khai tham khảo (Cộng đồng đóng góp)'}
                </p>
                <p className="mt-0.5 text-[11px] text-[#6B5A4E]">
                  Mọi giáo viên khác (kể cả chế độ lưu thiết bị) đều có thể xem, tải PDF/Word và tạo bản sao riêng. Email của bạn sẽ không hiển thị công khai.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowPublishBox(false)}
                className="shrink-0 cursor-pointer text-xs font-semibold text-[#8A796E] hover:text-[#2D241E]"
              >
                Đóng
              </button>
            </div>

            <input
              type="text"
              maxLength={300}
              value={publishNote}
              onChange={(e) => setPublishNote(e.target.value)}
              placeholder="Ghi chú chia sẻ (không bắt buộc, VD: Đã thêm phiếu học tập & chia rõ 2 tiết thực hành)"
              className="w-full rounded-xl border border-[#E6D3C0] bg-white px-3 py-2 text-xs text-[#2D241E] placeholder:text-[#9A897E] focus:border-[#D96B38] focus:outline-none"
            />

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                disabled={isPublishing}
                onClick={async () => {
                  await onPublishPublic(publishNote.trim());
                  setShowPublishBox(false);
                }}
                className="warm-btn-primary inline-flex cursor-pointer items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold disabled:opacity-60"
              >
                {isPublishing ? (
                  <Loader2 className="h-3.5 w-3.5 animate-spin" />
                ) : (
                  <Globe className="h-3.5 w-3.5" />
                )}
                <span>{isPublished ? 'Cập nhật bản công khai' : 'Xác nhận đăng công khai'}</span>
              </button>

              {isPublished && onUnpublishPublic && (
                <button
                  type="button"
                  disabled={isPublishing}
                  onClick={async () => {
                    await onUnpublishPublic();
                    setShowPublishBox(false);
                  }}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-rose-200 bg-white px-3.5 py-2 text-xs font-semibold text-rose-700 hover:bg-rose-50 disabled:opacity-60"
                >
                  Gỡ khỏi công khai
                </button>
              )}
            </div>
          </div>
        )}

        {pdfError && (
          <div className="flex items-start justify-between gap-3 rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs text-rose-800">
            <span>{pdfError}</span>
            <button
              type="button"
              onClick={() => setPdfError(null)}
              className="shrink-0 cursor-pointer font-semibold text-rose-700 hover:underline"
            >
              Đóng
            </button>
          </div>
        )}

        {plan.validationReport.removedInvalidCodes.length > 0 && (
          <div className="flex items-start gap-2.5 rounded-xl border border-[#F2CE9B] bg-[#FFF8EB] p-3.5 text-xs text-[#7D4E09]">
            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-[#D98218]" />
            <div>
              <p className="font-semibold">
                Đã tự động lọc bỏ {plan.validationReport.removedInvalidCodes.length} mã Năng lực số
                không hợp lệ hoặc sai bậc cấp học:
              </p>
              <div className="mt-1.5 flex flex-wrap gap-1.5">
                {plan.validationReport.removedInvalidCodes.map((code) => (
                  <span
                    key={code}
                    className="rounded-md border border-[#EBC585] bg-white px-2 py-0.5 font-mono text-[#8A5404]"
                  >
                    {code}
                  </span>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Document body */}
      <article className="print-container warm-card space-y-7 p-6 text-[#2D241E] sm:p-9">
        <header className="space-y-4 border-b border-[#EFE2D5] pb-5">
          <div className="space-y-1.5 text-center">
            <p className="text-xs font-bold tracking-widest text-[#D96B38] uppercase">
              {plan.metadata.teachingStyle === 'chuan-muc'
                ? 'KẾ HOẠCH BÀI DẠY (CÔNG VĂN 5512 & THÔNG TƯ 02/2025)'
                : 'KẾ HOẠCH BÀI DẠY LINH HOẠT (THEO TINH THẦN CV 5512 & TT 02/2025)'}
            </p>
            {isEditing ? (
              <input
                type="text"
                value={plan.metadata.lessonTitle}
                onChange={(e) => updateTitle(e.target.value)}
                className="w-full rounded-xl border border-[#D96B38] bg-[#FFF9F2] px-3 py-2 text-center font-display text-xl font-bold text-[#2D241E] focus:outline-none sm:text-2xl"
              />
            ) : (
              <h1 className="font-display text-xl font-bold text-[#2D241E] sm:text-2xl">
                {plan.metadata.lessonTitle}
              </h1>
            )}
          </div>

          <div className="grid grid-cols-1 gap-2.5 rounded-2xl border border-[#EFE2D5] bg-[#FFF9F2] p-4 text-xs sm:grid-cols-2 lg:grid-cols-3">
            <div>
              <span className="text-[#8A796E]">Môn học:</span>{' '}
              <strong className="text-[#2D241E]">{plan.metadata.subject}</strong>
            </div>
            <div>
              <span className="text-[#8A796E]">Khối lớp / Định hướng:</span>{' '}
              <strong className="text-[#2D241E]">
                Lớp <span className="tabular-nums">{plan.metadata.grade}</span> (
                {plan.metadata.trackLabel})
              </strong>
            </div>
            <div>
              <span className="text-[#8A796E]">Bộ sách giáo khoa:</span>{' '}
              <strong className="text-[#2D241E]">{plan.metadata.textbookSeries}</strong>
            </div>
            <div>
              <span className="text-[#8A796E]">Chủ đề:</span>{' '}
              <strong className="text-[#2D241E]">{plan.metadata.topicName}</strong>
            </div>
            <div>
              <span className="text-[#8A796E]">Thời lượng:</span>{' '}
              <strong className="tabular-nums text-[#2D241E]">
                {plan.metadata.durationPeriods} tiết
              </strong>
            </div>
            <div>
              <span className="text-[#8A796E]">Bậc Năng lực số:</span>{' '}
              <strong className="text-[#B64E20]">{plan.metadata.nlsLevelLabel}</strong>
            </div>
            {plan.metadata.teachingModeLabel && (
              <div>
                <span className="text-[#8A796E]">Hình thức:</span>{' '}
                <strong className="text-[#2D241E]">{plan.metadata.teachingModeLabel}</strong>
              </div>
            )}
            {plan.metadata.teachingStyle && (
              <div>
                <span className="text-[#8A796E]">Phong cách:</span>{' '}
                <strong className="text-[#2D241E]">
                  {plan.metadata.teachingStyle === 'linh-hoat'
                    ? 'Linh hoạt, thực tế'
                    : 'Bám sát CV 5512'}
                </strong>
              </div>
            )}
            {(typeof plan.metadata.questionCount === 'number' ||
              typeof plan.metadata.exerciseCount === 'number') && (
              <div>
                <span className="text-[#8A796E]">Câu hỏi / Bài tập:</span>{' '}
                <strong className="tabular-nums text-[#2D241E]">
                  {questions.length} câu hỏi · {exercises.length} bài tập
                </strong>
              </div>
            )}
          </div>

          {plan.metadata.sgkStructureDetected.length > 0 && (
            <div className="flex flex-wrap items-center gap-1.5 text-xs">
              <span className="mr-1 font-medium text-[#8A796E]">Cấu trúc SGK đã phân tích:</span>
              {plan.metadata.sgkStructureDetected.map((part, idx) => (
                <span
                  key={`${part}-${idx}`}
                  className="rounded-lg bg-[#F2B138]/25 px-2.5 py-0.5 font-medium text-[#8A5404]"
                >
                  {part}
                </span>
              ))}
            </div>
          )}
        </header>

        <section className="space-y-4">
          <h2 className="border-b border-[#EFE2D5] pb-2 font-display text-lg font-bold text-[#2D241E]">
            I. MỤC TIÊU BÀI HỌC
          </h2>

          <div className="space-y-1.5">
            <h3 className="text-sm font-bold text-[#2D241E]">1. Về kiến thức</h3>
            {isEditing ? (
              <textarea
                rows={4}
                value={plan.objectives.knowledge.join('\n')}
                onChange={(e) => updateKnowledgeText(e.target.value)}
                className="w-full rounded-xl border border-[#D96B38] bg-[#FFF9F2] p-3 text-sm text-[#2D241E] focus:outline-none"
                placeholder="Mỗi ý kiến thức trên một dòng..."
              />
            ) : (
              <ul className="list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-[#5C4D43]">
                {plan.objectives.knowledge.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            )}
          </div>

          <div className="space-y-3">
            <h3 className="text-sm font-bold text-[#2D241E]">2. Về năng lực</h3>

            <div className="space-y-1.5 pl-2">
              <h4 className="text-xs font-bold tracking-wide text-[#5C4D43] uppercase">
                a) Năng lực Tin học (CT GDPT 2018)
              </h4>
              <ul className="space-y-2 text-sm text-[#5C4D43]">
                {plan.objectives.competencies.informatics.map((item, idx) => (
                  <li key={`${item.componentCode}-${idx}`} className="leading-relaxed">
                    <span className="mr-1.5 rounded-md bg-[#F2B138]/30 px-2 py-0.5 font-mono text-xs font-bold text-[#8A5404]">
                      {item.componentCode}
                    </span>
                    <strong className="text-[#2D241E]">{item.componentName}:</strong>{' '}
                    {item.description}
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-1.5 pl-2">
              <h4 className="text-xs font-bold tracking-wide text-[#5C4D43] uppercase">
                b) Năng lực chung
              </h4>
              <ul className="list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-[#5C4D43]">
                {plan.objectives.competencies.general.map((item, idx) => (
                  <li key={idx}>
                    <strong className="text-[#2D241E]">{item.name}:</strong> {item.description}
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-2 pl-2">
              <h4 className="text-xs font-bold tracking-wide text-[#9A4219] uppercase">
                c) Năng lực số phát triển (Thông tư 02/2025/TT-BGDĐT)
              </h4>
              <div className="space-y-2.5">
                {plan.objectives.competencies.digitalCompetencies.map((nls, idx) => (
                  <div
                    key={`${nls.code}-${idx}`}
                    className="space-y-1.5 rounded-2xl border border-[#F3D3B8] bg-[#FFF4E8] p-3.5 text-sm"
                  >
                    <div className="flex flex-wrap items-baseline gap-2">
                      <span className="rounded-lg bg-[#D96B38] px-2.5 py-0.5 font-mono text-xs font-bold tabular-nums text-white">
                        {nls.code}
                      </span>
                      <span className="text-xs font-medium text-[#9A4219]">
                        {nls.officialIndicator}
                      </span>
                    </div>
                    <p className="leading-relaxed text-[#5C4D43]">
                      <strong className="text-[#2D241E]">Biểu hiện cụ thể:</strong>{' '}
                      {nls.manifestation}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-1.5">
            <h3 className="text-sm font-bold text-[#2D241E]">3. Về phẩm chất</h3>
            <ul className="list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-[#5C4D43]">
              {plan.objectives.qualities.map((item, idx) => (
                <li key={idx}>
                  <strong className="text-[#2D241E]">{item.name}:</strong> {item.description}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="space-y-3.5">
          <h2 className="border-b border-[#EFE2D5] pb-2 font-display text-lg font-bold text-[#2D241E]">
            II. THIẾT BỊ DẠY HỌC VÀ HỌC LIỆU
          </h2>
          <div className="grid grid-cols-1 gap-3.5 text-sm md:grid-cols-2">
            {(
              [
                { key: 'classroomAndDevices', title: '1. Thiết bị và phòng học' },
                { key: 'softwareAndDigitalTools', title: '2. Phần mềm và công cụ số' },
                { key: 'teacherMaterials', title: '3. Học liệu của giáo viên' },
                { key: 'studentMaterials', title: '4. Học liệu của học sinh' },
              ] as const
            ).map((group) => (
              <div
                key={group.key}
                className="space-y-2 rounded-2xl border border-[#EFE2D5] bg-[#FFF9F2] p-4"
              >
                <h3 className="text-xs font-bold tracking-wide text-[#9A4219] uppercase">
                  {group.title}
                </h3>
                {isEditing ? (
                  <textarea
                    rows={3}
                    value={plan.equipmentAndMaterials[group.key].join('\n')}
                    onChange={(e) => updateEquipmentList(group.key, e.target.value)}
                    className="w-full rounded-xl border border-[#D96B38] bg-white p-2.5 text-xs text-[#2D241E] focus:outline-none"
                  />
                ) : (
                  <ul className="list-disc space-y-1 pl-4 leading-relaxed text-[#5C4D43]">
                    {plan.equipmentAndMaterials[group.key].map((item, idx) => (
                      <li key={idx}>{item}</li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        </section>

        {periodPlans.length > 0 && (
          <section className="print-avoid-break space-y-3.5">
            <h2 className="border-b border-[#EFE2D5] pb-2 font-display text-lg font-bold text-[#2D241E]">
              PHÂN BỔ NỘI DUNG THEO TỪNG TIẾT ({periodPlans.length} TIẾT)
            </h2>
            <div
              className={`grid grid-cols-1 gap-3.5 ${
                periodPlans.length > 1 ? 'md:grid-cols-2' : ''
              }`}
            >
              {periodPlans.map((period, pIdx) => {
                const focusBadgeClass =
                  period.focus === 'Thực hành'
                    ? 'bg-[#F2B138]/25 text-[#8A5404]'
                    : period.focus === 'Lý thuyết'
                      ? 'bg-[#FDE6D2] text-[#9A4219]'
                      : 'bg-[#FFF1E4] text-[#B64E20] border border-[#F3D3B8]';
                return (
                  <div
                    key={`${period.periodNumber}-${pIdx}`}
                    className="print-avoid-break space-y-3 rounded-2xl border border-[#E6D3C0] bg-[#FFF9F2] p-4 text-sm"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-2 border-b border-[#EFE2D5] pb-2.5">
                      <div className="flex min-w-0 flex-1 items-center gap-2">
                        <span className="shrink-0 rounded-lg bg-[#D96B38] px-2.5 py-0.5 font-mono text-xs font-bold tabular-nums text-white">
                          Tiết {period.periodNumber}
                        </span>
                        {isEditing ? (
                          <input
                            type="text"
                            value={period.title}
                            onChange={(e) => updatePeriodPlan(pIdx, { title: e.target.value })}
                            className="min-w-0 flex-1 rounded-lg border border-[#D96B38] bg-white px-2 py-0.5 text-xs font-semibold text-[#2D241E]"
                          />
                        ) : (
                          <h3 className="font-display text-sm font-bold text-[#2D241E]">
                            {period.title}
                          </h3>
                        )}
                      </div>
                      <div className="flex shrink-0 items-center gap-1.5">
                        <span
                          className={`rounded-md px-2 py-0.5 text-[11px] font-semibold ${focusBadgeClass}`}
                        >
                          {period.focus}
                        </span>
                        <span className="font-mono text-xs font-semibold tabular-nums text-[#8A796E]">
                          {period.durationMinutes}p
                        </span>
                      </div>
                    </div>

                    <div className="space-y-1">
                      <p className="text-xs font-bold tracking-wide text-[#9A4219] uppercase">
                        Nội dung dạy
                      </p>
                      {isEditing ? (
                        <textarea
                          rows={2}
                          value={period.mainContents.join('\n')}
                          onChange={(e) =>
                            updatePeriodPlan(pIdx, {
                              mainContents: e.target.value
                                .split('\n')
                                .map((s) => s.trim())
                                .filter(Boolean),
                            })
                          }
                          className="w-full rounded-lg border border-[#D96B38] bg-white p-2 text-xs text-[#2D241E]"
                        />
                      ) : (
                        <ul className="list-disc space-y-1 pl-4 text-xs leading-relaxed text-[#5C4D43]">
                          {period.mainContents.map((item, cIdx) => (
                            <li key={cIdx}>{item}</li>
                          ))}
                        </ul>
                      )}
                    </div>

                    <div className="space-y-1">
                      <p className="text-xs font-bold tracking-wide text-[#2D241E] uppercase">
                        GV &amp; HS làm gì
                      </p>
                      {isEditing ? (
                        <textarea
                          rows={2}
                          value={period.teacherAndStudentTasks.join('\n')}
                          onChange={(e) =>
                            updatePeriodPlan(pIdx, {
                              teacherAndStudentTasks: e.target.value
                                .split('\n')
                                .map((s) => s.trim())
                                .filter(Boolean),
                            })
                          }
                          className="w-full rounded-lg border border-[#D96B38] bg-white p-2 text-xs text-[#2D241E]"
                        />
                      ) : (
                        <ul className="list-disc space-y-1 pl-4 text-xs leading-relaxed text-[#5C4D43]">
                          {period.teacherAndStudentTasks.map((item, tIdx) => (
                            <li key={tIdx}>{item}</li>
                          ))}
                        </ul>
                      )}
                    </div>

                    <div className="rounded-xl border border-[#EFE2D5] bg-white px-3 py-2 text-xs">
                      <span className="font-bold text-[#2D241E]">Đạt được cuối tiết: </span>
                      {isEditing ? (
                        <input
                          type="text"
                          value={period.deliverable}
                          onChange={(e) => updatePeriodPlan(pIdx, { deliverable: e.target.value })}
                          className="mt-1 w-full rounded-lg border border-[#D96B38] px-2 py-1 text-xs text-[#2D241E]"
                        />
                      ) : (
                        <span className="text-[#5C4D43]">{period.deliverable}</span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        )}

        <section className="space-y-4">
          <h2 className="border-b border-[#EFE2D5] pb-2 font-display text-lg font-bold text-[#2D241E]">
            III. TIẾN TRÌNH DẠY HỌC
          </h2>

          <div className="space-y-5">
            {plan.teachingProgress.map((act, idx) => (
              <div
                key={`${act.index}-${idx}`}
                className="print-avoid-break overflow-hidden rounded-2xl border border-[#EFE2D5]"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#EFE2D5] bg-[#FFF4E8] px-4 py-3.5">
                  {isEditing ? (
                    <div className="flex flex-1 flex-wrap items-center gap-2">
                      <input
                        type="text"
                        value={act.periodLabel ?? ''}
                        placeholder="Tiết 1"
                        onChange={(e) => updateActivity(idx, { periodLabel: e.target.value })}
                        className="w-20 rounded-lg border border-[#D96B38] bg-white px-2 py-1 text-center text-xs font-bold text-[#9A4219]"
                      />
                      <span className="text-sm font-bold text-[#2D241E]">
                        Hoạt động {act.index}. {act.phaseName}:
                      </span>
                      <input
                        type="text"
                        value={act.title}
                        onChange={(e) => updateActivity(idx, { title: e.target.value })}
                        className="min-w-48 flex-1 rounded-lg border border-[#D96B38] bg-white px-2.5 py-1 text-sm font-semibold text-[#2D241E]"
                      />
                      <div className="flex items-center gap-1 text-xs">
                        <input
                          type="number"
                          min={1}
                          max={180}
                          value={act.durationMinutes}
                          onChange={(e) =>
                            updateActivity(idx, {
                              durationMinutes: Math.max(1, Number(e.target.value) || 1),
                            })
                          }
                          className="w-16 rounded-lg border border-[#D96B38] bg-white px-1.5 py-1 text-center font-mono tabular-nums"
                        />
                        <span className="text-[#5C4D43]">phút</span>
                      </div>
                    </div>
                  ) : (
                    <>
                      <div className="flex flex-wrap items-center gap-2">
                        {act.periodLabel && (
                          <span className="rounded-lg bg-[#D96B38] px-2.5 py-0.5 font-mono text-xs font-bold text-white">
                            {act.periodLabel}
                          </span>
                        )}
                        <h3 className="font-display text-sm font-bold text-[#2D241E] sm:text-base">
                          Hoạt động {act.index}. {act.phaseName}: {act.title}
                        </h3>
                      </div>
                      <span className="rounded-lg bg-white px-2.5 py-1 font-mono text-xs font-bold tabular-nums text-[#B64E20]">
                        {act.durationMinutes} phút
                      </span>
                    </>
                  )}
                </div>

                <div className="space-y-4 bg-white p-4 text-sm sm:p-5">
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="font-bold text-[#2D241E]">a) Mục tiêu</p>
                      {act.nlsCodesInActivity.length > 0 && (
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span className="text-xs text-[#8A796E]">Mã NLS:</span>
                          {act.nlsCodesInActivity.map((code) => (
                            <span
                              key={code}
                              className="rounded-md bg-[#FDE6D2] px-2 py-0.5 font-mono text-xs font-semibold tabular-nums text-[#9A4219]"
                            >
                              {code}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                    <ul className="list-disc space-y-1 pl-5 leading-relaxed text-[#5C4D43]">
                      {act.objectives.map((obj, oIdx) => (
                        <li key={oIdx}>{obj}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                    <div className="space-y-1.5 rounded-xl border border-[#EFE2D5] bg-[#FFF9F2] p-3.5">
                      <p className="text-xs font-bold tracking-wide text-[#2D241E] uppercase">
                        b) Nội dung
                      </p>
                      {isEditing ? (
                        <textarea
                          rows={3}
                          value={act.content}
                          onChange={(e) => updateActivity(idx, { content: e.target.value })}
                          className="w-full rounded-lg border border-[#D96B38] bg-white p-2 text-sm text-[#2D241E]"
                        />
                      ) : (
                        <p className="whitespace-pre-line leading-relaxed text-[#5C4D43]">
                          {act.content}
                        </p>
                      )}
                    </div>

                    <div className="space-y-1.5 rounded-xl border border-[#EFE2D5] bg-[#FFF9F2] p-3.5">
                      <p className="text-xs font-bold tracking-wide text-[#2D241E] uppercase">
                        c) Sản phẩm học tập
                      </p>
                      {isEditing ? (
                        <textarea
                          rows={3}
                          value={act.expectedProduct}
                          onChange={(e) => updateActivity(idx, { expectedProduct: e.target.value })}
                          className="w-full rounded-lg border border-[#D96B38] bg-white p-2 text-sm text-[#2D241E]"
                        />
                      ) : (
                        <p className="whitespace-pre-line leading-relaxed text-[#5C4D43]">
                          {act.expectedProduct}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="space-y-2.5">
                    <p className="font-bold text-[#2D241E]">d) Tổ chức thực hiện</p>
                    <div className="grid grid-cols-1 gap-2.5">
                      {(
                        [
                          {
                            key: 'giaoNhiemVu',
                            label: 'Bước 1. Giao nhiệm vụ',
                            bg: 'border-[#F2DCB5] bg-[#FFF8EB]',
                          },
                          {
                            key: 'thucHienNhiemVu',
                            label: 'Bước 2. Thực hiện nhiệm vụ',
                            bg: 'border-[#EFE2D5] bg-white',
                          },
                          {
                            key: 'baoCaoThaoLuan',
                            label: 'Bước 3. Báo cáo, thảo luận',
                            bg: 'border-[#EFE2D5] bg-white',
                          },
                          {
                            key: 'nhanXetKetLuan',
                            label: 'Bước 4. Nhận xét, kết luận',
                            bg: 'border-[#F3D3B8] bg-[#FFF4E8]',
                          },
                        ] as const
                      ).map((step) => (
                        <div key={step.key} className={`space-y-1 rounded-xl border p-3.5 ${step.bg}`}>
                          <p className="text-xs font-bold text-[#2D241E]">{step.label}</p>
                          {isEditing ? (
                            <textarea
                              rows={3}
                              value={act.steps[step.key]}
                              onChange={(e) => updateActivityStep(idx, step.key, e.target.value)}
                              className="w-full rounded-lg border border-[#D96B38] bg-white p-2 text-sm text-[#2D241E]"
                            />
                          ) : (
                            <p className="whitespace-pre-line leading-relaxed text-[#5C4D43]">
                              {act.steps[step.key]}
                            </p>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {hasPracticeItems && (
          <section className="space-y-5">
            <h2 className="border-b border-[#EFE2D5] pb-2 font-display text-lg font-bold text-[#2D241E]">
              IV. CÂU HỎI VÀ BÀI TẬP CHO HỌC SINH
            </h2>

            {questions.length > 0 && (
              <div className="space-y-3">
                <h3 className="font-display text-sm font-bold text-[#9A4219] uppercase tracking-wide">
                  A. Câu hỏi thảo luận / kiểm tra nhanh ({questions.length} câu)
                </h3>
                <div className="space-y-2.5">
                  {questions.map((q, qIdx) => (
                    <div
                      key={`q-${q.index}-${qIdx}`}
                      className="print-avoid-break space-y-2 rounded-2xl border border-[#EFE2D5] bg-[#FFF9F2] p-4 text-sm"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-bold text-[#2D241E]">Câu {q.index}</span>
                        <span className="rounded-md bg-[#FDE6D2] px-2 py-0.5 text-[11px] font-semibold text-[#9A4219]">
                          {q.type}
                        </span>
                      </div>

                      {isEditing ? (
                        <textarea
                          rows={2}
                          value={q.prompt}
                          onChange={(e) =>
                            updatePracticeQuestion(qIdx, { prompt: e.target.value })
                          }
                          className="w-full rounded-lg border border-[#D96B38] bg-white p-2 text-sm text-[#2D241E]"
                        />
                      ) : (
                        <p className="whitespace-pre-line leading-relaxed text-[#2D241E]">
                          {q.prompt}
                        </p>
                      )}

                      {q.options && q.options.length > 0 && (
                        <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-2">
                          {q.options.map((opt, oIdx) => (
                            <div
                              key={oIdx}
                              className="rounded-lg border border-[#EFE2D5] bg-white px-3 py-1.5 text-xs text-[#5C4D43]"
                            >
                              {opt}
                            </div>
                          ))}
                        </div>
                      )}

                      <div className="rounded-xl bg-[#FFF1E4]/75 px-3 py-2 text-xs text-[#5C4D43]">
                        <strong className="text-[#9A4219]">Gợi ý đáp án: </strong>
                        {isEditing ? (
                          <input
                            type="text"
                            value={q.answerHint}
                            onChange={(e) =>
                              updatePracticeQuestion(qIdx, { answerHint: e.target.value })
                            }
                            className="mt-1 w-full rounded-lg border border-[#D96B38] bg-white px-2 py-1 text-xs text-[#2D241E]"
                          />
                        ) : (
                          <span>{q.answerHint}</span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {exercises.length > 0 && (
              <div className="space-y-3">
                <h3 className="font-display text-sm font-bold text-[#8A5404] uppercase tracking-wide">
                  B. Bài tập / nhiệm vụ thực hành ({exercises.length} bài)
                </h3>
                <div className="space-y-3">
                  {exercises.map((ex, eIdx) => (
                    <div
                      key={`ex-${ex.index}-${eIdx}`}
                      className="print-avoid-break space-y-2.5 rounded-2xl border border-[#F2DCB5] bg-[#FFF8EB]/70 p-4 text-sm"
                    >
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="rounded-lg bg-[#D96B38] px-2.5 py-0.5 font-mono text-xs font-bold text-white">
                          Bài {ex.index}
                        </span>
                        {isEditing ? (
                          <input
                            type="text"
                            value={ex.title}
                            onChange={(e) =>
                              updatePracticeExercise(eIdx, { title: e.target.value })
                            }
                            className="min-w-48 flex-1 rounded-lg border border-[#D96B38] bg-white px-2.5 py-1 text-sm font-semibold text-[#2D241E]"
                          />
                        ) : (
                          <h4 className="font-display text-sm font-bold text-[#2D241E]">
                            {ex.title}
                          </h4>
                        )}
                      </div>

                      {isEditing ? (
                        <textarea
                          rows={3}
                          value={ex.prompt}
                          onChange={(e) =>
                            updatePracticeExercise(eIdx, { prompt: e.target.value })
                          }
                          className="w-full rounded-lg border border-[#D96B38] bg-white p-2 text-sm text-[#2D241E]"
                        />
                      ) : (
                        <p className="whitespace-pre-line leading-relaxed text-[#2D241E]">
                          {ex.prompt}
                        </p>
                      )}

                      <div className="grid grid-cols-1 gap-2.5 text-xs md:grid-cols-2">
                        <div className="rounded-xl border border-[#EFE2D5] bg-white p-3">
                          <p className="mb-1 font-bold text-[#2D241E]">Sản phẩm / Kết quả mong đợi</p>
                          {isEditing ? (
                            <textarea
                              rows={2}
                              value={ex.expectedResult}
                              onChange={(e) =>
                                updatePracticeExercise(eIdx, { expectedResult: e.target.value })
                              }
                              className="w-full rounded-lg border border-[#D96B38] p-1.5 text-xs text-[#2D241E]"
                            />
                          ) : (
                            <p className="leading-relaxed text-[#5C4D43]">{ex.expectedResult}</p>
                          )}
                        </div>
                        <div className="rounded-xl border border-[#EFE2D5] bg-white p-3">
                          <p className="mb-1 font-bold text-[#2D241E]">Hướng dẫn thực hiện</p>
                          {isEditing ? (
                            <textarea
                              rows={2}
                              value={ex.guidance}
                              onChange={(e) =>
                                updatePracticeExercise(eIdx, { guidance: e.target.value })
                              }
                              className="w-full rounded-lg border border-[#D96B38] p-1.5 text-xs text-[#2D241E]"
                            />
                          ) : (
                            <p className="leading-relaxed text-[#5C4D43]">{ex.guidance}</p>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </section>
        )}

        <section className="print-avoid-break space-y-3.5">
          <h2 className="border-b border-[#EFE2D5] pb-2 font-display text-lg font-bold text-[#2D241E]">
            {nlsSectionRoman}. BẢNG PHÂN TÍCH PHÁT TRIỂN NĂNG LỰC SỐ CHO HỌC SINH
          </h2>

          <div className="overflow-x-auto rounded-2xl border border-[#E6D3C0]">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="bg-[#FFF1E4] text-[#2D241E]">
                  <th className="w-12 border-r border-b border-[#E6D3C0] px-3 py-3 text-center font-bold">
                    TT
                  </th>
                  <th className="w-48 border-r border-b border-[#E6D3C0] px-3.5 py-3 font-bold">
                    Tên hoạt động
                  </th>
                  <th className="border-r border-b border-[#E6D3C0] px-3.5 py-3 font-bold">
                    Tổ chức dạy học
                  </th>
                  <th className="border-b border-[#E6D3C0] px-3.5 py-3 font-bold">
                    Năng lực số phát triển kèm mã
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white">
                {plan.nlsAnalysisTable.map((row, rowIdx) => (
                  <tr
                    key={`${row.tt}-${rowIdx}`}
                    className="border-b border-[#EFE2D5] align-top last:border-b-0"
                  >
                    <td className="border-r border-[#EFE2D5] px-3 py-3 text-center font-mono font-semibold tabular-nums text-[#8A796E]">
                      {row.tt}
                    </td>
                    <td className="border-r border-[#EFE2D5] px-3.5 py-3 font-semibold text-[#2D241E]">
                      {isEditing ? (
                        <textarea
                          rows={2}
                          value={row.activityName}
                          onChange={(e) =>
                            updateAnalysisRow(rowIdx, { activityName: e.target.value })
                          }
                          className="w-full rounded-lg border border-[#D96B38] p-1.5 text-xs text-[#2D241E]"
                        />
                      ) : (
                        row.activityName
                      )}
                    </td>
                    <td className="border-r border-[#EFE2D5] px-3.5 py-3 whitespace-pre-line leading-relaxed text-[#5C4D43]">
                      {isEditing ? (
                        <textarea
                          rows={3}
                          value={row.teachingOrganization}
                          onChange={(e) =>
                            updateAnalysisRow(rowIdx, { teachingOrganization: e.target.value })
                          }
                          className="w-full rounded-lg border border-[#D96B38] p-1.5 text-xs text-[#2D241E]"
                        />
                      ) : (
                        row.teachingOrganization
                      )}
                    </td>
                    <td className="space-y-2 px-3.5 py-3">
                      {row.nlsDeveloped.length === 0 ? (
                        <span className="text-xs italic text-[#9A897E]">
                          Không gắn mã NLS riêng ở hoạt động này
                        </span>
                      ) : (
                        row.nlsDeveloped.map((item, itemIdx) => (
                          <div key={`${item.code}-${itemIdx}`} className="space-y-1">
                            <span className="inline-block rounded-md bg-[#FDE6D2] px-2 py-0.5 font-mono text-xs font-bold tabular-nums text-[#9A4219]">
                              {item.code}
                            </span>
                            {isEditing ? (
                              <textarea
                                rows={2}
                                value={item.manifestation}
                                onChange={(e) =>
                                  updateAnalysisManifestation(rowIdx, itemIdx, e.target.value)
                                }
                                className="w-full rounded-lg border border-[#D96B38] p-1.5 text-xs text-[#2D241E]"
                              />
                            ) : (
                              <p className="leading-relaxed text-[#5C4D43]">{item.manifestation}</p>
                            )}
                          </div>
                        ))
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </article>

      {/* Refine panel */}
      <section className="no-print warm-card space-y-3.5 p-5">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#FDE6D2] text-[#D96B38]">
            <Sparkles className="h-4 w-4" />
          </div>
          <h3 className="font-display text-sm font-bold text-[#2D241E]">
            Tinh chỉnh giáo án theo yêu cầu chuyên môn
          </h3>
        </div>

        <div className="flex flex-wrap gap-2">
          {REFINE_PRESETS.map((preset) => (
            <button
              key={preset}
              type="button"
              disabled={isRefining}
              onClick={() => setRefineInstruction(preset)}
              className="cursor-pointer rounded-xl border border-[#EFE2D5] bg-[#FFF9F2] px-3 py-1.5 text-xs font-medium text-[#5C4D43] transition-colors hover:border-[#D96B38]/60 hover:bg-[#FFF1E4] hover:text-[#9A4219] disabled:opacity-50"
            >
              {preset}
            </button>
          ))}
        </div>

        <form onSubmit={handleRefineSubmit} className="space-y-3">
          <textarea
            rows={2}
            value={refineInstruction}
            onChange={(e) => setRefineInstruction(e.target.value)}
            placeholder="Nhập yêu cầu tinh chỉnh (ví dụ: bổ sung câu hỏi trắc nghiệm củng cố, điều chỉnh hoạt động cho phòng máy 2 HS/máy...)"
            className="w-full rounded-xl border border-[#E6D3C0] bg-[#FFF9F2]/60 p-3.5 text-sm leading-relaxed text-[#2D241E] placeholder:text-[#9A897E] transition-colors focus:border-[#D96B38] focus:bg-white focus:outline-none"
          />
          <div className="flex justify-end">
            <button
              type="submit"
              disabled={isRefining || !refineInstruction.trim()}
              className="warm-btn-primary inline-flex cursor-pointer items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold disabled:cursor-not-allowed disabled:bg-[#DDD1C5] disabled:text-[#8A796E] disabled:shadow-none"
            >
              <Sparkles className="h-3.5 w-3.5" />
              {isRefining ? 'Đang cập nhật giáo án...' : 'Áp dụng tinh chỉnh'}
            </button>
          </div>
        </form>
      </section>
    </div>
  );
}
