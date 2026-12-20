import type { SgkLessonEntry } from './sgk10KnttData.ts';
import type { TextbookSeries } from '../types/lessonPlan.ts';
import { SGK12_ICT_KNTT_LESSONS } from './sgk12IctKnttData.ts';

export const SGK12_CS_MAX_PREVIEW_PRINTED_PAGE = 82; // Ảnh trang 84 = tr.in 82 (hết Bài 14; ảnh 85 là bìa sau)
export const SGK12_CS_TOC_PAGE = 6; // Mục lục đầy đủ 30 bài (tr.in 4)

export const SGK12_CS_TOPICS: { number: number; code: string; name: string; trackHint: string }[] = [
  { number: 1, code: 'Chủ đề 1', name: 'Máy tính và xã hội tri thức (Trí tuệ nhân tạo)', trackHint: 'Chung' },
  { number: 2, code: 'Chủ đề 2', name: 'Mạng máy tính và Internet', trackHint: 'Chung' },
  { number: 3, code: 'Chủ đề 3', name: 'Đạo đức, pháp luật và văn hoá trong môi trường số', trackHint: 'Chung' },
  { number: 4, code: 'Chủ đề 4', name: 'Giải quyết vấn đề với sự trợ giúp của máy tính (HTML & CSS)', trackHint: 'Chung' },
  { number: 5, code: 'Chủ đề 5', name: 'Hướng nghiệp với Tin học', trackHint: 'Chung' },
  { number: 6, code: 'Chủ đề 6', name: 'Mạng máy tính và Internet (Thiết bị, đường truyền & thiết kế mạng)', trackHint: 'CS' },
  { number: 7, code: 'Chủ đề 7', name: 'Giải quyết vấn đề với máy tính (Học máy, KHDL & Mô phỏng)', trackHint: 'CS' },
];

const SGK12_CS_DOC_ID = 'sgk-tin-12-cs-kntt';
const SERIES: TextbookSeries = 'Kết nối tri thức với cuộc sống';

/**
 * Bản mẫu SGK Tin học 12 Định hướng Khoa học máy tính (KNTT, 85 trang ảnh):
 * - Ảnh tr.1–6: Bìa, trang tên sách, Hướng dẫn sử dụng, Lời nói đầu, Mục lục (tr.in 4 -> ảnh tr.6)
 * - Ảnh tr.7–84: Nội dung đầy đủ Bài 1–14 (tr.in 5–82) -> công thức: page = printedPage + 2
 * - Ảnh tr.85: Bìa sau (Bài 15–30 tr.in 83–163 chưa có trong bản mẫu, nhưng đã lập chỉ mục & soạn giáo án sẵn theo đúng Mục lục SGK)
 */
export function toSgk12CsImagePage(printedPage: number): number {
  if (printedPage <= 0) return 1;
  if (printedPage <= SGK12_CS_MAX_PREVIEW_PRINTED_PAGE) {
    return printedPage + 2;
  }
  return SGK12_CS_TOC_PAGE;
}

export function fromSgk12CsImagePage(imagePage: number): number | null {
  if (imagePage >= 6 && imagePage <= 84) {
    return imagePage - 2; // tr.in 4..82
  }
  return null;
}

function mapSharedCore12(lesson: SgkLessonEntry): SgkLessonEntry {
  const available = lesson.printedPageStart <= SGK12_CS_MAX_PREVIEW_PRINTED_PAGE;
  const pdfStart = available ? toSgk12CsImagePage(lesson.printedPageStart) : SGK12_CS_TOC_PAGE;
  const pdfEnd = available
    ? toSgk12CsImagePage(Math.min(lesson.printedPageEnd, SGK12_CS_MAX_PREVIEW_PRINTED_PAGE))
    : SGK12_CS_TOC_PAGE;

  return {
    ...lesson,
    id: `tin12-cs-b${lesson.number}`,
    sgkDocId: SGK12_CS_DOC_ID,
    pdfPageStart: pdfStart,
    pdfPageEnd: pdfEnd,
    pdfAvailable: available,
    // Tin 12 CS includes full Bài 14 through printed p.82 (unlike 12 ICT which stopped at p.78)
    pdfNote: undefined,
  };
}

function makeLesson12Cs(
  partial: Omit<
    SgkLessonEntry,
    | 'id'
    | 'shortCode'
    | 'fullTitle'
    | 'grade'
    | 'textbookSeries'
    | 'track'
    | 'pdfPageStart'
    | 'pdfPageEnd'
    | 'sgkDocId'
    | 'pdfAvailable'
  >
): SgkLessonEntry {
  return {
    ...partial,
    id: `tin12-cs-b${partial.number}`,
    shortCode: `Bài ${partial.number}`,
    fullTitle: `Bài ${partial.number}: ${partial.title}`,
    grade: 12,
    textbookSeries: SERIES,
    track: 'CS',
    pdfPageStart: SGK12_CS_TOC_PAGE,
    pdfPageEnd: SGK12_CS_TOC_PAGE,
    sgkDocId: SGK12_CS_DOC_ID,
    pdfAvailable: false,
  };
}

const SHARED_CORE_12_CS: SgkLessonEntry[] = SGK12_ICT_KNTT_LESSONS.filter(
  (l) => l.number >= 1 && l.number <= 21
).map(mapSharedCore12);

