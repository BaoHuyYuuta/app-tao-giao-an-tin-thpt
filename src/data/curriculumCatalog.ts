import type {
  CurriculumTopic,
  HighSchoolTrack,
  SchoolBand,
  SgkSamplePreset,
} from '../types/lessonPlan.ts';

export const INFORMATICS_COMPETENCY_COMPONENTS: Record<
  SchoolBand,
  {
    code: 'NLa' | 'NLb' | 'NLc' | 'NLd' | 'NLe';
    name: string;
    description: string;
  }[]
> = {
  tieuhoc: [
    {
      code: 'NLa',
      name: 'Sử dụng và quản lí các phương tiện công nghệ thông tin và truyền thông',
      description:
        'Nhận diện, phân biệt được hình dạng và chức năng của các thiết bị kĩ thuật số thông dụng; thực hiện được một số thao tác cơ bản với phần mềm hỗ trợ học tập, vui chơi, giải trí trên một số thiết bị kĩ thuật số quen thuộc.',
    },
    {
      code: 'NLb',
      name: 'Ứng xử phù hợp trong môi trường số',
      description:
        'Nêu được sơ lược lí do cần bảo vệ và biết bảo vệ thông tin số hoá của cá nhân; biết và thực hiện quyền sở hữu trí tuệ ở mức đơn giản; biết bảo vệ sức khoẻ khi sử dụng thiết bị kĩ thuật số.',
    },
    {
      code: 'NLc',
      name: 'Giải quyết vấn đề với sự hỗ trợ của công nghệ thông tin và truyền thông',
      description:
        'Nhận biết và nêu được nhu cầu tìm kiếm thông tin từ nguồn dữ liệu số; tìm được thông tin trong máy tính và trên Internet theo hướng dẫn; diễn đạt được các bước giải quyết vấn đề theo kiểu thuật toán.',
    },
    {
      code: 'NLd',
      name: 'Ứng dụng công nghệ thông tin và truyền thông trong học và tự học',
      description:
        'Sử dụng được một số phần mềm hỗ trợ học tập; tạo được các sản phẩm số đơn giản như bài trình chiếu, bưu thiệp, bức vẽ hay trò chơi đơn giản để phục vụ học tập và vui chơi.',
    },
    {
      code: 'NLe',
      name: 'Hợp tác trong môi trường số',
      description:
        'Sử dụng được các công cụ kĩ thuật số thông dụng theo hướng dẫn để chia sẻ, trao đổi thông tin với bạn bè và người thân.',
    },
  ],
  thcs: [
    {
      code: 'NLa',
      name: 'Sử dụng và quản lí các phương tiện công nghệ thông tin và truyền thông',
      description:
        'Sử dụng đúng cách các thiết bị, phần mềm thông dụng và mạng máy tính phục vụ cuộc sống và học tập; biết khai thác môi trường số, tổ chức và lưu trữ dữ liệu; bước đầu tạo ra sản phẩm số phục vụ cuộc sống.',
    },
    {
      code: 'NLb',
      name: 'Ứng xử phù hợp trong môi trường số',
      description:
        'Biết và nêu được một số quy định cơ bản về quyền sở hữu, tôn trọng bản quyền và an toàn thông tin; hiểu và ứng xử có văn hoá trong thế giới ảo; biết bảo vệ thông tin cá nhân và tự bảo vệ sức khoẻ.',
    },
    {
      code: 'NLc',
      name: 'Giải quyết vấn đề với sự hỗ trợ của công nghệ thông tin và truyền thông',
      description:
        'Tìm kiếm được thông tin từ nhiều nguồn, đánh giá sự phù hợp của thông tin và dữ liệu với nhiệm vụ đặt ra; thao tác được với phần mềm và môi trường lập trình trực quan để bước đầu có tư duy thiết kế và điều khiển hệ thống.',
    },
    {
      code: 'NLd',
      name: 'Ứng dụng công nghệ thông tin và truyền thông trong học và tự học',
      description:
        'Sử dụng được phần mềm học tập; sử dụng môi trường mạng máy tính để tìm kiếm, thu thập, cập nhật và lưu trữ thông tin phù hợp mục tiêu học tập, chủ động khai thác tài nguyên hỗ trợ tự học.',
    },
    {
      code: 'NLe',
      name: 'Hợp tác trong môi trường số',
      description:
        'Lựa chọn và sử dụng công cụ ICT thông dụng để chia sẻ, trao đổi thông tin và hợp tác an toàn; giao lưu có văn hoá; làm việc nhóm tạo ra, trình bày và giới thiệu sản phẩm số.',
    },
  ],
  thpt: [
    {
      code: 'NLa',
      name: 'Sử dụng và quản lí các phương tiện công nghệ thông tin và truyền thông',
      description:
        'Phối hợp và sử dụng đúng cách các hệ thống kĩ thuật số thông dụng; mô tả chức năng các bộ phận chính, thông số thiết bị số; tuỳ chỉnh chế độ hoạt động; hiểu mối quan hệ phần cứng - hệ điều hành - ứng dụng; sử dụng thiết bị và dịch vụ mạng thiết thực.',
    },
    {
      code: 'NLb',
      name: 'Ứng xử phù hợp trong môi trường số',
      description:
        'Trình bày và nêu ví dụ về quyền thông tin và bản quyền, tránh vi phạm; hiểu cơ chế phòng chống phần mềm độc hại; tự bảo vệ dữ liệu và tài khoản; nhận diện hành vi lừa đảo; thể hiện tính nhân văn trong thế giới ảo và tìm hiểu nghề nghiệp lĩnh vực tin học.',
    },
    {
      code: 'NLc',
      name: 'Giải quyết vấn đề với sự hỗ trợ của công nghệ thông tin và truyền thông',
      description:
        'Biết cấu trúc dữ liệu, thuật toán cơ bản, viết chương trình, tạo trang web, hệ cơ sở dữ liệu; khai thác thông tin hiệu quả, an toàn, hợp pháp; tổ chức chia sẻ dữ liệu và bước đầu hiểu biết về trí tuệ nhân tạo.',
    },
    {
      code: 'NLd',
      name: 'Ứng dụng công nghệ thông tin và truyền thông trong học và tự học',
      description:
        'Khai thác dịch vụ tra cứu, nguồn học liệu mở để cập nhật kiến thức, hỗ trợ học tập và tự học; tự tin sử dụng phần mềm học tập và chủ động tìm hiểu công cụ tương tự phục vụ định hướng nghề nghiệp.',
    },
    {
      code: 'NLe',
      name: 'Hợp tác trong môi trường số',
      description:
        'Sử dụng phần mềm lập kế hoạch, phân chia và quản lí công việc; lựa chọn kênh phù hợp trao đổi, thảo luận, hợp tác; giao tiếp và hoà nhập an toàn trong môi trường số.',
    },
  ],
};

