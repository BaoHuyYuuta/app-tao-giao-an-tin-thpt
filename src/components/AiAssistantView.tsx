import { useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  BookOpen,
  Compass,
  FileCheck2,
  Loader2,
  MessageSquarePlus,
  Send,
  SlidersHorizontal,
  Sparkles,
  User,
} from 'lucide-react';
import bannerAiCompanionImg from '../assets/images/banner_ai_companion_1797763568838.jpg';
import type { SgkLessonEntry } from '../data/sgk10KnttData.ts';
import { searchAllSgkLessons, type LoadedSgkGrade } from '../data/sgkCatalog.ts';
import type {
  HighSchoolTrack,
  QuestionStyle,
  TeachingMode,
  TeachingStyle,
  TextbookSeries,
} from '../types/lessonPlan.ts';

export interface AssistantSuggestedLesson {
  lessonTitle: string;
  topicName: string;
  grade: number;
  track: HighSchoolTrack;
  textbookSeries: TextbookSeries;
  durationPeriods: number;
  teachingMode: TeachingMode;
  teachingStyle: TeachingStyle;
  questionCount: number;
  exerciseCount: number;
  questionStyle: QuestionStyle;
  teacherNotes: string;
  sgkContent: string;
  matchedKeyword?: string;
}

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  suggestedLesson?: AssistantSuggestedLesson;
  isError?: boolean;
}

interface AiAssistantViewProps {
  currentContext: {
    grade?: number;
    textbookSeries?: string;
    lessonTitle?: string;
  };
  geminiConfigured: boolean | null;
  onApplySuggestion: (suggestion: AssistantSuggestedLesson) => void;
  onGenerateFromSuggestion: (suggestion: AssistantSuggestedLesson) => void;
  onOpenPrebuiltPlan: (lesson: SgkLessonEntry) => void;
  onJumpToComposer: () => void;
}

const GUIDE_STEPS = [
  {
    step: '1',
    title: 'Chụp ảnh hoặc nhập bài',
    desc: 'Ở trang Soạn giáo án, chụp/tải tối đa 15 trang SGK hoặc gõ tên/số bài học rồi bấm Tra cứu & Tiếp tục.',
  },
  {
    step: '2',
    title: 'Chọn đúng hướng xử lý',
    desc: 'Khớp bộ Kết nối tri thức (154 bài thuộc 5 sách: Lớp 10 chung, Lớp 11 & 12 chia ICT/CS) sẽ mở giáo án sẵn hoặc soạn mới.',
  },
  {
    step: '3',
    title: 'Tuỳ chỉnh theo ý thầy/cô',
    desc: 'Chọn số tiết, lý thuyết/thực hành, số câu hỏi & bài tập tách riêng, rồi thêm ý tưởng riêng để AI soạn sát lớp mình.',
  },
  {
    step: '4',
    title: 'Kho riêng gọn gàng',
    desc: 'Giáo án sẵn KNTT (5 sách ICT & CS), Kho SGK dạng ảnh theo bài (load nhanh), và Thông tư & NL được tách thành từng mục riêng.',
  },
];

const QUICK_PROMPTS = [
  'Hướng dẫn chi tiết cách sử dụng ứng dụng từ đầu đến cuối',
  'Dạy sách Cánh diều hoặc Chân trời sáng tạo thì soạn thế nào?',
  'Gợi ý hoạt động khởi động thú vị cho bài Trí tuệ nhân tạo lớp 12',
  'Soạn sẵn giúp tôi Bài 17 lớp 10 (2 tiết, thực hành, 3 câu hỏi và 2 bài tập)',
  'Chia giúp tôi cách dạy SQL lớp 11 trong 2 tiết sao cho học sinh dễ hiểu',
];

const MODE_LABELS: Record<TeachingMode, string> = {
  theory: 'Lý thuyết',
  practice: 'Thực hành',
  mixed: 'Kết hợp LT + TH',
};

