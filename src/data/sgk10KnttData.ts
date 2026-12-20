import type {
  HighSchoolTrack,
  PracticeExercise,
  PracticeQuestion,
  TeachingMode,
  TextbookSeries,
} from '../types/lessonPlan.ts';

export interface ReferencePdfDoc {
  id: string;
  title: string;
  shortTitle: string;
  category: 'SGK' | 'CT 2018' | 'Khung NLS' | 'Tập huấn NLS';
  gradeLabel: string;
  pagesCount: number;
  description: string;
  url: string;
  fileName: string;
  isPrimaryTextbook?: boolean;
}

export const REFERENCE_PDF_DOCS: ReferencePdfDoc[] = [
  {
    id: 'sgk-tin-10-kntt',
    title: 'SGK Tin học 10 – Kết nối tri thức với cuộc sống',
    shortTitle: 'SGK Tin học 10 (KNTT)',
    category: 'SGK',
    gradeLabel: 'Lớp 10',
    pagesCount: 170,
    description:
      'Sách giáo khoa gốc đầy đủ 6 chủ đề, 34 bài học (tr.6–164), Phụ lục bảng mã ASCII và Thuật ngữ. Công thức trang PDF = trang in + 1.',
    url: '/assets/aistudio/sgk-tin-hoc-10-kntt-17627059014921103889657_12e79128.pdf',
    fileName: 'SGK_Tin_hoc_10_KNTT.pdf',
    isPrimaryTextbook: true,
  },
  {
    id: 'sgk-tin-11-ict-kntt',
    title: 'SGK Tin học 11 – Định hướng Tin học ứng dụng (Kết nối tri thức)',
    shortTitle: 'SGK Tin học 11 ICT (KNTT)',
    category: 'SGK',
    gradeLabel: 'Lớp 11 (ICT)',
    pagesCount: 155,
    description:
      'Sách giáo khoa gốc đầy đủ 7 chủ đề, 31 bài học (tr.5–150: HĐH, Cloud, An toàn số, CSDL/MySQL/HeidiSQL, GIMP, VideoPad). Công thức PDF: tr.5–45 → +1; tr.46–150 → +2 (PDF tr.47 là ảnh xen).',
    url: '/assets/aistudio/11-tin-hoc-11-tin-hoc-ung-dung-nguyen-son-17634535577311047528956_7fee2776.pdf',
    fileName: 'SGK_Tin_hoc_11_ICT_KNTT.pdf',
    isPrimaryTextbook: true,
  },
  {
    id: 'sgk-tin-11-cs-kntt',
    title: 'SGK Tin học 11 – Định hướng Khoa học máy tính (Kết nối tri thức · Bản xem trước)',
    shortTitle: 'SGK Tin học 11 CS (KNTT)',
    category: 'SGK',
    gradeLabel: 'Lớp 11 (CS)',
    pagesCount: 76,
    description:
      'Bản mẫu 76 trang (đã trích xuất ảnh từng trang): đầy đủ Mục lục 31 bài (tr. ảnh 6) và nội dung Bài 1–14, một phần Bài 15 (tr.in 5–74). Bài 16–31 đã có giáo án soạn sẵn theo đúng Mục lục SGK.',
    url: '/assets/aistudio/SGK_Tin_h_c_11_-___nh_h__ng_khoa_h_c_m_y_t_nh-mau_compressed_47228487.pdf',
    fileName: 'SGK_Tin_hoc_11_CS_KNTT_mau.pdf',
    isPrimaryTextbook: true,
  },
  {
    id: 'sgk-tin-12-ict-kntt',
    title: 'SGK Tin học 12 – Định hướng Tin học ứng dụng (Kết nối tri thức · Bản xem trước)',
    shortTitle: 'SGK Tin học 12 ICT (KNTT)',
    category: 'SGK',
    gradeLabel: 'Lớp 12 (ICT)',
    pagesCount: 81,
    description:
      'Bản mẫu 81 trang (đã trích xuất ảnh từng trang): đầy đủ Mục lục 28 bài (tr. ảnh 6) và nội dung chi tiết Bài 1–14 (tr.in 5–78). Bài 15–28 đã có giáo án soạn sẵn theo đúng Mục lục SGK.',
    url: '/assets/aistudio/SGK_Tin_h_c_12_-___nh_h__ng_Tin_h_c__ng_d_ng-mau_compressed_5b940f70.pdf',
    fileName: 'SGK_Tin_hoc_12_ICT_KNTT_mau.pdf',
    isPrimaryTextbook: true,
  },
  {
    id: 'sgk-tin-12-cs-kntt',
    title: 'SGK Tin học 12 – Định hướng Khoa học máy tính (Kết nối tri thức · Bản xem trước)',
    shortTitle: 'SGK Tin học 12 CS (KNTT)',
    category: 'SGK',
    gradeLabel: 'Lớp 12 (CS)',
    pagesCount: 85,
    description:
      'Bản mẫu 85 trang (đã trích xuất ảnh từng trang): đầy đủ Mục lục 30 bài (tr. ảnh 6) và nội dung chi tiết Bài 1–14 (tr.in 5–82). Bài 15–30 đã có giáo án soạn sẵn theo đúng Mục lục SGK.',
    url: '/assets/aistudio/SGK_Tin_h_c_12_-___nh_h__ng_Khoa_h_c_m_y_t_nh-mau_compressed_925692c4.pdf',
    fileName: 'SGK_Tin_hoc_12_CS_KNTT_mau.pdf',
    isPrimaryTextbook: true,
  },
  {
    id: 'ct-2018-tin-hoc',
    title: 'Chương trình GDPT 2018 – Môn Tin học (TT 32/2018)',
    shortTitle: 'CT GDPT 2018 Tin học',
    category: 'CT 2018',
    gradeLabel: 'Lớp 3–12',
    pagesCount: 85,
    description:
      'Văn bản chương trình gốc quy định yêu cầu cần đạt, mạch nội dung DL/ICT/CS, định hướng THPT (ICT/CS) và phân bổ thời lượng.',
    url: '/assets/aistudio/Mon_Tin_hoc_0cde1d10.pdf',
    fileName: 'CT_GDPT_2018_Mon_Tin_hoc.pdf',
  },
  {
    id: 'tt-02-2025-nls',
    title: 'Thông tư 02/2025/TT-BGDĐT – Khung Năng lực số cho người học',
    shortTitle: 'Thông tư 02/2025 (NLS)',
    category: 'Khung NLS',
    gradeLabel: 'Toàn hệ thống',
    pagesCount: 28,
    description:
      'Quy định pháp lý chính thức gồm 6 miền năng lực, 24 năng lực thành phần và các mức độ thành thạo năng lực số.',
    url: '/assets/aistudio/TT_02_Q__khung_n_ng_l_c_s__cho_ng__i_h_c_6909d8f4.pdf',
    fileName: 'TT_02_2025_Khung_NLS.pdf',
  },
  {
    id: 'tap-huan-nls-thpt',
    title: 'Tài liệu tập huấn phát triển Năng lực số – Cấp THPT',
    shortTitle: 'Tập huấn NLS THPT',
    category: 'Tập huấn NLS',
    gradeLabel: 'Lớp 10, 11, 12',
    pagesCount: 174,
    description:
      'Hướng dẫn tích hợp mã chỉ báo NC1 vào kế hoạch dạy học môn Tin học 10–12 (tr.25–50), bảng mã chỉ báo Phụ lục 1 (tr.131–146) và tình huống sư phạm.',
    url: '/assets/aistudio/THPT_Tai_lieu_tap_huan_phat_trien_NLS_7bd761cf.pdf',
    fileName: 'Tai_lieu_tap_huan_NLS_THPT.pdf',
  },
];

export interface SgkPeriodOutline {
  periodNumber: number;
  title: string;
  focus: 'Lý thuyết' | 'Thực hành' | 'Kết hợp';
  mainContents: string[];
  tasks: string[];
  deliverable: string;
}

export interface SgkLessonEntry {
  id: string; // e.g. "tin10-kntt-b17"
  number: number; // 1..34
  shortCode: string; // "Bài 17"
  title: string; // "Biến và lệnh gán"
  fullTitle: string; // "Bài 17: Biến và lệnh gán"
  grade: 10 | 11 | 12;
  textbookSeries: TextbookSeries;
  topicCode: string; // "Chủ đề 1".."Chủ đề 6"
  topicNumber: number; // 1..6
  topicName: string; // "Giải quyết vấn đề với sự trợ giúp của máy tính"
  track: HighSchoolTrack;
  printedPageStart: number;
  printedPageEnd: number;
  pdfPageStart: number; // printedPageStart + 1
  pdfPageEnd: number; // printedPageEnd + 1
  periods: number;
  ltPeriods: number;
  thPeriods: number;
  teachingMode: TeachingMode;
  objectives: string[]; // "Sau bài này em sẽ..."
  sections: string[]; // các mục chính SGK
  warmupPrompt: string;
  warmupProduct: string;
  knowledgeHighlights: string[];
  practiceTasks: string[];
  equipmentDevices: string[];
  softwareTools: string[];
  nlsCodes: string[]; // verified official NC1 codes
  nlsNotes: Record<string, string>;
  periodOutlines: SgkPeriodOutline[];
  sampleQuestions: PracticeQuestion[];
  sampleExercises: PracticeExercise[];
  applicationTask: string;
  keywords: string[];
  sgkDocId: string;
  pdfAvailable?: boolean; // false when lesson lies outside preview PDF range
  pdfNote?: string;
}

export const SGK10_TOPICS: { number: number; code: string; name: string; trackHint: string }[] = [
  { number: 1, code: 'Chủ đề 1', name: 'Máy tính và xã hội tri thức', trackHint: 'Chung & CS' },
  { number: 2, code: 'Chủ đề 2', name: 'Mạng máy tính và Internet', trackHint: 'Chung' },
  { number: 3, code: 'Chủ đề 3', name: 'Đạo đức, pháp luật và văn hoá trong môi trường số', trackHint: 'Chung' },
  { number: 4, code: 'Chủ đề 4', name: 'Ứng dụng tin học (Thiết kế đồ hoạ)', trackHint: 'ICT' },
  { number: 5, code: 'Chủ đề 5', name: 'Giải quyết vấn đề với sự trợ giúp của máy tính (Python)', trackHint: 'Chung' },
  { number: 6, code: 'Chủ đề 6', name: 'Hướng nghiệp với Tin học', trackHint: 'Chung' },
];

const SGK_DOC_ID = 'sgk-tin-10-kntt';
const SERIES: TextbookSeries = 'Kết nối tri thức với cuộc sống';

function makeLesson(
  partial: Omit<SgkLessonEntry, 'id' | 'shortCode' | 'fullTitle' | 'grade' | 'textbookSeries' | 'pdfPageStart' | 'pdfPageEnd' | 'sgkDocId'>
): SgkLessonEntry {
  return {
    ...partial,
    id: `tin10-kntt-b${partial.number}`,
    shortCode: `Bài ${partial.number}`,
    fullTitle: `Bài ${partial.number}: ${partial.title}`,
    grade: 10,
    textbookSeries: SERIES,
    pdfPageStart: partial.printedPageStart + 1,
    pdfPageEnd: partial.printedPageEnd + 1,
    sgkDocId: SGK_DOC_ID,
  };
}

