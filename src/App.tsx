import { useCallback, useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Sparkles,
} from 'lucide-react';
import TopBar, { type WorkspaceTab } from './components/TopBar.tsx';
import AppFooter from './components/AppFooter.tsx';
import AccountView from './components/AccountView.tsx';
import AuthModal from './components/AuthModal.tsx';
import ComposerStartStep, { type ComposerStep } from './components/ComposerStartStep.tsx';
import LessonInputPanel from './components/LessonInputPanel.tsx';
import ConfigSummaryCard from './components/ConfigSummaryCard.tsx';
import LessonPlanView from './components/LessonPlanView.tsx';
import CurriculumCatalogView from './components/CurriculumCatalogView.tsx';
import PrebuiltPlansView from './components/PrebuiltPlansView.tsx';
import SavedLibraryView from './components/SavedLibraryView.tsx';
import SgkLibraryView from './components/SgkLibraryView.tsx';
import AiAssistantView, {
  type AssistantSuggestedLesson,
} from './components/AiAssistantView.tsx';
import ToastNotice, { type ToastItem } from './components/ToastNotice.tsx';
import { useAuth } from './contexts/AuthContext.tsx';
import {
  createFirestoreSafeId,
  deletePrivateLessonPlan,
  fetchPublicLessonPlans,
  publishPublicLessonPlan,
  savePrivateLessonPlan,
  subscribePrivateLessonPlans,
  unpublishPublicLessonPlan,
} from './firebase/lessonPlanStore.ts';
import {
  getPrebuiltPlanByLessonId,
  sgkLessonToComposerInput,
} from './data/prebuiltPlans10.ts';
import type { SgkLessonEntry } from './data/sgk10KnttData.ts';
import {
  getSgkLessonById,
  isBookDocId,
  searchAllSgkLessons,
  SGK_BOOK_META,
  type LoadedSgkGrade,
  type SgkTrackKey,
} from './data/sgkCatalog.ts';
import { exportToPdf, exportToWordDoc } from './utils/exportPlan.ts';
import type {
  GeneratedLessonPlan,
  LessonAttachment,
  LessonPlanInput,
  PublicLessonPlanEntry,
  SavedLessonPlan,
  SgkAnalysisResult,
  TextbookSeries,
} from './types/lessonPlan.ts';

const STORAGE_KEY = 'tin-hoc-lesson-plans-v1';
const DRAFT_KEY = 'tin-hoc-lesson-draft-v1';

const DEFAULT_INPUT: LessonPlanInput = {
  grade: 10,
  track: 'chung',
  textbookSeries: 'Kết nối tri thức với cuộc sống',
  durationPeriods: 2,
  teachingMode: 'mixed',
  teachingStyle: 'linh-hoat',
  questionCount: 4,
  exerciseCount: 2,
  questionStyle: 'ket-hop',
  lessonTitle: '',
  topicName: '',
  sgkContent: '',
  selectedNlsCodes: [],
  teacherNotes: '',
  attachments: [],
};

function loadSavedPlans(): SavedLessonPlan[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as SavedLessonPlan[]) : [];
  } catch {
    return [];
  }
}

function loadDraftInput(): { input: LessonPlanInput; hasDraft: boolean } {
  try {
    const raw = localStorage.getItem(DRAFT_KEY);
    if (!raw) return { input: DEFAULT_INPUT, hasDraft: false };
    const parsed = JSON.parse(raw) as Partial<LessonPlanInput>;
    if (!parsed || typeof parsed !== 'object') {
      return { input: DEFAULT_INPUT, hasDraft: false };
    }
    const gradeNum = Number(parsed.grade);
    const normalizedGrade =
      Number.isFinite(gradeNum) && gradeNum >= 10 && gradeNum <= 12
        ? Math.round(gradeNum)
        : 10;
    return {
      input: {
        ...DEFAULT_INPUT,
        ...parsed,
        grade: normalizedGrade,
        teachingMode:
          parsed.teachingMode === 'theory' ||
          parsed.teachingMode === 'practice' ||
          parsed.teachingMode === 'mixed'
            ? parsed.teachingMode
            : DEFAULT_INPUT.teachingMode,
        teachingStyle:
          parsed.teachingStyle === 'linh-hoat' || parsed.teachingStyle === 'chuan-muc'
            ? parsed.teachingStyle
            : DEFAULT_INPUT.teachingStyle,
        questionStyle:
          parsed.questionStyle === 'trac-nghiem' ||
          parsed.questionStyle === 'tu-luan' ||
          parsed.questionStyle === 'ket-hop'
            ? parsed.questionStyle
            : DEFAULT_INPUT.questionStyle,
        questionCount:
          typeof parsed.questionCount === 'number' && Number.isFinite(parsed.questionCount)
            ? Math.max(0, Math.min(20, Math.round(parsed.questionCount)))
            : DEFAULT_INPUT.questionCount,
        exerciseCount:
          typeof parsed.exerciseCount === 'number' && Number.isFinite(parsed.exerciseCount)
            ? Math.max(0, Math.min(10, Math.round(parsed.exerciseCount)))
            : DEFAULT_INPUT.exerciseCount,
        selectedNlsCodes: [],
        attachments: [],
      },
      hasDraft: true,
    };
  } catch {
    return { input: DEFAULT_INPUT, hasDraft: false };
  }
}