const INITIAL_MESSAGE: ChatMessage = {
  id: 'welcome',
  role: 'assistant',
  text:
    'Xin chào thầy/cô! Tôi là Trợ lý AI của ứng dụng Trợ lý Tin học THPT.\n\n' +
    'Thầy/cô có thể hỏi tôi:\n' +
    '• Hướng dẫn cách dùng từng mục (Soạn giáo án, Giáo án sẵn, Kho SGK, Thông tư & NL).\n' +
    '• Tư vấn ý tưởng khởi động, trò chơi, cách chia tiết hoặc bài tập phân hoá.\n' +
    '• Nhờ tôi chuẩn bị sẵn cấu hình cho một bài học cụ thể để mở hoặc tạo giáo án chỉ với 1 bấm.',
};

function findMatchingKnttLesson(
  suggestion: AssistantSuggestedLesson
): SgkLessonEntry | null {
  if (suggestion.textbookSeries !== 'Kết nối tri thức với cuộc sống') return null;
  const g =
    suggestion.grade === 10 || suggestion.grade === 11 || suggestion.grade === 12
      ? (suggestion.grade as LoadedSgkGrade)
      : 'all';
  const query = (suggestion.matchedKeyword || suggestion.lessonTitle || '').trim();
  if (!query) return null;
  const hits = searchAllSgkLessons(query, g, 1);
  return hits[0] ?? null;
}

