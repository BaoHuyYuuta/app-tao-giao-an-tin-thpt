import { useState } from 'react';
import {
  BookOpen,
  FileCheck2,
  FileText,
  FolderArchive,
  Library,
  Menu,
  Plus,
  Sparkles,
  X,
} from 'lucide-react';

export type WorkspaceTab =
  | 'soan-giao-an'
  | 'giao-an-san'
  | 'kho-sgk'
  | 'ct-thong-tu'
  | 'tro-ly-ai'
  | 'kho-giao-an';

interface TopBarProps {
  activeTab: WorkspaceTab;
  onTabChange: (tab: WorkspaceTab) => void;
  savedCount: number;
  onNewPlan: () => void;
}

export default function TopBar({
  activeTab,
  onTabChange,
  savedCount,
  onNewPlan,
}: TopBarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems: {
    id: WorkspaceTab;
    label: string;
    icon: typeof FileText;
    count?: number;
  }[] = [
    { id: 'soan-giao-an', label: 'Soạn giáo án', icon: FileText },
    { id: 'giao-an-san', label: 'Giáo án sẵn', icon: FileCheck2 },
    { id: 'kho-sgk', label: 'Kho SGK', icon: Library },
    { id: 'ct-thong-tu', label: 'CT & Thông tư', icon: BookOpen },
    { id: 'tro-ly-ai', label: 'Trợ lý AI', icon: Sparkles },
    { id: 'kho-giao-an', label: 'Đã lưu', icon: FolderArchive, count: savedCount },
  ];

  const handleSelectTab = (tab: WorkspaceTab) => {
    onTabChange(tab);
    setMobileMenuOpen(false);
  };

  const handleCreateNew = () => {
    onNewPlan();
    setMobileMenuOpen(false);
  };

  return (
    <header className="no-print sticky top-0 z-30 border-b border-[#EFE2D5] bg-[#FFF9F2]/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:gap-8">
        {/* Zone 1: Brand wordmark (1 line, no clipping) */}
        <button
          type="button"
          onClick={() => handleSelectTab('soan-giao-an')}
          className="flex shrink-0 items-center gap-2.5 text-left whitespace-nowrap cursor-pointer"
        >
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#D96B38] text-white shadow-sm">
            <svg
              width="19"
              height="19"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <rect
                x="3.5"
                y="4"
                width="17"
                height="13"
                rx="2.5"
                stroke="currentColor"
                strokeWidth="2"
              />
              <path
                d="M8.5 9L11 11.2L8.5 13.4"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M12.5 13.2H15.5"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
              <path
                d="M8 20H16"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          </span>
          <span className="font-display text-[15px] font-bold tracking-tight text-[#2D241E] whitespace-nowrap sm:text-base">
            Trợ lý Tin học THPT
          </span>
        </button>

        {/* Zone 2: Clean 1-row navigation on desktop, zero scrollbar, zero truncation */}
        <nav
          className="hidden items-center gap-0.5 lg:flex xl:gap-1"
          aria-label="Điều hướng chính"
        >
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelectTab(item.id)}
                className={`relative inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-xl px-2.5 py-2 text-[13px] font-medium transition-all duration-200 cursor-pointer xl:px-3 xl:text-sm ${
                  isActive
                    ? 'bg-[#FDE6D2]/85 text-[#B64E20] font-semibold'
                    : 'text-[#5C4D43] hover:bg-[#FDE6D2]/40 hover:text-[#2D241E]'
                }`}
              >
                <Icon
                  className={`h-4 w-4 shrink-0 ${isActive ? 'text-[#D96B38]' : 'text-[#8A796E]'}`}
                />
                <span>{item.label}</span>
                {typeof item.count === 'number' && item.count > 0 && (
                  <span
                    className={`ml-0.5 font-mono text-xs font-semibold tabular-nums ${
                      isActive ? 'text-[#B64E20]' : 'text-[#8A796E]'
                    }`}
                  >
                    ({item.count})
                  </span>
                )}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute right-3 bottom-0 left-3 h-0.5 rounded-full bg-[#D96B38]"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Single primary action + mobile/tablet hamburger */}
        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={handleCreateNew}
            className="warm-btn-primary hidden shrink-0 items-center gap-1.5 whitespace-nowrap rounded-xl px-4 py-2 text-sm font-semibold cursor-pointer sm:inline-flex"
          >
            <Plus className="h-4 w-4 shrink-0" />
            <span>Tạo giáo án mới</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            aria-label={mobileMenuOpen ? 'Đóng menu' : 'Mở menu điều hướng'}
            aria-expanded={mobileMenuOpen}
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#E9D9C8] bg-white text-[#2D241E] transition-colors hover:bg-[#FDE6D2]/50 lg:hidden cursor-pointer"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Smooth Mobile / Tablet Drawer Menu */}
      {mobileMenuOpen && (
        <div className="animate-warm-in border-t border-[#EFE2D5] bg-white px-4 py-3 shadow-lg lg:hidden">
          <nav className="flex flex-col gap-1" aria-label="Menu di động">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelectTab(item.id)}
                  className={`flex min-h-[44px] w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-[#FDE6D2]/80 font-semibold text-[#B64E20]'
                      : 'text-[#5C4D43] hover:bg-[#FFF9F2] hover:text-[#2D241E]'
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <Icon
                      className={`h-4 w-4 shrink-0 ${isActive ? 'text-[#D96B38]' : 'text-[#8A796E]'}`}
                    />
                    <span>{item.label}</span>
                  </span>
                  {typeof item.count === 'number' && (
                    <span className="font-mono text-xs font-semibold tabular-nums text-[#8A796E]">
                      {item.count}
                    </span>
                  )}
                </button>
              );
            })}
            <button
              type="button"
              onClick={handleCreateNew}
              className="warm-btn-primary mt-2 flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold cursor-pointer sm:hidden"
            >
              <Plus className="h-4 w-4" />
              <span>Tạo giáo án mới</span>
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
