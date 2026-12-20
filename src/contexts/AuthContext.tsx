import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import {
  createUserWithEmailAndPassword,
  linkWithPopup,
  onAuthStateChanged,
  sendEmailVerification,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  updateProfile,
  type User,
} from 'firebase/auth';
import { auth, googleProvider } from '../firebase/client.ts';
import { upsertUserProfile } from '../firebase/lessonPlanStore.ts';

export type AuthMode = 'cloud' | 'local' | 'unset';

const AUTH_MODE_KEY = 'tin-hoc-auth-mode-v1';
const LOCAL_NAME_KEY = 'tin-hoc-local-name-v1';

interface AuthContextValue {
  user: User | null;
  authMode: AuthMode;
  authReady: boolean;
  authBusy: boolean;
  authError: string | null;
  authNotice: string | null;
  localDisplayName: string;
  /** True when signed into a Firebase cloud account (Email/Password and/or Google) */
  isCloudUser: boolean;
  /** True when the active Firebase user has Google linked */
  isGoogleLinked: boolean;
  /** True when the active Firebase user has Email/Password linked */
  isPasswordLinked: boolean;
  /** True when the active Firebase user's email is verified */
  isEmailVerified: boolean;
  showAuthModal: boolean;
  openAuthModal: () => void;
  closeAuthModal: () => void;
  clearAuthMessages: () => void;
  signInWithGoogle: () => Promise<User | null>;
  signInWithEmail: (email: string, password: string) => Promise<User | null>;
  registerWithEmail: (
    displayName: string,
    email: string,
    password: string
  ) => Promise<User | null>;
  linkGoogleAccount: () => Promise<boolean>;
  updateAccountDisplayName: (displayName: string) => Promise<boolean>;
  sendResetPassword: (email: string) => Promise<boolean>;
  resendVerificationEmail: () => Promise<boolean>;
  refreshUserProfile: () => Promise<void>;
  chooseLocalMode: (name?: string) => void;
  signOutAccount: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

function readStoredMode(): AuthMode {
  try {
    const raw = localStorage.getItem(AUTH_MODE_KEY);
    if (raw === 'local') return 'local';
    if (raw === 'cloud' || raw === 'google') return 'cloud';
    return 'unset';
  } catch {
    return 'unset';
  }
}

function writeStoredMode(mode: AuthMode) {
  try {
    localStorage.setItem(AUTH_MODE_KEY, mode);
  } catch {
    // ignore storage quota / privacy mode errors
  }
}

function readStoredLocalName(): string {
  try {
    const raw = localStorage.getItem(LOCAL_NAME_KEY)?.trim();
    return raw || 'Tài khoản thiết bị';
  } catch {
    return 'Tài khoản thiết bị';
  }
}

function extractAuthCode(err: unknown): string {
  if (err && typeof err === 'object' && 'code' in err) {
    return String((err as { code?: unknown }).code ?? '');
  }
  return '';
}

function mapAuthErrorToVietnamese(
  err: unknown,
  context:
    | 'google'
    | 'email-login'
    | 'email-register'
    | 'link-google'
    | 'reset'
    | 'verify'
    | 'profile'
): string {
  const code = extractAuthCode(err);

  if (code === 'auth/popup-closed-by-user' || code === 'auth/cancelled-popup-request') {
    return '';
  }
  if (code === 'auth/popup-blocked') {
    return 'Trình duyệt đang chặn cửa sổ đăng nhập Google. Vui lòng cho phép popup rồi thử lại.';
  }
  if (code === 'auth/operation-not-allowed') {
    return 'Chế độ đăng nhập Email/Mật khẩu chưa được bật trong Firebase Console (Authentication → Sign-in method → Email/Password). Bạn có thể tạm dùng đăng nhập Google hoặc lưu trên thiết bị.';
  }
  if (code === 'auth/email-already-in-use') {
    return 'Email này đã được đăng ký trước đó. Hãy chuyển sang mục Đăng nhập hoặc chọn Quên mật khẩu.';
  }
  if (code === 'auth/invalid-email') {
    return 'Địa chỉ email không đúng định dạng. Vui lòng kiểm tra lại.';
  }
  if (code === 'auth/weak-password') {
    return 'Mật khẩu quá yếu. Vui lòng nhập tối thiểu 6 ký tự.';
  }
  if (
    code === 'auth/invalid-credential' ||
    code === 'auth/wrong-password' ||
    code === 'auth/user-not-found'
  ) {
    return 'Email hoặc mật khẩu chưa chính xác. Vui lòng kiểm tra lại hoặc dùng "Quên mật khẩu".';
  }
  if (code === 'auth/credential-already-in-use' || code === 'auth/email-already-in-use') {
    return 'Tài khoản Google này đã được liên kết với một tài khoản khác trong hệ thống. Hãy đăng xuất rồi đăng nhập trực tiếp bằng Google đó.';
  }
  if (code === 'auth/provider-already-linked') {
    return 'Tài khoản hiện tại đã liên kết Google rồi.';
  }
  if (code === 'auth/account-exists-with-different-credential') {
    return 'Email này đã tồn tại với phương thức đăng nhập khác. Hãy đăng nhập bằng phương thức cũ rồi liên kết Google trong mục Cá nhân.';
  }
  if (code === 'auth/too-many-requests') {
    return 'Bạn thao tác quá nhiều lần liên tiếp. Vui lòng chờ ít phút rồi thử lại.';
  }
  if (code === 'auth/requires-recent-login') {
    return 'Vì lý do bảo mật, vui lòng đăng xuất rồi đăng nhập lại trước khi thực hiện thao tác này.';
  }
  if (code === 'auth/network-request-failed') {
    return 'Không có kết nối mạng. Vui lòng kiểm tra Internet rồi thử lại.';
  }

  switch (context) {
    case 'google':
      return 'Không thể đăng nhập bằng Google. Thầy/cô có thể thử lại hoặc dùng tài khoản thường / lưu trên thiết bị.';
    case 'email-login':
      return 'Không thể đăng nhập lúc này. Vui lòng kiểm tra lại thông tin và thử lại.';
    case 'email-register':
      return 'Không thể đăng ký tài khoản lúc này. Vui lòng thử lại sau.';
    case 'link-google':
      return 'Không thể liên kết tài khoản Google lúc này. Vui lòng thử lại.';
    case 'reset':
      return 'Không thể gửi email đặt lại mật khẩu. Vui lòng kiểm tra lại địa chỉ email.';
    case 'verify':
      return 'Không thể gửi email xác minh lúc này. Vui lòng thử lại sau.';
    case 'profile':
      return 'Không thể cập nhật tên hiển thị lúc này. Vui lòng thử lại.';
  }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [userVersion, setUserVersion] = useState(0);
  const [authMode, setAuthMode] = useState<AuthMode>(() => readStoredMode());
  const [localDisplayName, setLocalDisplayName] = useState<string>(() =>
    readStoredLocalName()
  );
  const [authReady, setAuthReady] = useState(false);
  const [authBusy, setAuthBusy] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);
  const [authNotice, setAuthNotice] = useState<string | null>(null);
  const [showAuthModal, setShowAuthModal] = useState(false);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (nextUser) => {
      setUser(nextUser);
      setUserVersion((v) => v + 1);
      if (nextUser) {
        setAuthMode('cloud');
        writeStoredMode('cloud');
        void upsertUserProfile(nextUser).catch((err) => {
          console.error('Could not sync user profile:', err);
        });
      } else {
        setAuthMode((prev) =>
          prev === 'local' ? 'local' : readStoredMode() === 'local' ? 'local' : 'unset'
        );
      }
      setAuthReady(true);
    });
    return unsubscribe;
  }, []);

  const clearAuthMessages = useCallback(() => {
    setAuthError(null);
    setAuthNotice(null);
  }, []);

  const signInWithGoogle = useCallback(async (): Promise<User | null> => {
    setAuthError(null);
    setAuthNotice(null);
    setAuthBusy(true);
    try {
      const cred = await signInWithPopup(auth, googleProvider);
      setUser(cred.user);
      setUserVersion((v) => v + 1);
      setAuthMode('cloud');
      writeStoredMode('cloud');
      await upsertUserProfile(cred.user);
      setShowAuthModal(false);
      setAuthNotice('Đã đăng nhập bằng Google thành công.');
      return cred.user;
    } catch (err) {
      const msg = mapAuthErrorToVietnamese(err, 'google');
      if (msg) setAuthError(msg);
      return null;
    } finally {
      setAuthBusy(false);
    }
  }, []);

  const signInWithEmail = useCallback(
    async (email: string, password: string): Promise<User | null> => {
      const cleanEmail = email.trim();
      if (!cleanEmail || !password) {
        setAuthError('Vui lòng nhập đầy đủ email và mật khẩu.');
        return null;
      }
      setAuthError(null);
      setAuthNotice(null);
      setAuthBusy(true);
      try {
        const cred = await signInWithEmailAndPassword(auth, cleanEmail, password);
        setUser(cred.user);
        setUserVersion((v) => v + 1);
        setAuthMode('cloud');
        writeStoredMode('cloud');
        await upsertUserProfile(cred.user);
        setShowAuthModal(false);
        setAuthNotice('Đăng nhập thành công. Giáo án đang được đồng bộ.');
        return cred.user;
      } catch (err) {
        setAuthError(mapAuthErrorToVietnamese(err, 'email-login'));
        return null;
      } finally {
        setAuthBusy(false);
      }
    },
    []
  );

  const registerWithEmail = useCallback(
    async (
      displayName: string,
      email: string,
      password: string
    ): Promise<User | null> => {
      const cleanName = displayName.trim();
      const cleanEmail = email.trim();
      if (!cleanName) {
        setAuthError('Vui lòng nhập tên hiển thị.');
        return null;
      }
      if (!cleanEmail) {
        setAuthError('Vui lòng nhập địa chỉ email.');
        return null;
      }
      if (password.length < 6) {
        setAuthError('Mật khẩu cần tối thiểu 6 ký tự.');
        return null;
      }
      setAuthError(null);
      setAuthNotice(null);
      setAuthBusy(true);
      try {
        const cred = await createUserWithEmailAndPassword(auth, cleanEmail, password);
        await updateProfile(cred.user, { displayName: cleanName.slice(0, 120) });
        await sendEmailVerification(cred.user).catch(() => {
          // Non-fatal if email verification quota or template isn't configured yet
        });
        await upsertUserProfile(cred.user);
        setUser(cred.user);
        setUserVersion((v) => v + 1);
        setAuthMode('cloud');
        writeStoredMode('cloud');
        setShowAuthModal(false);
        setAuthNotice(
          'Đăng ký thành công! Chúng tôi đã gửi email xác minh (bạn có thể liên kết thêm Google để tiện đăng nhập).'
        );
        return cred.user;
      } catch (err) {
        setAuthError(mapAuthErrorToVietnamese(err, 'email-register'));
        return null;
      } finally {
        setAuthBusy(false);
      }
    },
    []
  );

  const linkGoogleAccount = useCallback(async (): Promise<boolean> => {
    if (!auth.currentUser) {
      setAuthError('Hãy đăng nhập tài khoản trước khi liên kết Google.');
      return false;
    }
    setAuthError(null);
    setAuthNotice(null);
    setAuthBusy(true);
    try {
      const cred = await linkWithPopup(auth.currentUser, googleProvider);
      await cred.user.reload();
      const refreshed = auth.currentUser ?? cred.user;
      setUser(refreshed);
      setUserVersion((v) => v + 1);
      await upsertUserProfile(refreshed);
      setAuthNotice('Đã liên kết tài khoản Google thành công!');
      return true;
    } catch (err) {
      const msg = mapAuthErrorToVietnamese(err, 'link-google');
      if (msg) setAuthError(msg);
      return false;
    } finally {
      setAuthBusy(false);
    }
  }, []);

  const updateAccountDisplayName = useCallback(async (displayName: string): Promise<boolean> => {
    const clean = displayName.trim().slice(0, 120);
    if (!clean) {
      setAuthError('Tên hiển thị không được để trống.');
      return false;
    }
    if (!auth.currentUser) {
      setLocalDisplayName(clean);
      try {
        localStorage.setItem(LOCAL_NAME_KEY, clean);
      } catch {
        // ignore
      }
      setAuthNotice('Đã cập nhật tên hiển thị trên thiết bị.');
      return true;
    }
    setAuthError(null);
    setAuthNotice(null);
    setAuthBusy(true);
    try {
      await updateProfile(auth.currentUser, { displayName: clean });
      await upsertUserProfile(auth.currentUser);
      setUser(auth.currentUser);
      setUserVersion((v) => v + 1);
      setAuthNotice('Đã cập nhật tên hiển thị thành công.');
      return true;
    } catch (err) {
      setAuthError(mapAuthErrorToVietnamese(err, 'profile'));
      return false;
    } finally {
      setAuthBusy(false);
    }
  }, []);

  const sendResetPassword = useCallback(async (email: string): Promise<boolean> => {
    const cleanEmail = email.trim();
    if (!cleanEmail) {
      setAuthError('Vui lòng nhập email đã đăng ký để nhận liên kết đặt lại mật khẩu.');
      return false;
    }
    setAuthError(null);
    setAuthNotice(null);
    setAuthBusy(true);
    try {
      await sendPasswordResetEmail(auth, cleanEmail);
      setAuthNotice(`Đã gửi email hướng dẫn đặt lại mật khẩu tới ${cleanEmail}.`);
      return true;
    } catch (err) {
      setAuthError(mapAuthErrorToVietnamese(err, 'reset'));
      return false;
    } finally {
      setAuthBusy(false);
    }
  }, []);

  const resendVerificationEmail = useCallback(async (): Promise<boolean> => {
    if (!auth.currentUser) return false;
    setAuthError(null);
    setAuthNotice(null);
    setAuthBusy(true);
    try {
      await sendEmailVerification(auth.currentUser);
      setAuthNotice(
        `Đã gửi lại email xác minh tới ${auth.currentUser.email ?? 'hộp thư của bạn'}. Sau khi xác minh, hãy bấm "Làm mới trạng thái".`
      );
      return true;
    } catch (err) {
      setAuthError(mapAuthErrorToVietnamese(err, 'verify'));
      return false;
    } finally {
      setAuthBusy(false);
    }
  }, []);

  const refreshUserProfile = useCallback(async () => {
    if (!auth.currentUser) return;
    setAuthBusy(true);
    setAuthError(null);
    try {
      await auth.currentUser.reload();
      setUser(auth.currentUser);
      setUserVersion((v) => v + 1);
      if (auth.currentUser.emailVerified) {
        setAuthNotice('Email đã được xác minh! Bạn có thể đăng giáo án công khai.');
      } else {
        setAuthNotice('Email chưa xác minh. Vui lòng kiểm tra hộp thư (kể cả mục Thư rác/Spam).');
      }
    } catch {
      setAuthError('Không thể làm mới trạng thái tài khoản lúc này.');
    } finally {
      setAuthBusy(false);
    }
  }, []);

  const chooseLocalMode = useCallback((name?: string) => {
    const clean = name?.trim().slice(0, 60) || 'Tài khoản thiết bị';
    setLocalDisplayName(clean);
    setAuthMode('local');
    setAuthError(null);
    setAuthNotice('Đang dùng chế độ lưu trên thiết bị này.');
    writeStoredMode('local');
    try {
      localStorage.setItem(LOCAL_NAME_KEY, clean);
    } catch {
      // ignore
    }
    setShowAuthModal(false);
  }, []);

  const signOutAccount = useCallback(async () => {
    setAuthError(null);
    setAuthNotice(null);
    setAuthBusy(true);
    try {
      if (auth.currentUser) {
        await signOut(auth);
      }
      setUser(null);
      setUserVersion((v) => v + 1);
      setAuthMode('local');
      writeStoredMode('local');
      setShowAuthModal(false);
      setAuthNotice('Đã đăng xuất. Ứng dụng chuyển về chế độ lưu trên thiết bị.');
    } catch {
      setAuthError('Không thể đăng xuất lúc này. Vui lòng thử lại.');
    } finally {
      setAuthBusy(false);
    }
  }, []);

  // Recompute provider flags whenever userVersion bumps (e.g. after linkWithPopup / reload)
  const providerFlags = useMemo(() => {
    void userVersion;
    const providers = user?.providerData ?? [];
    return {
      isGoogleLinked: providers.some((p) => p.providerId === 'google.com'),
      isPasswordLinked: providers.some((p) => p.providerId === 'password'),
      isEmailVerified: Boolean(user?.emailVerified),
    };
  }, [user, userVersion]);

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      authMode,
      authReady,
      authBusy,
      authError,
      authNotice,
      localDisplayName,
      isCloudUser: Boolean(user && authMode === 'cloud'),
      isGoogleLinked: providerFlags.isGoogleLinked,
      isPasswordLinked: providerFlags.isPasswordLinked,
      isEmailVerified: providerFlags.isEmailVerified,
      showAuthModal,
      openAuthModal: () => {
        setAuthError(null);
        setAuthNotice(null);
        setShowAuthModal(true);
      },
      closeAuthModal: () => setShowAuthModal(false),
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
    }),
    [
      user,
      authMode,
      authReady,
      authBusy,
      authError,
      authNotice,
      localDisplayName,
      providerFlags,
      showAuthModal,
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
    ]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used inside AuthProvider');
  }
  return ctx;
}
