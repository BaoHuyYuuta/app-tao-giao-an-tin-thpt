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
  Globe,
  Image as ImageIcon,
  Library,
  Loader2,
  Paperclip,
  Search,
  Sparkles,
  Trash2,
  User,
  UserCircle2,
  X,
} from 'lucide-react';
import heroLessonStudioImg from '../assets/images/hero_lesson_studio_1797763564895.jpg';
import cardTin10Img from '../assets/images/card_tin10_foundations_1797765153225.jpg';
import cardTin11Img from '../assets/images/card_tin11_database_1797765154260.jpg';
import cardTin12Img from '../assets/images/card_tin12_ai_web_1797765154842.jpg';
import {
  BotanicalCornerSvg,
  CloudSyncVector,
  StandardDocVector,
  StepBranchVector,
  StepCameraVector,
  StepExportVector,
  TextbookStackVector,
  WordPdfExportVector,
} from './FriendlyVectors.tsx';
import type { SgkLessonEntry } from '../data/sgk10KnttData.ts';
import {
  formatPeriodBreakdown,
  getBooksForGrade,
  getSgkLessonsForGrade,
  getSgkTopicsForGrade,
  TOTAL_PREBUILT_PLAN_COUNT,
  type LoadedSgkGrade,
  type SgkTrackKey,
} from '../data/sgkCatalog.ts';
import type {
  LessonAttachment,
  PublicLessonPlanEntry,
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
  onOpenSgkLibrary?: () => void;
  onOpenAccount?: () => void;
  onOpenGradeInPrebuilt?: (grade: LoadedSgkGrade, track?: SgkTrackKey) => void;
  communityPlans?: PublicLessonPlanEntry[];
  onOpenCommunityPlan?: (entry: PublicLessonPlanEntry) => void;
}

