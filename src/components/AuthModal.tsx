import { useState } from 'react';
import {
  ArrowRight,
  Cloud,
  HardDrive,
  Link2,
  Loader2,
  LogIn,
  LogOut,
  UploadCloud,
  UserPlus,
  X,
} from 'lucide-react';
import { useAuth } from '../contexts/AuthContext.tsx';

interface AuthModalProps {
  localPlanCount: number;
  onSyncLocalToCloud: () => Promise<void>;
  isSyncingLocal: boolean;
  onOpenAccountPage: () => void;
}

export default function AuthModal({
  localPlanCount,
  onSyncLocalToCloud,
  isSyncingLocal,
  onOpenAccountPage,
}: AuthModalProps) {
  const {
    user,
    authMode,
    authBusy,
    authError,
    localDisplayName,
    isCloudUser,
    isGoogleLinked,
    showAuthModal,
    closeAuthModal,
    clearAuthMessages,
    signInWithGoogle,
    signInWithEmail,
    registerWithEmail,
    linkGoogleAccount,
    chooseLocalMode,
    signOutAccount,
  } = useAuth();

  const [quickMode, setQuickMode] = useState<'login' | 'register'>('login');
  const [regName, setRegName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [nameInput, setNameInput] = useState(
    localDisplayName === 'Tài khoản thiết bị' ? '' : localDisplayName
  );

  if (!showAuthModal) return null;

  const handleOpenFullPage = () => {
    closeAuthModal();
    onOpenAccountPage();
  };

  const handleEmailSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (quickMode === 'login') {
      await signInWithEmail(email, password);
    } else {
      await registerWithEmail(regName, email, password);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#2D241E]/45 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="auth-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget && !authBusy) closeAuthModal();
      }}
    >
      <div className="animate-warm-in max-h-[92vh] w-full max-w-md overflow-y-auto rounded-3xl border border-[#EAD8C6] bg-[#FFFBF6] shadow-2xl">
        {/* Header */}
        <div className="flex items-start justify-between gap-3 border-b border-[#EFE2D5] bg-white px-5 py-4">
          <div>
            <h2
              id="auth-modal-title"
              className="font-display text-lg font-bold text-[#2D241E]"
            >
              {isCloudUser ? 'Tài khoản của bạn' : 'Đăng nhập / Lưu trên thiết bị'}
            </h2>
            <p className="mt-0.5 text-xs text-[#6B5A4E]">
              {isCloudUser
                ? 'Giáo án được đồng bộ riêng tư trên đám mây.'
                : 'Dùng tài khoản thường, Google, hoặc lưu ngay trên thiết bị.'}
            </p>
          </div>
          <button
            type="button"
            onClick={closeAuthModal}
            aria-label="Đóng hộp thoại"
            className="shrink-0 cursor-pointer rounded-xl p-1.5 text-[#8A796E] transition-colors hover:bg-[#FFF3E6] hover:text-[#2D241E]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="space-y-4 p-5">
          {authError && (
            <div className="rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs leading-relaxed text-rose-800">
              {authError}
            </div>
          )}

          {isCloudUser && user ? (
            <div className="space-y-4">
              <div className="flex items-center gap-3 rounded-2xl border border-[#E6D3C0] bg-white p-4">
                {user.photoURL ? (
                  <img
                    src={user.photoURL}
                    alt={user.displayName || 'Avatar'}
                    className="h-12 w-12 shrink-0 rounded-full border border-[#EFE2D5] object-cover"
                    referrerPolicy="no-referrer"
                  />
                ) : (
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#D96B38] font-display text-lg font-bold text-white">
                    {(user.displayName || user.email || 'U').charAt(0).toUpperCase()}
                  </div>
                )}
                <div className="min-w-0">
                  <p className="truncate font-display text-sm font-bold text-[#2D241E]">
                    {user.displayName || 'Giáo viên Tin học'}
                  </p>
                  <p className="truncate text-xs text-[#6B5A4E]">{user.email}</p>
                  <p className="mt-1 inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-700">
                    <Cloud className="h-3.5 w-3.5" />
                    <span>
                      {isGoogleLinked ? 'Đã liên kết Google' : 'Chưa liên kết Google'}
                    </span>
                  </p>
                </div>
              </div>

              {!isGoogleLinked && (
                <button
                  type="button"
                  disabled={authBusy}
                  onClick={() => void linkGoogleAccount()}
                  className="warm-btn-primary flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold disabled:opacity-60"
                >
                  {authBusy ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Link2 className="h-3.5 w-3.5" />}
                  <span>Liên kết tài khoản Google ngay</span>
                </button>
              )}

              {localPlanCount > 0 && (
                <div className="rounded-2xl border border-[#F0D8C0] bg-[#FFF5EA] p-3.5 text-xs text-[#5C4D43]">
                  <p className="font-semibold text-[#2D241E]">
                    Có {localPlanCount} giáo án đang lưu trên thiết bị này
                  </p>
                  <button
                    type="button"
                    disabled={isSyncingLocal}
                    onClick={() => void onSyncLocalToCloud()}
                    className="warm-btn-primary mt-2 inline-flex cursor-pointer items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold disabled:opacity-60"
                  >
                    {isSyncingLocal ? (
                      <Loader2 className="h-3.5 w-3.5 animate-spin" />
                    ) : (
                      <UploadCloud className="h-3.5 w-3.5" />
                    )}
                    <span>Chuyển lên tài khoản</span>
                  </button>
                </div>
              )}

              <button
                type="button"
                onClick={handleOpenFullPage}
                className="flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-[#E6D3C0] bg-white px-4 py-2 text-xs font-semibold text-[#2D241E] hover:bg-[#FFF5EA]"
              >
                <span>Mở trang Cá nhân đầy đủ</span>
                <ArrowRight className="h-3.5 w-3.5 text-[#D96B38]" />
              </button>

              <div className="flex items-center justify-between gap-2 border-t border-[#EFE2D5] pt-3">
                <button
                  type="button"
                  onClick={() => void signOutAccount()}
                  disabled={authBusy}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-[#E6D3C0] bg-white px-3.5 py-2 text-xs font-semibold text-[#5C4D43] hover:border-rose-200 hover:bg-rose-50 hover:text-rose-700 disabled:opacity-50"
                >
                  <LogOut className="h-3.5 w-3.5" />
                  <span>Đăng xuất</span>
                </button>
                <button
                  type="button"
                  onClick={closeAuthModal}
                  className="cursor-pointer rounded-xl bg-[#FDE6D2] px-4 py-2 text-xs font-bold text-[#9A4219] hover:bg-[#FBD6B5]"
                >
                  Xong
                </button>
              </div>
            </div>
          ) : (
            <div className="space-y-3.5">
              {/* Google Quick Button */}
              <button
                type="button"
                disabled={authBusy}
                onClick={() => void signInWithGoogle()}
                className="flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2.5 rounded-xl border border-[#DFC7B0] bg-white px-4 py-2.5 text-sm font-bold text-[#2D241E] shadow-xs transition-all hover:border-[#D96B38] hover:bg-[#FFF8F0] disabled:opacity-60"
              >
                {authBusy ? (
                  <Loader2 className="h-4 w-4 animate-spin text-[#D96B38]" />
                ) : (
                  <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
                    <path fill="#4285F4" d="M23.49 12.27c0-.82-.07-1.64-.22-2.42H12v4.58h6.45a5.51 5.51 0 0 1-2.39 3.62v3h3.87c2.26-2.08 3.56-5.15 3.56-8.78Z" />
                    <path fill="#34A853" d="M12 24c3.24 0 5.95-1.07 7.94-2.91l-3.87-3c-1.07.72-2.45 1.15-4.07 1.15-3.13 0-5.78-2.11-6.73-4.96H1.28v3.11A12 12 0 0 0 12 24Z" />
                    <path fill="#FBBC05" d="M5.27 14.28A7.2 7.2 0 0 1 4.9 12c0-.79.14-1.56.37-2.28V6.61H1.28A12 12 0 0 0 0 12c0 1.94.46 3.77 1.28 5.39l3.99-3.11Z" />
                    <path fill="#EA4335" d="M12 4.75c1.76 0 3.34.61 4.58 1.8l3.44-3.44C17.95 1.19 15.24 0 12 0A12 12 0 0 0 1.28 6.61l3.99 3.11c.95-2.85 3.6-4.97 6.73-4.97Z" />
                  </svg>
                )}
                <span>Tiếp tục với Google</span>
              </button>

              <div className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-wider text-[#9A897E]">
                <span className="h-px flex-1 bg-[#EFE2D5]" />
                <span>Hoặc tài khoản thường</span>
                <span className="h-px flex-1 bg-[#EFE2D5]" />
              </div>

              <div className="rounded-2xl border border-[#E6D3C0] bg-white p-3.5">
                <div className="mb-3 flex rounded-lg border border-[#EFE2D5] bg-[#FFF9F2] p-0.5">
                  <button
                    type="button"
                    onClick={() => {
                      setQuickMode('login');
                      clearAuthMessages();
                    }}
                    className={`flex flex-1 cursor-pointer items-center justify-center gap-1 rounded-md py-1.5 text-xs font-semibold ${
                      quickMode === 'login' ? 'bg-white text-[#B64E20] shadow-xs' : 'text-[#5C4D43]'
                    }`}
                  >
                    <LogIn className="h-3.5 w-3.5" />
                    <span>Đăng nhập</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setQuickMode('register');
                      clearAuthMessages();
                    }}
                    className={`flex flex-1 cursor-pointer items-center justify-center gap-1 rounded-md py-1.5 text-xs font-semibold ${
                      quickMode === 'register' ? 'bg-white text-[#B64E20] shadow-xs' : 'text-[#5C4D43]'
                    }`}
                  >
                    <UserPlus className="h-3.5 w-3.5" />
                    <span>Đăng ký</span>
                  </button>
                </div>

                <form onSubmit={handleEmailSubmit} className="space-y-2.5">
                  {quickMode === 'register' && (
                    <input
                      type="text"
                      required
                      maxLength={120}
                      value={regName}
                      onChange={(e) => setRegName(e.target.value)}
                      placeholder="Tên hiển thị (VD: Cô Lan)"
                      className="warm-input w-full rounded-xl px-3 py-2 text-xs"
                    />
                  )}
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Email"
                    className="warm-input w-full rounded-xl px-3 py-2 text-xs"
                  />
                  <input
                    type="password"
                    required
                    minLength={quickMode === 'register' ? 6 : undefined}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder={quickMode === 'register' ? 'Mật khẩu (ít nhất 6 ký tự)' : 'Mật khẩu'}
                    className="warm-input w-full rounded-xl px-3 py-2 text-xs"
                  />
                  <button
                    type="submit"
                    disabled={authBusy}
                    className="warm-btn-primary w-full cursor-pointer rounded-xl py-2 text-xs font-bold disabled:opacity-60"
                  >
                    {quickMode === 'login' ? 'Đăng nhập' : 'Tạo tài khoản mới'}
                  </button>
                </form>
              </div>

              {/* Device-local option */}
              <div className="space-y-2 rounded-2xl border border-[#EFE2D5] bg-[#FFF8F0] p-3.5">
                <p className="flex items-center gap-1.5 text-xs font-bold text-[#2D241E]">
                  <HardDrive className="h-3.5 w-3.5 text-[#D96B38]" />
                  <span>Không đăng nhập (Lưu ở thiết bị)</span>
                </p>
                <div className="flex gap-2">
                  <input
                    type="text"
                    maxLength={60}
                    value={nameInput}
                    onChange={(e) => setNameInput(e.target.value)}
                    placeholder="Tên trên máy (tùy chọn)"
                    className="min-w-0 flex-1 rounded-xl border border-[#E6D3C0] bg-white px-3 py-1.5 text-xs text-[#2D241E] focus:border-[#D96B38] focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => chooseLocalMode(nameInput)}
                    className="shrink-0 cursor-pointer rounded-xl border border-[#DFC7B0] bg-white px-3 py-1.5 text-xs font-bold text-[#5C4D43] hover:bg-[#FDE6D2]/60"
                  >
                    {authMode === 'local' ? 'Tiếp tục' : 'Lưu máy'}
                  </button>
                </div>
              </div>

              <button
                type="button"
                onClick={handleOpenFullPage}
                className="flex w-full cursor-pointer items-center justify-center gap-1 text-xs font-semibold text-[#B64E20] hover:underline"
              >
                <span>Mở trang Cá nhân đầy đủ (có quên mật khẩu &amp; liên kết Google)</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