export const TRACK_SUPPLEMENT_COMPETENCIES: Record<Exclude<HighSchoolTrack, 'chung'>, string[]> = {
  ICT: [
    'Kết nối PC với các thiết bị số thông dụng; biết tổ chức lưu trữ, khai thác dữ liệu phục vụ bài toán quản lí.',
    'Sử dụng phần mềm thiết kế đồ hoạ, chỉnh sửa ảnh, làm phim hoạt hình, tạo trang web hoặc quản lí dự án để tạo sản phẩm số chất lượng.',
  ],
  CS: [
    'Hiểu nguyên lí hoạt động hệ thống thông tin, phép toán nhị phân, sơ lược thiết kế mạng.',
    'Vận dụng phương pháp làm mịn dần, thiết kế mô đun, chọn cấu trúc dữ liệu và thuật toán hiệu quả với ngôn ngữ lập trình bậc cao; hiểu mục tiêu Khoa học dữ liệu, Học máy và mô phỏng.',
  ],
};

export const GENERAL_COMPETENCIES = [
  {
    name: 'Tự chủ và tự học',
    guide:
      'Chủ động thực hiện nhiệm vụ học tập, tự tìm hiểu SGK/học liệu số và điều chỉnh kế hoạch tự học.',
  },
  {
    name: 'Giao tiếp và hợp tác',
    guide:
      'Trao đổi, phân công nhiệm vụ, trình bày và phản biện kết quả thực hành trong nhóm và trên môi trường số.',
  },
  {
    name: 'Giải quyết vấn đề và sáng tạo',
    guide:
      'Phân tích nhiệm vụ thực tế, đề xuất giải pháp và sáng tạo sản phẩm số có tính ứng dụng, thẩm mĩ.',
  },
];