export default function App() {
  const {
    user,
    authReady,
    isCloudUser,
    isEmailVerified,
    localDisplayName,
    openAuthModal,
  } = useAuth();
  const initialDraft = loadDraftInput();
  const [activeTab, setActiveTab] = useState<WorkspaceTab>('soan-giao-an');
  const [input, setInput] = useState<LessonPlanInput>(() => initialDraft.input);
  const [hasDraftSaved, setHasDraftSaved] = useState<boolean>(() => initialDraft.hasDraft);
  const [currentPlan, setCurrentPlan] = useState<GeneratedLessonPlan | null>(null);
  const [showPlanView, setShowPlanView] = useState(false);
  const [activeSavedId, setActiveSavedId] = useState<string | null>(null);
  const [localPlans, setLocalPlans] = useState<SavedLessonPlan[]>(() => loadSavedPlans());
  const [cloudPlans, setCloudPlans] = useState<SavedLessonPlan[]>([]);
  const [communityPlans, setCommunityPlans] = useState<PublicLessonPlanEntry[]>([]);
  const [communityLoading, setCommunityLoading] = useState(false);
  const [communityError, setCommunityError] = useState<string | null>(null);
  const [communityAuthorName, setCommunityAuthorName] = useState<string | null>(null);
  const [publishPublicAfterGenerate, setPublishPublicAfterGenerate] = useState(false);
  const [isPublishing, setIsPublishing] = useState(false);
  const [isSyncingLocal, setIsSyncingLocal] = useState(false);
  const [geminiConfigured, setGeminiConfigured] = useState<boolean | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analyzeError, setAnalyzeError] = useState<string | null>(null);
  const [analyzeSummary, setAnalyzeSummary] = useState<{
    message: string;
    detectedSections: string[];
  } | null>(null);
  const [isRefining, setIsRefining] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const [sgkActiveDocId, setSgkActiveDocId] = useState<string>('sgk-tin-10-kntt');
  const [sgkPdfPage, setSgkPdfPage] = useState<number>(7);
  const [sgkJumpNonce, setSgkJumpNonce] = useState<number>(0);
  const [activePrebuiltLessonId, setActivePrebuiltLessonId] = useState<string | null>(null);
  const [prebuiltInitialGrade, setPrebuiltInitialGrade] = useState<LoadedSgkGrade>(10);
  const [prebuiltInitialTrack, setPrebuiltInitialTrack] = useState<SgkTrackKey>('unified');
  const [matchedSgkLesson, setMatchedSgkLesson] = useState<SgkLessonEntry | null>(null);

  // 3-step progressive composer state
  const [composerStep, setComposerStep] = useState<ComposerStep>('entry');
  const [entryQuery, setEntryQuery] = useState('');
  const [entryGradeFilter, setEntryGradeFilter] = useState<LoadedSgkGrade | 'all'>('all');
  const [candidateKnttLessons, setCandidateKnttLessons] = useState<SgkLessonEntry[]>([]);
  const [selectedKnttLesson, setSelectedKnttLesson] = useState<SgkLessonEntry | null>(null);
  const [detectedOtherSeries, setDetectedOtherSeries] = useState<TextbookSeries>('Cánh diều');

  const cloudUpdateTimerRef = useRef<number | null>(null);

  const savedPlans = isCloudUser ? cloudPlans : localPlans;

  const pushToast = useCallback(
    (message: string, tone: ToastItem['tone'] = 'success') => {
      const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      setToasts((prev) => [...prev.slice(-2), { id, message, tone }]);
    },
    []
  );

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const loadCommunityPlans = useCallback(async () => {
    setCommunityLoading(true);
    setCommunityError(null);
    try {
      const items = await fetchPublicLessonPlans(80);
      setCommunityPlans(items);
    } catch {
      setCommunityError('Không thể tải danh sách giáo án cộng đồng lúc này. Vui lòng thử làm mới.');
    } finally {
      setCommunityLoading(false);
    }
  }, []);

  useEffect(() => {
    let cancelled = false;
    fetch('/api/health')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!cancelled && data && typeof data.geminiConfigured === 'boolean') {
          setGeminiConfigured(data.geminiConfigured);
        }
      })
      .catch(() => {
        if (!cancelled) setGeminiConfigured(false);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  // Always keep device-local plans persisted locally (never polluted by cloudPlans)
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(localPlans));
    } catch {
      // Ignore quota errors on localStorage
    }
  }, [localPlans]);

  // Live sync private plans for signed-in Google user
  useEffect(() => {
    if (!authReady || !isCloudUser || !user?.uid) {
      setCloudPlans([]);
      return;
    }
    const unsubscribe = subscribePrivateLessonPlans(
      user.uid,
      (plans) => {
        setCloudPlans(plans);
      },
      () => {
        pushToast('Không thể đồng bộ giáo án từ tài khoản Google. Vui lòng kiểm tra kết nối.', 'error');
      }
    );
    return unsubscribe;
  }, [authReady, isCloudUser, user?.uid, pushToast]);

  // Initial load of public community reference plans
  useEffect(() => {
    void loadCommunityPlans();
  }, [loadCommunityPlans]);

  useEffect(() => {
    return () => {
      if (cloudUpdateTimerRef.current !== null) {
        window.clearTimeout(cloudUpdateTimerRef.current);
      }
    };
  }, []);

  const handleSaveDraft = () => {
    try {
      const { attachments: _omittedAttachments, ...draftData } = input;
      void _omittedAttachments;
      localStorage.setItem(DRAFT_KEY, JSON.stringify(draftData));
      setHasDraftSaved(true);
      pushToast('Đã lưu bản nháp cấu hình bài dạy trên trình duyệt.', 'info');
    } catch {
      pushToast('Không thể lưu bản nháp do bộ nhớ trình duyệt đầy.', 'error');
    }
  };

  const handleAnalyzeAttachments = useCallback(
    async (
      attachmentsToAnalyze: LessonAttachment[]
    ): Promise<SgkAnalysisResult | null> => {
      if (!attachmentsToAnalyze || attachmentsToAnalyze.length === 0) {
        setAnalyzeError(null);
        setAnalyzeSummary(null);
        return null;
      }

      setAnalyzeError(null);
      setAnalyzeSummary(null);
      setIsAnalyzing(true);
      try {
        const response = await fetch('/api/lesson-plans/analyze-attachments', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ attachments: attachmentsToAnalyze }),
        });
        const payload = await response.json().catch(() => ({}));
        if (!response.ok) {
          if (response.status === 413) {
            throw new Error(
              'Dung lượng ảnh/PDF vượt giới hạn máy chủ. Vui lòng chọn ít trang hơn (1–2 ảnh rõ nét) rồi thử lại.'
            );
          }
          if (response.status === 404) {
            throw new Error(
              'Không tìm thấy máy chủ AI (/api). Nếu bạn triển khai trên Vercel, hãy đảm bảo đã deploy kèm thư mục api/ và cấu hình GEMINI_API_KEY.'
            );
          }
          throw new Error(
            typeof payload.error === 'string'
              ? payload.error
              : 'Không thể phân tích ảnh/PDF SGK. Vui lòng thử lại.'
          );
        }
        const analysis = payload.analysis as SgkAnalysisResult | undefined;
        if (!analysis || typeof analysis !== 'object') {
          throw new Error('Phản hồi máy chủ không chứa kết quả phân tích SGK.');
        }

        const detectedGrade =
          typeof analysis.grade === 'number' &&
          Number.isFinite(analysis.grade) &&
          analysis.grade >= 10 &&
          analysis.grade <= 12
            ? Math.round(analysis.grade)
            : undefined;
        const detectedTrack =
          analysis.track === 'chung' ||
          analysis.track === 'ICT' ||
          analysis.track === 'CS'
            ? analysis.track
            : undefined;
        const detectedMode =
          analysis.suggestedMode === 'theory' ||
          analysis.suggestedMode === 'practice' ||
          analysis.suggestedMode === 'mixed'
            ? analysis.suggestedMode
            : undefined;

        const detectedTextbookSeries =
          analysis.textbookSeries === 'Kết nối tri thức với cuộc sống' ||
          analysis.textbookSeries === 'Cánh diều' ||
          analysis.textbookSeries === 'Chân trời sáng tạo' ||
          analysis.textbookSeries === 'Khác'
            ? analysis.textbookSeries
            : undefined;

        setInput((prev) => ({
          ...prev,
          lessonTitle: analysis.lessonTitle?.trim() || prev.lessonTitle,
          topicName: analysis.topicName?.trim() || prev.topicName,
          grade: detectedGrade ?? prev.grade,
          track: detectedTrack ?? prev.track,
          textbookSeries: detectedTextbookSeries ?? prev.textbookSeries,
          teachingMode: detectedMode ?? prev.teachingMode,
          sgkContent: analysis.sgkSummary?.trim() || prev.sgkContent,
        }));

        const detectedTitle = analysis.lessonTitle?.trim();
        const message = detectedTitle
          ? `Đã tự điền bài học "${detectedTitle}" từ ${attachmentsToAnalyze.length} trang SGK.`
          : `Đã đọc xong ${attachmentsToAnalyze.length} trang SGK và cập nhật nội dung gợi ý.`;
        setAnalyzeSummary({
          message,
          detectedSections: Array.isArray(analysis.detectedSections)
            ? analysis.detectedSections
            : [],
        });
        pushToast(message, 'success');
        return analysis;
      } catch (err) {
        const message =
          err instanceof Error ? err.message : 'Đã xảy ra lỗi khi đọc ảnh SGK.';
        setAnalyzeError(message);
        pushToast(message, 'error');
        return null;
      } finally {
        setIsAnalyzing(false);
      }
    },
    [pushToast]
  );

  const handleLookupAndContinue = async () => {
    setErrorMsg(null);
    setAnalyzeError(null);

    if (input.attachments.length > 0) {
      const analysis = await handleAnalyzeAttachments(input.attachments);
      if (!analysis) {
        const fallbackQuery = entryQuery.trim();
        if (fallbackQuery) {
          const hits = searchAllSgkLessons(fallbackQuery, entryGradeFilter, 6);
          if (hits.length > 0) {
            setCandidateKnttLessons(hits);
            setSelectedKnttLesson(hits[0]);
          } else {
            setCandidateKnttLessons([]);
            setSelectedKnttLesson(null);
            setInput((prev) => ({
              ...prev,
              lessonTitle: fallbackQuery,
              grade: entryGradeFilter === 'all' ? prev.grade : entryGradeFilter,
              textbookSeries: detectedOtherSeries,
            }));
          }
          setComposerStep('choice');
          window.scrollTo({ top: 0, behavior: 'smooth' });
          pushToast(
            'Chưa đọc được ảnh bằng AI nên ứng dụng đã tìm nhanh theo tên bài thầy/cô vừa nhập.',
            'info'
          );
        }
        return;
      }

      const detectedSeries = analysis.textbookSeries;
      const isExplicitOther =
        detectedSeries === 'Cánh diều' ||
        detectedSeries === 'Chân trời sáng tạo' ||
        detectedSeries === 'Khác';

      const gradeForSearch: LoadedSgkGrade | 'all' =
        analysis.grade === 10 || analysis.grade === 11 || analysis.grade === 12
          ? analysis.grade
          : entryGradeFilter;

      if (isExplicitOther) {
        setCandidateKnttLessons([]);
        setSelectedKnttLesson(null);
        setDetectedOtherSeries(detectedSeries);
        setComposerStep('choice');
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }

      const searchTerm = (analysis.lessonTitle || entryQuery).trim();
      const hits = searchTerm
        ? searchAllSgkLessons(searchTerm, gradeForSearch, 6)
        : [];

      if (hits.length > 0) {
        setCandidateKnttLessons(hits);
        setSelectedKnttLesson(hits[0]);
      } else {
        setCandidateKnttLessons([]);
        setSelectedKnttLesson(null);
        setDetectedOtherSeries(
          detectedSeries === 'Kết nối tri thức với cuộc sống' ? 'Khác' : 'Cánh diều'
        );
      }
      setComposerStep('choice');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    const q = entryQuery.trim();
    if (!q) return;

    setAnalyzeSummary(null);
    const hits = searchAllSgkLessons(q, entryGradeFilter, 6);
    if (hits.length > 0) {
      setCandidateKnttLessons(hits);
      setSelectedKnttLesson(hits[0]);
    } else {
      setCandidateKnttLessons([]);
      setSelectedKnttLesson(null);
      setInput((prev) => ({
        ...prev,
        lessonTitle: q,
        grade: entryGradeFilter === 'all' ? prev.grade : entryGradeFilter,
        textbookSeries: detectedOtherSeries,
      }));
    }
    setComposerStep('choice');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleProceedToCustomNew = (lesson: SgkLessonEntry | null) => {
    setErrorMsg(null);
    setActivePrebuiltLessonId(null);
    if (lesson) {
      setInput((prev) => ({
        ...sgkLessonToComposerInput(lesson),
        attachments: prev.attachments,
      }));
      setMatchedSgkLesson(lesson);
    } else {
      setMatchedSgkLesson(null);
      setInput((prev) => ({
        ...prev,
        textbookSeries: detectedOtherSeries,
        lessonTitle: prev.lessonTitle.trim() || entryQuery.trim(),
        grade:
          prev.grade >= 10 && prev.grade <= 12
            ? prev.grade
            : entryGradeFilter === 'all'
            ? 10
            : entryGradeFilter,
      }));
    }
    setShowPlanView(false);
    setComposerStep('configure');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const generatePlanWithInput = async (targetInput: LessonPlanInput) => {
    setErrorMsg(null);
    setIsGenerating(true);
    setShowPlanView(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    try {
      const response = await fetch('/api/lesson-plans/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...targetInput, selectedNlsCodes: [] }),
      });
      const payload = await response.json().catch(() => ({}));
      if (!response.ok) {
        throw new Error(
          typeof payload.error === 'string'
            ? payload.error
            : 'Không thể tạo kế hoạch bài dạy. Vui lòng thử lại.'
        );
      }
      if (!payload.plan) {
        throw new Error('Phản hồi máy chủ không chứa dữ liệu giáo án.');
      }
      const generatedPlan = payload.plan as GeneratedLessonPlan;
      setCurrentPlan(generatedPlan);
      setActiveSavedId(null);
      setActivePrebuiltLessonId(null);
      setCommunityAuthorName(null);
      setShowPlanView(true);

      // If teacher checked "Đăng lên công khai tham khảo" and is signed in with Google
      if (publishPublicAfterGenerate && isCloudUser && user && !isEmailVerified) {
        pushToast('Đã tạo giáo án và lưu riêng. Hãy xác minh email hoặc liên kết Google trong mục Cá nhân để đăng công khai.', 'info');
      } else if (publishPublicAfterGenerate && isCloudUser && user) {
        const now = new Date().toISOString();
        const { attachments: _omittedAttachments, ...inputWithoutAttachments } = targetInput;
        void _omittedAttachments;
        try {
          const pubId = await publishPublicLessonPlan({
            authorUid: user.uid,
            authorName: user.displayName || 'Giáo viên Tin học',
            summaryNote: '',
            input: inputWithoutAttachments,
            plan: generatedPlan,
          });
          const savedEntry: SavedLessonPlan = {
            id: createFirestoreSafeId('khbd'),
            createdAt: now,
            updatedAt: now,
            isPublic: true,
            publicPlanId: pubId,
            input: inputWithoutAttachments,
            plan: generatedPlan,
          };
          await savePrivateLessonPlan(user.uid, savedEntry);
          setActiveSavedId(savedEntry.id);
          void loadCommunityPlans();
          pushToast('Đã tạo giáo án, lưu vào tài khoản và đăng công khai tham khảo.', 'success');
        } catch {
          pushToast('Đã tạo giáo án, nhưng chưa đăng công khai được. Hãy xác minh email hoặc liên kết Google trong mục Cá nhân.', 'info');
        }
      } else {
        pushToast('Đã tạo Kế hoạch bài dạy chuẩn CV 5512 & TT 02/2025.', 'success');
      }
    } catch (err) {
      const message =
        err instanceof Error ? err.message : 'Đã xảy ra lỗi khi tạo giáo án.';
      setErrorMsg(message);
      setShowPlanView(Boolean(currentPlan));
      pushToast(message, 'error');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleGenerate = async () => {
    await generatePlanWithInput(input);
  };

  const buildInputFromAiSuggestion = (
    sl: AssistantSuggestedLesson
  ): { nextInput: LessonPlanInput; matched: SgkLessonEntry | null } => {
    const g: LoadedSgkGrade =
      sl.grade === 11 ? 11 : sl.grade === 12 ? 12 : 10;
    const isKntt = sl.textbookSeries === 'Kết nối tri thức với cuộc sống';
    const matched = isKntt
      ? searchAllSgkLessons(
          (sl.matchedKeyword || sl.lessonTitle || '').trim(),
          g,
          1
        )[0] ?? null
      : null;

    const nextInput: LessonPlanInput = {
      ...DEFAULT_INPUT,
      grade: g,
      track: sl.track,
      textbookSeries: sl.textbookSeries,
      durationPeriods: sl.durationPeriods,
      teachingMode: sl.teachingMode,
      teachingStyle: sl.teachingStyle,
      questionCount: sl.questionCount,
      exerciseCount: sl.exerciseCount,
      questionStyle: sl.questionStyle,
      lessonTitle: sl.lessonTitle,
      topicName: sl.topicName || matched?.topicName || '',
      sgkContent: sl.sgkContent,
      teacherNotes: sl.teacherNotes,
      selectedNlsCodes: [],
      attachments: [],
    };
    return { nextInput, matched };
  };

  const handleApplyAiSuggestion = (sl: AssistantSuggestedLesson) => {
    const { nextInput, matched } = buildInputFromAiSuggestion(sl);
    setErrorMsg(null);
    setAnalyzeError(null);
    setAnalyzeSummary(null);
    setInput(nextInput);
    setMatchedSgkLesson(matched);
    setActivePrebuiltLessonId(null);
    setShowPlanView(false);
    setComposerStep('configure');
    setActiveTab('soan-giao-an');
    window.scrollTo({ top: 0, behavior: 'smooth' });
    pushToast(`Đã nạp gợi ý "${sl.lessonTitle}" vào bước tuỳ chỉnh.`, 'success');
  };

  const handleGenerateFromAiSuggestion = async (sl: AssistantSuggestedLesson) => {
    const { nextInput, matched } = buildInputFromAiSuggestion(sl);
    setInput(nextInput);
    setMatchedSgkLesson(matched);
    setActivePrebuiltLessonId(null);
    setComposerStep('configure');
    setActiveTab('soan-giao-an');
    await generatePlanWithInput(nextInput);
  };

  const handleRefine = async (instruction: string) => {
    if (!currentPlan) return;
    setErrorMsg(null);
    setIsRefining(true);
    try {
      const response = await fetch('/api/lesson-plans/refine', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ currentPlan, instruction }),
      });
      const payload = await response.json().catch(() => ({}));
      if (!response.ok) {
        throw new Error(
          typeof payload.error === 'string'
            ? payload.error
            : 'Không thể tinh chỉnh giáo án. Vui lòng thử lại.'
        );
      }
      if (!payload.plan) {
        throw new Error('Phản hồi máy chủ không chứa giáo án đã cập nhật.');
      }
      const nextPlan = payload.plan as GeneratedLessonPlan;
      setCurrentPlan(nextPlan);
      if (activeSavedId) {
        const now = new Date().toISOString();
        const existingItem = savedPlans.find((item) => item.id === activeSavedId);
        if (existingItem) {
          const updatedEntry: SavedLessonPlan = {
            ...existingItem,
            updatedAt: now,
            plan: nextPlan,
          };
          if (isCloudUser && user) {
            setCloudPlans((prev) =>
              prev.map((item) => (item.id === activeSavedId ? updatedEntry : item))
            );
            void savePrivateLessonPlan(user.uid, updatedEntry).catch(() => {
              pushToast('Không thể cập nhật giáo án lên Google lúc này.', 'error');
            });
          } else {
            setLocalPlans((prev) =>
              prev.map((item) => (item.id === activeSavedId ? updatedEntry : item))
            );
          }
        }
      }
      pushToast('Đã cập nhật giáo án theo yêu cầu tinh chỉnh.', 'success');
    } catch (err) {
      const message =
        err instanceof Error ? err.message : 'Đã xảy ra lỗi khi tinh chỉnh giáo án.';
      setErrorMsg(message);
      pushToast(message, 'error');
    } finally {
      setIsRefining(false);
    }
  };

  const handleSavePlan = () => {
    if (!currentPlan) return;
    const now = new Date().toISOString();
    const { attachments: _omittedAttachments, ...inputWithoutAttachments } = input;
    void _omittedAttachments;

    if (activeSavedId) {
      const existingItem = savedPlans.find((item) => item.id === activeSavedId);
      const updatedEntry: SavedLessonPlan = {
        id: activeSavedId,
        createdAt: existingItem?.createdAt ?? now,
        updatedAt: now,
        sourceLessonId: existingItem?.sourceLessonId ?? activePrebuiltLessonId ?? undefined,
        isPublic: existingItem?.isPublic,
        publicPlanId: existingItem?.publicPlanId,
        input: inputWithoutAttachments,
        plan: currentPlan,
      };
      if (isCloudUser && user) {
        setCloudPlans((prev) =>
          prev.map((item) => (item.id === activeSavedId ? updatedEntry : item))
        );
        void savePrivateLessonPlan(user.uid, updatedEntry)
          .then(() => {
            pushToast('Đã cập nhật & đồng bộ giáo án lên tài khoản Google.', 'success');
          })
          .catch(() => {
            pushToast('Không thể đồng bộ giáo án lên tài khoản Google.', 'error');
          });
      } else {
        setLocalPlans((prev) =>
          prev.map((item) => (item.id === activeSavedId ? updatedEntry : item))
        );
        pushToast('Đã cập nhật giáo án trong Kho lưu trữ trên thiết bị.', 'success');
      }
      return;
    }

    const newId = createFirestoreSafeId('khbd');
    const entry: SavedLessonPlan = {
      id: newId,
      createdAt: now,
      updatedAt: now,
      sourceLessonId: activePrebuiltLessonId ?? undefined,
      input: inputWithoutAttachments,
      plan: currentPlan,
    };

    if (isCloudUser && user) {
      setCloudPlans((prev) => [entry, ...prev]);
      setActiveSavedId(newId);
      setCommunityAuthorName(null);
      void savePrivateLessonPlan(user.uid, entry)
        .then(() => {
          pushToast('Đã lưu riêng vào tài khoản Google (tự đồng bộ giữa các thiết bị).', 'success');
        })
        .catch(() => {
          pushToast('Không thể lưu giáo án lên tài khoản Google.', 'error');
        });
    } else {
      setLocalPlans((prev) => [entry, ...prev]);
      setActiveSavedId(newId);
      setCommunityAuthorName(null);
      pushToast('Đã lưu giáo án trên thiết bị này.', 'success');
    }
  };

  const scheduleCloudSave = useCallback(
    (uid: string, entry: SavedLessonPlan) => {
      if (cloudUpdateTimerRef.current !== null) {
        window.clearTimeout(cloudUpdateTimerRef.current);
      }
      cloudUpdateTimerRef.current = window.setTimeout(() => {
        void savePrivateLessonPlan(uid, entry).catch((err) => {
          console.error('Debounced cloud save failed:', err);
        });
      }, 1200);
    },
    []
  );

  const handleUpdatePlan = (nextPlan: GeneratedLessonPlan) => {
    setCurrentPlan(nextPlan);
    const now = new Date().toISOString();
    if (activeSavedId) {
      const existingItem = savedPlans.find((item) => item.id === activeSavedId);
      const { attachments: _omittedAttachments, ...inputWithoutAttachments } = input;
      void _omittedAttachments;
      const updatedEntry: SavedLessonPlan = {
        id: activeSavedId,
        createdAt: existingItem?.createdAt ?? now,
        updatedAt: now,
        sourceLessonId: existingItem?.sourceLessonId ?? activePrebuiltLessonId ?? undefined,
        isPublic: existingItem?.isPublic,
        publicPlanId: existingItem?.publicPlanId,
        input: existingItem?.input ?? inputWithoutAttachments,
        plan: nextPlan,
      };
      if (isCloudUser && user) {
        setCloudPlans((prev) =>
          prev.map((item) => (item.id === activeSavedId ? updatedEntry : item))
        );
        scheduleCloudSave(user.uid, updatedEntry);
      } else {
        setLocalPlans((prev) =>
          prev.map((item) => (item.id === activeSavedId ? updatedEntry : item))
        );
      }
      return;
    }
    if (activePrebuiltLessonId) {
      const existing = savedPlans.find((s) => s.sourceLessonId === activePrebuiltLessonId);
      if (existing) {
        const updatedEntry: SavedLessonPlan = {
          ...existing,
          updatedAt: now,
          plan: nextPlan,
        };
        if (isCloudUser && user) {
          setCloudPlans((prev) =>
            prev.map((item) => (item.id === existing.id ? updatedEntry : item))
          );
          scheduleCloudSave(user.uid, updatedEntry);
        } else {
          setLocalPlans((prev) =>
            prev.map((item) => (item.id === existing.id ? updatedEntry : item))
          );
        }
        setActiveSavedId(existing.id);
      } else {
        const { attachments: _omittedAttachments, ...inputWithoutAttachments } = input;
        void _omittedAttachments;
        const newId = createFirestoreSafeId('khbd-sgk');
        const entry: SavedLessonPlan = {
          id: newId,
          createdAt: now,
          updatedAt: now,
          sourceLessonId: activePrebuiltLessonId,
          input: inputWithoutAttachments,
          plan: nextPlan,
        };
        if (isCloudUser && user) {
          setCloudPlans((prev) => [entry, ...prev]);
          scheduleCloudSave(user.uid, entry);
        } else {
          setLocalPlans((prev) => [entry, ...prev]);
        }
        setActiveSavedId(newId);
      }
    }
  };

  const handlePublishPublic = async (summaryNote: string) => {
    if (!currentPlan) return;
    if (!isCloudUser || !user) {
      openAuthModal();
      return;
    }
    if (!isEmailVerified) {
      pushToast(
        'Vui lòng xác minh email (hoặc liên kết tài khoản Google) trong mục Cá nhân trước khi đăng công khai.',
        'info'
      );
      setActiveTab('ca-nhan');
      return;
    }
    setIsPublishing(true);
    try {
      const now = new Date().toISOString();
      const { attachments: _omittedAttachments, ...inputWithoutAttachments } = input;
      void _omittedAttachments;
      const existingSaved = activeSavedId
        ? savedPlans.find((item) => item.id === activeSavedId)
        : undefined;

      const publicId = await publishPublicLessonPlan({
        existingPublicId: existingSaved?.publicPlanId,
        authorUid: user.uid,
        authorName: user.displayName || 'Giáo viên Tin học',
        sourceLessonId: existingSaved?.sourceLessonId ?? activePrebuiltLessonId ?? undefined,
        summaryNote,
        input: inputWithoutAttachments,
        plan: currentPlan,
      });

      const savedId = existingSaved?.id ?? createFirestoreSafeId('khbd');
      const savedEntry: SavedLessonPlan = {
        id: savedId,
        createdAt: existingSaved?.createdAt ?? now,
        updatedAt: now,
        sourceLessonId: existingSaved?.sourceLessonId ?? activePrebuiltLessonId ?? undefined,
        isPublic: true,
        publicPlanId: publicId,
        input: inputWithoutAttachments,
        plan: currentPlan,
      };
      await savePrivateLessonPlan(user.uid, savedEntry);
      setActiveSavedId(savedId);
      await loadCommunityPlans();
      pushToast('Đã đăng giáo án lên mục Cộng đồng đóng góp để mọi người cùng xem.', 'success');
    } catch {
      pushToast('Không thể đăng công khai giáo án lúc này. Vui lòng thử lại.', 'error');
    } finally {
      setIsPublishing(false);
    }
  };

  const handleUnpublishPublic = async (targetPublicId?: string) => {
    if (!isCloudUser || !user) return;
    const existingSaved = activeSavedId
      ? savedPlans.find((item) => item.id === activeSavedId)
      : undefined;
    const pubIdToRemove = targetPublicId ?? existingSaved?.publicPlanId;
    if (!pubIdToRemove) return;

    setIsPublishing(true);
    try {
      await unpublishPublicLessonPlan(pubIdToRemove);
      const linkedPrivate = cloudPlans.find((p) => p.publicPlanId === pubIdToRemove);
      if (linkedPrivate) {
        await savePrivateLessonPlan(user.uid, {
          ...linkedPrivate,
          isPublic: false,
          publicPlanId: '',
          updatedAt: new Date().toISOString(),
        });
      }
      await loadCommunityPlans();
      pushToast('Đã gỡ giáo án khỏi mục công khai tham khảo.', 'info');
    } catch {
      pushToast('Không thể gỡ giáo án công khai lúc này.', 'error');
    } finally {
      setIsPublishing(false);
    }
  };

  const handleSyncLocalToCloud = async () => {
    if (!isCloudUser || !user || localPlans.length === 0) return;
    setIsSyncingLocal(true);
    try {
      let count = 0;
      for (const lp of localPlans) {
        const safeId = createFirestoreSafeId('khbd-sync');
        await savePrivateLessonPlan(user.uid, {
          ...lp,
          id: safeId,
          isPublic: false,
          publicPlanId: '',
        });
        count += 1;
      }
      setLocalPlans([]);
      pushToast(`Đã chuyển ${count} giáo án từ thiết bị lên tài khoản của bạn.`, 'success');
    } catch {
      pushToast('Chuyển giáo án lên tài khoản chưa thành công. Dữ liệu trên thiết bị vẫn được giữ nguyên.', 'error');
    } finally {
      setIsSyncingLocal(false);
    }
  };

  const handleSelectSgkLesson = (lesson: SgkLessonEntry) => {
    setErrorMsg(null);
    setAnalyzeError(null);
    setAnalyzeSummary(null);
    setInput((prev) => ({
      ...sgkLessonToComposerInput(lesson),
      attachments: prev.attachments,
    }));
    setMatchedSgkLesson(lesson);
    setActivePrebuiltLessonId(null);
    pushToast(
      `Đã tự tra cứu "${lesson.fullTitle}" từ SGK Tin học ${lesson.grade}${lesson.grade === 11 || lesson.grade === 12 ? ' ICT' : ''} KNTT (không cần tải ảnh).`,
      'success'
    );
  };

  const handleOpenPrebuiltLibrary = () => {
    setActiveTab('giao-an-san');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenSgkLessonPdf = (lesson: SgkLessonEntry) => {
    const meta = isBookDocId(lesson.sgkDocId) ? SGK_BOOK_META[lesson.sgkDocId] : null;
    const tocPage = meta?.tocPdfPage ?? 6;
    setSgkActiveDocId(lesson.sgkDocId);
    setSgkPdfPage(lesson.pdfAvailable === false ? tocPage : lesson.pdfPageStart);
    setSgkJumpNonce((n) => n + 1);
    setActiveTab('kho-sgk');
    window.scrollTo({ top: 0, behavior: 'smooth' });
    if (lesson.pdfAvailable === false && meta) {
      pushToast(
        `Bản ảnh mẫu ${meta.shortLabel} hiện có đến tr.in ${meta.maxPrintedPageInPdf} — đã mở Mục lục gốc (ảnh tr.${tocPage}) cho ${lesson.shortCode}.`,
        'info'
      );
    }
  };

  const handleOpenSgkPdfPage = (pdfPage: number, docId?: string) => {
    if (docId) setSgkActiveDocId(docId);
    setSgkPdfPage(pdfPage);
    setSgkJumpNonce((n) => n + 1);
    setActiveTab('kho-sgk');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenPrebuiltPlan = (lesson: SgkLessonEntry) => {
    setErrorMsg(null);
    setAnalyzeError(null);
    setAnalyzeSummary(null);
    const customized = savedPlans.find((s) => s.sourceLessonId === lesson.id);
    const planToOpen = customized?.plan ?? getPrebuiltPlanByLessonId(lesson.id);
    if (!planToOpen) return;

    setInput(sgkLessonToComposerInput(lesson));
    setMatchedSgkLesson(lesson);
    setActivePrebuiltLessonId(lesson.id);
    setActiveSavedId(customized?.id ?? null);
    setCommunityAuthorName(null);
    setCurrentPlan(planToOpen);
    setShowPlanView(true);
    setActiveTab('soan-giao-an');
    window.scrollTo({ top: 0, behavior: 'smooth' });
    pushToast(
      customized
        ? `Đang mở bản đã chỉnh sửa của ${lesson.shortCode}.`
        : `Đang mở giáo án làm sẵn ${lesson.shortCode} – bạn có thể chỉnh sửa trực tiếp.`,
      'info'
    );
  };

  const handleOpenCommunityPlan = (entry: PublicLessonPlanEntry) => {
    setErrorMsg(null);
    setAnalyzeError(null);
    setAnalyzeSummary(null);
    setInput({
      ...DEFAULT_INPUT,
      ...entry.input,
      grade: entry.grade >= 10 && entry.grade <= 12 ? entry.grade : 10,
      selectedNlsCodes: [],
      attachments: [],
    });
    const isMine = Boolean(user && entry.authorUid === user.uid);
    const matchingSaved = isMine
      ? cloudPlans.find((s) => s.publicPlanId === entry.id)
      : undefined;
    setActiveSavedId(matchingSaved?.id ?? null);
    setActivePrebuiltLessonId(entry.sourceLessonId || null);
    setMatchedSgkLesson(entry.sourceLessonId ? getSgkLessonById(entry.sourceLessonId) ?? null : null);
    setCommunityAuthorName(isMine ? null : entry.authorName);
    setCurrentPlan(entry.plan);
    setShowPlanView(true);
    setComposerStep('configure');
    setActiveTab('soan-giao-an');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleResetPrebuiltPlan = (lessonId: string) => {
    const lesson = getSgkLessonById(lessonId);
    if (isCloudUser && user) {
      const toRemove = cloudPlans.filter((item) => item.sourceLessonId === lessonId);
      setCloudPlans((prev) => prev.filter((item) => item.sourceLessonId !== lessonId));
      toRemove.forEach((item) => {
        void deletePrivateLessonPlan(user.uid, item.id).catch(() => {
          // ignore
        });
      });
    } else {
      setLocalPlans((prev) => prev.filter((item) => item.sourceLessonId !== lessonId));
    }
    if (activePrebuiltLessonId === lessonId) {
      const freshPlan = getPrebuiltPlanByLessonId(lessonId);
      if (freshPlan) {
        setCurrentPlan(freshPlan);
      }
      setActiveSavedId(null);
    }
    pushToast(
      lesson
        ? `Đã khôi phục bản gốc giáo án ${lesson.shortCode}.`
        : 'Đã khôi phục bản gốc giáo án.',
      'info'
    );
  };

  const handleUseSgkInComposer = (lesson: SgkLessonEntry) => {
    handleSelectSgkLesson(lesson);
    setShowPlanView(false);
    setComposerStep('configure');
    setActiveTab('soan-giao-an');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleExportPrebuiltWord = (lesson: SgkLessonEntry, plan: GeneratedLessonPlan) => {
    exportToWordDoc(plan);
    pushToast(`Đang tải file Word cho ${lesson.fullTitle}.`, 'success');
  };

  const handleExportPrebuiltPdf = async (lesson: SgkLessonEntry, plan: GeneratedLessonPlan) => {
    try {
      await exportToPdf(plan);
      pushToast(`Đã tải file PDF cho ${lesson.fullTitle}.`, 'success');
    } catch (err) {
      const msg =
        err instanceof Error && err.message
          ? `Không thể tạo PDF: ${err.message}`
          : 'Không thể xuất file PDF. Vui lòng thử lại.';
      pushToast(msg, 'error');
    }
  };

  const handleOpenSavedPlan = (item: SavedLessonPlan) => {
    setErrorMsg(null);
    setAnalyzeError(null);
    setAnalyzeSummary(null);
    setInput({
      ...DEFAULT_INPUT,
      ...item.input,
      grade: item.input.grade >= 10 && item.input.grade <= 12 ? item.input.grade : 10,
      teachingMode:
        item.input.teachingMode === 'theory' ||
        item.input.teachingMode === 'practice' ||
        item.input.teachingMode === 'mixed'
          ? item.input.teachingMode
          : DEFAULT_INPUT.teachingMode,
      teachingStyle:
        item.input.teachingStyle === 'linh-hoat' || item.input.teachingStyle === 'chuan-muc'
          ? item.input.teachingStyle
          : DEFAULT_INPUT.teachingStyle,
      questionStyle:
        item.input.questionStyle === 'trac-nghiem' ||
        item.input.questionStyle === 'tu-luan' ||
        item.input.questionStyle === 'ket-hop'
          ? item.input.questionStyle
          : DEFAULT_INPUT.questionStyle,
      questionCount:
        typeof item.input.questionCount === 'number' && Number.isFinite(item.input.questionCount)
          ? Math.max(0, Math.min(20, Math.round(item.input.questionCount)))
          : DEFAULT_INPUT.questionCount,
      exerciseCount:
        typeof item.input.exerciseCount === 'number' && Number.isFinite(item.input.exerciseCount)
          ? Math.max(0, Math.min(10, Math.round(item.input.exerciseCount)))
          : DEFAULT_INPUT.exerciseCount,
      selectedNlsCodes: [],
      attachments: [],
    });
    setCurrentPlan(item.plan);
    setActiveSavedId(item.id);
    setActivePrebuiltLessonId(item.sourceLessonId ?? null);
    setMatchedSgkLesson(item.sourceLessonId ? getSgkLessonById(item.sourceLessonId) ?? null : null);
    setCommunityAuthorName(null);
    setShowPlanView(true);
    setComposerStep('configure');
    setActiveTab('soan-giao-an');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDeleteSavedPlan = (id: string) => {
    if (isCloudUser && user) {
      setCloudPlans((prev) => prev.filter((item) => item.id !== id));
      void deletePrivateLessonPlan(user.uid, id).catch(() => {
        pushToast('Không thể xoá giáo án trên tài khoản Google.', 'error');
      });
    } else {
      setLocalPlans((prev) => prev.filter((item) => item.id !== id));
    }
    if (activeSavedId === id) {
      setActiveSavedId(null);
    }
    pushToast('Đã xoá giáo án khỏi Kho lưu trữ.', 'info');
  };

  const handleNewPlan = () => {
    setErrorMsg(null);
    setAnalyzeError(null);
    setAnalyzeSummary(null);
    setCurrentPlan(null);
    setShowPlanView(false);
    setActiveSavedId(null);
    setActivePrebuiltLessonId(null);
    setMatchedSgkLesson(null);
    setCommunityAuthorName(null);
    setHasDraftSaved(false);
    setInput(DEFAULT_INPUT);
    setComposerStep('entry');
    setEntryQuery('');
    setEntryGradeFilter('all');
    setCandidateKnttLessons([]);
    setSelectedKnttLesson(null);
    setDetectedOtherSeries('Cánh diều');
    try {
      localStorage.removeItem(DRAFT_KEY);
    } catch {
      // ignore
    }
    setActiveTab('soan-giao-an');
    window.scrollTo({ top: 0, behavior: 'smooth' });
    pushToast('Đã bắt đầu bài dạy mới.', 'info');
  };

  const activeSourceSgkLesson = activePrebuiltLessonId
    ? getSgkLessonById(activePrebuiltLessonId) ?? null
    : null;

  const showingResultScreen =
    activeTab === 'soan-giao-an' && (isGenerating || (currentPlan !== null && showPlanView));

  return (
    <div className="flex min-h-screen flex-col bg-[#FFF9F2] text-[#2D241E]">
      <TopBar
        activeTab={activeTab}
        onTabChange={setActiveTab}
        savedCount={savedPlans.length}
        onNewPlan={handleNewPlan}
      />

      <main className="mx-auto w-full max-w-7xl flex-1 space-y-6 px-4 py-6 sm:px-6 sm:py-7">
        {errorMsg && (
          <div
            role="alert"
            className="no-print animate-warm-in flex items-start justify-between gap-3 rounded-2xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-900"
          >
            <div className="flex items-start gap-2.5">
              <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-rose-600" />
              <p className="leading-relaxed">{errorMsg}</p>
            </div>
            <button
              type="button"
              onClick={() => setErrorMsg(null)}
              className="shrink-0 cursor-pointer rounded-lg px-2 py-1 text-xs font-semibold text-rose-700 hover:bg-rose-100"
            >
              Đóng
            </button>
          </div>
        )}

        {activeTab === 'soan-giao-an' && (
          <>
            {showingResultScreen ? (
              <div className="animate-warm-in space-y-4">
                <div className="no-print flex flex-wrap items-center justify-between gap-3">
                  <button
                    type="button"
                    disabled={isGenerating}
                    onClick={() => setShowPlanView(false)}
                    className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-[#E6D3C0] bg-white px-3.5 py-2 text-xs font-semibold text-[#5C4D43] transition-colors hover:border-[#D96B38]/60 hover:text-[#2D241E] disabled:opacity-50"
                  >
                    <ArrowLeft className="h-4 w-4 text-[#D96B38]" />
                    <span>Quay lại chỉnh sửa cấu hình</span>
                  </button>

                  {currentPlan && !isGenerating && (
                    <span className="text-xs font-medium text-[#8A796E]">
                      Lớp <strong className="text-[#2D241E] tabular-nums">{currentPlan.metadata.grade}</strong>
                      {' · '}
                      <strong className="text-[#2D241E] tabular-nums">{currentPlan.metadata.durationPeriods} tiết</strong>
                      {' · '}
                      Bậc <strong className="font-mono text-[#B64E20]">{currentPlan.metadata.nlsLevelCode}</strong>
                    </span>
                  )}
                </div>

                {isGenerating ? (
                  <div className="warm-card flex flex-col items-center justify-center gap-4 px-6 py-16 text-center">
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#FDE6D2] text-[#D96B38]">
                      <Sparkles className="h-7 w-7 animate-spin" />
                    </div>
                    <div className="max-w-md space-y-2">
                      <h2 className="font-display text-lg font-bold text-[#2D241E]">
                        Đang phân tích bài học SGK &amp; thiết kế Kế hoạch bài dạy
                      </h2>
                      <p className="text-sm leading-relaxed text-[#5C4D43]">
                        Hệ thống đang chia rõ từng tiết học, soạn câu hỏi và bài tập tách riêng
                        theo lựa chọn của bạn, đồng thời đối chiếu mã Năng lực số bậc NC1.
                      </p>
                    </div>
                  </div>
                ) : (
                  currentPlan && (
                    <LessonPlanView
                      plan={currentPlan}
                      savedPlanId={activeSavedId}
                      onSavePlan={handleSavePlan}
                      onUpdatePlan={handleUpdatePlan}
                      onRefine={handleRefine}
                      isRefining={isRefining}
                      sourceSgkLesson={activeSourceSgkLesson}
                      onOpenSgkPdfPage={(page) =>
                        handleOpenSgkPdfPage(page, activeSourceSgkLesson?.sgkDocId)
                      }
                      onResetPrebuilt={
                        activeSourceSgkLesson
                          ? () => handleResetPrebuiltPlan(activeSourceSgkLesson.id)
                          : undefined
                      }
                      isPublished={Boolean(
                        activeSavedId &&
                          savedPlans.find((s) => s.id === activeSavedId)?.isPublic
                      )}
                      isPublishing={isPublishing}
                      isGoogleUser={isCloudUser}
                      communityAuthorName={communityAuthorName}
                      onPublishPublic={handlePublishPublic}
                      onUnpublishPublic={() => handleUnpublishPublic()}
                      onRequestGoogleLogin={openAuthModal}
                    />
                  )
                )}
              </div>
            ) : composerStep === 'entry' || composerStep === 'choice' ? (
              <div className="animate-warm-in">
                {currentPlan && composerStep === 'entry' && (
                  <div className="mb-3 flex justify-end">
                    <button
                      type="button"
                      onClick={() => setShowPlanView(true)}
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-[#FDE6D2]/80 px-3.5 py-2 text-xs font-semibold text-[#B64E20] transition-colors hover:bg-[#FDE6D2]"
                    >
                      <span>Xem giáo án đang mở</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                )}

                <ComposerStartStep
                  step={composerStep}
                  query={entryQuery}
                  onQueryChange={setEntryQuery}
                  gradeFilter={entryGradeFilter}
                  onGradeFilterChange={setEntryGradeFilter}
                  attachments={input.attachments}
                  onAttachmentsChange={(nextAttachments) => {
                    setInput((prev) => ({ ...prev, attachments: nextAttachments }));
                    if (nextAttachments.length === 0) {
                      setAnalyzeError(null);
                      setAnalyzeSummary(null);
                    }
                  }}
                  isAnalyzing={isAnalyzing}
                  analyzeError={analyzeError}
                  analyzeSummary={analyzeSummary}
                  onLookupAndContinue={() => void handleLookupAndContinue()}
                  candidateKnttLessons={candidateKnttLessons}
                  selectedKnttLesson={selectedKnttLesson}
                  onSelectKnttCandidate={setSelectedKnttLesson}
                  detectedOtherSeries={detectedOtherSeries}
                  onOtherSeriesChange={(series) => {
                    setDetectedOtherSeries(series);
                    setInput((prev) => ({ ...prev, textbookSeries: series }));
                  }}
                  detectedTitle={input.lessonTitle}
                  detectedTopic={input.topicName}
                  detectedGrade={input.grade}
                  onBackToEntry={() => {
                    setAnalyzeError(null);
                    setComposerStep('entry');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  onOpenPrebuiltPlan={handleOpenPrebuiltPlan}
                  onOpenSgkLessonPdf={handleOpenSgkLessonPdf}
                  onProceedToCustomNew={handleProceedToCustomNew}
                  onOpenPrebuiltLibrary={handleOpenPrebuiltLibrary}
                  onOpenAiAssistant={() => {
                    setActiveTab('tro-ly-ai');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  onOpenSgkLibrary={() => {
                    setActiveTab('kho-sgk');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  onOpenAccount={() => {
                    setActiveTab('ca-nhan');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  onOpenGradeInPrebuilt={(grade, track) => {
                    setPrebuiltInitialGrade(grade);
                    setPrebuiltInitialTrack(grade === 10 ? 'unified' : track ?? 'ICT');
                    setActiveTab('giao-an-san');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  communityPlans={communityPlans}
                  onOpenCommunityPlan={handleOpenCommunityPlan}
                />
              </div>
            ) : (
              <div className="animate-warm-in space-y-5">
                {/* Step 3 Breadcrumb & Header Strip */}
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => {
                        setComposerStep(
                          selectedKnttLesson || candidateKnttLessons.length > 0 || input.attachments.length > 0
                            ? 'choice'
                            : 'entry'
                        );
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-[#E6D3C0] bg-white px-3 py-2 text-xs font-semibold text-[#5C4D43] transition-colors hover:border-[#D96B38]/60 hover:text-[#2D241E]"
                    >
                      <ArrowLeft className="h-4 w-4 text-[#D96B38]" />
                      <span>Quay lại</span>
                    </button>

                    <div>
                      <h1 className="font-display text-xl font-bold tracking-tight text-[#2D241E] sm:text-2xl">
                        Tuỳ chỉnh &amp; Soạn giáo án
                      </h1>
                      <p className="mt-0.5 text-xs text-[#6B5A4E] sm:text-sm">
                        Điều chỉnh số tiết, lý thuyết/thực hành, câu hỏi &amp; bài tập riêng trước khi tạo.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 text-xs font-semibold text-[#8A796E]">
                    <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                    <span className="hidden sm:inline">Nhập bài</span>
                    <span className="hidden h-px w-4 bg-emerald-400 sm:inline-block" />
                    <CheckCircle2 className="hidden h-4 w-4 text-emerald-600 sm:inline-block" />
                    <span className="hidden sm:inline">Chọn hướng</span>
                    <span className="hidden h-px w-4 bg-[#D96B38] sm:inline-block" />
                    <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#D96B38] font-mono text-[11px] font-bold text-white">
                      3
                    </span>
                    <span className="text-[#2D241E]">Tuỳ chỉnh</span>
                  </div>
                </div>

                {/* Smart 2-Column Layout: Streamlined Form + Sticky Summary */}
                <div className="grid grid-cols-1 items-start gap-5 lg:grid-cols-12">
                  <div className="no-print lg:col-span-8">
                    <LessonInputPanel
                      input={input}
                      onChange={(next) => {
                        setInput(next);
                        if (
                          next.textbookSeries !== 'Kết nối tri thức với cuộc sống' &&
                          (matchedSgkLesson || activePrebuiltLessonId)
                        ) {
                          setMatchedSgkLesson(null);
                          setActivePrebuiltLessonId(null);
                        } else if (
                          matchedSgkLesson &&
                          next.lessonTitle !== matchedSgkLesson.fullTitle &&
                          next.lessonTitle !== matchedSgkLesson.title
                        ) {
                          setMatchedSgkLesson(null);
                        }
                      }}
                      matchedSgkLesson={matchedSgkLesson}
                      onOpenSgkLessonPdf={handleOpenSgkLessonPdf}
                      onOpenPrebuiltLesson={handleOpenPrebuiltPlan}
                      onChangeLesson={() => {
                        setComposerStep('entry');
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                    />
                  </div>

                  <aside className="no-print lg:sticky lg:top-20 lg:col-span-4">
                    <ConfigSummaryCard
                      input={input}
                      onGenerate={handleGenerate}
                      onSaveDraft={handleSaveDraft}
                      isGenerating={isGenerating}
                      isAnalyzing={isAnalyzing}
                      geminiConfigured={geminiConfigured}
                      hasDraftSaved={hasDraftSaved}
                      publishPublicAfterGenerate={publishPublicAfterGenerate}
                      onPublishPublicChange={setPublishPublicAfterGenerate}
                      isGoogleUser={isCloudUser}
                      onOpenAuthModal={openAuthModal}
                    />
                  </aside>
                </div>
              </div>
            )}
          </>
        )}

        {activeTab === 'giao-an-san' && (
          <PrebuiltPlansView
            initialGrade={prebuiltInitialGrade}
            initialTrack={prebuiltInitialTrack}
            savedPlans={savedPlans}
            communityPlans={communityPlans}
            communityLoading={communityLoading}
            communityError={communityError}
            currentUserUid={user?.uid ?? null}
            onRefreshCommunity={loadCommunityPlans}
            onOpenCommunityPlan={handleOpenCommunityPlan}
            onDeleteCommunityPlan={async (publicId) => {
              await handleUnpublishPublic(publicId);
            }}
            onOpenPrebuiltPlan={handleOpenPrebuiltPlan}
            onResetPrebuiltPlan={handleResetPrebuiltPlan}
            onOpenSgkLessonPdf={handleOpenSgkLessonPdf}
            onUseInComposer={handleUseSgkInComposer}
            onExportPrebuiltWord={handleExportPrebuiltWord}
            onExportPrebuiltPdf={handleExportPrebuiltPdf}
            onExportCommunityWord={(entry) => {
              exportToWordDoc(entry.plan);
              pushToast(`Đang tải file Word cho "${entry.title}".`, 'success');
            }}
            onExportCommunityPdf={async (entry) => {
              try {
                await exportToPdf(entry.plan);
                pushToast(`Đã tải file PDF cho "${entry.title}".`, 'success');
              } catch {
                pushToast('Không thể xuất file PDF. Vui lòng thử lại.', 'error');
              }
            }}
          />
        )}

        {activeTab === 'kho-sgk' && (
          <SgkLibraryView
            initialDocId={sgkActiveDocId}
            initialPdfPage={sgkPdfPage}
            jumpNonce={sgkJumpNonce}
            onOpenPrebuiltPlan={handleOpenPrebuiltPlan}
            onUseInComposer={handleUseSgkInComposer}
          />
        )}

        {activeTab === 'ct-thong-tu' && <CurriculumCatalogView />}

        {activeTab === 'tro-ly-ai' && (
          <AiAssistantView
            currentContext={{
              grade: input.grade,
              textbookSeries: input.textbookSeries,
              lessonTitle: input.lessonTitle,
            }}
            geminiConfigured={geminiConfigured}
            onApplySuggestion={handleApplyAiSuggestion}
            onGenerateFromSuggestion={(sl) => void handleGenerateFromAiSuggestion(sl)}
            onOpenPrebuiltPlan={handleOpenPrebuiltPlan}
            onJumpToComposer={() => {
              setShowPlanView(false);
              setActiveTab('soan-giao-an');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}

        {activeTab === 'kho-giao-an' && (
          <SavedLibraryView
            savedPlans={savedPlans}
            activeSavedId={activeSavedId}
            isGoogleUser={isCloudUser}
            accountLabel={
              isCloudUser
                ? user?.displayName || user?.email || 'Tài khoản'
                : localDisplayName
            }
            onOpenAuthModal={() => setActiveTab('ca-nhan')}
            onOpenPlan={handleOpenSavedPlan}
            onDeletePlan={handleDeleteSavedPlan}
            onJumpToComposer={() => {
              setShowPlanView(false);
              setComposerStep('entry');
              setActiveTab('soan-giao-an');
            }}
          />
        )}

        {activeTab === 'ca-nhan' && (
          <AccountView
            cloudPlanCount={cloudPlans.length}
            localPlanCount={localPlans.length}
            onSyncLocalToCloud={handleSyncLocalToCloud}
            isSyncingLocal={isSyncingLocal}
            onOpenSavedLibrary={() => setActiveTab('kho-giao-an')}
          />
        )}
      </main>

      <AppFooter
        onNavigate={(tab) => {
          if (tab === 'soan-giao-an') setShowPlanView(false);
          setActiveTab(tab);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
      />

      <AuthModal
        localPlanCount={localPlans.length}
        onSyncLocalToCloud={handleSyncLocalToCloud}
        isSyncingLocal={isSyncingLocal}
        onOpenAccountPage={() => setActiveTab('ca-nhan')}
      />

      <ToastNotice toasts={toasts} onDismiss={dismissToast} />
    </div>
  );
}