const GRADE_SHOWCASE_META: {
  grade: LoadedSgkGrade;
  title: string;
  subtitle: string;
  image: string;
  imageAlt: string;
  accentBg: string;
  accentText: string;
  featuredIndices: number[];
}[] = [
  {
    grade: 10,
    title: 'Tin học 10',
    subtitle: 'Chương trình chung (không chia ICT/CS): máy tính, mạng, đồ hoạ & Python',
    image: cardTin10Img,
    imageAlt: 'Minh họa Tin học 10 với máy tính, sơ đồ thuật toán và sách học',
    accentBg: 'bg-[#FDE6D2]',
    accentText: 'text-[#9A4219]',
    featuredIndices: [0, 15],
  },
  {
    grade: 11,
    title: 'Tin học 11 (ICT & CS)',
    subtitle: 'Chia 2 định hướng: THƯD (CSDL, GIMP/Video) & KHMT (Mảng, thuật toán, mô đun)',
    image: cardTin11Img,
    imageAlt: 'Minh họa Tin học 11 với cơ sở dữ liệu, thuật toán và chỉnh sửa ảnh',
    accentBg: 'bg-[#E6EFE7]',
    accentText: 'text-[#31593F]',
    featuredIndices: [0, 9],
  },
  {
    grade: 12,
    title: 'Tin học 12 (ICT & CS)',
    subtitle: 'Chia 2 định hướng: THƯD (Web, thiết bị số) & KHMT (Mạng, Học máy, KHDL)',
    image: cardTin12Img,
    imageAlt: 'Minh họa Tin học 12 với giao diện web, học máy và khoa học dữ liệu',
    accentBg: 'bg-[#FDF0D5]',
    accentText: 'text-[#8C5E0A]',
    featuredIndices: [0, 6],
  },
];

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
  onOpenSgkLibrary,
  onOpenAccount,
  onOpenGradeInPrebuilt,
  communityPlans = [],
  onOpenCommunityPlan,
}: ComposerStartStepProps) {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const cameraInputRef = useRef<HTMLInputElement | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const [failedGradeImgs, setFailedGradeImgs] = useState<Record<number, boolean>>({});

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

    const compressImageToDataUrl = (file: File): Promise<{ dataUrl: string; mimeType: string }> =>
      new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onerror = () => reject(new Error('Không thể đọc tệp'));
        reader.onload = () => {
          const originalUrl = String(reader.result ?? '');
          // Skip non-raster or animated formats
          if (!file.type.startsWith('image/') || file.type === 'image/gif' || file.type === 'image/svg+xml') {
            resolve({ dataUrl: originalUrl, mimeType: file.type || 'image/png' });
            return;
          }
          const img = new Image();
          img.onload = () => {
            try {
              const MAX_DIM = 1600;
              let { width, height } = img;
              if (width > MAX_DIM || height > MAX_DIM) {
                const scale = MAX_DIM / Math.max(width, height);
                width = Math.round(width * scale);
                height = Math.round(height * scale);
              }
              const canvas = document.createElement('canvas');
              canvas.width = width;
              canvas.height = height;
              const ctx = canvas.getContext('2d');
              if (!ctx) {
                resolve({ dataUrl: originalUrl, mimeType: file.type || 'image/jpeg' });
                return;
              }
              ctx.fillStyle = '#FFFFFF';
              ctx.fillRect(0, 0, width, height);
              ctx.drawImage(img, 0, 0, width, height);
              const compressed = canvas.toDataURL('image/jpeg', 0.8);
              resolve({ dataUrl: compressed, mimeType: 'image/jpeg' });
            } catch {
              resolve({ dataUrl: originalUrl, mimeType: file.type || 'image/jpeg' });
            }
          };
          img.onerror = () => resolve({ dataUrl: originalUrl, mimeType: file.type || 'image/png' });
          img.src = originalUrl;
        };
        reader.readAsDataURL(file);
      });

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

      const { dataUrl, mimeType } = isImage
        ? await compressImageToDataUrl(file)
        : {
            dataUrl: await new Promise<string>((resolve, reject) => {
              const reader = new FileReader();
              reader.onload = () => resolve(String(reader.result ?? ''));
              reader.onerror = () => reject(new Error('Không thể đọc tệp'));
              reader.readAsDataURL(file);
            }),
            mimeType: file.type || 'application/pdf',
          };

      const base64Data = dataUrl.includes(',') ? dataUrl.split(',')[1] : dataUrl;
      loaded.push({
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
        name: file.name,
        mimeType,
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

  // ===================== STEP 1: FRIENDLY ILLUSTRATED ENTRY WORKSPACE =====================
  if (step === 'entry') {
    const totalLessonsCount = TOTAL_PREBUILT_PLAN_COUNT;

    return (
      <div className="mx-auto max-w-7xl space-y-6 py-1 sm:py-3">
        {/* ROW 1: Warm 2-column Hero with Bespoke Illustration + Visual 3-Step Strip */}
        <section className="warm-card relative overflow-hidden rounded-3xl">
          <BotanicalCornerSvg className="pointer-events-none absolute -right-2 -bottom-2 hidden h-32 w-32 opacity-70 lg:block" />
          <div className="grid grid-cols-1 items-stretch lg:grid-cols-12">
            <div className="relative flex flex-col justify-between gap-6 p-6 sm:p-8 lg:col-span-7">
              <div>
                <p className="text-xs font-semibold text-[#B64E20]">
                  Tin học THPT · Lớp 10, 11, 12 · Tự gắn mã Năng lực số
                </p>
                <h1 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#2D241E] sm:text-[36px] sm:leading-[1.16]">
                  Tạo giáo án Tin học lớp 10, 11, 12
                </h1>
                <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#5C4D43] sm:text-[15px]">
                  Chụp ảnh trang SGK hoặc nhập tên bài để tạo giáo án hoàn chỉnh, chỉnh sửa dễ dàng và tải file Word / PDF. Bộ{' '}
                  <strong className="text-[#2D241E]">Kết nối tri thức</strong> đã có sẵn{' '}
                  <span className="font-mono font-semibold tabular-nums text-[#2D241E]">
                    {totalLessonsCount}
                  </span>{' '}
                  bài; <strong className="text-[#2D241E]">Cánh diều</strong> &amp;{' '}
                  <strong className="text-[#2D241E]">Chân trời sáng tạo</strong> cần chụp ảnh SGK để phân tích.
                </p>

                {/* Quiet unboxed factual summary line */}
                <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium text-[#7D6B5E]">
                  <span>
                    <strong className="font-mono font-bold tabular-nums text-[#2D241E]">
                      {totalLessonsCount}
                    </strong>{' '}
                    giáo án sẵn KNTT
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>Chuẩn CV 5512 &amp; TT 02/2025</span>
                  <span aria-hidden="true">·</span>
                  <span>Xuất Word &amp; PDF A4</span>
                  {communityPlans.length > 0 && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span>
                        <strong className="font-mono font-bold tabular-nums text-[#31593F]">
                          {communityPlans.length}
                        </strong>{' '}
                        bài cộng đồng chia sẻ
                      </span>
                    </>
                  )}
                </div>
              </div>

              {/* Friendly Vector 3-Step Walkthrough */}
              <div className="grid grid-cols-1 gap-3 border-t border-[#F2E5D8] pt-5 sm:grid-cols-3">
                <div className="flex items-center gap-3">
                  <StepCameraVector className="h-11 w-11 shrink-0" />
                  <div className="min-w-0 text-xs">
                    <p className="font-bold text-[#2D241E]">1. Nhập bài</p>
                    <p className="text-[#6B5A4E]">Chụp ảnh hoặc gõ tên</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <StepBranchVector className="h-11 w-11 shrink-0" />
                  <div className="min-w-0 text-xs">
                    <p className="font-bold text-[#2D241E]">2. Chọn cách làm</p>
                    <p className="text-[#6B5A4E]">Có sẵn hoặc soạn mới</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <StepExportVector className="h-11 w-11 shrink-0" />
                  <div className="min-w-0 text-xs">
                    <p className="font-bold text-[#2D241E]">3. Tải giáo án</p>
                    <p className="text-[#6B5A4E]">Xuất Word &amp; PDF A4</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative min-h-[220px] bg-[#FFF4E8] lg:col-span-5">
              {!heroImgFailed ? (
                <img
                  src={heroLessonStudioImg}
                  alt="Minh họa bàn làm việc soạn giáo án Tin học THPT với sách giáo khoa, máy tính và cây xanh"
                  referrerPolicy="no-referrer"
                  onError={() => setHeroImgFailed(true)}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#FDE6D2] via-[#FFF4E8] to-[#E6EFE7] p-8">
                  <TextbookStackVector className="h-28 w-36" />
                </div>
              )}
            </div>
          </div>
        </section>

        {/* ROW 2: Clear Side-by-Side Primary Action Card (Option 1: Camera | Option 2: Search) */}
        <section className="warm-card rounded-3xl p-5 sm:p-7">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-display text-lg font-bold text-[#2D241E]">
              Bắt đầu chọn bài học
            </h2>
            <span className="text-xs text-[#7D6B5E]">
              Chọn 1 trong 2 cách bên dưới (hoặc kết hợp cả hai)
            </span>
          </div>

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

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch">
            {/* Left Half: Upload / Camera */}
            <div className="flex flex-col gap-3 lg:col-span-6 lg:border-r lg:border-[#F2E5D8] lg:pr-6">
              <div className="text-xs font-semibold text-[#B64E20]">
                Cách 1 · Chụp hình hoặc tải trang SGK
              </div>

              <div
                onDragOver={(e) => {
                  e.preventDefault();
                  setIsDragging(true);
                }}
                onDragLeave={() => setIsDragging(false)}
                onDrop={handleDrop}
                className={`flex flex-1 flex-col items-center justify-center gap-3 rounded-2xl border-2 border-dashed px-5 py-7 text-center transition-all ${
                  isDragging
                    ? 'border-[#D96B38] bg-[#FFF1E4]'
                    : 'border-[#E6CEB8] bg-[#FFF9F2]/90 hover:border-[#D96B38]'
                }`}
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#FDE6D2] text-[#D96B38]">
                  <Camera className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-sm font-bold text-[#2D241E]">
                    Kéo thả ảnh hoặc bấm chọn từ máy
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[#7D6B5E]">
                    Tối đa {MAX_ATTACHMENTS} ảnh/PDF (10 MB/tệp) — khuyên dùng cho Cánh diều &amp; Chân trời sáng tạo
                  </p>
                </div>
                <div className="flex flex-wrap items-center justify-center gap-2.5 pt-1">
                  <button
                    type="button"
                    onClick={() => cameraInputRef.current?.click()}
                    className="warm-btn-primary inline-flex cursor-pointer items-center gap-1.5 rounded-xl px-4 py-2.5 text-xs font-semibold sm:text-sm"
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
                        className="flex items-center justify-between gap-2 rounded-xl border border-[#EFE2D5] bg-[#FFF9F2] px-2.5 py-2"
                      >
                        <div className="flex min-w-0 items-center gap-2">
                          {att.previewUrl ? (
                            <img
                              src={att.previewUrl}
                              alt={att.name}
                              className="h-8 w-8 shrink-0 rounded-lg border border-[#E6D3C0] object-cover"
                            />
                          ) : (
                            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#FDE6D2] text-[#D96B38]">
                              {att.mimeType.includes('pdf') ? (
                                <Paperclip className="h-4 w-4" />
                              ) : (
                                <ImageIcon className="h-4 w-4" />
                              )}
                            </div>
                          )}
                          <p className="truncate text-xs font-semibold text-[#2D241E]">
                            Tr.{idx + 1}: {att.name}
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
            </div>

            {/* Right Half: Lesson Search + Primary CTA */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (canContinue) onLookupAndContinue();
              }}
              className="flex flex-col justify-between gap-4 lg:col-span-6"
            >
              <div className="space-y-4">
                <div className="text-xs font-semibold text-[#B64E20]">
                  Cách 2 · Nhập tên hoặc số bài học
                </div>

                <div>
                  <label
                    htmlFor="composer-entry-query"
                    className="mb-1.5 block text-xs font-semibold text-[#5C4D43]"
                  >
                    Tên bài hoặc từ khoá
                  </label>
                  <div className="relative">
                    <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#9B887A]" />
                    <input
                      id="composer-entry-query"
                      type="text"
                      value={query}
                      onChange={(e) => onQueryChange(e.target.value)}
                      placeholder='VD: "Bài 1 Trí tuệ nhân tạo", "SQL lớp 11", "Python"...'
                      className="w-full rounded-xl border border-[#E6D3C0] bg-[#FFF9F2]/60 py-3 pr-9 pl-10 text-sm font-medium text-[#2D241E] placeholder:text-[#9A897E] transition-colors focus:border-[#D96B38] focus:bg-white focus:outline-none"
                    />
                    {query && (
                      <button
                        type="button"
                        onClick={() => onQueryChange('')}
                        aria-label="Xoá từ khoá"
                        className="absolute top-1/2 right-2.5 -translate-y-1/2 cursor-pointer rounded-lg p-1 text-[#8A796E] hover:text-[#2D241E]"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    )}
                  </div>
                </div>

                <div>
                  <span className="mb-1.5 block text-xs font-semibold text-[#5C4D43]">
                    Lọc nhanh theo khối lớp
                  </span>
                  <div className="flex flex-wrap items-center gap-1.5">
                    {(['all', 10, 11, 12] as const).map((g) => (
                      <button
                        key={String(g)}
                        type="button"
                        onClick={() => onGradeFilterChange(g)}
                        className={`cursor-pointer rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors ${
                          gradeFilter === g
                            ? 'bg-[#D96B38] text-white'
                            : 'bg-[#FFF3E6] text-[#5C4D43] hover:bg-[#FDE6D2]'
                        }`}
                      >
                        {g === 'all' ? 'Tất cả lớp' : `Lớp ${g}`}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2 text-xs text-[#7D6B5E]">
                  <span>Gợi ý nhanh:</span>
                  {['Trí tuệ nhân tạo', 'HTML', 'SQL', 'Python'].map((chip) => (
                    <button
                      key={chip}
                      type="button"
                      onClick={() => onQueryChange(chip)}
                      className="cursor-pointer font-semibold text-[#B64E20] underline-offset-2 hover:underline"
                    >
                      {chip}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-2.5 pt-2">
                {analyzeError && (
                  <div className="rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs text-rose-800">
                    {analyzeError}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={!canContinue}
                  className="warm-btn-primary flex min-h-[50px] w-full cursor-pointer items-center justify-center gap-2 rounded-2xl px-6 py-3 text-sm font-bold disabled:cursor-not-allowed disabled:bg-[#DDD1C5] disabled:text-[#8A796E] disabled:shadow-none sm:text-[15px]"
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
              </div>
            </form>
          </div>
        </section>

        {/* ROW 3: 4 Friendly Big-Tap Shortcut Tiles */}
        <section className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
          <button
            type="button"
            onClick={onOpenPrebuiltLibrary}
            className="warm-card warm-card-hover flex cursor-pointer items-start gap-3.5 rounded-2xl p-4 text-left"
          >
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#FDE6D2] text-[#D96B38]">
              <FileCheck2 className="h-5 w-5" />
            </span>
            <div>
              <p className="text-sm font-bold text-[#2D241E]">
                Giáo án sẵn ({totalLessonsCount} bài)
              </p>
              <p className="mt-0.5 text-xs leading-relaxed text-[#6B5A4E]">
                Kho KNTT lớp 10–12 &amp; giáo án cộng đồng chia sẻ
              </p>
            </div>
          </button>

          <button
            type="button"
            onClick={() => (onOpenSgkLibrary ? onOpenSgkLibrary() : onOpenPrebuiltLibrary())}
            className="warm-card warm-card-hover flex cursor-pointer items-start gap-3.5 rounded-2xl p-4 text-left"
          >
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#E6EFE7] text-[#3F6B4E]">
              <Library className="h-5 w-5" />
            </span>
            <div>
              <p className="text-sm font-bold text-[#2D241E]">Kho SGK gốc</p>
              <p className="mt-0.5 text-xs leading-relaxed text-[#6B5A4E]">
                Tra cứu nhanh theo trang in và trang PDF
              </p>
            </div>
          </button>

          <button
            type="button"
            onClick={onOpenAiAssistant}
            className="warm-card warm-card-hover flex cursor-pointer items-start gap-3.5 rounded-2xl p-4 text-left"
          >
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#FDF0D5] text-[#B37A10]">
              <Sparkles className="h-5 w-5" />
            </span>
            <div>
              <p className="text-sm font-bold text-[#2D241E]">Trợ lý AI gợi ý</p>
              <p className="mt-0.5 text-xs leading-relaxed text-[#6B5A4E]">
                Hỏi cách dùng, ý tưởng khởi động &amp; bài tập
              </p>
            </div>
          </button>

          <button
            type="button"
            onClick={() => (onOpenAccount ? onOpenAccount() : onOpenAiAssistant())}
            className="warm-card warm-card-hover flex cursor-pointer items-start gap-3.5 rounded-2xl p-4 text-left"
          >
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#F3EAE2] text-[#7D5742]">
              <UserCircle2 className="h-5 w-5" />
            </span>
            <div>
              <p className="text-sm font-bold text-[#2D241E]">Cá nhân &amp; Đồng bộ</p>
              <p className="mt-0.5 text-xs leading-relaxed text-[#6B5A4E]">
                Google, Email/Mật khẩu hoặc lưu ngay tại máy
              </p>
            </div>
          </button>
        </section>

        {/* ROW 4: Illustrated Grade Showcase Cards (Tin 10 / 11 ICT / 12 ICT) */}
        <section className="space-y-4">
          <div className="flex flex-wrap items-end justify-between gap-2 px-0.5">
            <div>
              <h2 className="font-display text-lg font-bold text-[#2D241E] sm:text-xl">
                Khám phá nhanh theo khối lớp
              </h2>
              <p className="mt-0.5 text-xs text-[#6B5A4E] sm:text-sm">
                Bấm chọn bài tiêu biểu để mở giáo án soạn sẵn ngay lập tức
              </p>
            </div>
            <button
              type="button"
              onClick={onOpenPrebuiltLibrary}
              className="inline-flex cursor-pointer items-center gap-1 text-xs font-bold text-[#B64E20] hover:underline sm:text-sm"
            >
              <span>Xem toàn bộ {totalLessonsCount} bài</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {GRADE_SHOWCASE_META.map((item) => {
              const gradeLessons = getSgkLessonsForGrade(item.grade);
              const gradeTopics = getSgkTopicsForGrade(item.grade);
              const featured = item.featuredIndices
                .map((idx) => gradeLessons[idx])
                .filter((lesson): lesson is SgkLessonEntry => Boolean(lesson));
              const imgFailed = Boolean(failedGradeImgs[item.grade]);

              return (
                <article
                  key={item.grade}
                  className="warm-card flex flex-col overflow-hidden rounded-3xl"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#FFF4E8]">
                    {!imgFailed ? (
                      <img
                        src={item.image}
                        alt={item.imageAlt}
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setFailedGradeImgs((prev) => ({ ...prev, [item.grade]: true }))
                        }
                        className="h-full w-full object-cover transition-transform duration-300 hover:scale-[1.03]"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#FDE6D2] via-[#FFF4E8] to-[#E6EFE7] p-6">
                        <TextbookStackVector className="h-24 w-28" />
                      </div>
                    )}
                  </div>

                  <div className="flex flex-1 flex-col justify-between gap-4 p-5">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 text-xs text-[#6B5A4E]">
                        <span className="font-mono font-semibold tabular-nums text-[#2D241E]">
                          {item.grade === 10
                            ? `${gradeLessons.length} bài`
                            : getBooksForGrade(item.grade)
                                .map((b) => `${b.track} ${b.lessonCount}`)
                                .join(' · ')}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono tabular-nums">
                          {item.grade === 10 ? `${gradeTopics.length} chủ đề` : '2 sách'}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>KNTT</span>
                      </div>
                      <h3 className="mt-1.5 font-display text-lg font-bold text-[#2D241E]">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-[#6B5A4E]">
                        {item.subtitle}
                      </p>

                      {featured.length > 0 && (
                        <div className="mt-3.5 space-y-1.5 border-t border-[#F2E5D8] pt-3">
                          <p className="text-[11px] font-semibold text-[#8A796E]">
                            Mở nhanh bài tiêu biểu:
                          </p>
                          {featured.map((lesson) => (
                            <button
                              key={lesson.id}
                              type="button"
                              onClick={() => onOpenPrebuiltPlan(lesson)}
                              className="flex w-full cursor-pointer items-center justify-between gap-2 rounded-xl border border-[#F2E5D8] bg-[#FFFBF6] px-3 py-2 text-left text-xs transition-colors hover:border-[#D96B38]/60 hover:bg-[#FFF2E4]"
                            >
                              <span className="min-w-0 truncate font-medium text-[#2D241E]">
                                {lesson.shortCode}: {lesson.title}
                              </span>
                              <ArrowRight className="h-3.5 w-3.5 shrink-0 text-[#D96B38]" />
                            </button>
                          ))}
                        </div>
                      )}
                    </div>

                    {item.grade === 10 ? (
                      <button
                        type="button"
                        onClick={() =>
                          onOpenGradeInPrebuilt
                            ? onOpenGradeInPrebuilt(10, 'unified')
                            : onOpenPrebuiltLibrary()
                        }
                        className={`inline-flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-xl px-4 py-2.5 text-xs font-bold transition-opacity hover:opacity-90 ${item.accentBg} ${item.accentText}`}
                      >
                        <span>Xem kho Tin học 10</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                    ) : (
                      <div className="grid grid-cols-2 gap-2">
                        <button
                          type="button"
                          onClick={() =>
                            onOpenGradeInPrebuilt
                              ? onOpenGradeInPrebuilt(item.grade, 'ICT')
                              : onOpenPrebuiltLibrary()
                          }
                          className="inline-flex cursor-pointer items-center justify-center gap-1 rounded-xl bg-[#E6EFE7] px-3 py-2.5 text-xs font-bold text-[#2D593D] transition-opacity hover:opacity-90"
                        >
                          <span>THƯD (ICT)</span>
                          <ArrowRight className="h-3.5 w-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            onOpenGradeInPrebuilt
                              ? onOpenGradeInPrebuilt(item.grade, 'CS')
                              : onOpenPrebuiltLibrary()
                          }
                          className="inline-flex cursor-pointer items-center justify-center gap-1 rounded-xl bg-[#E6EEF8] px-3 py-2.5 text-xs font-bold text-[#1D4E89] transition-opacity hover:opacity-90"
                        >
                          <span>KHMT (CS)</span>
                          <ArrowRight className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* ROW 5: Community Shared Plans Strip (shown when teachers have shared plans) */}
        {communityPlans.length > 0 && onOpenCommunityPlan && (
          <section className="warm-card rounded-3xl p-5 sm:p-6">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#E6EFE7] text-[#3F6B4E]">
                  <Globe className="h-4 w-4" />
                </span>
                <div>
                  <h2 className="font-display text-base font-bold text-[#2D241E]">
                    Giáo án mới từ cộng đồng giáo viên
                  </h2>
                  <p className="text-xs text-[#6B5A4E]">
                    Được thầy cô khác biên soạn, chỉnh sửa và đăng công khai tham khảo
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={onOpenPrebuiltLibrary}
                className="inline-flex cursor-pointer items-center gap-1 text-xs font-bold text-[#B64E20] hover:underline"
              >
                <span>Mở mục Giáo án sẵn</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>

            <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
              {communityPlans.slice(0, 3).map((entry) => (
                <button
                  key={entry.id}
                  type="button"
                  onClick={() => onOpenCommunityPlan(entry)}
                  className="group flex cursor-pointer flex-col justify-between gap-2 rounded-2xl border border-[#EFE2D5] bg-[#FFFBF6] p-4 text-left transition-colors hover:border-[#D96B38]/60 hover:bg-[#FFF4E8]"
                >
                  <div>
                    <div className="flex items-center gap-2 text-[11px] text-[#7D6B5E]">
                      <span className="font-mono font-semibold text-[#B64E20]">
                        Lớp {entry.grade}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="truncate">{entry.textbookSeries}</span>
                    </div>
                    <p className="mt-1 line-clamp-2 text-sm font-bold text-[#2D241E]">
                      {entry.title}
                    </p>
                  </div>
                  <div className="flex items-center justify-between gap-2 text-xs text-[#6B5A4E]">
                    <span className="inline-flex min-w-0 items-center gap-1 truncate">
                      <User className="h-3.5 w-3.5 shrink-0 text-[#8A796E]" />
                      <span className="truncate">{entry.authorName}</span>
                    </span>
                    <ArrowRight className="h-3.5 w-3.5 shrink-0 text-[#D96B38] transition-transform group-hover:translate-x-0.5" />
                  </div>
                </button>
              ))}
            </div>
          </section>
        )}

        {/* ROW 6: Compact 3-Column Teaching Studio Highlights */}
        <section className="warm-card rounded-3xl p-5 sm:p-6">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3 md:gap-0">
            <div className="flex items-start gap-4 md:pr-6">
              <StandardDocVector className="h-14 w-14 shrink-0" />
              <div>
                <h3 className="font-display text-sm font-bold text-[#2D241E]">
                  Đúng khung CV 5512 &amp; TT 02/2025
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[#6B5A4E]">
                  Cấu trúc đủ mục tiêu, thiết bị, tiến trình 4 hoạt động và tự động lồng ghép mã Năng lực số phù hợp từng bài.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 border-t border-[#F2E5D8] pt-5 md:border-t-0 md:border-l md:px-6 md:pt-0">
              <WordPdfExportVector className="h-14 w-14 shrink-0" />
              <div>
                <h3 className="font-display text-sm font-bold text-[#2D241E]">
                  Sửa trực tiếp &amp; tải Word / PDF A4
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[#6B5A4E]">
                  Chỉnh lại câu hỏi, bài tập hay ghi chú ngay trên trang xem rồi xuất file Word để tinh chỉnh hoặc PDF sẵn sàng in.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 border-t border-[#F2E5D8] pt-5 md:border-t-0 md:border-l md:pl-6 md:pt-0">
              <CloudSyncVector className="h-14 w-14 shrink-0" />
              <div>
                <h3 className="font-display text-sm font-bold text-[#2D241E]">
                  Lưu linh hoạt &amp; chia sẻ đồng nghiệp
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[#6B5A4E]">
                  Dùng ngay không cần tài khoản trên thiết bị, hoặc đăng nhập Google / Email để đồng bộ nhiều máy và đóng góp cộng đồng.
                </p>
              </div>
            </div>
          </div>
        </section>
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