const CS_ONLY_12_LESSONS: SgkLessonEntry[] = [
  // ===================== CHỦ ĐỀ 6 (Bài 22–24) =====================
  makeLesson12Cs({
    number: 22,
    title: 'Tìm hiểu thiết bị mạng',
    topicNumber: 6,
    topicCode: 'Chủ đề 6',
    topicName: 'Mạng máy tính và Internet (Thiết bị, đường truyền & thiết kế mạng)',
    printedPageStart: 118,
    printedPageEnd: 122,
    periods: 2,
    ltPeriods: 2,
    thPeriods: 0,
    teachingMode: 'theory',
    objectives: [
      'Trình bày được cấu tạo và chức năng nâng cao của các thiết bị mạng (NIC, Hub, Switch, Router, Modem, WAP).',
      'Phân biệt được cơ chế chuyển tiếp dữ liệu của Hub (quảng bá), Switch (theo địa chỉ MAC) và Router (theo địa chỉ IP).',
      'Đọc và phân tích được một số thông số kĩ thuật cơ bản khi lựa chọn thiết bị mạng (số cổng, tốc độ Gbps, chuẩn Wi-Fi).',
    ],
    sections: [
      '1. Nhắc lại vai trò và cơ chế hoạt động của Switch, Router, Modem',
      '2. Cổng kết nối và thông số kĩ thuật của thiết bị mạng',
      '3. Lựa chọn thiết bị mạng phù hợp nhu cầu sử dụng',
    ],
    warmupPrompt:
      'Vì sao trong phòng máy 40 máy tính người ta dùng Switch thay vì Hub? Và vì sao Wi-Fi gia đình lại cần cả chức năng Modem lẫn Router?',
    warmupProduct: 'HS giải thích được Switch tránh xung đột dữ liệu và Router định tuyến ra Internet.',
    knowledgeHighlights: [
      'Switch lưu bảng địa chỉ MAC để chuyển khung dữ liệu đúng tới cổng đích, nâng hiệu suất LAN.',
      'Router kết nối các mạng khác nhau dựa trên địa chỉ IP và thường tích hợp DHCP/NAT ở mạng gia đình.',
      'Chuẩn Wi-Fi phổ biến (Wi-Fi 5/6) ảnh hưởng trực tiếp tới tốc độ, độ phủ sóng và số thiết bị kết nối đồng thời.',
    ],
    practiceTasks: [
      'Lập bảng so sánh Hub, Switch, Router và Access Point theo tầng hoạt động, địa chỉ sử dụng và tình huống dùng.',
      'Đọc bảng thông số của 1 Switch Gigabit và 1 Router Wi-Fi 6 để giải thích ý nghĩa các chỉ số chính.',
    ],
    equipmentDevices: ['Máy chiếu / Tivi thông minh', 'Thiết bị mạng mẫu (Switch, Router cũ nếu có)'],
    softwareTools: ['Slide minh hoạ / Cisco Packet Tracer (nếu trường cài đặt)'],
    nlsCodes: ['5.1.NC1a', '1.2.NC1a'],
    nlsNotes: {
      '5.1.NC1a': 'Phân tích đặc tính kĩ thuật và nguyên lí vận hành của các thiết bị mạng thực tế.',
      '1.2.NC1a': 'So sánh, đánh giá thông số thiết bị mạng để lựa chọn giải pháp tối ưu chi phí.',
    },
    periodOutlines: [
      {
        periodNumber: 1,
        title: 'Cơ chế chuyển mạch & định tuyến',
        focus: 'Lý thuyết',
        mainContents: ['Hub vs Switch (bảng MAC)', 'Router (bảng định tuyến IP)', 'Modem & Access Point'],
        tasks: ['GV mô phỏng đường đi gói tin', 'HS so sánh trường hợp xung đột trên Hub'],
        deliverable: 'Bảng phân biệt chi tiết 5 thiết bị mạng.',
      },
      {
        periodNumber: 2,
        title: 'Thông số kĩ thuật & lựa chọn thiết bị',
        focus: 'Lý thuyết',
        mainContents: ['Tốc độ 100Mbps/1Gbps', 'Chuẩn Wi-Fi 5/6, băng tần 2.4GHz/5GHz'],
        tasks: ['HS tư vấn chọn thiết bị cho quán cà phê nhỏ/phòng học'],
        deliverable: 'Bảng đề xuất cấu hình thiết bị mạng thực tế.',
      },
    ],
    sampleQuestions: [
      {
        index: 1,
        type: 'Trắc nghiệm',
        prompt: 'Thiết bị nào sử dụng bảng địa chỉ MAC để chuyển khung dữ liệu trực tiếp tới thiết bị đích trong mạng LAN?',
        options: ['A. Hub', 'B. Switch', 'C. Modem', 'D. Repeater'],
        answerHint: 'B. Switch',
      },
    ],
    sampleExercises: [
      {
        index: 1,
        title: 'Tư vấn nâng cấp Wi-Fi trường học',
        prompt: 'Một dãy phòng học 3 tầng cần phủ sóng Wi-Fi ổn định cho nhiều thiết bị đồng thời. Hãy đề xuất loại thiết bị cần bổ sung và giải thích.',
        expectedResult: 'Lời giải hoặc sản phẩm hoàn chỉnh ở mức độ Vận dụng.',
        guidance: 'Bổ sung nhiều Access Point nối dây về Switch trung tâm, chọn chuẩn Wi-Fi 6/băng tần kép.',
      },
    ],
    applicationTask:
      'Quan sát nhãn mặt sau Modem/Router ở nhà em và ghi lại ít nhất 3 thông số (tên model, chuẩn Wi-Fi, cổng LAN/WAN).',
    keywords: ['thiet bi mang', 'switch', 'router', 'mac', 'ip', 'wifi 6', 'khoa hoc may tinh'],
  }),

  makeLesson12Cs({
    number: 23,
    title: 'Đường truyền mạng và ứng dụng',
    topicNumber: 6,
    topicCode: 'Chủ đề 6',
    topicName: 'Mạng máy tính và Internet (Thiết bị, đường truyền & thiết kế mạng)',
    printedPageStart: 123,
    printedPageEnd: 127,
    periods: 2,
    ltPeriods: 2,
    thPeriods: 0,
    teachingMode: 'theory',
    objectives: [
      'Phân biệt được đường truyền có dây (cáp xoắn đôi UTP/STP, cáp đồng trục, cáp quang) và không dây (Wi-Fi, Bluetooth, 4G/5G, vệ tinh).',
      'Hiểu ý nghĩa các thông số băng thông (bandwidth), tốc độ truyền thực tế và độ trễ (latency).',
      'Lựa chọn được loại đường truyền thích hợp cho từng kịch bản kết nối trong đời sống.',
    ],
    sections: [
      '1. Các loại đường truyền hữu tuyến (cáp đồng, cáp quang)',
      '2. Các loại đường truyền vô tuyến (Wi-Fi, di động, vệ tinh)',
      '3. Băng thông, độ trễ và ứng dụng thực tiễn',
    ],
    warmupPrompt:
      'Tại sao kết nối cáp quang xuyên biển lại truyền dữ liệu nhanh và ít nhiễu hơn dây cáp đồng thông thường?',
    warmupProduct: 'HS nêu được cáp quang truyền tín hiệu ánh sáng, băng thông lớn và chống nhiễu điện từ.',
    knowledgeHighlights: [
      'Cáp xoắn đôi (Cat5e/Cat6) phổ biến trong mạng LAN ngắn (≤ 100m); cáp quang dùng cho đường trục xa tốc độ cao.',
      'Đường truyền vô tuyến tiện lợi, di động nhưng dễ bị che chắn vật cản và suy hao hơn dây dẫn.',
      'Băng thông (Mbps/Gbps) khác với độ trễ (ping ms): chơi game/họp trực tuyến cần cả độ trễ thấp.',
    ],
    practiceTasks: [
      'Lập bảng so sánh 4 loại cáp/sóng về khoảng cách, tốc độ, khả năng chống nhiễu và chi phí.',
      'Xác định loại đường truyền nên dùng cho 4 tình huống (kết nối 2 toà nhà cách 500m, phòng máy 35 máy, tai nghe, tàu biển).',
    ],
    equipmentDevices: ['Máy chiếu / Tivi thông minh', 'Mẫu cáp mạng RJ45 / sợi quang (nếu có)'],
    softwareTools: ['Công cụ đo tốc độ mạng minh hoạ / Slide'],
    nlsCodes: ['5.1.NC1a', '5.2.NC1a'],
    nlsNotes: {
      '5.1.NC1a': 'Giải thích đặc điểm vật lí và giới hạn khoảng cách của từng môi trường truyền dẫn.',
      '5.2.NC1a': 'Đề xuất đúng hạ tầng truyền dẫn cho bài toán kết nối thực tế.',
    },
    periodOutlines: [
      {
        periodNumber: 1,
        title: 'Đường truyền có dây & không dây',
        focus: 'Lý thuyết',
        mainContents: ['UTP/STP Cat5e/Cat6', 'Cáp quang Single-mode/Multi-mode', 'Wi-Fi, 4G/5G, vệ tinh'],
        tasks: ['HS quan sát hình ảnh mặt cắt cáp', 'Hoàn thành bảng so sánh môi trường truyền'],
        deliverable: 'Bảng so sánh đường truyền hữu tuyến & vô tuyến.',
      },
      {
        periodNumber: 2,
        title: 'Băng thông, độ trễ & chọn giải pháp',
        focus: 'Lý thuyết',
        mainContents: ['Đơn vị bps/Mbps/Gbps', 'Phân biệt tốc độ tải vs độ trễ (ping)', 'Ứng dụng thực tiễn'],
        tasks: ['Phân tích tình huống lắp đặt mạng liên toà nhà'],
        deliverable: 'Đáp án phân tích 4 kịch bản lựa chọn đường truyền.',
      },
    ],
    sampleQuestions: [
      {
        index: 1,
        type: 'Trắc nghiệm',
        prompt: 'Khoảng cách tối đa khuyến nghị cho một đoạn cáp xoắn đôi Cat5e/Cat6 thông thường không dùng bộ lặp là:',
        options: ['A. 10 m', 'B. 50 m', 'C. 100 m', 'D. 10 km'],
        answerHint: 'C. 100 m',
      },
    ],
    sampleExercises: [
      {
        index: 1,
        title: 'Kết nối 2 dãy nhà học cách 300 m',
        prompt: 'Nên kéo cáp xoắn đôi Cat6 hay cáp quang giữa hai dãy nhà cách 300 m? Nêu rõ lí do.',
        expectedResult: 'Lời giải hoặc sản phẩm hoàn chỉnh ở mức độ Cơ bản.',
        guidance: 'Cáp quang, vì vượt quá giới hạn 100 m của Cat6 và cáp quang chống nhiễu/sét lan truyền tốt hơn.',
      },
    ],
    applicationTask:
      'Đo thử tốc độ tải xuống/lên và độ trễ (ping) của mạng gia đình trên Speedtest và giải thích ý nghĩa các con số.',
    keywords: ['duong truyen mang', 'cap quang', 'cap xoan doi', 'bang thong', 'do tre', '5g'],
  }),

  makeLesson12Cs({
    number: 24,
    title: 'Sơ bộ về thiết kế mạng',
    topicNumber: 6,
    topicCode: 'Chủ đề 6',
    topicName: 'Mạng máy tính và Internet (Thiết bị, đường truyền & thiết kế mạng)',
    printedPageStart: 128,
    printedPageEnd: 133,
    periods: 3,
    ltPeriods: 2,
    thPeriods: 1,
    teachingMode: 'mixed',
    objectives: [
      'Nêu được quy trình sơ bộ thiết kế một mạng LAN nhỏ (khảo sát nhu cầu → chọn mô hình/topo → chọn thiết bị & IP → lập dự toán).',
      'Vẽ được sơ đồ mạng hình sao (Star) đơn giản cho hộ gia đình hoặc phòng máy tính trường học.',
      'Quy hoạch được dải địa chỉ IP nội bộ hợp lí (vd: 192.168.1.0/24) và đề xuất biện pháp bảo mật cơ bản.',
    ],
    sections: [
      '1. Các bước khảo sát và xác định yêu cầu thiết kế mạng',
      '2. Lựa chọn sơ đồ kết nối (mô hình hình sao) và thiết bị',
      '3. Quy hoạch địa chỉ IP và kiểm tra an toàn mạng cơ bản',
      '4. Thực hành phác thảo thiết kế mạng nhỏ',
    ],
    warmupPrompt:
      'Nếu trường em mở thêm 1 phòng tin học mới với 30 máy tính và 1 máy in mạng, em sẽ đặt thiết bị mạng ở đâu và nối dây như thế nào cho gọn?',
    warmupProduct: 'HS phác thảo ý tưởng đi dây hình sao tập trung về một Switch 48 cổng (hoặc 2 Switch 24 cổng).',
    knowledgeHighlights: [
      'Sơ đồ hình sao (Star) dễ lắp đặt, cô lập lỗi tốt: hỏng 1 dây chỉ ảnh hưởng 1 máy trạm.',
      'Cần tính dự phòng số cổng Switch và băng thông cho khả năng mở rộng trong tương lai.',
      'Phân vùng mạng/tường lửa cơ bản và đổi mật khẩu quản trị mặc định của Router giúp tăng an toàn.',
    ],
    practiceTasks: [
      'Thiết kế sơ đồ mạng cho phòng học 24 máy hoặc văn phòng nhỏ 2 tầng.',
      'Lập bảng phân bổ IP tĩnh cho Router, máy in mạng, máy chủ/GV và dải DHCP cho máy trạm.',
    ],
    equipmentDevices: ['Máy chiếu', 'Giấy A3 vẽ sơ đồ mạng', 'Phòng máy thực hành'],
    softwareTools: ['draw.io / Canva / Cisco Packet Tracer (nếu có)'],
    nlsCodes: ['5.2.NC1a', '4.1.NC1b', '3.1.NC1a'],
    nlsNotes: {
      '5.2.NC1a': 'Tổng hợp yêu cầu và lựa chọn giải pháp hạ tầng mạng hợp lí, có dự phòng.',
      '4.1.NC1b': 'Thiết lập quy tắc bảo mật tối thiểu cho mạng nội bộ khi thiết kế.',
      '3.1.NC1a': 'Trình bày bản vẽ sơ đồ mạng số rõ ràng, đúng kí hiệu thiết bị.',
    },
    periodOutlines: [
      {
        periodNumber: 1,
        title: 'Khảo sát yêu cầu & sơ đồ mạng hình sao',
        focus: 'Lý thuyết',
        mainContents: ['Phân tích số người dùng, diện tích, dịch vụ', 'Mô hình mạng hình sao & thiết bị trung tâm'],
        tasks: ['GV phân tích 1 hồ sơ thiết kế mẫu', 'Nhóm khảo sát đề bài phòng máy 30 máy'],
        deliverable: 'Danh sách yêu cầu kĩ thuật và thiết bị chính.',
      },
      {
        periodNumber: 2,
        title: 'Quy hoạch địa chỉ IP & an toàn mạng',
        focus: 'Lý thuyết',
        mainContents: ['Phân bổ IP tĩnh / DHCP', 'Bảo mật WPA2/WPA3, mật khẩu quản trị, tường lửa'],
        tasks: ['HS lập bảng dải IP 192.168.x.x không trùng lặp'],
        deliverable: 'Bảng địa chỉ IP & danh mục kiểm tra an toàn.',
      },
      {
        periodNumber: 3,
        title: 'Thực hành vẽ & thuyết trình bản thiết kế',
        focus: 'Thực hành',
        mainContents: ['Vẽ sơ đồ trên draw.io / Packet Tracer', 'Dự toán sơ bộ và phản biện nhóm'],
        tasks: ['Nhóm hoàn thiện bản thiết kế', 'Trình bày trước lớp trong 3 phút/nhóm'],
        deliverable: 'Bản vẽ sơ đồ mạng kèm thuyết minh ngắn.',
      },
    ],
    sampleQuestions: [
      {
        index: 1,
        type: 'Tự luận ngắn',
        prompt: 'Tại sao máy in mạng và máy chủ nội bộ thường được gán IP tĩnh thay vì IP động (DHCP)?',
        answerHint: 'Để địa chỉ không thay đổi sau mỗi lần khởi động lại, giúp các máy trạm luôn kết nối ổn định.',
      },
    ],
    sampleExercises: [
      {
        index: 1,
        title: 'Hồ sơ thiết kế mạng quán học tập',
        prompt: 'Lập sơ đồ kết nối và danh sách thiết bị tối thiểu cho không gian học tập 2 phòng (10 máy tính để bàn + Wi-Fi cho 25 laptop).',
        expectedResult: 'Lời giải hoặc sản phẩm hoàn chỉnh ở mức độ Vận dụng.',
        guidance: 'Modem/Router cân bằng tải -> Switch 16 cổng -> 10 PC + 2 Access Point gắn trần.',
      },
    ],
    applicationTask:
      'Vẽ lại sơ đồ mạng Internet tại gia đình em (từ cáp quang ngoài đường đến tất cả thiết bị cuối) và đề xuất 1 cải tiến bảo mật.',
    keywords: ['thiet ke mang', 'lan', 'mo hinh hinh sao', 'quy hoach ip', 'dhcp', 'packet tracer'],
  }),

  // ===================== CHỦ ĐỀ 7 (Bài 25–30) =====================
  makeLesson12Cs({
    number: 25,
    title: 'Làm quen với Học máy',
    topicNumber: 7,
    topicCode: 'Chủ đề 7',
    topicName: 'Giải quyết vấn đề với máy tính (Học máy, KHDL & Mô phỏng)',
    printedPageStart: 134,
    printedPageEnd: 139,
    periods: 2,
    ltPeriods: 2,
    thPeriods: 0,
    teachingMode: 'theory',
    objectives: [
      'Giải thích được khái niệm Học máy (Machine Learning) và sự khác nhau giữa lập trình luật cứng với học từ dữ liệu.',
      'Phân biệt được Học có giám sát (Supervised Learning) và Học không giám sát (Unsupervised Learning).',
      'Nêu được quy trình tổng quát xây dựng một mô hình học máy đơn giản và một số ứng dụng quen thuộc.',
    ],
    sections: [
      '1. Khái niệm Học máy và mối quan hệ với AI',
      '2. Học có giám sát (Phân loại & Hồi quy) và Học không giám sát (Phân cụm)',
      '3. Quy trình xây dựng và đánh giá mô hình Học máy',
    ],
    warmupPrompt:
      'Để máy tính tự nhận ra ảnh nào có "con mèo", liệu con người có thể viết hết hàng nghìn quy tắc if-else về hình dáng tai, lông, mắt không? Có cách nào khác?',
    warmupProduct: 'HS nhận ra cách đưa nhiều ảnh mẫu có gắn nhãn để máy tính tự "học" đặc trưng.',
    knowledgeHighlights: [
      'Học máy là nhánh quan trọng của AI giúp máy tính tự rút ra quy luật từ dữ liệu mà không cần lập trình tường minh từng luật.',
      'Học có giám sát dùng dữ liệu đã gán nhãn (vd: lọc thư rác, dự báo giá nhà); học không giám sát tìm cấu trúc/cụm ẩn trong dữ liệu chưa gán nhãn.',
      'Quy trình chuẩn: Thu thập & tiền xử lí dữ liệu → Chia tập huấn luyện/kiểm thử → Huấn luyện → Đánh giá & tinh chỉnh.',
    ],
    practiceTasks: [
      'Phân loại 6 bài toán thực tế vào đúng nhóm: Học có giám sát (phân loại/hồi quy) hay Học không giám sát.',
      'Giải thích vì sao không được dùng chung tập dữ liệu huấn luyện để đánh giá độ chính xác mô hình.',
    ],
    equipmentDevices: ['Máy chiếu / Tivi thông minh', 'Máy tính có kết nối Internet'],
    softwareTools: ['Teachable Machine (minh hoạ trực quan trên trình duyệt)'],
    nlsCodes: ['6.1.NC1a', '6.3.NC1a'],
    nlsNotes: {
      '6.1.NC1a': 'Giải thích cách hệ thống học máy rút ra quy luật từ dữ liệu đầu vào.',
      '6.3.NC1a': 'Hiểu ý nghĩa độ chính xác và hạn chế/thiên lệch dữ liệu của mô hình học máy.',
    },
    periodOutlines: [
      {
        periodNumber: 1,
        title: 'Khái niệm & phân loại Học máy',
        focus: 'Lý thuyết',
        mainContents: ['So sánh lập trình truyền thống vs ML', 'Supervised vs Unsupervised learning'],
        tasks: ['GV demo nhận diện ảnh bằng Teachable Machine', 'HS xếp thẻ 6 bài toán vào đúng loại'],
        deliverable: 'Sơ đồ phân biệt lập trình truyền thống, Học có giám sát & không giám sát.',
      },
      {
        periodNumber: 2,
        title: 'Quy trình huấn luyện & đánh giá',
        focus: 'Lý thuyết',
        mainContents: ['Train/Test split', 'Khái niệm quá khớp (overfitting) trực quan', 'Đạo đức dữ liệu'],
        tasks: ['Thảo luận ví dụ dữ liệu huấn luyện bị thiên lệch', 'Tổng kết quy trình 4 bước'],
        deliverable: 'Sơ đồ quy trình xây dựng mô hình Học máy.',
      },
    ],
    sampleQuestions: [
      {
        index: 1,
        type: 'Trắc nghiệm',
        prompt: 'Bài toán "Dự đoán điểm thi tốt nghiệp dựa trên điểm trung bình năm học và số giờ tự học" thuộc loại nào?',
        options: [
          'A. Học có giám sát (hồi quy)',
          'B. Học không giám sát (phân cụm)',
          'C. Sắp xếp mảng',
          'D. Mã hoá dữ liệu',
        ],
        answerHint: 'A. Học có giám sát (hồi quy)',
      },
    ],
    sampleExercises: [
      {
        index: 1,
        title: 'Đề xuất ý tưởng mô hình phân loại rác',
        prompt: 'Mô tả dữ liệu cần thu thập, nhãn phân loại và cách kiểm thử một mô hình nhỏ phân biệt rác tái chế và rác hữu cơ.',
        expectedResult: 'Lời giải hoặc sản phẩm hoàn chỉnh ở mức độ Vận dụng.',
        guidance: 'Chụp nhiều góc ảnh/ánh sáng khác nhau, tách 80% train / 20% test và đo tỉ lệ nhận đúng.',
      },
    ],
    applicationTask:
      'Dùng thử công cụ Google Teachable Machine để tạo mô hình phân biệt 2 tư thế tay (Giơ ngón cái / Bàn tay mở).',
    keywords: ['hoc may', 'machine learning', 'co giam sat', 'khong giam sat', 'teachable machine'],
  }),

  makeLesson12Cs({
    number: 26,
    title: 'Làm quen với Khoa học dữ liệu',
    topicNumber: 7,
    topicCode: 'Chủ đề 7',
    topicName: 'Giải quyết vấn đề với máy tính (Học máy, KHDL & Mô phỏng)',
    printedPageStart: 140,
    printedPageEnd: 144,
    periods: 2,
    ltPeriods: 2,
    thPeriods: 0,
    teachingMode: 'theory',
    objectives: [
      'Trình bày được khái niệm Khoa học dữ liệu (Data Science) và sự giao thoa giữa Toán/Thống kê, Tin học và kiến thức lĩnh vực.',
      'Mô tả được chu trình cơ bản của một dự án Khoa học dữ liệu.',
      'Nhận diện được tầm quan trọng của dữ liệu sạch và vai trò của Khoa học dữ liệu trong đời sống.',
    ],
    sections: [
      '1. Khái niệm và vai trò của Khoa học dữ liệu',
      '2. Ba trụ cột của Khoa học dữ liệu (Toán – Tin học – Chuyên ngành)',
      '3. Quy trình khai thác tri thức từ dữ liệu',
    ],
    warmupPrompt:
      'Các ứng dụng bán hàng hay nghe nhạc biết gợi ý đúng món em thích dựa trên những gì? Dữ liệu thô tự nó có trả lời được ngay không?',
    warmupProduct: 'HS nêu được cần thu thập, làm sạch, phân tích và trực quan hoá dữ liệu.',
    knowledgeHighlights: [
      'Khoa học dữ liệu là lĩnh vực liên ngành rút trích thông tin, hiểu biết và tri thức hữu ích từ dữ liệu lớn.',
      'Dữ liệu thô thường thiếu sót, trùng lặp hoặc nhiễu ("rác vào – rác ra"), nên làm sạch dữ liệu là bước then chốt.',
      'Kết quả phân tích cần được trực quan hoá (biểu đồ, bảng tổng hợp) để con người ra quyết định chính xác.',
    ],
    practiceTasks: [
      'Đặt 3 câu hỏi phân tích có thể trả lời từ bảng dữ liệu điểm số và chuyên cần của một khối lớp.',
      'Chỉ ra 3 lỗi phổ biến trong một bảng dữ liệu khảo sát thực tế (thiếu ô, sai định dạng, ngoại lai vô lí).',
    ],
    equipmentDevices: ['Máy chiếu / Tivi thông minh'],
    softwareTools: ['Bảng tính Google Sheets / Excel minh hoạ'],
    nlsCodes: ['1.2.NC1a', '1.3.NC1a'],
    nlsNotes: {
      '1.2.NC1a': 'Đánh giá chất lượng, độ tin cậy và tính đầy đủ của tập dữ liệu trước khi phân tích.',
      '1.3.NC1a': 'Tổ chức, phân loại và quản lí bộ dữ liệu có cấu trúc phục vụ nghiên cứu.',
    },
    periodOutlines: [
      {
        periodNumber: 1,
        title: 'Khái niệm & ứng dụng Khoa học dữ liệu',
        focus: 'Lý thuyết',
        mainContents: ['Dữ liệu → Thông tin → Tri thức', '3 trụ cột KHDL', 'Ứng dụng y tế, thương mại, giao thông'],
        tasks: ['HS thảo luận ví dụ hệ thống gợi ý & dự báo thời tiết'],
        deliverable: 'Sơ đồ 3 trụ cột và ví dụ thực tế của Khoa học dữ liệu.',
      },
      {
        periodNumber: 2,
        title: 'Quy trình & chất lượng dữ liệu',
        focus: 'Lý thuyết',
        mainContents: ['Đặt câu hỏi → Thu thập → Làm sạch → Phân tích → Truyền đạt', 'Lỗi dữ liệu thường gặp'],
        tasks: ['HS rà lỗi một bảng dữ liệu giả định bị nhiễu'],
        deliverable: 'Danh sách lỗi dữ liệu và cách làm sạch tương ứng.',
      },
    ],
    sampleQuestions: [
      {
        index: 1,
        type: 'Tự luận ngắn',
        prompt: 'Vì sao bước làm sạch dữ liệu thường chiếm nhiều thời gian trong dự án Khoa học dữ liệu?',
        answerHint: 'Vì dữ liệu thu thập thực tế hay bị khuyết, trùng lặp, sai chính tả/đơn vị hoặc chứa giá trị nhiễu; nếu không làm sạch sẽ dẫn đến kết luận sai.',
      },
    ],
    sampleExercises: [
      {
        index: 1,
        title: 'Lên kế hoạch khảo sát học sinh',
        prompt: 'Giả sử muốn tìm hiểu mối liên hệ giữa thời gian ngủ và hiệu quả học tập của lớp, em sẽ thu thập những cột dữ liệu nào và làm sạch ra sao?',
        expectedResult: 'Lời giải hoặc sản phẩm hoàn chỉnh ở mức độ Cơ bản.',
        guidance: 'Cột: số giờ ngủ trung bình (giờ), thời gian dùng điện thoại tối, điểm TB; chuẩn hoá cùng đơn vị.',
      },
    ],
    applicationTask:
      'Tìm một biểu đồ trực quan dữ liệu (vd: trên báo điện tử uy tín) và nhận xét thông điệp chính + 1 điều cần thận trọng khi đọc.',
    keywords: ['khoa hoc du lieu', 'data science', 'lam sach du lieu', 'truc quan hoa'],
  }),

  makeLesson12Cs({
    number: 27,
    title: 'Máy tính và Khoa học dữ liệu',
    topicNumber: 7,
    topicCode: 'Chủ đề 7',
    topicName: 'Giải quyết vấn đề với máy tính (Học máy, KHDL & Mô phỏng)',
    printedPageStart: 145,
    printedPageEnd: 148,
    periods: 2,
    ltPeriods: 1,
    thPeriods: 1,
    teachingMode: 'mixed',
    objectives: [
      'Giải thích được vai trò của máy tính trong việc lưu trữ, tính toán và trực quan hoá dữ liệu lớn (Big Data).',
      'Nhận diện được ưu thế của công cụ lập trình và bảng tính khi phân tích các tập dữ liệu hàng nghìn dòng.',
      'Thực hiện được một số thao tác thống kê mô tả cơ bản trên máy tính (trung bình, trung vị, tần suất, biểu đồ).',
    ],
    sections: [
      '1. Vì sao Khoa học dữ liệu gắn chặt với máy tính?',
      '2. Các công cụ phổ biến (Bảng tính, Python/pandas, trực quan hoá)',
      '3. Thực hành thống kê mô tả nhanh',
    ],
    warmupPrompt:
      'Tính điểm trung bình của 5 bạn rất nhanh trên giấy, nhưng nếu có 50.000 phiếu khảo sát thì con người cần sức mạnh nào của máy tính?',
    warmupProduct: 'HS nêu được tốc độ tính toán, lưu trữ lớn, tự động hoá vẽ biểu đồ và ít sai sót.',
    knowledgeHighlights: [
      'Máy tính hỗ trợ toàn bộ chuỗi: đọc tệp CSV/JSON → lọc/nhóm → thống kê mô tả → trực quan hoá → huấn luyện mô hình.',
      'Bảng tính (Excel/Google Sheets) tiện cho dữ liệu nhỏ–vừa; Python (pandas, matplotlib) mạnh cho dữ liệu lớn và tự động hoá.',
    ],
    practiceTasks: [
      'Mở tệp dữ liệu CSV đơn giản bằng bảng tính hoặc Python để tính mean, median, min, max.',
      'Vẽ biểu đồ cột hoặc biểu đồ đường biểu diễn xu hướng của dữ liệu.',
    ],
    equipmentDevices: ['Phòng máy tính thực hành', 'Máy chiếu'],
    softwareTools: ['Google Sheets / Excel hoặc Python 3 (csv/statistics)'],
    nlsCodes: ['1.3.NC1b', '5.2.NC1b'],
    nlsNotes: {
      '1.3.NC1b': 'Khai thác công cụ số tính toán thống kê mô tả và trực quan hoá bộ dữ liệu.',
      '5.2.NC1b': 'Chọn đúng công cụ (bảng tính hay mã Python) tuỳ quy mô dữ liệu cần xử lí.',
    },
    periodOutlines: [
      {
        periodNumber: 1,
        title: 'Vai trò của máy tính & công cụ phân tích',
        focus: 'Lý thuyết',
        mainContents: ['Đặc trưng dữ liệu lớn (Volume, Velocity, Variety)', 'So sánh Bảng tính vs Python'],
        tasks: ['GV trình diễn nạp CSV nhanh bằng Python/Sheets', 'HS phân biệt tình huống nên dùng công cụ nào'],
        deliverable: 'Ghi chép so sánh và ví dụ công cụ phân tích.',
      },
      {
        periodNumber: 2,
        title: 'Thực hành thống kê mô tả & vẽ biểu đồ',
        focus: 'Thực hành',
        mainContents: ['Hàm AVERAGE/MEDIAN/COUNTIF hoặc csv + statistics', 'Biểu đồ cột & đường'],
        tasks: ['HS xử lí bảng dữ liệu mẫu 30–100 dòng', 'Rút ra 2 nhận xét từ biểu đồ'],
        deliverable: 'Tệp bảng tính hoặc biểu đồ hoàn chỉnh kèm nhận xét.',
      },
    ],
    sampleQuestions: [
      {
        index: 1,
        type: 'Trắc nghiệm',
        prompt: 'Khi dữ liệu có vài giá trị cực lớn (ngoại lai), đại lượng nào phản ánh mức "giữa" ổn định hơn giá trị trung bình?',
        options: ['A. Giá trị lớn nhất (Max)', 'B. Trung vị (Median)', 'C. Tổng (Sum)', 'D. Hiệu (Max - Min)'],
        answerHint: 'B. Trung vị (Median)',
      },
    ],
    sampleExercises: [
      {
        index: 1,
        title: 'So sánh điểm 2 lớp',
        prompt: 'Dựa trên dữ liệu điểm kiểm tra của hai lớp A và B, hãy tính trung bình, trung vị và vẽ biểu đồ cột so sánh phân bố điểm.',
        expectedResult: 'Lời giải hoặc sản phẩm hoàn chỉnh ở mức độ Cơ bản.',
        guidance: 'Dùng PivotTable hoặc COUNTIFS để đếm số học sinh theo từng khoảng điểm.',
      },
    ],
    applicationTask:
      'Thu thập bảng số liệu công khai đơn giản (vd: nhiệt độ 7 ngày tới ở địa phương) và trình bày bằng biểu đồ đường trực quan.',
    keywords: ['may tinh va khoa hoc du lieu', 'big data', 'csv', 'trung vi', 'bieu do'],
  }),

  makeLesson12Cs({
    number: 28,
    title: 'Thực hành trải nghiệm trích rút thông tin và tri thức',
    topicNumber: 7,
    topicCode: 'Chủ đề 7',
    topicName: 'Giải quyết vấn đề với máy tính (Học máy, KHDL & Mô phỏng)',
    printedPageStart: 149,
    printedPageEnd: 154,
    periods: 3,
    ltPeriods: 0,
    thPeriods: 3,
    teachingMode: 'practice',
    objectives: [
      'Thực hiện trọn vẹn một quy trình mini trích rút thông tin & tri thức từ bộ dữ liệu thực tế.',
      'Biết làm sạch dữ liệu thiếu/sai định dạng, tính chỉ số tổng hợp và vẽ biểu đồ đúng loại.',
      'Trình bày được phát hiện (insight) khách quan, có bằng chứng số liệu kèm đề xuất hành động.',
    ],
    sections: [
      'Nhiệm vụ 1. Khám phá và làm sạch dữ liệu',
      'Nhiệm vụ 2. Phân tích, tính toán chỉ số và trực quan hoá',
      'Nhiệm vụ 3. Trình bày thông tin, tri thức rút ra và kiến nghị',
    ],
    warmupPrompt:
      'Đứng trước một bảng dữ liệu bán hàng gồm 500 giao dịch, làm sao chỉ nhìn trong 10 giây mà sếp biết ngay mặt hàng nào bán chạy nhất?',
    warmupProduct: 'HS đề xuất tổng hợp nhóm (PivotTable / groupby) và vẽ biểu đồ cột sắp xếp giảm dần.',
    knowledgeHighlights: [
      'Chọn đúng biểu đồ: cột (so sánh nhóm), đường (xu hướng theo thời gian), tròn (tỉ trọng ít nhóm), phân tán (tương quan 2 biến).',
      'Phân biệt rõ "số liệu quan sát" và "kết luận suy diễn" để tránh ngộ nhận tương quan thành nhân quả.',
    ],
    practiceTasks: [
      'Làm sạch tệp CSV/Sheets mẫu (loại trùng lặp, sửa ô trống/định dạng ngày tháng).',
      'Tạo tối thiểu 2 biểu đồ khác loại và viết bản báo cáo ngắn rút ra 3 phát hiện hữu ích.',
    ],
    equipmentDevices: ['Phòng máy tính thực hành', 'Máy chiếu trình bày nhóm'],
    softwareTools: ['Google Sheets / Excel / Python (pandas, matplotlib nếu có)'],
    nlsCodes: ['1.3.NC1b', '1.2.NC1a', '3.1.NC1a'],
    nlsNotes: {
      '1.3.NC1b': 'Làm sạch, tổng hợp và biến đổi dữ liệu thô thành báo cáo có cấu trúc.',
      '1.2.NC1a': 'Phản biện tính hợp lí của kết luận rút ra từ dữ liệu.',
      '3.1.NC1a': 'Thiết kế trang trình bày trực quan số liệu rõ ràng, thuyết phục.',
    },
    periodOutlines: [
      {
        periodNumber: 1,
        title: 'Khám phá & làm sạch bộ dữ liệu',
        focus: 'Thực hành',
        mainContents: ['Kiểm tra ô thiếu, trùng lặp, ngoại lai', 'Chuẩn hoá định dạng cột'],
        tasks: ['Nhóm làm sạch bộ dữ liệu đề bài', 'Ghi nhật kí những dòng đã chỉnh sửa'],
        deliverable: 'Tệp dữ liệu đã làm sạch (clean_data).',
      },
      {
        periodNumber: 2,
        title: 'Phân tích & vẽ biểu đồ trực quan',
        focus: 'Thực hành',
        mainContents: ['PivotTable / tổng hợp theo nhóm', 'Lựa chọn & tạo biểu đồ dễ đọc'],
        tasks: ['HS tạo 2–3 biểu đồ trả lời câu hỏi phân tích'],
        deliverable: 'Bảng tổng hợp & bộ biểu đồ minh hoạ.',
      },
      {
        periodNumber: 3,
        title: 'Trình bày tri thức & đề xuất',
        focus: 'Thực hành',
        mainContents: ['Diễn giải phát hiện số liệu', 'Đề xuất hành động thực tế & phản biện'],
        tasks: ['Đại diện nhóm trình bày 3–5 phút', 'Cả lớp góp ý chất lượng biểu đồ và lập luận'],
        deliverable: 'Báo cáo mini 1 trang (slide hoặc PDF) hoàn chỉnh.',
      },
    ],
    sampleQuestions: [
      {
        index: 1,
        type: 'Tự luận ngắn',
        prompt: 'Khi nào nên dùng biểu đồ đường thay vì biểu đồ tròn?',
        answerHint: 'Dùng biểu đồ đường khi theo dõi sự thay đổi/xu hướng theo thời gian; dùng biểu đồ tròn khi thể hiện tỉ trọng thành phần trên 100% với ít danh mục.',
      },
    ],
    sampleExercises: [
      {
        index: 1,
        title: 'Phân tích thói quen đọc sách tại thư viện',
        prompt: 'Từ bảng mượn sách theo tháng và thể loại, rút ra thể loại được yêu thích nhất và tháng cao điểm mượn sách.',
        expectedResult: 'Lời giải hoặc sản phẩm hoàn chỉnh ở mức độ Vận dụng.',
        guidance: 'Tạo 2 PivotTable (theo thể loại và theo tháng) rồi trực quan hoá bằng biểu đồ cột/đường.',
      },
    ],
    applicationTask:
      'Đóng gói bản phân tích nhỏ của nhóm thành 1 trang infographic hoặc slide báo cáo dễ hiểu gửi thầy/cô.',
    keywords: ['thuc hanh khoa hoc du lieu', 'trich rut tri thuc', 'pivot table', 'truc quan hoa'],
  }),

  makeLesson12Cs({
    number: 29,
    title: 'Mô phỏng trong giải quyết vấn đề',
    topicNumber: 7,
    topicCode: 'Chủ đề 7',
    topicName: 'Giải quyết vấn đề với máy tính (Học máy, KHDL & Mô phỏng)',
    printedPageStart: 155,
    printedPageEnd: 158,
    periods: 2,
    ltPeriods: 2,
    thPeriods: 0,
    teachingMode: 'theory',
    objectives: [
      'Hiểu được khái niệm mô phỏng (simulation), mô hình toán học/mô hình máy tính và lợi ích của mô phỏng.',
      'Phân tích được các tình huống nên dùng mô phỏng (nguy hiểm, tốn kém, thời gian quá dài hoặc khó lặp lại).',
      'Nêu được giới hạn của mô phỏng (phụ thuộc giả thiết và độ chính xác của mô hình).',
    ],
    sections: [
      '1. Khái niệm mô hình và mô phỏng trên máy tính',
      '2. Vai trò, lợi ích của mô phỏng trong khoa học và đời sống',
      '3. Một số ví dụ mô phỏng tiêu biểu và lưu ý khi sử dụng',
    ],
    warmupPrompt:
      'Trước khi cho phi công mới lái máy bay chở khách thật, hoặc trước khi xây một cây cầu lớn, các kĩ sư thường thử nghiệm bằng cách nào?',
    warmupProduct: 'HS nêu được buồng lái giả lập (flight simulator) và mô phỏng chịu lực trên máy tính.',
    knowledgeHighlights: [
      'Mô phỏng giúp thử nghiệm an toàn, tiết kiệm chi phí, tăng/giảm tốc độ thời gian và dễ lặp lại nhiều kịch bản "nếu... thì...".',
      'Ví dụ điển hình: dự báo thời tiết, mô phỏng luồng giao thông, mô phỏng dịch bệnh, ước lượng số π bằng phương pháp Monte Carlo.',
      'Mọi mô phỏng đều là sự đơn giản hoá thực tế; cần kiểm chứng kết quả mô phỏng với số liệu thực nghiệm.',
    ],
    practiceTasks: [
      'Phân tích 3 lĩnh vực sử dụng mô phỏng máy tính và chỉ rõ lợi ích an toàn/chi phí/thời gian.',
      'Hiểu ý tưởng thí nghiệm mô phỏng tung đồng xu/xúc xắc hoặc tính xấp xỉ số π bằng điểm ngẫu nhiên.',
    ],
    equipmentDevices: ['Máy chiếu / Tivi thông minh'],
    softwareTools: ['PhET Simulations / Python random minh hoạ'],
    nlsCodes: ['5.2.NC1a', '1.2.NC1a'],
    nlsNotes: {
      '5.2.NC1a': 'Nhận diện vấn đề phù hợp áp dụng mô phỏng số thay cho thử nghiệm vật lí tốn kém.',
      '1.2.NC1a': 'Đánh giá giới hạn giả thiết của mô hình mô phỏng trước khi áp dụng ra thực tế.',
    },
    periodOutlines: [
      {
        periodNumber: 1,
        title: 'Khái niệm & lợi ích mô phỏng',
        focus: 'Lý thuyết',
        mainContents: ['Mô hình vs Mô phỏng', 'Khi nào cần mô phỏng', 'Ví dụ công nghiệp & khoa học'],
        tasks: ['GV chiếu clip/demo mô phỏng ngắn', 'HS thảo luận nhóm nêu thêm ví dụ'],
        deliverable: 'Bảng phân loại lợi ích mô phỏng trong 4 lĩnh vực.',
      },
      {
        periodNumber: 2,
        title: 'Mô phỏng ngẫu nhiên & giới hạn',
        focus: 'Lý thuyết',
        mainContents: ['Mô phỏng tung xúc xắc/Monte Carlo trực quan', 'Sai số và kiểm chứng thực tế'],
        tasks: ['HS chạy minh hoạ 100 vs 10.000 lần thử', 'So sánh quy luật số lớn'],
        deliverable: 'Ghi chép quan sát quy luật hội tụ và lưu ý khi tin kết quả mô phỏng.',
      },
    ],
    sampleQuestions: [
      {
        index: 1,
        type: 'Trắc nghiệm',
        prompt: 'Lý do quan trọng nhất để sử dụng mô phỏng động đất/chịu lực thay vì thử nghiệm trực tiếp trên công trình thật là:',
        options: [
          'A. Mô phỏng luôn đúng 100% không cần kiểm tra',
          'B. An toàn, tiết kiệm chi phí và dễ lặp lại nhiều kịch bản khác nhau',
          'C. Không cần sử dụng dữ liệu đầu vào',
          'D. Không cần hiểu kiến thức vật lí',
        ],
        answerHint: 'B. An toàn, tiết kiệm chi phí và dễ lặp lại nhiều kịch bản khác nhau',
      },
    ],
    sampleExercises: [
      {
        index: 1,
        title: 'Ý tưởng mô phỏng đèn giao thông',
        prompt: 'Nêu các biến đầu vào cần có (lưu lượng xe, thời gian đèn xanh/đỏ...) nếu muốn mô phỏng giảm ùn tắc tại một ngã tư gần trường.',
        expectedResult: 'Lời giải hoặc sản phẩm hoàn chỉnh ở mức độ Vận dụng.',
        guidance: 'Lưu lượng xe theo hướng/giờ, thời gian chu kì đèn, số làn đường và tỉ lệ rẽ trái/phải.',
      },
    ],
    applicationTask:
      'Nếu muốn thử nghiệm bằng code Python ngắn, em có thể tung đồng xu ngẫu nhiên 1000 lần và so sánh tỉ lệ mặt ngửa với 50%.',
    keywords: ['mo phong', 'simulation', 'monte carlo', 'giai quyet van de'],
  }),

  makeLesson12Cs({
    number: 30,
    title: 'Ứng dụng mô phỏng trong giáo dục',
    topicNumber: 7,
    topicCode: 'Chủ đề 7',
    topicName: 'Giải quyết vấn đề với máy tính (Học máy, KHDL & Mô phỏng)',
    printedPageStart: 159,
    printedPageEnd: 163,
    periods: 2,
    ltPeriods: 1,
    thPeriods: 1,
    teachingMode: 'mixed',
    objectives: [
      'Trình bày được vai trò của phần mềm mô phỏng trong dạy học các môn Vật lí, Hoá học, Sinh học, Toán học và Tin học.',
      'Biết khai thác an toàn, chủ động các nền tảng mô phỏng trực tuyến uy tín (như PhET, GeoGebra, Desmos, Wokwi).',
      'Đánh giá được ưu điểm và hạn chế của phòng thí nghiệm ảo so với thí nghiệm thực hành truyền thống.',
    ],
    sections: [
      '1. Khám phá một số phần mềm mô phỏng giáo dục phổ biến',
      '2. Lợi ích và giới hạn của học tập qua mô phỏng',
      '3. Thực hành trải nghiệm một thí nghiệm ảo & tổng kết môn Tin học 12 CS',
    ],
    warmupPrompt:
      'Khi học về chuyển động ném xiên, phản ứng hoá học nguy hiểm hay mạch điện tử Arduino mà phòng học thiếu thiết bị, công cụ số nào giúp em "thí nghiệm" ngay trên màn hình?',
    warmupProduct: 'HS kể được một số công cụ như PhET, GeoGebra, Desmos, Tinkercad/Wokwi.',
    knowledgeHighlights: [
      'Phần mềm mô phỏng biến khái niệm trừu tượng thành trực quan, cho phép thay đổi tham số và quan sát ngay kết quả.',
      'Mô phỏng bổ trợ rất tốt nhưng không thay thế hoàn toàn kĩ năng thao tác thật trong phòng thí nghiệm.',
    ],
    practiceTasks: [
      'Thực hiện 1 thí nghiệm mô phỏng trên PhET (mạch điện hoặc quang học) hoặc GeoGebra (đồ thị hàm số).',
      'Ghi lại bảng thay đổi tham số → kết quả quan sát và rút ra quy luật.',
    ],
    equipmentDevices: ['Phòng máy tính có kết nối Internet', 'Máy chiếu'],
    softwareTools: ['PhET Interactive Simulations', 'GeoGebra / Desmos', 'Wokwi (nếu thử mạch số)'],
    nlsCodes: ['5.3.NC1a', '5.2.NC1b'],
    nlsNotes: {
      '5.3.NC1a': 'Khai thác sáng tạo phần mềm mô phỏng để tự khám phá kiến thức liên môn.',
      '5.2.NC1b': 'Lựa chọn công cụ thí nghiệm ảo thích hợp với mục tiêu học tập cụ thể.',
    },
    periodOutlines: [
      {
        periodNumber: 1,
        title: 'Khám phá hệ sinh thái mô phỏng giáo dục',
        focus: 'Lý thuyết',
        mainContents: ['PhET (Lí/Hoá/Sinh)', 'GeoGebra/Desmos (Toán)', 'Mô phỏng mạch/mạng (Tin học)'],
        tasks: ['GV demo tương tác thay đổi thông số trực tiếp', 'HS thảo luận ưu/nhược điểm so với thí nghiệm thật'],
        deliverable: 'Danh sách công cụ mô phỏng tin cậy theo từng môn học.',
      },
      {
        periodNumber: 2,
        title: 'Thực hành thí nghiệm ảo & tổng kết CS 12',
        focus: 'Thực hành',
        mainContents: ['Tự thực hiện 1 bài mô phỏng', 'Ghi báo cáo quan sát ngắn', 'Tổng kết chương trình Tin học 12 CS'],
        tasks: ['HS thay đổi ít nhất 3 mức tham số và ghi kết quả', 'Chia sẻ nhận xét trước lớp'],
        deliverable: 'Phiếu báo cáo thí nghiệm ảo hoàn chỉnh.',
      },
    ],
    sampleQuestions: [
      {
        index: 1,
        type: 'Tự luận ngắn',
        prompt: 'Mô phỏng thí nghiệm ảo có thể thay thế hoàn toàn phòng thí nghiệm thực hành thật không? Vì sao?',
        answerHint: 'Không; thí nghiệm thật rèn kĩ năng thao tác tay, an toàn thiết bị và quan sát sai số thực tế mà mô phỏng lí tưởng hoá không có.',
      },
    ],
    sampleExercises: [
      {
        index: 1,
        title: 'Thí nghiệm ảo GeoGebra / PhET',
        prompt: 'Chọn 1 mô phỏng bất kì trong môn Toán hoặc Vật lí, thay đổi 3 bộ tham số, chụp ảnh màn hình và rút ra kết luận ngắn gọn.',
        expectedResult: 'Lời giải hoặc sản phẩm hoàn chỉnh ở mức độ Cơ bản.',
        guidance: 'Ghi rõ biến độc lập (điều chỉnh) và biến phụ thuộc (kết quả quan sát).',
      },
    ],
    applicationTask:
      'Giới thiệu một mô phỏng miễn phí hữu ích mà em tìm được để ôn thi tốt nghiệp THPT cùng các bạn trong lớp.',
    keywords: ['mo phong giao duc', 'phet', 'geogebra', 'thi nghiem ao', 'tong ket tin 12 cs'],
  }),
];

export const SGK12_CS_KNTT_LESSONS: SgkLessonEntry[] = [
  ...SHARED_CORE_12_CS,
  ...CS_ONLY_12_LESSONS,
];
