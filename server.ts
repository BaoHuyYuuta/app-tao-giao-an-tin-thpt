import 'dotenv/config';
import express, { type Request, type Response } from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';
import type {
  GeneratedLessonPlan,
  HighSchoolTrack,
  LessonActivity,
  LessonAttachment,
  LessonPlanInput,
  NlsAnalysisRow,
  NlsLevelCode,
  NlsObjectiveItem,
  PeriodPlan,
  PracticeExercise,
  PracticeItems,
  PracticeQuestion,
  QuestionStyle,
  SgkAnalysisResult,
  TeachingMode,
  TeachingStyle,
  TextbookSeries,
} from './src/types/lessonPlan.ts';
import {
  buildNlsDictionaryPromptForLevel,
  getIndicatorByCode,
  getNlsLevelForGrade,
  getSchoolBandForGrade,
  isValidNlsCode,
  NLS_LEVEL_META,
  normalizeNlsCode,
} from './src/data/nlsCatalog.ts';
import {
  EQUIPMENT_NORMS,
  GENERAL_COMPETENCIES,
  getTopicsForGradeAndTrack,
  INFORMATICS_COMPETENCY_COMPONENTS,
  MAIN_QUALITIES,
  TRACK_SUPPLEMENT_COMPETENCIES,
} from './src/data/curriculumCatalog.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const MODEL_NAME = process.env.GEMINI_MODEL?.trim() || 'gemini-4-hydrogen';
const ANALYZE_MODEL_NAME = process.env.GEMINI_ANALYZE_MODEL?.trim() || 'gemini-helium';

const STANDARD_PHASES = [
  { index: 1, phaseName: 'Hoạt động 1: Mở đầu' },
  { index: 2, phaseName: 'Hoạt động 2: Hình thành kiến thức mới' },
  { index: 3, phaseName: 'Hoạt động 3: Luyện tập' },
  { index: 4, phaseName: 'Hoạt động 4: Vận dụng' },
] as const;

const SCHOOL_BAND_LABELS: Record<'tieuhoc' | 'thcs' | 'thpt', string> = {
  tieuhoc: 'Cấp Tiểu học',
  thcs: 'Cấp Trung học cơ sở',
  thpt: 'Cấp Trung học phổ thông',
};

const TRACK_LABELS: Record<HighSchoolTrack, string> = {
  chung: 'Nội dung chung bắt buộc',
  ICT: 'Định hướng Tin học ứng dụng (ICT)',
  CS: 'Định hướng Khoa học máy tính (CS)',
};

const TEACHING_MODE_LABELS: Record<TeachingMode, string> = {
  theory: 'Lý thuyết',
  practice: 'Thực hành',
  mixed: 'Kết hợp (Lý thuyết + Thực hành)',
};

const QUESTION_STYLE_LABELS: Record<QuestionStyle, string> = {
  'trac-nghiem': 'Trắc nghiệm khách quan (4 đáp án A, B, C, D)',
  'tu-luan': 'Tự luận ngắn / Câu hỏi mở',
  'ket-hop': 'Kết hợp trắc nghiệm và tự luận ngắn',
};

const SGK_ANALYSIS_JSON_SCHEMA: Record<string, unknown> = {
  type: 'object',
  additionalProperties: false,
  required: [
    'lessonTitle',
    'topicName',
    'sgkSummary',
    'detectedSections',
  ],
  properties: {
    lessonTitle: { type: 'string' },
    topicName: { type: 'string' },
    grade: { type: 'integer' },
    track: { type: 'string', enum: ['chung', 'ICT', 'CS'] },
    textbookSeries: {
      type: 'string',
      enum: [
        'Kết nối tri thức với cuộc sống',
        'Cánh diều',
        'Chân trời sáng tạo',
        'Khác',
      ],
    },
    sgkSummary: { type: 'string' },
    suggestedMode: { type: 'string', enum: ['theory', 'practice', 'mixed'] },
    detectedSections: { type: 'array', items: { type: 'string' } },
  },
};

const LESSON_PLAN_JSON_SCHEMA: Record<string, unknown> = {
  type: 'object',
  additionalProperties: false,
  required: [
    'metadata',
    'objectives',
    'equipmentAndMaterials',
    'periodPlans',
    'teachingProgress',
    'practiceItems',
    'nlsAnalysisTable',
  ],
  properties: {
    metadata: {
      type: 'object',
      additionalProperties: false,
      required: [
        'lessonTitle',
        'subject',
        'grade',
        'trackLabel',
        'textbookSeries',
        'topicName',
        'durationPeriods',
        'nlsLevelCode',
        'nlsLevelLabel',
        'sgkStructureDetected',
      ],
      properties: {
        lessonTitle: { type: 'string' },
        subject: { type: 'string' },
        grade: { type: 'integer' },
        trackLabel: { type: 'string' },
        textbookSeries: { type: 'string' },
        topicName: { type: 'string' },
        durationPeriods: { type: 'integer' },
        nlsLevelCode: { type: 'string' },
        nlsLevelLabel: { type: 'string' },
        sgkStructureDetected: {
          type: 'array',
          items: { type: 'string' },
        },
      },
    },
    objectives: {
      type: 'object',
      additionalProperties: false,
      required: ['knowledge', 'competencies', 'qualities'],
      properties: {
        knowledge: {
          type: 'array',
          items: { type: 'string' },
        },
        competencies: {
          type: 'object',
          additionalProperties: false,
          required: ['informatics', 'general', 'digitalCompetencies'],
          properties: {
            informatics: {
              type: 'array',
              items: {
                type: 'object',
                additionalProperties: false,
                required: ['componentCode', 'componentName', 'description'],
                properties: {
                  componentCode: {
                    type: 'string',
                    enum: ['NLa', 'NLb', 'NLc', 'NLd', 'NLe'],
                  },
                  componentName: { type: 'string' },
                  description: { type: 'string' },
                },
              },
            },
            general: {
              type: 'array',
              items: {
                type: 'object',
                additionalProperties: false,
                required: ['name', 'description'],
                properties: {
                  name: { type: 'string' },
                  description: { type: 'string' },
                },
              },
            },
            digitalCompetencies: {
              type: 'array',
              items: {
                type: 'object',
                additionalProperties: false,
                required: ['code', 'officialIndicator', 'manifestation'],
                properties: {
                  code: { type: 'string' },
                  officialIndicator: { type: 'string' },
                  manifestation: { type: 'string' },
                },
              },
            },
          },
        },
        qualities: {
          type: 'array',
          items: {
            type: 'object',
            additionalProperties: false,
            required: ['name', 'description'],
            properties: {
              name: { type: 'string' },
              description: { type: 'string' },
            },
          },
        },
      },
    },
    equipmentAndMaterials: {
      type: 'object',
      additionalProperties: false,
      required: [
        'classroomAndDevices',
        'softwareAndDigitalTools',
        'teacherMaterials',
        'studentMaterials',
      ],
      properties: {
        classroomAndDevices: { type: 'array', items: { type: 'string' } },
        softwareAndDigitalTools: { type: 'array', items: { type: 'string' } },
        teacherMaterials: { type: 'array', items: { type: 'string' } },
        studentMaterials: { type: 'array', items: { type: 'string' } },
      },
    },
    periodPlans: {
      type: 'array',
      items: {
        type: 'object',
        additionalProperties: false,
        required: [
          'periodNumber',
          'title',
          'focus',
          'durationMinutes',
          'mainContents',
          'teacherAndStudentTasks',
          'deliverable',
        ],
        properties: {
          periodNumber: { type: 'integer' },
          title: { type: 'string' },
          focus: { type: 'string', enum: ['Lý thuyết', 'Thực hành', 'Kết hợp'] },
          durationMinutes: { type: 'integer' },
          mainContents: { type: 'array', items: { type: 'string' } },
          teacherAndStudentTasks: { type: 'array', items: { type: 'string' } },
          deliverable: { type: 'string' },
        },
      },
    },
    teachingProgress: {
      type: 'array',
      items: {
        type: 'object',
        additionalProperties: false,
        required: [
          'index',
          'periodLabel',
          'phaseName',
          'title',
          'durationMinutes',
          'objectives',
          'nlsCodesInActivity',
          'content',
          'expectedProduct',
          'steps',
        ],
        properties: {
          index: { type: 'integer' },
          periodLabel: { type: 'string' },
          phaseName: { type: 'string' },
          title: { type: 'string' },
          durationMinutes: { type: 'integer' },
          objectives: { type: 'array', items: { type: 'string' } },
          nlsCodesInActivity: { type: 'array', items: { type: 'string' } },
          content: { type: 'string' },
          expectedProduct: { type: 'string' },
          steps: {
            type: 'object',
            additionalProperties: false,
            required: [
              'giaoNhiemVu',
              'thucHienNhiemVu',
              'baoCaoThaoLuan',
              'nhanXetKetLuan',
            ],
            properties: {
              giaoNhiemVu: { type: 'string' },
              thucHienNhiemVu: { type: 'string' },
              baoCaoThaoLuan: { type: 'string' },
              nhanXetKetLuan: { type: 'string' },
            },
          },
        },
      },
    },
    practiceItems: {
      type: 'object',
      additionalProperties: false,
      required: ['questions', 'exercises'],
      properties: {
        questions: {
          type: 'array',
          items: {
            type: 'object',
            additionalProperties: false,
            required: ['index', 'type', 'prompt', 'answerHint'],
            properties: {
              index: { type: 'integer' },
              type: { type: 'string', enum: ['Trắc nghiệm', 'Tự luận ngắn'] },
              prompt: { type: 'string' },
              options: { type: 'array', items: { type: 'string' } },
              answerHint: { type: 'string' },
            },
          },
        },
        exercises: {
          type: 'array',
          items: {
            type: 'object',
            additionalProperties: false,
            required: ['index', 'title', 'prompt', 'expectedResult', 'guidance'],
            properties: {
              index: { type: 'integer' },
              title: { type: 'string' },
              prompt: { type: 'string' },
              expectedResult: { type: 'string' },
              guidance: { type: 'string' },
            },
          },
        },
      },
    },
    nlsAnalysisTable: {
      type: 'array',
      items: {
        type: 'object',
        additionalProperties: false,
        required: ['tt', 'activityName', 'teachingOrganization', 'nlsDeveloped'],
        properties: {
          tt: { type: 'integer' },
          activityName: { type: 'string' },
          teachingOrganization: { type: 'string' },
          nlsDeveloped: {
            type: 'array',
            items: {
              type: 'object',
              additionalProperties: false,
              required: ['code', 'manifestation'],
              properties: {
                code: { type: 'string' },
                manifestation: { type: 'string' },
              },
            },
          },
        },
      },
    },
  },
};

function getAiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
  });
}

function asStringArray(value: unknown): string[] {
  if (!Array.isArray(value)) {
    return [];
  }
  return value
    .map((item) => (typeof item === 'string' ? item.trim() : ''))
    .filter((item) => item.length > 0);
}

function asNonEmptyString(value: unknown, fallback = ''): string {
  return typeof value === 'string' && value.trim().length > 0 ? value.trim() : fallback;
}

function clampGrade(gradeRaw: unknown): number {
  const n = Number(gradeRaw);
  if (Number.isFinite(n) && n >= 10 && n <= 12) {
    return Math.round(n);
  }
  return 10;
}

function clampPeriods(periodsRaw: unknown): number {
  const n = Number(periodsRaw);
  if (Number.isFinite(n) && n >= 1 && n <= 8) {
    return Math.round(n);
  }
  return 2;
}

function normalizeTrack(grade: number, trackRaw: unknown): HighSchoolTrack {
  if (grade < 10) {
    return 'chung';
  }
  if (trackRaw === 'ICT' || trackRaw === 'CS' || trackRaw === 'chung') {
    return trackRaw;
  }
  if (typeof trackRaw === 'string') {
    if (trackRaw.includes('ICT') || trackRaw.toLowerCase().includes('ứng dụng')) {
      return 'ICT';
    }
    if (trackRaw.includes('CS') || trackRaw.toLowerCase().includes('khoa học máy tính')) {
      return 'CS';
    }
  }
  return 'chung';
}

function normalizeTextbookSeries(seriesRaw: unknown): TextbookSeries {
  const allowed: TextbookSeries[] = [
    'Kết nối tri thức với cuộc sống',
    'Cánh diều',
    'Chân trời sáng tạo',
    'Khác',
  ];
  if (typeof seriesRaw === 'string') {
    const found = allowed.find((s) => s === seriesRaw);
    if (found) return found;
  }
  return 'Kết nối tri thức với cuộc sống';
}

function normalizeTeachingMode(raw: unknown, durationPeriods = 2): TeachingMode {
  if (raw === 'theory' || raw === 'practice' || raw === 'mixed') {
    return raw;
  }
  return durationPeriods >= 2 ? 'mixed' : 'theory';
}

function normalizeTeachingStyle(raw: unknown): TeachingStyle {
  if (raw === 'chuan-muc' || raw === 'linh-hoat') {
    return raw;
  }
  return 'linh-hoat';
}

function normalizeQuestionStyle(raw: unknown): QuestionStyle {
  if (raw === 'trac-nghiem' || raw === 'tu-luan' || raw === 'ket-hop') {
    return raw;
  }
  return 'ket-hop';
}

function clampCount(raw: unknown, min: number, max: number, fallback: number): number {
  const n = Number(raw);
  if (Number.isFinite(n)) {
    return Math.max(min, Math.min(max, Math.round(n)));
  }
  return fallback;
}

function extractResponseText(interaction: unknown): string {
  if (!interaction || typeof interaction !== 'object') {
    return '';
  }
  const obj = interaction as Record<string, unknown>;
  if (typeof obj.output_text === 'string' && obj.output_text.trim().length > 0) {
    return obj.output_text.trim();
  }
  const outputs = Array.isArray(obj.outputs) ? obj.outputs : [];
  for (const out of outputs) {
    if (out && typeof out === 'object') {
      const outObj = out as Record<string, unknown>;
      if (typeof outObj.text === 'string' && outObj.text.trim().length > 0) {
        return outObj.text.trim();
      }
    }
  }
  const steps = Array.isArray(obj.steps) ? obj.steps : [];
  for (let i = steps.length - 1; i >= 0; i--) {
    const step = steps[i];
    if (step && typeof step === 'object') {
      const stepObj = step as Record<string, unknown>;
      if (stepObj.type === 'model_output' || typeof stepObj.text === 'string') {
        if (typeof stepObj.text === 'string' && stepObj.text.trim().length > 0) {
          return stepObj.text.trim();
        }
        const content = Array.isArray(stepObj.content) ? stepObj.content : [];
        for (const c of content) {
          if (c && typeof c === 'object') {
            const cObj = c as Record<string, unknown>;
            if (typeof cObj.text === 'string' && cObj.text.trim().length > 0) {
              return cObj.text.trim();
            }
          }
        }
      }
    }
  }
  return '';
}

function parseJsonSafely(text: string): unknown {
  const trimmed = text.trim();
  try {
    return JSON.parse(trimmed);
  } catch {
    const firstBrace = trimmed.indexOf('{');
    const lastBrace = trimmed.lastIndexOf('}');
    if (firstBrace >= 0 && lastBrace > firstBrace) {
      const sliced = trimmed.slice(firstBrace, lastBrace + 1);
      return JSON.parse(sliced);
    }
    throw new Error('Phản hồi từ mô hình AI không phải định dạng JSON hợp lệ.');
  }
}

function isTransientError(err: unknown): boolean {
  if (!err || typeof err !== 'object') {
    return false;
  }
  const e = err as Record<string, unknown>;
  const status = typeof e.status === 'number' ? e.status : typeof e.code === 'number' ? e.code : 0;
  if (status === 429 || (status >= 500 && status <= 599)) {
    return true;
  }
  const msg = typeof e.message === 'string' ? e.message.toLowerCase() : '';
  return (
    msg.includes('429') ||
    msg.includes('rate limit') ||
    msg.includes('quota') ||
    msg.includes('503') ||
    msg.includes('unavailable') ||
    msg.includes('timeout') ||
    msg.includes('econnreset')
  );
}

async function callGeminiStructured(
  ai: GoogleGenAI,
  systemInstruction: string,
  input: unknown,
  maxRetries = 2
): Promise<unknown> {
  let lastError: unknown;
  for (let attempt = 0; attempt <= maxRetries; attempt++) {
    try {
      const interaction = await ai.interactions.create({
        model: MODEL_NAME,
        system_instruction: systemInstruction,
        input: input as Parameters<typeof ai.interactions.create>[0]['input'],
        response_format: {
          type: 'text',
          mime_type: 'application/json',
          schema: LESSON_PLAN_JSON_SCHEMA,
        },
        store: false,
      });
      const text = extractResponseText(interaction);
      if (!text) {
        throw new Error('Mô hình AI trả về nội dung rỗng.');
      }
      return parseJsonSafely(text);
    } catch (err) {
      lastError = err;
      if (attempt < maxRetries && isTransientError(err)) {
        const delayMs = 700 * Math.pow(2, attempt);
        await new Promise((resolve) => setTimeout(resolve, delayMs));
        continue;
      }
      throw err;
    }
  }
  throw lastError;
}

async function callGeminiAnalyze(
  ai: GoogleGenAI,
  systemInstruction: string,
  input: unknown,
  maxRetries = 2
): Promise<unknown> {
  let lastError: unknown;
  for (let attempt = 0; attempt <= maxRetries; attempt++) {
    try {
      const interaction = await ai.interactions.create({
        model: ANALYZE_MODEL_NAME,
        system_instruction: systemInstruction,
        input: input as Parameters<typeof ai.interactions.create>[0]['input'],
        generation_config: { thinking_level: 'low' },
        response_format: {
          type: 'text',
          mime_type: 'application/json',
          schema: SGK_ANALYSIS_JSON_SCHEMA,
        },
        store: false,
      });
      const text = extractResponseText(interaction);
      if (!text) {
        throw new Error('Không đọc được nội dung từ ảnh/PDF đã tải lên.');
      }
      return parseJsonSafely(text);
    } catch (err) {
      lastError = err;
      if (attempt < maxRetries && isTransientError(err)) {
        const delayMs = 600 * Math.pow(2, attempt);
        await new Promise((resolve) => setTimeout(resolve, delayMs));
        continue;
      }
      throw err;
    }
  }
  throw lastError;
}

interface SanitizeFallbackMeta {
  grade: number;
  track: HighSchoolTrack;
  textbookSeries: TextbookSeries;
  durationPeriods: number;
  teachingMode: TeachingMode;
  teachingStyle: TeachingStyle;
  questionCount: number;
  exerciseCount: number;
  lessonTitle: string;
  topicName: string;
}

