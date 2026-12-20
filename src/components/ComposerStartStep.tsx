import { useRef, useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Camera,
  CheckCircle2,
  FileCheck2,
  FileText,
  FileUp,
  Image as ImageIcon,
  Library,
  Loader2,
  Paperclip,
  Search,
  Sparkles,
  Trash2,
  X,
} from 'lucide-react';
import type { SgkLessonEntry } from '../data/sgk10KnttData.ts';
import { formatPeriodBreakdown, type LoadedSgkGrade } from '../data/sgkCatalog.ts';
import type {
  LessonAttachment,
  TextbookSeries,
} from '../types/lessonPlan.ts';

export type ComposerStep = 'entry' | 'choice' | 'configure';

const MAX_ATTACHMENTS = 15;
const MAX_FILE_SIZE_BYTES = 10 * 1024 * 1024;

const OTHER_TEXTBOOKS: { value: TextbookSeries; label: string }[] = [
  { value: 'Cánh diều', label: 'Cánh diều' },
  { value: 'Chân trời sáng tạo', label: 'Chân trời sáng tạo' },
  { value: 'Khác', label: 'Tài liệu khác' },
];

interface ComposerStartStepProps {
  step: 'entry' | 'choice';
  query: string;
  onQueryChange: (q: string) => void;
  gradeFilter: LoadedSgkGrade | 'all';
  onGradeFilterChange: (g: LoadedSgkGrade | 'all') => void;
  attachments: LessonAttachment[];
  onAttachmentsChange: (next: LessonAttachment[]) => void;
  isAnalyzing: boolean;
  analyzeError: string | null;
  analyzeSummary: { message: string; detectedSections: string[] } | null;
  onLookupAndContinue: () => void;
  // Choice-step data
  candidateKnttLessons: SgkLessonEntry[];
  selectedKnttLesson: SgkLessonEntry | null;
  onSelectKnttCandidate: (lesson: SgkLessonEntry) => void;
  detectedOtherSeries: TextbookSeries;
  onOtherSeriesChange: (series: TextbookSeries) => void;
  detectedTitle: string;
  detectedTopic: string;
  detectedGrade: number;
  // Actions
  onBackToEntry: () => void;
  onOpenPrebuiltPlan: (lesson: SgkLessonEntry) => void;
  onOpenSgkLessonPdf: (lesson: SgkLessonEntry) => void;
  onProceedToCustomNew: (lesson: SgkLessonEntry | null) => void;
  onOpenPrebuiltLibrary: () => void;
  onOpenAiAssistant: () => void;
}

