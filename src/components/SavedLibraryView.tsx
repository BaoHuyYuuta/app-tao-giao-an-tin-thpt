import { useMemo, useState } from 'react';
import {
  BookMarked,
  Cloud,
  Download,
  FileDown,
  FileText,
  FolderOpen,
  Globe,
  HardDrive,
  Loader2,
  Search,
  Trash2,
} from 'lucide-react';
import { EmptyPlansVector } from './FriendlyVectors.tsx';
import type { SavedLessonPlan } from '../types/lessonPlan.ts';
import { exportToPdf, exportToWordDoc } from '../utils/exportPlan.ts';

interface SavedLibraryViewProps {
  savedPlans: SavedLessonPlan[];
  activeSavedId: string | null;
  isGoogleUser: boolean;
  accountLabel: string;
  onOpenAuthModal: () => void;
  onOpenPlan: (item: SavedLessonPlan) => void;
  onDeletePlan: (id: string) => void;
  onJumpToComposer: () => void;
}

const GRADES = [10, 11, 12];

export default function SavedLibraryView({
  savedPlans,
  activeSavedId,
  isGoogleUser,
  accountLabel,
  onOpenAuthModal,
  onOpenPlan,
  onDeletePlan,
  onJumpToComposer,
}: SavedLibraryViewProps) {
  const [query, setQuery] = useState('');
  const [gradeFilter, setGradeFilter] = useState<'all' | number>('all');
  const [pendingDeleteId, setPendingDeleteId] = useState<string | null>(null);
  const [exportingPdfId, setExportingPdfId] = useState<string | null>(null);
  const [pdfError, setPdfError] = useState<string | null>(null);

  const handleExportPdf = async (item: SavedLessonPlan) => {
    if (exportingPdfId) return;
    setPdfError(null);
    setExportingPdfId(item.id);
    try {
      await exportToPdf(item.plan);
    } catch (err) {
      setPdfError(
        err instanceof Error && err.message
          ? `Không thể tạo file PDF: ${err.message}`
          : 'Không thể tạo file PDF. Thầy/cô vui lòng mở giáo án và thử lại.'
      );
    } finally {
      setExportingPdfId(null);
    }
  };

  const filteredPlans = useMemo(() => {
    const q = query.trim().toLowerCase();
    return savedPlans.filter((item) => {
      if (gradeFilter !== 'all' && item.plan.metadata.grade !== gradeFilter) {
        return false;
      }
      if (!q) return true;
      const haystack = [
        item.plan.metadata.lessonTitle,
        item.plan.metadata.topicName,
        item.plan.metadata.textbookSeries,
        item.plan.metadata.nlsLevelCode,
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [savedPlans, query, gradeFilter]);

  const formatDate = (iso: string) => {
    try {
      return new Intl.DateTimeFormat('vi-VN', {
        dateStyle: 'short',
        timeStyle: 'short',
      }).format(new Date(iso));
    } catch {
      return iso;
    }
  };

  return (
    <div className="animate-warm-in space-y-6">
      {pdfError && (
        <div className="flex items-start justify-between gap-3 rounded-xl border border-rose-200 bg-rose-50 px-4 py-2.5 text-xs text-rose-800">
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

      <div className="warm-card space-y-4 p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#FDE6D2] text-[#D96B38]">
              <BookMarked className="h-5 w-5" />
            </div>
            <div>
              <h1 className="font-display text-xl font-bold text-[#2D241E]">
                Kho giáo án đã lưu
              </h1>
              <p className="flex flex-wrap items-center gap-1.5 text-sm text-[#5C4D43]">
                {isGoogleUser ? (
                  <span className="inline-flex items-center gap-1 font-medium text-emerald-800">
                    <Cloud className="h-3.5 w-3.5" />
                    Đồng bộ tài khoản ({accountLabel})
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 font-medium text-[#6B5A4E]">
                    <HardDrive className="h-3.5 w-3.5 text-[#D96B38]" />
                    Lưu ở thiết bị ({accountLabel})
                  </span>
                )}
                <span>·</span>
                <button
                  type="button"
                  onClick={onOpenAuthModal}
                  className="cursor-pointer font-semibold text-[#B64E20] hover:underline"
                >
                  {isGoogleUser ? 'Mục Cá nhân' : 'Đăng nhập / Liên kết Google'}
                </button>
                <span>·</span>
                <span>
                  Hiện có{' '}
                  <strong className="font-mono tabular-nums text-[#2D241E]">
                    {savedPlans.length}
                  </strong>{' '}
                  giáo án
                </span>
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onJumpToComposer}
            className="warm-btn-primary inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold cursor-pointer"
          >
            <FileText className="h-4 w-4" />
            <span>Soạn giáo án mới</span>
          </button>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#8A796E]" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Tìm theo tên bài học, chủ đề, bộ sách..."
              className="w-full rounded-xl border border-[#E6D3C0] bg-[#FFF9F2]/60 py-2.5 pr-3.5 pl-10 text-sm text-[#2D241E] placeholder:text-[#9A897E] focus:border-[#D96B38] focus:bg-white focus:outline-none"
            />
          </div>

          <select
            value={gradeFilter}
            onChange={(e) =>
              setGradeFilter(e.target.value === 'all' ? 'all' : Number(e.target.value))
            }
            aria-label="Lọc theo khối lớp"
            className="rounded-xl border border-[#E6D3C0] bg-[#FFF9F2]/60 px-3.5 py-2.5 text-sm font-medium text-[#2D241E] focus:border-[#D96B38] focus:bg-white focus:outline-none"
          >
            <option value="all">Tất cả lớp (10 – 12)</option>
            {GRADES.map((g) => (
              <option key={g} value={g}>
                Lớp {g}
              </option>
            ))}
          </select>
        </div>
      </div>

      {savedPlans.length === 0 ? (
        <div className="warm-card flex flex-col items-center p-8 text-center sm:p-12">
          <div className="mb-4">
            <EmptyPlansVector className="h-28 w-40" />
          </div>
          <h2 className="font-display text-lg font-bold text-[#2D241E]">
            Chưa có giáo án nào được lưu
          </h2>
          <p className="mt-2 max-w-md text-sm leading-relaxed text-[#5C4D43]">
            Sau khi hoàn tất kế hoạch bài dạy ở mục Soạn giáo án, nhấn nút Lưu vào kho để lưu trữ
            và mở lại chỉnh sửa bất cứ lúc nào.
          </p>
          <button
            type="button"
            onClick={onJumpToComposer}
            className="warm-btn-primary mt-6 inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold cursor-pointer"
          >
            <FileText className="h-4 w-4" />
            <span>Bắt đầu soạn giáo án</span>
          </button>
        </div>
      ) : filteredPlans.length === 0 ? (
        <div className="warm-card p-10 text-center text-sm text-[#5C4D43]">
          Không tìm thấy giáo án phù hợp với bộ lọc hiện tại.
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {filteredPlans.map((item) => {
            const { metadata, validationReport } = item.plan;
            const isActive = item.id === activeSavedId;
            const isConfirming = pendingDeleteId === item.id;

            return (
              <article
                key={item.id}
                className={`warm-card warm-card-hover flex flex-col justify-between gap-4 p-5 ${
                  isActive ? 'ring-2 ring-[#D96B38]/40' : ''
                }`}
              >
                <div className="space-y-2.5">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs font-medium text-[#8A796E]">
                    <span className="font-mono font-semibold text-[#D96B38] tabular-nums">
                      Lớp {metadata.grade}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{metadata.durationPeriods} tiết</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono font-semibold text-[#B64E20]">
                      {metadata.nlsLevelCode}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{formatDate(item.updatedAt)}</span>
                  </div>

                  <div className="flex items-start justify-between gap-3">
                    <h3 className="font-display text-base font-semibold leading-snug text-[#2D241E]">
                      {metadata.lessonTitle}
                    </h3>
                    <div className="flex shrink-0 items-center gap-1.5">
                      {item.isPublic && (
                        <span className="inline-flex items-center gap-1 rounded-lg bg-emerald-50 px-2 py-0.5 text-[11px] font-semibold text-emerald-800 ring-1 ring-emerald-200">
                          <Globe className="h-3 w-3" />
                          Công khai
                        </span>
                      )}
                      {isActive && (
                        <span className="rounded-lg bg-[#FDE6D2] px-2 py-0.5 text-xs font-semibold text-[#B64E20]">
                          Đang mở
                        </span>
                      )}
                    </div>
                  </div>

                  <p className="text-xs leading-relaxed text-[#5C4D43]">
                    {metadata.trackLabel} · {metadata.textbookSeries} ·{' '}
                    <span className="font-mono font-semibold tabular-nums">
                      {validationReport.verifiedCodeCount}
                    </span>{' '}
                    mã NLS hợp lệ
                  </p>

                  <p className="line-clamp-1 text-xs text-[#8A796E]">
                    Chủ đề: {metadata.topicName}
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#F1E4D7] pt-3.5">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => onOpenPlan(item)}
                      className="warm-btn-primary inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold cursor-pointer"
                    >
                      <FolderOpen className="h-3.5 w-3.5" />
                      <span>Mở giáo án</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => void handleExportPdf(item)}
                      disabled={exportingPdfId !== null}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-[#E0A98A] bg-[#FFF4EA] px-3 py-2 text-xs font-semibold text-[#9A4219] transition-colors hover:border-[#D96B38] hover:bg-[#FDE6D2]/80 disabled:cursor-wait disabled:opacity-60 cursor-pointer"
                    >
                      {exportingPdfId === item.id ? (
                        <Loader2 className="h-3.5 w-3.5 animate-spin text-[#D96B38]" />
                      ) : (
                        <FileDown className="h-3.5 w-3.5 text-[#D96B38]" />
                      )}
                      <span>{exportingPdfId === item.id ? 'Đang tạo...' : 'Tải PDF'}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => exportToWordDoc(item.plan)}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-[#E6D3C0] bg-white px-3 py-2 text-xs font-semibold text-[#5C4D43] transition-colors hover:bg-[#FFF9F2] hover:text-[#2D241E] cursor-pointer"
                    >
                      <Download className="h-3.5 w-3.5 text-[#D96B38]" />
                      <span>Word</span>
                    </button>
                  </div>

                  {isConfirming ? (
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => {
                          onDeletePlan(item.id);
                          setPendingDeleteId(null);
                        }}
                        className="rounded-xl bg-rose-600 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-rose-700 cursor-pointer"
                      >
                        Xác nhận xoá
                      </button>
                      <button
                        type="button"
                        onClick={() => setPendingDeleteId(null)}
                        className="rounded-xl border border-[#E6D3C0] px-2.5 py-1.5 text-xs font-medium text-[#5C4D43] hover:bg-[#FFF9F2] cursor-pointer"
                      >
                        Huỷ
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setPendingDeleteId(item.id)}
                      className="inline-flex items-center gap-1 rounded-xl px-2.5 py-1.5 text-xs font-medium text-rose-700 transition-colors hover:bg-rose-50 cursor-pointer"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      <span>Xoá</span>
                    </button>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