function sanitizeLessonPlan(
  rawInput: unknown,
  requiredLevel: NlsLevelCode,
  selectedValidCodes: string[],
  fallbackMeta: SanitizeFallbackMeta
): GeneratedLessonPlan {
  const raw = (rawInput && typeof rawInput === 'object' ? rawInput : {}) as Record<string, unknown>;
  const removedInvalidSet = new Set<string>();
  const verifiedSet = new Set<string>();

  const validateCode = (candidate: unknown): string | null => {
    if (typeof candidate !== 'string') {
      return null;
    }
    const rawTrimmed = candidate.trim();
    if (!rawTrimmed) {
      return null;
    }
    const normalized = normalizeNlsCode(rawTrimmed);
    if (isValidNlsCode(normalized, requiredLevel)) {
      verifiedSet.add(normalized);
      return normalized;
    }
    removedInvalidSet.add(rawTrimmed);
    return null;
  };

  // 1. Metadata
  const rawMeta = (raw.metadata && typeof raw.metadata === 'object' ? raw.metadata : {}) as Record<
    string,
    unknown
  >;
  const grade = fallbackMeta.grade;
  const schoolBand = getSchoolBandForGrade(grade);
  const track = fallbackMeta.track;
  const levelMeta = NLS_LEVEL_META[requiredLevel];

  const metadata: GeneratedLessonPlan['metadata'] = {
    lessonTitle: asNonEmptyString(rawMeta.lessonTitle, fallbackMeta.lessonTitle),
    subject: asNonEmptyString(rawMeta.subject, 'Tin học'),
    grade,
    trackLabel: TRACK_LABELS[track],
    textbookSeries: fallbackMeta.textbookSeries,
    topicName: asNonEmptyString(rawMeta.topicName, fallbackMeta.topicName),
    durationPeriods: fallbackMeta.durationPeriods,
    teachingMode: fallbackMeta.teachingMode,
    teachingModeLabel: TEACHING_MODE_LABELS[fallbackMeta.teachingMode],
    teachingStyle: fallbackMeta.teachingStyle,
    questionCount: fallbackMeta.questionCount,
    exerciseCount: fallbackMeta.exerciseCount,
    nlsLevelCode: requiredLevel,
    nlsLevelLabel: `${levelMeta.name} (${levelMeta.code}) — ${levelMeta.gradesLabel}`,
    sgkStructureDetected: asStringArray(rawMeta.sgkStructureDetected),
  };

  // 2. Objectives
  const rawObj = (raw.objectives && typeof raw.objectives === 'object'
    ? raw.objectives
    : {}) as Record<string, unknown>;
  const rawComp = (rawObj.competencies && typeof rawObj.competencies === 'object'
    ? rawObj.competencies
    : {}) as Record<string, unknown>;

  const rawDigitalList = Array.isArray(rawComp.digitalCompetencies)
    ? rawComp.digitalCompetencies
    : [];
  const digitalMap = new Map<string, NlsObjectiveItem>();

  for (const item of rawDigitalList) {
    if (!item || typeof item !== 'object') continue;
    const rec = item as Record<string, unknown>;
    const validCode = validateCode(rec.code);
    if (!validCode) continue;
    const official = getIndicatorByCode(validCode);
    if (!official) continue;
    const manifestation = asNonEmptyString(rec.manifestation, official.description);
    if (!digitalMap.has(validCode)) {
      digitalMap.set(validCode, {
        code: validCode,
        officialIndicator: official.description,
        manifestation,
      });
    }
  }

  // Guarantee requested valid selected codes appear in objectives
  for (const reqCode of selectedValidCodes) {
    if (!isValidNlsCode(reqCode, requiredLevel)) continue;
    verifiedSet.add(reqCode);
    if (!digitalMap.has(reqCode)) {
      const official = getIndicatorByCode(reqCode);
      if (official) {
        digitalMap.set(reqCode, {
          code: reqCode,
          officialIndicator: official.description,
          manifestation: `HS thực hiện ${official.description.toLowerCase()} gắn với nội dung bài "${metadata.lessonTitle}".`,
        });
      }
    }
  }

  const knowledge = asStringArray(rawObj.knowledge);
  const bandComponents = INFORMATICS_COMPETENCY_COMPONENTS[schoolBand];
  const validComponentCodes = ['NLa', 'NLb', 'NLc', 'NLd', 'NLe'] as const;
  type ComponentCode = (typeof validComponentCodes)[number];

  const informatics: GeneratedLessonPlan['objectives']['competencies']['informatics'] = [];
  if (Array.isArray(rawComp.informatics)) {
    for (const item of rawComp.informatics) {
      if (item && typeof item === 'object') {
        const rec = item as Record<string, unknown>;
        const rawCode = asNonEmptyString(rec.componentCode);
        const componentCode = (validComponentCodes as readonly string[]).includes(rawCode)
          ? (rawCode as ComponentCode)
          : 'NLc';
        const refComp = bandComponents.find((c) => c.code === componentCode);
        const componentName = asNonEmptyString(
          rec.componentName,
          refComp?.name ?? componentCode
        );
        const description = asNonEmptyString(rec.description, refComp?.description ?? '');
        if (description) {
          informatics.push({ componentCode, componentName, description });
        }
      }
    }
  }

  const general: GeneratedLessonPlan['objectives']['competencies']['general'] = [];
  if (Array.isArray(rawComp.general)) {
    for (const item of rawComp.general) {
      if (item && typeof item === 'object') {
        const rec = item as Record<string, unknown>;
        const name = asNonEmptyString(rec.name);
        const description = asNonEmptyString(rec.description);
        if (name && description) {
          general.push({ name, description });
        }
      }
    }
  }

  const qualities: GeneratedLessonPlan['objectives']['qualities'] = [];
  if (Array.isArray(rawObj.qualities)) {
    for (const item of rawObj.qualities) {
      if (item && typeof item === 'object') {
        const rec = item as Record<string, unknown>;
        const name = asNonEmptyString(rec.name);
        const description = asNonEmptyString(rec.description);
        if (name && description) {
          qualities.push({ name, description });
        }
      }
    }
  }

  const objectives: GeneratedLessonPlan['objectives'] = {
    knowledge:
      knowledge.length > 0
        ? knowledge
        : [`Nắm vững kiến thức cốt lõi của bài học "${metadata.lessonTitle}".`],
    competencies: {
      informatics:
        informatics.length > 0
          ? informatics
          : bandComponents
              .filter((c) => c.code === 'NLa' || c.code === 'NLc')
              .map((c) => ({
                componentCode: c.code,
                componentName: c.name,
                description: c.description,
              })),
      general:
        general.length > 0
          ? general
          : GENERAL_COMPETENCIES.slice(0, 2).map((g) => ({
              name: g.name,
              description: g.guide,
            })),
      digitalCompetencies: Array.from(digitalMap.values()),
    },
    qualities:
      qualities.length > 0
        ? qualities
        : MAIN_QUALITIES.slice(0, 3).map((q) => ({
            name: q.name,
            description: q.guide,
          })),
  };

  // 3. Equipment & Materials
  const rawEquip = (raw.equipmentAndMaterials && typeof raw.equipmentAndMaterials === 'object'
    ? raw.equipmentAndMaterials
    : {}) as Record<string, unknown>;
  const equipBandNorm = EQUIPMENT_NORMS[schoolBand];

  const classroomAndDevices = asStringArray(rawEquip.classroomAndDevices);
  const softwareAndDigitalTools = asStringArray(rawEquip.softwareAndDigitalTools);
  const teacherMaterials = asStringArray(rawEquip.teacherMaterials);
  const studentMaterials = asStringArray(rawEquip.studentMaterials);

  const equipmentAndMaterials = {
    classroomAndDevices:
      classroomAndDevices.length > 0
        ? classroomAndDevices
        : [equipBandNorm],
    softwareAndDigitalTools:
      softwareAndDigitalTools.length > 0
        ? softwareAndDigitalTools
        : ['Hệ điều hành, trình duyệt web và phần mềm học tập/thực hành phù hợp với nội dung bài học.'],
    teacherMaterials:
      teacherMaterials.length > 0
        ? teacherMaterials
        : [
            `SGK, SGV Tin học ${grade} (${metadata.textbookSeries}), Kế hoạch bài dạy theo CV 5512.`,
            'Phiếu học tập, bài trình chiếu minh họa và bộ tiêu chí đánh giá sản phẩm.',
          ],
    studentMaterials:
      studentMaterials.length > 0
        ? studentMaterials
        : [`SGK Tin học ${grade} (${metadata.textbookSeries}), vở ghi, tệp dữ liệu thực hành (nếu có).`],
  };

  // 3b. Period-by-period breakdown (always match durationPeriods)
  const rawPeriodPlans = Array.isArray(raw.periodPlans) ? raw.periodPlans : [];
  const defaultFocusForPeriod = (pNum: number): 'Lý thuyết' | 'Thực hành' | 'Kết hợp' => {
    if (fallbackMeta.teachingMode === 'theory') return 'Lý thuyết';
    if (fallbackMeta.teachingMode === 'practice') return 'Thực hành';
    if (fallbackMeta.durationPeriods === 1) return 'Kết hợp';
    return pNum <= Math.ceil(fallbackMeta.durationPeriods / 2) ? 'Lý thuyết' : 'Thực hành';
  };
  const periodPlans: PeriodPlan[] = Array.from({ length: fallbackMeta.durationPeriods }, (_, idx) => {
    const pNum = idx + 1;
    const candidate = (rawPeriodPlans.find(
      (p) => p && typeof p === 'object' && Number((p as Record<string, unknown>).periodNumber) === pNum
    ) ?? rawPeriodPlans[idx] ?? {}) as Record<string, unknown>;
    const rawFocus = asNonEmptyString(candidate.focus);
    const focus: 'Lý thuyết' | 'Thực hành' | 'Kết hợp' =
      rawFocus === 'Lý thuyết' || rawFocus === 'Thực hành' || rawFocus === 'Kết hợp'
        ? rawFocus
        : defaultFocusForPeriod(pNum);
    const mainContents = asStringArray(candidate.mainContents);
    const teacherAndStudentTasks = asStringArray(candidate.teacherAndStudentTasks);
    const durRaw = Number(candidate.durationMinutes);
    return {
      periodNumber: pNum,
      title: asNonEmptyString(candidate.title, `Tiết ${pNum}: ${metadata.lessonTitle}`),
      focus,
      durationMinutes:
        Number.isFinite(durRaw) && durRaw >= 15 && durRaw <= 90 ? Math.round(durRaw) : 45,
      mainContents:
        mainContents.length > 0
          ? mainContents
          : [`Triển khai nội dung trọng tâm của Tiết ${pNum} (${focus.toLowerCase()}).`],
      teacherAndStudentTasks:
        teacherAndStudentTasks.length > 0
          ? teacherAndStudentTasks
          : ['GV hướng dẫn, tổ chức hoạt động; HS tham gia thực hiện, thảo luận và ghi nhận kết quả.'],
      deliverable: asNonEmptyString(
        candidate.deliverable,
        `HS hoàn thành mục tiêu học tập và sản phẩm dự kiến của Tiết ${pNum}.`
      ),
    };
  });

  // 4. Teaching Progress: Flexible in 'linh-hoat' mode, 4-phase fallback
  const totalMinutes = metadata.durationPeriods * 45;
  const defaultDurations = [
    Math.max(5, Math.round(totalMinutes * 0.12)),
    Math.max(15, Math.round(totalMinutes * 0.43)),
    Math.max(10, Math.round(totalMinutes * 0.25)),
    Math.max(8, totalMinutes - Math.round(totalMinutes * 0.12) - Math.round(totalMinutes * 0.43) - Math.round(totalMinutes * 0.25)),
  ];

  const rawProgress = Array.isArray(raw.teachingProgress) ? raw.teachingProgress : [];
  const normalizeActivity = (
    candidate: Record<string, unknown>,
    idx: number,
    fallbackPhaseName: string,
    fallbackDuration: number
  ): LessonActivity => {
    const rawSteps = (candidate.steps && typeof candidate.steps === 'object'
      ? candidate.steps
      : {}) as Record<string, unknown>;

    const rawActCodes = Array.isArray(candidate.nlsCodesInActivity)
      ? candidate.nlsCodesInActivity
      : [];
    const validActCodes: string[] = [];
    for (const c of rawActCodes) {
      const vc = validateCode(c);
      if (vc && !validActCodes.includes(vc)) {
        validActCodes.push(vc);
      }
    }

    const durationRaw = Number(candidate.durationMinutes);
    const durationMinutes =
      Number.isFinite(durationRaw) && durationRaw >= 3 && durationRaw <= 240
        ? Math.round(durationRaw)
        : fallbackDuration;

    const actObjectives = asStringArray(candidate.objectives);
    const phaseName = asNonEmptyString(candidate.phaseName, fallbackPhaseName);
    const defaultPeriodLabel =
      fallbackMeta.durationPeriods === 1
        ? 'Tiết 1'
        : `Tiết ${Math.min(fallbackMeta.durationPeriods, Math.floor((idx * fallbackMeta.durationPeriods) / Math.max(1, rawProgress.length || 4)) + 1)}`;

    return {
      index: idx + 1,
      periodLabel: asNonEmptyString(candidate.periodLabel, defaultPeriodLabel),
      phaseName,
      title: asNonEmptyString(candidate.title, phaseName.replace(/^Hoạt động \d+:\s*/, '')),
      durationMinutes,
      objectives:
        actObjectives.length > 0
          ? actObjectives
          : [`Thực hiện mục tiêu ${phaseName.toLowerCase()} gắn với nội dung bài học.`],
      nlsCodesInActivity: validActCodes,
      content: asNonEmptyString(
        candidate.content,
        `HS thực hiện nhiệm vụ học tập ở ${phaseName} theo hướng dẫn của GV.`
      ),
      expectedProduct: asNonEmptyString(
        candidate.expectedProduct,
        'Câu trả lời, phiếu học tập hoặc sản phẩm thực hành số của HS/nhóm HS.'
      ),
      steps: {
        giaoNhiemVu: asNonEmptyString(
          rawSteps.giaoNhiemVu,
          'GV nêu yêu cầu và giao nhiệm vụ học tập cụ thể.'
        ),
        thucHienNhiemVu: asNonEmptyString(
          rawSteps.thucHienNhiemVu,
          'HS thực hiện nhiệm vụ theo hình thức cá nhân/nhóm; GV quan sát, hỗ trợ.'
        ),
        baoCaoThaoLuan: asNonEmptyString(
          rawSteps.baoCaoThaoLuan,
          'HS/nhóm trình bày kết quả, trao đổi và góp ý lẫn nhau.'
        ),
        nhanXetKetLuan: asNonEmptyString(
          rawSteps.nhanXetKetLuan,
          'GV nhận xét và chốt lại ý trọng tâm.'
        ),
      },
    };
  };

  const teachingProgress: LessonActivity[] =
    fallbackMeta.teachingStyle === 'linh-hoat' && rawProgress.length >= 1
      ? rawProgress
          .filter((item): item is Record<string, unknown> => Boolean(item && typeof item === 'object'))
          .slice(0, 8)
          .map((item, idx) =>
            normalizeActivity(
              item,
              idx,
              STANDARD_PHASES[idx]?.phaseName ?? `Hoạt động ${idx + 1}`,
              defaultDurations[idx] ?? Math.max(10, Math.round(totalMinutes / Math.max(1, rawProgress.length)))
            )
          )
      : STANDARD_PHASES.map((std, idx) => {
          const candidate = (rawProgress[idx] && typeof rawProgress[idx] === 'object'
            ? rawProgress[idx]
            : {}) as Record<string, unknown>;
          return normalizeActivity(candidate, idx, std.phaseName, defaultDurations[idx]);
        });

  // 4b. Separated Practice Items (Questions vs Exercises)
  const rawPractice = (raw.practiceItems && typeof raw.practiceItems === 'object'
    ? raw.practiceItems
    : {}) as Record<string, unknown>;
  const rawQuestions = Array.isArray(rawPractice.questions) ? rawPractice.questions : [];
  const rawExercises = Array.isArray(rawPractice.exercises) ? rawPractice.exercises : [];

  const questions: PracticeQuestion[] = rawQuestions
    .filter((q): q is Record<string, unknown> => Boolean(q && typeof q === 'object'))
    .map((q, idx) => {
      const rawType = asNonEmptyString(q.type);
      const type: 'Trắc nghiệm' | 'Tự luận ngắn' =
        rawType === 'Trắc nghiệm' ? 'Trắc nghiệm' : 'Tự luận ngắn';
      const options = asStringArray(q.options);
      return {
        index: idx + 1,
        type,
        prompt: asNonEmptyString(q.prompt, `Câu hỏi ${idx + 1}`),
        ...(options.length > 0 ? { options } : {}),
        answerHint: asNonEmptyString(q.answerHint, 'Gợi ý đáp án sẽ được GV chốt sau thảo luận.'),
      };
    });

  const exercises: PracticeExercise[] = rawExercises
    .filter((ex): ex is Record<string, unknown> => Boolean(ex && typeof ex === 'object'))
    .map((ex, idx) => ({
      index: idx + 1,
      title: asNonEmptyString(ex.title, `Bài tập ${idx + 1}`),
      prompt: asNonEmptyString(ex.prompt, `Yêu cầu bài tập ${idx + 1}`),
      expectedResult: asNonEmptyString(
        ex.expectedResult,
        'Sản phẩm hoàn chỉnh đúng yêu cầu đề bài.'
      ),
      guidance: asNonEmptyString(
        ex.guidance,
        'GV hướng dẫn gợi ý từng bước và kiểm tra kết quả của HS.'
      ),
    }));

  const practiceItems: PracticeItems = { questions, exercises };

  // 5. NLS Analysis Table synchronized with teachingProgress
  const rawTable = Array.isArray(raw.nlsAnalysisTable) ? raw.nlsAnalysisTable : [];
  const nlsAnalysisTable: NlsAnalysisRow[] = teachingProgress.map((act, idx) => {
    const rawRow = (rawTable[idx] && typeof rawTable[idx] === 'object'
      ? rawTable[idx]
      : {}) as Record<string, unknown>;
    const rawDev = Array.isArray(rawRow.nlsDeveloped) ? rawRow.nlsDeveloped : [];
    const devMap = new Map<string, { code: string; manifestation: string }>();

    for (const d of rawDev) {
      if (!d || typeof d !== 'object') continue;
      const dRec = d as Record<string, unknown>;
      const vc = validateCode(dRec.code);
      if (!vc) continue;
      const objItem = digitalMap.get(vc);
      const official = getIndicatorByCode(vc);
      const manifestation = asNonEmptyString(
        dRec.manifestation,
        objItem?.manifestation ?? official?.description ?? ''
      );
      if (!devMap.has(vc)) {
        devMap.set(vc, { code: vc, manifestation });
      }
      if (!act.nlsCodesInActivity.includes(vc)) {
        act.nlsCodesInActivity.push(vc);
      }
      if (!digitalMap.has(vc) && official) {
        digitalMap.set(vc, {
          code: vc,
          officialIndicator: official.description,
          manifestation,
        });
      }
    }

    for (const actCode of act.nlsCodesInActivity) {
      if (!devMap.has(actCode)) {
        const objItem = digitalMap.get(actCode);
        const official = getIndicatorByCode(actCode);
        devMap.set(actCode, {
          code: actCode,
          manifestation:
            objItem?.manifestation ??
            official?.description ??
            `HS phát triển chỉ báo ${actCode} trong hoạt động này.`,
        });
      }
    }

    const defaultOrg = `${act.steps.giaoNhiemVu} ${act.steps.thucHienNhiemVu}`;
    return {
      tt: idx + 1,
      activityName: asNonEmptyString(
        rawRow.activityName,
        `${act.phaseName}: ${act.title}`
      ),
      teachingOrganization: asNonEmptyString(rawRow.teachingOrganization, defaultOrg),
      nlsDeveloped: Array.from(devMap.values()),
    };
  });

  // Final pass to ensure digitalCompetencies stays synced with every verified code used in table
  for (const row of nlsAnalysisTable) {
    for (const item of row.nlsDeveloped) {
      if (!digitalMap.has(item.code)) {
        const official = getIndicatorByCode(item.code);
        if (official) {
          digitalMap.set(item.code, {
            code: item.code,
            officialIndicator: official.description,
            manifestation: item.manifestation,
          });
        }
      }
    }
  }
  objectives.competencies.digitalCompetencies = Array.from(digitalMap.values());

  return {
    metadata,
    objectives,
    equipmentAndMaterials,
    periodPlans,
    teachingProgress,
    practiceItems,
    nlsAnalysisTable,
    validationReport: {
      removedInvalidCodes: Array.from(removedInvalidSet),
      verifiedCodeCount: verifiedSet.size,
    },
  };
}

