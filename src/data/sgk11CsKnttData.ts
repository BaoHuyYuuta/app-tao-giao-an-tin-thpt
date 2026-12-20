import type { SgkLessonEntry } from './sgk10KnttData.ts';
import type { TextbookSeries } from '../types/lessonPlan.ts';
import { SGK11_ICT_KNTT_LESSONS } from './sgk11IctKnttData.ts';

export const SGK11_CS_MAX_PREVIEW_PRINTED_PAGE = 74; // Ảnh trang 76 = tr.in 74 (giữa Bài 15)
export const SGK11_CS_TOC_PAGE = 6; // Mục lục đầy đủ 31 bài (tr.in 4)

export const SGK11_CS_TOPICS: { number: number; code: string; name: string; trackHint: string }[] = [
  { number: 1, code: 'Chủ đề 1', name: 'Máy tính và xã hội tri thức', trackHint: 'Chung' },
  { number: 2, code: 'Chủ đề 2', name: 'Tổ chức lưu trữ, tìm kiếm và trao đổi thông tin', trackHint: 'Chung' },
  { number: 3, code: 'Chủ đề 3', name: 'Đạo đức, pháp luật và văn hoá trong môi trường số', trackHint: 'Chung' },
  { number: 4, code: 'Chủ đề 4', name: 'Giới thiệu các hệ cơ sở dữ liệu', trackHint: 'Chung' },
  { number: 5, code: 'Chủ đề 5', name: 'Hướng nghiệp với tin học', trackHint: 'Chung' },
  { number: 6, code: 'Chủ đề 6', name: 'Kĩ thuật lập trình (Mảng, Tìm kiếm, Sắp xếp, Độ phức tạp, Mô đun)', trackHint: 'CS' },
];

const SGK11_CS_DOC_ID = 'sgk-tin-11-cs-kntt';
const SERIES: TextbookSeries = 'Kết nối tri thức với cuộc sống';

/**
 * Bản mẫu SGK Tin học 11 Định hướng Khoa học máy tính (KNTT, 76 trang ảnh):
 * - Ảnh tr.1–6: Bìa, trang tên sách, Hướng dẫn sử dụng, Lời nói đầu, Mục lục (tr.in 4 -> ảnh tr.6)
 * - Ảnh tr.7–76: Nội dung Bài 1–14 và phần đầu Bài 15 (tr.in 5–74) -> công thức: page = printedPage + 2
 * - Bài 16–31 (tr.in 77–145) chưa có trong bản mẫu, nhưng đã lập chỉ mục và soạn giáo án sẵn theo đúng Mục lục SGK.
 */
export function toSgk11CsImagePage(printedPage: number): number {
  if (printedPage <= 0) return 1;
  if (printedPage <= SGK11_CS_MAX_PREVIEW_PRINTED_PAGE) {
    return printedPage + 2;
  }
  return SGK11_CS_TOC_PAGE;
}

export function fromSgk11CsImagePage(imagePage: number): number | null {
  if (imagePage >= 6 && imagePage <= 76) {
    return imagePage - 2; // tr.in 4..74
  }
  return null;
}

function mapSharedCore11(lesson: SgkLessonEntry): SgkLessonEntry {
  const available = lesson.printedPageStart <= SGK11_CS_MAX_PREVIEW_PRINTED_PAGE;
  const isPartial =
    available && lesson.printedPageEnd > SGK11_CS_MAX_PREVIEW_PRINTED_PAGE;
  const pdfStart = available ? toSgk11CsImagePage(lesson.printedPageStart) : SGK11_CS_TOC_PAGE;
  const pdfEnd = available
    ? toSgk11CsImagePage(Math.min(lesson.printedPageEnd, SGK11_CS_MAX_PREVIEW_PRINTED_PAGE))
    : SGK11_CS_TOC_PAGE;

  return {
    ...lesson,
    id: `tin11-cs-b${lesson.number}`,
    sgkDocId: SGK11_CS_DOC_ID,
    pdfPageStart: pdfStart,
    pdfPageEnd: pdfEnd,
    pdfAvailable: available,
    pdfNote: isPartial
      ? `Bản mẫu 11 CS hiển thị đến tr.in ${SGK11_CS_MAX_PREVIEW_PRINTED_PAGE} (ảnh tr.${pdfEnd}). Giáo án soạn sẵn vẫn đầy đủ cả bài.`
      : undefined,
  };
}

function makeLesson11Cs(
  partial: Omit<
    SgkLessonEntry,
    | 'id'
    | 'shortCode'
    | 'fullTitle'
    | 'grade'
    | 'textbookSeries'
    | 'topicNumber'
    | 'topicCode'
    | 'topicName'
    | 'track'
    | 'pdfPageStart'
    | 'pdfPageEnd'
    | 'sgkDocId'
    | 'pdfAvailable'
  >
): SgkLessonEntry {
  return {
    ...partial,
    id: `tin11-cs-b${partial.number}`,
    shortCode: `Bài ${partial.number}`,
    fullTitle: `Bài ${partial.number}: ${partial.title}`,
    grade: 11,
    textbookSeries: SERIES,
    topicNumber: 6,
    topicCode: 'Chủ đề 6',
    topicName: 'Kĩ thuật lập trình (Mảng, Tìm kiếm, Sắp xếp, Độ phức tạp, Mô đun)',
    track: 'CS',
    pdfPageStart: SGK11_CS_TOC_PAGE,
    pdfPageEnd: SGK11_CS_TOC_PAGE,
    sgkDocId: SGK11_CS_DOC_ID,
    pdfAvailable: false,
  };
}

const SHARED_CORE_11_CS: SgkLessonEntry[] = SGK11_ICT_KNTT_LESSONS.filter(
  (l) => l.number >= 1 && l.number <= 16
).map(mapSharedCore11);

