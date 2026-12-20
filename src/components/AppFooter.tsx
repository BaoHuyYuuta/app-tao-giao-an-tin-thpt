import { GraduationCap, Phone } from 'lucide-react';
import type { WorkspaceTab } from './TopBar.tsx';

interface AppFooterProps {
  onNavigate?: (tab: WorkspaceTab) => void;
}

const FOOTER_LINKS: { id: WorkspaceTab; label: string }[] = [
  { id: 'soan-giao-an', label: 'Soạn giáo án' },
  { id: 'giao-an-san', label: 'Giáo án sẵn' },
  { id: 'kho-sgk', label: 'Kho SGK' },
  { id: 'ct-thong-tu', label: 'Thông tư & NL' },
  { id: 'tro-ly-ai', label: 'Trợ lý AI' },
  { id: 'ca-nhan', label: 'Cá nhân' },
];

export default function AppFooter({ onNavigate }: AppFooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="no-print mt-10 border-t border-[#EAD8C6] bg-gradient-to-b from-[#FFFBF6] to-[#F9EFE3]">
      <div className="mx-auto max-w-7xl px-4 py-7 sm:px-6">
        {onNavigate && (
          <div className="flex flex-col gap-4 border-b border-[#EFE2D5] pb-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="font-display text-sm font-bold text-[#2D241E]">
                Trợ lý Tin học THPT
              </p>
              <p className="mt-0.5 text-xs text-[#6B5A4E]">
                Hỗ trợ soạn Kế hoạch bài dạy Tin học 10, 11, 12 theo CV 5512 &amp; TT 02/2025.
              </p>
            </div>
            <nav aria-label="Liên kết nhanh cuối trang" className="flex flex-wrap items-center gap-x-4 gap-y-2">
              {FOOTER_LINKS.map((link) => (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => onNavigate(link.id)}
                  className="cursor-pointer text-xs font-semibold text-[#5C4D43] transition-colors hover:text-[#B64E20] hover:underline"
                >
                  {link.label}
                </button>
              ))}
            </nav>
          </div>
        )}

        <div className={`flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between ${onNavigate ? 'pt-5' : ''}`}>
          <div className="flex items-start gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FDE6D2] text-[#D96B38]">
              <GraduationCap className="h-5 w-5" />
            </span>
            <div className="text-sm leading-relaxed text-[#5C4D43]">
              <p className="font-display font-bold text-[#2D241E]">
                © {year} Bản quyền thuộc về Nguyễn Đức Bảo Huy
              </p>
              <p className="mt-0.5 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#6B5A4E]">
                <span>
                  Lớp <strong className="font-semibold text-[#2D241E]">Tin 1E</strong>
                </span>
                <span aria-hidden="true">·</span>
                <span>
                  Mã sinh viên:{' '}
                  <strong className="font-mono font-semibold text-[#2D241E] tabular-nums">
                    26S1020046
                  </strong>
                </span>
              </p>
            </div>
          </div>

          <a
            href="tel:0399423372"
            className="inline-flex w-fit items-center gap-2 rounded-xl border border-[#E6D3C0] bg-white px-4 py-2 text-xs font-semibold text-[#2D241E] transition-colors hover:border-[#D96B38]/60 hover:bg-[#FFF5EA] sm:text-sm"
          >
            <Phone className="h-4 w-4 text-[#D96B38]" />
            <span className="font-medium text-[#6B5A4E]">Liên hệ:</span>
            <span className="font-mono font-bold tabular-nums text-[#B64E20]">
              0399423372
            </span>
          </a>
        </div>
      </div>
    </footer>
  );
}