function buildSystemInstruction(
  grade: number,
  track: HighSchoolTrack,
  teachingStyle: TeachingStyle = 'linh-hoat',
  teachingMode: TeachingMode = 'mixed'
): string {
  const level = getNlsLevelForGrade(grade);
  const levelMeta = NLS_LEVEL_META[level];
  const schoolBand = getSchoolBandForGrade(grade);
  const topics = getTopicsForGradeAndTrack(grade, track);
  const equipNorm = EQUIPMENT_NORMS[schoolBand];

  const topicsSummary = topics
    .map(
      (t) =>
        `- [${t.topicCode} | Mạch ${t.strand}${t.track ? ` (${t.track})` : ''}] ${t.topicName} — ${t.subTopicTitle}\n  YCCĐ CT 2018:\n${t.yccd
          .map((y) => `    • ${y}`)
          .join('\n')}${
          t.suggestedNlsCodes?.length
            ? `\n  Gợi ý mã NLS tham chiếu: ${t.suggestedNlsCodes.join(', ')}`
            : ''
        }`
    )
    .join('\n');

  const nlsDictionary = buildNlsDictionaryPromptForLevel(level);

  const compList = INFORMATICS_COMPETENCY_COMPONENTS[schoolBand]
    .map((c) => `- ${c.code}: ${c.name} — ${c.description}`)
    .join('\n');

  const supplementNote =
    grade >= 10 && track !== 'chung'
      ? `\nBổ sung định hướng ${track}: ${TRACK_SUPPLEMENT_COMPETENCIES[track].join('; ')}`
      : '';

  const styleGuidance =
    teachingStyle === 'linh-hoat'
      ? `PHONG CÁCH SOẠN THẢO — LINH HOẠT, THỰC TẾ, ĐÚNG Ý GIÁO VIÊN:
- Xem Công văn 5512, Thông tư 02/2025 và Công văn 3456 là KHUNG ĐỊNH HƯỚNG, tuyệt đối KHÔNG rập khuôn cứng nhắc, không viết văn mẫu sáo rỗng hay lặp lại máy móc các câu hành chính.
- Ưu tiên ý tưởng riêng, bối cảnh lớp học và cách dạy thực tế của giáo viên (nêu trong phần ghi chú).
- Ngôn ngữ gần gũi, rõ ý, giáo viên cầm vào là dạy được ngay trên lớp/phòng máy.
- Số lượng và tên gọi các hoạt động trong "teachingProgress" có thể linh hoạt (3–6 hoạt động phù hợp hình thức ${TEACHING_MODE_LABELS[teachingMode]} và số tiết), miễn là mạch lạc, logic và gắn rõ "periodLabel" (ví dụ "Tiết 1", "Tiết 2").
- Các bước tổ chức thực hiện viết gọn, thực chất, sát thao tác thật của thầy và trò (không viết chung chung kiểu "GV yêu cầu HS làm việc, HS lắng nghe").`
      : `PHONG CÁCH SOẠN THẢO — CHUẨN MỰC HÀNH CHÍNH CV 5512:
- Bám sát đầy đủ cấu trúc 4 hoạt động chuẩn Phụ lục 4 Công văn 5512/BGDĐT-GDTrH: Mở đầu -> Hình thành kiến thức mới -> Luyện tập -> Vận dụng.
- Trình bày trang trọng, chặt chẽ, rõ 4 bước tổ chức thực hiện, phù hợp nộp tổ chuyên môn / thanh tra.`;

  return `Bạn là chuyên gia sư phạm Tin học Việt Nam, hỗ trợ giáo viên THPT thiết kế Kế hoạch bài dạy (Giáo án) dựa trên:
1. Chương trình GDPT 2018 môn Tin học (Thông tư 32/2018/TT-BGDĐT).
2. Khung Năng lực số cho người học (Thông tư 02/2025/TT-BGDĐT).
3. Công văn 3456/BGDĐT-GDPT & Tài liệu tập huấn phát triển NLS năm 2025.
4. Định hướng cấu trúc Kế hoạch bài dạy theo Công văn 5512/BGDĐT-GDTrH.

${styleGuidance}

NGUYÊN TẮC CỐT LÕI:
1. CHỈ SỬ DỤNG mã Năng lực số có trong BẢNG MÃ CHỈ BÁO NĂNG LỰC SỐ BẬC ${level} (${levelMeta.name}, ${levelMeta.gradesLabel}) được cung cấp bên dưới. TUYỆT ĐỐI KHÔNG tự bịa mã mới, KHÔNG dùng mã của bậc học khác. Gắn vừa đủ, đúng thực chất (thường 2–4 mã sát nhất).
2. Phân tích cấu trúc nội dung SGK đầu vào (Mục tiêu "Sau bài này em sẽ...", Hoạt động khám phá, Thực hành, Luyện tập, Vận dụng, ảnh trang sách/PDF nếu có) và liệt kê ngắn gọn vào "metadata.sgkStructureDetected".
3. PHÂN CHIA RÕ RÀNG THEO TỪNG TIẾT trong "periodPlans": Nếu bài dạy có N tiết thì mảng "periodPlans" PHẢI có đúng N phần tử (periodNumber: 1..N, mỗi tiết ~45 phút). Ghi thật rõ từng tiết: dạy nội dung gì (mainContents), giáo viên và học sinh làm gì (teacherAndStudentTasks), cuối tiết đạt sản phẩm gì (deliverable), hình thức trọng tâm (Lý thuyết / Thực hành / Kết hợp).
4. TÁCH BIỆT HOÀN TOÀN CÂU HỎI VÀ BÀI TẬP trong "practiceItems":
   - "questions": danh sách câu hỏi thảo luận/kiểm tra nhanh riêng biệt (đánh số 1, 2, ...), có "options" nếu là trắc nghiệm và "answerHint" rõ ràng.
   - "exercises": danh sách bài tập/nhiệm vụ thực hành riêng biệt (đánh số 1, 2, ...), có đề bài rõ ràng ("prompt"), kết quả mong đợi ("expectedResult") và gợi ý hướng dẫn ("guidance").
   - KHÔNG gộp chung câu hỏi và bài tập vào cùng một đoạn văn hay cùng một danh sách.
   - Tuân thủ chính xác số lượng câu hỏi và số lượng bài tập giáo viên yêu cầu (nếu yêu cầu 0 thì trả mảng rỗng []).
5. Gắn nhãn "periodLabel" cho mỗi hoạt động trong "teachingProgress" (ví dụ "Tiết 1", "Tiết 2") khớp với "periodPlans".
6. Trong "nlsAnalysisTable", tạo số hàng tương ứng với "teachingProgress" (tt: 1..N), đồng bộ chính xác mã NLS bậc ${level}.

THAM CHIẾU NĂNG LỰC ĐẶC THÙ TIN HỌC (${SCHOOL_BAND_LABELS[schoolBand]}):
${compList}${supplementNote}

NĂNG LỰC CHUNG & PHẨM CHẤT CHỦ YẾU (CTGDPT 2018):
- Năng lực chung: ${GENERAL_COMPETENCIES.map((g) => `${g.name} (${g.guide})`).join('; ')}
- Phẩm chất: ${MAIN_QUALITIES.map((q) => `${q.name} (${q.guide})`).join('; ')}

ĐỊNH MỨC THIẾT BỊ DẠY HỌC LỚP ${grade}:
${equipNorm}

CHƯƠNG TRÌNH MÔN TIN HỌC LỚP ${grade} (${TRACK_LABELS[track]}):
${topicsSummary}

TỪ ĐIỂN MÃ NĂNG LỰC SỐ HỢP LỆ DUY NHẤT CHO LỚP ${grade} (BẬC ${level}):
${nlsDictionary}`;
}