export default function ComposerStartStep({
  step,
  query,
  onQueryChange,
  gradeFilter,
  onGradeFilterChange,
  attachments,
  onAttachmentsChange,
  isAnalyzing,
  analyzeError,
  analyzeSummary,
  onLookupAndContinue,
  candidateKnttLessons,
  selectedKnttLesson,
  onSelectKnttCandidate,
  detectedOtherSeries,
  onOtherSeriesChange,
  detectedTitle,
  detectedTopic,
  detectedGrade,
  onBackToEntry,
  onOpenPrebuiltPlan,
  onOpenSgkLessonPdf,
  onProceedToCustomNew,
  onOpenPrebuiltLibrary,
  onOpenAiAssistant,
}: ComposerStartStepProps) {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const cameraInputRef = useRef<HTMLInputElement | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);

  const canContinue =
    (attachments.length > 0 || query.trim().length > 0) && !isAnalyzing;

  const processFiles = async (fileList: FileList | File[]) => {
    setUploadError(null);
    const files = Array.from(fileList);
    if (files.length === 0) return;

    if (attachments.length + files.length > MAX_ATTACHMENTS) {
      setUploadError(`Chỉ hỗ trợ tối đa ${MAX_ATTACHMENTS} ảnh/PDF mỗi lần.`);
      return;
    }

    const loaded: LessonAttachment[] = [];
    for (const file of files) {
      const isPdf = file.type === 'application/pdf' || file.name.toLowerCase().endsWith('.pdf');
      const isImage = file.type.startsWith('image/');
      if (!isPdf && !isImage) {
        setUploadError(
          `Tệp "${file.name}" không đúng định dạng (chỉ nhận ảnh PNG/JPG/WebP hoặc PDF).`
        );
        continue;
      }
      if (file.size > MAX_FILE_SIZE_BYTES) {
        setUploadError(`Tệp "${file.name}" vượt quá giới hạn 10 MB.`);
        continue;
      }

      const dataUrl = await new Promise<string>((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(String(reader.result ?? ''));
        reader.onerror = () => reject(new Error('Không thể đọc tệp'));
        reader.readAsDataURL(file);
      });

      const base64Data = dataUrl.includes(',') ? dataUrl.split(',')[1] : dataUrl;
      loaded.push({
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
        name: file.name,
        mimeType: file.type || (isPdf ? 'application/pdf' : 'image/png'),
        size: file.size,
        base64Data,
        previewUrl: isImage ? dataUrl : undefined,
      });
    }

    if (loaded.length > 0) {
      onAttachmentsChange([...attachments, ...loaded]);
    }
  };

  const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) await processFiles(e.target.files);
    e.target.value = '';
  };

  const handleDrop = async (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files?.length) await processFiles(e.dataTransfer.files);
  };

  const removeAttachment = (id: string) => {
    onAttachmentsChange(attachments.filter((a) => a.id !== id));
  };

  // ===================== STEP 1: ULTRA-CLEAN ENTRY SCREEN =====================
  if (step === 'entry') {
    return (
      <div className="mx-auto max-w-3xl space-y-5 py-2 sm:py-5">
        {/* Progress pill */}
        <div className="flex items-center justify-center gap-2 text-xs font-semibold text-[#8A796E]">
          <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#D96B38] font-mono text-[11px] font-bold text-white">
            1
          </span>
          <span className="text-[#2D241E]">Chụp ảnh / Nhập bài</span>
          <span className="h-px w-6 bg-[#E6D3C0]" />
          <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#EFE2D5] font-mono text-[11px] font-bold text-[#8A796E]">
            2
          </span>
          <span>Chọn hướng xử lý</span>
          <span className="h-px w-6 bg-[#E6D3C0]" />
          <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#EFE2D5] font-mono text-[11px] font-bold text-[#8A796E]">
            3
          </span>
          <span>Tuỳ chỉnh &amp; Soạn</span>
        </div>

        {/* Calm Headline */}
        <div className="text-center">
          <h1 className="font-display text-2xl font-bold tracking-tight text-[#2D241E] sm:text-3xl">
            Tạo giáo án Tin học lớp 10, 11, 12
          </h1>
          <p className="mx-auto mt-2 max-w-xl text-sm leading-relaxed text-[#5C4D43]">
            Chụp ảnh trang SGK hoặc nhập tên bài để tạo giáo án hoàn chỉnh (tự gắn mã Năng lực số, xuất Word &amp; PDF). Bộ{' '}
            <strong className="text-[#2D241E]">Kết nối tri thức</strong> đã có sẵn 93 bài;{' '}
            <strong className="text-[#2D241E]">Cánh diều</strong> &amp;{' '}
            <strong className="text-[#2D241E]">Chân trời sáng tạo</strong> cần chụp ảnh SGK để phân tích.
          </p>
        </div>

        {/* Single Calm Centered Card */}
        <section className="warm-card space-y-5 rounded-3xl p-5 sm:p-7">
          {/* Option A: Upload / Camera */}
          <input
            ref={fileInputRef}
            type="file"
            accept="application/pdf,image/*"
            multiple
            onChange={handleFileSelect}
            className="hidden"
          />
          <input
            ref={cameraInputRef}
            type="file"
            accept="image/*"
            capture="environment"
            onChange={handleFileSelect}
            className="hidden"
          />

          <div
            onDragOver={(e) => {
              e.preventDefault();
              setIsDragging(true);
            }}
            onDragLeave={() => setIsDragging(false)}
            onDrop={handleDrop}
            className={`flex flex-col items-center justify-center gap-3 rounded-2xl border-2 border-dashed px-5 py-7 text-center transition-all ${
              isDragging
                ? 'border-[#D96B38] bg-[#FFF1E4]'
                : 'border-[#E6CEB8] bg-[#FFF9F2]/90 hover:border-[#D96B38]'
            }`}
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#FDE6D2] text-[#D96B38]">
              <Camera className="h-6 w-6" />
            </div>
            <div>
              <p className="text-sm font-bold text-[#2D241E] sm:text-[15px]">
                Chụp hình hoặc tải trang sách giáo khoa
              </p>
              <p className="mt-0.5 text-xs text-[#7D6B5E]">
                Hỗ trợ tối đa {MAX_ATTACHMENTS} ảnh / tệp PDF (10 MB/tệp) — dùng tốt nhất cho Cánh diều, Chân trời sáng tạo hoặc tài liệu riêng
              </p>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-2.5 pt-1">
              <button
                type="button"
                onClick={() => cameraInputRef.current?.click()}
                className="warm-btn-primary inline-flex cursor-pointer items-center gap-1.5 rounded-xl px-4 py-2.5 text-xs font-semibold shadow-xs sm:text-sm"
              >
                <Camera className="h-4 w-4" />
                <span>Chụp ảnh ngay</span>
              </button>
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-[#DFC7B0] bg-white px-4 py-2.5 text-xs font-semibold text-[#5C4D43] transition-colors hover:border-[#D96B38]/60 hover:bg-[#FFF4E8] hover:text-[#2D241E] sm:text-sm"
              >
                <FileUp className="h-4 w-4 text-[#D96B38]" />
                <span>Chọn ảnh / PDF</span>
              </button>
            </div>
          </div>

          {uploadError && <p className="text-xs font-medium text-rose-700">{uploadError}</p>}

          {attachments.length > 0 && (
            <div className="space-y-2">
              <p className="text-xs font-semibold text-[#5C4D43]">
                Đã đính kèm {attachments.length}/{MAX_ATTACHMENTS} trang SGK
              </p>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {attachments.map((att, idx) => (
                  <div
                    key={att.id}
                    className="flex items-center justify-between gap-2.5 rounded-xl border border-[#EFE2D5] bg-[#FFF9F2] px-2.5 py-2"
                  >
                    <div className="flex min-w-0 items-center gap-2.5">
                      {att.previewUrl ? (
                        <img
                          src={att.previewUrl}
                          alt={att.name}
                          className="h-9 w-9 shrink-0 rounded-lg border border-[#E6D3C0] object-cover"
                        />
                      ) : (
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#FDE6D2] text-[#D96B38]">
                          {att.mimeType.includes('pdf') ? (
                            <Paperclip className="h-4 w-4" />
                          ) : (
                            <ImageIcon className="h-4 w-4" />
                          )}
                        </div>
                      )}
                      <p className="truncate text-xs font-semibold text-[#2D241E]">
                        Trang {idx + 1}: {att.name}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeAttachment(att.id)}
                      aria-label={`Xoá ${att.name}`}
                      className="shrink-0 cursor-pointer rounded-lg p-1 text-[#8A796E] hover:bg-rose-50 hover:text-rose-600"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Soft Divider */}
          <div className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-wider text-[#9A897E]">
            <span className="h-px flex-1 bg-[#EFE2D5]" />
            <span>Hoặc nhập tên / số bài học</span>
            <span className="h-px flex-1 bg-[#EFE2D5]" />
          </div>

          {/* Option B: Lesson Title / Search */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (canContinue) onLookupAndContinue();
            }}
            className="space-y-3"
          >
            <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
              <div className="relative flex-1">
                <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#9B887A]" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => onQueryChange(e.target.value)}
                  placeholder='VD: "Bài 1 Trí tuệ nhân tạo", "SQL lớp 11", "HTML", "Python"...'
                  className="w-full rounded-xl border border-[#E6D3C0] bg-[#FFF9F2]/60 py-3 pr-9 pl-10 text-sm font-medium text-[#2D241E] placeholder:text-[#9A897E] transition-colors focus:border-[#D96B38] focus:bg-white focus:outline-none"
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => onQueryChange('')}
                    aria-label="Xoá từ khoá"
                    className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded-lg p-1 text-[#8A796E] hover:text-[#2D241E] cursor-pointer"
                  >
                    <X className="h-4 w-4" />
                  </button>
                )}
              </div>

              <div className="flex shrink-0 items-center gap-1">
                {(['all', 10, 11, 12] as const).map((g) => (
                  <button
                    key={String(g)}
                    type="button"
                    onClick={() => onGradeFilterChange(g)}
                    className={`rounded-xl px-2.5 py-2.5 text-xs font-semibold transition-colors cursor-pointer ${
                      gradeFilter === g
                        ? 'bg-[#D96B38] text-white'
                        : 'bg-[#FFF3E6] text-[#5C4D43] hover:bg-[#FDE6D2]'
                    }`}
                  >
                    {g === 'all' ? 'Tất cả' : `Lớp ${g}`}
                  </button>
                ))}
              </div>
            </div>

            {analyzeError && (
              <div className="rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs text-rose-800">
                {analyzeError}
              </div>
            )}

            <button
              type="submit"
              disabled={!canContinue}
              className="warm-btn-primary flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2 rounded-2xl px-6 py-3 text-sm font-bold shadow-sm disabled:cursor-not-allowed disabled:bg-[#DDD1C5] disabled:text-[#8A796E] disabled:shadow-none sm:text-[15px]"
            >
              {isAnalyzing ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  <span>Đang đọc trang SGK &amp; tra cứu...</span>
                </>
              ) : (
                <>
                  <span>Tra cứu &amp; Tiếp tục</span>
                  <ArrowRight className="h-4 w-4" />
                </>
              )}
            </button>
          </form>
        </section>

        {/* Quiet Shortcut Links */}
        <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs text-[#6B5A4E]">
          <button
            type="button"
            onClick={onOpenPrebuiltLibrary}
            className="inline-flex cursor-pointer items-center gap-1.5 font-semibold text-[#5C4D43] transition-colors hover:text-[#B64E20]"
          >
            <Library className="h-3.5 w-3.5 text-[#D96B38]" />
            <span>Duyệt kho 93 giáo án sẵn KNTT</span>
          </button>
          <span className="text-[#DCCBBD]" aria-hidden="true">
            •
          </span>
          <button
            type="button"
            onClick={onOpenAiAssistant}
            className="inline-flex cursor-pointer items-center gap-1.5 font-semibold text-[#5C4D43] transition-colors hover:text-[#B64E20]"
          >
            <Sparkles className="h-3.5 w-3.5 text-[#D96B38]" />
            <span>Hỏi hướng dẫn &amp; ý tưởng từ Trợ lý AI</span>
          </button>
        </div>
      </div>
    );
  }

  // ===================== STEP 2: SMART BRANCHING CHOICE SCREEN =====================
  const isKnttMatched = selectedKnttLesson !== null;

  return (
    <div className="mx-auto max-w-4xl space-y-5 py-2 sm:py-4">
      {/* Progress pill */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBackToEntry}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-[#E6D3C0] bg-white px-3.5 py-2 text-xs font-semibold text-[#5C4D43] transition-colors hover:border-[#D96B38]/60 hover:text-[#2D241E]"
        >
          <ArrowLeft className="h-4 w-4 text-[#D96B38]" />
          <span>Quay lại chụp ảnh / nhập bài khác</span>
        </button>

        <div className="flex items-center gap-2 text-xs font-semibold text-[#8A796E]">
          <CheckCircle2 className="h-4 w-4 text-emerald-600" />
          <span>Nhập bài</span>
          <span className="h-px w-5 bg-[#D96B38]" />
          <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#D96B38] font-mono text-[11px] font-bold text-white">
            2
          </span>
          <span className="text-[#2D241E]">Chọn hướng xử lý</span>
          <span className="h-px w-5 bg-[#E6D3C0]" />
          <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#EFE2D5] font-mono text-[11px] font-bold text-[#8A796E]">
            3
          </span>
          <span>Tuỳ chỉnh</span>
        </div>
      </div>

      {/* Analysis summary banner if photos were uploaded */}
      {analyzeSummary && (
        <div className="flex items-start gap-2.5 rounded-2xl border border-[#E8D5C2] bg-[#FFF6EC] px-4 py-3 text-xs text-[#5C4D43]">
          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
          <div>
            <p className="font-semibold text-[#2D241E]">{analyzeSummary.message}</p>
            {analyzeSummary.detectedSections.length > 0 && (
              <div className="mt-1.5 flex flex-wrap gap-1.5">
                {analyzeSummary.detectedSections.slice(0, 6).map((s, i) => (
                  <span
                    key={`${s}-${i}`}
                    className="rounded-md bg-white px-2 py-0.5 text-[11px] font-medium text-[#5C4D43] ring-1 ring-[#EFE2D5]"
                  >
                    {s}
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {isKnttMatched ? (
        /* ============ CASE A: KNTT MATCH -> EXACTLY 2 CLEAR OPTIONS ============ */
        <div className="space-y-5">
          <section className="warm-card rounded-3xl p-5 sm:p-6">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-md bg-emerald-50 px-2.5 py-1 text-xs font-bold text-emerald-800 ring-1 ring-emerald-200">
                Tìm thấy trong bộ Kết nối tri thức
              </span>
              <span className="rounded-md bg-[#FFF3E6] px-2.5 py-1 font-mono text-xs font-bold text-[#B64E20]">
                Lớp {selectedKnttLesson.grade}
                {selectedKnttLesson.grade === 11 || selectedKnttLesson.grade === 12 ? ' ICT' : ''} ·{' '}
                {selectedKnttLesson.shortCode}
              </span>
            </div>

            <h1 className="mt-3 font-display text-xl font-bold text-[#2D241E] sm:text-2xl">
              {selectedKnttLesson.fullTitle}
            </h1>
            <p className="mt-1 text-sm text-[#6B5A4E]">
              {selectedKnttLesson.topicCode}. {selectedKnttLesson.topicName} · tr.
              {selectedKnttLesson.printedPageStart}–{selectedKnttLesson.printedPageEnd} ·{' '}
              {selectedKnttLesson.periods} tiết ({formatPeriodBreakdown(selectedKnttLesson)})
            </p>
            <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
              <span className="text-xs font-medium text-[#7D6B5E]">Mã NLS tự động:</span>
              {selectedKnttLesson.nlsCodes.map((code) => (
                <span
                  key={code}
                  className="rounded bg-[#FFF6EB] px-1.5 py-0.5 font-mono text-[11px] font-semibold text-[#9E4116] ring-1 ring-[#F2DFCB]"
                >
                  {code}
                </span>
              ))}
              <button
                type="button"
                onClick={() => onOpenSgkLessonPdf(selectedKnttLesson)}
                className="ml-auto inline-flex cursor-pointer items-center gap-1 rounded-lg border border-[#E6D3C0] bg-white px-2.5 py-1 text-xs font-semibold text-[#5C4D43] hover:bg-[#FFF4E8]"
              >
                <BookOpen className="h-3.5 w-3.5 text-[#D96B38]" />
                <span>
                  {selectedKnttLesson.pdfAvailable === false
                    ? 'Xem Mục lục SGK'
                    : 'Xem trang SGK'}
                </span>
              </button>
            </div>

            {candidateKnttLessons.length > 1 && (
              <div className="mt-4 border-t border-[#F1E4D7] pt-3.5">
                <p className="mb-2 text-[11px] font-semibold uppercase tracking-wide text-[#8A796E]">
                  Không phải bài này? Chọn nhanh bài khớp khác:
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {candidateKnttLessons.slice(0, 6).map((cand) => {
                    const active = cand.id === selectedKnttLesson.id;
                    return (
                      <button
                        key={cand.id}
                        type="button"
                        onClick={() => onSelectKnttCandidate(cand)}
                        className={`cursor-pointer rounded-xl border px-3 py-1.5 text-xs font-medium transition-colors ${
                          active
                            ? 'border-[#D96B38] bg-[#FFF1E4] font-semibold text-[#9A4219]'
                            : 'border-[#E6D3C0] bg-white text-[#5C4D43] hover:bg-[#FFF9F2]'
                        }`}
                      >
                        L{cand.grade} · {cand.shortCode}: {cand.title}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </section>

          <div className="text-center">
            <h2 className="font-display text-base font-bold text-[#2D241E]">
              Thầy/cô muốn làm gì tiếp theo với bài học này?
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {/* Option 1: Ready-made lesson plan */}
            <button
              type="button"
              onClick={() => onOpenPrebuiltPlan(selectedKnttLesson)}
              className="group flex flex-col justify-between rounded-3xl border-2 border-[#D96B38]/65 bg-[#FFF6EC] p-6 text-left shadow-[0_10px_28px_rgba(217,107,56,0.12)] transition-all hover:border-[#D96B38] hover:bg-[#FFF2E2] cursor-pointer"
            >
              <div>
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#D96B38] text-white shadow-sm">
                  <FileCheck2 className="h-6 w-6" />
                </div>
                <span className="mt-4 inline-block rounded-md bg-[#FDE6D2] px-2 py-0.5 text-[11px] font-bold text-[#9A4219]">
                  Nhanh nhất · Có sẵn
                </span>
                <h3 className="mt-2 font-display text-lg font-bold text-[#2D241E]">
                  Gợi ý giáo án sẵn có
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#5C4D43]">
                  Mở ngay giáo án chuẩn CV 5512 đã soạn sẵn cho bài này (đủ tiết học, câu hỏi, bài tập &amp; mã NLS NC1). Chỉnh sửa trực tiếp và tải Word tức thì.
                </p>
              </div>
              <div className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-[#B64E20] group-hover:translate-x-0.5 transition-transform">
                <span>Mở giáo án sẵn</span>
                <ArrowRight className="h-4 w-4" />
              </div>
            </button>

            {/* Option 2: Customize & generate fresh */}
            <button
              type="button"
              onClick={() => onProceedToCustomNew(selectedKnttLesson)}
              className="group flex flex-col justify-between rounded-3xl border border-[#E6D3C0] bg-white p-6 text-left shadow-[0_8px_24px_rgba(180,100,40,0.06)] transition-all hover:border-[#D96B38] hover:bg-[#FFFBF6] cursor-pointer"
            >
              <div>
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#FDE6D2] text-[#D96B38]">
                  <Sparkles className="h-6 w-6" />
                </div>
                <span className="mt-4 inline-block rounded-md bg-[#F5ECE2] px-2 py-0.5 text-[11px] font-bold text-[#5C4D43]">
                  Linh hoạt theo ý mình
                </span>
                <h3 className="mt-2 font-display text-lg font-bold text-[#2D241E]">
                  Tự tạo giáo án mới theo ý bản thân
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#5C4D43]">
                  Đi tới bước tuỳ chỉnh số tiết, lý thuyết hay thực hành, số lượng câu hỏi / bài tập riêng và nhập ý tưởng dạy học của thầy/cô để AI soạn mới.
                </p>
              </div>
              <div className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-[#2D241E] group-hover:text-[#B64E20] group-hover:translate-x-0.5 transition-all">
                <span>Tuỳ chỉnh &amp; soạn mới</span>
                <ArrowRight className="h-4 w-4" />
              </div>
            </button>
          </div>
        </div>
      ) : (
        /* ============ CASE B: NON-KNTT / OTHER TEXTBOOK -> ONLY 1 CLEAN ACTION ============ */
        <div className="mx-auto max-w-2xl space-y-4">
          <section className="warm-card space-y-5 rounded-3xl p-6">
            <div className="flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-4">
              <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-amber-700" />
              <div className="text-xs leading-relaxed text-amber-950">
                <p className="text-sm font-bold">
                  Bài học ngoài kho Kết nối tri thức (chỉ soạn giáo án mới)
                </p>
                <p className="mt-1">
                  Hiện ứng dụng chỉ có giáo án soạn sẵn cho bộ{' '}
                  <strong>Kết nối tri thức với cuộc sống</strong>. Với bộ sách khác hoặc bài học tự nhập, hệ thống sẽ phân tích nội dung bạn cung cấp và hỗ trợ bạn tự soạn giáo án mới.
                </p>
              </div>
            </div>

            <div className="space-y-2 rounded-2xl bg-[#FFF9F2] p-4 text-sm">
              <p className="font-semibold text-[#2D241E]">
                <FileText className="mr-1.5 inline h-4 w-4 text-[#D96B38]" />
                {detectedTitle || query || 'Bài học từ ảnh SGK đã tải lên'}
              </p>
              {detectedTopic && (
                <p className="text-xs text-[#6B5A4E]">Chủ đề: {detectedTopic}</p>
              )}
              <p className="text-xs text-[#6B5A4E]">
                Lớp {detectedGrade} ·{' '}
                {attachments.length > 0
                  ? `Đã đính kèm ${attachments.length} trang ảnh/PDF`
                  : 'Chưa đính kèm ảnh SGK (bạn vẫn có thể dán nội dung ở bước sau)'}
              </p>
            </div>

            <div>
              <p className="mb-2 text-xs font-semibold text-[#5C4D43]">
                Xác nhận bộ sách giáo khoa của bài này:
              </p>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                {OTHER_TEXTBOOKS.map((opt) => {
                  const active = detectedOtherSeries === opt.value;
                  return (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => onOtherSeriesChange(opt.value)}
                      className={`cursor-pointer rounded-xl border px-3 py-2.5 text-xs font-semibold transition-colors ${
                        active
                          ? 'border-amber-500 bg-amber-50 text-amber-950'
                          : 'border-[#E6D3C0] bg-white text-[#5C4D43] hover:bg-[#FFF9F2]'
                      }`}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <button
              type="button"
              onClick={() => onProceedToCustomNew(null)}
              className="warm-btn-primary flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2 rounded-2xl px-6 py-3 text-sm font-bold shadow-sm"
            >
              <Sparkles className="h-4 w-4" />
              <span>Phân tích &amp; Soạn giáo án mới</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </section>
        </div>
      )}
    </div>
  );
}
