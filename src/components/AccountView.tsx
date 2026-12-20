import { useEffect, useState } from 'react';
import {
  CheckCircle2,
  Cloud,
  Eye,
  EyeOff,
  FolderArchive,
  HardDrive,
  KeyRound,
  Link2,
  Loader2,
  LogIn,
  LogOut,
  Mail,
  RefreshCw,
  Save,
  ShieldCheck,
  UploadCloud,
  UserCircle2,
  UserPlus,
} from 'lucide-react';
import bannerAccountSyncImg from '../assets/images/banner_account_sync_1797763568949.jpg';
import { useAuth } from '../contexts/AuthContext.tsx';

interface AccountViewProps {
  cloudPlanCount: number;
  localPlanCount: number;
  onSyncLocalToCloud: () => Promise<void>;
  isSyncingLocal: boolean;
  onOpenSavedLibrary: () => void;
}

type AuthFormMode = 'login' | 'register' | 'reset';

function GoogleLogo({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M23.49 12.27c0-.82-.07-1.64-.22-2.42H12v4.58h6.45a5.51 5.51 0 0 1-2.39 3.62v3h3.87c2.26-2.08 3.56-5.15 3.56-8.78Z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.07 7.94-2.91l-3.87-3c-1.07.72-2.45 1.15-4.07 1.15-3.13 0-5.78-2.11-6.73-4.96H1.28v3.11A12 12 0 0 0 12 24Z"
      />
      <path
        fill="#FBBC05"
        d="M5.27 14.28A7.2 7.2 0 0 1 4.9 12c0-.79.14-1.56.37-2.28V6.61H1.28A12 12 0 0 0 0 12c0 1.94.46 3.77 1.28 5.39l3.99-3.11Z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.76 0 3.34.61 4.58 1.8l3.44-3.44C17.95 1.19 15.24 0 12 0A12 12 0 0 0 1.28 6.61l3.99 3.11c.95-2.85 3.6-4.97 6.73-4.97Z"
      />
    </svg>
  );
}

