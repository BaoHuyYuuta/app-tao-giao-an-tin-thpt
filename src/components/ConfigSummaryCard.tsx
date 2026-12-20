import {
  AlertTriangle,
  BookmarkCheck,
  BookOpen,
  CheckCircle2,
  ClipboardList,
  Compass,
  Cpu,
  FileText,
  Globe,
  GraduationCap,
  HelpCircle,
  Laptop,
  Layers,
  Loader2,
  Paperclip,
  Save,
  SlidersHorizontal,
  Sparkles,
  Timer,
  Wrench,
} from 'lucide-react';
import type { LessonPlanInput } from '../types/lessonPlan.ts';

interface ConfigSummaryCardProps {
  input: LessonPlanInput;
  onGenerate: () => void;
  onSaveDraft: () => void;
  isGenerating: boolean;
  isAnalyzing: boolean;
  geminiConfigured: boolean | null;
  hasDraftSaved: boolean;
  publishPublicAfterGenerate: boolean;
  onPublishPublicChange: (next: boolean) => void;
  isGoogleUser: boolean;
  onOpenAuthModal: () => void;
}

export default function ConfigSummaryCard({
  input,
  onGenerate,
  onSaveDraft,
  isGenerating,
  isAnalyzing,
  geminiConfigured,
  hasDraftSaved,
  publishPublicAfterGenerate,
  onPublishPublicChange,
  isGoogleUser,
  onOpenAuthModal,
}: ConfigSummaryCardProps) {
  const trackLabel =
    input.track === 'ICT'
      ? 'Tin học ứng dụng (ICT)'
      : input.track === 'CS'
        ? 'Khoa học máy tính (CS)'
        : 'Phần chung';

  const TrackIcon =
    input.track === 'ICT' ? Laptop : input.track === 'CS' ? Cpu : Compass;

  const modeLabel =
    input.teachingMode === 'theory'
      ? 'Lý thuyết'
      : input.teachingMode === 'practice'
        ? 'Thực hành'
        : 'Kết hợp LT + TH';

  const ModeIcon =
    input.teachingMode === 'theory'
      ? BookOpen
      : input.teachingMode === 'practice'
        ? Wrench
        : Layers;

  const styleLabel =
    input.teachingStyle === 'linh-hoat' ? 'Linh hoạt, thực tế' : 'Bám sát CV 5512';

  const questionStyleShort =
    input.questionStyle === 'trac-nghiem'
      ? 'trắc nghiệm'
      : input.questionStyle === 'tu-luan'
        ? 'tự luận'
        : 'kết hợp';

  const isKntt = input.textbookSeries === 'Kết nối tri thức với cuộc sống';
  const shortTextbook =
    input.textbookSeries === 'Kết nối tri thức với cuộc sống'
      ? 'Kết nối tri thức'
      : input.textbookSeries === 'Khác'
        ? 'Tài liệu khác'
        : input.textbookSeries;

  const hasTitle = input.lessonTitle.trim().length > 0;
  const hasSource = input.sgkContent.trim().length > 0 || input.attachments.length > 0;
  const canSubmit = hasTitle && hasSource && !isGenerating && !isAnalyzing;

  return (
    <div className="warm-card space-y-4 p-5">
      <div className="border-b border-[#F1E4D7] pb-3.5">
        <h2 className="font-display text-base font-semibold text-[#2D241E]">
          Tóm tắt bài dạy
        </h2>
        <p className="mt-0.5 text-xs text-[#8A796E]">
          Chia rõ từng tiết · Tự động gắn mã NLS bậc NC1
        </p>
      </div>

      <dl className="space-y-2.5 text-sm">
        <div className="flex items-start justify-between gap-3">
          <dt className="flex shrink-0 items-center gap-2 text-[#5C4D43]">
            <BookOpen className="h-4 w-4 shrink-0 text-[#D96B38]" />
            <span>Bộ SGK</span>
          </dt>
          <dd className="text-right">
            <span className="block font-semibold text-[#2D241E]">{shortTextbook}</span>
            <span
              className={`mt-0.5 inline-block rounded px-1.5 py-0.5 text-[10px] font-bold ${
                isKntt
                  ? 'bg-emerald-50 text-emerald-800 ring-1 ring-emerald-200'
                  : 'bg-amber-50 text-amber-800 ring-1 ring-amber-200'
              }`}
            >
              {isKntt ? 'Có sẵn 154 bài (5 sách)' : 'Cần chụp / tải ảnh SGK'}
            </span>
          </dd>
        </div>

        <div className="flex items-center justify-between gap-3">
          <dt className="flex items-center gap-2 text-[#5C4D43]">
            <GraduationCap className="h-4 w-4 shrink-0 text-[#D96B38]" />
            <span>Khối lớp</span>
          </dt>
          <dd className="font-semibold tabular-nums text-[#2D241E]">Lớp {input.grade}</dd>
        </div>

        <div className="flex items-center justify-between gap-3">
          <dt className="flex items-center gap-2 text-[#5C4D43]">
            <Timer className="h-4 w-4 shrink-0 text-[#D96B38]" />
            <span>Thời lượng</span>
          </dt>
          <dd className="font-semibold tabular-nums text-[#2D241E]">
            {input.durationPeriods} tiết{' '}
            <span className="font-normal text-[#8A796E]">
              ({input.durationPeriods * 45} phút)
            </span>
          </dd>
        </div>

        <div className="flex items-center justify-between gap-3">
          <dt className="flex items-center gap-2 text-[#5C4D43]">
            <ModeIcon className="h-4 w-4 shrink-0 text-[#D96B38]" />
            <span>Hình thức</span>
          </dt>
          <dd className="text-right font-semibold text-[#2D241E]">{modeLabel}</dd>
        </div>

        <div className="flex items-center justify-between gap-3">
          <dt className="flex items-center gap-2 text-[#5C4D43]">
            <HelpCircle className="h-4 w-4 shrink-0 text-[#D96B38]" />
            <span>Câu hỏi</span>
          </dt>
          <dd className="text-right font-semibold text-[#2D241E]">
            <span className="font-mono tabular-nums">{input.questionCount}</span> câu
            {input.questionCount > 0 && (
              <span className="font-normal text-[#8A796E]"> ({questionStyleShort})</span>
            )}
          </dd>
        </div>

        <div className="flex items-center justify-between gap-3">
          <dt className="flex items-center gap-2 text-[#5C4D43]">
            <ClipboardList className="h-4 w-4 shrink-0 text-[#C88416]" />
            <span>Bài tập</span>
          </dt>
          <dd className="text-right font-semibold text-[#2D241E]">
            <span className="font-mono tabular-nums">{input.exerciseCount}</span> bài
          </dd>
        </div>

        <div className="flex items-center justify-between gap-3">
          <dt className="flex items-center gap-2 text-[#5C4D43]">
            <SlidersHorizontal className="h-4 w-4 shrink-0 text-[#D96B38]" />
            <span>Phong cách</span>
          </dt>
          <dd className="text-right font-medium text-[#2D241E]">{styleLabel}</dd>
        </div>

        <div className="flex items-center justify-between gap-3">
          <dt className="flex items-center gap-2 text-[#5C4D43]">
            <TrackIcon className="h-4 w-4 shrink-0 text-[#D96B38]" />
            <span>Định hướng</span>
          </dt>
          <dd className="text-right font-medium text-[#2D241E]">{trackLabel}</dd>
        </div>

        {input.lessonTitle.trim() && (
          <div className="flex items-start justify-between gap-3 border-t border-[#F7EDE2] pt-2.5">
            <dt className="flex shrink-0 items-center gap-2 text-[#5C4D43]">
              <FileText className="h-4 w-4 shrink-0 text-[#D96B38]" />
              <span>Tên bài</span>
            </dt>
            <dd className="line-clamp-2 text-right font-semibold leading-snug text-[#2D241E]">
              {input.lessonTitle}
            </dd>
          </div>
        )}

        {input.attachments.length > 0 && (
          <div className="flex items-center justify-between gap-3">
            <dt className="flex items-center gap-2 text-[#5C4D43]">
              <Paperclip className="h-4 w-4 shrink-0 text-[#D96B38]" />
              <span>Trang SGK</span>
            </dt>
            <dd className="font-mono font-semibold tabular-nums text-[#2D241E]">
              {input.attachments.length} tệp
            </dd>
          </div>
        )}
      </dl>

      <ul className="space-y-2 border-t border-[#F1E4D7] pt-3.5 text-xs">
        <li
          className={`flex items-center gap-2 ${
            hasSource ? 'text-[#2D241E]' : 'text-[#8A796E]'
          }`}
        >
          <CheckCircle2
            className={`h-3.5 w-3.5 shrink-0 ${
              hasSource ? 'text-[#D96B38]' : 'text-[#D9C7B5]'
            }`}
          />
          <span>
            {isKntt
              ? 'Đã chọn bài KNTT hoặc có nội dung SGK'
              : 'Đã chụp / tải ảnh SGK hoặc nhập nội dung'}
          </span>
        </li>
        <li
          className={`flex items-center gap-2 ${
            hasTitle ? 'text-[#2D241E]' : 'text-[#8A796E]'
          }`}
        >
          <CheckCircle2
            className={`h-3.5 w-3.5 shrink-0 ${
              hasTitle ? 'text-[#D96B38]' : 'text-[#D9C7B5]'
            }`}
          />
          <span>Đã có tên bài học</span>
        </li>
      </ul>

      {!isKntt && !hasSource && (
        <p className="rounded-xl border border-amber-200 bg-amber-50 px-3 py-2.5 text-xs leading-relaxed text-amber-900">
          Bộ <strong>{shortTextbook}</strong> chưa có kho sách sẵn. Thầy/cô vui lòng{' '}
          <strong>chụp ảnh hoặc tải PDF trang SGK</strong> ở Bước 1 để AI tự đọc và tạo giáo án.
        </p>
      )}

      <p className="rounded-xl bg-[#FFF4E8] px-3 py-2.5 text-xs leading-relaxed text-[#5C4D43]">
        Giáo án sẽ ghi rõ{' '}
        <strong className="text-[#2D241E]">Tiết 1 … Tiết {input.durationPeriods}</strong>{' '}
        dạy gì, làm gì, kèm mục <strong className="text-[#2D241E]">câu hỏi</strong> &amp;{' '}
        <strong className="text-[#2D241E]">bài tập</strong> tách riêng.
      </p>

      {geminiConfigured === false && (
        <div className="flex items-start gap-2 rounded-xl border border-[#F2CE9B] bg-[#FFF4E3] p-3 text-xs text-[#7D4E09]">
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-[#D98218]" />
          <p className="leading-relaxed">
            Máy chủ chưa cấu hình khóa dịch vụ tạo giáo án. Vui lòng kiểm tra biến môi trường trước khi tạo.
          </p>
        </div>
      )}

      {/* Public community sharing toggle when creating a new plan */}
      <label className="flex cursor-pointer items-start gap-2.5 rounded-xl border border-[#E7D4C1] bg-[#FFFBF6] p-3 transition-colors hover:border-[#D96B38]/60">
        <input
          type="checkbox"
          checked={publishPublicAfterGenerate}
          onChange={(e) => onPublishPublicChange(e.target.checked)}
          className="mt-0.5 h-4 w-4 shrink-0 accent-[#D96B38] cursor-pointer"
        />
        <span className="text-xs leading-relaxed">
          <span className="flex items-center gap-1.5 font-bold text-[#2D241E]">
            <Globe className="h-3.5 w-3.5 text-[#D96B38]" />
            <span>Đăng lên công khai tham khảo</span>
          </span>
          <span className="mt-0.5 block text-[11px] text-[#6B5A4E]">
            {isGoogleUser ? (
              'Sau khi tạo xong, giáo án sẽ được chia sẻ vào mục Cộng đồng để giáo viên khác cùng xem.'
            ) : (
              <>
                Cần{' '}
                <button
                  type="button"
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    onOpenAuthModal();
                  }}
                  className="font-semibold text-[#B64E20] underline cursor-pointer"
                >
                  đăng nhập tài khoản
                </button>{' '}
                để đăng công khai (hoặc lưu riêng trên thiết bị này).
              </>
            )}
          </span>
        </span>
      </label>

      <div className="space-y-2 pt-1">
        <button
          type="button"
          disabled={!canSubmit}
          onClick={onGenerate}
          className="warm-btn-primary flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold disabled:cursor-not-allowed disabled:bg-[#DDD1C5] disabled:text-[#8A796E] disabled:shadow-none"
        >
          {isGenerating ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              <span>Đang tạo giáo án...</span>
            </>
          ) : isAnalyzing ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              <span>Đang đọc ảnh SGK...</span>
            </>
          ) : (
            <>
              <Sparkles className="h-4 w-4" />
              <span>Tạo giáo án</span>
            </>
          )}
        </button>

        <button
          type="button"
          onClick={onSaveDraft}
          className="flex min-h-[40px] w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-[#E6D3C0] bg-white px-4 py-2 text-sm font-medium text-[#5C4D43] transition-colors hover:border-[#D96B38]/50 hover:bg-[#FFF9F2] hover:text-[#2D241E]"
        >
          {hasDraftSaved ? (
            <BookmarkCheck className="h-4 w-4 text-[#D96B38]" />
          ) : (
            <Save className="h-4 w-4 text-[#8A796E]" />
          )}
          <span>Lưu bản nháp</span>
        </button>
      </div>
    </div>
  );
}

