import { useState } from 'react';
import {
  BookOpen,
  FileCheck2,
  FileText,
  FolderArchive,
  HardDrive,
  Library,
  Menu,
  Plus,
  Sparkles,
  UserCircle2,
  X,
} from 'lucide-react';
import { useAuth } from '../contexts/AuthContext.tsx';

export type WorkspaceTab =
  | 'soan-giao-an'
  | 'giao-an-san'
  | 'kho-sgk'
  | 'ct-thong-tu'
  | 'tro-ly-ai'
  | 'kho-giao-an'
  | 'ca-nhan';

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
  const { user, authMode, isCloudUser } = useAuth();

  const accountShortLabel = isCloudUser
    ? (user?.displayName || user?.email?.split('@')[0] || 'Cá nhân')
        .trim()
        .split(' ')
        .slice(-1)[0]
        .slice(0, 10)
    : authMode === 'local'
    ? 'Thiết bị'
    : 'Cá nhân';

  const navItems: {
    id: WorkspaceTab;
    label: string;
    icon: typeof FileText;
    count?: number;
  }[] = [
    { id: 'soan-giao-an', label: 'Soạn giáo án', icon: FileText },
    { id: 'giao-an-san', label: 'Giáo án sẵn', icon: FileCheck2 },
    { id: 'kho-sgk', label: 'Kho SGK', icon: Library },
    { id: 'ct-thong-tu', label: 'Thông tư & NL', icon: BookOpen },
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

        {/* Zone 3: Compact account chip + primary CTA + mobile menu */}
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={() => handleSelectTab('ca-nhan')}
            title={
              isCloudUser
                ? `Tài khoản: ${user?.email ?? ''}`
                : authMode === 'local'
                ? 'Đang lưu trên thiết bị — mở mục Cá nhân'
                : 'Mở mục Cá nhân (Đăng nhập / Đăng ký / Liên kết Google)'
            }
            className={`hidden shrink-0 items-center gap-1.5 whitespace-nowrap rounded-xl border px-2.5 py-2 text-xs font-semibold transition-colors cursor-pointer sm:inline-flex ${
              activeTab === 'ca-nhan'
                ? 'border-[#D96B38] bg-[#FDE6D2]/90 text-[#9A4219]'
                : isCloudUser
                ? 'border-emerald-200 bg-emerald-50 text-emerald-900 hover:bg-emerald-100'
                : authMode === 'local'
                ? 'border-[#E6D3C0] bg-[#FFF8F0] text-[#5C4D43] hover:bg-[#FDE6D2]/60'
                : 'border-[#E0C7AF] bg-white text-[#2D241E] hover:border-[#D96B38]/60 hover:bg-[#FFF5EA]'
            }`}
          >
            {isCloudUser && user?.photoURL ? (
              <img
                src={user.photoURL}
                alt=""
                className="h-4 w-4 shrink-0 rounded-full object-cover"
                referrerPolicy="no-referrer"
              />
            ) : authMode === 'local' ? (
              <HardDrive className="h-3.5 w-3.5 shrink-0 text-[#D96B38]" />
            ) : (
              <UserCircle2
                className={`h-4 w-4 shrink-0 ${isCloudUser ? 'text-emerald-700' : 'text-[#D96B38]'}`}
              />
            )}
            <span className="max-w-[78px] truncate">{accountShortLabel}</span>
          </button>

          <button
            type="button"
            onClick={handleCreateNew}
            className="warm-btn-primary hidden shrink-0 items-center gap-1.5 whitespace-nowrap rounded-xl px-3.5 py-2 text-xs font-semibold cursor-pointer sm:inline-flex xl:px-4 xl:text-sm"
          >
            <Plus className="h-4 w-4 shrink-0" />
            <span>Tạo mới</span>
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
              onClick={() => handleSelectTab('ca-nhan')}
              className={`mt-2 flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-semibold cursor-pointer sm:hidden ${
                activeTab === 'ca-nhan'
                  ? 'border-[#D96B38] bg-[#FDE6D2]/85 text-[#9A4219]'
                  : 'border-[#E6D3C0] bg-[#FFF8F0] text-[#2D241E]'
              }`}
            >
              {isCloudUser ? (
                <UserCircle2 className="h-4 w-4 text-emerald-700" />
              ) : authMode === 'local' ? (
                <HardDrive className="h-4 w-4 text-[#D96B38]" />
              ) : (
                <UserCircle2 className="h-4 w-4 text-[#D96B38]" />
              )}
              <span>
                {isCloudUser
                  ? `Cá nhân: ${user?.displayName || user?.email || 'Tài khoản'}`
                  : authMode === 'local'
                  ? 'Cá nhân (Đang lưu ở thiết bị)'
                  : 'Cá nhân / Đăng nhập'}
              </span>
            </button>
            <button
              type="button"
              onClick={handleCreateNew}
              className="warm-btn-primary mt-1.5 flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold cursor-pointer sm:hidden"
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