export const MAIN_QUALITIES = [
  { name: 'Chăm chỉ', guide: 'Kiên trì, tích cực tìm tòi, rèn luyện thao tác và sửa lỗi trong thực hành.' },
  { name: 'Trách nhiệm', guide: 'Có ý thức hoàn thành phần việc nhóm, bảo quản thiết bị và tuân thủ nội quy phòng máy.' },
  { name: 'Trung thực', guide: 'Trung thực trong báo cáo sản phẩm, nhận xét bạn học và tôn trọng bản quyền tài nguyên số.' },
  { name: 'Nhân ái', guide: 'Sẵn sàng hỗ trợ bạn bè trong học tập và ứng xử lịch sự, nhân văn trên môi trường số.' },
  { name: 'Yêu nước', guide: 'Ứng dụng công nghệ số quảng bá nét đẹp văn hoá, quê hương, đất nước và bảo vệ cộng đồng số lành mạnh.' },
];

export const EQUIPMENT_NORMS: Record<SchoolBand, string> = {
  tieuhoc:
    'Tiểu học: Tối thiểu 1 máy tính/3 học sinh; có máy tính GV, máy chiếu/màn hình; kết nối LAN/Internet; cài hệ điều hành và phần mềm học tập, gõ phím, trình chiếu, soạn thảo, lập trình trực quan bản quyền/miễn phí/mã nguồn mở.',
  thcs:
    'THCS: Tối thiểu 1 máy tính/2 học sinh; có máy tính GV, máy chiếu/màn hình, máy in, server lưu trữ học liệu; kết nối LAN/Internet; cài phần mềm văn phòng, bảng tính, sơ đồ tư duy, đồ họa/video, lập trình trực quan.',
  thpt:
    'THPT: 1 máy tính/1 học sinh; có máy tính GV, máy chiếu/màn hình, máy in, thiết bị mạng (Switch, Modem, Access Point, cáp mạng); kết nối LAN/Internet; cài phần mềm thiết kế đồ họa/web, hệ QTCSDL, ngôn ngữ lập trình bậc cao (Python...) và/hoặc bộ robot giáo dục.',
};