export default function AccountView({
  cloudPlanCount,
  localPlanCount,
  onSyncLocalToCloud,
  isSyncingLocal,
  onOpenSavedLibrary,
}: AccountViewProps) {
  const {
    user,
    authMode,
    authBusy,
    authError,
    authNotice,
    localDisplayName,
    isCloudUser,
    isGoogleLinked,
    isPasswordLinked,
    isEmailVerified,
    clearAuthMessages,
    signInWithGoogle,
    signInWithEmail,
    registerWithEmail,
    linkGoogleAccount,
    updateAccountDisplayName,
    sendResetPassword,
    resendVerificationEmail,
    refreshUserProfile,
    chooseLocalMode,
    signOutAccount,
  } = useAuth();

  const [formMode, setFormMode] = useState<AuthFormMode>('login');
  const [regName, setRegName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [formValidationError, setFormValidationError] = useState<string | null>(null);

  const [localNameInput, setLocalNameInput] = useState(
    localDisplayName === 'Tài khoản thiết bị' ? '' : localDisplayName
  );
  const [editingProfileName, setEditingProfileName] = useState(
    user?.displayName || ''
  );

  useEffect(() => {
    setEditingProfileName(user?.displayName || '');
  }, [user?.displayName]);

  useEffect(() => {
    setLocalNameInput(
      localDisplayName === 'Tài khoản thiết bị' ? '' : localDisplayName
    );
  }, [localDisplayName]);

  const switchFormMode = (next: AuthFormMode) => {
    setFormMode(next);
    setFormValidationError(null);
    clearAuthMessages();
  };

  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormValidationError(null);
    await signInWithEmail(email, password);
  };

  const handleRegisterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormValidationError(null);
    if (password.length < 6) {
      setFormValidationError('Mật khẩu cần tối thiểu 6 ký tự.');
      return;
    }
    if (password !== confirmPassword) {
      setFormValidationError('Mật khẩu nhập lại chưa khớp.');
      return;
    }
    await registerWithEmail(regName, email, password);
  };

  const handleResetSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormValidationError(null);
    await sendResetPassword(email);
  };

  const handleSaveProfileName = async (e: React.FormEvent) => {
    e.preventDefault();
    await updateAccountDisplayName(editingProfileName);
  };

  const activeError = formValidationError || authError;

  return (
    <div className="mx-auto max-w-5xl space-y-5">
      {/* Page header */}
      <section className="warm-card rounded-2xl p-5 sm:p-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3.5">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#FDE6D2] text-[#D96B38]">
              <UserCircle2 className="h-6 w-6" />
            </div>
            <div>
              <h1 className="font-display text-xl font-bold text-[#2D241E] sm:text-2xl">
                Cá nhân &amp; Tài khoản
              </h1>
              <p className="mt-0.5 text-sm text-[#5C4D43]">
                Đăng ký, đăng nhập, liên kết tài khoản Google để đồng bộ giáo án hoặc dùng chế độ lưu trên thiết bị.
              </p>
            </div>
          </div>

          {isCloudUser && (
            <button
              type="button"
              disabled={authBusy}
              onClick={() => void signOutAccount()}
              className="inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 rounded-xl border border-[#E6D3C0] bg-white px-4 py-2.5 text-sm font-semibold text-[#5C4D43] transition-colors hover:border-rose-200 hover:bg-rose-50 hover:text-rose-700 disabled:opacity-50"
            >
              <LogOut className="h-4 w-4" />
              <span>Đăng xuất</span>
            </button>
          )}
        </div>
      </section>

      {/* Global Feedback Banners */}
      {activeError && (
        <div className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm leading-relaxed text-rose-800">
          {activeError}
        </div>
      )}
      {authNotice && (
        <div className="flex items-start gap-2 rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm leading-relaxed text-emerald-900">
          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" />
          <span>{authNotice}</span>
        </div>
      )}

      {isCloudUser && user ? (
        /* ================= SIGNED-IN PROFILE & GOOGLE LINKING VIEW ================= */
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Left 7 cols: Profile + Google Link */}
          <div className="space-y-5 lg:col-span-7">
            {/* Profile card */}
            <section className="warm-card space-y-4 rounded-2xl p-5 sm:p-6">
              <div className="flex items-center gap-4">
                {user.photoURL ? (
                  <img
                    src={user.photoURL}
                    alt={user.displayName || 'Avatar'}
                    className="h-16 w-16 shrink-0 rounded-2xl border border-[#EAD8C6] object-cover"
                    referrerPolicy="no-referrer"
                  />
                ) : (
                  <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-[#D96B38] font-display text-2xl font-bold text-white">
                    {(user.displayName || user.email || 'U').charAt(0).toUpperCase()}
                  </div>
                )}

                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="truncate font-display text-lg font-bold text-[#2D241E]">
                      {user.displayName || 'Giáo viên Tin học'}
                    </h2>
                    <span className="inline-flex items-center gap-1 rounded-md bg-emerald-50 px-2 py-0.5 text-[11px] font-semibold text-emerald-800 ring-1 ring-emerald-200">
                      <Cloud className="h-3 w-3" />
                      Đã đăng nhập
                    </span>
                  </div>
                  <p className="mt-0.5 truncate text-sm text-[#6B5A4E]">{user.email}</p>
                </div>
              </div>

              <form onSubmit={handleSaveProfileName} className="space-y-2 border-t border-[#F2E5D8] pt-4">
                <label
                  htmlFor="profile-display-name"
                  className="block text-xs font-semibold text-[#5C4D43]"
                >
                  Tên hiển thị (dùng khi đăng giáo án công khai)
                </label>
                <div className="flex flex-col gap-2 sm:flex-row">
                  <input
                    id="profile-display-name"
                    type="text"
                    maxLength={120}
                    value={editingProfileName}
                    onChange={(e) => setEditingProfileName(e.target.value)}
                    placeholder="Ví dụ: Thầy Minh / Cô Lan"
                    className="warm-input min-w-0 flex-1 rounded-xl px-3.5 py-2.5 text-sm"
                  />
                  <button
                    type="submit"
                    disabled={authBusy || !editingProfileName.trim()}
                    className="warm-btn-primary inline-flex shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-xl px-4 py-2.5 text-sm font-semibold disabled:opacity-50"
                  >
                    <Save className="h-4 w-4" />
                    <span>Lưu tên</span>
                  </button>
                </div>
              </form>
            </section>

            {/* Google Linking Card */}
            <section className="warm-card space-y-4 rounded-2xl p-5 sm:p-6">
              <div>
                <h2 className="font-display text-base font-bold text-[#2D241E]">
                  Phương thức đăng nhập &amp; Liên kết Google
                </h2>
                <p className="mt-0.5 text-xs text-[#6B5A4E]">
                  Liên kết cả Google và tài khoản thường giúp bạn đăng nhập nhanh bằng cách nào cũng giữ nguyên kho giáo án.
                </p>
              </div>

              {/* Google provider row */}
              <div
                className={`rounded-2xl border p-4 ${
                  isGoogleLinked
                    ? 'border-emerald-200 bg-emerald-50/70'
                    : 'border-[#E7C6A5] bg-[#FFF6EC]'
                }`}
              >
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex items-start gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#EFE2D5] bg-white">
                      <GoogleLogo size={20} />
                    </span>
                    <div>
                      <p className="flex flex-wrap items-center gap-2 text-sm font-bold text-[#2D241E]">
                        <span>Tài khoản Google</span>
                        <span
                          className={`rounded-md px-2 py-0.5 text-[11px] font-semibold ${
                            isGoogleLinked
                              ? 'bg-emerald-100 text-emerald-800'
                              : 'bg-[#FDE6D2] text-[#9A4219]'
                          }`}
                        >
                          {isGoogleLinked ? 'Đã liên kết' : 'Chưa liên kết'}
                        </span>
                      </p>
                      <p className="mt-0.5 text-xs text-[#5C4D43]">
                        {isGoogleLinked
                          ? 'Bạn có thể đăng nhập nhanh bằng Google bất kỳ lúc nào mà vẫn giữ nguyên toàn bộ giáo án.'
                          : 'Liên kết ngay để đăng nhập 1 bấm bằng Google và đồng bộ an toàn.'}
                      </p>
                    </div>
                  </div>

                  {!isGoogleLinked && (
                    <button
                      type="button"
                      disabled={authBusy}
                      onClick={() => void linkGoogleAccount()}
                      className="warm-btn-primary inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold whitespace-nowrap disabled:opacity-60"
                    >
                      {authBusy ? (
                        <Loader2 className="h-4 w-4 animate-spin" />
                      ) : (
                        <Link2 className="h-4 w-4" />
                      )}
                      <span>Liên kết Google</span>
                    </button>
                  )}
                </div>
              </div>

              {/* Password provider row */}
              <div className="rounded-2xl border border-[#EFE2D5] bg-[#FFFBF6] p-4">
                <div className="flex items-start gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FDE6D2] text-[#D96B38]">
                    <Mail className="h-5 w-5" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="flex flex-wrap items-center gap-2 text-sm font-bold text-[#2D241E]">
                      <span>Tài khoản thường (Email &amp; Mật khẩu)</span>
                      <span
                        className={`rounded-md px-2 py-0.5 text-[11px] font-semibold ${
                          isPasswordLinked
                            ? 'bg-emerald-100 text-emerald-800'
                            : 'bg-[#F2E7DC] text-[#6B5A4E]'
                        }`}
                      >
                        {isPasswordLinked ? 'Đang dùng' : 'Chưa thiết lập'}
                      </span>
                    </p>
                    <p className="mt-0.5 text-xs text-[#5C4D43]">
                      {isPasswordLinked
                        ? `Email đăng nhập: ${user.email ?? ''}`
                        : 'Bạn đang đăng nhập trực tiếp bằng tài khoản Google.'}
                    </p>
                  </div>
                </div>
              </div>
            </section>

            {/* Email verification box if unverified */}
            {!isEmailVerified && (
              <section className="rounded-2xl border border-amber-200 bg-amber-50/90 p-5">
                <div className="flex items-start gap-3">
                  <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-amber-700" />
                  <div className="space-y-2.5 text-xs leading-relaxed text-amber-950">
                    <div>
                      <p className="text-sm font-bold">Email chưa được xác minh</p>
                      <p className="mt-0.5 text-amber-900">
                        Bạn vẫn lưu và đồng bộ giáo án riêng bình thường. Để <strong>đăng giáo án lên mục công khai tham khảo</strong>, hãy mở email xác minh trong hộp thư (hoặc liên kết tài khoản Google phía trên).
                      </p>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      <button
                        type="button"
                        disabled={authBusy}
                        onClick={() => void resendVerificationEmail()}
                        className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-amber-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-amber-700 disabled:opacity-60"
                      >
                        <Mail className="h-3.5 w-3.5" />
                        <span>Gửi lại email xác minh</span>
                      </button>
                      <button
                        type="button"
                        disabled={authBusy}
                        onClick={() => void refreshUserProfile()}
                        className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-amber-300 bg-white px-3.5 py-2 text-xs font-semibold text-amber-900 hover:bg-amber-100 disabled:opacity-60"
                      >
                        <RefreshCw className="h-3.5 w-3.5" />
                        <span>Làm mới trạng thái</span>
                      </button>
                    </div>
                  </div>
                </div>
              </section>
            )}
          </div>

          {/* Right 5 cols: Storage summary + Local migration + Sign out */}
          <div className="space-y-5 lg:col-span-5">
            <section className="warm-card space-y-4 rounded-2xl p-5 sm:p-6">
              <h2 className="font-display text-base font-bold text-[#2D241E]">
                Kho lưu trữ giáo án của bạn
              </h2>

              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-2xl border border-emerald-200 bg-emerald-50/60 p-3.5">
                  <p className="flex items-center gap-1.5 text-xs font-semibold text-emerald-800">
                    <Cloud className="h-3.5 w-3.5" />
                    <span>Trên tài khoản</span>
                  </p>
                  <p className="mt-1 font-mono text-2xl font-bold tabular-nums text-[#2D241E]">
                    {cloudPlanCount}
                  </p>
                  <p className="text-[11px] text-[#5C4D43]">Đồng bộ đa thiết bị</p>
                </div>

                <div className="rounded-2xl border border-[#EFE2D5] bg-[#FFF9F2] p-3.5">
                  <p className="flex items-center gap-1.5 text-xs font-semibold text-[#5C4D43]">
                    <HardDrive className="h-3.5 w-3.5 text-[#D96B38]" />
                    <span>Trên thiết bị</span>
                  </p>
                  <p className="mt-1 font-mono text-2xl font-bold tabular-nums text-[#2D241E]">
                    {localPlanCount}
                  </p>
                  <p className="text-[11px] text-[#5C4D43]">Chỉ trong trình duyệt</p>
                </div>
              </div>

              {localPlanCount > 0 && (
                <div className="rounded-2xl border border-[#F0D8C0] bg-[#FFF5EA] p-4 text-xs leading-relaxed text-[#5C4D43]">
                  <p className="font-bold text-[#2D241E]">
                    Chuyển {localPlanCount} giáo án trên máy lên tài khoản
                  </p>
                  <p className="mt-1 text-[#6B5A4E]">
                    Đồng bộ các giáo án cũ đang lưu trên trình duyệt này vào tài khoản để không bị mất khi đổi máy.
                  </p>
                  <button
                    type="button"
                    disabled={isSyncingLocal}
                    onClick={() => void onSyncLocalToCloud()}
                    className="warm-btn-primary mt-3 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold disabled:opacity-60"
                  >
                    {isSyncingLocal ? (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    ) : (
                      <UploadCloud className="h-4 w-4" />
                    )}
                    <span>
                      {isSyncingLocal
                        ? 'Đang chuyển dữ liệu...'
                        : `Chuyển ${localPlanCount} giáo án lên tài khoản`}
                    </span>
                  </button>
                </div>
              )}

              <button
                type="button"
                onClick={onOpenSavedLibrary}
                className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-[#E6D3C0] bg-white px-4 py-2.5 text-sm font-semibold text-[#2D241E] transition-colors hover:bg-[#FFF5EA]"
              >
                <FolderArchive className="h-4 w-4 text-[#D96B38]" />
                <span>Mở kho giáo án đã lưu</span>
              </button>
            </section>

            <section className="warm-card space-y-3 rounded-2xl p-5">
              <p className="text-xs leading-relaxed text-[#6B5A4E]">
                Khi bấm <strong>Đăng xuất</strong>, dữ liệu trên tài khoản vẫn giữ nguyên an toàn trên đám mây. Ứng dụng sẽ quay về chế độ lưu trên thiết bị.
              </p>
              <button
                type="button"
                disabled={authBusy}
                onClick={() => void signOutAccount()}
                className="flex min-h-[42px] w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-rose-200 bg-rose-50/70 px-4 py-2.5 text-sm font-bold text-rose-800 transition-colors hover:bg-rose-100 disabled:opacity-50"
              >
                <LogOut className="h-4 w-4" />
                <span>Đăng xuất khỏi tài khoản</span>
              </button>
            </section>
          </div>
        </div>
      ) : (
        /* ================= SIGNED-OUT: LOGIN / REGISTER / GOOGLE / DEVICE-LOCAL ================= */
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Left 7 cols: Standard Account Login / Register + Google */}
          <section className="warm-card space-y-5 rounded-2xl p-5 sm:p-6 lg:col-span-7">
            <div className="flex rounded-xl border border-[#E6D6C5] bg-[#FFF9F2] p-1">
              {[
                { id: 'login' as const, label: 'Đăng nhập', icon: LogIn },
                { id: 'register' as const, label: 'Đăng ký mới', icon: UserPlus },
                { id: 'reset' as const, label: 'Quên mật khẩu', icon: KeyRound },
              ].map((tab) => {
                const Icon = tab.icon;
                const active = formMode === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => switchFormMode(tab.id)}
                    className={`flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-lg px-2.5 py-2 text-xs font-semibold transition-all sm:text-sm ${
                      active
                        ? 'bg-white text-[#B64E20] shadow-xs'
                        : 'text-[#5C4D43] hover:text-[#2D241E]'
                    }`}
                  >
                    <Icon className={`h-4 w-4 ${active ? 'text-[#D96B38]' : 'text-[#8A796E]'}`} />
                    <span className="truncate">{tab.label}</span>
                  </button>
                );
              })}
            </div>

            {formMode === 'login' && (
              <form onSubmit={handleLoginSubmit} className="space-y-3.5">
                <div>
                  <label htmlFor="acc-login-email" className="mb-1 block text-xs font-semibold text-[#5C4D43]">
                    Email
                  </label>
                  <input
                    id="acc-login-email"
                    type="email"
                    required
                    autoComplete="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="vidu@truongthpt.edu.vn"
                    className="warm-input w-full rounded-xl px-3.5 py-2.5 text-sm"
                  />
                </div>

                <div>
                  <div className="mb-1 flex items-center justify-between">
                    <label htmlFor="acc-login-password" className="text-xs font-semibold text-[#5C4D43]">
                      Mật khẩu
                    </label>
                    <button
                      type="button"
                      onClick={() => switchFormMode('reset')}
                      className="cursor-pointer text-xs font-medium text-[#B64E20] hover:underline"
                    >
                      Quên mật khẩu?
                    </button>
                  </div>
                  <div className="relative">
                    <input
                      id="acc-login-password"
                      type={showPassword ? 'text' : 'password'}
                      required
                      autoComplete="current-password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Nhập mật khẩu"
                      className="warm-input w-full rounded-xl py-2.5 pr-10 pl-3.5 text-sm"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((v) => !v)}
                      aria-label={showPassword ? 'Ẩn mật khẩu' : 'Hiện mật khẩu'}
                      className="absolute top-1/2 right-3 -translate-y-1/2 cursor-pointer text-[#8A796E] hover:text-[#2D241E]"
                    >
                      {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={authBusy}
                  className="warm-btn-primary flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold disabled:opacity-60"
                >
                  {authBusy ? <Loader2 className="h-4 w-4 animate-spin" /> : <LogIn className="h-4 w-4" />}
                  <span>Đăng nhập tài khoản</span>
                </button>
              </form>
            )}

            {formMode === 'register' && (
              <form onSubmit={handleRegisterSubmit} className="space-y-3.5">
                <div>
                  <label htmlFor="acc-reg-name" className="mb-1 block text-xs font-semibold text-[#5C4D43]">
                    Tên hiển thị
                  </label>
                  <input
                    id="acc-reg-name"
                    type="text"
                    required
                    maxLength={120}
                    value={regName}
                    onChange={(e) => setRegName(e.target.value)}
                    placeholder="Ví dụ: Cô Nguyễn Lan / Thầy Minh"
                    className="warm-input w-full rounded-xl px-3.5 py-2.5 text-sm"
                  />
                </div>

                <div>
                  <label htmlFor="acc-reg-email" className="mb-1 block text-xs font-semibold text-[#5C4D43]">
                    Email
                  </label>
                  <input
                    id="acc-reg-email"
                    type="email"
                    required
                    autoComplete="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="vidu@truongthpt.edu.vn"
                    className="warm-input w-full rounded-xl px-3.5 py-2.5 text-sm"
                  />
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div>
                    <label htmlFor="acc-reg-password" className="mb-1 block text-xs font-semibold text-[#5C4D43]">
                      Mật khẩu (tối thiểu 6 ký tự)
                    </label>
                    <input
                      id="acc-reg-password"
                      type={showPassword ? 'text' : 'password'}
                      required
                      minLength={6}
                      autoComplete="new-password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="••••••"
                      className="warm-input w-full rounded-xl px-3.5 py-2.5 text-sm"
                    />
                  </div>
                  <div>
                    <label htmlFor="acc-reg-confirm" className="mb-1 block text-xs font-semibold text-[#5C4D43]">
                      Nhập lại mật khẩu
                    </label>
                    <input
                      id="acc-reg-confirm"
                      type={showPassword ? 'text' : 'password'}
                      required
                      minLength={6}
                      autoComplete="new-password"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      placeholder="••••••"
                      className="warm-input w-full rounded-xl px-3.5 py-2.5 text-sm"
                    />
                  </div>
                </div>

                <label className="inline-flex cursor-pointer items-center gap-2 text-xs text-[#6B5A4E]">
                  <input
                    type="checkbox"
                    checked={showPassword}
                    onChange={(e) => setShowPassword(e.target.checked)}
                    className="accent-[#D96B38]"
                  />
                  <span>Hiện mật khẩu</span>
                </label>

                <button
                  type="submit"
                  disabled={authBusy}
                  className="warm-btn-primary flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold disabled:opacity-60"
                >
                  {authBusy ? <Loader2 className="h-4 w-4 animate-spin" /> : <UserPlus className="h-4 w-4" />}
                  <span>Tạo tài khoản mới</span>
                </button>
              </form>
            )}

            {formMode === 'reset' && (
              <form onSubmit={handleResetSubmit} className="space-y-3.5">
                <p className="text-xs leading-relaxed text-[#6B5A4E]">
                  Nhập địa chỉ email bạn đã đăng ký. Hệ thống sẽ gửi đường dẫn để đặt lại mật khẩu mới.
                </p>
                <div>
                  <label htmlFor="acc-reset-email" className="mb-1 block text-xs font-semibold text-[#5C4D43]">
                    Email đã đăng ký
                  </label>
                  <input
                    id="acc-reset-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="vidu@truongthpt.edu.vn"
                    className="warm-input w-full rounded-xl px-3.5 py-2.5 text-sm"
                  />
                </div>
                <button
                  type="submit"
                  disabled={authBusy}
                  className="warm-btn-primary flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold disabled:opacity-60"
                >
                  {authBusy ? <Loader2 className="h-4 w-4 animate-spin" /> : <Mail className="h-4 w-4" />}
                  <span>Gửi email đặt lại mật khẩu</span>
                </button>
              </form>
            )}

            {/* Divider + Google Sign-In */}
            <div className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-wider text-[#9A897E]">
              <span className="h-px flex-1 bg-[#EFE2D5]" />
              <span>Hoặc dùng tài khoản Google</span>
              <span className="h-px flex-1 bg-[#EFE2D5]" />
            </div>

            <button
              type="button"
              disabled={authBusy}
              onClick={() => void signInWithGoogle()}
              className="flex min-h-[46px] w-full cursor-pointer items-center justify-center gap-2.5 rounded-xl border border-[#DFC7B0] bg-white px-4 py-2.5 text-sm font-bold text-[#2D241E] shadow-xs transition-all hover:border-[#D96B38] hover:bg-[#FFF8F0] disabled:opacity-60"
            >
              {authBusy ? (
                <Loader2 className="h-4 w-4 animate-spin text-[#D96B38]" />
              ) : (
                <GoogleLogo size={18} />
              )}
              <span>Tiếp tục / Liên kết nhanh với Google</span>
            </button>
          </section>

          {/* Right 5 cols: Use without login (Device-local mode) */}
          <div className="space-y-5 lg:col-span-5">
            <section className="warm-card overflow-hidden rounded-2xl">
              <div className="h-44 w-full overflow-hidden bg-[#FFF6EC]">
                <img
                  src={bannerAccountSyncImg}
                  alt="Minh họa đồng bộ giáo án giữa máy tính và điện thoại qua đám mây"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="space-y-4 p-5 sm:p-6">
              <div className="flex items-start gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F5ECE2] text-[#D96B38]">
                  <HardDrive className="h-5 w-5" />
                </span>
                <div>
                  <h2 className="font-display text-base font-bold text-[#2D241E]">
                    Lưu ở thiết bị (Không cần đăng nhập)
                  </h2>
                  <p className="mt-1 text-xs leading-relaxed text-[#6B5A4E]">
                    Nếu bạn không muốn đăng ký hoặc đăng nhập Google, toàn bộ giáo án sẽ được lưu trực tiếp trên trình duyệt của thiết bị này.
                  </p>
                </div>
              </div>

              <div className="rounded-xl border border-[#EFE2D5] bg-[#FFF9F2] px-3.5 py-2.5 text-xs text-[#5C4D43]">
                Trạng thái hiện tại:{' '}
                <strong className="text-[#2D241E]">
                  {authMode === 'local' ? 'Đang dùng lưu ở thiết bị' : 'Chưa chọn tài khoản'}
                </strong>
                {' · '}
                <strong className="font-mono tabular-nums text-[#B64E20]">
                  {localPlanCount}
                </strong>{' '}
                giáo án trên máy.
              </div>

              <div className="space-y-2">
                <label htmlFor="acc-local-name" className="block text-xs font-semibold text-[#5C4D43]">
                  Tên hiển thị trên máy (không bắt buộc)
                </label>
                <input
                  id="acc-local-name"
                  type="text"
                  maxLength={60}
                  value={localNameInput}
                  onChange={(e) => setLocalNameInput(e.target.value)}
                  placeholder="Ví dụ: Máy giáo viên Tin học"
                  className="warm-input w-full rounded-xl px-3.5 py-2.5 text-sm"
                />
              </div>

              <button
                type="button"
                onClick={() => chooseLocalMode(localNameInput)}
                className="flex min-h-[42px] w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-[#DFC7B0] bg-[#FFF9F2] px-4 py-2.5 text-sm font-bold text-[#5C4D43] transition-colors hover:border-[#D96B38]/60 hover:bg-[#FDE6D2]/60 hover:text-[#2D241E]"
              >
                <HardDrive className="h-4 w-4 text-[#D96B38]" />
                <span>
                  {authMode === 'local'
                    ? 'Lưu tên & tiếp tục dùng trên máy'
                    : 'Dùng chế độ lưu trên thiết bị'}
                </span>
              </button>
              </div>
            </section>

            <section className="warm-card space-y-2.5 rounded-2xl p-5 text-xs leading-relaxed text-[#5C4D43]">
              <h3 className="font-display text-sm font-bold text-[#2D241E]">
                Vì sao nên đăng ký hoặc liên kết Google?
              </h3>
              <ul className="space-y-1.5">
                <li className="flex items-start gap-2">
                  <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" />
                  <span>Không mất giáo án khi đổi máy tính, điện thoại hoặc xoá lịch sử trình duyệt.</span>
                </li>
                <li className="flex items-start gap-2">
                  <Link2 className="mt-0.5 h-4 w-4 shrink-0 text-[#D96B38]" />
                  <span>Tạo tài khoản thường trước, sau đó liên kết Google bất kỳ lúc nào trong trang này.</span>
                </li>
                <li className="flex items-start gap-2">
                  <Cloud className="mt-0.5 h-4 w-4 shrink-0 text-[#D96B38]" />
                  <span>Đăng giáo án lên mục <strong>Cộng đồng đóng góp</strong> để giáo viên khác tham khảo.</span>
                </li>
              </ul>
            </section>
          </div>
        </div>
      )}
    </div>
  );
}