const CS_ONLY_11_LESSONS: SgkLessonEntry[] = [
  makeLesson11Cs({
    number: 17,
    title: 'Dữ liệu mảng một chiều và hai chiều',
    printedPageStart: 81,
    printedPageEnd: 85,
    periods: 2,
    ltPeriods: 2,
    thPeriods: 0,
    teachingMode: 'theory',
    objectives: [
      'Hiểu được cấu trúc dữ liệu mảng một chiều và mảng hai chiều cùng cách lưu trữ liên tiếp trong bộ nhớ.',
      'Biểu diễn được mảng một chiều (list) và mảng hai chiều (danh sách các danh sách) trong Python.',
      'Phân tích được ưu điểm của cấu trúc mảng trong việc quản lí, duyệt và xử lí tập dữ liệu lớn.',
    ],
    sections: [
      '1. Dữ liệu mảng một chiều',
      '2. Dữ liệu mảng hai chiều (ma trận)',
      '3. Lưu trữ và truy cập phần tử mảng trong Python',
    ],
    warmupPrompt:
      'Nếu cần lưu điểm môn Tin học của 45 học sinh trong lớp hoặc bảng điểm gồm 45 học sinh × 10 môn học, em có thể đặt 45 hay 450 biến riêng lẻ không? Có cách nào tổ chức dữ liệu gọn hơn?',
    warmupProduct: 'HS đề xuất được ý tưởng gom các giá trị cùng loại vào một danh sách hoặc bảng.',
    knowledgeHighlights: [
      'Mảng một chiều là dãy các phần tử cùng kiểu, được truy cập bằng một chỉ số (từ 0 đến n - 1).',
      'Mảng hai chiều có thể hiểu là bảng gồm m hàng × n cột, truy cập phần tử bằng cặp chỉ số [hàng][cột].',
      'Trong Python, list biểu diễn mảng một chiều linh hoạt; list lồng nhau biểu diễn mảng hai chiều.',
    ],
    practiceTasks: [
      'Phân biệt chỉ số và giá trị của phần tử trong mảng một chiều A = [12, 5, 9, 21, 7].',
      'Viết câu lệnh khởi tạo bảng 3×4 lưu điểm kiểm tra của 3 tổ trong Python và truy cập phần tử ở hàng 2, cột 3.',
    ],
    equipmentDevices: ['Máy chiếu / Tivi thông minh', 'Máy tính giáo viên', 'Phiếu học tập nhóm'],
    softwareTools: ['Python 3 (IDLE / Thonny / VS Code)'],
    nlsCodes: ['3.4.NC1a', '5.2.NC1a'],
    nlsNotes: {
      '3.4.NC1a': 'Tổ chức dữ liệu dạng mảng một chiều và hai chiều để viết chương trình giải bài toán thực tế.',
      '5.2.NC1a': 'Lựa chọn cấu trúc dữ liệu phù hợp với quy mô và hình dạng thông tin cần xử lí.',
    },
    periodOutlines: [
      {
        periodNumber: 1,
        title: 'Khái niệm mảng một chiều & thao tác duyệt cơ bản',
        focus: 'Lý thuyết',
        mainContents: ['Cấu trúc mảng 1 chiều', 'Chỉ số và truy cập phần tử', 'So sánh list Python với mảng'],
        tasks: ['GV minh hoạ ô nhớ liên tiếp trên bảng/slide', 'HS trả lời nhanh giá trị theo chỉ số'],
        deliverable: 'Sơ đồ cấu trúc mảng 1 chiều và ví dụ truy cập phần tử.',
      },
      {
        periodNumber: 2,
        title: 'Mảng hai chiều (ma trận) & ứng dụng',
        focus: 'Lý thuyết',
        mainContents: ['Biểu diễn bảng số bằng mảng 2 chiều', 'Duyệt hàng – cột với hai vòng lặp lồng nhau'],
        tasks: ['HS chuyển bảng điểm thực tế sang mảng 2 chiều', 'Thảo luận cách tính tổng từng hàng/cột'],
        deliverable: 'Đoạn mã giả/Python khởi tạo và duyệt mảng 2 chiều.',
      },
    ],
    sampleQuestions: [
      {
        index: 1,
        type: 'Trắc nghiệm',
        prompt: 'Trong Python, phần tử ở hàng thứ 2, cột thứ 3 của ma trận A (đánh chỉ số từ 0) được truy cập bằng:',
        options: ['A. A[2][3]', 'B. A[1][2]', 'C. A[3][2]', 'D. A(1,2)'],
        answerHint: 'B. A[1][2]',
      },
      {
        index: 2,
        type: 'Tự luận ngắn',
        prompt: 'Vì sao không nên dùng hàng chục biến rời rạc để lưu nhiệt độ trung bình 30 ngày trong tháng?',
        answerHint: 'Khó quản lí, không thể dùng vòng lặp duyệt tự động, khó tính tổng/trung bình/tìm max-min và khó mở rộng khi số ngày thay đổi.',
      },
    ],
    sampleExercises: [
      {
        index: 1,
        title: 'Đoạn chương trình tính tổng đường chéo chính',
        prompt: 'Cho ma trận vuông A kích thước n×n. Hãy mô tả thuật toán (bằng mã giả hoặc Python) tính tổng các phần tử trên đường chéo chính (i == j).',
        expectedResult: 'Lời giải hoặc sản phẩm hoàn chỉnh ở mức độ Cơ bản.',
        guidance: 'Dùng một vòng lặp for i in range(n): s += A[i][i].',
      },
    ],
    applicationTask:
      'Đề xuất cách dùng mảng hai chiều để biểu diễn lịch trực nhật hoặc sơ đồ chỗ ngồi của lớp em và mô tả cách tra cứu học sinh ngồi ở bàn thứ i, ghế thứ j.',
    keywords: ['mang mot chieu', 'mang hai chieu', 'ma tran', 'list', 'khoa hoc may tinh', 'lap trinh'],
  }),

  makeLesson11Cs({
    number: 18,
    title: 'Thực hành dữ liệu mảng một chiều và hai chiều',
    printedPageStart: 86,
    printedPageEnd: 88,
    periods: 2,
    ltPeriods: 0,
    thPeriods: 2,
    teachingMode: 'practice',
    objectives: [
      'Viết và chạy thành thạo chương trình nhập, xuất, duyệt và thống kê trên mảng một chiều.',
      'Viết được chương trình thao tác với ma trận (mảng hai chiều): tính tổng hàng/cột, tìm phần tử lớn nhất.',
      'Kiểm thử chương trình với nhiều bộ dữ liệu khác nhau và xử lí lỗi chỉ số ngoài phạm vi (IndexError).',
    ],
    sections: [
      'Nhiệm vụ 1. Nhập và thống kê mảng một chiều',
      'Nhiệm vụ 2. Xử lí bảng điểm dạng mảng hai chiều',
      'Luyện tập & Vận dụng mở rộng',
    ],
    warmupPrompt:
      'Khi truy cập A[n] trong một list có n phần tử (đánh số từ 0 đến n-1), chương trình Python sẽ báo lỗi gì và cần tránh thế nào?',
    warmupProduct: 'HS nhận diện lỗi IndexError và nắm quy tắc chỉ số hợp lệ 0 ≤ i ≤ n - 1.',
    knowledgeHighlights: [
      'Nhập nhanh mảng 1 chiều từ bàn phím: a = list(map(int, input().split())).',
      'Nhập mảng 2 chiều m hàng: A = [list(map(int, input().split())) for _ in range(m)].',
      'Duyệt bằng chỉ số (range(len(A))) phù hợp khi cần cập nhật giá trị hoặc xét vị trí.',
    ],
    practiceTasks: [
      'Viết chương trình nhập dãy n số nguyên, in ra các số chẵn, giá trị lớn nhất và vị trí đầu tiên xuất hiện.',
      'Viết chương trình nhập bảng điểm m học sinh × k môn học, tính điểm trung bình từng học sinh.',
    ],
    equipmentDevices: ['Phòng máy tính thực hành', 'Máy chiếu hướng dẫn'],
    softwareTools: ['Python 3 (IDLE / Thonny / VS Code)'],
    nlsCodes: ['3.4.NC1a', '5.1.NC1b'],
    nlsNotes: {
      '3.4.NC1a': 'Cài đặt chương trình xử lí mảng 1 chiều và 2 chiều giải quyết bài toán quản lí số liệu.',
      '5.1.NC1b': 'Phát hiện và sửa lỗi chỉ số (IndexError), lỗi ép kiểu dữ liệu khi nhập mảng.',
    },
    periodOutlines: [
      {
        periodNumber: 1,
        title: 'Thực hành mảng một chiều',
        focus: 'Thực hành',
        mainContents: ['Nhập/xuất mảng 1 chiều', 'Tìm max/min, đếm và lọc phần tử theo điều kiện'],
        tasks: ['HS code Nhiệm vụ 1 cá nhân/cặp đôi', 'Kiểm thử bộ số âm, mảng 1 phần tử'],
        deliverable: 'Tệp Python bai18_nv1.py chạy đúng với ít nhất 3 bộ test.',
      },
      {
        periodNumber: 2,
        title: 'Thực hành mảng hai chiều',
        focus: 'Thực hành',
        mainContents: ['Nhập ma trận m×n', 'Tính tổng hàng, tổng cột và trung bình bảng điểm'],
        tasks: ['HS code Nhiệm vụ 2', 'Đối chiếu kết quả giữa các nhóm và tối ưu mã'],
        deliverable: 'Tệp Python bai18_nv2.py hoàn chỉnh, in bảng gọn gàng.',
      },
    ],
    sampleQuestions: [
      {
        index: 1,
        type: 'Tự luận ngắn',
        prompt: 'Khi muốn kiểm tra xem mảng A có rỗng hay không trước khi tìm max, ta cần làm gì?',
        answerHint: 'Kiểm tra if len(A) == 0: thông báo mảng rỗng trước khi gán m = A[0].',
      },
    ],
    sampleExercises: [
      {
        index: 1,
        title: 'Ma trận chuyển vị',
        prompt: 'Nhập ma trận A kích thước m×n và in ra ma trận chuyển vị B kích thước n×m (B[j][i] = A[i][j]).',
        expectedResult: 'Lời giải hoặc sản phẩm hoàn chỉnh ở mức độ Vận dụng.',
        guidance: 'Duyệt j từ 0..n-1 làm hàng mới, i từ 0..m-1 để in A[i][j].',
      },
    ],
    applicationTask:
      'Mở rộng chương trình bảng điểm để đánh dấu học sinh có điểm trung bình cao nhất và liệt kê các môn có điểm dưới 5.0.',
    keywords: ['thuc hanh mang', 'python list', 'ma tran', 'indexerror'],
  }),

  makeLesson11Cs({
    number: 19,
    title: 'Bài toán tìm kiếm',
    printedPageStart: 89,
    printedPageEnd: 93,
    periods: 2,
    ltPeriods: 2,
    thPeriods: 0,
    teachingMode: 'theory',
    objectives: [
      'Trình bày được ý tưởng và các bước thực hiện của thuật toán tìm kiếm tuần tự (Sequential Search).',
      'Trình bày được ý tưởng, điều kiện áp dụng và các bước của thuật toán tìm kiếm nhị phân (Binary Search).',
      'So sánh được số bước lặp trung bình/tối đa và phạm vi áp dụng của hai thuật toán.',
    ],
    sections: [
      '1. Bài toán tìm kiếm và tìm kiếm tuần tự',
      '2. Thuật toán tìm kiếm nhị phân',
      '3. So sánh tìm kiếm tuần tự và tìm kiếm nhị phân',
    ],
    warmupPrompt:
      'Để tìm một từ trong từ điển dày 1000 trang, em lật từng trang từ trang 1 hay mở ở giữa rồi loại bỏ một nửa số trang sau mỗi lần so sánh?',
    warmupProduct: 'HS giải thích được vì sao việc chia đôi phạm vi tìm kiếm nhanh hơn nhiều.',
    knowledgeHighlights: [
      'Tìm kiếm tuần tự duyệt lần lượt từng phần tử từ đầu đến cuối; dùng được cho mọi dãy (chưa cần sắp xếp).',
      'Tìm kiếm nhị phân chỉ áp dụng được khi dãy ĐÃ ĐƯỢC SẮP XẾP (tăng hoặc giảm dần).',
      'Sau mỗi phép so sánh với phần tử giữa, tìm kiếm nhị phân loại bỏ được một nửa đoạn tìm kiếm.',
    ],
    practiceTasks: [
      'Mô phỏng từng bước tìm kiếm nhị phân giá trị k = 23 trong dãy [4, 9, 13, 18, 23, 31, 45, 52].',
      'Chỉ ra trường hợp tìm kiếm nhị phân trả về sai kết quả nếu dãy đầu vào chưa được sắp xếp.',
    ],
    equipmentDevices: ['Máy chiếu / Tivi thông minh', 'Thẻ số giấy minh hoạ thuật toán'],
    softwareTools: ['Slide mô phỏng tìm kiếm tuần tự & nhị phân', 'Python 3'],
    nlsCodes: ['3.4.NC1a', '1.2.NC1a'],
    nlsNotes: {
      '3.4.NC1a': 'Mô tả chính xác thuật toán tìm kiếm tuần tự và nhị phân bằng ngôn ngữ tự nhiên hoặc mã giả.',
      '1.2.NC1a': 'Đánh giá điều kiện tiền đề và hiệu quả của từng giải pháp tìm kiếm dữ liệu.',
    },
    periodOutlines: [
      {
        periodNumber: 1,
        title: 'Tìm kiếm tuần tự',
        focus: 'Lý thuyết',
        mainContents: ['Phát biểu bài toán tìm kiếm', 'Quy trình và mã giả tìm kiếm tuần tự'],
        tasks: ['Trò chơi tìm số bí mật trên dãy chưa sắp xếp', 'Phân tích số phép so sánh ít nhất/nhiều nhất'],
        deliverable: 'Lưu đồ/mã giả tìm kiếm tuần tự và ví dụ mô phỏng.',
      },
      {
        periodNumber: 2,
        title: 'Tìm kiếm nhị phân & so sánh',
        focus: 'Lý thuyết',
        mainContents: ['Điều kiện sắp xếp trước', 'Biến left, right, mid', 'So sánh số bước với tuần tự'],
        tasks: ['HS mô phỏng bảng bước lặp left–right–mid', 'So sánh trên dãy 1 triệu phần tử'],
        deliverable: 'Bảng trace tìm kiếm nhị phân và bảng so sánh 2 thuật toán.',
      },
    ],
    sampleQuestions: [
      {
        index: 1,
        type: 'Trắc nghiệm',
        prompt: 'Điều kiện bắt buộc để áp dụng đúng thuật toán tìm kiếm nhị phân là:',
        options: [
          'A. Dãy phải có số phần tử là lũy thừa của 2',
          'B. Dãy đã được sắp xếp theo thứ tự tăng hoặc giảm dần',
          'C. Mọi phần tử trong dãy phải là số dương',
          'D. Không có điều kiện gì đặc biệt',
        ],
        answerHint: 'B. Dãy đã được sắp xếp theo thứ tự tăng hoặc giảm dần',
      },
      {
        index: 2,
        type: 'Tự luận ngắn',
        prompt: 'Với dãy đã sắp xếp gồm 1024 phần tử, tìm kiếm nhị phân cần tối đa khoảng bao nhiêu phép so sánh?',
        answerHint: 'Khoảng 10–11 phép so sánh (vì 2^10 = 1024).',
      },
    ],
    sampleExercises: [
      {
        index: 1,
        title: 'Bảng vết tìm kiếm nhị phân',
        prompt: 'Lập bảng các giá trị left, right, mid, A[mid] khi tìm x = 15 trong A = [2, 5, 8, 12, 15, 19, 24, 30, 35].',
        expectedResult: 'Lời giải hoặc sản phẩm hoàn chỉnh ở mức độ Cơ bản.',
        guidance: 'B1: left=0, right=8, mid=4 -> A[4]=15 (tìm thấy ngay ở bước 1!).',
      },
    ],
    applicationTask:
      'Nêu 2 tình huống thực tế (vd: tra danh bạ, tra số báo danh) nên dùng tìm kiếm nhị phân và 1 tình huống chỉ dùng được tìm kiếm tuần tự.',
    keywords: ['tim kiem tuan tu', 'tim kiem nhi phan', 'binary search', 'sequential search', 'thuat toan'],
  }),

  makeLesson11Cs({
    number: 20,
    title: 'Thực hành bài toán tìm kiếm',
    printedPageStart: 94,
    printedPageEnd: 98,
    periods: 2,
    ltPeriods: 0,
    thPeriods: 2,
    teachingMode: 'practice',
    objectives: [
      'Cài đặt được hàm tìm kiếm tuần tự và hàm tìm kiếm nhị phân bằng Python.',
      'Mở rộng được thuật toán để đếm số phép so sánh hoặc tìm phần tử dạng chuỗi (vd: tên học sinh).',
      'So sánh thời gian/số bước chạy thực tế trên dữ liệu lớn.',
    ],
    sections: [
      'Nhiệm vụ 1. Cài đặt tìm kiếm tuần tự',
      'Nhiệm vụ 2. Cài đặt tìm kiếm nhị phân và đếm số bước',
      'Luyện tập & Vận dụng',
    ],
    warmupPrompt:
      'Trong Python, vòng lặp while left <= right: có thể rơi vào vòng lặp vô hạn nếu ta cập nhật left hoặc right sai cách ở đâu?',
    warmupProduct: 'HS nêu đúng quy tắc left = mid + 1 và right = mid - 1.',
    knowledgeHighlights: [
      'Khi không tìm thấy giá trị, quy ước hàm trả về -1.',
      'Tìm kiếm trên dữ liệu chuỗi cần chú ý chuẩn hoá chữ hoa/thường hoặc dấu tiếng Việt nếu cần.',
      'Cài đặt thêm biến đếm bước so sánh giúp quan sát trực quan chênh lệch hiệu năng.',
    ],
    practiceTasks: [
      'Viết hàm linear_search(a, k) và binary_search(a, k) trả về chỉ số hoặc -1.',
      'So sánh số phép so sánh khi tìm cùng một khoá trên dãy 1000 số đã sắp xếp.',
    ],
    equipmentDevices: ['Phòng máy tính thực hành', 'Máy chiếu hướng dẫn'],
    softwareTools: ['Python 3 (IDLE / Thonny / VS Code)'],
    nlsCodes: ['3.4.NC1a', '5.1.NC1b'],
    nlsNotes: {
      '3.4.NC1a': 'Cài đặt thành công hai thuật toán tìm kiếm kinh điển dưới dạng hàm tái sử dụng.',
      '5.1.NC1b': 'Kiểm tra và khắc phục lỗi lặp vô hạn hoặc sai biên left/right khi tìm kiếm nhị phân.',
    },
    periodOutlines: [
      {
        periodNumber: 1,
        title: 'Cài đặt & kiểm thử tìm kiếm tuần tự',
        focus: 'Thực hành',
        mainContents: ['Hàm linear_search', 'Trường hợp có/không tồn tại phần tử, phần tử trùng lặp'],
        tasks: ['HS lập trình Nhiệm vụ 1', 'Kiểm tra tìm phần tử đầu, giữa, cuối và không tồn tại'],
        deliverable: 'Tệp Python search_linear.py hoạt động chính xác.',
      },
      {
        periodNumber: 2,
        title: 'Cài đặt tìm kiếm nhị phân & so sánh số bước',
        focus: 'Thực hành',
        mainContents: ['Hàm binary_search', 'Thống kê số phép so sánh với mảng lớn'],
        tasks: ['HS cài đặt binary_search', 'Thử nghiệm với n = 100, 1000, 10000'],
        deliverable: 'Tệp Python search_compare.py in bảng so sánh số phép so sánh.',
      },
    ],
    sampleQuestions: [
      {
        index: 1,
        type: 'Tự luận ngắn',
        prompt: 'Nếu mảng có nhiều phần tử cùng bằng k, tìm kiếm nhị phân thông thường có chắc trả về chỉ số đầu tiên không?',
        answerHint: 'Không chắc; nếu cần chỉ số đầu tiên, khi thấy A[mid] == k ta lưu kết quả rồi tiếp tục dịch right = mid - 1.',
      },
    ],
    sampleExercises: [
      {
        index: 1,
        title: 'Tìm kiếm tên học sinh',
        prompt: 'Cho danh sách tên học sinh đã sắp xếp theo bảng chữ cái. Cài đặt hàm tìm kiếm nhị phân kiểm tra một tên có trong danh sách hay không.',
        expectedResult: 'Lời giải hoặc sản phẩm hoàn chỉnh ở mức độ Vận dụng.',
        guidance: 'Dùng phép so sánh chuỗi chuẩn <, >, == (hoặc .lower()).',
      },
    ],
    applicationTask:
      'Viết chương trình mini tra cứu số điện thoại/mã sách thư viện cho phép nhập từ khoá và hiển thị thời gian tìm kiếm thực tế.',
    keywords: ['thuc hanh tim kiem', 'binary_search', 'linear_search', 'python'],
  }),

  makeLesson11Cs({
    number: 21,
    title: 'Các thuật toán sắp xếp đơn giản',
    printedPageStart: 99,
    printedPageEnd: 103,
    periods: 2,
    ltPeriods: 2,
    thPeriods: 0,
    teachingMode: 'theory',
    objectives: [
      'Trình bày được ý tưởng và từng bước của thuật toán sắp xếp chọn (Selection Sort).',
      'Trình bày được ý tưởng của thuật toán sắp xếp chèn (Insertion Sort) và sắp xếp nổi bọt (Bubble Sort).',
      'Mô phỏng được từng vòng lặp của 3 thuật toán sắp xếp đơn giản trên dãy số nhỏ.',
    ],
    sections: [
      '1. Thuật toán sắp xếp chọn (Selection Sort)',
      '2. Thuật toán sắp xếp chèn (Insertion Sort)',
      '3. Thuật toán sắp xếp nổi bọt (Bubble Sort)',
    ],
    warmupPrompt:
      'Khi xếp 7 quân bài trên tay theo thứ tự tăng dần, em thường làm theo cách nào? Cách đó giống với thuật toán sắp xếp nào?',
    warmupProduct: 'HS mô tả tự nhiên cách chèn hoặc chọn phần tử nhỏ nhất đưa về đầu.',
    knowledgeHighlights: [
      'Selection Sort: ở bước i, tìm phần tử nhỏ nhất trong đoạn [i..n-1] rồi đổi chỗ với A[i].',
      'Insertion Sort: lấy phần tử A[i] và chèn vào đúng vị trí trong đoạn đầu [0..i-1] đã sắp xếp.',
      'Bubble Sort: liên tục so sánh và đổi chỗ hai phần tử kề nhau sai thứ tự để phần tử lớn nhất "nổi" về cuối.',
    ],
    practiceTasks: [
      'Mô phỏng trạng thái dãy [29, 10, 14, 37, 13] sau mỗi vòng lặp ngoài của Selection Sort và Bubble Sort.',
      'So sánh số lần đổi chỗ trung bình giữa Selection Sort và Bubble Sort.',
    ],
    equipmentDevices: ['Máy chiếu / Tivi thông minh', 'Bộ thẻ số cầm tay cho HS xếp trực tiếp'],
    softwareTools: ['Trang minh hoạ sắp xếp / Slide động'],
    nlsCodes: ['3.4.NC1a', '1.2.NC1a'],
    nlsNotes: {
      '3.4.NC1a': 'Phân tích logic và biểu diễn 3 thuật toán sắp xếp đơn giản bằng mã giả rõ ràng.',
      '1.2.NC1a': 'So sánh trực quan hành vi hoán đổi/dịch chuyển của các thuật toán trên cùng bộ dữ liệu.',
    },
    periodOutlines: [
      {
        periodNumber: 1,
        title: 'Sắp xếp chọn & Sắp xếp chèn',
        focus: 'Lý thuyết',
        mainContents: ['Ý tưởng Selection Sort', 'Ý tưởng Insertion Sort', 'Trace ví dụ nhỏ'],
        tasks: ['HS dùng thẻ số mô phỏng tại bàn', 'Hoàn thành phiếu trạng thái sau từng bước i'],
        deliverable: 'Phiếu mô phỏng Selection Sort và Insertion Sort.',
      },
      {
        periodNumber: 2,
        title: 'Sắp xếp nổi bọt & tổng kết',
        focus: 'Lý thuyết',
        mainContents: ['Cơ chế đổi chỗ kề nhau của Bubble Sort', 'Cờ hiệu dừng sớm', 'Bảng so sánh 3 thuật toán'],
        tasks: ['GV chiếu hoạt ảnh Bubble Sort', 'HS lập bảng phân biệt cơ chế & ưu/nhược điểm'],
        deliverable: 'Bảng tổng hợp 3 thuật toán sắp xếp đơn giản.',
      },
    ],
    sampleQuestions: [
      {
        index: 1,
        type: 'Trắc nghiệm',
        prompt: 'Thuật toán nào luôn chọn phần tử nhỏ nhất trong phần chưa sắp xếp đưa về đầu phần đó?',
        options: ['A. Bubble Sort', 'B. Selection Sort', 'C. Insertion Sort', 'D. Binary Search'],
        answerHint: 'B. Selection Sort',
      },
      {
        index: 2,
        type: 'Tự luận ngắn',
        prompt: 'Trong trường hợp dãy ban đầu đã gần như sắp xếp xong, thuật toán nào trong 3 thuật toán trên thường chạy nhanh nhất?',
        answerHint: 'Insertion Sort (chỉ tốn khoảng n phép so sánh, hầu như không phải dịch chuyển).',
      },
    ],
    sampleExercises: [
      {
        index: 1,
        title: 'Trace sắp xếp chèn',
        prompt: 'Trình bày trạng thái dãy [7, 3, 5, 2, 6] sau mỗi lần chèn i = 1, 2, 3, 4 của thuật toán Insertion Sort.',
        expectedResult: 'Lời giải hoặc sản phẩm hoàn chỉnh ở mức độ Cơ bản.',
        guidance: 'i=1:[3,7,5,2,6]; i=2:[3,5,7,2,6]; i=3:[2,3,5,7,6]; i=4:[2,3,5,6,7].',
      },
    ],
    applicationTask:
      'Giải thích cách sắp xếp danh sách học sinh theo điểm giảm dần; nếu bằng điểm thì xếp theo tên A→Z.',
    keywords: ['sap xep chon', 'sap xep chen', 'sap xep noi bot', 'selection sort', 'insertion sort', 'bubble sort'],
  }),

  makeLesson11Cs({
    number: 22,
    title: 'Thực hành bài toán sắp xếp',
    printedPageStart: 104,
    printedPageEnd: 105,
    periods: 2,
    ltPeriods: 0,
    thPeriods: 2,
    teachingMode: 'practice',
    objectives: [
      'Cài đặt được cả 3 hàm sắp xếp chọn, sắp xếp chèn, sắp xếp nổi bọt bằng Python.',
      'Chỉnh sửa thuật toán để sắp xếp giảm dần hoặc sắp xếp danh sách bản ghi/bộ (tuple) theo tiêu chí.',
      'Kiểm chứng kết quả và so sánh số lần so sánh/hoán đổi.',
    ],
    sections: [
      'Nhiệm vụ 1. Cài đặt Selection Sort, Insertion Sort và Bubble Sort',
      'Nhiệm vụ 2. Sắp xếp dữ liệu thực tế (tên, điểm học sinh)',
    ],
    warmupPrompt:
      'Trong Python, để đổi chỗ hai phần tử A[i] và A[j], ta có cần biến tạm temp hay có thể dùng cú pháp ngắn gọn nào?',
    warmupProduct: 'HS viết đúng cú pháp A[i], A[j] = A[j], A[i].',
    knowledgeHighlights: [
      'Đổi điều kiện > thành < để chuyển nhanh từ sắp xếp tăng dần sang giảm dần.',
      'Khi sắp xếp danh sách cặp (tên, điểm), chỉ cần so sánh khoá thứ hai x[1] và hoán đổi cả cặp.',
    ],
    practiceTasks: [
      'Viết 3 hàm sort và in mảng sau mỗi vòng lặp ngoài để tự kiểm chứng đúng thuật toán.',
      'Sắp xếp bảng điểm lớp học theo thứ tự giảm dần và in Top 3 học sinh điểm cao nhất.',
    ],
    equipmentDevices: ['Phòng máy tính thực hành', 'Máy chiếu'],
    softwareTools: ['Python 3 (IDLE / Thonny / VS Code)'],
    nlsCodes: ['3.4.NC1a', '5.1.NC1b'],
    nlsNotes: {
      '3.4.NC1a': 'Cài đặt và tuỳ biến 3 thuật toán sắp xếp cơ bản trên Python.',
      '5.1.NC1b': 'In trung gian và đối chiếu với vết tay để phát hiện lỗi logic vòng lặp.',
    },
    periodOutlines: [
      {
        periodNumber: 1,
        title: 'Cài đặt 3 thuật toán sắp xếp cơ bản',
        focus: 'Thực hành',
        mainContents: ['Code Selection Sort, Insertion Sort, Bubble Sort', 'Kiểm tra kết quả với mảng ngẫu nhiên'],
        tasks: ['HS code và chạy thử từng hàm', 'Đếm số phép so sánh/hoán đổi'],
        deliverable: 'Tệp sorting_basic.py gồm 3 hàm chạy đúng.',
      },
      {
        periodNumber: 2,
        title: 'Sắp xếp dữ liệu có cấu trúc',
        focus: 'Thực hành',
        mainContents: ['Sắp xếp giảm dần', 'Sắp xếp cặp (tên, điểm)'],
        tasks: ['HS hoàn thành Nhiệm vụ 2', 'So sánh với hàm sorted() có sẵn của Python'],
        deliverable: 'Chương trình xếp hạng học sinh hoàn chỉnh.',
      },
    ],
    sampleQuestions: [
      {
        index: 1,
        type: 'Tự luận ngắn',
        prompt: 'Trong hàm Bubble Sort, biến cờ swapped = False giúp ích gì?',
        answerHint: 'Nếu một lượt duyệt không có phép đổi chỗ nào, dãy đã sắp xếp xong nên có thể thoát sớm.',
      },
    ],
    sampleExercises: [
      {
        index: 1,
        title: 'Sắp xếp danh sách sách theo năm xuất bản',
        prompt: 'Cho danh sách các bộ (ten_sach, nam_xb). Hãy sắp xếp tăng dần theo năm xuất bản bằng Insertion Sort.',
        expectedResult: 'Lời giải hoặc sản phẩm hoàn chỉnh ở mức độ Vận dụng.',
        guidance: 'So sánh arr[j][1] > key[1] khi dịch chuyển phần tử.',
      },
    ],
    applicationTask:
      'Kết hợp thuật toán sắp xếp (Bài 22) và tìm kiếm nhị phân (Bài 20) vào một chương trình quản lí điểm kiểm tra nhỏ.',
    keywords: ['thuc hanh sap xep', 'python sort', 'bubble sort', 'selection sort'],
  }),

  makeLesson11Cs({
    number: 23,
    title: 'Kiểm thử và đánh giá chương trình',
    printedPageStart: 106,
    printedPageEnd: 110,
    periods: 2,
    ltPeriods: 1,
    thPeriods: 1,
    teachingMode: 'mixed',
    objectives: [
      'Hiểu được mục tiêu của kiểm thử (testing) và phân biệt kiểm thử hộp đen vs hộp trắng ở mức độ trực quan.',
      'Thiết kế được bộ dữ liệu kiểm thử (test cases) bao quát trường hợp bình thường, biên và đặc biệt.',
      'Đánh giá được tính đúng đắn, dễ đọc và hiệu quả cơ bản của một chương trình.',
    ],
    sections: [
      '1. Kiểm thử chương trình và các loại lỗi thường gặp',
      '2. Thiết kế bộ dữ liệu kiểm thử (Test case)',
      '3. Đánh giá chương trình (tính đúng đắn, tính rõ ràng, hiệu quả)',
    ],
    warmupPrompt:
      'Một chương trình giải phương trình bậc 2 chạy đúng với x² - 5x + 6 = 0 thì đã chắc chắn đúng với mọi bộ hệ số (a, b, c) chưa?',
    warmupProduct: 'HS nêu được các trường hợp dễ sót: a = 0, Δ = 0, Δ < 0, a=b=c=0.',
    knowledgeHighlights: [
      'Lỗi chương trình gồm: lỗi cú pháp (syntax), lỗi thực thi (runtime) và lỗi logic (khó phát hiện nhất).',
      'Test case tốt cần có: dữ liệu thông thường, dữ liệu biên (0, âm, rỗng, rất lớn) và dữ liệu không hợp lệ.',
      'Đánh giá chương trình dựa trên: đúng đắn, chạy nhanh/tốn ít bộ nhớ, dễ đọc – dễ bảo trì.',
    ],
    practiceTasks: [
      'Lập bảng test case đầy đủ cho hàm kiểm tra số nguyên tố hoặc hàm giải phương trình bậc 2.',
      'Phát hiện và sửa lỗi logic trong một đoạn mã Python cho sẵn.',
    ],
    equipmentDevices: ['Máy chiếu', 'Phòng máy tính'],
    softwareTools: ['Python 3 (có thể dùng assert hoặc pytest đơn giản)'],
    nlsCodes: ['5.1.NC1b', '3.4.NC1a'],
    nlsNotes: {
      '5.1.NC1b': 'Lập kế hoạch kiểm thử hệ thống, phát hiện lỗi biên và gỡ lỗi chương trình.',
      '3.4.NC1a': 'Viết hàm kèm câu lệnh assert/kiểm chứng để bảo đảm độ tin cậy phần mềm.',
    },
    periodOutlines: [
      {
        periodNumber: 1,
        title: 'Phân loại lỗi & thiết kế test case',
        focus: 'Lý thuyết',
        mainContents: ['Lỗi cú pháp, runtime, logic', 'Nguyên tắc chọn test biên và ngoại lệ'],
        tasks: ['HS phân tích ví dụ tính tam giác/PT bậc 2', 'Lập bảng input – output mong đợi'],
        deliverable: 'Bảng test case ít nhất 6 trường hợp cho 1 bài toán.',
      },
      {
        periodNumber: 2,
        title: 'Thực hành săn lỗi & đánh giá code',
        focus: 'Thực hành',
        mainContents: ['Chạy thử bộ test với assert', 'Đánh giá khả năng đọc hiểu & đặt tên biến'],
        tasks: ['HS tìm bug trong 2 đoạn chương trình mẫu', 'Viết lại code sạch hơn'],
        deliverable: 'Phiên bản chương trình đã sửa lỗi kèm test pass 100%.',
      },
    ],
    sampleQuestions: [
      {
        index: 1,
        type: 'Trắc nghiệm',
        prompt: 'Loại lỗi nào khiến chương trình vẫn chạy ra kết quả nhưng sai với yêu cầu bài toán?',
        options: ['A. Lỗi cú pháp', 'B. Lỗi logic', 'C. Lỗi thiếu tệp', 'D. Lỗi bàn phím'],
        answerHint: 'B. Lỗi logic',
      },
    ],
    sampleExercises: [
      {
        index: 1,
        title: 'Kiểm thử hàm kiểm tra năm nhuận',
        prompt: 'Thiết kế ít nhất 5 test case (gồm năm chia hết cho 4, 100, 400 và năm lẻ) cho hàm is_leap_year(y).',
        expectedResult: 'Lời giải hoặc sản phẩm hoàn chỉnh ở mức độ Cơ bản.',
        guidance: 'Test: 2023 (False), 2024 (True), 1900 (False), 2000 (True), 0/âm (kiểm tra biên).',
      },
    ],
    applicationTask:
      'Trao đổi chéo mã nguồn Bài 22 với bạn cùng bàn để thiết kế test case "tìm lỗi" chương trình của nhau.',
    keywords: ['kiem thu', 'test case', 'go loi', 'loi logic', 'danh gia chuong trinh'],
  }),

  makeLesson11Cs({
    number: 24,
    title: 'Đánh giá độ phức tạp thời gian thuật toán',
    printedPageStart: 111,
    printedPageEnd: 114,
    periods: 2,
    ltPeriods: 2,
    thPeriods: 0,
    teachingMode: 'theory',
    objectives: [
      'Hiểu được khái niệm thời gian chạy theo kích thước dữ liệu n và vì sao không chỉ đo bằng giây.',
      'Hiểu ý nghĩa ký hiệu Big-O ở mức phổ thông: O(1), O(log n), O(n), O(n log n), O(n²).',
      'Ước lượng được độ phức tạp thời gian của các vòng lặp đơn giản, tìm kiếm và sắp xếp đã học.',
    ],
    sections: [
      '1. Vì sao cần đánh giá độ phức tạp thời gian?',
      '2. Quy tắc cộng, quy tắc nhân và ký hiệu Big-O',
      '3. Độ phức tạp của một số thuật toán quen thuộc',
    ],
    warmupPrompt:
      'Cùng một thuật toán nhưng chạy trên máy cũ mất 2 giây, trên máy mới mất 0.2 giây. Có nên dùng số giây đó để kết luận máy nào dùng thuật toán tốt hơn không?',
    warmupProduct: 'HS nhận ra cần đếm số phép toán cơ bản phụ thuộc vào kích thước n.',
    knowledgeHighlights: [
      'Ký hiệu Big-O mô tả tốc độ tăng của số phép toán trong trường hợp xấu nhất khi n lớn dần (bỏ hằng số và bậc thấp).',
      'Thứ tự nhanh → chậm: O(1) < O(log n) < O(n) < O(n log n) < O(n²) < O(2ⁿ).',
      'Tìm kiếm tuần tự O(n); tìm kiếm nhị phân O(log n); Selection/Insertion/Bubble Sort O(n²).',
    ],
    practiceTasks: [
      'Xác định độ phức tạp Big-O của các đoạn mã có 1 vòng lặp, 2 vòng lặp lồng nhau và vòng lặp chia đôi n.',
      'Tính xấp xỉ số phép toán với n = 10⁵ cho O(n), O(n log n) và O(n²).',
    ],
    equipmentDevices: ['Máy chiếu / Tivi thông minh', 'Biểu đồ tăng trưởng hàm Big-O'],
    softwareTools: ['Slide / GeoGebra vẽ đồ thị so sánh hàm'],
    nlsCodes: ['1.2.NC1a', '3.4.NC1a'],
    nlsNotes: {
      '1.2.NC1a': 'Phân tích và so sánh hiệu năng thuật toán độc lập với phần cứng máy tính.',
      '3.4.NC1a': 'Dự đoán khả năng chạy kịp thời gian của chương trình khi dữ liệu n mở rộng.',
    },
    periodOutlines: [
      {
        periodNumber: 1,
        title: 'Khái niệm đếm phép toán & ký hiệu Big-O',
        focus: 'Lý thuyết',
        mainContents: ['Hàm T(n)', 'Loại bỏ hằng số & hạng tử bậc thấp', 'Các lớp Big-O phổ biến'],
        tasks: ['GV chiếu biểu đồ tốc độ tăng', 'HS rút gọn đa thức T(n) sang O(...)'],
        deliverable: 'Bảng phân lớp Big-O và bài tập rút gọn T(n).',
      },
      {
        periodNumber: 2,
        title: 'Quy tắc tính nhanh cho đoạn mã',
        focus: 'Lý thuyết',
        mainContents: ['Quy tắc cộng (nối tiếp)', 'Quy tắc nhân (lồng nhau)', 'Độ phức tạp bài toán tìm kiếm/sắp xếp'],
        tasks: ['HS ước lượng độ phức tạp 5 đoạn mã ngắn', 'Thảo luận vì sao n = 10⁶ không thể chạy O(n²)'],
        deliverable: 'Bảng độ phức tạp thời gian của các thuật toán Chương 6.',
      },
    ],
    sampleQuestions: [
      {
        index: 1,
        type: 'Trắc nghiệm',
        prompt: 'Nếu T(n) = 5n² + 100n + 20 thì độ phức tạp thời gian theo ký hiệu Big-O là:',
        options: ['A. O(n)', 'B. O(n²)', 'C. O(5n²)', 'D. O(n³)'],
        answerHint: 'B. O(n²)',
      },
      {
        index: 2,
        type: 'Tự luận ngắn',
        prompt: 'Sắp xếp các độ phức tạp sau từ hiệu quả nhất đến chậm nhất: O(n²), O(1), O(n), O(log n).',
        answerHint: 'O(1) < O(log n) < O(n) < O(n²).',
      },
    ],
    sampleExercises: [
      {
        index: 1,
        title: 'Ước lượng độ phức tạp 2 vòng lặp lồng',
        prompt: 'Xác định độ phức tạp của đoạn mã duyệt mọi cặp (i, j) với 0 ≤ i < j < n và giải thích.',
        expectedResult: 'Lời giải hoặc sản phẩm hoàn chỉnh ở mức độ Cơ bản.',
        guidance: 'Số cặp là n(n-1)/2 = 0.5n² - 0.5n → O(n²).',
      },
    ],
    applicationTask:
      'Tìm hiểu trên mạng độ phức tạp trung bình của hàm sorted() trong Python (thuật toán Timsort) và so sánh với Selection Sort.',
    keywords: ['do phuc tap thoi gian', 'big-o', 'thuật toán', 'hieu nang', 'n^2', 'log n'],
  }),

  makeLesson11Cs({
    number: 25,
    title: 'Thực hành xác định độ phức tạp thời gian thuật toán',
    printedPageStart: 115,
    printedPageEnd: 117,
    periods: 2,
    ltPeriods: 0,
    thPeriods: 2,
    teachingMode: 'practice',
    objectives: [
      'Cài đặt được bộ đếm phép toán và đo thời gian chạy bằng mô đun time của Python.',
      'So sánh được thực nghiệm giữa thuật toán O(n) và O(log n), giữa O(n²) và O(n log n).',
      'Vận dụng tối ưu một thuật toán từ O(n²) xuống O(n) hoặc O(n log n) cho bài toán thực tế.',
    ],
    sections: [
      'Nhiệm vụ 1. Đo thời gian chạy thực nghiệm các thuật toán tìm kiếm & sắp xếp',
      'Nhiệm vụ 2. Cải tiến chương trình giảm độ phức tạp',
    ],
    warmupPrompt:
      'Cho dãy n số nguyên, bài toán "kiểm tra dãy có hai phần tử bằng nhau hay không" có thể giải nhanh hơn cách xét mọi cặp O(n²) như thế nào?',
    warmupProduct: 'HS đề xuất sắp xếp trước hoặc dùng tập hợp (set) để kiểm tra trong O(n).',
    knowledgeHighlights: [
      'Dùng time.perf_counter() trước và sau đoạn mã cần đo để thu được thời gian chính xác.',
      'Thử nghiệm theo cấp số nhân n = 1000, 2000, 4000 giúp kiểm chứng quy luật tăng trưởng O(n²): gấp đôi n → gấp ~4 lần thời gian.',
    ],
    practiceTasks: [
      'Đo thời gian thực tế của Bubble Sort, Selection Sort và sorted() với n = 1000, 3000, 6000.',
      'Tối ưu bài toán tính tổng đoạn [l..r] nhiều lần bằng mảng cộng dồn (prefix sum).',
    ],
    equipmentDevices: ['Phòng máy tính thực hành', 'Máy chiếu'],
    softwareTools: ['Python 3 (time, random)'],
    nlsCodes: ['1.2.NC1a', '5.2.NC1a'],
    nlsNotes: {
      '1.2.NC1a': 'Thu thập số liệu thực nghiệm thời gian chạy và đối chiếu với phân tích Big-O lí thuyết.',
      '5.2.NC1a': 'Cải tiến thuật toán nhằm xử lí tập dữ liệu lớn nhanh chóng và tiết kiệm tài nguyên.',
    },
    periodOutlines: [
      {
        periodNumber: 1,
        title: 'Đo thực nghiệm thời gian chạy',
        focus: 'Thực hành',
        mainContents: ['Sinh mảng ngẫu nhiên với random', 'Dùng time.perf_counter() đo thời gian'],
        tasks: ['HS chạy thực nghiệm 3 cỡ n', 'Ghi kết quả vào bảng và nhận xét tỉ lệ tăng'],
        deliverable: 'Bảng số liệu thực nghiệm & nhận xét O(n²).',
      },
      {
        periodNumber: 2,
        title: 'Tối ưu hoá thuật toán',
        focus: 'Thực hành',
        mainContents: ['Kiểm tra trùng lặp bằng set', 'Tổng đoạn con bằng prefix sum'],
        tasks: ['HS cài đặt cả bản chậm và bản tối ưu', 'So sánh thời gian với n = 50000'],
        deliverable: 'Chương trình so sánh trực quan 2 cách giải.',
      },
    ],
    sampleQuestions: [
      {
        index: 1,
        type: 'Tự luận ngắn',
        prompt: 'Khi tăng kích thước dữ liệu n lên 3 lần, thời gian chạy của thuật toán O(n²) tăng xấp xỉ bao nhiêu lần?',
        answerHint: 'Khoảng 9 lần (3² = 9).',
      },
    ],
    sampleExercises: [
      {
        index: 1,
        title: 'Tìm hai số có tổng bằng S',
        prompt: 'Cài đặt cách O(n²) và cách dùng set O(n) để kiểm tra mảng có 2 phần tử tổng bằng S.',
        expectedResult: 'Lời giải hoặc sản phẩm hoàn chỉnh ở mức độ Vận dụng.',
        guidance: 'Duyệt x trong A, kiểm tra (S - x) có trong seen chưa rồi thêm x vào seen.',
      },
    ],
    applicationTask:
      'Lập biểu đồ (bằng bảng tính Excel/Sheets hoặc matplotlib) biểu diễn thời gian chạy đo được của Selection Sort theo n.',
    keywords: ['thuc hanh do phuc tap', 'perf_counter', 'toi uu thuat toan', 'prefix sum'],
  }),

  makeLesson11Cs({
    number: 26,
    title: 'Phương pháp làm mịn dần trong thiết kế chương trình',
    printedPageStart: 118,
    printedPageEnd: 122,
    periods: 2,
    ltPeriods: 2,
    thPeriods: 0,
    teachingMode: 'theory',
    objectives: [
      'Hiểu được ý tưởng cốt lõi của phương pháp thiết kế từ trên xuống (Top-Down) / làm mịn dần (Stepwise Refinement).',
      'Biết cách phân rã một bài toán lớn thành các bài toán con nhỏ hơn, rõ ràng hơn.',
      'Xây dựng được sơ đồ phân rã chức năng trước khi bắt tay viết mã chi tiết.',
    ],
    sections: [
      '1. Khái niệm thiết kế từ trên xuống (Top-Down)',
      '2. Quy trình các bước làm mịn dần',
      '3. Ví dụ minh hoạ phân rã bài toán lớn',
    ],
    warmupPrompt:
      'Nếu được giao viết ngay chương trình quản lí thư viện gồm 10 chức năng trong một hàm duy nhất, em sẽ gặp khó khăn gì?',
    warmupProduct: 'HS chỉ ra việc khó theo dõi, dễ nhầm biến, khó sửa lỗi và khó chia việc nhóm.',
    knowledgeHighlights: [
      'Làm mịn dần bắt đầu từ ý tưởng tổng quát ở mức cao, sau đó tách dần từng bước lớn thành các bước nhỏ cho tới khi viết trực tiếp được bằng lệnh.',
      'Giúp chương trình có cấu trúc sáng sủa, giảm sai sót và dễ kiểm thử từng phần.',
    ],
    practiceTasks: [
      'Phác thảo sơ đồ làm mịn dần cho bài toán "Quản lí điểm kiểm tra một lớp học".',
      'Phân rã bước "Hiển thị thống kê xếp loại học lực" thành các bước chi tiết ở mức lệnh.',
    ],
    equipmentDevices: ['Máy chiếu / Bảng phụ nhóm', 'Giấy A3 vẽ sơ đồ cây phân rã'],
    softwareTools: ['Slide / Công cụ vẽ sơ đồ tư duy'],
    nlsCodes: ['3.4.NC1a', '2.2.NC1a'],
    nlsNotes: {
      '3.4.NC1a': 'Lập kế hoạch và thiết kế cấu trúc thuật toán nhiều mức trước khi lập trình.',
      '2.2.NC1a': 'Phối hợp nhóm phân rã và thống nhất giao diện các phần việc con.',
    },
    periodOutlines: [
      {
        periodNumber: 1,
        title: 'Nguyên lí thiết kế Top-Down',
        focus: 'Lý thuyết',
        mainContents: ['Vấn đề của code nguyên khối', 'Tư duy chia để trị / làm mịn từng mức'],
        tasks: ['GV dẫn ví dụ chuẩn bị một buổi dã ngoại/chương trình quản lí', 'HS vẽ cây mức 1 – mức 2'],
        deliverable: 'Sơ đồ cây phân rã chức năng 2–3 mức.',
      },
      {
        periodNumber: 2,
        title: 'Làm mịn đến mức mã giả / Python',
        focus: 'Lý thuyết',
        mainContents: ['Ví dụ hoàn chỉnh: chương trình quản lí học sinh', 'Đánh giá mức độ chi tiết vừa đủ'],
        tasks: ['Nhóm hoàn thiện khung chương trình mức cao bằng pass/comment', 'Nhận xét chéo giữa các nhóm'],
        deliverable: 'Khung mã giả theo từng mức làm mịn.',
      },
    ],
    sampleQuestions: [
      {
        index: 1,
        type: 'Trắc nghiệm',
        prompt: 'Điểm bắt đầu của phương pháp làm mịn dần (stepwise refinement) là:',
        options: [
          'A. Viết ngay từng câu lệnh chi tiết từ đầu đến cuối',
          'B. Xác định mô tả tổng quát của bài toán ở mức cao nhất rồi tách dần thành việc nhỏ',
          'C. Tìm lỗi cú pháp sau khi chạy xong',
          'D. Chọn màu giao diện trước',
        ],
        answerHint: 'B. Xác định mô tả tổng quát của bài toán ở mức cao nhất rồi tách dần thành việc nhỏ',
      },
    ],
    sampleExercises: [
      {
        index: 1,
        title: 'Phân rã trò chơi đoán số',
        prompt: 'Vẽ sơ đồ làm mịn dần 2 mức cho trò chơi "Máy tính nghĩ ngẫu nhiên một số từ 1–100, người chơi đoán tối đa 7 lần".',
        expectedResult: 'Lời giải hoặc sản phẩm hoàn chỉnh ở mức độ Cơ bản.',
        guidance: 'Mức 1: Khởi tạo – Vòng lặp đoán – Tổng kết & hỏi chơi lại. Mức 2: chi tiết từng phần.',
      },
    ],
    applicationTask:
      'Chọn một bài toán nhỏ em muốn làm (vd: sổ chi tiêu cá nhân, quiz trắc nghiệm) và phác thảo sơ đồ làm mịn 3 mức.',
    keywords: ['lam min dan', 'top-down', 'thiet ke chuong trinh', 'phan ra bai toan'],
  }),

  makeLesson11Cs({
    number: 27,
    title: 'Thực hành thiết kế chương trình theo phương pháp làm mịn dần',
    printedPageStart: 123,
    printedPageEnd: 126,
    periods: 2,
    ltPeriods: 0,
    thPeriods: 2,
    teachingMode: 'practice',
    objectives: [
      'Chuyển hoá sơ đồ làm mịn dần thành chương trình Python hoàn chỉnh.',
      'Kiểm thử từng phần nhỏ ngay sau khi làm mịn và hoàn thiện tích hợp.',
      'Thực hành viết chú thích rõ ràng cho từng khối lệnh chính.',
    ],
    sections: [
      'Nhiệm vụ 1. Cài đặt khung chương trình tổng quát',
      'Nhiệm vụ 2. Làm mịn và hoàn thiện từng chức năng con',
    ],
    warmupPrompt:
      'Trong Python, từ khoá nào giúp giữ chỗ cho một hàm/khối lệnh chưa cài đặt chi tiết để chương trình khung không báo lỗi cú pháp?',
    warmupProduct: 'HS nêu đúng lệnh pass (hoặc TODO docstring).',
    knowledgeHighlights: [
      'Nên chạy kiểm thử ngay sau khi hoàn thiện từng khối làm mịn để cô lập lỗi sớm.',
      'Sử dụng menu lặp while True đơn giản giúp liên kết trực quan các chức năng đã tách.',
    ],
    practiceTasks: [
      'Xây dựng chương trình quản lí danh sách công việc hoặc điểm kiểm tra qua 3 bước làm mịn.',
      'Kiểm thử từng chức năng độc lập trước khi ghép thành chương trình hoàn chỉnh.',
    ],
    equipmentDevices: ['Phòng máy tính thực hành'],
    softwareTools: ['Python 3 (IDLE / Thonny / VS Code)'],
    nlsCodes: ['3.4.NC1a', '5.1.NC1b'],
    nlsNotes: {
      '3.4.NC1a': 'Áp dụng thiết kế Top-Down để hoàn thiện chương trình nhiều chức năng.',
      '5.1.NC1b': 'Kiểm thử tăng dần (incremental testing) qua từng mức làm mịn.',
    },
    periodOutlines: [
      {
        periodNumber: 1,
        title: 'Xây dựng khung chương trình & chức năng lõi',
        focus: 'Thực hành',
        mainContents: ['Tạo khung menu + hàm rỗng pass', 'Cài đặt nhập & hiển thị dữ liệu'],
        tasks: ['HS dựng khung chương trình theo sơ đồ Bài 26', 'Chạy thử luồng điều hướng'],
        deliverable: 'Khung chương trình chạy được, nhập và in đúng dữ liệu.',
      },
      {
        periodNumber: 2,
        title: 'Hoàn thiện tìm kiếm, sắp xếp & thống kê',
        focus: 'Thực hành',
        mainContents: ['Tích hợp hàm tìm/sắp xếp', 'Kiểm thử trường hợp danh sách rỗng'],
        tasks: ['HS cài đặt đầy đủ chức năng', 'Rà soát lỗi và trình bày trước lớp'],
        deliverable: 'Chương trình hoàn chỉnh chạy ổn định, code mạch lạc.',
      },
    ],
    sampleQuestions: [
      {
        index: 1,
        type: 'Tự luận ngắn',
        prompt: 'Vì sao việc kiểm thử ngay sau mỗi lần làm mịn tốt hơn chờ viết xong toàn bộ chương trình mới chạy?',
        answerHint: 'Dễ phát hiện chính xác lỗi nằm ở chức năng vừa thêm và tránh hiệu ứng lỗi dây chuyền.',
      },
    ],
    sampleExercises: [
      {
        index: 1,
        title: 'Quiz trắc nghiệm Tin học mini',
        prompt: 'Thiết kế và cài đặt chương trình trắc nghiệm 5 câu hỏi bằng phương pháp làm mịn dần (đọc đề, nhận đáp án, chấm điểm, xếp loại).',
        expectedResult: 'Lời giải hoặc sản phẩm hoàn chỉnh ở mức độ Vận dụng.',
        guidance: 'Tách danh sách câu hỏi thành tuple/dict riêng biệt với logic vòng lặp chấm điểm.',
      },
    ],
    applicationTask:
      'Bổ sung chức năng lưu/đọc dữ liệu từ tệp văn bản (.txt hoặc .csv) cho chương trình vừa hoàn thiện.',
    keywords: ['thuc hanh lam min dan', 'top-down python', 'pass', 'menu python'],
  }),

  makeLesson11Cs({
    number: 28,
    title: 'Thiết kế chương trình theo mô đun',
    printedPageStart: 127,
    printedPageEnd: 131,
    periods: 2,
    ltPeriods: 2,
    thPeriods: 0,
    teachingMode: 'theory',
    objectives: [
      'Hiểu được khái niệm mô đun hoá chương trình, tính đóng gói và giao diện hàm (tham số – giá trị trả về).',
      'Phân biệt biến cục bộ (local) và biến toàn cục (global) và nêu được rủi ro khi lạm dụng biến toàn cục.',
      'Trình bày được lợi ích của thiết kế mô đun trong làm việc nhóm và bảo trì phần mềm.',
    ],
    sections: [
      '1. Lợi ích của thiết kế chương trình theo mô đun',
      '2. Giao diện mô đun, tham số và giá trị trả về',
      '3. Phạm vi biến và nguyên tắc độc lập giữa các mô đun',
    ],
    warmupPrompt:
      'Trong một chiếc điện thoại thông minh, vì sao các linh kiện (pin, màn hình, camera) được thiết kế tách biệt thành từng cụm mô đun?',
    warmupProduct: 'HS liên hệ được: dễ thay thế, dễ sửa, nhiều đội sản xuất song song.',
    knowledgeHighlights: [
      'Mô đun tốt có tính "gắn kết cao" (làm rõ một nhiệm vụ) và "phụ thuộc thấp" (trao đổi qua tham số và return, ít dùng global).',
      'Mỗi mô đun có thể được phát triển, kiểm thử và tái sử dụng độc lập bởi các thành viên khác nhau.',
    ],
    practiceTasks: [
      'Xác định danh sách hàm (mô đun), đầu vào (tham số) và đầu ra (return) cho hệ thống quản lí chi tiêu gia đình.',
      'Chỉ ra đoạn mã dùng biến toàn cục không hợp lí và sửa lại bằng truyền tham số.',
    ],
    equipmentDevices: ['Máy chiếu / Tivi thông minh', 'Phiếu bài tập nhóm'],
    softwareTools: ['Slide minh hoạ sơ đồ mô đun'],
    nlsCodes: ['3.4.NC1a', '2.2.NC1a'],
    nlsNotes: {
      '3.4.NC1a': 'Thiết kế chương trình thành các mô đun độc lập, có giao diện tham số – trả về rõ ràng.',
      '2.2.NC1a': 'Phân công nhóm triển khai song song từng mô đun theo đặc tả chung.',
    },
    periodOutlines: [
      {
        periodNumber: 1,
        title: 'Khái niệm & lợi ích thiết kế mô đun',
        focus: 'Lý thuyết',
        mainContents: ['Cấu trúc mô đun', 'Hợp tác nhóm theo đặc tả giao diện'],
        tasks: ['GV ví dụ thực tế công nghiệp phần mềm', 'HS vẽ sơ đồ mô đun cho dự án lớp'],
        deliverable: 'Sơ đồ kiến trúc mô đun và bảng đặc tả hàm.',
      },
      {
        periodNumber: 2,
        title: 'Phạm vi biến & tái sử dụng',
        focus: 'Lý thuyết',
        mainContents: ['Biến local vs global', 'Truyền tham số và trả về kết quả sạch'],
        tasks: ['HS phân tích ví dụ xung đột biến global', 'Viết lại hàm độc lập dữ liệu'],
        deliverable: 'Bản thiết kế hàm không phụ thuộc biến toàn cục.',
      },
    ],
    sampleQuestions: [
      {
        index: 1,
        type: 'Trắc nghiệm',
        prompt: 'Nguyên tắc nào giúp các mô đun dễ tái sử dụng và ít gây lỗi chéo nhất?',
        options: [
          'A. Tất cả hàm cùng sửa trực tiếp một biến toàn cục',
          'B. Mỗi hàm đảm nhận một việc rõ ràng, nhận dữ liệu qua tham số và trả kết quả bằng return',
          'C. Gộp mọi lệnh vào một hàm dài 500 dòng',
          'D. Đặt tên biến càng ngắn càng tốt (a, b, c)',
        ],
        answerHint: 'B. Mỗi hàm đảm nhận một việc rõ ràng, nhận dữ liệu qua tham số và trả kết quả bằng return',
      },
    ],
    sampleExercises: [
      {
        index: 1,
        title: 'Thiết kế đặc tả mô đun',
        prompt: 'Viết đặc tả (tên hàm, tham số, kiểu trả về, mô tả ngắn) cho 4 mô đun của ứng dụng quản lí sách thư viện.',
        expectedResult: 'Lời giải hoặc sản phẩm hoàn chỉnh ở mức độ Cơ bản.',
        guidance: 'add_book, find_book_by_title, sort_books_by_year, count_borrowed_books.',
      },
    ],
    applicationTask:
      'Viết tài liệu hướng dẫn ngắn (README 5 dòng) mô tả cách sử dụng các hàm em thiết kế để một bạn khác có thể gọi dùng ngay.',
    keywords: ['thiet ke mo dun', 'module', 'bien cuc bo', 'bien toan cuc', 'tai su dung'],
  }),

  makeLesson11Cs({
    number: 29,
    title: 'Thực hành thiết kế chương trình theo mô đun',
    printedPageStart: 132,
    printedPageEnd: 136,
    periods: 2,
    ltPeriods: 0,
    thPeriods: 2,
    teachingMode: 'practice',
    objectives: [
      'Phân tách được một chương trình dài thành nhiều hàm mô đun rõ ràng bằng Python.',
      'Phối hợp cặp đôi/nhóm để mỗi người phụ trách và kiểm thử riêng một mô đun rồi ghép chung.',
      'Áp dụng `if __name__ == "__main__":` để tách phần chạy chính khỏi các hàm tái sử dụng.',
    ],
    sections: [
      'Nhiệm vụ 1. Tái cấu trúc chương trình nguyên khối thành các hàm mô đun',
      'Nhiệm vụ 2. Ghép mô đun nhóm & kiểm thử tích hợp',
    ],
    warmupPrompt:
      'Dòng lệnh `if __name__ == "__main__":` ở cuối tệp Python có ý nghĩa gì khi tệp đó vừa chạy trực tiếp được vừa dùng để import?',
    warmupProduct: 'HS giải thích được cơ chế tránh tự động thực thi code kiểm thử khi import.',
    knowledgeHighlights: [
      'Mỗi hàm nên kèm chuỗi docstring ngắn mô tả công dụng, tham số và giá trị trả về.',
      'Không in trực tiếp kết quả bên trong hàm xử lí logic nếu hàm đó cần dùng lại cho nhiều mục đích khác.',
    ],
    practiceTasks: [
      'Chuyển một chương trình thống kê điểm thành ít nhất 5 hàm độc lập (nhập, hiển thị, tính TB, tìm kiếm, sắp xếp).',
      'Kiểm thử từng hàm bằng bộ dữ liệu mẫu trước khi nối trong hàm main().',
    ],
    equipmentDevices: ['Phòng máy tính thực hành'],
    softwareTools: ['Python 3 (IDLE / Thonny / VS Code)'],
    nlsCodes: ['3.4.NC1a', '2.2.NC1a'],
    nlsNotes: {
      '3.4.NC1a': 'Tái cấu trúc mã nguồn theo mô đun sạch và có hàm main().',
      '2.2.NC1a': 'Cộng tác ghép nối phần code của từng thành viên nhóm theo đúng đặc tả.',
    },
    periodOutlines: [
      {
        periodNumber: 1,
        title: 'Tách hàm & chuẩn hoá tham số',
        focus: 'Thực hành',
        mainContents: ['Refactor code cũ sang các hàm', 'Thêm docstring và kiểm tra return'],
        tasks: ['HS tách tối thiểu 4 hàm chức năng', 'Xác minh không còn phụ thuộc biến toàn cục'],
        deliverable: 'Tệp Python đã tái cấu trúc sạch sẽ.',
      },
      {
        periodNumber: 2,
        title: 'Ghép nối nhóm & kiểm thử tích hợp',
        focus: 'Thực hành',
        mainContents: ['Kết nối trong if __name__ == "__main__":', 'Kiểm thử luồng end-to-end'],
        tasks: ['Cặp đôi ghép hàm của nhau', 'Báo cáo kết quả kiểm thử và sửa lỗi giao tiếp hàm'],
        deliverable: 'Chương trình nhóm chạy trọn vẹn.',
      },
    ],
    sampleQuestions: [
      {
        index: 1,
        type: 'Tự luận ngắn',
        prompt: 'Vì sao hàm tìm kiếm nên trả về vị trí/giá trị (return) thay vì gọi trực tiếp print() bên trong?',
        answerHint: 'Để bên gọi linh hoạt tái sử dụng kết quả (tính toán tiếp, sửa phần tử, hiển thị theo định dạng riêng).',
      },
    ],
    sampleExercises: [
      {
        index: 1,
        title: 'Tách chương trình xử lí văn bản',
        prompt: 'Tách chương trình đếm số từ, tìm từ xuất hiện nhiều nhất và chuẩn hoá khoảng trắng thành 3 hàm độc lập.',
        expectedResult: 'Lời giải hoặc sản phẩm hoàn chỉnh ở mức độ Vận dụng.',
        guidance: 'clean_text(s), count_words(s), top_word(s) rồi gọi trong main().',
      },
    ],
    applicationTask:
      'Đề xuất cách tách trò chơi hoặc công cụ học tập của riêng em thành 3–5 tệp/mô đun gọn nhẹ.',
    keywords: ['thuc hanh mo dun', 'main python', 'docstring', 'refactor'],
  }),

  makeLesson11Cs({
    number: 30,
    title: 'Thiết lập thư viện cho chương trình',
    printedPageStart: 137,
    printedPageEnd: 142,
    periods: 2,
    ltPeriods: 1,
    thPeriods: 1,
    teachingMode: 'mixed',
    objectives: [
      'Hiểu được khái niệm thư viện (module/package) trong lập trình và phân biệt thư viện chuẩn vs thư viện tự xây dựng.',
      'Biết cách tạo tệp mô đun `.py` riêng chứa các hàm dùng chung và nạp lại bằng `import` / `from ... import ...`.',
      'Hiểu cách tổ chức thư viện theo chủ đề (vd: toán học, mảng, tìm kiếm – sắp xếp).',
    ],
    sections: [
      '1. Khái niệm thư viện chương trình',
      '2. Thiết lập mô đun thư viện riêng trong Python',
      '3. Nạp và sử dụng thư viện (import, as, from ... import)',
    ],
    warmupPrompt:
      'Nếu tháng sau em làm bài mới và cần dùng lại đúng 3 hàm tìm kiếm, sắp xếp đã viết hôm nay, em copy-paste hay có cách chuyên nghiệp hơn?',
    warmupProduct: 'HS nêu ý tưởng tách thành tệp thư viện chung để import lại.',
    knowledgeHighlights: [
      'Thư viện chuẩn Python có sẵn như `math`, `random`, `time`, `statistics`.',
      'Bất kì tệp `.py` nào nằm cùng thư mục đều có thể import như một thư viện riêng (vd: `import my_utils`).',
      'Dùng `from my_utils import binary_search` hoặc `import my_utils as mu` giúp mã ngắn gọn và tránh đụng tên hàm.',
    ],
    practiceTasks: [
      'Tạo tệp `sort_search.py` gom các hàm tìm kiếm và sắp xếp đã viết ở Bài 20 & 22.',
      'Viết tệp `app.py` khác chỉ cần `import sort_search` để sử dụng các hàm đó.',
    ],
    equipmentDevices: ['Máy chiếu', 'Phòng máy tính'],
    softwareTools: ['Python 3 (IDLE / Thonny / VS Code)'],
    nlsCodes: ['3.4.NC1a', '5.3.NC1a'],
    nlsNotes: {
      '3.4.NC1a': 'Đóng gói và tái sử dụng mã nguồn chuyên nghiệp qua thư viện tự tạo.',
      '5.3.NC1a': 'Xây dựng kho công cụ số cá nhân có thể mở rộng cho nhiều dự án học tập.',
    },
    periodOutlines: [
      {
        periodNumber: 1,
        title: 'Thư viện chuẩn & cách tổ chức thư viện riêng',
        focus: 'Lý thuyết',
        mainContents: ['Các lệnh import khác nhau', 'Cấu trúc thư mục dự án & package (__init__.py)'],
        tasks: ['GV demo import tệp .py riêng', 'HS phân biệt import vs from ... import'],
        deliverable: 'Sơ đồ cấu trúc dự án gồm tệp thư viện và tệp ứng dụng.',
      },
      {
        periodNumber: 2,
        title: 'Tạo và sử dụng thư viện đầu tiên',
        focus: 'Thực hành',
        mainContents: ['Tạo tệp thu_vien_so.py', 'Viết docstring & test trong main()', 'Import từ tệp khác'],
        tasks: ['HS đóng gói hàm toán/mảng vào 1 module', 'Thử nghiệm import từ chương trình mới'],
        deliverable: 'Cặp tệp thư viện + ứng dụng chạy không lỗi ModuleNotFoundError.',
      },
    ],
    sampleQuestions: [
      {
        index: 1,
        type: 'Trắc nghiệm',
        prompt: 'Trong Python, câu lệnh nào nạp riêng hàm `sqrt` từ thư viện chuẩn `math`?',
        options: [
          'A. include math.sqrt',
          'B. from math import sqrt',
          'C. load sqrt from math',
          'D. using math::sqrt',
        ],
        answerHint: 'B. from math import sqrt',
      },
    ],
    sampleExercises: [
      {
        index: 1,
        title: 'Thư viện xử lí số nguyên',
        prompt: 'Tạo tệp `num_lib.py` gồm 3 hàm: `is_prime(n)`, `gcd(a, b)`, `lcm(a, b)` rồi gọi thử từ một tệp `main.py`.',
        expectedResult: 'Lời giải hoặc sản phẩm hoàn chỉnh ở mức độ Cơ bản.',
        guidance: 'Đặt cùng thư mục để `import num_lib` nhận diện trực tiếp.',
      },
    ],
    applicationTask:
      'Tìm hiểu thêm lệnh `help(ten_module)` trong Python để tự sinh tài liệu tham khảo từ docstring em đã viết.',
    keywords: ['thu vien chuong trinh', 'import', 'module python', 'package'],
  }),

  makeLesson11Cs({
    number: 31,
    title: 'Thực hành thiết lập thư viện chương trình',
    printedPageStart: 143,
    printedPageEnd: 145,
    periods: 2,
    ltPeriods: 0,
    thPeriods: 2,
    teachingMode: 'practice',
    objectives: [
      'Hoàn thiện một thư viện Python gồm nhiều hàm tiện ích đã được kiểm thử và viết tài liệu (docstring).',
      'Xây dựng chương trình ứng dụng thực tế gọi dùng thư viện vừa tạo.',
      'Biết cách bảo trì, mở rộng hàm mới trong thư viện mà không làm hỏng chương trình cũ.',
    ],
    sections: [
      'Nhiệm vụ 1. Đóng gói thư viện mảng – tìm kiếm – sắp xếp',
      'Nhiệm vụ 2. Xây dựng ứng dụng minh hoạ khai thác thư viện',
      'Tổng kết Chủ đề 6 (Kĩ thuật lập trình)',
    ],
    warmupPrompt:
      'Khi muốn nâng cấp thuật toán bên trong hàm `my_sort(a)` của thư viện, ta cần giữ nguyên điều gì để các chương trình đang dùng thư viện không bị lỗi?',
    warmupProduct: 'HS nêu đúng nguyên tắc giữ nguyên tên hàm, thứ tự tham số và kiểu dữ liệu trả về.',
    knowledgeHighlights: [
      'Kiểm tra lại toàn bộ thư viện bằng kịch bản test riêng trước khi phát hành cho nhóm sử dụng.',
      'Giữ ổn định giao diện (API contract) giúp dễ dàng nâng cấp thuật toán bên trong.',
    ],
    practiceTasks: [
      'Hoàn thiện package/module `algolib.py` (tìm tuần tự, tìm nhị phân, 3 thuật toán sắp xếp, thống kê mảng).',
      'Xây dựng chương trình quản lí điểm học tập sử dụng trực tiếp `algolib.py`.',
    ],
    equipmentDevices: ['Phòng máy tính thực hành', 'Máy chiếu'],
    softwareTools: ['Python 3 (IDLE / Thonny / VS Code)'],
    nlsCodes: ['3.4.NC1a', '5.3.NC1a', '2.2.NC1a'],
    nlsNotes: {
      '3.4.NC1a': 'Hoàn thiện và tích hợp thư viện thuật toán do chính học sinh xây dựng.',
      '5.3.NC1a': 'Trình bày sáng tạo sản phẩm lập trình mini cuối chủ đề Kĩ thuật lập trình.',
      '2.2.NC1a': 'Chia sẻ tệp thư viện và hướng dẫn sử dụng ngắn gọn cho bạn học.',
    },
    periodOutlines: [
      {
        periodNumber: 1,
        title: 'Hoàn thiện & kiểm thử thư viện',
        focus: 'Thực hành',
        mainContents: ['Gom hàm vào algolib.py', 'Viết docstring & test tự động bằng assert'],
        tasks: ['HS hoàn chỉnh thư viện', 'Trao đổi thư viện với nhóm bên cạnh để test'],
        deliverable: 'Tệp algolib.py pass toàn bộ test case.',
      },
      {
        periodNumber: 2,
        title: 'Xây dựng ứng dụng & báo cáo Chủ đề 6',
        focus: 'Thực hành',
        mainContents: ['Tích hợp algolib vào ứng dụng quản lí nhỏ', 'Chia sẻ sản phẩm và tổng kết'],
        tasks: ['Nhóm demo ứng dụng trên máy chiếu', 'GV nhận xét và tổng kết Chủ đề 6'],
        deliverable: 'Bộ dự án nhỏ hoàn chỉnh (thư viện + ứng dụng + hướng dẫn).',
      },
    ],
    sampleQuestions: [
      {
        index: 1,
        type: 'Tự luận ngắn',
        prompt: 'Khi chuyển dự án Python sang máy khác, cần chép theo những gì để chương trình chạy được?',
        answerHint: 'Cần chép cả tệp ứng dụng chính và toàn bộ tệp thư viện `.py` tự viết giữ nguyên cấu trúc thư mục.',
      },
    ],
    sampleExercises: [
      {
        index: 1,
        title: 'Dự án mini Quản lí bảng điểm lớp',
        prompt: 'Viết tệp `grade_app.py` import `algolib.py` để nhập bảng điểm, sắp xếp giảm dần, tìm kiếm tên học sinh và in thống kê đạt/chưa đạt.',
        expectedResult: 'Lời giải hoặc sản phẩm hoàn chỉnh ở mức độ Vận dụng.',
        guidance: 'Tạo menu lặp gọn gàng, kiểm tra ngoại lệ nhập số không hợp lệ.',
      },
    ],
    applicationTask:
      'Lưu trữ bộ thư viện `algolib.py` lên Google Drive hoặc GitHub cá nhân để tiếp tục dùng cho môn Tin học 12 và các dự án khác.',
    keywords: ['thuc hanh thu vien', 'algolib', 'python module', 'tong ket chu de 6'],
  }),
];

export const SGK11_CS_KNTT_LESSONS: SgkLessonEntry[] = [
  ...SHARED_CORE_11_CS,
  ...CS_ONLY_11_LESSONS,
];