export const CURRICULUM_TOPICS: CurriculumTopic[] = [
  // LỚP 10
  {
    id: 'l10-ab',
    grade: 10,
    track: 'chung',
    strand: 'DL',
    topicCode: 'A-B',
    topicName: 'Chủ đề A, B. Máy tính và xã hội tri thức & Mạng máy tính, Internet',
    subTopicTitle: 'Thông tin và xử lí thông tin; Thiết bị thông minh & CS Biểu diễn thông tin; LAN, Internet, IoT & An toàn mạng',
    contentItems: [
      'Phân biệt thông tin - dữ liệu; đơn vị lưu trữ B, KB, MB, GB; thiết bị thông minh & CMCN 4.0',
      'CS: Phép tính AND, OR, NOT, hệ nhị phân, số hoá văn bản/ảnh/âm thanh, bảng mã Unicode',
      'LAN vs Internet, Điện toán đám mây, IoT; phòng vệ phần mềm độc hại và bắt nạt mạng',
    ],
    yccd: [
      'Phân biệt được thông tin và dữ liệu, chuyển đổi đơn vị lưu trữ và nêu đóng góp của thiết bị thông minh trong xã hội tri thức.',
      'So sánh được mạng LAN và Internet; nêu dịch vụ Điện toán đám mây, khái niệm IoT; biết tự bảo vệ dữ liệu và sử dụng công cụ diệt mã độc.',
    ],
    suggestedNlsCodes: ['1.1.NC1a', '1.3.NC1a', '2.1.NC1a', '2.2.NC1a', '4.1.NC1a', '4.1.NC1b', '4.2.NC1a'],
  },
  {
    id: 'l10-de',
    grade: 10,
    track: 'chung',
    strand: 'ICT',
    topicCode: 'D-E',
    topicName: 'Chủ đề D, E. Tuân thủ pháp lí trong môi trường số & Phần mềm thiết kế đồ hoạ',
    subTopicTitle: 'Nghĩa vụ tuân thủ pháp lí số; Thiết kế đồ hoạ tạo logo, banner, áp phích, poster (ICT)',
    contentItems: [
      'Luật CNTT, Luật An ninh mạng, bản quyền thông tin và chia sẻ thông tin an toàn, hợp pháp',
      'ICT: Sử dụng chức năng cơ bản của phần mềm thiết kế đồ hoạ (Inkscape/GIMP...) tạo logo, banner, poster, thiệp chúc mừng',
    ],
    yccd: [
      'Trình bày được nội dung cơ bản của Luật CNTT, Luật An ninh mạng và khía cạnh pháp lí về bản quyền; xác định tính hợp pháp khi chia sẻ thông tin.',
      'Sử dụng được các chức năng cơ bản của phần mềm thiết kế đồ hoạ để tạo ra sản phẩm số đơn giản, hữu ích như logo, banner, poster, thiệp chúc mừng.',
    ],
    suggestedNlsCodes: ['3.1.NC1a', '3.2.NC1a', '3.3.NC1a', '4.3.NC1a', '5.2.NC1a', '5.2.NC1b'],
  },
  {
    id: 'l10-fg',
    grade: 10,
    track: 'chung',
    strand: 'CS',
    topicCode: 'F-G',
    topicName: 'Chủ đề F, G. Lập trình cơ bản (Python) & Nhóm nghề Thiết kế và Lập trình',
    subTopicTitle: 'Hằng, biến, điều khiển, danh sách, xâu, hàm, kiểm thử sửa lỗi; Nghề thiết kế và lập trình',
    contentItems: [
      'Biến, lệnh gán, vào-ra, rẽ nhánh if, lặp for/while, danh sách, xâu kí tự, hàm và kiểm thử gỡ lỗi chương trình Python',
      'Thông tin hướng nghiệp nhóm nghề Thiết kế đồ hoạ, Lập trình viên, Phân tích thiết kế hệ thống',
    ],
    yccd: [
      'Viết và thực hiện được chương trình sử dụng biến, kiểu dữ liệu, mảng/danh sách, cấu trúc điều khiển và chương trình con; kiểm thử và gỡ lỗi được chương trình.',
      'Trình bày và tự tìm kiếm, khai thác được thông tin hướng nghiệp về nhóm nghề Thiết kế và Lập trình; trao đổi với bạn qua kênh truyền thông số.',
    ],
    suggestedNlsCodes: ['1.1.NC1a', '1.1.NC1b', '1.2.NC1a', '2.2.NC1a', '3.4.NC1a', '5.2.NC1a'],
  },
  // LỚP 11
  {
    id: 'l11-acd',
    grade: 11,
    track: 'chung',
    strand: 'DL',
    topicCode: 'A,C,D',
    topicName: 'Chủ đề A, C, D. Hệ điều hành, Thế giới thiết bị số, Lưu trữ đám mây & An toàn mạng',
    subTopicTitle: 'Hệ điều hành, phần mềm nguồn mở; Bên trong máy tính & thiết bị ngoại vi; Lưu trữ trực tuyến & phòng chống lừa đảo',
    contentItems: [
      'Hệ điều hành PC/di động, phần mềm nguồn mở vs thương mại; CPU, RAM, mạch logic AND/OR/NOT',
      'Kết nối PC với thiết bị số; Google Drive/Dropbox, tìm kiếm nâng cao, phân loại email',
      'Nhận diện lừa đảo trực tuyến và giao tiếp văn minh trên mạng',
    ],
    yccd: [
      'Trình bày mối quan hệ phần cứng - hệ điều hành - ứng dụng; so sánh phần mềm nguồn mở và thương mại; hiểu thông số thiết bị số và kết nối thiết bị ngoại vi.',
      'Sử dụng công cụ lưu trữ trực tuyến, tìm kiếm nâng cao và giao tiếp văn minh, phòng tránh lừa đảo trên mạng.',
    ],
    suggestedNlsCodes: ['1.1.NC1a', '1.1.NC1b', '1.3.NC1a', '2.1.NC1a', '2.5.NC1a', '3.3.NC1a', '4.1.NC1b', '5.1.NC1a'],
  },
  {
    id: 'l11-f-ict',
    grade: 11,
    track: 'ICT',
    strand: 'ICT',
    topicCode: 'E-F (ICT)',
    topicName: 'Chủ đề E, F (Định hướng ICT). Cơ sở dữ liệu quan hệ & Chỉnh sửa ảnh/làm video',
    subTopicTitle: 'Hệ CSDL quan hệ, SQL, Microsoft Access; Chỉnh sửa ảnh (GIMP) & làm video hoạt hình; Nghề Quản trị CSDL',
    contentItems: [
      'CSDL quan hệ (bảng, khoá chính, khoá ngoài), truy vấn SQL SELECT-FROM-WHERE, kiến trúc tập trung/phân tán, bảo mật CSDL',
      'ICT: Thực hành tạo bảng, liên kết, biểu mẫu, truy vấn và báo cáo trong hệ QTCSDL',
      'ICT: Chỉnh sửa ảnh, tạo ảnh động và biên tập phim hoạt hình có phụ đề, hội thoại',
    ],
    yccd: [
      'Diễn đạt khái niệm hệ CSDL, khoá chính, khoá ngoài, truy vấn SQL và tạo lập, cập nhật, khai thác được CSDL nhỏ phục vụ bài toán quản lí.',
      'Thực hiện được các thao tác xử lí ảnh cơ bản, tạo ảnh động và biên tập đoạn phim hoạt hình phục vụ học tập và giải trí.',
    ],
    suggestedNlsCodes: ['1.1.NC1a', '1.3.NC1a', '3.1.NC1a', '3.2.NC1a', '4.1.NC1a', '5.2.NC1a', '5.2.NC1b', '5.3.NC1a'],
  },
  {
    id: 'l11-f-cs',
    grade: 11,
    track: 'CS',
    strand: 'CS',
    topicCode: 'F (CS)',
    topicName: 'Chủ đề F (Định hướng CS). Hệ CSDL & Kĩ thuật lập trình',
    subTopicTitle: 'Thuật toán sắp xếp/tìm kiếm cơ bản; Độ phức tạp thời gian; Làm mịn dần & mô đun hoá; Mảng và danh sách liên kết',
    contentItems: [
      'Giới thiệu các hệ Cơ sở dữ liệu và bảo mật CSDL',
      'CS: Viết chương trình thuật toán sắp xếp/tìm kiếm; kiểm thử & đánh giá độ phức tạp thời gian',
      'CS: Làm mịn dần, thiết kế mô đun, mảng một/hai chiều, danh sách liên kết và xây dựng thư viện nhỏ',
    ],
    yccd: [
      'Viết được chương trình cài đặt một số thuật toán sắp xếp, tìm kiếm cơ bản và vận dụng quy tắc xác định độ phức tạp thời gian.',
      'Vận dụng phương pháp làm mịn dần, thiết kế mô đun và cấu trúc dữ liệu mảng, danh sách liên kết để giải quyết bài toán cụ thể.',
    ],
    suggestedNlsCodes: ['3.4.NC1a', '5.1.NC1a', '5.2.NC1b', '5.3.NC1a'],
  },
  // LỚP 12
  {
    id: 'l12-abd',
    grade: 12,
    track: 'chung',
    strand: 'DL',
    topicCode: 'A,B,D',
    topicName: 'Chủ đề A, B, D. Trí tuệ nhân tạo (AI), Kết nối mạng & Tính nhân văn trong thế giới ảo',
    subTopicTitle: 'Giới thiệu AI và cảnh báo tương lai AI; Thiết bị mạng & TCP/IP; Gìn giữ tính nhân văn trên mạng',
    contentItems: [
      'Khái niệm AI, ứng dụng điển hình (điều khiển tự động, chẩn đoán, nhận dạng, trợ lí ảo) và cảnh báo phát triển AI',
      'Access Point, Switch, Modem; giao thức TCP/IP; chia sẻ tài nguyên mạng và kết nối thiết bị di động',
      'Phân tích ưu nhược điểm và tính nhân văn trong giao tiếp thế giới ảo',
    ],
    yccd: [
      'Giải thích được sơ lược khái niệm AI, nêu ví dụ ứng dụng điển hình và nêu được cảnh báo về sự phát triển của AI trong tương lai.',
      'Nêu chức năng thiết bị mạng, giao thức TCP/IP và thực hiện kết nối mạng, chia sẻ tài nguyên qua hệ điều hành.',
      'Phân tích được ưu, nhược điểm và tính nhân văn trong ứng xử khi tham gia thế giới ảo.',
    ],
    suggestedNlsCodes: ['2.2.NC1a', '2.5.NC1a', '5.1.NC1a', '5.2.NC1a', '6.1.NC1a', '6.2.NC1c', '6.3.NC1a'],
  },
  {
    id: 'l12-f-web',
    grade: 12,
    track: 'chung',
    strand: 'ICT',
    topicCode: 'F & E (Web)',
    topicName: 'Chủ đề F & E. Tạo trang web với HTML/CSS & Phần mềm tạo trang web',
    subTopicTitle: 'Cấu trúc HTML, định dạng, liên kết, danh sách, bảng, đa phương tiện, biểu mẫu; CSS & bộ chọn; Phần mềm tạo web (ICT)',
    contentItems: [
      'Cấu trúc văn bản HTML, thẻ định dạng, siêu liên kết, danh sách, bảng, chèn ảnh/âm thanh/video, tạo biểu mẫu (form)',
      'Thuộc tính CSS, bộ chọn phần tử/class/id và mô hình hộp thiết kế bố cục trang web',
      'ICT: Sử dụng phần mềm tạo trang web (như Mobirise) thiết kế menu, nội dung, biểu mẫu và xuất bản website',
    ],
    yccd: [
      'Hiểu cấu trúc trang web HTML và sử dụng các thẻ định dạng, liên kết, đa phương tiện, bảng, biểu mẫu.',
      'Sử dụng được thuộc tính CSS và các bộ chọn class, id, tag làm trang web đẹp, sinh động.',
      'ICT: Tạo và xuất bản được website tĩnh đơn giản có thanh điều hướng, nội dung bài viết, thư viện ảnh và biểu mẫu.',
    ],
    suggestedNlsCodes: ['3.1.NC1a', '3.2.NC1a', '3.4.NC1a', '5.1.NC1b', '5.2.NC1a', '5.2.NC1b', '5.3.NC1a', '5.3.NC1b'],
  },
  {
    id: 'l12-cs-g',
    grade: 12,
    track: 'CS',
    strand: 'CS',
    topicCode: 'F (CS) & G',
    topicName: 'Chủ đề F (CS) & G. Khoa học dữ liệu, Học máy, Mô phỏng & Hướng nghiệp Tin học',
    subTopicTitle: 'Khoa học dữ liệu và Học máy; Mô phỏng trong giải quyết vấn đề; Nhóm nghề Dịch vụ, Quản trị và ứng dụng CNTT',
    contentItems: [
      'CS: Mục tiêu và thành tựu Khoa học dữ liệu; khái niệm Học máy và ứng dụng; kĩ thuật mô phỏng thực tế',
      'Nhóm nghề Dịch vụ và Quản trị (Sửa chữa bảo trì, Quản trị mạng, Bảo mật hệ thống) và tìm hiểu ngành đào tạo CNTT',
    ],
    yccd: [
      'Nêu được mục tiêu Khoa học dữ liệu, vai trò Học máy và lợi ích phần mềm mô phỏng trong giải quyết vấn đề.',
      'Trình bày được thông tin hướng nghiệp nhóm nghề Dịch vụ, Quản trị và vai trò chuyên viên tin học trong nhiều lĩnh vực.',
    ],
    suggestedNlsCodes: ['1.1.NC1a', '1.1.NC1b', '1.2.NC1a', '2.2.NC1a', '5.2.NC1a', '5.3.NC1a', '6.1.NC1a', '6.1.NC1b'],
  },
];

