export type NlsLevelCode = 'CB1' | 'CB2' | 'TC1' | 'TC2' | 'NC1';

export type SchoolBand = 'tieuhoc' | 'thcs' | 'thpt';

export type HighSchoolTrack = 'chung' | 'ICT' | 'CS';

export type TextbookSeries =
  | 'Kết nối tri thức với cuộc sống'
  | 'Cánh diều'
  | 'Chân trời sáng tạo'
  | 'Khác';

export interface NlsIndicator {
  code: string; // e.g., "3.1.NC1a"
  domainId: string; // "1".."6"
  subCompetencyId: string; // "1.1".."6.3"
  level: NlsLevelCode;
  letter: string; // "a" | "b" | "c" | "d"
  description: string;
}

export interface NlsSubCompetency {
  id: string; // "1.1".."6.3"
  domainId: string;
  name: string;
  summary: string;
  pedagogicalSuggestions: Record<NlsLevelCode, string[]>;
}

export interface NlsDomain {
  id: string; // "1".."6"
  roman: string; // "I".."VI"
  name: string;
  description: string;
}

export interface CurriculumTopic {
  id: string;
  grade: number; // 3..12
  track?: HighSchoolTrack; // relevant for 10..12
  strand: 'DL' | 'ICT' | 'CS';
  topicCode: string; // "A".."G"
  topicName: string;
  subTopicTitle: string;
  contentItems: string[];
  yccd: string[];
  suggestedNlsCodes?: string[];
}

export interface LessonAttachment {
  id: string;
  name: string;
  mimeType: string;
  size: number;
  base64Data: string; // pure base64 without data: prefix
  previewUrl?: string;
}

export type TeachingMode = 'theory' | 'practice' | 'mixed';

export type TeachingStyle = 'linh-hoat' | 'chuan-muc';

export type QuestionStyle = 'trac-nghiem' | 'tu-luan' | 'ket-hop';

export interface LessonPlanInput {
  grade: number; // 10..12
  track: HighSchoolTrack;
  textbookSeries: TextbookSeries;
  durationPeriods: number; // 1..8
  teachingMode: TeachingMode;
  teachingStyle: TeachingStyle;
  questionCount: number; // 0..20
  exerciseCount: number; // 0..10
  questionStyle: QuestionStyle;
  lessonTitle: string;
  topicName: string;
  sgkContent: string;
  selectedNlsCodes: string[];
  teacherNotes: string;
  attachments: LessonAttachment[];
}

export interface SgkAnalysisResult {
  lessonTitle: string;
  topicName: string;
  grade?: number;
  track?: HighSchoolTrack;
  textbookSeries?: TextbookSeries;
  sgkSummary: string;
  suggestedMode?: TeachingMode;
  detectedSections: string[];
}

export interface NlsObjectiveItem {
  code: string;
  officialIndicator: string;
  manifestation: string;
}

export interface PeriodPlan {
  periodNumber: number;
  title: string;
  focus: 'Lý thuyết' | 'Thực hành' | 'Kết hợp';
  durationMinutes: number;
  mainContents: string[];
  teacherAndStudentTasks: string[];
  deliverable: string;
}

export interface PracticeQuestion {
  index: number;
  type: 'Trắc nghiệm' | 'Tự luận ngắn';
  prompt: string;
  options?: string[];
  answerHint: string;
}

export interface PracticeExercise {
  index: number;
  title: string;
  prompt: string;
  expectedResult: string;
  guidance: string;
}

export interface PracticeItems {
  questions: PracticeQuestion[];
  exercises: PracticeExercise[];
}

export interface LessonActivity {
  index: number;
  periodLabel?: string; // e.g., "Tiết 1", "Tiết 1–2"
  phaseName: string; // Mở đầu | Hình thành kiến thức mới | Luyện tập | Vận dụng | linh hoạt
  title: string;
  durationMinutes: number;
  objectives: string[];
  nlsCodesInActivity: string[];
  content: string;
  expectedProduct: string;
  steps: {
    giaoNhiemVu: string;
    thucHienNhiemVu: string;
    baoCaoThaoLuan: string;
    nhanXetKetLuan: string;
  };
}

export interface NlsAnalysisRow {
  tt: number;
  activityName: string;
  teachingOrganization: string;
  nlsDeveloped: {
    code: string;
    manifestation: string;
  }[];
}

export interface GeneratedLessonPlan {
  metadata: {
    lessonTitle: string;
    subject: string;
    grade: number;
    trackLabel: string;
    textbookSeries: string;
    topicName: string;
    durationPeriods: number;
    teachingMode?: TeachingMode;
    teachingModeLabel?: string;
    teachingStyle?: TeachingStyle;
    questionCount?: number;
    exerciseCount?: number;
    nlsLevelCode: NlsLevelCode;
    nlsLevelLabel: string;
    sgkStructureDetected: string[];
  };
  objectives: {
    knowledge: string[];
    competencies: {
      informatics: {
        componentCode: 'NLa' | 'NLb' | 'NLc' | 'NLd' | 'NLe';
        componentName: string;
        description: string;
      }[];
      general: {
        name: string;
        description: string;
      }[];
      digitalCompetencies: NlsObjectiveItem[];
    };
    qualities: {
      name: string;
      description: string;
    }[];
  };
  equipmentAndMaterials: {
    classroomAndDevices: string[];
    softwareAndDigitalTools: string[];
    teacherMaterials: string[];
    studentMaterials: string[];
  };
  periodPlans?: PeriodPlan[];
  teachingProgress: LessonActivity[];
  practiceItems?: PracticeItems;
  nlsAnalysisTable: NlsAnalysisRow[];
  validationReport: {
    removedInvalidCodes: string[];
    verifiedCodeCount: number;
  };
}

export interface SavedLessonPlan {
  id: string;
  createdAt: string;
  updatedAt: string;
  sourceLessonId?: string;
  isPublic?: boolean;
  publicPlanId?: string;
  input: Omit<LessonPlanInput, 'attachments'>;
  plan: GeneratedLessonPlan;
}

export interface PublicLessonPlanEntry {
  id: string;
  authorUid: string;
  authorName: string;
  isEditedFromPrebuilt: boolean;
  sourceLessonId: string;
  title: string;
  grade: number;
  textbookSeries: string;
  topicName: string;
  durationPeriods: number;
  summaryNote: string;
  input: Omit<LessonPlanInput, 'attachments'>;
  plan: GeneratedLessonPlan;
  createdAt: string;
  updatedAt: string;
}

export interface SgkSamplePreset {
  id: string;
  label: string;
  subtitle: string;
  grade: number;
  track: HighSchoolTrack;
  textbookSeries: TextbookSeries;
  durationPeriods: number;
  topicName: string;
  lessonTitle: string;
  sgkContent: string;
  suggestedNlsCodes: string[];
}