export const SGK10_KNTT_LESSONS: SgkLessonEntry[] = [
  // ===================== CHỦ ĐỀ 1 (Bài 1–7) =====================
  makeLesson({
    number: 1,
    title: 'Thông tin và xử lí thông tin',
    topicNumber: 1,
    topicCode: 'Chủ đề 1',
    topicName: 'Máy tính và xã hội tri thức',
    track: 'chung',
    printedPageStart: 6,
    printedPageEnd: 10,
    periods: 2,
    ltPeriods: 2,
    thPeriods: 0,
    teachingMode: 'theory',
    objectives: [
      'Phân biệt được thông tin và dữ liệu, nêu được ví dụ minh hoạ.',
      'Chuyển đổi được giữa các đơn vị lưu trữ dữ liệu: Byte, KB, MB, GB, TB, PB.',
      'Nêu được sự ưu việt của việc lưu trữ, xử lí và truyền thông tin bằng thiết bị số.',
    ],
    sections: ['1. Thông tin và dữ liệu', '2. Đơn vị lưu trữ dữ liệu', '3. Lưu trữ, xử lí và truyền thông tin bằng thiết bị số'],
    warmupPrompt: 'Quan sát hai bức ảnh trong SGK về biển báo giao thông và bảng giờ tàu, em hãy chỉ ra đâu là dữ liệu (tín hiệu/ký hiệu) và đâu là thông tin em rút ra được để ra quyết định?',
    warmupProduct: 'HS nêu được ít nhất 2 cặp ví dụ phân biệt rõ dữ liệu quan sát được và thông tin mang ý nghĩa.',
    knowledgeHighlights: [
      'Dữ liệu là các tín hiệu, con số, văn bản, hình ảnh, âm thanh được ghi lại; thông tin là ý nghĩa thu được khi xử lí dữ liệu.',
      'Chu trình xử lí thông tin: Tiếp nhận dữ liệu (Input) → Xử lí → Kết quả (Output) và lưu trữ.',
      'Bảng đơn vị đo lượng dữ liệu theo hệ nhị phân (1 Byte = 8 bit; 1 KB = 1024 Byte; 1 MB = 1024 KB; 1 GB = 1024 MB; 1 TB = 1024 GB).',
      'Ưu điểm của thiết bị số: tốc độ xử lí nhanh, dung lượng lưu trữ lớn, truyền tin chính xác và chi phí thấp.',
    ],
    practiceTasks: [
      'Hoạt động 1: Phân loại các mục cho trước thành dữ liệu hoặc thông tin.',
      'Hoạt động 2: So sánh dung lượng một bức ảnh, một bài hát MP3 và một bộ phim HD.',
      'Hoạt động 3: Thảo luận ưu điểm của số hoá hồ sơ học tập so với lưu trữ giấy truyền thống.',
    ],
    equipmentDevices: ['Máy chiếu / Tivi thông minh', 'Bảng phấn, phiếu học tập nhóm', 'Điện thoại thông minh hoặc máy tính GV minh hoạ dung lượng tệp'],
    softwareTools: ['Trình chiếu PowerPoint / Google Slides', 'File Explorer kiểm tra dung lượng tệp thực tế'],
    nlsCodes: ['1.1.NC1a'],
    nlsNotes: {
      '1.1.NC1a': 'HS đáp ứng được nhu cầu thông tin qua việc phân biệt thông tin và dữ liệu, tính toán dung lượng tệp và nhận biết ưu điểm của thiết bị số.',
    },
    periodOutlines: [
      {
        periodNumber: 1,
        title: 'Phân biệt thông tin – dữ liệu và đơn vị lưu trữ',
        focus: 'Lý thuyết',
        mainContents: ['Khởi động phân biệt tín hiệu và ý nghĩa', 'Mục 1: Thông tin và dữ liệu', 'Mục 2: Bit, Byte, KB, MB, GB, TB'],
        tasks: ['GV trình chiếu tình huống bảng điểm/thời tiết', 'HS làm việc nhóm đôi phân loại ví dụ', 'Luyện nhanh quy đổi đơn vị lưu trữ'],
        deliverable: 'Bảng phân biệt thông tin – dữ liệu và 3 bài quy đổi dung lượng đúng.',
      },
      {
        periodNumber: 2,
        title: 'Ưu việt của thiết bị số và luyện tập',
        focus: 'Lý thuyết',
        mainContents: ['Mục 3: Lưu trữ, xử lí, truyền tin bằng thiết bị số', 'Giải câu hỏi luyện tập & bài tập vận dụng'],
        tasks: ['Thảo luận nhóm 4 về số hoá thư viện/sổ liên lạc điện tử', 'Làm câu hỏi củng cố trắc nghiệm', 'Báo cáo bài vận dụng thực tế'],
        deliverable: 'Phiếu so sánh lưu trữ giấy vs thiết bị số và bài giải luyện tập.',
      },
    ],
    sampleQuestions: [
      {
        index: 1,
        type: 'Trắc nghiệm',
        prompt: 'Phát biểu nào sau đây phân biệt ĐÚNG nhất giữa dữ liệu và thông tin?',
        options: [
          'A. Dữ liệu luôn là con số còn thông tin luôn là chữ viết.',
          'B. Dữ liệu là đầu vào chưa qua xử lí, thông tin là ý nghĩa có ích thu được sau khi xử lí dữ liệu.',
          'C. Dữ liệu chỉ có trong máy tính còn thông tin chỉ có trong sách báo.',
          'D. Thông tin và dữ liệu hoàn toàn giống nhau.',
        ],
        answerHint: 'Đáp án B.',
      },
      {
        index: 2,
        type: 'Trắc nghiệm',
        prompt: 'Một tệp văn bản có dung lượng 2 MB tương đương xấp xỉ bao nhiêu KB (tính theo bội số 1024)?',
        options: ['A. 200 KB', 'B. 1024 KB', 'C. 2048 KB', 'D. 4096 KB'],
        answerHint: 'Đáp án C (2 × 1024 = 2048 KB).',
      },
      {
        index: 3,
        type: 'Tự luận ngắn',
        prompt: 'Vì sao cùng một dãy số "38.5" nhưng khi đặt ở nhiệt kế y tế lại có ý nghĩa khác khi đặt trên bảng điểm?',
        answerHint: 'Ý nghĩa (thông tin) phụ thuộc vào ngữ cảnh và người tiếp nhận xử lí dữ liệu.',
      },
    ],
    sampleExercises: [
      {
        index: 1,
        title: 'Ước lượng dung lượng USB lưu trữ học liệu',
        prompt: 'Một học sinh cần lưu 200 bức ảnh (mỗi ảnh 3 MB) và 10 bài giảng trình chiếu (mỗi bài 15 MB) vào thẻ nhớ. Hãy tính tổng dung lượng cần thiết (đổi sang MB và xấp xỉ GB) và đề xuất mức thẻ nhớ phù hợp.',
        expectedResult: '200×3 + 10×15 = 750 MB ≈ 0,73 GB. Chọn thẻ nhớ tối thiểu 1 GB hoặc 2 GB trở lên.',
        guidance: 'Tính riêng từng loại tệp rồi cộng tổng, chia cho 1024 để đổi sang GB.',
      },
      {
        index: 2,
        title: 'So sánh thiết bị số và phương thức truyền thống',
        prompt: 'Lập bảng so sánh 3 tiêu chí (tốc độ tìm kiếm, khả năng sao lưu, chi phí chia sẻ) giữa sổ điểm giấy và sổ điểm điện tử.',
        expectedResult: 'Bảng gồm 3 dòng tiêu chí, nêu rõ lợi thế của thiết bị số và lưu ý về an toàn dữ liệu.',
        guidance: 'Liên hệ thực tế việc tra cứu điểm thi hoặc học bạ điện tử tại trường.',
      },
    ],
    applicationTask: 'Kiểm tra dung lượng 3 loại tệp (ảnh, nhạc/video, tài liệu) trên điện thoại hoặc máy tính cá nhân và quy đổi sang MB.',
    keywords: ['thong tin', 'du lieu', 'bit', 'byte', 'kb', 'mb', 'gb', 'tb', 'don vi luu tru', 'thiet bi so'],
  }),

  makeLesson({
    number: 2,
    title: 'Vai trò của thiết bị thông minh và tin học đối với xã hội',
    topicNumber: 1,
    topicCode: 'Chủ đề 1',
    topicName: 'Máy tính và xã hội tri thức',
    track: 'chung',
    printedPageStart: 11,
    printedPageEnd: 15,
    periods: 2,
    ltPeriods: 2,
    thPeriods: 0,
    teachingMode: 'theory',
    objectives: [
      'Nêu được ví dụ cụ thể về thiết bị thông minh và giải thích vai trò của chúng trong cách mạng công nghiệp 4.0.',
      'Nhận biết một số thiết bị số thông dụng ngoài PC/laptop là hệ thống xử lí thông tin.',
      'Trình bày được các đóng góp nổi bật và mốc lịch sử phát triển của ngành tin học đối với xã hội.',
    ],
    sections: ['1. Thiết bị thông minh', '2. Vai trò của thiết bị thông minh trong xã hội', '3. Thành tựu và đóng góp của tin học'],
    warmupPrompt: 'Kể tên 3 thiết bị điện tử trong gia đình có thể tự hoạt động hoặc kết nối điều khiển qua điện thoại (ví dụ: robot hút bụi, đồng hồ thông minh, camera an ninh). Điều gì khiến chúng "thông minh"?',
    warmupProduct: 'Danh sách 3 thiết bị kèm đặc điểm nhận diện (có cảm biến, bộ xử lí, kết nối mạng).',
    knowledgeHighlights: [
      'Thiết bị thông minh có khả năng xử lí thông tin, kết nối mạng và hoạt động tự chủ ở mức độ nhất định.',
      'Các cuộc cách mạng công nghiệp từ 1.0 đến 4.0 gắn liền với tự động hoá, Internet vạn vật (IoT) và trí tuệ nhân tạo (AI).',
      'Tin học đóng góp mạnh mẽ vào y tế, giáo dục, ngân hàng, giao thông, nông nghiệp thông minh và quản trị nhà nước.',
      'Các mốc phát triển: máy tính cơ học, máy tính điện tử thế hệ 1–4, Internet, thiết bị di động và AI hiện đại.',
    ],
    practiceTasks: [
      'Hoạt động 1: Phân biệt thiết bị số thông thường (máy tính bỏ túi cơ bản) và thiết bị thông minh (smartphone, smartwatch).',
      'Hoạt động 2: Thảo luận nhóm theo chủ đề: vai trò tin học trong Giáo dục, Y tế, Giao thông, Thương mại.',
    ],
    equipmentDevices: ['Máy chiếu / Tivi', 'Hình ảnh/video minh hoạ thiết bị thông minh và mốc lịch sử tin học', 'Phiếu học tập A3 cho 4 nhóm'],
    softwareTools: ['Trình chiếu slides', 'Bảng tương tác hoặc Padlet thu ý kiến nhóm'],
    nlsCodes: ['2.1.NC1a', '2.1.NC1b'],
    nlsNotes: {
      '2.1.NC1a': 'HS sử dụng công nghệ số để tương tác qua việc nhận diện các thiết bị số thông dụng và thảo luận vai trò của chúng.',
      '2.1.NC1b': 'HS chỉ ra phương tiện giao tiếp số phù hợp cho từng bối cảnh khi giải thích lợi ích của thiết bị thông minh.',
    },
    periodOutlines: [
      {
        periodNumber: 1,
        title: 'Thiết bị thông minh và cuộc CMCN 4.0',
        focus: 'Lý thuyết',
        mainContents: ['Nhận diện thiết bị thông minh', 'So sánh với thiết bị thường', 'Vai trò trong xã hội tri thức & CMCN 4.0'],
        tasks: ['HS chia sẻ trải nghiệm thiết bị thông minh', 'Phân tích ví dụ đồng hồ/tivi thông minh', 'Chốt đặc trưng cốt lõi'],
        deliverable: 'Phiếu tiêu chí phân biệt thiết bị thông minh.',
      },
      {
        periodNumber: 2,
        title: 'Đóng góp của tin học & luyện tập vận dụng',
        focus: 'Lý thuyết',
        mainContents: ['Các mốc phát triển tin học', 'Đóng góp trong 4 lĩnh vực đời sống', 'Câu hỏi trắc nghiệm và bài tập'],
        tasks: ['4 nhóm trình bày 1 lĩnh vực ứng dụng tin học', 'Chữa câu hỏi nhanh', 'Giao nhiệm vụ tìm hiểu 1 ứng dụng thông minh'],
        deliverable: 'Sơ đồ ngắn các thành tựu nổi bật của tin học.',
      },
    ],
    sampleQuestions: [
      {
        index: 1,
        type: 'Trắc nghiệm',
        prompt: 'Đặc điểm nổi bật nhất giúp phân biệt thiết bị thông minh với thiết bị điện tử thông thường là gì?',
        options: [
          'A. Có kích thước nhỏ gọn và dùng pin sạc.',
          'B. Có khả năng xử lí thông tin, kết nối mạng và hoạt động tương đối tự chủ.',
          'C. Có màn hình màu đẹp mắt.',
          'D. Chỉ hoạt động khi cắm điện trực tiếp.',
        ],
        answerHint: 'Đáp án B.',
      },
      {
        index: 2,
        type: 'Tự luận ngắn',
        prompt: 'Nêu 2 đóng góp cụ thể của tin học giúp việc học tập của học sinh THPT thuận lợi hơn.',
        answerHint: 'Học liệu số/LMS, tra cứu trực tuyến, phần mềm mô phỏng thí nghiệm, lớp học kết nối từ xa.',
      },
    ],
    sampleExercises: [
      {
        index: 1,
        title: 'Thiết kế dòng thời gian 4 mốc lịch sử tin học',
        prompt: 'Chọn 4 mốc phát triển tiêu biểu của ngành tin học (từ máy tính ENIAC đến AI tạo sinh) và nêu ý nghĩa mỗi mốc.',
        expectedResult: 'Sơ đồ dòng thời gian rõ ràng gồm tên mốc, thời gian xấp xỉ và tác động xã hội.',
        guidance: 'Có thể vẽ trên giấy A4 hoặc trình bày bằng Canva/PowerPoint.',
      },
    ],
    applicationTask: 'Tìm hiểu một ứng dụng công nghệ thông minh trong gia đình hoặc địa phương và viết 5–7 dòng đánh giá lợi ích, hạn chế.',
    keywords: ['thiet bi thong minh', 'cmcn 4.0', 'vai tro tin hoc', 'lich su tin hoc', 'he thong xu li thong tin'],
  }),

  makeLesson({
    number: 3,
    title: 'Một số kiểu dữ liệu và dữ liệu văn bản',
    topicNumber: 1,
    topicCode: 'Chủ đề 1',
    topicName: 'Máy tính và xã hội tri thức',
    track: 'CS',
    printedPageStart: 16,
    printedPageEnd: 19,
    periods: 2,
    ltPeriods: 2,
    thPeriods: 0,
    teachingMode: 'theory',
    objectives: [
      'Phân biệt được các kiểu dữ liệu cơ bản trong máy tính (số, văn bản, lôgic, âm thanh, hình ảnh).',
      'Giải thích được nguyên tắc mã hoá văn bản bằng bảng mã ASCII và Unicode (UTF-8).',
      'Tra cứu được mã ASCII/Unicode cho một kí tự đơn giản.',
    ],
    sections: ['1. Phân loại dữ liệu trong máy tính', '2. Biểu diễn dữ liệu văn bản (ASCII, Unicode, UTF-8)'],
    warmupPrompt: 'Tại sao máy tính chỉ lưu trữ hai kí hiệu 0 và 1 nhưng vẫn hiển thị đầy đủ tiếng Việt có dấu, tiếng Nhật hay biểu tượng cảm xúc?',
    warmupProduct: 'Dự đoán của HS về việc dùng bảng mã quy ước chung cho các kí tự.',
    knowledgeHighlights: [
      'Mọi dữ liệu trong máy tính đều được số hoá thành dãy bit 0 và 1.',
      'Bảng mã ASCII chuẩn dùng 7 bit (128 kí tự tiếng Anh, chữ số, kí hiệu); mở rộng dùng 8 bit (256 kí tự).',
      'Bảng mã Unicode chuẩn quốc tế biểu diễn đa ngôn ngữ (bao gồm tiếng Việt có dấu); UTF-8 là định dạng mã hoá phổ biến nhất trên web.',
    ],
    practiceTasks: [
      'Hoạt động 1: Tra bảng mã ASCII ở Phụ lục SGK (tr.165) để mã hoá tên không dấu của mình.',
      'Hoạt động 2: So sánh dung lượng khi lưu cùng một đoạn văn bản tiếng Anh và tiếng Việt có dấu theo UTF-8.',
    ],
    equipmentDevices: ['Máy chiếu', 'Bảng mã ASCII (Phụ lục SGK tr.165)', 'Phiếu học tập giải mã kí tự'],
    softwareTools: ['Notepad / VS Code kiểm tra bảng mã UTF-8', 'Trình duyệt web minh hoạ charset'],
    nlsCodes: ['1.1.NC1a', '1.3.NC1a'],
    nlsNotes: {
      '1.1.NC1a': 'Tra cứu thông tin mã kí tự từ bảng mã ASCII và Unicode chuẩn quốc tế.',
      '1.3.NC1a': 'Hiểu và lựa chọn định dạng mã hoá tệp văn bản (UTF-8) phù hợp khi lưu trữ, trao đổi.',
    },
    periodOutlines: [
      {
        periodNumber: 1,
        title: 'Phân loại dữ liệu & bảng mã ASCII',
        focus: 'Lý thuyết',
        mainContents: ['Các kiểu dữ liệu cơ bản', 'Nguyên tắc mã hoá kí tự bằng bit', 'Bảng mã ASCII 7 bit & 8 bit'],
        tasks: ['Khởi động với thông điệp bí mật nhị phân', 'Tra Phụ lục ASCII SGK tr.165', 'Thực hành giải mã ngắn'],
        deliverable: 'Tên không dấu được chuyển thành mã thập phân/nhị phân ASCII.',
      },
      {
        periodNumber: 2,
        title: 'Unicode, UTF-8 và luyện tập CS',
        focus: 'Lý thuyết',
        mainContents: ['Hạn chế của ASCII với tiếng Việt', 'Bảng mã Unicode & cách mã hoá UTF-8', 'Luyện tập và vận dụng'],
        tasks: ['So sánh ASCII vs Unicode', 'Giải thích hiện tượng lỗi font tiếng Việt', 'Chữa câu hỏi & bài tập'],
        deliverable: 'Câu trả lời ngắn và bài tập ước lượng dung lượng văn bản UTF-8.',
      },
    ],
    sampleQuestions: [
      {
        index: 1,
        type: 'Trắc nghiệm',
        prompt: 'Bảng mã nào hiện nay cho phép biểu diễn hầu hết các ngôn ngữ trên thế giới, bao gồm tiếng Việt có dấu?',
        options: ['A. ASCII 7 bit', 'B. Unicode', 'C. VNI-Windows', 'D. TCVN3'],
        answerHint: 'Đáp án B.',
      },
      {
        index: 2,
        type: 'Tự luận ngắn',
        prompt: 'Vì sao khi mở một tệp văn bản tiếng Việt cũ đôi lúc xảy ra hiện tượng lỗi phông chữ (hiển thị kí tự lạ)?',
        answerHint: 'Do phần mềm đọc tệp dùng sai bảng mã so với bảng mã lúc lưu (ví dụ lưu TCVN3 nhưng mở bằng Unicode).',
      },
    ],
    sampleExercises: [
      {
        index: 1,
        title: 'Giải mã thông điệp ASCII',
        prompt: 'Dựa vào bảng mã ASCII (Phụ lục tr.165 SGK), hãy giải mã dãy số: 84 73 78 32 72 79 67.',
        expectedResult: 'TIN HOC.',
        guidance: 'Tra từng mã thập phân sang kí tự in hoa tương ứng (32 là dấu cách).',
      },
    ],
    applicationTask: 'Lưu một đoạn văn bản tiếng Việt trên Notepad ở chế độ ANSI và UTF-8 rồi so sánh kích thước và khả năng hiển thị.',
    keywords: ['ascii', 'unicode', 'utf-8', 'du lieu van ban', 'kieu du lieu', 'cs', 'khoa hoc may tinh'],
  }),

  makeLesson({
    number: 4,
    title: 'Hệ nhị phân và dữ liệu số nguyên',
    topicNumber: 1,
    topicCode: 'Chủ đề 1',
    topicName: 'Máy tính và xã hội tri thức',
    track: 'CS',
    printedPageStart: 20,
    printedPageEnd: 23,
    periods: 2,
    ltPeriods: 2,
    thPeriods: 0,
    teachingMode: 'theory',
    objectives: [
      'Chuyển đổi được giữa hệ thập phân và hệ nhị phân đối với số nguyên không âm.',
      'Thực hiện được phép cộng và phép nhân hai số nhị phân đơn giản.',
      'Hiểu sơ lược cách biểu diễn số nguyên có dấu bằng mã bù 2 trong máy tính.',
    ],
    sections: ['1. Hệ nhị phân', '2. Các phép tính số học trong hệ nhị phân', '3. Biểu diễn số nguyên có dấu (mã bù 1, bù 2)'],
    warmupPrompt: 'Chỉ dùng 2 ngón tay hoặc 2 trạng thái bật/tắt đèn, làm thế nào để đếm quá số 2? Đây chính là ý tưởng nền tảng của hệ nhị phân.',
    warmupProduct: 'HS nhận ra mỗi vị trí bit mang trọng số luỹ thừa của 2.',
    knowledgeHighlights: [
      'Hệ nhị phân chỉ dùng 2 chữ số 0 và 1; đổi từ nhị phân sang thập phân bằng tổng các tích với 2^i.',
      'Đổi từ thập phân sang nhị phân bằng cách chia liên tiếp cho 2 và lấy số dư ngược lại.',
      'Quy tắc cộng nhị phân: 0+0=0; 0+1=1; 1+0=1; 1+1=10 (viết 0 nhớ 1).',
      'Số nguyên âm trong máy tính thường được biểu diễn bằng mã bù 2 để thực hiện phép trừ thông qua phép cộng.',
    ],
    practiceTasks: [
      'Hoạt động 1: Đổi tuổi, ngày sinh và năm sinh sang hệ nhị phân.',
      'Hoạt động 2: Thực hiện cộng/nhân nhị phân và kiểm tra lại bằng hệ thập phân.',
    ],
    equipmentDevices: ['Máy chiếu', 'Thẻ bit (0/1) minh hoạ luỹ thừa của 2', 'Bảng phụ/phiếu bài tập nhóm'],
    softwareTools: ['Windows Calculator (chế độ Programmer) để kiểm chứng kết quả'],
    nlsCodes: ['3.4.NC1a'],
    nlsNotes: {
      '3.4.NC1a': 'Hiểu nền tảng biểu diễn và tính toán nhị phân làm cơ sở thao tác dữ liệu số và lập trình hệ thống máy tính.',
    },
    periodOutlines: [
      {
        periodNumber: 1,
        title: 'Hệ nhị phân & chuyển đổi qua lại',
        focus: 'Lý thuyết',
        mainContents: ['Cấu trúc vị trí hệ nhị phân', 'Đổi nhị phân ↔ thập phân'],
        tasks: ['Trò chơi lật thẻ bit 1-2-4-8-16', 'Thực hành chuyển đổi 6 số nguyên'],
        deliverable: 'Phiếu chuyển đổi đúng giữa hệ 10 và hệ 2.',
      },
      {
        periodNumber: 2,
        title: 'Cộng, nhân nhị phân & mã bù 2',
        focus: 'Lý thuyết',
        mainContents: ['Phép cộng/nhân nhị phân', 'Biểu diễn số âm với mã bù 1, bù 2', 'Kiểm tra bằng Calculator Programmer'],
        tasks: ['Giải bài tập cộng nhân nhị phân', 'Tính mã bù 2 của -5 trên 8 bit', 'Tự đối chiếu kết quả'],
        deliverable: 'Bài giải cộng/nhân nhị phân và mã bù 2 chính xác.',
      },
    ],
    sampleQuestions: [
      {
        index: 1,
        type: 'Trắc nghiệm',
        prompt: 'Số thập phân 13 được biểu diễn trong hệ nhị phân là dãy nào?',
        options: ['A. 1011', 'B. 1101', 'C. 1110', 'D. 1001'],
        answerHint: 'Đáp án B (8 + 4 + 1 = 13 → 1101).',
      },
      {
        index: 2,
        type: 'Trắc nghiệm',
        prompt: 'Kết quả của phép cộng hai số nhị phân 1011 + 0110 là:',
        options: ['A. 10001', 'B. 10011', 'C. 11101', 'D. 11001'],
        answerHint: 'Đáp án A (11 + 6 = 17 = 10001).',
      },
    ],
    sampleExercises: [
      {
        index: 1,
        title: 'Đổi hệ và kiểm tra phép cộng nhị phân',
        prompt: 'Đổi hai số 25 và 19 sang hệ nhị phân, thực hiện cộng trong hệ nhị phân, sau đó đổi ngược lại hệ thập phân để kiểm chứng.',
        expectedResult: '25 = 11001, 19 = 10011, tổng = 101100 = 44.',
        guidance: 'Chia liên tiếp cho 2, nhớ canh thẳng hàng các bit khi cộng từ phải sang trái.',
      },
    ],
    applicationTask: 'Dùng chế độ Programmer trên máy tính kiểm tra dải giá trị của số nguyên có dấu 8 bit (-128 đến 127).',
    keywords: ['he nhi phan', 'nhi phan', 'so nguyen', 'ma bu 2', 'cong nhi phan', 'cs'],
  }),

  makeLesson({
    number: 5,
    title: 'Dữ liệu lôgic',
    topicNumber: 1,
    topicCode: 'Chủ đề 1',
    topicName: 'Máy tính và xã hội tri thức',
    track: 'CS',
    printedPageStart: 24,
    printedPageEnd: 27,
    periods: 2,
    ltPeriods: 2,
    thPeriods: 0,
    teachingMode: 'theory',
    objectives: [
      'Hiểu được dữ liệu lôgic chỉ có hai giá trị Đúng (1 / True) và Sai (0 / False).',
      'Thực hiện được các phép toán lôgic cơ bản AND, OR, NOT và XOR thông qua bảng chân trị.',
      'Vận dụng biểu thức lôgic để diễn đạt các điều kiện thực tế.',
    ],
    sections: ['1. Giá trị chân lí và đại lượng lôgic', '2. Các phép toán lôgic cơ bản (AND, OR, NOT, XOR)'],
    warmupPrompt: 'Khi đặt điều kiện “Được miễn thi nếu học lực Giỏi VÀ hạnh kiểm Tốt”, học sinh học lực Giỏi nhưng hạnh kiểm Khá có được miễn không?',
    warmupProduct: 'HS nhận biết trực quan bản chất của phép kết hợp VÀ (AND).',
    knowledgeHighlights: [
      'Đại lượng lôgic chỉ chiếm 1 bit (1: Đúng/True, 0: Sai/False).',
      'AND (∧): chỉ đúng khi cả hai vế đều đúng. OR (∨): đúng khi ít nhất một vế đúng.',
      'NOT (¬): đảo giá trị chân lí. XOR (⊕): đúng khi hai vế khác giá trị.',
    ],
    practiceTasks: [
      'Hoạt động 1: Hoàn thiện bảng chân trị của 4 phép toán AND, OR, NOT, XOR.',
      'Hoạt động 2: Biểu diễn các điều kiện lọc dữ liệu thực tế bằng biểu thức lôgic.',
    ],
    equipmentDevices: ['Máy chiếu', 'Bảng chân trị mẫu & phiếu bài tập nhóm'],
    softwareTools: ['Bảng tính Excel/Google Sheets (hàm AND, OR, NOT) hoặc Python IDLE minh hoạ'],
    nlsCodes: ['3.4.NC1a'],
    nlsNotes: {
      '3.4.NC1a': 'Phát triển tư duy điều kiện lôgic làm nền tảng trực tiếp cho câu lệnh rẽ nhánh và lập trình.',
    },
    periodOutlines: [
      {
        periodNumber: 1,
        title: 'Giá trị chân lí & các phép toán lôgic',
        focus: 'Lý thuyết',
        mainContents: ['Dữ liệu lôgic 1 bit', 'Bảng chân trị AND, OR, NOT, XOR'],
        tasks: ['Thảo luận tình huống đèn công tắc nối tiếp/song song', 'Xây dựng bảng chân trị theo nhóm'],
        deliverable: 'Bảng chân trị đầy đủ cho 4 phép toán lôgic.',
      },
      {
        periodNumber: 2,
        title: 'Biểu thức lôgic & vận dụng lập trình',
        focus: 'Lý thuyết',
        mainContents: ['Thứ tự ưu tiên NOT → AND → OR', 'Kiểm tra biểu thức bằng ví dụ thực tế', 'Luyện tập'],
        tasks: ['Tính giá trị biểu thức lôgic ghép', 'Dịch phát biểu tiếng Việt sang biểu thức lôgic'],
        deliverable: 'Phiếu bài tập 5 biểu thức lôgic có giải thích từng bước.',
      },
    ],
    sampleQuestions: [
      {
        index: 1,
        type: 'Trắc nghiệm',
        prompt: 'Với A = 1 (Đúng) và B = 0 (Sai), giá trị của biểu thức (A AND B) OR (NOT B) là gì?',
        options: ['A. 0 (Sai)', 'B. 1 (Đúng)', 'C. Không xác định', 'D. Bằng 2'],
        answerHint: 'Đáp án B (0 OR 1 = 1).',
      },
      {
        index: 2,
        type: 'Trắc nghiệm',
        prompt: 'Phép toán lôgic nào chỉ trả về giá trị Đúng khi hai toán hạng có giá trị KHÁC nhau?',
        options: ['A. AND', 'B. OR', 'C. XOR', 'D. NOT'],
        answerHint: 'Đáp án C.',
      },
    ],
    sampleExercises: [
      {
        index: 1,
        title: 'Biểu diễn điều kiện học bổng bằng lôgic',
        prompt: 'Viết biểu thức lôgic kiểm tra học sinh đạt danh hiệu xuất sắc: điểm TB ≥ 9.0, không môn nào dưới 6.5 và hạnh kiểm Tốt.',
        expectedResult: '(TB >= 9.0) AND (minDiem >= 6.5) AND (hanhKiem == "Tot").',
        guidance: 'Đặt tên biến đại diện cho từng điều kiện con rồi nối bằng toán tử AND.',
      },
    ],
    applicationTask: 'Thử nghiệm công thức =AND(...), =OR(...), =NOT(...) trong bảng tính Excel/Sheets với bảng điểm lớp.',
    keywords: ['logic', 'du lieu logic', 'and', 'or', 'not', 'xor', 'bang chan tri', 'cs'],
  }),

  makeLesson({
    number: 6,
    title: 'Dữ liệu âm thanh và hình ảnh',
    topicNumber: 1,
    topicCode: 'Chủ đề 1',
    topicName: 'Máy tính và xã hội tri thức',
    track: 'CS',
    printedPageStart: 28,
    printedPageEnd: 32,
    periods: 2,
    ltPeriods: 2,
    thPeriods: 0,
    teachingMode: 'theory',
    objectives: [
      'Giải thích được nguyên tắc số hoá âm thanh (lấy mẫu, độ sâu bit, tốc độ bit / bit-rate).',
      'Giải thích được nguyên tắc số hoá hình ảnh (điểm ảnh pixel, độ phân giải, hệ màu RGB).',
      'Phân biệt các định dạng tệp âm thanh và hình ảnh phổ biến (WAV/MP3, BMP/PNG/JPG).',
    ],
    sections: ['1. Biểu diễn dữ liệu âm thanh', '2. Biểu diễn dữ liệu hình ảnh', '3. Nén dữ liệu và định dạng phổ biến'],
    warmupPrompt: 'Tại sao khi phóng to một tấm ảnh chụp màn hình lên nhiều lần ta thấy các ô vuông màu, còn cùng một bài hát có bản nặng 30 MB (WAV) nhưng bản khác chỉ 4 MB (MP3)?',
    warmupProduct: 'HS nhận ra khái niệm điểm ảnh (pixel) và nén dữ liệu.',
    knowledgeHighlights: [
      'Số hoá âm thanh (PCM): đo biên độ sóng âm theo chu kì lấy mẫu (Hz) và mã hoá mỗi mẫu bằng một số bit.',
      'Bit-rate = tần số lấy mẫu × độ sâu bit × số kênh; dung lượng giảm mạnh khi nén (MP3, AAC).',
      'Ảnh bitmap là lưới các pixel; mỗi pixel màu RGB thường dùng 24 bit (3 byte: Đỏ, Lục, Lam).',
      'Nén không mất mát (PNG, BMP không nén) vs nén có mất mát (JPEG).',
    ],
    practiceTasks: [
      'Hoạt động 1: Tính dung lượng xấp xỉ của 1 ảnh Full HD 1920×1080 dùng màu 24 bit không nén.',
      'Hoạt động 2: So sánh định dạng JPG, PNG, BMP và WAV, MP3 cho từng mục đích sử dụng.',
    ],
    equipmentDevices: ['Máy chiếu', 'Tệp ảnh/âm thanh mẫu minh hoạ pixel và hệ màu RGB'],
    softwareTools: ['MS Paint / GIMP xem giá trị màu RGB từng pixel'],
    nlsCodes: ['1.3.NC1a', '3.1.NC1a'],
    nlsNotes: {
      '1.3.NC1a': 'Lựa chọn định dạng tệp âm thanh, hình ảnh tối ưu dung lượng khi lưu trữ và chia sẻ.',
      '3.1.NC1a': 'Hiểu bản chất RGB, độ phân giải để tạo và chỉnh sửa nội dung đa phương tiện chất lượng.',
    },
    periodOutlines: [
      {
        periodNumber: 1,
        title: 'Số hoá âm thanh & định dạng WAV/MP3',
        focus: 'Lý thuyết',
        mainContents: ['Quá trình lấy mẫu sóng âm', 'Tần số, độ sâu bit, bit-rate', 'Nén âm thanh WAV vs MP3'],
        tasks: ['Quan sát đồ thị sóng âm rời rạc hoá', 'Tính thử dung lượng 1 phút audio CD'],
        deliverable: 'Công thức và bài tính nhanh dung lượng tệp âm thanh.',
      },
      {
        periodNumber: 2,
        title: 'Số hoá hình ảnh, hệ màu RGB & luyện tập',
        focus: 'Lý thuyết',
        mainContents: ['Pixel, độ phân giải', 'Hệ màu RGB 24 bit', 'Phân biệt BMP, PNG, JPEG'],
        tasks: ['Pha thử màu RGB trực tuyến/Paint', 'Tính dung lượng ảnh 24 bit', 'Làm câu hỏi luyện tập'],
        deliverable: 'Bảng so sánh định dạng ảnh và bài tập tính dung lượng.',
      },
    ],
    sampleQuestions: [
      {
        index: 1,
        type: 'Trắc nghiệm',
        prompt: 'Trong hệ màu RGB 24 bit (True Color), mã màu (255, 0, 0) tương ứng với màu nào?',
        options: ['A. Đen', 'B. Trắng', 'C. Đỏ tươi', 'D. Xanh lam'],
        answerHint: 'Đáp án C.',
      },
      {
        index: 2,
        type: 'Trắc nghiệm',
        prompt: 'Định dạng ảnh nào hỗ trợ nền trong suốt và nén không mất dữ liệu?',
        options: ['A. JPG', 'B. PNG', 'C. BMP', 'D. RAW'],
        answerHint: 'Đáp án B.',
      },
    ],
    sampleExercises: [
      {
        index: 1,
        title: 'Tính dung lượng ảnh không nén',
        prompt: 'Tính dung lượng (đổi ra MB) của một bức ảnh có độ phân giải 1920 × 1080 pixel với độ sâu màu 24 bit (3 byte/pixel) chưa qua nén.',
        expectedResult: '1920 × 1080 × 3 = 6.220.800 byte ≈ 5,93 MB.',
        guidance: 'Nhân chiều rộng × chiều cao × 3 byte, sau đó chia cho (1024 × 1024).',
      },
    ],
    applicationTask: 'Chụp 1 bức ảnh bằng điện thoại, kiểm tra thông số độ phân giải và dung lượng thực tế để thấy hiệu quả của nén JPEG.',
    keywords: ['am thanh', 'hinh anh', 'pixel', 'rgb', 'bit rate', 'pcm', 'jpg', 'png', 'mp3', 'cs'],
  }),

  makeLesson({
    number: 7,
    title: 'Thực hành sử dụng thiết bị số thông dụng',
    topicNumber: 1,
    topicCode: 'Chủ đề 1',
    topicName: 'Máy tính và xã hội tri thức',
    track: 'chung',
    printedPageStart: 33,
    printedPageEnd: 37,
    periods: 2,
    ltPeriods: 0,
    thPeriods: 2,
    teachingMode: 'practice',
    objectives: [
      'Khởi động và thao tác thành thạo các chức năng cơ bản trên thiết bị số thông dụng (điện thoại thông minh, máy tính bảng).',
      'Quản lí tệp dữ liệu, sử dụng phần mềm ứng dụng cài sẵn (lịch, ghi chú, nhắc việc, chụp/chia sẻ tệp) hiệu quả.',
      'Thiết lập các tuỳ chỉnh an toàn, kết nối Wi-Fi/Bluetooth và hỗ trợ bạn cùng thực hiện.',
    ],
    sections: ['Nhiệm vụ 1: Làm quen thiết bị thông minh & cài đặt cơ bản', 'Nhiệm vụ 2: Tổ chức tệp & tiện ích cá nhân', 'Nhiệm vụ 3: Chia sẻ dữ liệu an toàn'],
    warmupPrompt: 'Khi nhận một chiếc điện thoại hoặc máy tính bảng mới, 3 thao tác thiết lập đầu tiên em sẽ làm là gì?',
    warmupProduct: 'Danh sách thao tác cơ bản: kết nối mạng, bảo mật khoá màn hình, kiểm tra dung lượng/ứng dụng.',
    knowledgeHighlights: [
      'Thao tác giao diện cảm ứng chuẩn: chạm, giữ, vuốt, chụm/mở hai ngón.',
      'Tổ chức lịch học, nhắc việc, ghi chú và quản lí tệp ngay trên thiết bị di động.',
      'Chia sẻ tệp giữa các thiết bị bằng Bluetooth/AirDrop/Nearby Share/đám mây đúng cách.',
    ],
    practiceTasks: [
      'Thực hành 1: Tạo sự kiện lịch học có nhắc giờ và ghi chú kế hoạch ôn tập.',
      'Thực hành 2: Tạo thư mục học tập, chụp ảnh tài liệu và chia sẻ cho bạn cùng nhóm.',
      'Thực hành 3: Kiểm tra dung lượng lưu trữ và tắt các quyền ứng dụng không cần thiết.',
    ],
    equipmentDevices: ['Phòng thực hành máy tính', 'Điện thoại thông minh hoặc máy tính bảng (theo nhóm 2–4 HS)', 'Máy chiếu'],
    softwareTools: ['Ứng dụng Lịch, Ghi chú, Quản lí tệp, Trình duyệt trên Android/iOS'],
    nlsCodes: ['2.1.NC1a', '2.2.NC1a', '2.2.NC1b'],
    nlsNotes: {
      '2.1.NC1a': 'Sử dụng linh hoạt thiết bị số để giao tiếp, hẹn lịch và trao đổi công việc nhóm.',
      '2.2.NC1a': 'Chia sẻ tệp tài liệu học tập giữa các thiết bị thông qua công cụ số phù hợp.',
      '2.2.NC1b': 'Hướng dẫn bạn cùng nhóm cách thao tác và chia sẻ trung gian an toàn.',
    },
    periodOutlines: [
      {
        periodNumber: 1,
        title: 'Thực hành thiết lập cơ bản & tiện ích học tập',
        focus: 'Thực hành',
        mainContents: ['Kiểm tra cấu hình, kết nối mạng, bảo mật', 'Sử dụng ứng dụng Lịch, Nhắc việc, Ghi chú'],
        tasks: ['HS thực hành theo nhóm 2–3 em', 'GV hỗ trợ thao tác khó', 'Ghi lại sản phẩm ảnh chụp màn hình'],
        deliverable: 'Lịch học 1 tuần và 1 ghi chú môn học đã định dạng gọn gàng.',
      },
      {
        periodNumber: 2,
        title: 'Thực hành quản lí & chia sẻ tệp học tập',
        focus: 'Thực hành',
        mainContents: ['Quản lí thư mục trên thiết bị', 'Chia sẻ tệp giữa thiết bị qua mạng/cáp/đám mây'],
        tasks: ['Chụp/lưu phiếu bài tập vào thư mục đúng tên', 'Chia sẻ tệp cho nhóm đối chiếu', 'Đánh giá chéo'],
        deliverable: 'Thư mục học tập gọn gàng và tệp đã chia sẻ thành công.',
      },
    ],
    sampleQuestions: [
      {
        index: 1,
        type: 'Tự luận ngắn',
        prompt: 'Nêu 2 lưu ý quan trọng khi chia sẻ tệp qua Bluetooth hoặc Wi-Fi công cộng.',
        answerHint: 'Chỉ bật khi cần dùng, kiểm tra đúng tên thiết bị nhận và tắt sau khi gửi xong.',
      },
    ],
    sampleExercises: [
      {
        index: 1,
        title: 'Lập lịch ôn tập kiểm tra giữa kì bằng ứng dụng Lịch',
        prompt: 'Tạo ít nhất 3 lịch nhắc ôn tập các môn khác nhau trong tuần tới trên điện thoại/máy tính, có bật thông báo nhắc trước 30 phút.',
        expectedResult: '3 sự kiện hoàn chỉnh có tiêu đề, khung giờ và thông báo nhắc.',
        guidance: 'Mở ứng dụng Lịch/Google Calendar, chọn ngày giờ và bật mục Thông báo.',
      },
      {
        index: 2,
        title: 'Đóng gói và chia sẻ ảnh học tập',
        prompt: 'Chụp 2 trang vở ghi bài, đặt lại tên tệp rõ ràng và chia sẻ cho bạn cùng nhóm.',
        expectedResult: 'Tệp ảnh rõ nét, đặt tên có ý nghĩa (VD: Tin10_Bai7_Nhom1.jpg) và gửi thành công.',
        guidance: 'Kiểm tra chất lượng ảnh trước khi chia sẻ qua công cụ lớp học.',
      },
    ],
    applicationTask: 'Hướng dẫn người thân trong gia đình bật chế độ bảo vệ mắt/giảm ánh sáng xanh và tăng cỡ chữ dễ đọc trên điện thoại.',
    keywords: ['thuc hanh', 'thiet bi so', 'smartphone', 'dien thoai', 'may tinh bang', 'chia se tep'],
  }),

  // ===================== CHỦ ĐỀ 2 (Bài 8–10) =====================
  makeLesson({
    number: 8,
    title: 'Mạng máy tính trong cuộc sống hiện đại',
    topicNumber: 2,
    topicCode: 'Chủ đề 2',
    topicName: 'Mạng máy tính và Internet',
    track: 'chung',
    printedPageStart: 38,
    printedPageEnd: 43,
    periods: 2,
    ltPeriods: 2,
    thPeriods: 0,
    teachingMode: 'theory',
    objectives: [
      'Trình bày được sự thay đổi về chất lượng cuộc sống, học tập và làm việc nhờ mạng máy tính.',
      'So sánh được mạng cục bộ (LAN) và mạng diện rộng / Internet.',
      'Nêu được khái niệm Điện toán đám mây (SaaS, PaaS, IaaS) và Internet vạn vật (IoT) kèm ví dụ thực tế.',
    ],
    sections: ['1. Mạng máy tính trong đời sống', '2. Mạng LAN và Internet', '3. Điện toán đám mây', '4. Internet vạn vật (IoT)'],
    warmupPrompt: 'Hãy thử liệt kê 5 hoạt động em làm hằng ngày nếu mất hoàn toàn kết nối Internet sẽ bị gián đoạn.',
    warmupProduct: 'Danh sách 5 hoạt động gắn với lợi ích cụ thể của mạng máy tính.',
    knowledgeHighlights: [
      'LAN kết nối phạm vi hẹp (phòng học, toà nhà) tốc độ cao, chủ sở hữu riêng; Internet là mạng toàn cầu không của riêng ai.',
      'Điện toán đám mây cung cấp tài nguyên qua mạng: SaaS (Google Docs, Zoom), PaaS (nền tảng phát triển), IaaS (máy chủ/lưu trữ ảo).',
      'IoT là hệ thống thiết bị vật lí gắn cảm biến, phần mềm kết nối trao đổi dữ liệu tự động qua Internet (nhà thông minh, nông nghiệp tự động).',
    ],
    practiceTasks: [
      'Hoạt động 1: Lập bảng so sánh LAN và Internet theo 4 tiêu chí.',
      'Hoạt động 2: Phân loại các dịch vụ quen thuộc (Google Drive, Zalo, AWS, Firebase) vào SaaS/PaaS/IaaS.',
    ],
    equipmentDevices: ['Máy chiếu / Tivi', 'Hình ảnh sơ đồ mạng LAN phòng máy & mô hình IoT', 'Phiếu học tập'],
    softwareTools: ['Trình chiếu slides', 'Google Drive / OneDrive minh hoạ đám mây'],
    nlsCodes: ['1.3.NC1a', '2.2.NC1a'],
    nlsNotes: {
      '1.3.NC1a': 'Thao tác tổ chức, lưu trữ và truy xuất tài nguyên học tập thuận tiện trên dịch vụ đám mây.',
      '2.2.NC1a': 'Chia sẻ dữ liệu và trao đổi ví dụ ứng dụng mạng máy tính, IoT thông qua công cụ số.',
    },
    periodOutlines: [
      {
        periodNumber: 1,
        title: 'Mạng LAN, Internet và vai trò mạng máy tính',
        focus: 'Lý thuyết',
        mainContents: ['Tác động của mạng đến học tập & đời sống', 'So sánh chi tiết LAN và Internet'],
        tasks: ['Thảo luận kịch bản "1 ngày không Internet"', 'Hoàn thành bảng so sánh LAN vs Internet'],
        deliverable: 'Bảng so sánh 4 tiêu chí giữa LAN và Internet.',
      },
      {
        periodNumber: 2,
        title: 'Điện toán đám mây & Internet vạn vật (IoT)',
        focus: 'Lý thuyết',
        mainContents: ['Mô hình SaaS, PaaS, IaaS', 'Khái niệm IoT và lợi ích thực tế', 'Luyện tập'],
        tasks: ['Phân loại dịch vụ đám mây', 'Thảo luận 1 ứng dụng IoT gần gũi', 'Trả lời câu hỏi nhanh'],
        deliverable: 'Sơ đồ ngắn phân biệt 3 dịch vụ đám mây và ví dụ IoT.',
      },
    ],
    sampleQuestions: [
      {
        index: 1,
        type: 'Trắc nghiệm',
        prompt: 'Dịch vụ Google Docs, Google Drive và Zoom thuộc loại mô hình điện toán đám mây nào?',
        options: ['A. IaaS', 'B. PaaS', 'C. SaaS', 'D. LAN'],
        answerHint: 'Đáp án C (Phần mềm như một dịch vụ).',
      },
      {
        index: 2,
        type: 'Trắc nghiệm',
        prompt: 'Điểm khác biệt cơ bản giữa mạng LAN và Internet là gì?',
        options: [
          'A. LAN không dùng dây cáp.',
          'B. LAN có phạm vi địa lí hẹp, Internet có phạm vi toàn cầu.',
          'C. Internet chỉ dùng trong trường học.',
          'D. LAN luôn đắt hơn Internet.',
        ],
        answerHint: 'Đáp án B.',
      },
    ],
    sampleExercises: [
      {
        index: 1,
        title: 'Đề xuất mô hình IoT cho lớp học xanh',
        prompt: 'Đề xuất 1 ý tưởng ứng dụng IoT giúp tiết kiệm điện hoặc nước trong nhà trường (nêu cảm biến cần dùng, cách xử lí và lợi ích).',
        expectedResult: 'Mô tả rõ đầu vào (cảm biến ánh sáng/chuyển động/ẩm), hành động tự động và lợi ích tiết kiệm.',
        guidance: 'Liên hệ hệ thống đèn tự bật khi tối hoặc tưới cây tự động ở sân trường.',
      },
    ],
    applicationTask: 'Tạo một thư mục dùng chung trên Google Drive/OneDrive cho tổ học tập và phân quyền xem/nhận xét phù hợp.',
    keywords: ['mang may tinh', 'lan', 'wan', 'internet', 'dien toan dam may', 'saas', 'paas', 'iaas', 'iot'],
  }),

  makeLesson({
    number: 9,
    title: 'An toàn trên không gian mạng',
    topicNumber: 2,
    topicCode: 'Chủ đề 2',
    topicName: 'Mạng máy tính và Internet',
    track: 'chung',
    printedPageStart: 44,
    printedPageEnd: 49,
    periods: 2,
    ltPeriods: 2,
    thPeriods: 0,
    teachingMode: 'theory',
    objectives: [
      'Nêu được những nguy cơ, tác hại khi tham gia Internet thiếu cẩn trọng và cách phòng tránh.',
      'Trình bày được cách phòng vệ khi bị bắt nạt trên mạng và tự bảo vệ dữ liệu cá nhân.',
      'Hiểu cơ chế lây lan của phần mềm độc hại (virus, worm, trojan, spyware) và cách dùng công cụ phòng diệt (như Windows Defender).',
    ],
    sections: ['1. Một số nguy cơ trên không gian mạng', '2. Bảo vệ dữ liệu cá nhân & phòng chống bắt nạt mạng', '3. Phần mềm độc hại & biện pháp phòng chống'],
    warmupPrompt: 'Em nhận được tin nhắn từ một tài khoản giống hệt bạn thân kèm đường link lạ bảo “nhấn vào để bình chọn ngay”. Em sẽ xử lí thế nào?',
    warmupProduct: 'HS nhận diện dấu hiệu lừa đảo/đánh cắp tài khoản (phishing) và quy tắc kiểm chứng.',
    knowledgeHighlights: [
      'Nguy cơ phổ biến: lộ thông tin cá nhân, lừa đảo trực tuyến, tin giả, nghiện mạng, bắt nạt qua mạng (cyberbullying).',
      'Nguyên tắc bảo vệ: mật khẩu mạnh + xác thực 2 lớp (2FA), không bấm link lạ, kiểm soát quyền riêng tư.',
      'Phần mềm độc hại: Virus (lây qua tệp), Worm (tự lan qua mạng), Trojan (giả dạng phần mềm sạch), Ransomware (mã hoá tống tiền).',
    ],
    practiceTasks: [
      'Hoạt động 1: Xử lí 3 tình huống giả định (bắt nạt mạng, tin giả, email giả mạo ngân hàng).',
      'Hoạt động 2: Phân biệt virus, sâu máy tính, trojan và quan sát giao diện quét nhanh của Windows Defender.',
    ],
    equipmentDevices: ['Máy chiếu / Tivi', 'Thẻ tình huống an toàn mạng cho nhóm'],
    softwareTools: ['Windows Security / Windows Defender minh hoạ quét virus'],
    nlsCodes: ['4.1.NC1a', '4.1.NC1b', '4.1.NC1c', '4.2.NC1a', '2.6.NC1b'],
    nlsNotes: {
      '4.1.NC1a': 'Áp dụng cách bảo vệ thiết bị qua công cụ ngăn ngừa và diệt phần mềm độc hại.',
      '4.1.NC1b': 'Nhận thức đa dạng các rủi ro, đe doạ trên môi trường số.',
      '4.1.NC1c': 'Áp dụng các biện pháp an toàn, bảo mật khi gặp bắt nạt mạng hoặc lừa đảo.',
      '4.2.NC1a': 'Áp dụng cách bảo vệ dữ liệu cá nhân và quyền riêng tư.',
      '2.6.NC1b': 'Bảo vệ danh tính và tài khoản trực tuyến của bản thân.',
    },
    periodOutlines: [
      {
        periodNumber: 1,
        title: 'Nguy cơ trên mạng & bảo vệ dữ liệu cá nhân',
        focus: 'Lý thuyết',
        mainContents: ['Nhận diện lừa đảo, tin giả, bắt nạt mạng', 'Cách tự bảo vệ tài khoản & dữ liệu'],
        tasks: ['Đóng vai xử lí 3 tình huống thực tế', 'Chốt bộ quy tắc an toàn 5 bước'],
        deliverable: 'Phiếu giải pháp cho 3 tình huống an toàn mạng.',
      },
      {
        periodNumber: 2,
        title: 'Phần mềm độc hại & phòng chống',
        focus: 'Lý thuyết',
        mainContents: ['Virus, Worm, Trojan, Ransomware', 'Minh hoạ Windows Defender', 'Luyện tập'],
        tasks: ['So sánh cơ chế lây lan các loại mã độc', 'Quan sát GV quét thử thư mục', 'Làm câu hỏi củng cố'],
        deliverable: 'Bảng phân biệt mã độc và các thói quen phòng tránh.',
      },
    ],
    sampleQuestions: [
      {
        index: 1,
        type: 'Trắc nghiệm',
        prompt: 'Loại phần mềm độc hại nào nguỵ trang dưới dạng ứng dụng hoặc tệp hợp pháp để đánh lừa người dùng cài đặt?',
        options: ['A. Trojan', 'B. Firewall', 'C. Antivirus', 'D. Driver'],
        answerHint: 'Đáp án A.',
      },
      {
        index: 2,
        type: 'Trắc nghiệm',
        prompt: 'Khi phát hiện bị bắt nạt hoặc đe doạ qua mạng xã hội, hành động phù hợp nhất là gì?',
        options: [
          'A. Đáp trả lại bằng lời lẽ gay gắt hơn.',
          'B. Im lặng chịu đựng và giấu mọi người.',
          'C. Lưu lại bằng chứng, chặn/báo cáo tài khoản và chia sẻ với thầy cô, cha mẹ.',
          'D. Cung cấp thêm thông tin cá nhân để giải thích.',
        ],
        answerHint: 'Đáp án C.',
      },
    ],
    sampleExercises: [
      {
        index: 1,
        title: 'Kiểm tra & nâng cấp an toàn tài khoản học tập',
        prompt: 'Tự rà soát 1 tài khoản email/học tập của bản thân theo 4 tiêu chí: độ mạnh mật khẩu, xác thực 2 bước, email khôi phục và quyền truy cập ứng dụng bên thứ ba.',
        expectedResult: 'Bản tự đánh giá gồm 4 mục và kế hoạch khắc phục ngay nếu còn điểm yếu.',
        guidance: 'Không ghi mật khẩu thật vào giấy bài tập, chỉ ghi trạng thái Đạt / Cần cải thiện.',
      },
    ],
    applicationTask: 'Chạy quét nhanh (Quick Scan) bằng Windows Security trên máy tính cá nhân và cập nhật bản vá hệ điều hành.',
    keywords: ['an toan mang', 'virus', 'trojan', 'malware', 'ma doc', 'windows defender', 'bat nat mang', 'lua dao'],
  }),

  makeLesson({
    number: 10,
    title: 'Thực hành khai thác tài nguyên trên Internet',
    topicNumber: 2,
    topicCode: 'Chủ đề 2',
    topicName: 'Mạng máy tính và Internet',
    track: 'chung',
    printedPageStart: 50,
    printedPageEnd: 54,
    periods: 2,
    ltPeriods: 0,
    thPeriods: 2,
    teachingMode: 'practice',
    objectives: [
      'Sử dụng thành thạo công cụ dịch tự động văn bản/giọng nói (như Google Translate) hỗ trợ học ngoại ngữ.',
      'Tìm kiếm, khai thác hiệu quả các nguồn học liệu mở uy tín trên Internet (như igiaoduc.vn, Wikipedia, kho bài giảng số).',
      'Đánh giá, tổ chức lưu trữ và trích dẫn nguồn tài nguyên số thu thập được.',
    ],
    sections: ['Nhiệm vụ 1: Dùng phần mềm dịch tự động', 'Nhiệm vụ 2: Khai thác nguồn học liệu mở', 'Nhiệm vụ 3: Tổng hợp & trích dẫn nguồn'],
    warmupPrompt: 'Khi cần tìm một tài liệu học tập chuẩn xác để thuyết trình trước lớp, em thường gõ từ khoá như thế nào và ưu tiên những tên miền nào?',
    warmupProduct: 'HS nêu các tiêu chí chọn nguồn uy tín (.gov.vn, .edu.vn, kho học liệu chính thống).',
    knowledgeHighlights: [
      'Kết hợp từ khoá chính xác và cú pháp tìm kiếm nâng cao (ngoặc kép, filetype:pdf, site:.edu.vn).',
      'Công cụ dịch tự động hỗ trợ dịch văn bản, trang web, hình ảnh và giọng nói nhưng cần đọc kiểm chứng lại ngữ cảnh.',
      'Ghi rõ nguồn tác giả, tên trang và đường dẫn khi sử dụng học liệu mở.',
    ],
    practiceTasks: [
      'Thực hành 1: Dịch một đoạn tài liệu tiếng Anh ngắn về CNTT bằng Google Translate và hiệu đính lại câu chữ tự nhiên.',
      'Thực hành 2: Truy cập igiaoduc.vn hoặc kho học liệu mở tìm 2 tài liệu phục vụ bài học và lưu vào thư mục cá nhân.',
    ],
    equipmentDevices: ['Phòng máy tính kết nối Internet', 'Tai nghe/mic (nếu luyện dịch giọng nói)', 'Máy chiếu'],
    softwareTools: ['Trình duyệt web', 'Google Translate', 'Cổng học liệu mở igiaoduc.vn / Google Scholar'],
    nlsCodes: ['1.3.NC1a', '2.2.NC1a', '2.3.NC1b', '2.6.NC1c'],
    nlsNotes: {
      '1.3.NC1a': 'Tổ chức, lưu trữ tài liệu số khai thác từ Internet có cấu trúc rõ ràng.',
      '2.2.NC1a': 'Chia sẻ kết quả tìm kiếm học liệu mở cho nhóm qua công cụ số.',
      '2.3.NC1b': 'Khai thác dịch vụ số và học liệu cộng đồng để tự trang bị kiến thức.',
      '2.6.NC1c': 'Sử dụng dữ liệu và kết quả tạo ra từ công cụ dịch, kho học liệu số có kiểm chứng.',
    },
    periodOutlines: [
      {
        periodNumber: 1,
        title: 'Thực hành dịch tự động & tìm kiếm nâng cao',
        focus: 'Thực hành',
        mainContents: ['Thao tác Google Translate văn bản/giọng nói', 'Hiệu đính bản dịch', 'Tìm kiếm lọc theo loại tệp/tên miền'],
        tasks: ['HS thực hành trên máy tính', 'So sánh bản dịch máy và bản đã chỉnh sửa'],
        deliverable: '1 đoạn văn bản tiếng Anh đã dịch và hiệu đính hoàn chỉnh.',
      },
      {
        periodNumber: 2,
        title: 'Thực hành khai thác & trích dẫn học liệu mở',
        focus: 'Thực hành',
        mainContents: ['Khai thác igiaoduc.vn / kho học liệu số', 'Lưu trữ có tổ chức và ghi nguồn'],
        tasks: ['Tải/lưu 2 nguồn tài liệu chuẩn', 'Lập bảng tổng hợp kèm đường dẫn trích dẫn'],
        deliverable: 'Thư mục học liệu số cá nhân có ghi rõ nguồn gốc.',
      },
    ],
    sampleQuestions: [
      {
        index: 1,
        type: 'Tự luận ngắn',
        prompt: 'Vì sao không nên sao chép nguyên xi kết quả từ công cụ dịch tự động để nộp bài mà không đọc lại?',
        answerHint: 'Máy có thể dịch sát nghĩa từng từ hoặc sai thuật ngữ chuyên ngành, thiếu tự nhiên theo ngữ cảnh.',
      },
    ],
    sampleExercises: [
      {
        index: 1,
        title: 'Săn học liệu mở chuẩn xác',
        prompt: 'Tìm 2 học liệu mở (video hoặc PDF) về một chủ đề Tin học 10 trên trang có độ tin cậy cao, lưu đường dẫn và ghi nhận xét ngắn về tính hữu ích.',
        expectedResult: 'Danh sách 2 liên kết hợp lệ, ghi rõ tên tác giả/cơ quan phát hành và lý do tin cậy.',
        guidance: 'Ưu tiên tìm kiếm với bộ lọc site:edu.vn hoặc site:gov.vn hoặc igiaoduc.vn.',
      },
    ],
    applicationTask: 'Tạo bộ dấu trang (bookmark) sắp xếp theo môn học trên trình duyệt để tra cứu học liệu nhanh.',
    keywords: ['khai thac internet', 'hoc lieu mo', 'google translate', 'igiaoduc', 'thuc hanh'],
  }),

  // ===================== CHỦ ĐỀ 3 (Bài 11) =====================
  makeLesson({
    number: 11,
    title: 'Ứng xử trên môi trường số. Nghĩa vụ tôn trọng bản quyền',
    topicNumber: 3,
    topicCode: 'Chủ đề 3',
    topicName: 'Đạo đức, pháp luật và văn hoá trong môi trường số',
    track: 'chung',
    printedPageStart: 55,
    printedPageEnd: 62,
    periods: 2,
    ltPeriods: 2,
    thPeriods: 0,
    teachingMode: 'theory',
    objectives: [
      'Nêu được một số vấn đề pháp luật, đạo đức, văn hoá phát sinh khi giao tiếp qua mạng.',
      'Trình bày nội dung cơ bản của Luật CNTT, Luật An ninh mạng, NĐ 15/2020/NĐ-CP và Bộ quy tắc ứng xử trên MXH (QĐ 874/QĐ-BTTTT).',
      'Giải thích được nghĩa vụ tôn trọng bản quyền, lấy ví dụ vi phạm và cách chia sẻ thông tin an toàn, hợp pháp.',
    ],
    sections: ['1. Một số vấn đề đạo đức, pháp luật, văn hoá', '2. Quy định pháp lí trong môi trường số', '3. Nghĩa vụ tôn trọng bản quyền', '4. Chia sẻ thông tin có trách nhiệm'],
    warmupPrompt: 'Bạn A chụp lén khoảnh khắc xấu hổ của bạn B rồi đăng lên nhóm lớp kèm lời chế giễu. Hành vi này chỉ là "đùa vui" hay vi phạm quy tắc/pháp luật?',
    warmupProduct: 'HS nhận diện các hệ luỵ về danh dự, tâm lí và trách nhiệm pháp lí.',
    knowledgeHighlights: [
      'Ứng xử văn minh theo QĐ 874: tôn trọng, lành mạnh, an toàn bảo mật, trách nhiệm.',
      'Hành vi bị nghiêm cấm: phát tán tin giả, xúc phạm danh dự, xâm phạm đời tư, kích động bạo lực mạng (NĐ 15/2020/NĐ-CP).',
      'Quyền tác giả bảo vệ tác phẩm số (văn bản, ảnh, nhạc, phần mềm). Sử dụng hợp pháp cần xin phép hoặc trích dẫn đúng giấy phép (VD: Creative Commons).',
    ],
    practiceTasks: [
      'Hoạt động 1: Phân tích tính hợp pháp của 4 tình huống thực tế trên mạng xã hội.',
      'Hoạt động 2: Thảo luận nhóm về hậu quả vi phạm bản quyền phần mềm/hình ảnh/âm nhạc.',
    ],
    equipmentDevices: ['Máy chiếu / Tivi', 'Thẻ tình huống pháp lí', 'Phiếu nhóm'],
    softwareTools: ['Trình chiếu slides', 'Bảng khảo sát nhanh (Mentimeter/Google Forms)'],
    nlsCodes: ['4.1.NC1b', '4.3.NC1a', '4.3.NC1b'],
    nlsNotes: {
      '4.1.NC1b': 'Nhận thức rủi ro pháp lí và đạo đức khi giao tiếp, chia sẻ nội dung trên mạng.',
      '4.3.NC1a': 'Trình bày cách tránh tác hại đến sức khoẻ tinh thần do thông tin xấu độc, bắt nạt mạng.',
      '4.3.NC1b': 'Áp dụng biện pháp nâng cao tính an toàn và hợp pháp để bảo vệ bản thân và người khác.',
    },
    periodOutlines: [
      {
        periodNumber: 1,
        title: 'Ứng xử văn hoá & quy định pháp luật mạng',
        focus: 'Lý thuyết',
        mainContents: ['Các vấn đề đạo đức, văn hoá khi lên mạng', 'Luật CNTT, Luật An ninh mạng, NĐ 15/2020, QĐ 874'],
        tasks: ['Thảo luận tình huống chụp ảnh đăng MXH', 'Phân loại hành vi đúng/sai theo quy định'],
        deliverable: 'Phiếu đánh giá tính hợp pháp cho 4 tình huống.',
      },
      {
        periodNumber: 2,
        title: 'Tôn trọng bản quyền & chia sẻ có trách nhiệm',
        focus: 'Lý thuyết',
        mainContents: ['Khái niệm quyền tác giả', 'Ví dụ vi phạm & NĐ 131/2013', 'Cách chia sẻ thông tin an toàn'],
        tasks: ['Phân tích vụ việc dùng ảnh/nhạc không ghi nguồn', 'Xây dựng "Cam kết công dân số lớp 10"'],
        deliverable: '5 nguyên tắc chia sẻ thông tin có trách nhiệm của lớp.',
      },
    ],
    sampleQuestions: [
      {
        index: 1,
        type: 'Trắc nghiệm',
        prompt: 'Hành vi nào sau đây thể hiện tôn trọng bản quyền trong môi trường số?',
        options: [
          'A. Tải ảnh trên mạng xoá tên tác giả rồi đăng như của mình.',
          'B. Dùng phần mềm bẻ khoá (crack) thay vì phần mềm mã nguồn mở.',
          'C. Chọn tài nguyên có giấy phép chia sẻ miễn phí và ghi rõ nguồn tác giả.',
          'D. Quay lại màn hình phim chiếu rạp đăng lên mạng xã hội.',
        ],
        answerHint: 'Đáp án C.',
      },
      {
        index: 2,
        type: 'Tự luận ngắn',
        prompt: 'Trước khi nhấn nút "Chia sẻ" một thông tin nóng trên mạng xã hội, em cần tự kiểm tra 3 câu hỏi nào?',
        answerHint: 'Thông tin có nguồn chính thống không? Đã kiểm chứng sự thật chưa? Chia sẻ có gây tổn hại đến ai hay vi phạm pháp luật không?',
      },
    ],
    sampleExercises: [
      {
        index: 1,
        title: 'Xây dựng quy tắc ứng xử số của chi đoàn/lớp',
        prompt: 'Soạn thảo một bản "Bộ quy tắc ứng xử văn minh trên nhóm lớp" gồm 5 điều ngắn gọn, dễ nhớ và mang tính thực tiễn cao.',
        expectedResult: '5 điều quy tắc bao phủ cả lịch sự giao tiếp, kiểm chứng tin tức và tôn trọng hình ảnh cá nhân.',
        guidance: 'Tham khảo 4 quy tắc cốt lõi trong QĐ 874/QĐ-BTTTT nêu ở SGK.',
      },
    ],
    applicationTask: 'Ghi nhận lại 3 trang web cung cấp ảnh/nhạc miễn phí bản quyền để dùng cho các bài thuyết trình năm học.',
    keywords: ['ung xu', 'ban quyen', 'luat cntt', 'an ninh mang', 'quyen tac gia', 'dao duc', 'nd 15', 'qd 874'],
  }),

  // ===================== CHỦ ĐỀ 4 ICT (Bài 12–15) =====================
  makeLesson({
    number: 12,
    title: 'Phần mềm thiết kế đồ hoạ',
    topicNumber: 4,
    topicCode: 'Chủ đề 4',
    topicName: 'Ứng dụng tin học (Thiết kế đồ hoạ)',
    track: 'ICT',
    printedPageStart: 63,
    printedPageEnd: 68,
    periods: 2,
    ltPeriods: 1,
    thPeriods: 1,
    teachingMode: 'mixed',
    objectives: [
      'Phân biệt được đồ hoạ vector và đồ hoạ điểm (bitmap).',
      'Nhận diện giao diện và các công cụ vẽ hình cơ bản trong phần mềm Inkscape.',
      'Vẽ được hình đơn giản (như bông hoa, lá cờ Tổ quốc) và lưu tệp SVG đúng cách.',
    ],
    sections: ['1. Thiết kế đồ hoạ & phân biệt vector / bitmap', '2. Làm quen phần mềm Inkscape', '3. Thực hành vẽ hình khối cơ bản'],
    warmupPrompt: 'Quan sát hai biểu trưng (logo) giống hệt nhau khi phóng to 500%: một logo bị vỡ hạt, một logo vẫn sắc nét. Vì sao có sự khác biệt đó?',
    warmupProduct: 'HS nhận biết ưu thế phóng to không vỡ hình của đồ hoạ vector.',
    knowledgeHighlights: [
      'Đồ hoạ bitmap lưu theo lưới pixel (JPG, PNG); đồ hoạ vector lưu bằng phương trình toán học (SVG, AI).',
      'Inkscape là phần mềm đồ hoạ vector miễn phí, mã nguồn mở.',
      'Công cụ cơ bản: Select (F1), Rectangle (R), Circle/Ellipse (E), Star/Polygon (*), bảng màu nhanh.',
    ],
    practiceTasks: [
      'Thực hành: Mở Inkscape, vẽ Quốc kì Việt Nam (nền đỏ, ngôi sao vàng 5 cánh cân đối) và lưu tệp SVG.',
    ],
    equipmentDevices: ['Phòng máy tính cài sẵn Inkscape', 'Máy chiếu minh hoạ trực tiếp'],
    softwareTools: ['Inkscape (mã nguồn mở)'],
    nlsCodes: ['3.1.NC1a', '5.2.NC1a', '5.2.NC1b'],
    nlsNotes: {
      '3.1.NC1a': 'Tạo và chỉnh sửa nội dung đồ hoạ vector bằng các chức năng cơ bản của Inkscape.',
      '5.2.NC1a': 'Đánh giá nhu cầu thể hiện ý tưởng hình ảnh rõ nét, không vỡ hạt.',
      '5.2.NC1b': 'Áp dụng công cụ phần mềm đồ hoạ để tạo ra sản phẩm số hoàn chỉnh.',
    },
    periodOutlines: [
      {
        periodNumber: 1,
        title: 'Đồ hoạ vector vs bitmap & giao diện Inkscape',
        focus: 'Lý thuyết',
        mainContents: ['Khái niệm thiết kế đồ hoạ', 'So sánh vector vs bitmap', 'Các vùng giao diện & công cụ vẽ hình'],
        tasks: ['Quan sát GV phóng to ảnh PNG và SVG', 'Ghi nhớ phím tắt vẽ hình khối'],
        deliverable: 'Bảng so sánh 3 tiêu chí giữa vector và bitmap.',
      },
      {
        periodNumber: 2,
        title: 'Thực hành vẽ Quốc kì và hình khối trên Inkscape',
        focus: 'Thực hành',
        mainContents: ['Tạo tệp mới, chọn khổ trang', 'Vẽ hình chữ nhật, ngôi sao 5 cánh, tô màu', 'Sắp xếp căn giữa và lưu tệp SVG'],
        tasks: ['HS thực hành cá nhân/cặp trên máy', 'GV kiểm tra tỉ lệ và màu sắc chuẩn'],
        deliverable: 'Tệp QuocKi.svg đúng tỉ lệ 3:2, sắc nét.',
      },
    ],
    sampleQuestions: [
      {
        index: 1,
        type: 'Trắc nghiệm',
        prompt: 'Ưu điểm lớn nhất của ảnh đồ hoạ vector so với ảnh bitmap là gì?',
        options: [
          'A. Phù hợp nhất để chụp ảnh phong cảnh tự nhiên.',
          'B. Khi phóng to không bị vỡ hạt hay giảm chất lượng.',
          'C. Chỉ hiển thị được màu đen trắng.',
          'D. Không thể chèn chữ vào hình.',
        ],
        answerHint: 'Đáp án B.',
      },
    ],
    sampleExercises: [
      {
        index: 1,
        title: 'Vẽ biểu tượng bông hoa 5 cánh hoặc Quốc kì Việt Nam',
        prompt: 'Dùng công cụ hình chữ nhật, hình tròn/elip và ngôi sao trên Inkscape vẽ Quốc kì Việt Nam (tỉ lệ rộng:cao = 3:2) hoặc 1 bông hoa 5 cánh.',
        expectedResult: 'Tệp .svg có bố cục cân đối, đúng màu sắc và được căn chỉnh gọn gàng.',
        guidance: 'Giữ phím Ctrl khi kéo để tạo hình cân đối; dùng bảng Align and Distribute để căn giữa ngôi sao.',
      },
    ],
    applicationTask: 'Vẽ thêm một biểu tượng đơn giản (mặt trời, ngôi nhà hoặc icon thời tiết) bằng các hình khối có sẵn.',
    keywords: ['inkscape', 'thiet ke do hoa', 'vector', 'bitmap', 'svg', 'ict'],
  }),

  makeLesson({
    number: 13,
    title: 'Bổ sung các đối tượng đồ hoạ',
    topicNumber: 4,
    topicCode: 'Chủ đề 4',
    topicName: 'Ứng dụng tin học (Thiết kế đồ hoạ)',
    track: 'ICT',
    printedPageStart: 69,
    printedPageEnd: 74,
    periods: 2,
    ltPeriods: 1,
    thPeriods: 1,
    teachingMode: 'mixed',
    objectives: [
      'Điều chỉnh được màu nền (Fill), màu viền (Stroke), độ dày nét và tô chuyển sắc (Gradient) cho đối tượng.',
      'Thực hiện được các phép ghép hình (Path): Union, Difference, Intersection, Exclusion, Division, Cut Path.',
      'Vận dụng tạo ra các biểu tượng phức tạp từ hình khối đơn giản.',
    ],
    sections: ['1. Tô màu nền, màu viền (Fill and Stroke)', '2. Các phép ghép đối tượng (Path)', '3. Thực hành vẽ hình ghép'],
    warmupPrompt: 'Từ hai hình tròn chồng lên nhau, làm cách nào để tạo ra hình mặt trăng lưỡi liềm hoặc biểu tượng đám mây chỉ bằng một thao tác ghép?',
    warmupProduct: 'HS dự đoán ý tưởng lấy phần hiệu (Difference) hoặc hợp (Union).',
    knowledgeHighlights: [
      'Hộp thoại Fill and Stroke (Ctrl+Shift+F) quản lí màu tô, gradient, màu viền và kiểu nét.',
      'Thứ tự lớp (Z-order): Raise/Lower để đưa hình lên trên hoặc xuống dưới.',
      'Các phép Path cơ bản: Union (hợp), Difference (hiệu), Intersection (giao), Exclusion (loại trừ).',
    ],
    practiceTasks: [
      'Thực hành: Tạo icon đám mây/trái tim/mặt trăng khuyết bằng các phép Path và tô màu chuyển sắc Gradient.',
    ],
    equipmentDevices: ['Phòng máy tính cài Inkscape', 'Máy chiếu'],
    softwareTools: ['Inkscape'],
    nlsCodes: ['3.1.NC1a', '3.2.NC1a', '5.2.NC1a', '5.2.NC1b'],
    nlsNotes: {
      '3.1.NC1a': 'Tạo, chỉnh sửa màu sắc, viền và chuyển sắc cho đối tượng đồ hoạ.',
      '3.2.NC1a': 'Tích hợp, ghép nối nhiều hình đơn giản để tạo đối tượng đồ hoạ mới.',
      '5.2.NC1a': 'Xác định kiểu tô màu và phép ghép phù hợp ý tưởng thiết kế.',
      '5.2.NC1b': 'Áp dụng lệnh Fill/Stroke và Path để giải quyết bài toán tạo hình.',
    },
    periodOutlines: [
      {
        periodNumber: 1,
        title: 'Fill & Stroke và các phép ghép hình Path',
        focus: 'Lý thuyết',
        mainContents: ['Tùy chỉnh Fill, Stroke, Gradient', 'Ý nghĩa 6 phép ghép trong menu Path'],
        tasks: ['Quan sát bảng minh hoạ trước/sau mỗi phép ghép', 'Ghi nhớ quy tắc thứ tự lớp trên/dưới khi dùng Difference'],
        deliverable: 'Ghi chép ngắn công dụng từng phép Path.',
      },
      {
        periodNumber: 2,
        title: 'Thực hành thiết kế hình ghép & tô màu chuyển sắc',
        focus: 'Thực hành',
        mainContents: ['Vẽ trăng lưỡi liềm, đám mây hoặc bộ icon ứng dụng', 'Áp dụng Gradient mượt'],
        tasks: ['HS thực hành tạo 2 biểu tượng hoàn chỉnh', 'Nhận xét nhanh màu sắc và đường viền'],
        deliverable: 'Tệp .svg chứa 2 biểu tượng ghép sắc nét.',
      },
    ],
    sampleQuestions: [
      {
        index: 1,
        type: 'Trắc nghiệm',
        prompt: 'Trong Inkscape, muốn giữ lại phần giao nhau duy nhất của hai đối tượng chồng lên nhau, ta chọn lệnh nào trong menu Path?',
        options: ['A. Union', 'B. Difference', 'C. Intersection', 'D. Exclusion'],
        answerHint: 'Đáp án C.',
      },
    ],
    sampleExercises: [
      {
        index: 1,
        title: 'Thiết kế logo mặt trăng & ngôi sao chuyển sắc',
        prompt: 'Dùng phép Difference để tạo mặt trăng khuyết từ 2 hình tròn, ghép thêm các ngôi sao và tô màu nền Gradient bầu trời đêm.',
        expectedResult: 'Logo hài hoà màu sắc, đường cắt gọn không bị lệch.',
        guidance: 'Nhớ đặt hình tròn cắt ở lớp trên cùng rồi mới chọn Path → Difference.',
      },
    ],
    applicationTask: 'Tạo một bộ 3 biểu tượng thời tiết (nắng, mây, mưa) dùng chung bảng màu nhất quán.',
    keywords: ['fill', 'stroke', 'gradient', 'path', 'union', 'difference', 'inkscape', 'ict'],
  }),

  makeLesson({
    number: 14,
    title: 'Làm việc với đối tượng đường và văn bản',
    topicNumber: 4,
    topicCode: 'Chủ đề 4',
    topicName: 'Ứng dụng tin học (Thiết kế đồ hoạ)',
    track: 'ICT',
    printedPageStart: 75,
    printedPageEnd: 81,
    periods: 2,
    ltPeriods: 1,
    thPeriods: 1,
    teachingMode: 'mixed',
    objectives: [
      'Biết sử dụng công cụ Pen/Bezier vẽ đường thẳng, đường cong và chỉnh sửa các điểm neo (node trơn, node góc).',
      'Tạo, định dạng đối tượng văn bản và đặt chữ chạy theo đường cong (Put on Path).',
      'Phối hợp được đối tượng đường và văn bản trong sản phẩm thiết kế logo/biểu ngữ.',
    ],
    sections: ['1. Đối tượng đường & điểm neo (Node)', '2. Công cụ vẽ đường cong (Bezier/Pen)', '3. Văn bản & Put on Path'],
    warmupPrompt: 'Làm thế nào để uốn dòng chữ “CLB Tin học THPT” chạy vòng theo viền tròn của một huy hiệu?',
    warmupProduct: 'HS nhận ra cần có cả đối tượng đường tròn (path) và đối tượng văn bản (text).',
    knowledgeHighlights: [
      'Công cụ Edit paths by nodes (N) giúp kéo sửa điểm neo và tay nắm tiếp tuyến.',
      'Phân biệt nút góc (Corner) tạo khúc gấp và nút trơn (Smooth) tạo đường cong mượt.',
      'Menu Text → Put on Path giúp gắn chữ uốn lượn theo đường vẽ bất kì.',
    ],
    practiceTasks: [
      'Thực hành: Thiết kế 1 huy hiệu/logo tròn có chữ chạy dọc viền tròn bằng Put on Path và hoạ tiết vẽ tay bằng Bezier.',
    ],
    equipmentDevices: ['Phòng máy tính cài Inkscape', 'Máy chiếu'],
    softwareTools: ['Inkscape'],
    nlsCodes: ['3.1.NC1a', '3.2.NC1a', '5.2.NC1a', '5.2.NC1b'],
    nlsNotes: {
      '3.1.NC1a': 'Tạo và biên tập hình vẽ tự do kết hợp định dạng văn bản.',
      '3.2.NC1a': 'Chỉnh sửa điểm neo và kết hợp chữ với đường cong tạo huy hiệu/logo hoàn chỉnh.',
      '5.2.NC1a': 'Đánh giá bố cục chữ và hình cân đối cho sản phẩm truyền thông.',
      '5.2.NC1b': 'Áp dụng công cụ Bezier, Node và Text trong Inkscape giải quyết bài toán thiết kế.',
    },
    periodOutlines: [
      {
        periodNumber: 1,
        title: 'Đối tượng đường (Path/Node) & văn bản',
        focus: 'Lý thuyết',
        mainContents: ['Chỉnh điểm neo (corner/smooth)', 'Vẽ đường cong Bezier', 'Tạo chữ & Put on Path'],
        tasks: ['Quan sát GV thao tác uốn cong chữ theo hình tròn', 'Ghi chú phím tắt B (Bezier), N (Node), T (Text)'],
        deliverable: 'Ghi chép ngắn quy trình tạo chữ cong trên Inkscape.',
      },
      {
        periodNumber: 2,
        title: 'Thực hành thiết kế huy hiệu / nhãn dán',
        focus: 'Thực hành',
        mainContents: ['Vẽ hoạ tiết lá cây/ngọn sóng bằng Pen', 'Gắn văn bản uốn cong theo viền tròn'],
        tasks: ['HS thiết kế logo CLB học thuật của lớp', 'Chỉnh phông chữ tiếng Việt không lỗi dấu'],
        deliverable: 'Tệp .svg huy hiệu CLB có chữ chạy theo đường cong.',
      },
    ],
    sampleQuestions: [
      {
        index: 1,
        type: 'Trắc nghiệm',
        prompt: 'Để đặt một dòng chữ uốn cong chạy dọc theo đường tròn trong Inkscape, ta dùng lệnh nào?',
        options: ['A. Path → Union', 'B. Text → Put on Path', 'C. Object → Group', 'D. File → Export'],
        answerHint: 'Đáp án B.',
      },
    ],
    sampleExercises: [
      {
        index: 1,
        title: 'Thiết kế logo tròn cho CLB của trường',
        prompt: 'Thiết kế một logo tròn cho CLB Tin học/Sách/Âm nhạc gồm: 1 hình trung tâm vẽ bằng Bezier hoặc Path và tên CLB uốn cong quanh viền.',
        expectedResult: 'Logo sắc nét, chữ tiếng Việt rõ ràng dễ đọc, phối 2–3 màu chủ đạo hài hoà.',
        guidance: 'Chọn cả đối tượng văn bản và đường tròn bằng Shift + Click, sau đó vào Text → Put on Path.',
      },
    ],
    applicationTask: 'Xuất sản phẩm logo sang định dạng PNG nền trong suốt để có thể chèn vào slide thuyết trình.',
    keywords: ['bezier', 'pen', 'node', 'put on path', 'van ban', 'text', 'inkscape', 'ict'],
  }),

  makeLesson({
    number: 15,
    title: 'Hoàn thiện hình ảnh đồ hoạ',
    topicNumber: 4,
    topicCode: 'Chủ đề 4',
    topicName: 'Ứng dụng tin học (Thiết kế đồ hoạ)',
    track: 'ICT',
    printedPageStart: 82,
    printedPageEnd: 85,
    periods: 2,
    ltPeriods: 0,
    thPeriods: 2,
    teachingMode: 'practice',
    objectives: [
      'Phân tích và triển khai hoàn chỉnh một yêu cầu thiết kế thực tế (tờ rơi/poster Hội sách hoặc tuyên truyền).',
      'Kết hợp thành thạo hình khối, phép ghép, đường cong, văn bản và căn chỉnh bố cục (Align/Group).',
      'Xuất được sản phẩm cuối cùng ở định dạng PNG chất lượng cao sẵn sàng chia sẻ/in ấn.',
    ],
    sections: ['Nhiệm vụ: Thiết kế tờ rơi / poster truyền thông', 'Bước 1: Phác thảo bố cục & bảng màu', 'Bước 2: Thiết kế trên Inkscape', 'Bước 3: Xuất ảnh PNG & báo cáo'],
    warmupPrompt: 'Một tấm poster/tờ rơi đẹp và dễ đọc cần đảm bảo 3 yếu tố nào trước khi bắt tay mở phần mềm?',
    warmupProduct: 'Thông điệp chính rõ ràng, phân cấp cỡ chữ hợp lí, bảng màu 2–3 tông đồng nhất.',
    knowledgeHighlights: [
      'Quy trình thiết kế: Xác định mục tiêu → Phác thảo giấy → Dựng đối tượng trên Inkscape → Tinh chỉnh & căn lề → Xuất PNG.',
      'Chức năng Export PNG Image (Ctrl+Shift+E) cho phép chọn vùng xuất (Page/Selection) và độ phân giải DPI.',
    ],
    practiceTasks: [
      'Thực hành dự án nhỏ: Thiết kế tờ rơi "Hội sách Hà Nội" (hoặc poster "Chia sẻ thông tin có trách nhiệm") và xuất file PNG.',
    ],
    equipmentDevices: ['Phòng máy tính cài Inkscape', 'Giấy A4 phác thảo, máy chiếu trình chiếu sản phẩm'],
    softwareTools: ['Inkscape', 'Padlet/Google Drive nộp sản phẩm nhóm'],
    nlsCodes: ['3.1.NC1a', '3.2.NC1a', '5.2.NC1a', '5.2.NC1b'],
    nlsNotes: {
      '3.1.NC1a': 'Tạo lập hoàn chỉnh sản phẩm đồ hoạ số ở định dạng SVG và PNG.',
      '3.2.NC1a': 'Tinh chỉnh, tích hợp hình ảnh, đường và chữ thành sản phẩm truyền thông thống nhất.',
      '5.2.NC1a': 'Tự đánh giá mức độ đáp ứng yêu cầu truyền thông của sản phẩm thiết kế.',
      '5.2.NC1b': 'Vận dụng thành thạo công cụ Inkscape biến ý tưởng trên giấy thành sản phẩm số.',
    },
    periodOutlines: [
      {
        periodNumber: 1,
        title: 'Phác thảo bố cục & dựng khung poster trên Inkscape',
        focus: 'Thực hành',
        mainContents: ['Phân tích yêu cầu tờ rơi/poster', 'Phác thảo giấy & chọn bảng màu', 'Dựng nền, hình minh hoạ và tiêu đề'],
        tasks: ['HS làm việc theo nhóm 2–3 em', 'GV góp ý nhanh bố cục giữa giờ'],
        deliverable: 'Bản nháp .svg có đủ nền, hình chủ đạo và tiêu đề.',
      },
      {
        periodNumber: 2,
        title: 'Hoàn thiện, xuất PNG & trưng bày đánh giá',
        focus: 'Thực hành',
        mainContents: ['Tinh chỉnh văn bản, căn lề Align/Group', 'Export PNG độ phân giải rõ nét', 'Chấm chéo theo tiêu chí'],
        tasks: ['Các nhóm nộp file PNG', 'Trình bày 1 phút/nhóm và bình chọn sản phẩm tốt nhất'],
        deliverable: 'File Poster.svg + Poster.png hoàn chỉnh và phiếu tự đánh giá.',
      },
    ],
    sampleQuestions: [
      {
        index: 1,
        type: 'Tự luận ngắn',
        prompt: 'Vì sao khi gửi poster lên mạng xã hội hoặc chèn vào báo cáo nên xuất ra PNG thay vì chỉ gửi tệp SVG?',
        answerHint: 'PNG hiển thị đồng nhất trên mọi thiết bị không cần cài Inkscape và tránh lỗi thiếu phông chữ.',
      },
    ],
    sampleExercises: [
      {
        index: 1,
        title: 'Dự án thiết kế tờ rơi/poster hoàn chỉnh',
        prompt: 'Thiết kế 1 tờ rơi "Hội sách" hoặc poster "Nghĩ kĩ trước khi chia sẻ trên mạng" đủ tiêu đề, thông điệp ngắn, thông tin thời gian/địa điểm và xuất PNG.',
        expectedResult: 'Bộ sản phẩm gồm 1 tệp gốc .svg và 1 tệp ảnh .png rõ nét, bố cục sạch đẹp.',
        guidance: 'Lưu song song bản SVG để chỉnh sửa về sau; đặt DPI tối thiểu 150–300 khi xuất PNG.',
      },
    ],
    applicationTask: 'Ghi chú rút kinh nghiệm sau khi nhận góp ý từ bạn bè và xuất bản phiên bản cải tiến của poster.',
    keywords: ['hoan thien do hoa', 'to roi', 'poster', 'export png', 'hoi sach', 'inkscape', 'ict'],
  }),

  // ===================== CHỦ ĐỀ 5 PYTHON (Bài 16–32) =====================
  makeLesson({
    number: 16,
    title: 'Ngôn ngữ lập trình bậc cao và Python',
    topicNumber: 5,
    topicCode: 'Chủ đề 5',
    topicName: 'Giải quyết vấn đề với sự trợ giúp của máy tính',
    track: 'chung',
    printedPageStart: 86,
    printedPageEnd: 90,
    periods: 2,
    ltPeriods: 1,
    thPeriods: 1,
    teachingMode: 'mixed',
    objectives: [
      'Biết khái niệm ngôn ngữ lập trình bậc cao và ưu điểm của ngôn ngữ Python.',
      'Phân biệt được hai chế độ làm việc trong Python IDLE: chế độ gõ lệnh trực tiếp (Interactive) và chế độ soạn thảo chương trình (Script).',
      'Viết, lưu và chạy được chương trình Python đầu tiên hiển thị kết quả tính toán và dòng chữ đơn giản.',
    ],
    sections: ['1. Ngôn ngữ lập trình bậc cao', '2. Môi trường lập trình Python (IDLE)', '3. Thực hành chạy lệnh và tệp chương trình đầu tiên'],
    warmupPrompt: 'So với việc viết dãy bit 0 và 1 cho máy tính hiểu, tại sao con người lại phát minh ra ngôn ngữ lập trình gần giống tiếng Anh và toán học?',
    warmupProduct: 'HS nêu lợi ích dễ đọc, dễ viết, ít sai sót của ngôn ngữ bậc cao.',
    knowledgeHighlights: [
      'Ngôn ngữ bậc cao gần với ngôn ngữ tự nhiên, cần trình biên dịch hoặc thông dịch chuyển thành mã máy.',
      'Python có cú pháp ngắn gọn, dễ học, dùng rộng rãi trong web, khoa học dữ liệu và AI.',
      'Python có 2 chế độ: Shell (gõ từng lệnh thấy ngay kết quả) và Editor/Script (lưu tệp .py, nhấn F5 để chạy).',
    ],
    practiceTasks: [
      'Thực hành: Mở Python IDLE, thực hiện tính biểu thức số học ở Shell và tạo tệp hello.py in lời chào.',
    ],
    equipmentDevices: ['Phòng máy tính cài Python 3 & IDLE', 'Máy chiếu'],
    softwareTools: ['Python 3 (IDLE) hoặc trình biên dịch Python trực tuyến'],
    nlsCodes: ['3.4.NC1a'],
    nlsNotes: {
      '3.4.NC1a': 'Tự thao tác trong môi trường lập trình Python để viết và chạy các chỉ dẫn đơn giản cho máy tính.',
    },
    periodOutlines: [
      {
        periodNumber: 1,
        title: 'Ngôn ngữ bậc cao & làm quen Python',
        focus: 'Lý thuyết',
        mainContents: ['Ngôn ngữ máy vs ngôn ngữ bậc cao', 'Đặc điểm Python', 'Chế độ Shell vs Script trong IDLE'],
        tasks: ['Quan sát GV chạy lệnh đầu tiên', 'Phân biệt dấu nhắc >>> và cửa sổ soạn thảo'],
        deliverable: 'Ghi chép ngắn quy trình tạo – lưu – chạy chương trình .py.',
      },
      {
        periodNumber: 2,
        title: 'Thực hành viết và chạy chương trình đầu tiên',
        focus: 'Thực hành',
        mainContents: ['Thử phép tính +, -, *, /, //, %, ** ở Shell', 'Soạn và chạy tệp chao_mung.py'],
        tasks: ['HS thực hành cá nhân trên máy', 'In ra màn hình tên lớp và kết quả phép tính'],
        deliverable: 'Tệp chao_mung.py chạy không lỗi.',
      },
    ],
    sampleQuestions: [
      {
        index: 1,
        type: 'Trắc nghiệm',
        prompt: 'Phím tắt nào trong cửa sổ soạn thảo (Editor) của Python IDLE dùng để lưu và chạy chương trình?',
        options: ['A. F1', 'B. F2', 'C. F5', 'D. F12'],
        answerHint: 'Đáp án C.',
      },
      {
        index: 2,
        type: 'Trắc nghiệm',
        prompt: 'Tệp chương trình Python thường có phần mở rộng là gì?',
        options: ['A. .txt', 'B. .py', 'C. .doc', 'D. .html'],
        answerHint: 'Đáp án B.',
      },
    ],
    sampleExercises: [
      {
        index: 1,
        title: 'Chương trình giới thiệu bản thân',
        prompt: 'Viết tệp gioi_thieu.py dùng lệnh print() hiển thị họ tên, lớp, sở thích và kết quả phép tính 2025 - namSinh.',
        expectedResult: 'Chương trình in ra 4 dòng thông tin rõ ràng khi nhấn F5.',
        guidance: 'Mở IDLE → File → New File → gõ lệnh print("...") → lưu tên gioi_thieu.py → nhấn F5.',
      },
    ],
    applicationTask: 'Tính diện tích hình chữ nhật dài 12,5 m, rộng 8 m bằng lệnh trong Python Shell.',
    keywords: ['python', 'idle', 'ngon ngu bac cao', 'print', 'shell', 'script', 'thong dich'],
  }),

  makeLesson({
    number: 17,
    title: 'Biến và lệnh gán',
    topicNumber: 5,
    topicCode: 'Chủ đề 5',
    topicName: 'Giải quyết vấn đề với sự trợ giúp của máy tính',
    track: 'chung',
    printedPageStart: 91,
    printedPageEnd: 96,
    periods: 2,
    ltPeriods: 1,
    thPeriods: 1,
    teachingMode: 'mixed',
    objectives: [
      'Hiểu được khái niệm biến và vai trò của biến trong lưu trữ dữ liệu khi lập trình.',
      'Biết cách viết lệnh gán đơn giản, gán đồng thời và các phép toán cơ bản trong Python.',
      'Nắm vững quy tắc đặt tên biến hợp lệ và phân biệt được từ khoá (keyword) trong Python.',
    ],
    sections: ['1. Biến và lệnh gán', '2. Các phép toán trên kiểu dữ liệu số & xâu', '3. Từ khoá và quy tắc đặt tên biến', '4. Thực hành tính toán với biến'],
    warmupPrompt: 'Nếu muốn tính chu vi và diện tích nhiều hình chữ nhật khác nhau mà không phải gõ đi gõ lại số đo ở từng công thức, ta nên lưu các số đo đó bằng cách nào?',
    warmupProduct: 'HS hình dung nhu cầu dùng tên đại diện (biến) để lưu giữ và tái sử dụng giá trị.',
    knowledgeHighlights: [
      'Lệnh gán có cú pháp: <biến> = <giá trị / biểu thức>. Giá trị biến thay đổi được khi thực hiện lệnh gán mới.',
      'Có thể gán đồng thời nhiều biến: a, b = 3, 5 hoặc hoán đổi nhanh: a, b = b, a.',
      'Quy tắc đặt tên biến: chỉ gồm chữ cái (không dấu), chữ số, dấu gạch dưới (_); không bắt đầu bằng số; phân biệt chữ hoa/thường; không trùng từ khoá (if, for, class, True...).',
      'Thứ tự ưu tiên phép toán: ngoặc () → luỹ thừa ** → nhân chia *, /, //, % → cộng trừ +, -.',
    ],
    practiceTasks: [
      'Thực hành 1: Viết chương trình tính chu vi, diện tích hình tròn với biến r và pi.',
      'Thực hành 2: Viết chương trình đổi số giây cho trước sang giờ, phút, giây bằng // và %.',
    ],
    equipmentDevices: ['Phòng máy tính cài Python 3 (IDLE)', 'Máy chiếu', 'Phiếu học tập tìm tên biến hợp lệ'],
    softwareTools: ['Python 3 (IDLE)'],
    nlsCodes: ['3.4.NC1a'],
    nlsNotes: {
      '3.4.NC1a': 'Tự thao tác sử dụng biến và lệnh gán trong Python để máy tính lưu trữ và xử lí dữ liệu.',
    },
    periodOutlines: [
      {
        periodNumber: 1,
        title: 'Biến, lệnh gán, phép toán & quy tắc đặt tên',
        focus: 'Lý thuyết',
        mainContents: ['Cú pháp lệnh gán và gán đồng thời', 'Các phép toán số học (/, //, %, **)', 'Từ khoá & quy tắc đặt tên biến'],
        tasks: ['Phân biệt dấu = trong Python vs Toán học', 'Trò chơi phân loại 8 tên biến hợp lệ/không hợp lệ', 'Truy vết giá trị biến qua 3 dòng lệnh'],
        deliverable: 'Phiếu quy tắc đặt tên biến và kết quả truy vết đúng.',
      },
      {
        periodNumber: 2,
        title: 'Thực hành bài toán dùng biến trên Python',
        focus: 'Thực hành',
        mainContents: ['Tính diện tích/chu vi dùng biến', 'Tách giờ/phút/giây bằng // và %', 'Hoán đổi giá trị 2 biến'],
        tasks: ['HS code và chạy thử 2 bài thực hành', 'Thử thay giá trị biến đầu vào kiểm chứng', 'Chữa lỗi cú pháp nhanh'],
        deliverable: 'Tệp .py chạy đúng với ít nhất 2 bộ số liệu thử.',
      },
    ],
    sampleQuestions: [
      {
        index: 1,
        type: 'Trắc nghiệm',
        prompt: 'Trong Python, tên biến nào sau đây là KHÔNG hợp lệ?',
        options: ['A. diem_toan', 'B. Lop10A1', 'C. 10a_diem', 'D. _tong'],
        answerHint: 'Đáp án C (tên biến không được bắt đầu bằng chữ số).',
      },
      {
        index: 2,
        type: 'Trắc nghiệm',
        prompt: 'Sau khi thực hiện x = 10; y = 3; print(x // y, x % y), kết quả in ra màn hình là gì?',
        options: ['A. 3.33 1', 'B. 3 1', 'C. 1 3', 'D. 3 0'],
        answerHint: 'Đáp án B (10 chia nguyên 3 được 3, dư 1).',
      },
      {
        index: 3,
        type: 'Tự luận ngắn',
        prompt: 'Giải thích vì sao lệnh a = a + 1 vô lí trong Toán học nhưng lại hoàn toàn hợp lệ trong Python?',
        answerHint: 'Trong Python, "=" là phép gán: tính giá trị mới bên phải (a+1) rồi lưu đè lại vào biến a.',
      },
    ],
    sampleExercises: [
      {
        index: 1,
        title: 'Tính chu vi và diện tích hình tròn',
        prompt: 'Khai báo biến pi = 3.14 và r = 5.5. Tính và in ra chu vi (2*pi*r) và diện tích (pi*r**2) hình tròn.',
        expectedResult: 'Chu vi = 34.54 và diện tích = 94.985.',
        guidance: 'Lưu kết quả vào biến cv, dt rồi dùng print() hiển thị kèm nhãn rõ ràng.',
      },
      {
        index: 2,
        title: 'Quy đổi tổng số giây sang giờ – phút – giây',
        prompt: 'Cho biến tong_giay = 3725. Dùng phép chia nguyên // và chia lấy dư % để tính số giờ, phút, giây tương ứng.',
        expectedResult: '1 giờ 2 phút 5 giây.',
        guidance: 'gio = tong_giay // 3600; phut = (tong_giay % 3600) // 60; giay = tong_giay % 60.',
      },
    ],
    applicationTask: 'Viết chương trình tính tiền điện sinh hoạt đơn giản từ số điện đầu kì, cuối kì và đơn giá cho trước.',
    keywords: ['bien', 'lenh gan', 'tu khoa', 'keyword', 'dat ten bien', 'phep toan', 'bai 17', 'python'],
  }),

  makeLesson({
    number: 18,
    title: 'Các lệnh vào ra đơn giản',
    topicNumber: 5,
    topicCode: 'Chủ đề 5',
    topicName: 'Giải quyết vấn đề với sự trợ giúp của máy tính',
    track: 'chung',
    printedPageStart: 97,
    printedPageEnd: 100,
    periods: 2,
    ltPeriods: 1,
    thPeriods: 1,
    teachingMode: 'mixed',
    objectives: [
      'Sử dụng được lệnh input() để nhập dữ liệu từ bàn phím và print() để đưa dữ liệu ra màn hình.',
      'Phân biệt các kiểu dữ liệu cơ bản (int, float, str, bool) và dùng được hàm type().',
      'Chuyển đổi kiểu dữ liệu bằng int(), float(), str() khi tính toán.',
    ],
    sections: ['1. Các lệnh vào ra (input, print)', '2. Kiểu dữ liệu cơ bản và hàm chuyển đổi (int, float, str)', '3. Thực hành tương tác người dùng'],
    warmupPrompt: 'Nếu cứ sửa mã nguồn mỗi lần muốn tính cho một số mới thì rất bất tiện. Có cách nào để chương trình hỏi người dùng nhập số ngay khi đang chạy không?',
    warmupProduct: 'HS thấy vai trò của lệnh nhập dữ liệu input() và xuất print().',
    knowledgeHighlights: [
      'input("Lời nhắc: ") luôn trả về dữ liệu kiểu xâu kí tự (str).',
      'Cần ép kiểu int(input(...)) cho số nguyên hoặc float(input(...)) cho số thực trước khi tính toán.',
      'Hàm type(x) cho biết kiểu dữ liệu của biến x; print() có thể in nhiều giá trị cách nhau bởi dấu phẩy.',
    ],
    practiceTasks: [
      'Thực hành: Viết chương trình nhập họ tên, điểm Toán – Văn – Anh rồi in điểm trung bình.',
    ],
    equipmentDevices: ['Phòng máy tính cài Python 3 (IDLE)', 'Máy chiếu'],
    softwareTools: ['Python 3 (IDLE)'],
    nlsCodes: ['3.4.NC1a'],
    nlsNotes: {
      '3.4.NC1a': 'Sử dụng lệnh vào/ra và chuyển đổi kiểu dữ liệu để chương trình tương tác trực tiếp với người dùng.',
    },
    periodOutlines: [
      {
        periodNumber: 1,
        title: 'Lệnh input(), print() và ép kiểu dữ liệu',
        focus: 'Lý thuyết',
        mainContents: ['Cú pháp input() và print()', 'Các kiểu int, float, str, bool', 'Ép kiểu int(), float(), str()'],
        tasks: ['Quan sát lỗi "12" + "34" = "1234" khi quên ép kiểu', 'Chốt cách dùng int(input(...))'],
        deliverable: 'Ghi chú phân biệt 4 kiểu dữ liệu và mẫu nhập số chuẩn.',
      },
      {
        periodNumber: 2,
        title: 'Thực hành chương trình tương tác nhập – xuất',
        focus: 'Thực hành',
        mainContents: ['Nhập tên & năm sinh tính tuổi', 'Nhập 3 điểm môn học tính TB'],
        tasks: ['HS code, nhập thử số nguyên/số thực và kiểm tra kết quả', 'Sửa lỗi ValueError nếu nhập sai định dạng'],
        deliverable: 'Tệp .py chạy đúng với dữ liệu bàn phím.',
      },
    ],
    sampleQuestions: [
      {
        index: 1,
        type: 'Trắc nghiệm',
        prompt: 'Kết quả của đoạn lệnh: a = input(); b = input(); print(a + b) khi người dùng nhập lần lượt 5 và 7 là:',
        options: ['A. 12', 'B. 57', 'C. 5 7', 'D. Lỗi cú pháp'],
        answerHint: 'Đáp án B (input() luôn trả về kiểu xâu str nên + là nối xâu).',
      },
    ],
    sampleExercises: [
      {
        index: 1,
        title: 'Tính điểm trung bình 3 môn học',
        prompt: 'Nhập họ tên, điểm Toán, Ngữ văn và Tiếng Anh từ bàn phím. In lời chào và điểm trung bình làm tròn 2 chữ số thập phân.',
        expectedResult: 'In đúng họ tên và giá trị TB (VD: 8.33).',
        guidance: 'Dùng float(input(...)) cho điểm và round(tb, 2) khi hiển thị.',
      },
    ],
    applicationTask: 'Viết chương trình tính chỉ số BMI khi người dùng nhập chiều cao (m) và cân nặng (kg).',
    keywords: ['input', 'print', 'vao ra', 'int', 'float', 'str', 'type', 'ep kieu', 'python'],
  }),

  makeLesson({
    number: 19,
    title: 'Câu lệnh rẽ nhánh if',
    topicNumber: 5,
    topicCode: 'Chủ đề 5',
    topicName: 'Giải quyết vấn đề với sự trợ giúp của máy tính',
    track: 'chung',
    printedPageStart: 101,
    printedPageEnd: 104,
    periods: 2,
    ltPeriods: 1,
    thPeriods: 1,
    teachingMode: 'mixed',
    objectives: [
      'Hiểu cú pháp và nguyên tắc hoạt động của câu lệnh rẽ nhánh if và if...else trong Python.',
      'Biết viết đúng biểu thức điều kiện với toán tử so sánh (==, !=, <, <=, >, >=) và lôgic (and, or, not).',
      'Vận dụng cấu trúc rẽ nhánh giải các bài toán phân loại, kiểm tra tính chất số.',
    ],
    sections: ['1. Biểu thức lôgic & toán tử so sánh', '2. Câu lệnh if (dạng thiếu) và if...else (dạng đủ)', '3. Thực hành bài toán rẽ nhánh'],
    warmupPrompt: 'Khi làm bài kiểm tra đạt từ 5.0 điểm trở lên thì in "Đạt", ngược lại in "Cần cố gắng". Làm sao diễn tả quyết định này cho máy tính?',
    warmupProduct: 'Sơ đồ rẽ nhánh 2 hướng Đúng/Sai đơn giản.',
    knowledgeHighlights: [
      'Cú pháp Python dùng dấu hai chấm (:) và lùi đầu dòng (indentation) 4 khoảng trắng cho khối lệnh.',
      'Phân biệt dấu = (gán) và dấu == (so sánh bằng).',
      'Có thể mở rộng nhiều nhánh bằng elif khi cần phân loại từ 3 mức trở lên.',
    ],
    practiceTasks: [
      'Thực hành: Kiểm tra số chẵn/lẻ, kiểm tra năm nhuận và tính tiền vé có giảm giá theo độ tuổi.',
    ],
    equipmentDevices: ['Phòng máy tính cài Python 3', 'Máy chiếu'],
    softwareTools: ['Python 3 (IDLE)'],
    nlsCodes: ['3.4.NC1a'],
    nlsNotes: {
      '3.4.NC1a': 'Sử dụng câu lệnh rẽ nhánh if để máy tính tự đưa ra quyết định xử lí các bài toán có điều kiện.',
    },
    periodOutlines: [
      {
        periodNumber: 1,
        title: 'Biểu thức điều kiện & cấu trúc if / if...else',
        focus: 'Lý thuyết',
        mainContents: ['Toán tử so sánh & lôgic', 'Cú pháp if, if...else, quy tắc thụt lề'],
        tasks: ['Đọc hiểu sơ đồ khối rẽ nhánh', 'Phát hiện lỗi thiếu dấu : hoặc sai thụt lề'],
        deliverable: 'Phiếu đọc hiểu kết quả 3 đoạn code if.',
      },
      {
        periodNumber: 2,
        title: 'Thực hành bài toán rẽ nhánh Python',
        focus: 'Thực hành',
        mainContents: ['Kiểm tra chẵn/lẻ, số dương/âm', 'Kiểm tra năm nhuận & xếp loại học lực'],
        tasks: ['HS code và thử đủ cả nhánh Đúng lẫn nhánh Sai', 'Chữa bài mẫu trước lớp'],
        deliverable: '2 tệp chương trình .py vượt qua các bộ test biên.',
      },
    ],
    sampleQuestions: [
      {
        index: 1,
        type: 'Trắc nghiệm',
        prompt: 'Trong Python, để kiểm tra hai biến a và b có bằng nhau hay không ta viết biểu thức nào?',
        options: ['A. a = b', 'B. a == b', 'C. a := b', 'D. a != b'],
        answerHint: 'Đáp án B.',
      },
    ],
    sampleExercises: [
      {
        index: 1,
        title: 'Kiểm tra năm nhuận',
        prompt: 'Nhập một năm dương lịch n. Kiểm tra và thông báo n có phải năm nhuận hay không (chia hết cho 400, hoặc chia hết cho 4 nhưng không chia hết cho 100).',
        expectedResult: 'Thử đúng với 2024 (nhuận), 1900 (không nhuận), 2000 (nhuận).',
        guidance: 'Điều kiện: (n % 400 == 0) or (n % 4 == 0 and n % 100 != 0).',
      },
    ],
    applicationTask: 'Viết chương trình tính tiền điện theo 2 bậc (50 kWh đầu giá thấp, phần vượt giá cao hơn).',
    keywords: ['if', 'else', 'elif', 're nhanh', 'dieu kien', 'so sanh', 'python'],
  }),

  makeLesson({
    number: 20,
    title: 'Câu lệnh lặp for',
    topicNumber: 5,
    topicCode: 'Chủ đề 5',
    topicName: 'Giải quyết vấn đề với sự trợ giúp của máy tính',
    track: 'chung',
    printedPageStart: 105,
    printedPageEnd: 107,
    periods: 2,
    ltPeriods: 1,
    thPeriods: 1,
    teachingMode: 'mixed',
    objectives: [
      'Hiểu ý nghĩa hàm range(stop), range(start, stop), range(start, stop, step).',
      'Viết được câu lệnh lặp với số lần biết trước for...in range() trong Python.',
      'Vận dụng vòng lặp for tính tổng, đếm số thoả điều kiện và in dãy số.',
    ],
    sections: ['1. Hàm range()', '2. Câu lệnh lặp for với số lần biết trước', '3. Thực hành tính tổng & đếm'],
    warmupPrompt: 'Nếu cần in bảng cửu chương 7 hoặc cộng tất cả các số từ 1 đến 100, ta có thể làm ngắn gọn mà không gõ 100 dòng lệnh không?',
    warmupProduct: 'HS nhận biết nhu cầu lặp lại thao tác với số lần biết trước.',
    knowledgeHighlights: [
      'range(n) sinh dãy số nguyên từ 0 đến n - 1 (không bao gồm n).',
      'Cú pháp: for i in range(...): <khối lệnh thụt lề>.',
      'Mẫu bài toán quen thuộc: biến tích luỹ s = 0 (tính tổng), biến đếm count = 0 (đếm).',
    ],
    practiceTasks: [
      'Thực hành: Tính tổng 1 + 2 + ... + n, đếm số ước dương của n và in bảng cửu chương.',
    ],
    equipmentDevices: ['Phòng máy tính cài Python 3', 'Máy chiếu'],
    softwareTools: ['Python 3 (IDLE)'],
    nlsCodes: ['3.4.NC1a'],
    nlsNotes: {
      '3.4.NC1a': 'Điều khiển máy tính tự động thực hiện các tác vụ lặp lại bằng vòng lặp for.',
    },
    periodOutlines: [
      {
        periodNumber: 1,
        title: 'Hàm range() và cú pháp vòng lặp for',
        focus: 'Lý thuyết',
        mainContents: ['Cách sinh dãy của range()', 'Cú pháp for & theo dõi biến chạy'],
        tasks: ['Lập bảng truy vết vòng lặp for i in range(1, 6)', 'Tránh nhầm lẫn cận trên bị bỏ qua'],
        deliverable: 'Phiếu truy vết giá trị biến i và tổng s.',
      },
      {
        periodNumber: 2,
        title: 'Thực hành bài toán tính tổng, đếm với for',
        focus: 'Thực hành',
        mainContents: ['Tính tổng S = 1 + ... + n', 'Liệt kê & đếm ước dương của n'],
        tasks: ['HS code và kiểm tra với n = 6, 10, 12', 'Mở rộng in bảng cửu chương'],
        deliverable: 'Chương trình .py chạy chính xác với nhiều giá trị n.',
      },
    ],
    sampleQuestions: [
      {
        index: 1,
        type: 'Trắc nghiệm',
        prompt: 'Hàm range(2, 10, 2) trong Python tạo ra dãy các số nào?',
        options: ['A. 2, 4, 6, 8, 10', 'B. 2, 4, 6, 8', 'C. 2, 3, 4, 5, 6, 7, 8, 9', 'D. 0, 2, 4, 6, 8'],
        answerHint: 'Đáp án B (không bao gồm giá trị dừng 10).',
      },
    ],
    sampleExercises: [
      {
        index: 1,
        title: 'Tính tổng các số chẵn từ 1 đến n',
        prompt: 'Nhập số nguyên dương n. Dùng vòng lặp for tính và in tổng tất cả các số nguyên chẵn trong đoạn [1, n].',
        expectedResult: 'Với n = 10, kết quả là 30 (2+4+6+8+10).',
        guidance: 'Khởi tạo s = 0, duyệt range(2, n + 1, 2) hoặc kiểm tra i % 2 == 0.',
      },
    ],
    applicationTask: 'In ra màn hình bảng cửu chương của số k do người dùng nhập vào.',
    keywords: ['for', 'range', 'vong lap', 'lap biet truoc', 'tinh tong', 'python'],
  }),

  makeLesson({
    number: 21,
    title: 'Câu lệnh lặp while',
    topicNumber: 5,
    topicCode: 'Chủ đề 5',
    topicName: 'Giải quyết vấn đề với sự trợ giúp của máy tính',
    track: 'chung',
    printedPageStart: 108,
    printedPageEnd: 110,
    periods: 2,
    ltPeriods: 1,
    thPeriods: 1,
    teachingMode: 'mixed',
    objectives: [
      'Hiểu cú pháp và nguyên lí hoạt động của vòng lặp với số lần chưa biết trước while.',
      'Phân biệt được khi nào nên dùng for và khi nào nên dùng while.',
      'Tránh được lỗi vòng lặp vô hạn bằng cách cập nhật đúng điều kiện dừng.',
    ],
    sections: ['1. Câu lệnh lặp while', '2. Vòng lặp vô hạn & cách phòng tránh', '3. So sánh for và while'],
    warmupPrompt: 'Em gửi tiết kiệm 1 triệu đồng lãi 6%/năm và muốn biết sau bao nhiêu năm số tiền vượt mốc 2 triệu. Em có biết trước chính xác số lần lặp không?',
    warmupProduct: 'HS nhận ra cần vòng lặp chạy đến khi thoả điều kiện dừng.',
    knowledgeHighlights: [
      'Cú pháp: while <điều kiện>: <khối lệnh>. Kiểm tra điều kiện trước mỗi lần lặp.',
      'Phải thay đổi biến liên quan đến điều kiện bên trong thân vòng lặp để tránh lặp vô hạn (dừng bằng Ctrl+C).',
    ],
    practiceTasks: [
      'Thực hành: Tìm số tự nhiên n nhỏ nhất sao cho 1+2+...+n > M; kiểm tra nhập mật khẩu đúng.',
    ],
    equipmentDevices: ['Phòng máy tính cài Python 3', 'Máy chiếu'],
    softwareTools: ['Python 3 (IDLE)'],
    nlsCodes: ['3.4.NC1a'],
    nlsNotes: {
      '3.4.NC1a': 'Giải quyết bài toán có số bước lặp không cố định bằng vòng lặp điều kiện while.',
    },
    periodOutlines: [
      {
        periodNumber: 1,
        title: 'Vòng lặp while & phòng tránh lặp vô hạn',
        focus: 'Lý thuyết',
        mainContents: ['Cú pháp while', 'Truy vết điều kiện dừng', 'So sánh for vs while'],
        tasks: ['Chọn for hay while cho 4 bài toán ngắn', 'Phân tích 1 ví dụ lặp vô hạn'],
        deliverable: 'Bảng phân biệt khi nào dùng for / while.',
      },
      {
        periodNumber: 2,
        title: 'Thực hành bài toán lặp có điều kiện',
        focus: 'Thực hành',
        mainContents: ['Tìm k nhỏ nhất để tổng vượt M', 'Tính UCLN (thuật toán Euclid) hoặc đếm chữ số'],
        tasks: ['HS code và kiểm thử biên', 'GV hướng dẫn dừng chương trình khi bị treo lặp'],
        deliverable: 'Tệp .py sử dụng while đúng logic.',
      },
    ],
    sampleQuestions: [
      {
        index: 1,
        type: 'Trắc nghiệm',
        prompt: 'Khi nào lập trình viên nên ưu tiên chọn vòng lặp while thay vì vòng lặp for?',
        options: [
          'A. Khi đã biết chính xác số lần lặp trước khi chạy.',
          'B. Khi chưa biết trước số lần lặp và chỉ lặp theo điều kiện đúng/sai.',
          'C. Khi chỉ muốn in 1 dòng chữ duy nhất.',
          'D. Khi không muốn kiểm tra điều kiện.',
        ],
        answerHint: 'Đáp án B.',
      },
    ],
    sampleExercises: [
      {
        index: 1,
        title: 'Tìm số chữ số của một số nguyên dương',
        prompt: 'Nhập số nguyên dương n. Dùng vòng lặp while đếm xem n có bao nhiêu chữ số.',
        expectedResult: 'Với n = 2025, in ra 4 chữ số.',
        guidance: 'Mỗi vòng lặp thực hiện n = n // 10 và tăng biến đếm lên 1 khi n > 0.',
      },
    ],
    applicationTask: 'Viết chương trình tính số năm tối thiểu để tiền tiết kiệm tăng gấp đôi với lãi suất nhập vào.',
    keywords: ['while', 'vong lap', 'dieu kien', 'lap vo han', 'python'],
  }),

  makeLesson({
    number: 22,
    title: 'Kiểu dữ liệu danh sách',
    topicNumber: 5,
    topicCode: 'Chủ đề 5',
    topicName: 'Giải quyết vấn đề với sự trợ giúp của máy tính',
    track: 'chung',
    printedPageStart: 111,
    printedPageEnd: 114,
    periods: 2,
    ltPeriods: 1,
    thPeriods: 1,
    teachingMode: 'mixed',
    objectives: [
      'Hiểu được cách khởi tạo và truy cập phần tử của kiểu dữ liệu danh sách (list) qua chỉ số.',
      'Sử dụng được hàm len(), vòng lặp for duyệt danh sách và một số lệnh cơ bản (append, in).',
      'Vận dụng list để lưu trữ và xử lí một dãy nhiều giá trị cùng lúc.',
    ],
    sections: ['1. Khái niệm & khởi tạo danh sách (list)', '2. Chỉ số & duyệt phần tử danh sách', '3. Một số thao tác cơ bản: len(), append(), in'],
    warmupPrompt: 'Nếu phải lưu điểm kiểm tra của cả lớp 40 học sinh, chẳng lẽ ta đặt 40 biến diem1, diem2... diem40? Có kiểu dữ liệu nào gom cả 40 điểm vào 1 biến không?',
    warmupProduct: 'HS hình dung nhu cầu dùng danh sách có thứ tự để quản lí tập dữ liệu.',
    knowledgeHighlights: [
      'Danh sách viết trong dấu ngoặc vuông [...], các phần tử phân cách bởi dấu phẩy.',
      'Chỉ số bắt đầu từ 0 (và chỉ số âm từ -1 ở cuối danh sách).',
      'len(ds) trả về số phần tử; ds.append(x) thêm x vào cuối; toán tử in kiểm tra tồn tại.',
    ],
    practiceTasks: [
      'Thực hành: Nhập danh sách điểm/nhiệt độ, tìm giá trị lớn nhất và tính trung bình bằng vòng lặp.',
    ],
    equipmentDevices: ['Phòng máy tính cài Python 3', 'Máy chiếu'],
    softwareTools: ['Python 3 (IDLE)'],
    nlsCodes: ['3.4.NC1a'],
    nlsNotes: {
      '3.4.NC1a': 'Tổ chức và xử lí một tập hợp dữ liệu thực tế bằng kiểu dữ liệu danh sách (list).',
    },
    periodOutlines: [
      {
        periodNumber: 1,
        title: 'Khởi tạo, chỉ số & duyệt list',
        focus: 'Lý thuyết',
        mainContents: ['Cú pháp khởi tạo list', 'Chỉ số 0..n-1 và chỉ số âm', 'Duyệt bằng for x in list và len()'],
        tasks: ['Minh hoạ dãy hộp đánh số 0, 1, 2...', 'Truy xuất sửa giá trị 1 phần tử'],
        deliverable: 'Phiếu truy xuất chỉ số danh sách đúng.',
      },
      {
        periodNumber: 2,
        title: 'Thực hành nhập và xử lí dãy số bằng list',
        focus: 'Thực hành',
        mainContents: ['Dùng append() xây dựng danh sách', 'Tính tổng, trung bình và tìm Max'],
        tasks: ['HS code bài toán thống kê dãy nhiệt độ 7 ngày', 'Thử thêm phần tử mới'],
        deliverable: 'Tệp .py quản lí và thống kê dãy dữ liệu.',
      },
    ],
    sampleQuestions: [
      {
        index: 1,
        type: 'Trắc nghiệm',
        prompt: 'Cho danh sách A = [10, 20, 30, 40]. Giá trị của A[2] + len(A) là gì?',
        options: ['A. 24', 'B. 34', 'C. 33', 'D. 44'],
        answerHint: 'Đáp án B (A[2] = 30 và len(A) = 4 → 34).',
      },
    ],
    sampleExercises: [
      {
        index: 1,
        title: 'Thống kê điểm kiểm tra lớp học',
        prompt: 'Tạo danh sách diem = [7.5, 8.0, 9.2, 6.5, 8.5, 5.0]. Tính điểm trung bình và đếm xem có bao nhiêu điểm ≥ 8.0.',
        expectedResult: 'TB ≈ 7.45 và có 3 điểm ≥ 8.0.',
        guidance: 'Duyệt từng phần tử d trong diem để cộng tổng và tăng biến đếm nếu d >= 8.0.',
      },
    ],
    applicationTask: 'Xây dựng danh sách tên 5 bạn trong tổ và in ra theo thứ tự kèm số thứ tự 1, 2, 3...',
    keywords: ['list', 'danh sach', 'chi so', 'len', 'append', 'duyet danh sach', 'python'],
  }),

  makeLesson({
    number: 23,
    title: 'Một số lệnh làm việc với dữ liệu danh sách',
    topicNumber: 5,
    topicCode: 'Chủ đề 5',
    topicName: 'Giải quyết vấn đề với sự trợ giúp của máy tính',
    track: 'chung',
    printedPageStart: 115,
    printedPageEnd: 118,
    periods: 3,
    ltPeriods: 1,
    thPeriods: 2,
    teachingMode: 'mixed',
    objectives: [
      'Biết sử dụng các phương thức thông dụng trên list: append(), insert(), remove(), pop(), clear(), sort(), reverse().',
      'Thao tác được phép cắt danh sách (slicing) và kiểm tra phần tử bằng in.',
      'Vận dụng giải các bài toán lọc, chèn, xoá và sắp xếp danh sách thực tế.',
    ],
    sections: ['1. Thêm và xoá phần tử (append, insert, remove, pop, del, clear)', '2. Tìm kiếm, sắp xếp & cắt danh sách', '3. Thực hành xử lí danh sách'],
    warmupPrompt: 'Trong danh sách đăng kí tiết mục văn nghệ, nếu có 1 bạn xin rút, 1 bạn muốn đổi thứ tự và cần sắp xếp theo bảng chữ cái thì ta thao tác ra sao?',
    warmupProduct: 'HS thấy nhu cầu thêm/xoá/chèn/sắp xếp động trên list.',
    knowledgeHighlights: [
      'Thêm: append(x) cuối danh sách, insert(i, x) tại vị trí i.',
      'Xoá: remove(x) theo giá trị đầu tiên, pop(i) theo chỉ số, clear() xoá sạch.',
      'Khác: sort() sắp xếp tăng dần, list[a:b] lấy danh sách con từ a đến b-1.',
    ],
    practiceTasks: [
      'Thực hành 1: Lọc số dương/âm, số chẵn/lẻ từ danh sách ban đầu.',
      'Thực hành 2: Xoá tất cả phần tử trùng giá trị k và chèn dữ liệu mới giữ nguyên thứ tự.',
    ],
    equipmentDevices: ['Phòng máy tính cài Python 3', 'Máy chiếu'],
    softwareTools: ['Python 3 (IDLE)'],
    nlsCodes: ['3.4.NC1a'],
    nlsNotes: {
      '3.4.NC1a': 'Thao tác thuần thục các lệnh xử lí tập dữ liệu danh sách giải quyết bài toán quản lí nhỏ.',
    },
    periodOutlines: [
      {
        periodNumber: 1,
        title: 'Các phương thức thêm, xoá, tìm & cắt list',
        focus: 'Lý thuyết',
        mainContents: ['append, insert, remove, pop, clear', 'sort(), reverse(), slicing'],
        tasks: ['Thử nghiệm nhanh từng phương thức trên Python Shell', 'Phân biệt remove(giá trị) vs pop(chỉ số)'],
        deliverable: 'Bảng tóm tắt cú pháp & tác dụng các phương thức list.',
      },
      {
        periodNumber: 2,
        title: 'Thực hành lọc và chỉnh sửa danh sách',
        focus: 'Thực hành',
        mainContents: ['Nhập dãy số', 'Tạo danh sách con số lẻ/số dương', 'Xoá phần tử thoả điều kiện'],
        tasks: ['HS thực hành bài toán lọc dữ liệu', 'Kiểm tra kết quả với bộ test có số âm/số 0'],
        deliverable: 'Tệp .py lọc và chỉnh sửa danh sách chính xác.',
      },
      {
        periodNumber: 3,
        title: 'Thực hành nâng cao & sắp xếp danh sách',
        focus: 'Thực hành',
        mainContents: ['Chèn phần tử vào vị trí đúng', 'Sắp xếp danh sách tên/điểm'],
        tasks: ['Hoàn thiện bài tập quản lí danh sách học sinh', 'Trình bày mã nguồn và nhận xét'],
        deliverable: 'Chương trình nhỏ quản lí danh sách lớp/sản phẩm.',
      },
    ],
    sampleQuestions: [
      {
        index: 1,
        type: 'Trắc nghiệm',
        prompt: 'Phương thức nào dùng để xoá phần tử tại chỉ số i (mặc định phần tử cuối) trong danh sách A?',
        options: ['A. A.remove(i)', 'B. A.pop(i)', 'C. A.insert(i)', 'D. A.clear(i)'],
        answerHint: 'Đáp án B.',
      },
    ],
    sampleExercises: [
      {
        index: 1,
        title: 'Quản lí danh sách điểm thi',
        prompt: 'Cho list điểm A. Thực hiện: thêm 1 điểm 9.5 vào cuối, xoá điểm thấp nhất khỏi danh sách, sắp xếp tăng dần và in kết quả.',
        expectedResult: 'Danh sách đã bỏ 1 phần tử nhỏ nhất và được sắp tăng dần.',
        guidance: 'Dùng A.append(9.5), A.remove(min(A)) và A.sort().',
      },
    ],
    applicationTask: 'Tạo danh sách các đầu sách yêu thích của nhóm và viết menu đơn giản thêm/xoá/xem sách.',
    keywords: ['insert', 'remove', 'pop', 'clear', 'sort', 'slicing', 'danh sach', 'python'],
  }),

  makeLesson({
    number: 24,
    title: 'Xâu kí tự',
    topicNumber: 5,
    topicCode: 'Chủ đề 5',
    topicName: 'Giải quyết vấn đề với sự trợ giúp của máy tính',
    track: 'chung',
    printedPageStart: 119,
    printedPageEnd: 122,
    periods: 2,
    ltPeriods: 1,
    thPeriods: 1,
    teachingMode: 'mixed',
    objectives: [
      'Hiểu bản chất xâu kí tự (str) là dãy bất biến (immutable) các kí tự có chỉ số.',
      'Truy cập kí tự qua chỉ số, dùng len(), ghép xâu (+), lặp xâu (*), kiểm tra xâu con (in).',
      'Duyệt được từng kí tự trong xâu để xử lí văn bản đơn giản.',
    ],
    sections: ['1. Xâu kí tự & tính bất biến', '2. Phép toán trên xâu (+, *, in, len)', '3. Duyệt xâu kí tự'],
    warmupPrompt: 'Khi người dùng nhập họ tên “Nguyen Van An”, làm sao máy tính lấy được kí tự đầu tiên hoặc đếm xem có bao nhiêu chữ cái "n"?',
    warmupProduct: 'HS nhận ra có thể đánh số chỉ số từng kí tự giống danh sách.',
    knowledgeHighlights: [
      'Xâu kí tự đặt trong cặp dấu nháy đơn \'...\' hoặc nháy kép "...".',
      'Khác với list, xâu là kiểu bất biến — không gán trực tiếp s[0] = "A" được.',
      'Toán tử in kiểm tra xâu con (VD: "an" in "Lan" → True).',
    ],
    practiceTasks: [
      'Thực hành: Đếm số chữ số trong xâu, đảo ngược xâu và kiểm tra xâu đối xứng (palindrome).',
    ],
    equipmentDevices: ['Phòng máy tính cài Python 3', 'Máy chiếu'],
    softwareTools: ['Python 3 (IDLE)'],
    nlsCodes: ['3.4.NC1a'],
    nlsNotes: {
      '3.4.NC1a': 'Sử dụng kiểu dữ liệu xâu để máy tính phân tích và xử lí dữ liệu văn bản.',
    },
    periodOutlines: [
      {
        periodNumber: 1,
        title: 'Khái niệm xâu, tính bất biến & phép toán xâu',
        focus: 'Lý thuyết',
        mainContents: ['Chỉ số xâu, len()', 'Tính bất biến của str', 'Phép nối +, lặp *, kiểm tra in'],
        tasks: ['Thử s[0] = "X" để chứng minh lỗi bất biến', 'Dùng vòng lặp duyệt từng kí tự'],
        deliverable: 'Phiếu truy xuất kí tự và xâu con.',
      },
      {
        periodNumber: 2,
        title: 'Thực hành duyệt và kiểm tra xâu kí tự',
        focus: 'Thực hành',
        mainContents: ['Đếm kí tự chỉ định', 'In đảo ngược xâu & kiểm tra đối xứng'],
        tasks: ['HS code và thử với "madam", "abccba", "tin hoc"', 'Chữa lỗi không phân biệt hoa/thường'],
        deliverable: 'Tệp .py xử lí văn bản chạy đúng.',
      },
    ],
    sampleQuestions: [
      {
        index: 1,
        type: 'Trắc nghiệm',
        prompt: 'Phát biểu nào sau đây là ĐÚNG về kiểu xâu kí tự (str) trong Python?',
        options: [
          'A. Có thể sửa trực tiếp 1 kí tự bằng s[0] = "Z".',
          'B. Xâu là kiểu dữ liệu bất biến (không sửa trực tiếp từng phần tử).',
          'C. Không thể dùng vòng lặp for để duyệt xâu.',
          'D. Không dùng được hàm len() với xâu.',
        ],
        answerHint: 'Đáp án B.',
      },
    ],
    sampleExercises: [
      {
        index: 1,
        title: 'Đếm số lượng chữ số trong một xâu bất kì',
        prompt: 'Nhập vào một xâu s bất kì (ví dụ "Tin học 10 - Nam 2025"). Đếm và in ra có bao nhiêu kí tự chữ số trong s.',
        expectedResult: 'In ra 6 (các kí tự 1, 0, 2, 0, 2, 5).',
        guidance: 'Duyệt ch trong s, kiểm tra "0" <= ch <= "9" hoặc ch.isdigit().',
      },
    ],
    applicationTask: 'Kiểm tra một từ có phải xâu đối xứng (đọc xuôi hay ngược đều giống nhau) hay không.',
    keywords: ['xau ki tu', 'str', 'string', 'bat bien', 'immutable', 'in', 'python'],
  }),

  makeLesson({
    number: 25,
    title: 'Một số lệnh làm việc với xâu kí tự',
    topicNumber: 5,
    topicCode: 'Chủ đề 5',
    topicName: 'Giải quyết vấn đề với sự trợ giúp của máy tính',
    track: 'chung',
    printedPageStart: 123,
    printedPageEnd: 126,
    periods: 3,
    ltPeriods: 1,
    thPeriods: 2,
    teachingMode: 'mixed',
    objectives: [
      'Sử dụng thành thạo các lệnh xử lí xâu: find(), split(), join(), replace(), strip(), upper(), lower(), count().',
      'Vận dụng tách họ – tên, chuẩn hoá xâu văn bản và chuyển đổi qua lại giữa xâu và danh sách.',
      'Giải quyết được các bài toán xử lí dữ liệu văn bản thực tế.',
    ],
    sections: ['1. Tìm kiếm & thay thế (find, count, replace)', '2. Tách và ghép xâu (split, join)', '3. Chuẩn hoá chữ hoa/thường & khoảng trắng'],
    warmupPrompt: 'Cho xâu họ tên nhập ẩu "  nguyen   van   AN  ". Làm sao để máy tự xoá khoảng trắng thừa và viết hoa đẹp thành "Nguyen Van An"?',
    warmupProduct: 'HS nhận ra cần tách từ (split), đổi kiểu chữ và nối lại (join).',
    knowledgeHighlights: [
      'find(sub) trả về vị trí đầu tiên tìm thấy hoặc -1 nếu không có.',
      'split() tách xâu thành danh sách các từ; " ".join(ds) nối danh sách thành xâu.',
      'strip() cắt khoảng trắng đầu/cuối; replace(a, b) thay thế; lower()/upper()/title() đổi kiểu chữ.',
    ],
    practiceTasks: [
      'Thực hành 1: Tách và in riêng Họ, Tên đệm và Tên của một học sinh.',
      'Thực hành 2: Chuẩn hoá đoạn văn bản và thay thế từ khoá theo yêu cầu.',
    ],
    equipmentDevices: ['Phòng máy tính cài Python 3', 'Máy chiếu'],
    softwareTools: ['Python 3 (IDLE)'],
    nlsCodes: ['3.4.NC1a'],
    nlsNotes: {
      '3.4.NC1a': 'Khai thác các lệnh xử lí xâu chuyên dụng để chuẩn hoá và phân tích dữ liệu văn bản.',
    },
    periodOutlines: [
      {
        periodNumber: 1,
        title: 'Các lệnh tìm kiếm, tách, ghép, thay thế xâu',
        focus: 'Lý thuyết',
        mainContents: ['find, count, replace', 'split, join', 'strip, lower, upper, title'],
        tasks: ['Thực nghiệm nhanh các lệnh trên Python Shell', 'Minh hoạ split() → join()'],
        deliverable: 'Bảng tra nhanh 8 lệnh xử lí xâu phổ biến.',
      },
      {
        periodNumber: 2,
        title: 'Thực hành chuẩn hoá họ tên & đếm từ',
        focus: 'Thực hành',
        mainContents: ['Tách Họ – Đệm – Tên', 'Xoá khoảng trắng thừa và viết hoa chữ cái đầu'],
        tasks: ['HS code xử lí các trường hợp tên 2 từ, 3 từ, 4 từ'],
        deliverable: 'Chương trình chuẩn hoá tên chạy đúng.',
      },
      {
        periodNumber: 3,
        title: 'Thực hành xử lí văn bản & đổi định dạng ngày tháng',
        focus: 'Thực hành',
        mainContents: ['Nhập chuỗi ngày "dd/mm/yyyy" đổi sang lời văn', 'Đếm tần suất 1 từ khoá'],
        tasks: ['Hoàn thiện 2 bài tập', 'Chấm chéo mã nguồn theo nhóm đôi'],
        deliverable: 'Tệp .py tổng hợp xử lí văn bản.',
      },
    ],
    sampleQuestions: [
      {
        index: 1,
        type: 'Trắc nghiệm',
        prompt: 'Kết quả của "a,b,c".split(",") trong Python là gì?',
        options: ['A. "abc"', 'B. ["a", "b", "c"]', 'C. ("a,b,c")', 'D. 3'],
        answerHint: 'Đáp án B.',
      },
    ],
    sampleExercises: [
      {
        index: 1,
        title: 'Chuẩn hoá họ tên người dùng nhập vào',
        prompt: 'Nhập xâu họ tên có thể chứa nhiều dấu cách thừa và chữ hoa/thường lộn xộn. In ra họ tên đã chuẩn hoá và tách riêng phần Tên.',
        expectedResult: 'Ví dụ "  tRaN   mInH   aN  " → "Tran Minh An" và Tên: "An".',
        guidance: 'ds = s.split(); chuan = " ".join(ds).title(); ten = ds[-1].title().',
      },
    ],
    applicationTask: 'Nhập 1 dãy các số nguyên cách nhau bởi dấu phẩy trên 1 dòng và tính tổng bằng split() + int().',
    keywords: ['find', 'split', 'join', 'replace', 'strip', 'upper', 'lower', 'xau', 'python'],
  }),

  makeLesson({
    number: 26,
    title: 'Hàm trong Python',
    topicNumber: 5,
    topicCode: 'Chủ đề 5',
    topicName: 'Giải quyết vấn đề với sự trợ giúp của máy tính',
    track: 'chung',
    printedPageStart: 127,
    printedPageEnd: 130,
    periods: 2,
    ltPeriods: 1,
    thPeriods: 1,
    teachingMode: 'mixed',
    objectives: [
      'Hiểu ý nghĩa của việc chia chương trình thành các hàm (chương trình con) dễ đọc, tái sử dụng.',
      'Biết cú pháp định nghĩa hàm bằng def và trả về giá trị bằng return.',
      'Biết gọi hàm tự định nghĩa và sử dụng một số hàm thư viện chuẩn (như math).',
    ],
    sections: ['1. Thiết lập hàm (def)', '2. Lệnh return & lời gọi hàm', '3. Hàm có sẵn và thư viện math'],
    warmupPrompt: 'Khi một chương trình lớn phải lặp lại đoạn code kiểm tra số nguyên tố ở 5 chỗ khác nhau, ta nên làm gì để code gọn gàng và dễ sửa?',
    warmupProduct: 'HS nhận ra lợi ích đóng gói đoạn lệnh thành hàm dùng lại.',
    knowledgeHighlights: [
      'Cú pháp: def ten_ham(tham_so): <thân hàm> [return <giá trị>].',
      'Hàm không có return trả về giá trị None.',
      'Dùng hàm thư viện chuẩn bằng import math (math.sqrt, math.gcd, math.pi...).',
    ],
    practiceTasks: [
      'Thực hành: Viết hàm kiểm tra số nguyên tố và gọi hàm in tất cả số nguyên tố ≤ n.',
    ],
    equipmentDevices: ['Phòng máy tính cài Python 3', 'Máy chiếu'],
    softwareTools: ['Python 3 (IDLE)'],
    nlsCodes: ['3.4.NC1a'],
    nlsNotes: {
      '3.4.NC1a': 'Tổ chức giải quyết vấn đề có cấu trúc bằng hàm tự định nghĩa và hàm trong thư viện chuẩn.',
    },
    periodOutlines: [
      {
        periodNumber: 1,
        title: 'Định nghĩa hàm, return & thư viện chuẩn',
        focus: 'Lý thuyết',
        mainContents: ['Cú pháp def & lời gọi hàm', 'Phân biệt hàm có return vs chỉ print', 'Thư viện math'],
        tasks: ['Quan sát chuyển đoạn code dài thành hàm gọn', 'Thử gọi hàm sqrt(), gcd()'],
        deliverable: 'Ghi chép cú pháp hàm và 3 ví dụ hàm có sẵn.',
      },
      {
        periodNumber: 2,
        title: 'Thực hành viết hàm & gọi lại nhiều lần',
        focus: 'Thực hành',
        mainContents: ['Viết hàm tinh_dt_tam_giac(a,b,c)', 'Viết hàm la_nguyen_to(k)'],
        tasks: ['HS code và kiểm thử hàm với nhiều bộ đối số', 'Sửa lỗi quên return'],
        deliverable: 'Tệp .py có ít nhất 2 hàm rõ ràng.',
      },
    ],
    sampleQuestions: [
      {
        index: 1,
        type: 'Trắc nghiệm',
        prompt: 'Từ khoá nào trong Python dùng để bắt đầu định nghĩa một hàm mới?',
        options: ['A. function', 'B. def', 'C. func', 'D. return'],
        answerHint: 'Đáp án B.',
      },
    ],
    sampleExercises: [
      {
        index: 1,
        title: 'Hàm kiểm tra số nguyên tố',
        prompt: 'Xây dựng hàm la_snt(n) trả về True nếu n là số nguyên tố, ngược lại trả về False. Dùng hàm này in mọi số nguyên tố nhỏ hơn 100.',
        expectedResult: 'In đúng dãy 25 số nguyên tố từ 2 đến 97.',
        guidance: 'Nếu n < 2 trả False; duyệt i từ 2 đến int(n**0.5) kiểm tra chia hết.',
      },
    ],
    applicationTask: 'Viết hàm dùng công thức Heron (với math.sqrt) để tính diện tích tam giác khi biết 3 cạnh.',
    keywords: ['ham', 'def', 'return', 'math', 'chuong trinh con', 'function', 'python'],
  }),

  makeLesson({
    number: 27,
    title: 'Tham số của hàm',
    topicNumber: 5,
    topicCode: 'Chủ đề 5',
    topicName: 'Giải quyết vấn đề với sự trợ giúp của máy tính',
    track: 'chung',
    printedPageStart: 131,
    printedPageEnd: 135,
    periods: 3,
    ltPeriods: 1,
    thPeriods: 2,
    teachingMode: 'mixed',
    objectives: [
      'Phân biệt được tham số (parameter — lúc định nghĩa) và đối số (argument — lúc gọi hàm).',
      'Viết được hàm có nhiều tham số và giá trị mặc định cho tham số.',
      'Vận dụng thiết kế hàm linh hoạt giải quyết nhiều biến thể của cùng một bài toán.',
    ],
    sections: ['1. Tham số và đối số của hàm', '2. Truyền đối số theo vị trí & tên', '3. Tham số có giá trị mặc định'],
    warmupPrompt: 'So sánh hai hàm ve_hinh() luôn chỉ vẽ vuông cạnh 5 và ve_hinh(n) vẽ được vuông mọi kích thước n. Hàm nào linh hoạt hơn?',
    warmupProduct: 'HS hiểu giá trị của tham số hoá để tái sử dụng mã nguồn.',
    knowledgeHighlights: [
      'Tham số xuất hiện trong dòng def ten_ham(p1, p2); đối số là giá trị thực truyền vào lúc gọi ten_ham(3, 5).',
      'Số lượng đối số bắt buộc phải khớp số tham số (trừ khi có giá trị mặc định).',
    ],
    practiceTasks: [
      'Thực hành: Viết hàm tính lãi suất, hàm sắp xếp/tìm kiếm nhận tham số là list và tuỳ chọn chiều sắp xếp.',
    ],
    equipmentDevices: ['Phòng máy tính cài Python 3', 'Máy chiếu'],
    softwareTools: ['Python 3 (IDLE)'],
    nlsCodes: ['3.4.NC1a'],
    nlsNotes: {
      '3.4.NC1a': 'Sử dụng tham số hàm linh hoạt để xây dựng chương trình con giải quyết đa dạng nhiệm vụ.',
    },
    periodOutlines: [
      {
        periodNumber: 1,
        title: 'Tham số, đối số & cách truyền giá trị',
        focus: 'Lý thuyết',
        mainContents: ['Phân biệt parameter vs argument', 'Truyền theo vị trí, truyền có tên, giá trị mặc định'],
        tasks: ['Trace giá trị truyền vào hàm', 'Phát hiện lỗi TypeError sai số đối số'],
        deliverable: 'Ghi chép ngắn kèm ví dụ phân biệt tham số và đối số.',
      },
      {
        periodNumber: 2,
        title: 'Thực hành hàm có nhiều tham số',
        focus: 'Thực hành',
        mainContents: ['Hàm tính chu vi/diện tích các hình', 'Hàm thống kê phần tử > k trong list'],
        tasks: ['HS code và gọi mỗi hàm với 3 bộ đối số khác nhau'],
        deliverable: 'Tệp .py gồm 2 hàm nhận nhiều tham số chạy đúng.',
      },
      {
        periodNumber: 3,
        title: 'Thực hành hàm có tham số mặc định & ứng dụng',
        focus: 'Thực hành',
        mainContents: ['Thiết kế hàm in bảng/báo cáo linh hoạt', 'Chấm chéo mã nguồn'],
        tasks: ['Hoàn thiện hàm có tham số mặc định', 'Thử nghiệm gọi bỏ qua tham số tuỳ chọn'],
        deliverable: 'Chương trình nhỏ có cấu trúc hàm rõ ràng.',
      },
    ],
    sampleQuestions: [
      {
        index: 1,
        type: 'Trắc nghiệm',
        prompt: 'Trong đoạn code def cong(a, b): return a + b và lời gọi cong(3, 7), cặp nào là đối số?',
        options: ['A. a, b', 'B. 3, 7', 'C. def, return', 'D. cong'],
        answerHint: 'Đáp án B.',
      },
    ],
    sampleExercises: [
      {
        index: 1,
        title: 'Hàm tính tiền có thuế VAT mặc định',
        prompt: 'Viết hàm tinh_tien(gia, so_luong, vat=0.08) trả về tổng tiền phải trả sau thuế. Gọi hàm 2 lần: 1 lần dùng VAT mặc định 8%, 1 lần truyền VAT 10%.',
        expectedResult: 'In đúng kết quả cả hai trường hợp.',
        guidance: 'Công thức: gia * so_luong * (1 + vat).',
      },
    ],
    applicationTask: 'Viết hàm dem_lon_hon(ds, nguong=5.0) đếm số học sinh có điểm từ ngưỡng trở lên.',
    keywords: ['tham so', 'doi so', 'parameter', 'argument', 'mac dinh', 'def', 'python'],
  }),

  makeLesson({
    number: 28,
    title: 'Phạm vi của biến',
    topicNumber: 5,
    topicCode: 'Chủ đề 5',
    topicName: 'Giải quyết vấn đề với sự trợ giúp của máy tính',
    track: 'chung',
    printedPageStart: 136,
    printedPageEnd: 140,
    periods: 3,
    ltPeriods: 1,
    thPeriods: 2,
    teachingMode: 'mixed',
    objectives: [
      'Phân biệt được biến cục bộ (local — khai báo bên trong hàm) và biến toàn cục (global — khai báo ngoài hàm).',
      'Hiểu tác dụng của từ khoá global và tránh được lỗi nhầm lẫn phạm vi biến khi gỡ lỗi chương trình.',
      'Vận dụng tổ chức biến rõ ràng, hạn chế lạm dụng biến toàn cục.',
    ],
    sections: ['1. Biến cục bộ và biến toàn cục', '2. Từ khoá global', '3. Thực hành quản lí phạm vi biến'],
    warmupPrompt: 'Nếu bên ngoài hàm có biến x = 10 và bên trong hàm ta cũng gán x = 5, liệu bên ngoài giá trị x có bị đổi thành 5 không?',
    warmupProduct: 'HS tò mò dự đoán và kiểm chứng sự độc lập giữa không gian tên trong/ngoài hàm.',
    knowledgeHighlights: [
      'Biến tạo trong hàm chỉ tồn tại trong hàm đó (biến cục bộ).',
      'Muốn thay đổi trực tiếp giá trị biến toàn cục bên trong hàm cần khai báo global ten_bien.',
      'Nguyên tắc tốt: ưu tiên truyền dữ liệu qua tham số và trả kết quả bằng return thay vì lạm dụng global.',
    ],
    practiceTasks: [
      'Thực hành: Theo dõi giá trị biến trong 4 đoạn chương trình mẫu và tái cấu trúc chương trình dùng global sang tham số/return.',
    ],
    equipmentDevices: ['Phòng máy tính cài Python 3', 'Máy chiếu'],
    softwareTools: ['Python 3 (IDLE)'],
    nlsCodes: ['3.4.NC1a'],
    nlsNotes: {
      '3.4.NC1a': 'Quản lí phạm vi biến chính xác để chương trình hoạt động đúng như thiết kế.',
    },
    periodOutlines: [
      {
        periodNumber: 1,
        title: 'Phân biệt biến cục bộ & toàn cục',
        focus: 'Lý thuyết',
        mainContents: ['Phạm vi local vs global', 'Cơ chế từ khoá global'],
        tasks: ['Dự đoán kết quả 3 ví dụ trên bảng', 'Chạy kiểm chứng trên Python Shell'],
        deliverable: 'Phiếu truy vết biến local/global chính xác.',
      },
      {
        periodNumber: 2,
        title: 'Thực hành phát hiện lỗi phạm vi biến',
        focus: 'Thực hành',
        mainContents: ['Sửa lỗi UnboundLocalError / NameError', 'So sánh cách dùng global vs return'],
        tasks: ['HS sửa 3 tệp code có lỗi phạm vi biến'],
        deliverable: '3 tệp .py chạy đúng không phát sinh ngoại lệ.',
      },
      {
        periodNumber: 3,
        title: 'Thực hành thiết kế chương trình sạch dùng tham số',
        focus: 'Thực hành',
        mainContents: ['Chuyển bài toán quản lí điểm sang nhiều hàm không lạm dụng global'],
        tasks: ['HS hoàn thiện và báo cáo cấu trúc hàm'],
        deliverable: 'Chương trình nhỏ có phạm vi biến mạch lạc.',
      },
    ],
    sampleQuestions: [
      {
        index: 1,
        type: 'Trắc nghiệm',
        prompt: 'Trong Python, để sửa đổi trực tiếp giá trị của biến toàn cục dem bên trong một hàm, ta cần thêm dòng lệnh nào?',
        options: ['A. local dem', 'B. global dem', 'C. extern dem', 'D. return dem'],
        answerHint: 'Đáp án B.',
      },
    ],
    sampleExercises: [
      {
        index: 1,
        title: 'Dự đoán và tái cấu trúc hàm sạch',
        prompt: 'Cho biến toàn cục tong = 0. Hãy viết lại hàm cộng dồn mà KHÔNG dùng từ khoá global (truyền tham số và trả về kết quả bằng return).',
        expectedResult: 'Hàm def cong_don(tong_hien_tai, x): return tong_hien_tai + x chạy rõ ràng, dễ bảo trì.',
        guidance: 'Luôn gán lại ở ngoài hàm: tong = cong_don(tong, gia_tri_moi).',
      },
    ],
    applicationTask: 'Giải thích bằng ví dụ ngắn tại sao hạn chế biến toàn cục giúp nhóm nhiều người cùng lập trình dễ hơn.',
    keywords: ['pham vi bien', 'local', 'global', 'cuc bo', 'toan cuc', 'python'],
  }),

  makeLesson({
    number: 29,
    title: 'Nhận biết lỗi chương trình',
    topicNumber: 5,
    topicCode: 'Chủ đề 5',
    topicName: 'Giải quyết vấn đề với sự trợ giúp của máy tính',
    track: 'chung',
    printedPageStart: 141,
    printedPageEnd: 144,
    periods: 1,
    ltPeriods: 1,
    thPeriods: 0,
    teachingMode: 'theory',
    objectives: [
      'Phân loại được 3 nhóm lỗi chính khi lập trình: lỗi cú pháp (SyntaxError), lỗi ngoại lệ khi chạy (Runtime/Exception) và lỗi logic.',
      'Nhận diện được một số ngoại lệ thường gặp trong Python: NameError, TypeError, ValueError, ZeroDivisionError, IndexError, IndentationError.',
    ],
    sections: ['1. Phân loại lỗi chương trình', '2. Một số lỗi ngoại lệ thường gặp trong Python'],
    warmupPrompt: 'Khi chạy một chương trình Python tính điểm trung bình mà kết quả ra 0 hoặc bị dừng đột ngột báo dòng chữ đỏ, hai lỗi đó khác nhau thế nào?',
    warmupProduct: 'HS phân biệt được lỗi làm chương trình dừng hẳn vs lỗi vẫn chạy nhưng sai kết quả.',
    knowledgeHighlights: [
      'Lỗi cú pháp (SyntaxError, IndentationError): sai quy tắc viết lệnh, chương trình không chạy được.',
      'Lỗi ngoại lệ (Runtime Error): chạy được nhưng gặp tình huống bất hợp lệ (chia cho 0, sai chỉ số list, ép kiểu sai).',
      'Lỗi logic: không báo đỏ nhưng kết quả sai so với bài toán yêu cầu (khó phát hiện nhất).',
    ],
    practiceTasks: [
      'Hoạt động: Bảng "Bắt bệnh chương trình" — đọc 6 thông báo lỗi Python và gọi đúng tên nhóm lỗi + nguyên nhân.',
    ],
    equipmentDevices: ['Máy chiếu / Tivi', 'Phiếu bài tập 6 đoạn code lỗi'],
    softwareTools: ['Python 3 (IDLE) minh hoạ traceback'],
    nlsCodes: ['3.4.NC1a'],
    nlsNotes: {
      '3.4.NC1a': 'Nhận diện, đọc hiểu thông báo lỗi và phân loại lỗi để sửa chỉ dẫn cho hệ thống máy tính.',
    },
    periodOutlines: [
      {
        periodNumber: 1,
        title: 'Phân loại lỗi & đọc thông báo ngoại lệ Python',
        focus: 'Lý thuyết',
        mainContents: ['3 loại lỗi: cú pháp, ngoại lệ, logic', '6 mã lỗi ngoại lệ quen thuộc'],
        tasks: ['Ghép thẻ thông báo lỗi Python với nguyên nhân', 'Sửa nhanh 4 đoạn code lỗi trên màn hình'],
        deliverable: 'Bảng phân biệt 3 loại lỗi kèm cách sửa.',
      },
    ],
    sampleQuestions: [
      {
        index: 1,
        type: 'Trắc nghiệm',
        prompt: 'Khi truy cập A[5] trên một danh sách A chỉ có 3 phần tử, Python phát sinh ngoại lệ nào?',
        options: ['A. SyntaxError', 'B. ZeroDivisionError', 'C. IndexError', 'D. ValueError'],
        answerHint: 'Đáp án C.',
      },
      {
        index: 2,
        type: 'Trắc nghiệm',
        prompt: 'Chương trình vẫn chạy hoàn tất không báo lỗi nhưng tính diện tích hình chữ nhật lại cộng thay vì nhân. Đó là loại lỗi gì?',
        options: ['A. Lỗi cú pháp', 'B. Lỗi ngoại lệ', 'C. Lỗi logic', 'D. Lỗi phần cứng'],
        answerHint: 'Đáp án C.',
      },
    ],
    sampleExercises: [
      {
        index: 1,
        title: 'Chẩn đoán lỗi từ Traceback',
        prompt: 'Đọc 3 đoạn mã có lỗi thiếu dấu hai chấm, chia cho 0 và sai tên biến; ghi tên lỗi Python dự kiến và sửa lại cho đúng.',
        expectedResult: 'Gọi đúng SyntaxError, ZeroDivisionError, NameError kèm dòng code đã sửa.',
        guidance: 'Chú ý dòng cuối cùng của thông báo màu đỏ Traceback trong IDLE.',
      },
    ],
    applicationTask: 'Ghi lại "sổ tay 3 lỗi bản thân hay mắc nhất" khi viết code Python để kiểm tra trước khi chạy.',
    keywords: ['loi chuong trinh', 'syntaxerror', 'runtime', 'logic', 'indexerror', 'valueerror', 'traceback', 'python'],
  }),

  makeLesson({
    number: 30,
    title: 'Kiểm thử và gỡ lỗi chương trình',
    topicNumber: 5,
    topicCode: 'Chủ đề 5',
    topicName: 'Giải quyết vấn đề với sự trợ giúp của máy tính',
    track: 'chung',
    printedPageStart: 145,
    printedPageEnd: 148,
    periods: 1,
    ltPeriods: 1,
    thPeriods: 0,
    teachingMode: 'theory',
    objectives: [
      'Hiểu vai trò của việc kiểm thử (testing) với nhiều bộ dữ liệu (bình thường, biên, đặc biệt) để phát hiện lỗi.',
      'Biết một số kĩ thuật gỡ lỗi (debugging) đơn giản: quan sát giá trị biến bằng print(), đọc lại mã từng bước, khoanh vùng lỗi.',
      'Rèn tính cẩn trọng, kiên trì khi kiểm tra độ tin cậy của chương trình.',
    ],
    sections: ['1. Kiểm thử chương trình & bộ dữ liệu thử (test case)', '2. Kĩ thuật gỡ lỗi (Debug)'],
    warmupPrompt: 'Một chương trình giải phương trình bậc nhất chạy đúng với a=2, b=4. Vậy ta đã chắc chắn nó đúng với MỌI cặp (a, b) chưa?',
    warmupProduct: 'HS nhận ra trường hợp biên a=0 (vô nghiệm / vô số nghiệm) chưa được kiểm thử.',
    knowledgeHighlights: [
      'Kiểm thử giúp phát hiện lỗi và tăng độ tin cậy, nhưng không chứng minh tuyệt đối chương trình đúng mọi trường hợp.',
      'Nên thiết kế ít nhất 3 nhóm test: thông thường, trường hợp biên (0, âm, rỗng), trường hợp đặc biệt.',
      'Cách gỡ lỗi cơ bản: truy vết tay (dry-run), chèn lệnh print() tạm kiểm tra biến trung gian, chia nhỏ hàm kiểm tra riêng.',
    ],
    practiceTasks: [
      'Hoạt động: Lập bảng 4 bộ test case cho bài toán kiểm tra tam giác (3 cạnh a, b, c).',
    ],
    equipmentDevices: ['Máy chiếu / Tivi', 'Phiếu thiết kế test case'],
    softwareTools: ['Python 3 (IDLE / Debugger)'],
    nlsCodes: ['3.4.NC1a'],
    nlsNotes: {
      '3.4.NC1a': 'Kiểm thử và gỡ lỗi các chỉ dẫn chương trình để đảm bảo độ tin cậy khi máy tính giải quyết vấn đề.',
    },
    periodOutlines: [
      {
        periodNumber: 1,
        title: 'Thiết kế test case & kĩ thuật gỡ lỗi',
        focus: 'Lý thuyết',
        mainContents: ['Thiết kế bộ dữ liệu thử bình thường/biên', 'Các bước debug khoanh vùng lỗi'],
        tasks: ['Lập bộ test tìm lỗi ẩn trong chương trình giải pt bậc nhất', 'Thử chèn print() dò vòng lặp'],
        deliverable: 'Bảng 4–5 test case kèm kết quả mong đợi.',
      },
    ],
    sampleQuestions: [
      {
        index: 1,
        type: 'Trắc nghiệm',
        prompt: 'Phát biểu nào sau đây phản ánh ĐÚNG nhất vai trò của việc kiểm thử chương trình?',
        options: [
          'A. Chỉ cần chạy đúng 1 bộ test là chắc chắn chương trình hoàn hảo.',
          'B. Kiểm thử giúp phát hiện lỗi nhưng không chứng minh tuyệt đối chương trình không còn lỗi.',
          'C. Kiểm thử chỉ dùng để kiểm tra lỗi cú pháp.',
          'D. Không cần test trường hợp biên như số 0 hay danh sách rỗng.',
        ],
        answerHint: 'Đáp án B.',
      },
    ],
    sampleExercises: [
      {
        index: 1,
        title: 'Xây dựng bộ test kiểm tra tam giác',
        prompt: 'Lập bảng 5 bộ dữ liệu (a, b, c) để kiểm thử đầy đủ chương trình phân loại tam giác (không phải tam giác, thường, cân, đều, vuông).',
        expectedResult: 'Mỗi loại có đủ input, kết quả mong đợi và mục đích kiểm thử.',
        guidance: 'Chú ý cả trường hợp biên như (1, 2, 3) khi a + b == c.',
      },
    ],
    applicationTask: 'Gỡ lỗi một chương trình tính điểm trung bình bị sai công thức tổng nhờ chèn các lệnh print() tạm.',
    keywords: ['kiem thu', 'go loi', 'debug', 'test case', 'bo du lieu thu', 'python'],
  }),

  makeLesson({
    number: 31,
    title: 'Thực hành viết chương trình đơn giản',
    topicNumber: 5,
    topicCode: 'Chủ đề 5',
    topicName: 'Giải quyết vấn đề với sự trợ giúp của máy tính',
    track: 'chung',
    printedPageStart: 149,
    printedPageEnd: 152,
    periods: 2,
    ltPeriods: 0,
    thPeriods: 2,
    teachingMode: 'practice',
    objectives: [
      'Đọc hiểu và phân tích được một chương trình Python đơn giản.',
      'Vận dụng tổng hợp biến, rẽ nhánh, vòng lặp, danh sách, xâu và hàm để viết chương trình giải bài toán thực tế.',
      'Thực hiện kiểm thử bằng nhiều bộ dữ liệu và sửa lỗi hoàn chỉnh.',
    ],
    sections: ['Nhiệm vụ 1: Phân tích thuật toán & thiết kế hàm', 'Nhiệm vụ 2: Viết, chạy & gỡ lỗi chương trình hoàn chỉnh'],
    warmupPrompt: 'Trước khi gõ code giải một bài toán mới, 3 bước chuẩn bị giúp code nhanh và ít lỗi là gì?',
    warmupProduct: 'Xác định Input/Output → phác thảo thuật toán/chia hàm → chuẩn bị test case.',
    knowledgeHighlights: [
      'Kết hợp liền mạch các khối kiến thức: input/output, if/else, for/while, list/str và def.',
      'Đọc hiểu code bằng cách lập bảng theo dõi giá trị các biến theo từng vòng lặp.',
    ],
    practiceTasks: [
      'Thực hành: Viết chương trình tính tiền/điểm/thống kê dãy số có chia hàm rõ ràng và kiểm thử ít nhất 3 bộ test.',
    ],
    equipmentDevices: ['Phòng máy tính cài Python 3', 'Máy chiếu'],
    softwareTools: ['Python 3 (IDLE)'],
    nlsCodes: ['3.4.NC1a'],
    nlsNotes: {
      '3.4.NC1a': 'Tự đọc hiểu, thiết kế, lập trình và kiểm thử chương trình Python hoàn chỉnh.',
    },
    periodOutlines: [
      {
        periodNumber: 1,
        title: 'Phân tích bài toán & xây dựng chương trình chính',
        focus: 'Thực hành',
        mainContents: ['Xác định Input/Output & chia hàm', 'Viết mã nguồn bài toán tổng hợp số 1'],
        tasks: ['HS làm việc theo cặp', 'GV góp ý cấu trúc hàm và tên biến'],
        deliverable: 'Tệp .py hoàn thiện chức năng cơ bản.',
      },
      {
        periodNumber: 2,
        title: 'Kiểm thử, tối ưu & báo cáo kết quả',
        focus: 'Thực hành',
        mainContents: ['Chạy 3 bộ test gồm cả test biên', 'Sửa lỗi & trình bày giải pháp'],
        tasks: ['Các nhóm kiểm thử chéo mã nguồn của nhau', 'Chấm nhanh theo tiêu chí đúng + sạch'],
        deliverable: 'Chương trình hoàn chỉnh vượt qua mọi bộ test.',
      },
    ],
    sampleQuestions: [
      {
        index: 1,
        type: 'Tự luận ngắn',
        prompt: 'Nêu 2 lợi ích của việc tách bài toán thực tế thành các hàm nhỏ trước khi ghép vào chương trình chính.',
        answerHint: 'Dễ đọc hiểu logic, dễ kiểm thử/sửa lỗi từng phần và tái sử dụng lại được.',
      },
    ],
    sampleExercises: [
      {
        index: 1,
        title: 'Chương trình thống kê bảng điểm học sinh',
        prompt: 'Nhập danh sách n điểm số. Viết các hàm tìm điểm cao nhất, thấp nhất, điểm trung bình và số bạn đạt loại Giỏi (≥ 8.0), sau đó in báo cáo.',
        expectedResult: 'In đúng 4 chỉ số thống kê và chạy ổn định với nhiều bộ dữ liệu.',
        guidance: 'Kiểm tra n > 0 trước khi chia tính trung bình để tránh lỗi chia 0.',
      },
    ],
    applicationTask: 'Thêm chức năng in thêm tỉ lệ % học sinh đạt điểm ≥ 8.0 làm tròn 1 chữ số thập phân.',
    keywords: ['thuc hanh python', 'chuong trinh don gian', 'doc hieu code', 'tong hop', 'bai 31'],
  }),

  makeLesson({
    number: 32,
    title: 'Ôn tập lập trình Python',
    topicNumber: 5,
    topicCode: 'Chủ đề 5',
    topicName: 'Giải quyết vấn đề với sự trợ giúp của máy tính',
    track: 'chung',
    printedPageStart: 153,
    printedPageEnd: 155,
    periods: 2,
    ltPeriods: 0,
    thPeriods: 2,
    teachingMode: 'practice',
    objectives: [
      'Hệ thống hoá toàn bộ kiến thức lập trình Python lớp 10 (biến, vào/ra, rẽ nhánh, lặp, danh sách, xâu, hàm, kiểm thử).',
      'Viết và thực hiện được chương trình giải quyết bài toán đơn giản có vận dụng kiến thức liên môn (Toán, Vật lí, đời sống).',
    ],
    sections: ['1. Hệ thống kiến thức trọng tâm Python 10', '2. Giải bài toán tổng hợp liên môn', '3. Đánh giá sản phẩm & rút kinh nghiệm'],
    warmupPrompt: 'Kể tên 3 khối kiến thức Python quan trọng nhất mà em tự tin nhất và 1 phần em còn muốn luyện thêm.',
    warmupProduct: 'Tự đánh giá mức độ nắm vững kiến thức Chủ đề 5.',
    knowledgeHighlights: [
      'Sơ đồ tư duy 5 trụ cột: Dữ liệu (số/xâu/list) → Vào/ra → Điều khiển (if/for/while) → Chương trình con (def/return) → Kiểm thử & gỡ lỗi.',
    ],
    practiceTasks: [
      'Thực hành: Giải 1 bài toán liên môn Toán/Vật lí (chuyển động đều, giải phương trình hoặc thống kê điểm) bằng Python.',
    ],
    equipmentDevices: ['Phòng máy tính cài Python 3', 'Máy chiếu, bảng tổng hợp'],
    softwareTools: ['Python 3 (IDLE)'],
    nlsCodes: ['3.4.NC1a'],
    nlsNotes: {
      '3.4.NC1a': 'Tổng hợp kiến thức lập trình Python để giải quyết trọn vẹn bài toán liên môn thực tế.',
    },
    periodOutlines: [
      {
        periodNumber: 1,
        title: 'Hệ thống hoá & luyện trắc nghiệm nhanh Python',
        focus: 'Thực hành',
        mainContents: ['Sơ đồ tư duy Chủ đề 5', 'Giải 5 câu hỏi nhanh đọc hiểu code'],
        tasks: ['Thảo luận nhóm nhắc lại cú pháp trọng tâm', 'Thi nhanh giải câu hỏi đọc hiểu'],
        deliverable: 'Sơ đồ hệ thống kiến thức và đáp án bộ câu hỏi ôn tập.',
      },
      {
        periodNumber: 2,
        title: 'Thực hành bài toán liên môn tổng hợp',
        focus: 'Thực hành',
        mainContents: ['Code bài toán liên môn Toán/Lí', 'Test chéo và chốt nhận xét cuối chủ đề'],
        tasks: ['HS hoàn thiện và nộp tệp .py', 'GV tổng kết lỗi thường gặp trước kiểm tra'],
        deliverable: '1 chương trình Python liên môn hoàn chỉnh.',
      },
    ],
    sampleQuestions: [
      {
        index: 1,
        type: 'Trắc nghiệm',
        prompt: 'Trong Python, kết hợp công cụ nào sau đây phù hợp nhất để lưu tên nhiều học sinh kèm thao tác chuẩn hoá viết hoa?',
        options: ['A. list kết hợp các lệnh xâu (split, join, title)', 'B. Chỉ dùng kiểu bool', 'C. Chỉ dùng phép chia nguyên //', 'D. Không thể lưu trong Python'],
        answerHint: 'Đáp án A.',
      },
    ],
    sampleExercises: [
      {
        index: 1,
        title: 'Bài toán liên môn giải phương trình / thống kê',
        prompt: 'Chọn 1 bài toán: (a) giải và biện luận phương trình bậc hai ax²+bx+c=0 có dùng math.sqrt; hoặc (b) quản lí danh sách tên + điểm học sinh và tìm bạn điểm cao nhất.',
        expectedResult: 'Chương trình xử lí đầy đủ các trường hợp biên, trình bày rõ ràng.',
        guidance: 'Chia rõ bước nhập liệu, hàm xử lí và phần in kết quả.',
      },
    ],
    applicationTask: 'Tự ôn lại bộ đề kiểm thử cá nhân và chuẩn bị cho phần hướng nghiệp ở Chủ đề 6.',
    keywords: ['on tap', 'python', 'lien mon', 'tong hop', 'bai 32'],
  }),

  // ===================== CHỦ ĐỀ 6 (Bài 33–34) =====================
  makeLesson({
    number: 33,
    title: 'Nghề thiết kế đồ hoạ máy tính',
    topicNumber: 6,
    topicCode: 'Chủ đề 6',
    topicName: 'Hướng nghiệp với Tin học',
    track: 'chung',
    printedPageStart: 156,
    printedPageEnd: 159,
    periods: 2,
    ltPeriods: 2,
    thPeriods: 0,
    teachingMode: 'theory',
    objectives: [
      'Trình bày được công việc chính, sản phẩm, kiến thức – kĩ năng thiết yếu của nghề thiết kế đồ hoạ máy tính.',
      'Nêu được ngành học liên quan và nhu cầu nhân lực hiện nay.',
      'Tự tìm kiếm, đánh giá độ tin cậy của thông tin hướng nghiệp trên Internet để định hướng bản thân.',
    ],
    sections: ['1. Thiết kế đồ hoạ là gì & công việc chính', '2. Yêu cầu kiến thức, kĩ năng & ngành học', '3. Nhu cầu nhân lực & tra cứu thông tin hướng nghiệp'],
    warmupPrompt: 'Mỗi ngày em nhìn thấy rất nhiều logo ứng dụng, poster sự kiện, bao bì sản phẩm, giao diện game... Đứng sau những hình ảnh đó là nghề gì?',
    warmupProduct: 'HS nhận diện phạm vi rộng của ngành thiết kế đồ hoạ máy tính.',
    knowledgeHighlights: [
      'Sản phẩm chính: bộ nhận diện thương hiệu (logo, màu sắc), ấn phẩm truyền thông, giao diện UI/UX, đồ hoạ game/3D.',
      'Kĩ năng cần thiết: tư duy thẩm mĩ, màu sắc, bố cục, sử dụng thành thạo công cụ (Inkscape, Illustrator, Photoshop, Figma...), giao tiếp khách hàng.',
      'Thông tin hướng nghiệp cần kiểm chứng từ nguồn uy tín (cổng tuyển sinh trường đại học, bộ/sở, trang tuyển dụng lớn).',
    ],
    practiceTasks: [
      'Hoạt động: Nhóm tra cứu thông tin tuyển sinh/việc làm của 1 vị trí (Graphic Designer hoặc UI/UX Designer) và đánh giá độ tin cậy nguồn tin.',
    ],
    equipmentDevices: ['Máy chiếu / Tivi', 'Máy tính hoặc điện thoại có Internet phục vụ tra cứu nhóm'],
    softwareTools: ['Trình duyệt web', 'Slide trình bày (PowerPoint/Canva)'],
    nlsCodes: ['1.1.NC1a', '1.1.NC1b', '1.2.NC1a', '5.2.NC1a'],
    nlsNotes: {
      '1.1.NC1a': 'Xác định đúng nhu cầu thông tin hướng nghiệp ngành thiết kế đồ hoạ.',
      '1.1.NC1b': 'Áp dụng kĩ thuật tìm kiếm thông tin tuyển sinh, mô tả công việc trên mạng.',
      '1.2.NC1a': 'Đánh giá độ tin cậy của nguồn thông tin tuyển sinh và tuyển dụng.',
      '5.2.NC1a': 'Tự đánh giá sự phù hợp và nhu cầu phát triển bản thân đối với ngành nghề.',
    },
    periodOutlines: [
      {
        periodNumber: 1,
        title: 'Khám phá nghề thiết kế đồ hoạ máy tính',
        focus: 'Lý thuyết',
        mainContents: ['Công việc chính & sản phẩm', 'Kiến thức, kĩ năng & tố chất cần có', 'Các ngành đào tạo liên quan'],
        tasks: ['Quan sát sản phẩm đồ hoạ thực tế', 'Thảo luận sự giao thoa giữa Mĩ thuật và Tin học'],
        deliverable: 'Phiếu phác hoạ chân dung nhà thiết kế đồ hoạ.',
      },
      {
        periodNumber: 2,
        title: 'Tra cứu tuyển sinh, đánh giá nguồn tin & chia sẻ',
        focus: 'Lý thuyết',
        mainContents: ['Kĩ thuật tìm kiếm thông tin tuyển sinh', 'Đánh giá độ tin cậy nguồn tin', 'Nhu cầu nhân lực'],
        tasks: ['Nhóm tra cứu 1 trường đào tạo và 1 tin tuyển dụng', 'Trình bày nhanh & tự đánh giá phù hợp'],
        deliverable: 'Báo cáo ngắn 3–5 ý có ghi rõ nguồn thông tin đã kiểm chứng.',
      },
    ],
    sampleQuestions: [
      {
        index: 1,
        type: 'Trắc nghiệm',
        prompt: 'Khi tra cứu điểm chuẩn và chương trình đào tạo ngành Thiết kế đồ hoạ, nguồn nào đáng tin cậy nhất?',
        options: [
          'A. Bài đăng chia sẻ lại không rõ nguồn trên diễn đàn.',
          'B. Cổng thông tin tuyển sinh chính thức của trường đại học/cao đẳng.',
          'C. Bình luận cá nhân dưới một video giải trí.',
          'D. Tin nhắn lan truyền trong nhóm chat.',
        ],
        answerHint: 'Đáp án B.',
      },
    ],
    sampleExercises: [
      {
        index: 1,
        title: 'Lập hồ sơ nghề nghiệp Đồ hoạ máy tính',
        prompt: 'Tìm hiểu và tóm tắt 1 cơ sở đào tạo ngành Thiết kế đồ hoạ (tổ hợp xét tuyển, môn học chính) và 3 kĩ năng thực tế nhà tuyển dụng yêu cầu.',
        expectedResult: 'Phiếu tóm tắt gọn gàng, có ghi rõ đường dẫn nguồn chính thống.',
        guidance: 'Tìm kiếm từ khoá kèm tên trường và tên miền .edu.vn.',
      },
    ],
    applicationTask: 'Tự chấm mức độ yêu thích của bản thân (1–5) với các kĩ năng thiết kế và lên kế hoạch rèn luyện thêm.',
    keywords: ['huong nghiep', 'thiet ke do hoa', 'nghe nghiep', 'ui ux', 'tuyen sinh', 'bai 33'],
  }),

  makeLesson({
    number: 34,
    title: 'Nghề phát triển phần mềm',
    topicNumber: 6,
    topicCode: 'Chủ đề 6',
    topicName: 'Hướng nghiệp với Tin học',
    track: 'chung',
    printedPageStart: 160,
    printedPageEnd: 164,
    periods: 2,
    ltPeriods: 2,
    thPeriods: 0,
    teachingMode: 'theory',
    objectives: [
      'Trình bày được công việc chính và quy trình phát triển một phần mềm (phân tích yêu cầu, thiết kế, lập trình, kiểm thử, bảo trì).',
      'Hiểu yêu cầu kiến thức, kĩ năng, ngành học liên quan và cơ hội việc làm của nhóm nghề Phát triển phần mềm.',
      'Biết chia sẻ, trao đổi thông tin hướng nghiệp qua công cụ số có ghi nguồn rõ ràng.',
    ],
    sections: ['1. Quy trình & công việc nghề phát triển phần mềm', '2. Yêu cầu kiến thức, kĩ năng & vị trí công việc', '3. Học vấn, nhu cầu nhân lực & chia sẻ thông tin nghề'],
    warmupPrompt: 'Một ứng dụng quen thuộc như Zalo, Google Maps hay trò chơi trên điện thoại không chỉ do 1 người viết code mà cần những vai trò nào phối hợp?',
    warmupProduct: 'HS nêu các vai trò: phân tích thiết kế, lập trình viên, kiểm thử viên (tester), quản lí dự án.',
    knowledgeHighlights: [
      'Các công đoạn: Phân tích yêu cầu → Thiết kế hệ thống → Lập trình → Kiểm thử & sửa lỗi → Triển khai & bảo trì.',
      'Nhóm nghề: Lập trình viên (Dev), Thiết kế & phân tích hệ thống, Kiểm thử phần mềm (QA/Tester), Thiết kế trò chơi.',
      'Kĩ năng thiết yếu: tư duy logic, lập trình, ngoại ngữ (tiếng Anh), làm việc nhóm và tự học công nghệ mới.',
    ],
    practiceTasks: [
      'Hoạt động: Nhóm chọn 1 vị trí trong ngành phần mềm, tổng hợp thông tin hướng nghiệp và chia sẻ lên bảng chung có ghi rõ nguồn.',
    ],
    equipmentDevices: ['Máy chiếu / Tivi', 'Thiết bị nhóm có kết nối Internet'],
    softwareTools: ['Padlet / Google Slides chia sẻ sản phẩm nhóm'],
    nlsCodes: ['2.2.NC1a', '2.2.NC1c', '5.2.NC1a'],
    nlsNotes: {
      '2.2.NC1a': 'Chia sẻ thông tin hướng nghiệp nhóm nghề phần mềm qua công cụ số phù hợp.',
      '2.2.NC1c': 'Áp dụng phương pháp tham chiếu và ghi nguồn đầy đủ cho thông tin tìm kiếm được.',
      '5.2.NC1a': 'Tự đánh giá nhu cầu và định hướng nghề nghiệp tương lai của bản thân.',
    },
    periodOutlines: [
      {
        periodNumber: 1,
        title: 'Quy trình & các vai trò trong phát triển phần mềm',
        focus: 'Lý thuyết',
        mainContents: ['5 bước phát triển phần mềm', 'Các vị trí: BA, Dev, Tester, PM', 'Kĩ năng mềm & chuyên môn'],
        tasks: ['Liên hệ ví dụ làm 1 app học tập nhỏ của lớp', 'Phân vai 4 nhóm tương ứng 4 công đoạn'],
        deliverable: 'Sơ đồ 5 bước quy trình và vai trò tương ứng.',
      },
      {
        periodNumber: 2,
        title: 'Định hướng học tập, ghi nguồn & chia sẻ số',
        focus: 'Lý thuyết',
        mainContents: ['Ngành học đại học/cao đẳng', 'Nhu cầu nhân lực số', 'Chia sẻ & trích dẫn nguồn'],
        tasks: ['Nhóm đăng tóm tắt hướng nghiệp có kèm link nguồn lên bảng chung', 'Phản hồi chéo và chốt năm học'],
        deliverable: 'Sản phẩm nhóm chia sẻ trên Padlet/Slides có trích dẫn chuẩn.',
      },
    ],
    sampleQuestions: [
      {
        index: 1,
        type: 'Trắc nghiệm',
        prompt: 'Trong quy trình phát triển phần mềm, công đoạn nào tập trung phát hiện lỗi và kiểm tra sản phẩm đáp ứng đúng yêu cầu trước khi bàn giao?',
        options: ['A. Khảo sát ý tưởng', 'B. Thiết kế giao diện', 'C. Kiểm thử (Testing)', 'D. Viết tài liệu hướng dẫn'],
        answerHint: 'Đáp án C.',
      },
    ],
    sampleExercises: [
      {
        index: 1,
        title: 'So sánh 2 nhóm nghề Thiết kế đồ hoạ & Phát triển phần mềm',
        prompt: 'Lập bảng so sánh 4 tiêu chí (sản phẩm chính, kĩ năng nổi trội, môn học nền tảng, định hướng THPT phù hợp) giữa hai nghề ở Bài 33 và Bài 34.',
        expectedResult: 'Bảng rõ ràng, chính xác kèm nhận xét cá nhân em hứng thú với hướng nào hơn.',
        guidance: 'Tổng hợp kiến thức từ Bài 33–34 và ghi rõ nguồn tham khảo nếu trích thêm số liệu.',
      },
    ],
    applicationTask: 'Xây dựng kế hoạch nhỏ học tập môn Tin học cho năm lớp 11 (chọn định hướng ICT hoặc CS) dựa trên sở thích nghề nghiệp.',
    keywords: ['huong nghiep', 'phat trien phan mem', 'lap trinh vien', 'tester', 'quy trinh phan mem', 'bai 34'],
  }),
];