export const SGK_SAMPLE_PRESETS: SgkSamplePreset[] = [
  {
    id: 'preset-th10-poster',
    label: 'Tin học 10 · Thiết kế Poster đồ họa (Bài 15)',
    subtitle: 'Kết nối tri thức · Chủ đề 4 (ICT) · 2 tiết · Bậc NC1',
    grade: 10,
    track: 'ICT',
    textbookSeries: 'Kết nối tri thức với cuộc sống',
    durationPeriods: 2,
    topicName: 'Chủ đề E. Ứng dụng tin học — Phần mềm thiết kế đồ họa',
    lessonTitle: 'Bài 15. Hoàn thiện hình ảnh đồ họa — Thiết kế Poster "Chia sẻ thông tin có trách nhiệm"',
    sgkContent: `SAU BÀI NÀY EM SẼ:
- Phân tích và triển khai được một yêu cầu thiết kế đồ họa cụ thể.
- Tạo được sản phẩm số đơn giản, hữu ích và thực tế như thiết kế logo, tạo banner, áp phích, poster và thiệp chúc mừng.
- Tích hợp được kiến thức về quy tắc ứng xử trên mạng xã hội và nghĩa vụ chia sẻ thông tin an toàn, có trách nhiệm.

HOẠT ĐỘNG KHỞI ĐỘNG / KHÁM PHÁ:
- Tình huống: Từ kiến thức Bài 11 về quy tắc ứng xử trên mạng xã hội và tác hại của việc chia sẻ thông tin bất cẩn, các nhóm học sinh cần thiết kế một poster tuyên truyền gửi tới bạn bè và người thân.
- Thảo luận xác định đối tượng hướng tới, thông điệp chính và phác thảo bản thiết kế poster trên giấy A4 có ghi chú công cụ Inkscape dự kiến sử dụng (vẽ hình khối, đối tượng đường, văn bản, tô màu chuyển sắc Gradient).

HOẠT ĐỘNG THỰC HÀNH:
- Nhiệm vụ 1: Trình bày, bảo vệ phương án phác thảo bản thiết kế poster của nhóm và lý giải sự phù hợp của phần mềm Inkscape.
- Nhiệm vụ 2: Thực hành trên máy tính bằng Inkscape để vẽ, hiệu chỉnh đối tượng đồ họa, đường, văn bản, tinh chỉnh bố cục và xuất bản sản phẩm poster hoàn chỉnh dạng hình ảnh.

LUYỆN TẬP:
- Tự đánh giá sản phẩm theo bảng tiêu chí (đầy đủ thông tin chủ đề 20đ, đủ đối tượng đồ họa-đường-văn bản 30đ, thẩm mỹ khoa học 10đ, sáng tạo 10đ, giải thích quy trình 30đ) và chia sẻ lên Padlet lớp học.

VẬN DỤNG:
- Đăng tải sản phẩm poster tuyên truyền lên kênh học tập của lớp/gia đình để lan tỏa thông điệp chia sẻ thông tin có trách nhiệm và tiếp nhận góp ý cải tiến.`,
    suggestedNlsCodes: ['3.1.NC1a', '3.2.NC1a', '5.2.NC1a', '5.2.NC1b'],
  },
  {
    id: 'preset-th12-ai',
    label: 'Tin học 12 · Giới thiệu Trí tuệ nhân tạo (Bài 1)',
    subtitle: 'Kết nối tri thức · Chủ đề A · 2 tiết · Bậc NC1',
    grade: 12,
    track: 'chung',
    textbookSeries: 'Kết nối tri thức với cuộc sống',
    durationPeriods: 2,
    topicName: 'Chủ đề A. Máy tính và xã hội tri thức — Giới thiệu Trí tuệ nhân tạo',
    lessonTitle: 'Bài 1. Làm quen với Trí tuệ nhân tạo (AI)',
    sgkContent: `SAU BÀI NÀY EM SẼ:
- Giải thích được sơ lược về khái niệm Trí tuệ nhân tạo (AI – Artificial Intelligence).
- Nêu được ví dụ minh hoạ cho một số ứng dụng điển hình của AI như điều khiển tự động, chẩn đoán bệnh, nhận dạng chữ viết tay, nhận dạng tiếng nói và khuôn mặt, trợ lí ảo,...
- Chỉ ra được một số lĩnh vực của khoa học công nghệ và đời sống phát triển mạnh mẽ dựa trên thành tựu của AI.
- Nêu được ví dụ thấy một hệ thống AI có tri thức, khả năng suy luận và khả năng học; nêu được cảnh báo về sự phát triển của AI trong tương lai.

HOẠT ĐỘNG KHÁM PHÁ:
- Hoạt động 1: Quan sát các tình huống thực tế (mở khóa khuôn mặt trên điện thoại, dịch tự động, xe tự hành, trợ lí ảo) và thảo luận sự khác biệt giữa máy móc tự động thông thường với hệ thống có trí tuệ nhân tạo.
- Hoạt động 2: Tìm hiểu các đặc trưng cốt lõi của AI (khả năng học, khả năng suy luận, nhận thức, hiểu ngôn ngữ, giải quyết vấn đề) và phân loại AI hẹp với AI tổng quát.

HOẠT ĐỘNG LUYỆN TẬP:
- Tìm kiếm và kiểm chứng thông tin về các ứng dụng AI thực tế trong y tế, giáo dục, giao thông và đánh giá độ tin cậy của kết quả do một công cụ AI tạo sinh cung cấp.
- Thảo luận tình huống nhận diện rủi ro về bản quyền, dữ liệu cá nhân, tin giả (deepfake) khi sử dụng AI.

VẬN DỤNG:
- Đề xuất phương án ứng dụng một công cụ AI hỗ trợ học tập hiệu quả, có đạo đức và trách nhiệm cho bản thân hoặc lớp học.`,
    suggestedNlsCodes: ['1.2.NC1a', '6.1.NC1a', '6.1.NC1b', '6.2.NC1c', '6.3.NC1a'],
  },
  {
    id: 'preset-th11-sql',
    label: 'Tin học 11 (ICT) · Truy vấn CSDL quan hệ',
    subtitle: 'Cánh diều / KNTT · Chủ đề F (ICT) · 2 tiết · Bậc NC1',
    grade: 11,
    track: 'ICT',
    textbookSeries: 'Cánh diều',
    durationPeriods: 2,
    topicName: 'Chủ đề F. Giải quyết vấn đề với sự trợ giúp của máy tính — Cơ sở dữ liệu',
    lessonTitle: 'Bài 5. Truy vấn trong cơ sở dữ liệu quan hệ với SQL',
    sgkContent: `SAU BÀI NÀY EM SẼ:
- Diễn đạt được khái niệm truy vấn cơ sở dữ liệu.
- Giải thích được cấu trúc cơ bản SELECT ... FROM ... WHERE ... của câu lệnh SQL.
- Tạo và sử dụng được các truy vấn tìm kiếm và kết xuất thông tin từ một hoặc nhiều bảng trong hệ quản trị CSDL quan hệ.

HOẠT ĐỘNG KHÁM PHÁ:
- Tình huống quản lí thư viện/điểm học sinh: Khi dữ liệu có hàng nghìn bản ghi, làm thế nào trích xuất nhanh danh sách học sinh đạt danh hiệu xuất sắc hoặc sách đang mượn quá hạn?
- Khám phá cú pháp truy vấn SQL cơ bản (SELECT, FROM, WHERE, ORDER BY) và liên kết bảng bằng khoá ngoài.

HOẠT ĐỘNG THỰC HÀNH:
- Thực hành thiết kế các mẫu hỏi (Query) trên phần mềm hệ quản trị CSDL quan hệ để lọc, sắp xếp và tổng hợp dữ liệu từ bảng Học sinh và bảng Điểm.

LUYỆN TẬP:
- Viết câu lệnh SQL giải quyết các yêu cầu truy xuất thông tin khác nhau và kiểm tra kết quả trả về.

VẬN DỤNG:
- Đề xuất bài toán quản lí nhỏ tại lớp/câu lạc bộ và thiết kế truy vấn thống kê phục vụ nhu cầu tra cứu thực tế.`,
    suggestedNlsCodes: ['1.1.NC1a', '1.3.NC1a', '5.2.NC1b', '5.3.NC1a'],
  },
];

export function getTopicsForGradeAndTrack(
  grade: number,
  track: HighSchoolTrack
): CurriculumTopic[] {
  return CURRICULUM_TOPICS.filter((item) => {
    if (item.grade !== grade) return false;
    if (grade < 10) return true;
    if (!item.track || item.track === 'chung') return true;
    return item.track === track;
  });
}