export default function AiAssistantView({
  currentContext,
  geminiConfigured,
  onApplySuggestion,
  onGenerateFromSuggestion,
  onOpenPrebuiltPlan,
  onJumpToComposer,
}: AiAssistantViewProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([INITIAL_MESSAGE]);
  const [draft, setDraft] = useState('');
  const [isSending, setIsSending] = useState(false);
  const endRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLTextAreaElement | null>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
  }, [messages, isSending]);

  const sendMessage = async (rawText: string) => {
    const text = rawText.trim();
    if (!text || isSending) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      text,
    };
    const nextHistory = [...messages, userMsg];
    setMessages(nextHistory);
    setDraft('');
    setIsSending(true);

    try {
      const apiMessages = nextHistory
        .filter((m) => !m.isError)
        .slice(-12)
        .map((m) => ({ role: m.role, text: m.text }));

      const response = await fetch('/api/assistant/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: apiMessages,
          currentContext,
        }),
      });
      const payload = await response.json().catch(() => ({}));
      if (!response.ok) {
        throw new Error(
          typeof payload.error === 'string'
            ? payload.error
            : 'Không thể kết nối tới Trợ lý AI. Vui lòng thử lại.'
        );
      }

      const replyText =
        typeof payload.reply === 'string' && payload.reply.trim()
          ? payload.reply.trim()
          : 'Tôi đã nhận yêu cầu nhưng chưa có nội dung phản hồi rõ ràng. Thầy/cô vui lòng thử hỏi lại cụ thể hơn nhé.';

      const suggestedLesson =
        payload.suggestedLesson && typeof payload.suggestedLesson === 'object'
          ? (payload.suggestedLesson as AssistantSuggestedLesson)
          : undefined;

      setMessages((prev) => [
        ...prev,
        {
          id: `a-${Date.now()}`,
          role: 'assistant',
          text: replyText,
          suggestedLesson,
        },
      ]);
    } catch (err) {
      const errorText =
        err instanceof Error
          ? err.message
          : 'Đã xảy ra lỗi khi gửi câu hỏi tới Trợ lý AI.';
      setMessages((prev) => [
        ...prev,
        {
          id: `e-${Date.now()}`,
          role: 'assistant',
          text: errorText,
          isError: true,
        },
      ]);
    } finally {
      setIsSending(false);
    }
  };

  const handleResetChat = () => {
    setMessages([INITIAL_MESSAGE]);
    setDraft('');
    inputRef.current?.focus();
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      void sendMessage(draft);
    }
  };

  return (
    <div className="animate-warm-in space-y-5">
      {/* Header */}
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="font-display text-xl font-bold tracking-tight text-[#2D241E] sm:text-2xl">
            Trợ lý AI &amp; Hướng dẫn sử dụng
          </h1>
          <p className="mt-0.5 text-sm text-[#5C4D43]">
            Xem nhanh cách dùng, trao đổi ý tưởng giảng dạy và tạo sẵn cấu hình giáo án chỉ trong vài giây.
          </p>
        </div>

        <button
          type="button"
          onClick={onJumpToComposer}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-[#E6D3C0] bg-white px-3.5 py-2 text-xs font-semibold text-[#5C4D43] transition-colors hover:border-[#D96B38]/60 hover:bg-[#FFF4E8] hover:text-[#2D241E]"
        >
          <span>Về trang Soạn giáo án</span>
          <ArrowRight className="h-3.5 w-3.5 text-[#D96B38]" />
        </button>
      </div>

      <div className="grid grid-cols-1 items-start gap-5 lg:grid-cols-12">
        {/* LEFT: Clear Guide + Quick Prompt Chips */}
        <aside className="space-y-4 lg:col-span-4">
          <section className="warm-card overflow-hidden rounded-3xl">
            <div className="relative h-44 w-full overflow-hidden bg-[#FFF6EA]">
              <img
                src={bannerAiCompanionImg}
                alt="Minh họa đèn bàn ấm áp, sổ giáo án và ý tưởng giảng dạy"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="space-y-4 p-5">
              <div className="flex items-center gap-2">
                <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#FDE6D2] text-[#D96B38]">
                  <Compass className="h-4 w-4" />
                </span>
                <h2 className="font-display text-[15px] font-bold text-[#2D241E]">
                  Hướng dẫn sử dụng nhanh
                </h2>
              </div>

            <ol className="space-y-3">
              {GUIDE_STEPS.map((item) => (
                <li key={item.step} className="flex items-start gap-3">
                  <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#FFF3E6] font-mono text-xs font-bold text-[#B64E20] ring-1 ring-[#F2DFCB]">
                    {item.step}
                  </span>
                  <div className="text-xs leading-relaxed">
                    <p className="font-bold text-[#2D241E]">{item.title}</p>
                    <p className="mt-0.5 text-[#6B5A4E]">{item.desc}</p>
                  </div>
                </li>
              ))}
            </ol>

            <div className="rounded-2xl border border-[#F0DCC8] bg-[#FFF8F0] p-3 text-[11px] leading-relaxed text-[#5C4D43]">
              <BookOpen className="mr-1.5 inline h-3.5 w-3.5 text-[#D96B38]" />
              <strong>Lưu ý bộ sách:</strong> Hiện chỉ có sẵn giáo án cho{' '}
              <strong>Kết nối tri thức</strong> (Lớp 10, 11 ICT, 12 ICT). Với{' '}
              <strong>Cánh diều</strong> và <strong>Chân trời sáng tạo</strong>, thầy/cô chụp
              ảnh SGK ở Bước 1 để AI phân tích và soạn mới.
            </div>
            </div>
          </section>

          <section className="warm-card space-y-3 rounded-3xl p-5">
            <div className="flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-[#D96B38]" />
              <h2 className="font-display text-sm font-bold text-[#2D241E]">
                Câu hỏi &amp; yêu cầu gợi ý
              </h2>
            </div>
            <div className="flex flex-col gap-2">
              {QUICK_PROMPTS.map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  disabled={isSending}
                  onClick={() => void sendMessage(prompt)}
                  className="cursor-pointer rounded-xl border border-[#EBDCCB] bg-[#FFFBF6] px-3 py-2.5 text-left text-xs font-medium leading-relaxed text-[#4A3D34] transition-colors hover:border-[#D96B38]/60 hover:bg-[#FFF2E4] hover:text-[#2D241E] disabled:opacity-50"
                >
                  {prompt}
                </button>
              ))}
            </div>
          </section>
        </aside>

        {/* RIGHT: Live Gemini Chat + Actionable Lesson Suggestion Cards */}
        <section className="warm-card flex min-h-[540px] flex-col overflow-hidden rounded-3xl lg:col-span-8 lg:h-[calc(100vh-11rem)]">
          {/* Chat Top Header */}
          <div className="flex items-center justify-between gap-3 border-b border-[#EFE2D5] bg-[#FFFBF6] px-5 py-3.5">
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#D96B38] text-white shadow-xs">
                <Sparkles className="h-4 w-4" />
              </span>
              <div>
                <p className="font-display text-sm font-bold text-[#2D241E]">
                  Hỏi đáp &amp; Tạo sẵn với AI
                </p>
                <p className="text-[11px] text-[#7D6B5E]">
                  {geminiConfigured === false
                    ? 'Chưa sẵn sàng kết nối AI trên máy chủ'
                    : 'Sẵn sàng tư vấn cách dùng, ý tưởng bài dạy & lên cấu hình tự động'}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={handleResetChat}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-[#E6D3C0] bg-white px-3 py-1.5 text-xs font-semibold text-[#5C4D43] transition-colors hover:bg-[#FFF3E6] hover:text-[#2D241E]"
            >
              <MessageSquarePlus className="h-3.5 w-3.5 text-[#D96B38]" />
              <span>Cuộc trò chuyện mới</span>
            </button>
          </div>

          {/* Messages Area */}
          <div className="flex-1 space-y-4 overflow-y-auto px-4 py-5 sm:px-5">
            {messages.map((msg) => {
              const isUser = msg.role === 'user';
              const matchedKntt = msg.suggestedLesson
                ? findMatchingKnttLesson(msg.suggestedLesson)
                : null;

              return (
                <div
                  key={msg.id}
                  className={`flex items-start gap-2.5 ${isUser ? 'flex-row-reverse' : ''}`}
                >
                  <span
                    className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl ${
                      isUser
                        ? 'bg-[#2D241E] text-white'
                        : msg.isError
                        ? 'bg-rose-100 text-rose-700'
                        : 'bg-[#FDE6D2] text-[#D96B38]'
                    }`}
                  >
                    {isUser ? (
                      <User className="h-4 w-4" />
                    ) : msg.isError ? (
                      <AlertCircle className="h-4 w-4" />
                    ) : (
                      <Sparkles className="h-4 w-4" />
                    )}
                  </span>

                  <div
                    className={`max-w-[88%] space-y-3 sm:max-w-[82%] ${
                      isUser ? 'items-end' : ''
                    }`}
                  >
                    <div
                      className={`rounded-2xl px-4 py-3 text-sm leading-relaxed whitespace-pre-line ${
                        isUser
                          ? 'bg-[#D96B38] text-white shadow-xs'
                          : msg.isError
                          ? 'border border-rose-200 bg-rose-50 text-rose-900'
                          : 'border border-[#EFE2D5] bg-[#FFF9F2] text-[#2D241E]'
                      }`}
                    >
                      {msg.text}
                    </div>

                    {/* Actionable "Tạo sẵn với AI" Card */}
                    {msg.suggestedLesson && (
                      <div className="rounded-2xl border-2 border-[#D96B38]/45 bg-[#FFF6EC] p-4 shadow-[0_6px_20px_rgba(217,107,56,0.08)]">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="rounded-md bg-[#FDE6D2] px-2 py-0.5 text-[11px] font-bold text-[#9A4219]">
                            Tạo sẵn với AI
                          </span>
                          <span className="font-mono text-[11px] font-semibold text-[#6B5A4E]">
                            Lớp {msg.suggestedLesson.grade} · {msg.suggestedLesson.durationPeriods} tiết
                            · {MODE_LABELS[msg.suggestedLesson.teachingMode]}
                          </span>
                        </div>

                        <h3 className="mt-2 font-display text-[15px] font-bold text-[#2D241E]">
                          {msg.suggestedLesson.lessonTitle}
                        </h3>
                        <p className="mt-1 text-xs leading-relaxed text-[#5C4D43]">
                          Bộ SGK: <strong>{msg.suggestedLesson.textbookSeries}</strong> ·{' '}
                          <strong>{msg.suggestedLesson.questionCount}</strong> câu hỏi ·{' '}
                          <strong>{msg.suggestedLesson.exerciseCount}</strong> bài tập
                        </p>
                        {msg.suggestedLesson.teacherNotes && (
                          <p className="mt-1.5 rounded-xl bg-white/80 px-3 py-2 text-xs leading-relaxed text-[#5C4D43] ring-1 ring-[#F0DFCE]">
                            <strong>Ý tưởng áp dụng:</strong> {msg.suggestedLesson.teacherNotes}
                          </p>
                        )}

                        <div className="mt-3.5 flex flex-wrap gap-2">
                          <button
                            type="button"
                            onClick={() => onGenerateFromSuggestion(msg.suggestedLesson!)}
                            className="warm-btn-primary inline-flex cursor-pointer items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold shadow-xs"
                          >
                            <Sparkles className="h-3.5 w-3.5" />
                            <span>Tạo giáo án ngay</span>
                          </button>

                          <button
                            type="button"
                            onClick={() => onApplySuggestion(msg.suggestedLesson!)}
                            className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-[#DFC7B0] bg-white px-3.5 py-2 text-xs font-semibold text-[#2D241E] transition-colors hover:border-[#D96B38]/60 hover:bg-[#FFFBF6]"
                          >
                            <SlidersHorizontal className="h-3.5 w-3.5 text-[#D96B38]" />
                            <span>Mở bước tuỳ chỉnh</span>
                          </button>

                          {matchedKntt && (
                            <button
                              type="button"
                              onClick={() => onOpenPrebuiltPlan(matchedKntt)}
                              className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-emerald-300 bg-emerald-50 px-3.5 py-2 text-xs font-semibold text-emerald-900 transition-colors hover:bg-emerald-100"
                            >
                              <FileCheck2 className="h-3.5 w-3.5 text-emerald-700" />
                              <span>Mở giáo án sẵn KNTT ({matchedKntt.shortCode})</span>
                            </button>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}

            {isSending && (
              <div className="flex items-start gap-2.5">
                <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#FDE6D2] text-[#D96B38]">
                  <Loader2 className="h-4 w-4 animate-spin" />
                </span>
                <div className="rounded-2xl border border-[#EFE2D5] bg-[#FFF9F2] px-4 py-3 text-sm text-[#7D6B5E]">
                  Trợ lý AI đang suy nghĩ...
                </div>
              </div>
            )}

            <div ref={endRef} />
          </div>

          {/* Input Bar */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              void sendMessage(draft);
            }}
            className="border-t border-[#EFE2D5] bg-white p-3.5 sm:px-5"
          >
            <div className="flex items-end gap-2.5">
              <textarea
                ref={inputRef}
                rows={1}
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder='Hỏi cách dùng, xin ý tưởng bài dạy hoặc gõ "Soạn sẵn bài ... lớp ..."'
                className="max-h-32 min-h-[44px] flex-1 resize-none rounded-2xl border border-[#E6D3C0] bg-[#FFF9F2]/60 px-4 py-2.5 text-sm text-[#2D241E] placeholder:text-[#9A897E] transition-colors focus:border-[#D96B38] focus:bg-white focus:outline-none"
              />
              <button
                type="submit"
                disabled={!draft.trim() || isSending}
                aria-label="Gửi câu hỏi"
                className="warm-btn-primary inline-flex h-11 shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-2xl px-4 text-sm font-bold disabled:cursor-not-allowed disabled:bg-[#DDD1C5] disabled:text-[#8A796E] disabled:shadow-none"
              >
                <Send className="h-4 w-4" />
                <span className="hidden sm:inline">Gửi</span>
              </button>
            </div>
            <p className="mt-1.5 text-[11px] text-[#8A796E]">
              Nhấn Enter để gửi · Shift + Enter để xuống dòng.
            </p>
          </form>
        </section>
      </div>
    </div>
  );
}