export function normalizeVietnamese(input: string): string {
  return input
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function formatSgkLessonContentText(lesson: SgkLessonEntry): string {
  const lines: string[] = [
    `SGK: Tin học ${lesson.grade} – Kết nối tri thức với cuộc sống (tr.${lesson.printedPageStart}–${lesson.printedPageEnd}, PDF tr.${lesson.pdfPageStart}–${lesson.pdfPageEnd})`,
    `Chủ đề: ${lesson.topicCode}. ${lesson.topicName}`,
    '',
    'Sau bài này em sẽ:',
    ...lesson.objectives.map((o) => `- ${o}`),
    '',
    'Cấu trúc bài học:',
    ...lesson.sections.map((s) => `- ${s}`),
    '',
    'Kiến thức trọng tâm:',
    ...lesson.knowledgeHighlights.map((k) => `- ${k}`),
    '',
    'Hoạt động / Thực hành chính:',
    ...lesson.practiceTasks.map((t) => `- ${t}`),
    '',
    `Vận dụng: ${lesson.applicationTask}`,
  ];
  return lines.join('\n');
}

export function searchSgk10Lessons(query: string, limit = 8): SgkLessonEntry[] {
  const trimmed = query.trim();
  if (!trimmed) return SGK10_KNTT_LESSONS.slice(0, limit);

  const norm = normalizeVietnamese(trimmed);
  if (!norm) return SGK10_KNTT_LESSONS.slice(0, limit);

  // Extract explicit lesson number like "17", "bai 17", "b17"
  const numMatch = /(?:bai|b)?\s*(\d{1,2})\b/.exec(norm);
  const targetNum = numMatch ? Number(numMatch[1]) : null;

  const scored = SGK10_KNTT_LESSONS.map((lesson) => {
    const hayTitle = normalizeVietnamese(lesson.title);
    const hayFull = normalizeVietnamese(lesson.fullTitle);
    const hayTopic = normalizeVietnamese(`${lesson.topicCode} ${lesson.topicName}`);
    const hayKeywords = lesson.keywords.map(normalizeVietnamese).join(' ');

    let score = 0;
    if (targetNum !== null && lesson.number === targetNum) score += 100;
    if (hayFull === norm || hayTitle === norm) score += 90;
    if (hayTitle.includes(norm)) score += 60;
    if (hayFull.includes(norm)) score += 50;
    if (hayKeywords.includes(norm)) score += 40;
    if (hayTopic.includes(norm)) score += 20;

    // Word-by-word boost for multi-word queries
    const words = norm.split(' ').filter((w) => w.length >= 2 && w !== 'bai');
    if (words.length > 0) {
      let hitCount = 0;
      for (const w of words) {
        if (hayTitle.includes(w) || hayKeywords.includes(w)) hitCount += 1;
        else if (hayTopic.includes(w)) hitCount += 0.5;
      }
      score += (hitCount / words.length) * 35;
    }

    return { lesson, score };
  })
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score || a.lesson.number - b.lesson.number);

  return scored.slice(0, limit).map((item) => item.lesson);
}

export function findExactSgk10Lesson(query: string): SgkLessonEntry | undefined {
  const norm = normalizeVietnamese(query);
  if (!norm) return undefined;

  const numOnly = /^(?:bai\s*)?(\d{1,2})\b/.exec(norm);
  if (numOnly) {
    const foundByNum = SGK10_KNTT_LESSONS.find((l) => l.number === Number(numOnly[1]));
    if (foundByNum) return foundByNum;
  }

  const exact = SGK10_KNTT_LESSONS.find(
    (l) =>
      normalizeVietnamese(l.title) === norm ||
      normalizeVietnamese(l.fullTitle) === norm
  );
  if (exact) return exact;

  const top = searchSgk10Lessons(query, 1);
  return top[0];
}

export function getSgk10LessonById(id: string): SgkLessonEntry | undefined {
  return SGK10_KNTT_LESSONS.find((l) => l.id === id);
}