function buildInputContentParts(
  textPrompt: string,
  attachments: LessonAttachment[]
): Array<Record<string, unknown>> {
  const parts: Array<Record<string, unknown>> = [{ type: 'text', text: textPrompt }];

  for (const att of attachments.slice(0, 15)) {
    if (!att || typeof att.base64Data !== 'string' || !att.base64Data.trim()) {
      continue;
    }
    const cleanBase64 = att.base64Data.replace(/^data:[^;]+;base64,/, '');
    if (att.mimeType === 'application/pdf') {
      parts.push({
        type: 'document',
        mime_type: 'application/pdf',
        data: cleanBase64,
      });
    } else if (att.mimeType.startsWith('image/')) {
      parts.push({
        type: 'image',
        mime_type: att.mimeType,
        data: cleanBase64,
      });
    }
  }

  return parts;
}

export function createApiApp(): express.Express {
  const app = express();
  app.use(express.json({ limit: '60mb' }));

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({
      status: 'ok',
      geminiConfigured: Boolean(getAiClient()),
      model: MODEL_NAME,
      analyzeModel: ANALYZE_MODEL_NAME,
    });
  });

  app.post('/api/lesson-plans/analyze-attachments', async (req: Request, res: Response) => {
    try {
      const ai = getAiClient();
      if (!ai) {
        res.status(503).json({
          error:
            'Chưa cấu hình GEMINI_API_KEY trên máy chủ. Hãy thêm GEMINI_API_KEY trong Vercel Environment Variables (hoặc AI Studio Secrets) rồi deploy lại.',
        });
        return;
      }

      const body = (req.body ?? {}) as { attachments?: LessonAttachment[] };
      const attachments = Array.isArray(body.attachments) ? body.attachments : [];
      if (attachments.length === 0) {
        res.status(400).json({ error: 'Vui lòng tải lên ít nhất 1 ảnh hoặc tệp PDF trang SGK.' });
        return;
      }

      const systemInstruction = `Bạn là trợ lý chuyên môn Tin học THPT Việt Nam. Nhiệm vụ của bạn là đọc kỹ các ảnh chụp hoặc trang PDF sách giáo khoa môn Tin học lớp 10, 11 hoặc 12 được gửi kèm và trích xuất thông tin chính xác bằng tiếng Việt.

Quy tắc:
- "lessonTitle": ghi đúng số bài và tên bài học nhìn thấy trong sách (ví dụ: "Bài 17. Biến và lệnh gán").
- "topicName": ghi đúng chủ đề chứa bài học nếu nhìn thấy hoặc suy ra chắc chắn từ chương trình (ví dụ: "Chủ đề F. Giải quyết vấn đề với sự trợ giúp của máy tính" hoặc "Chủ đề 5. Giải quyết vấn đề với sự trợ giúp của máy tính").
- "grade": 10, 11 hoặc 12 nếu xác định được từ nội dung/bìa/chủ đề sách (bỏ trống nếu không chắc).
- "track": "chung" (phần bắt buộc), "ICT" (định hướng Tin học ứng dụng) hoặc "CS" (định hướng Khoa học máy tính).
- "textbookSeries": "Kết nối tri thức với cuộc sống", "Cánh diều", "Chân trời sáng tạo" hoặc "Khác".
- "suggestedMode": gợi ý "theory" (nếu bài chủ yếu lý thuyết), "practice" (nếu bài thực hành), hoặc "mixed" (nếu có cả lý thuyết và thực hành).
- "sgkSummary": tóm tắt rõ ràng, súc tích các ý chính đọc được từ các trang SGK (Mục tiêu "Sau bài này em sẽ...", các mục nội dung chính, hoạt động khám phá, thực hành, luyện tập, vận dụng) để giáo viên xem lại và chỉnh sửa nhanh.
- "detectedSections": danh sách ngắn các đầu mục phát hiện được (ví dụ: "Mục tiêu", "1. Biến", "Thực hành", "Luyện tập", "Vận dụng").
- Tuyệt đối không bịa nội dung không có trong ảnh/PDF.`;

      const inputParts = buildInputContentParts(
        'Hãy đọc các trang sách giáo khoa Tin học THPT đính kèm và trích xuất tên bài học, chủ đề, lớp, bộ sách, hình thức gợi ý (lý thuyết/thực hành/kết hợp) và tóm tắt nội dung chính.',
        attachments
      );

      const raw = (await callGeminiAnalyze(ai, systemInstruction, inputParts)) as Record<string, unknown>;
      const gradeRaw = Number(raw.grade);
      const grade =
        Number.isFinite(gradeRaw) && gradeRaw >= 10 && gradeRaw <= 12
          ? Math.round(gradeRaw)
          : undefined;
      const trackRaw = raw.track;
      const track: HighSchoolTrack | undefined =
        trackRaw === 'chung' || trackRaw === 'ICT' || trackRaw === 'CS' ? trackRaw : undefined;
      const seriesAllowed: TextbookSeries[] = [
        'Kết nối tri thức với cuộc sống',
        'Cánh diều',
        'Chân trời sáng tạo',
        'Khác',
      ];
      const textbookSeries =
        typeof raw.textbookSeries === 'string' &&
        seriesAllowed.includes(raw.textbookSeries as TextbookSeries)
          ? (raw.textbookSeries as TextbookSeries)
          : undefined;
      const suggestedMode: TeachingMode | undefined =
        raw.suggestedMode === 'theory' ||
        raw.suggestedMode === 'practice' ||
        raw.suggestedMode === 'mixed'
          ? raw.suggestedMode
          : undefined;

      const analysis: SgkAnalysisResult = {
        lessonTitle: asNonEmptyString(raw.lessonTitle),
        topicName: asNonEmptyString(raw.topicName),
        ...(grade ? { grade } : {}),
        ...(track ? { track } : {}),
        ...(textbookSeries ? { textbookSeries } : {}),
        ...(suggestedMode ? { suggestedMode } : {}),
        sgkSummary: asNonEmptyString(raw.sgkSummary),
        detectedSections: asStringArray(raw.detectedSections),
      };

      res.json({ analysis });
    } catch (err) {
      console.error('Error analyzing SGK attachments:', err);
      const message =
        err instanceof Error && err.message
          ? err.message
          : 'Không thể phân tích ảnh/PDF sách giáo khoa.';
      res.status(500).json({ error: `Lỗi đọc trang SGK: ${message}` });
    }
  });

  app.post('/api/lesson-plans/generate', async (req: Request, res: Response) => {
    try {
      const ai = getAiClient();
      if (!ai) {
        res.status(503).json({
          error:
            'Chưa cấu hình GEMINI_API_KEY trên máy chủ. Vui lòng thiết lập khóa API trong phần Secrets trước khi tạo giáo án.',
        });
        return;
      }

      const body = (req.body ?? {}) as Partial<LessonPlanInput>;
      const grade = clampGrade(body.grade);
      const track = normalizeTrack(grade, body.track);
      const textbookSeries = normalizeTextbookSeries(body.textbookSeries);
      const durationPeriods = clampPeriods(body.durationPeriods);
      const teachingMode = normalizeTeachingMode(body.teachingMode, durationPeriods);
      const teachingStyle = normalizeTeachingStyle(body.teachingStyle);
      const questionCount = clampCount(body.questionCount, 0, 20, 4);
      const exerciseCount = clampCount(body.exerciseCount, 0, 10, 2);
      const questionStyle = normalizeQuestionStyle(body.questionStyle);
      const lessonTitle = asNonEmptyString(body.lessonTitle);
      const topicName = asNonEmptyString(body.topicName, 'Chủ đề môn Tin học');
      const sgkContent = asNonEmptyString(body.sgkContent);
      const teacherNotes = asNonEmptyString(body.teacherNotes);
      const attachments = Array.isArray(body.attachments) ? body.attachments : [];

      if (!lessonTitle) {
        res.status(400).json({ error: 'Vui lòng nhập tên bài học trước khi tạo giáo án.' });
        return;
      }
      if (!sgkContent && attachments.length === 0) {
        res.status(400).json({
          error: 'Vui lòng nhập nội dung bài học SGK hoặc đính kèm ảnh/PDF trang sách giáo khoa.',
        });
        return;
      }

      const requiredLevel = getNlsLevelForGrade(grade);
      const selectedValidCodes: string[] = [];

      const systemInstruction = buildSystemInstruction(grade, track, teachingStyle, teachingMode);

      const userPrompt = `Hãy thiết kế Kế hoạch bài dạy (Giáo án) Tin học THPT với các thông tin sau:

- Tên bài học: ${lessonTitle}
- Lớp: ${grade} (${SCHOOL_BAND_LABELS[getSchoolBandForGrade(grade)]})
- Định hướng: ${TRACK_LABELS[track]}
- Bộ sách giáo khoa: ${textbookSeries}
- Chủ đề / Mạch kiến thức: ${topicName}
- Thời lượng: ${durationPeriods} tiết (${durationPeriods * 45} phút)
- Hình thức dạy học giáo viên chọn: ${TEACHING_MODE_LABELS[teachingMode]}
- Phong cách soạn thảo: ${teachingStyle === 'linh-hoat' ? 'Linh hoạt, thực tế, bám ý tưởng giáo viên (vẫn đáp ứng tinh thần CV 5512 & TT 02/2025, KHÔNG cứng nhắc)' : 'Chuẩn mực hành chính theo CV 5512'}
- SỐ CÂU HỎI RIÊNG BIỆT (thảo luận / kiểm tra nhanh): ${questionCount} câu (dạng: ${QUESTION_STYLE_LABELS[questionStyle]})
- SỐ BÀI TẬP / NHIỆM VỤ THỰC HÀNH RIÊNG BIỆT: ${exerciseCount} bài tập
- Bậc Năng lực số: ${requiredLevel} (${NLS_LEVEL_META[requiredLevel].name}) — Tự động chọn các mã chỉ báo sát nhất từ từ điển chính thức đã cấp.
${teacherNotes ? `- Ý tưởng riêng / Ghi chú ưu tiên của giáo viên: ${teacherNotes}` : ''}

NỘI DUNG BÀI HỌC SGK ĐẦU VÀO:
${sgkContent || '(Xem chi tiết trong tệp ảnh/PDF trang SGK đính kèm)'}

Yêu cầu bắt buộc khi xuất JSON:
1. "periodPlans": PHẢI có đúng ${durationPeriods} phần tử (Tiết 1 đến Tiết ${durationPeriods}), mỗi tiết ghi rõ: dạy nội dung gì (mainContents), GV & HS làm những gì (teacherAndStudentTasks), cuối tiết hoàn thành gì (deliverable) sao cho hợp lý với hình thức ${TEACHING_MODE_LABELS[teachingMode]}.
2. "teachingProgress": mỗi hoạt động gắn rõ "periodLabel" (ví dụ "Tiết 1", "Tiết 2") khớp với "periodPlans".
3. "practiceItems.questions": tạo ĐÚNG ${questionCount} câu hỏi riêng biệt (${QUESTION_STYLE_LABELS[questionStyle]}). ${questionCount > 0 ? 'Câu trắc nghiệm phải có 4 lựa chọn A, B, C, D trong mảng "options". Mỗi câu có "answerHint".' : 'Trả về mảng rỗng [].'}
4. "practiceItems.exercises": tạo ĐÚNG ${exerciseCount} bài tập/nhiệm vụ thực hành riêng biệt. ${exerciseCount > 0 ? 'Mỗi bài tập nêu rõ đề bài cụ thể, sản phẩm/kết quả mong đợi và gợi ý hướng dẫn.' : 'Trả về mảng rỗng [].'}
5. TUYỆT ĐỐI KHÔNG gộp câu hỏi và bài tập vào chung một mục.
6. Mọi mã NLS trong "objectives.competencies.digitalCompetencies", "teachingProgress[].nlsCodesInActivity" và "nlsAnalysisTable[].nlsDeveloped" PHẢI là mã bậc ${requiredLevel} có thật trong từ điển đã cấp.`;

      const inputParts = buildInputContentParts(userPrompt, attachments);
      const rawPlan = await callGeminiStructured(ai, systemInstruction, inputParts);
      const sanitized = sanitizeLessonPlan(rawPlan, requiredLevel, selectedValidCodes, {
        grade,
        track,
        textbookSeries,
        durationPeriods,
        teachingMode,
        teachingStyle,
        questionCount,
        exerciseCount,
        lessonTitle,
        topicName,
      });

      res.json({ plan: sanitized });
    } catch (err) {
      console.error('Error generating lesson plan:', err);
      const message =
        err instanceof Error && err.message
          ? err.message
          : 'Không thể tạo kế hoạch bài dạy từ dịch vụ AI.';
      res.status(500).json({
        error: `Lỗi khi tạo kế hoạch bài dạy: ${message}`,
      });
    }
  });

  app.post('/api/lesson-plans/refine', async (req: Request, res: Response) => {
    try {
      const ai = getAiClient();
      if (!ai) {
        res.status(503).json({
          error:
            'Chưa cấu hình GEMINI_API_KEY trên máy chủ. Vui lòng thiết lập khóa API trong phần Secrets trước khi chỉnh sửa giáo án.',
        });
        return;
      }

      const body = (req.body ?? {}) as {
        currentPlan?: GeneratedLessonPlan;
        instruction?: string;
        attachments?: LessonAttachment[];
      };

      const currentPlan = body.currentPlan;
      const instruction = asNonEmptyString(body.instruction);
      const attachments = Array.isArray(body.attachments) ? body.attachments : [];

      if (!currentPlan || !currentPlan.metadata) {
        res.status(400).json({ error: 'Thiếu dữ liệu giáo án hiện tại để điều chỉnh.' });
        return;
      }
      if (!instruction) {
        res.status(400).json({ error: 'Vui lòng nhập yêu cầu điều chỉnh giáo án.' });
        return;
      }

      const grade = clampGrade(currentPlan.metadata.grade);
      const track = normalizeTrack(grade, currentPlan.metadata.trackLabel);
      const textbookSeries = normalizeTextbookSeries(currentPlan.metadata.textbookSeries);
      const durationPeriods = clampPeriods(currentPlan.metadata.durationPeriods);
      const teachingMode = normalizeTeachingMode(currentPlan.metadata.teachingMode, durationPeriods);
      const teachingStyle = normalizeTeachingStyle(currentPlan.metadata.teachingStyle);
      const questionCount = clampCount(
        currentPlan.metadata.questionCount ?? currentPlan.practiceItems?.questions?.length,
        0,
        20,
        4
      );
      const exerciseCount = clampCount(
        currentPlan.metadata.exerciseCount ?? currentPlan.practiceItems?.exercises?.length,
        0,
        10,
        2
      );
      const requiredLevel = getNlsLevelForGrade(grade);
      const existingValidCodes = (currentPlan.objectives?.competencies?.digitalCompetencies ?? [])
        .map((item) => normalizeNlsCode(item.code))
        .filter((code) => isValidNlsCode(code, requiredLevel));

      const systemInstruction = buildSystemInstruction(grade, track, teachingStyle, teachingMode);

      const userPrompt = `Dưới đây là Kế hoạch bài dạy (JSON) hiện tại mà giáo viên muốn điều chỉnh:
${JSON.stringify(currentPlan)}

YÊU CẦU ĐIỀU CHỈNH CỦA GIÁO VIÊN:
${instruction}

Hãy cập nhật Kế hoạch bài dạy theo đúng yêu cầu trên (linh hoạt theo ý giáo viên, không cứng nhắc), đồng thời bảo đảm:
- Giữ rõ phân bổ từng tiết ("periodPlans" đủ ${durationPeriods} tiết) và gắn "periodLabel" cho từng hoạt động.
- Giữ tách biệt danh sách câu hỏi ("practiceItems.questions") và danh sách bài tập ("practiceItems.exercises").
- Mọi mã Năng lực số đều thuộc bậc ${requiredLevel} và tồn tại trong từ điển NLS đã cung cấp.
- Đồng bộ giữa Phần I (Mục tiêu NLS), Phần III (tiến trình dạy học) và Bảng phân tích phát triển NLS.`;

      const inputParts = buildInputContentParts(userPrompt, attachments);
      const rawPlan = await callGeminiStructured(ai, systemInstruction, inputParts);
      const sanitized = sanitizeLessonPlan(rawPlan, requiredLevel, existingValidCodes, {
        grade,
        track,
        textbookSeries,
        durationPeriods,
        teachingMode,
        teachingStyle,
        questionCount,
        exerciseCount,
        lessonTitle: currentPlan.metadata.lessonTitle,
        topicName: currentPlan.metadata.topicName,
      });

      res.json({ plan: sanitized });
    } catch (err) {
      console.error('Error refining lesson plan:', err);
      const message =
        err instanceof Error && err.message
          ? err.message
          : 'Không thể điều chỉnh kế hoạch bài dạy.';
      res.status(500).json({
        error: `Lỗi khi điều chỉnh kế hoạch bài dạy: ${message}`,
      });
    }
  });

  const ASSISTANT_CHAT_SCHEMA: Record<string, unknown> = {
    type: 'object',
    additionalProperties: false,
    required: ['reply'],
    properties: {
      reply: { type: 'string' },
      hasSuggestedLesson: { type: 'boolean' },
      suggestedLesson: {
        type: 'object',
        additionalProperties: false,
        properties: {
          lessonTitle: { type: 'string' },
          topicName: { type: 'string' },
          grade: { type: 'integer' },
          track: { type: 'string', enum: ['chung', 'ICT', 'CS'] },
          textbookSeries: {
            type: 'string',
            enum: [
              'Kết nối tri thức với cuộc sống',
              'Cánh diều',
              'Chân trời sáng tạo',
              'Khác',
            ],
          },
          durationPeriods: { type: 'integer' },
          teachingMode: { type: 'string', enum: ['theory', 'practice', 'mixed'] },
          teachingStyle: { type: 'string', enum: ['linh-hoat', 'chuan-muc'] },
          questionCount: { type: 'integer' },
          exerciseCount: { type: 'integer' },
          questionStyle: {
            type: 'string',
            enum: ['trac-nghiem', 'tu-luan', 'ket-hop'],
          },
          teacherNotes: { type: 'string' },
          sgkContent: { type: 'string' },
          matchedKeyword: { type: 'string' },
        },
      },
    },
  };

  app.post('/api/assistant/chat', async (req: Request, res: Response) => {
    try {
      const ai = getAiClient();
      if (!ai) {
        res.status(503).json({
          error:
            'Chưa cấu hình GEMINI_API_KEY trên máy chủ. Vui lòng kiểm tra khóa API trong Settings > Secrets.',
        });
        return;
      }

      const body = (req.body ?? {}) as {
        messages?: { role?: string; text?: string }[];
        currentContext?: {
          grade?: number;
          textbookSeries?: string;
          lessonTitle?: string;
        };
      };

      const rawMessages = Array.isArray(body.messages) ? body.messages : [];
      const history = rawMessages
        .filter(
          (m) =>
            (m?.role === 'user' || m?.role === 'assistant') &&
            typeof m?.text === 'string' &&
            m.text.trim().length > 0
        )
        .slice(-12)
        .map((m) => ({
          role: m.role as 'user' | 'assistant',
          text: m.text!.trim().slice(0, 2000),
        }));

      if (history.length === 0 || history[history.length - 1].role !== 'user') {
        res.status(400).json({ error: 'Vui lòng nhập câu hỏi hoặc yêu cầu gửi tới Trợ lý AI.' });
        return;
      }

      const ctx = body.currentContext ?? {};
      const systemInstruction = `Bạn là "Trợ lý AI" tích hợp bên trong ứng dụng web "Trợ lý Tin học THPT" dành cho giáo viên Tin học lớp 10, 11, 12 tại Việt Nam.

KIẾN THỨC CHÍNH XÁC VỀ ỨNG DỤNG (chỉ trả lời đúng sự thật):
- Ứng dụng hỗ trợ lớp 10, 11, 12 theo tinh thần CV 5512, tự động gắn mã Năng lực số bậc NC1 (TT 02/2025/TT-BGDĐT).
- CHỈ MỚI CÓ SẴN bộ sách "Kết nối tri thức với cuộc sống" (KNTT) gồm 5 cuốn sách và 154 giáo án soạn sẵn: Lớp 10 chung không chia định hướng (34 bài); Lớp 11 chia Tin học ứng dụng ICT (31 bài) và Khoa học máy tính CS (31 bài — ảnh mẫu đến tr.74 giữa Bài 15, Bài 16–31 đã có giáo án theo Mục lục); Lớp 12 chia Tin học ứng dụng ICT (28 bài — ảnh mẫu đến tr.78) và Khoa học máy tính CS (30 bài — ảnh mẫu đủ Bài 1–14 đến tr.82, Bài 15–30 đã có giáo án theo Mục lục).
- Với bộ "Cánh diều", "Chân trời sáng tạo" hoặc tài liệu khác: giáo viên phải tự chụp ảnh hoặc tải PDF trang SGK (tối đa 15 trang/lần) để AI phân tích và soạn giáo án mới.
- Trình tự ở trang "Soạn giáo án":
  1) Bước 1: Chụp ảnh/tải trang SGK hoặc nhập tên bài học rồi nhấn "Tra cứu & Tiếp tục".
  2) Bước 2: Nếu khớp sách KNTT có sẵn -> hiện 2 lựa chọn: (a) Gợi ý giáo án sẵn có (mở sửa trực tiếp & xuất Word/PDF ngay) hoặc (b) Tự tạo giáo án mới theo ý bản thân. Nếu là sách khác -> chỉ có Phân tích & Soạn giáo án mới.
  3) Bước 3: Điều chỉnh chi tiết số tiết, lý thuyết/thực hành, số câu hỏi & số bài tập tách riêng, phong cách linh hoạt/chuẩn mực, ý tưởng riêng -> Tạo giáo án.
- Các mục menu chính: Soạn giáo án, Giáo án sẵn (5 sách KNTT — Lớp 10 chung, Lớp 11 & 12 chia ICT/CS + cộng đồng đóng góp), Kho SGK (5 cuốn KNTT đã trích xuất ảnh từng trang theo bài để tải nhanh, không cần load PDF nặng), Thông tư & NL, Trợ lý AI (mục hiện tại), Đã lưu, Cá nhân.

PHONG CÁCH TRẢ LỜI:
- Tiếng Việt thân thiện, rõ ràng, súc tích, dễ làm theo cho giáo viên không chuyên công nghệ.
- Không bịa mã Năng lực số. Không dùng HTML/markdown rườm rà; dùng xuống dòng và gạch đầu dòng gọn gàng.
- Khi người dùng nhờ hướng dẫn cách dùng, giải thích từng bước ngắn gọn, chỉ đúng tên mục trên thanh menu.
- Khi người dùng nhờ tư vấn ý tưởng dạy học (khởi động, trò chơi, bài tập, chia tiết, phân hoá), đưa gợi ý thực tế, sáng tạo, dễ áp dụng trên lớp.
- Khi người dùng yêu cầu "soạn sẵn", "tạo giáo án", "chuẩn bị bài", hoặc đưa rõ một bài học cụ thể muốn lên kế hoạch -> đặt hasSuggestedLesson = true và điền đầy đủ suggestedLesson (grade 10..12, durationPeriods 1..8, questionCount 0..20, exerciseCount 0..10, sgkContent tóm tắt ngắn nội dung trọng tâm, teacherNotes lưu ý tưởng dạy học đã thảo luận, matchedKeyword là tên/số bài ngắn gọn để ứng dụng đối chiếu kho KNTT nếu có). Nếu chỉ hỏi cách dùng chung chung thì đặt hasSuggestedLesson = false.

Ngữ cảnh hiện tại của giáo viên (tham khảo nếu cần):
- Lớp đang chọn: ${ctx.grade ?? 'chưa chọn'}
- Bộ SGK đang chọn: ${ctx.textbookSeries ?? 'chưa rõ'}
- Bài đang mở: ${ctx.lessonTitle || 'chưa chọn'}`;

      const transcript = history
        .map((m) => `${m.role === 'user' ? 'Giáo viên' : 'Trợ lý AI'}: ${m.text}`)
        .join('\n\n');

      const interaction = await ai.interactions.create({
        model: ANALYZE_MODEL_NAME,
        system_instruction: systemInstruction,
        input: transcript,
        generation_config: { thinking_level: 'low' },
        response_format: {
          type: 'text',
          mime_type: 'application/json',
          schema: ASSISTANT_CHAT_SCHEMA,
        },
        store: false,
      });

      const rawText = extractResponseText(interaction);
      if (!rawText) {
        throw new Error('Không nhận được phản hồi từ Trợ lý AI.');
      }

      const parsed = parseJsonSafely(rawText) as {
        reply?: string;
        hasSuggestedLesson?: boolean;
        suggestedLesson?: Record<string, unknown>;
      };

      const reply = asNonEmptyString(parsed?.reply);
      if (!reply) {
        throw new Error('Phản hồi của Trợ lý AI không đúng định dạng.');
      }

      let suggestedLesson: {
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
      } | undefined;

      if (parsed?.hasSuggestedLesson && parsed.suggestedLesson && typeof parsed.suggestedLesson === 'object') {
        const sl = parsed.suggestedLesson;
        const slTitle = asNonEmptyString(sl.lessonTitle);
        if (slTitle) {
          const slGrade = clampGrade(sl.grade);
          const slPeriods = clampPeriods(sl.durationPeriods);
          const slTrack: HighSchoolTrack =
            sl.track === 'ICT' || sl.track === 'CS' || sl.track === 'chung' ? sl.track : 'chung';
          const slSeries = normalizeTextbookSeries(sl.textbookSeries);
          const slMode = normalizeTeachingMode(sl.teachingMode, slPeriods);
          const slStyle = normalizeTeachingStyle(sl.teachingStyle);
          const slQStyle: QuestionStyle =
            sl.questionStyle === 'trac-nghiem' ||
            sl.questionStyle === 'tu-luan' ||
            sl.questionStyle === 'ket-hop'
              ? sl.questionStyle
              : 'ket-hop';

          suggestedLesson = {
            lessonTitle: slTitle,
            topicName: asNonEmptyString(sl.topicName) ?? '',
            grade: slGrade,
            track: slTrack,
            textbookSeries: slSeries,
            durationPeriods: slPeriods,
            teachingMode: slMode,
            teachingStyle: slStyle,
            questionCount: clampCount(sl.questionCount, 0, 20, 4),
            exerciseCount: clampCount(sl.exerciseCount, 0, 10, 2),
            questionStyle: slQStyle,
            teacherNotes: asNonEmptyString(sl.teacherNotes) ?? '',
            sgkContent:
              asNonEmptyString(sl.sgkContent) ??
              `Nội dung trọng tâm bài học: ${slTitle} (Tin học ${slGrade}).`,
            matchedKeyword: asNonEmptyString(sl.matchedKeyword) ?? undefined,
          };
        }
      }

      res.json({ reply, suggestedLesson });
    } catch (err) {
      console.error('Error in /api/assistant/chat:', err);
      const message =
        err instanceof Error && err.message
          ? err.message
          : 'Không thể kết nối tới Trợ lý AI.';
      res.status(500).json({ error: `Lỗi Trợ lý AI: ${message}` });
    }
  });

  return app;
}

async function startServer() {
  const app = createApiApp();

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    if (fs.existsSync(distPath)) {
      app.use(express.static(distPath));
      app.get('*', (_req: Request, res: Response) => {
        res.sendFile(path.join(distPath, 'index.html'));
      });
    }
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

if (!process.env.VERCEL && !process.env.AWS_LAMBDA_FUNCTION_NAME) {
  startServer().catch((err) => {
    console.error('Failed to start server:', err);
    process.exit(1);
  });
}
