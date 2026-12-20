import { useEffect, useMemo, useState } from 'react';
import { ArrowRight, BookOpen, FileText, Search, X } from 'lucide-react';
import type { CurriculumTopic, SgkSamplePreset } from '../types/lessonPlan.ts';

interface QuickPickModalProps {
  mode: 'preset' | 'topic' | null;
  onClose: () => void;
  presets: SgkSamplePreset[];
  topics: CurriculumTopic[];
  activeGrade: number;
  onSelectPreset: (preset: SgkSamplePreset) => void;
  onSelectTopic: (topic: CurriculumTopic) => void;
}

const GRADES = [10, 11, 12];

export default function QuickPickModal({
  mode,
  onClose,
  presets,
  topics,
  activeGrade,
  onSelectPreset,
  onSelectTopic,
}: QuickPickModalProps) {
  const [query, setQuery] = useState('');
  const [gradeFilter, setGradeFilter] = useState<number | 'all'>('all');

  useEffect(() => {
    if (!mode) return;
    setQuery('');
    setGradeFilter(mode === 'topic' ? activeGrade : 'all');
  }, [mode, activeGrade]);

  useEffect(() => {
    if (!mode) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [mode, onClose]);

  const filteredPresets = useMemo(() => {
    const q = query.trim().toLowerCase();
    return presets.filter((p) => {
      if (gradeFilter !== 'all' && p.grade !== gradeFilter) return false;
      if (!q) return true;
      return (
        p.label.toLowerCase().includes(q) ||
        p.subtitle.toLowerCase().includes(q) ||
        p.lessonTitle.toLowerCase().includes(q) ||
        p.topicName.toLowerCase().includes(q)
      );
    });
  }, [presets, query, gradeFilter]);

  const filteredTopics = useMemo(() => {
    const q = query.trim().toLowerCase();
    return topics.filter((t) => {
      if (gradeFilter !== 'all' && t.grade !== gradeFilter) return false;
      if (!q) return true;
      return (
        t.topicCode.toLowerCase().includes(q) ||
        t.topicName.toLowerCase().includes(q) ||
        t.subTopicTitle.toLowerCase().includes(q) ||
        t.yccd.some((y) => y.toLowerCase().includes(q))
      );
    });
  }, [topics, query, gradeFilter]);

  if (!mode) return null;

  return (
    <div
      className="no-print fixed inset-0 z-50 flex items-center justify-center bg-[#2D241E]/40 p-4 backdrop-blur-[2px]"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={mode === 'preset' ? 'Nạp bài mẫu SGK' : 'Chọn chủ đề theo CT 2018'}
    >
      <div
        className="animate-warm-in flex max-h-[85vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-[#EFE2D5] bg-[#FFF9F2]"
        style={{
          boxShadow: '0 24px 60px -16px rgba(45, 36, 30, 0.25), 0 8px 20px -8px rgba(180, 100, 40, 0.14)',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 border-b border-[#EFE2D5] bg-white px-5 py-4">
          <div className="flex items-center gap-3 min-w-0">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FDE6D2] text-[#D96B38]">
              {mode === 'preset' ? (
                <FileText className="h-5 w-5" />
              ) : (
                <BookOpen className="h-5 w-5" />
              )}
            </div>
            <div className="min-w-0">
              <h2 className="truncate text-base font-bold text-[#2D241E]">
                {mode === 'preset' ? 'Nạp bài học mẫu SGK' : 'Chọn nhanh chủ đề Tin học THPT'}
              </h2>
              <p className="text-xs text-[#5C4D43]">
                {mode === 'preset'
                  ? 'Chọn một bài mẫu lớp 10–12 để điền nhanh thông tin và nội dung SGK.'
                  : 'Lọc theo khối lớp hoặc từ khoá để nạp nhanh tên chủ đề và Yêu cầu cần đạt.'}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng cửa sổ"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-[#5C4D43] transition-colors hover:bg-[#FDE6D2]/60 hover:text-[#2D241E] cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="space-y-3 border-b border-[#EFE2D5] bg-white/80 px-5 py-3.5">
          <div className="relative">
            <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#8A796E]" />
            <input
              type="text"
              autoFocus
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={
                mode === 'preset'
                  ? 'Tìm tên bài mẫu, chủ đề, bộ sách...'
                  : 'Tìm mã chủ đề (VD: Chủ đề F), nội dung hoặc YCCĐ...'
              }
              className="w-full rounded-xl border border-[#E9D9C8] bg-[#FFF9F2] py-2.5 pr-3.5 pl-10 text-sm text-[#2D241E] placeholder:text-[#8A796E] focus:border-[#D96B38] focus:bg-white focus:outline-none"
            />
          </div>

          <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5">
            <button
              type="button"
              onClick={() => setGradeFilter('all')}
              className={`shrink-0 whitespace-nowrap rounded-lg px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                gradeFilter === 'all'
                  ? 'bg-[#D96B38] text-white'
                  : 'bg-[#FDE6D2]/50 text-[#5C4D43] hover:bg-[#FDE6D2] hover:text-[#2D241E]'
              }`}
            >
              Tất cả lớp
            </button>
            {GRADES.map((g) => (
              <button
                key={g}
                type="button"
                onClick={() => setGradeFilter(g)}
                className={`shrink-0 whitespace-nowrap rounded-lg px-2.5 py-1.5 text-xs font-medium tabular-nums transition-colors cursor-pointer ${
                  gradeFilter === g
                    ? 'bg-[#D96B38] text-white'
                    : 'bg-[#FDE6D2]/40 text-[#5C4D43] hover:bg-[#FDE6D2] hover:text-[#2D241E]'
                }`}
              >
                Lớp {g}
              </button>
            ))}
          </div>
        </div>

        <div className="flex-1 space-y-2.5 overflow-y-auto p-5">
          {mode === 'preset' ? (
            filteredPresets.length > 0 ? (
              filteredPresets.map((preset) => (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => {
                    onSelectPreset(preset);
                    onClose();
                  }}
                  className="warm-card warm-card-hover group flex w-full items-start justify-between gap-4 p-4 text-left cursor-pointer"
                >
                  <div className="min-w-0 space-y-1.5">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs font-medium text-[#8A796E]">
                      <span className="font-mono font-semibold text-[#D96B38] tabular-nums">
                        Lớp {preset.grade}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{preset.durationPeriods} tiết</span>
                      <span aria-hidden="true">·</span>
                      <span>{preset.textbookSeries}</span>
                    </div>
                    <h3 className="text-sm font-semibold text-[#2D241E] group-hover:text-[#D96B38] transition-colors">
                      {preset.label}
                    </h3>
                    <p className="text-xs leading-relaxed text-[#5C4D43]">{preset.subtitle}</p>
                  </div>
                  <span className="mt-1 inline-flex shrink-0 items-center gap-1 rounded-xl bg-[#FDE6D2]/60 px-3 py-1.5 text-xs font-semibold text-[#D96B38] transition-colors group-hover:bg-[#D96B38] group-hover:text-white">
                    <span>Nạp bài</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </button>
              ))
            ) : (
              <div className="rounded-2xl border border-dashed border-[#E5D2BF] bg-white/70 p-8 text-center text-sm text-[#5C4D43]">
                Không tìm thấy bài mẫu SGK phù hợp với bộ lọc hiện tại.
              </div>
            )
          ) : filteredTopics.length > 0 ? (
            filteredTopics.map((topic) => (
              <button
                key={topic.id}
                type="button"
                onClick={() => {
                  onSelectTopic(topic);
                  onClose();
                }}
                className="warm-card warm-card-hover group flex w-full items-start justify-between gap-4 p-4 text-left cursor-pointer"
              >
                <div className="min-w-0 space-y-1.5">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs font-medium text-[#8A796E]">
                    <span className="font-mono font-semibold text-[#D96B38] tabular-nums">
                      Lớp {topic.grade}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono">{topic.topicCode}</span>
                    <span aria-hidden="true">·</span>
                    <span>Mạch {topic.strand}</span>
                    {topic.track && topic.track !== 'chung' && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span>Định hướng {topic.track}</span>
                      </>
                    )}
                  </div>
                  <h3 className="text-sm font-semibold text-[#2D241E] group-hover:text-[#D96B38] transition-colors">
                    {topic.subTopicTitle}
                  </h3>
                  <p className="text-xs text-[#5C4D43]">{topic.topicName}</p>
                  {topic.yccd.length > 0 && (
                    <p className="line-clamp-2 text-xs leading-relaxed text-[#5C4D43]">
                      {topic.yccd[0]}
                    </p>
                  )}
                </div>
                <span className="mt-1 inline-flex shrink-0 items-center gap-1 rounded-xl bg-[#FDE6D2]/60 px-3 py-1.5 text-xs font-semibold text-[#D96B38] transition-colors group-hover:bg-[#D96B38] group-hover:text-white">
                  <span>Chọn</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </button>
            ))
          ) : (
            <div className="rounded-2xl border border-dashed border-[#E5D2BF] bg-white/70 p-8 text-center text-sm text-[#5C4D43]">
              Không tìm thấy chủ đề CT 2018 phù hợp với bộ lọc hiện tại.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
