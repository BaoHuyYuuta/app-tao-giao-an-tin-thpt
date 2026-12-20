import type {
  NlsDomain,
  NlsIndicator,
  NlsLevelCode,
  NlsSubCompetency,
  SchoolBand,
} from '../types/lessonPlan.ts';

export const NLS_LEVEL_META: Record<
  NlsLevelCode,
  {
    code: NlsLevelCode;
    name: string;
    gradesLabel: string;
    grades: number[];
    situationComplexity: string;
    autonomyLevel: string;
  }
> = {
  CB1: {
    code: 'CB1',
    name: 'Cơ bản 1',
    gradesLabel: 'Lớp 1, 2, 3',
    grades: [1, 2, 3],
    situationComplexity: 'Nhiệm vụ đơn giản',
    autonomyLevel: 'Với sự hướng dẫn',
  },
  CB2: {
    code: 'CB2',
    name: 'Cơ bản 2',
    gradesLabel: 'Lớp 4, 5',
    grades: [4, 5],
    situationComplexity: 'Nhiệm vụ quen thuộc',
    autonomyLevel: 'Tự chủ một phần và có hướng dẫn khi cần thiết',
  },
  TC1: {
    code: 'TC1',
    name: 'Trung cấp 1',
    gradesLabel: 'Lớp 6, 7',
    grades: [6, 7],
    situationComplexity: 'Nhiệm vụ được xác định rõ ràng, quen thuộc và các vấn đề đơn giản',
    autonomyLevel: 'Tự chủ',
  },
  TC2: {
    code: 'TC2',
    name: 'Trung cấp 2',
    gradesLabel: 'Lớp 8, 9',
    grades: [8, 9],
    situationComplexity: 'Nhiệm vụ được xác định rõ ràng và không quen thuộc',
    autonomyLevel: 'Độc lập và theo nhu cầu cá nhân',
  },
  NC1: {
    code: 'NC1',
    name: 'Nâng cao 1',
    gradesLabel: 'Lớp 10, 11, 12',
    grades: [10, 11, 12],
    situationComplexity: 'Các nhiệm vụ phức tạp, vấn đề mới',
    autonomyLevel: 'Tự chủ hoàn toàn, hướng dẫn người khác',
  },
};

export function getNlsLevelForGrade(grade: number): NlsLevelCode {
  if (grade <= 3) return 'CB1';
  if (grade <= 5) return 'CB2';
  if (grade <= 7) return 'TC1';
  if (grade <= 9) return 'TC2';
  return 'NC1';
}

export function getSchoolBandForGrade(grade: number): SchoolBand {
  if (grade <= 5) return 'tieuhoc';
  if (grade <= 9) return 'thcs';
  return 'thpt';
}

export const NLS_DOMAINS: NlsDomain[] = [
  {
    id: '1',
    roman: 'I',
    name: 'Khai thác dữ liệu và thông tin',
    description:
      'Xác định rõ nhu cầu thông tin; xác định vị trí và truy xuất được dữ liệu, thông tin và nội dung số; đánh giá mức độ liên quan của nguồn và nội dung; lưu trữ, quản lý và tổ chức được dữ liệu, thông tin và nội dung số.',
  },
  {
    id: '2',
    roman: 'II',
    name: 'Giao tiếp và hợp tác trong môi trường số',
    description:
      'Tương tác, giao tiếp và hợp tác thông qua công nghệ số đồng thời nhận thức rõ sự đa dạng về văn hóa và thế hệ; tham gia đóng góp cho xã hội qua dịch vụ công/tư và thực hiện quyền công dân; quản lý danh tính số và danh tiếng bản thân.',
  },
  {
    id: '3',
    roman: 'III',
    name: 'Sáng tạo nội dung số',
    description:
      'Tạo lập và biên tập nội dung số; cải tiến và kết hợp thông tin, nội dung vào vốn tri thức sẵn có đồng thời hiểu hệ thống giấy phép và bản quyền; biết cách đưa ra các hướng dẫn có thể hiểu được cho hệ thống máy tính.',
  },
  {
    id: '4',
    roman: 'IV',
    name: 'An toàn',
    description:
      'Bảo vệ thiết bị, nội dung, dữ liệu cá nhân và quyền riêng tư trong môi trường số; bảo vệ sức khỏe thể chất và tinh thần, nhận biết công nghệ số cho tăng cường thịnh vượng xã hội; nhận thức tác động môi trường của công nghệ số.',
  },
  {
    id: '5',
    roman: 'V',
    name: 'Giải quyết vấn đề',
    description:
      'Nhận diện nhu cầu và giải quyết các vấn đề, tình huống trong môi trường số; sử dụng công cụ kỹ thuật số để đổi mới quy trình và sản phẩm; cập nhật sự tiến bộ của công nghệ số.',
  },
  {
    id: '6',
    roman: 'VI',
    name: 'Ứng dụng trí tuệ nhân tạo',
    description:
      'Hiểu biết về AI (trong đó có Gen AI), ứng dụng AI trong học tập, làm việc và cuộc sống một cách có đạo đức, trách nhiệm và biết đánh giá các công cụ AI.',
  },
];

export const NLS_SUBCOMPETENCIES: NlsSubCompetency[] = [
  {
    id: '1.1',
    domainId: '1',
    name: 'Duyệt, tìm kiếm và lọc dữ liệu, thông tin và nội dung số',
    summary:
      'Diễn đạt nhu cầu thông tin, tìm kiếm dữ liệu, thông tin và nội dung trong môi trường số, truy cập và điều hướng giữa các nội dung đó. Tạo và cập nhật chiến lược tìm kiếm cá nhân.',
    pedagogicalSuggestions: {
      CB1: [
        'Tổ chức trò chơi "Truy tìm kho báu": chọn từ khóa đơn giản từ hình ảnh mẫu để tìm hình ảnh tương tự.',
        'Hình thành yêu cầu tìm kiếm bằng giọng nói hoặc từ khóa đơn giản; tìm kiếm bằng hình ảnh và chọn hình phù hợp.',
      ],
      CB2: [
        'Tự nhập từ khóa đơn giản vào công cụ tìm kiếm chung để tìm hình ảnh, thông tin học tập phù hợp.',
        'Truy cập các trang báo, tạp chí trực tuyến dành cho thiếu nhi và theo dõi chủ đề bằng từ khóa.',
      ],
      TC1: [
        'Thực hiện nhiệm vụ tìm kiếm cụ thể bằng công cụ tìm kiếm chung hoặc nguồn mở như Wikipedia; dùng công cụ tìm kiếm nội bộ trên trang web.',
        'So sánh và xếp hạng kết quả thu được theo các từ khóa khác nhau.',
      ],
      TC2: [
        'Thực hiện nhiệm vụ tìm kiếm phức tạp, tìm hiểu thông tin khoa học phục vụ môn học trên web.',
      ],
      NC1: [
        'Sử dụng các tùy chọn tìm kiếm nâng cao (theo khoảng thời gian, ngôn ngữ, định dạng, phạm vi) và đối chiếu nguồn dữ liệu nhiều mốc thời gian.',
      ],
    },
  },
  {
    id: '1.2',
    domainId: '1',
    name: 'Đánh giá dữ liệu, thông tin và nội dung số',
    summary:
      'Phân tích, so sánh và đánh giá một cách phản biện độ tin cậy và độ xác thực của các nguồn dữ liệu, thông tin và nội dung số.',
    pedagogicalSuggestions: {
      CB1: ['So sánh các nguồn thông tin khác nhau và lựa chọn nguồn đáng tin cậy hơn theo hướng dẫn.'],
      CB2: ['Phân biệt hình ảnh minh họa tưởng tượng với tư liệu thật; nhận biết thông tin trên mạng cần kiểm chứng.'],
      TC1: ['So sánh kết quả từ nhiều loại nguồn (cơ quan nhà nước, bách khoa mở, blog cá nhân) và điều chỉnh truy vấn.'],
      TC2: ['So sánh cách trình bày cùng một sự kiện từ nhiều nguồn; thu thập dữ liệu qua biểu mẫu trực tuyến.'],
      NC1: [
        'Đánh giá nguồn tin theo tiêu chí (độ tin cậy, tính cập nhật, mức độ liên quan), phân tích tên miền (.gov, .edu, .org...) và xử lý trực quan hóa dữ liệu.',
      ],
    },
  },
  {
    id: '1.3',
    domainId: '1',
    name: 'Quản lý dữ liệu, thông tin và nội dung số',
    summary:
      'Tổ chức, lưu trữ và truy xuất được dữ liệu, thông tin và nội dung trong môi trường số; sắp xếp chúng trong một môi trường có cấu trúc.',
    pedagogicalSuggestions: {
      CB1: ['Lưu bài làm trên thiết bị bằng biểu tượng thích hợp và mở lại bài đã lưu.'],
      CB2: ['Lưu, đặt tên tệp bằng từ khóa quen thuộc và tìm mở lại tệp đã lưu.'],
      TC1: ['Lưu tệp đúng thư mục/thư viện quy định và truy xuất lại bằng duyệt cây thư mục hoặc công cụ tìm kiếm.'],
      TC2: ['Di chuyển, sắp xếp tệp trong hệ thống thư mục nhiều cấp và trên dịch vụ lưu trữ đám mây.'],
      NC1: [
        'Tự xây dựng cấu trúc thư mục có tổ chức trên máy tính và đám mây (Google Drive, OneDrive), nén/giải nén, xuất đúng định dạng tệp và lọc thư tự động.',
      ],
    },
  },
  {
    id: '2.1',
    domainId: '2',
    name: 'Tương tác thông qua công nghệ số',
    summary:
      'Tương tác thông qua nhiều công nghệ số khác nhau và hiểu các phương tiện giao tiếp số phù hợp cho một bối cảnh cụ thể.',
    pedagogicalSuggestions: {
      CB1: ['Tham gia hoạt động giao tiếp nhóm lớp an toàn (blog lớp, lời nhắn, bình chọn đơn giản).'],
      CB2: ['Lựa chọn cách hỏi/trao đổi phù hợp; viết và trả lời tin nhắn đơn giản trên nền tảng an toàn của trường.'],
      TC1: ['Lựa chọn phương tiện tương tác phù hợp bản chất thông tin trên nền tảng học tập của nhà trường.'],
      TC2: ['Viết bài đăng, bình luận có kiểm duyệt, sử dụng công cụ bình chọn hoặc hội nghị truyền hình học tập.'],
      NC1: ['Lựa chọn và sử dụng thành thạo nhiều công cụ giao tiếp số phù hợp bối cảnh học tập, trao đổi chuyên môn hoặc cộng tác liên trường.'],
    },
  },
  {
    id: '2.2',
    domainId: '2',
    name: 'Chia sẻ thông tin và nội dung thông qua công nghệ số',
    summary:
      'Chia sẻ dữ liệu, thông tin và nội dung số với người khác thông qua công nghệ số phù hợp; đóng vai trò trung gian và thực hiện trích dẫn, ghi nguồn.',
    pedagogicalSuggestions: {
      CB1: ['Chia sẻ sản phẩm qua nền tảng của lớp (Padlet, album lớp) và ghi tên tác giả lên sản phẩm.'],
      CB2: ['Cộng tác trên sản phẩm chung (Google Docs, Canva) và nhận diện quyền tác giả của bạn.'],
      TC1: ['Chia sẻ sản phẩm đa phương tiện và ghi rõ nguồn/tác giả khi sử dụng hình ảnh, thông tin tham khảo.'],
      TC2: ['Thiết lập quyền truy cập phù hợp khi chia sẻ tài liệu (xem, nhận xét, chỉnh sửa) trên lưu trữ đám mây.'],
      NC1: [
        'Lựa chọn nền tảng chia sẻ phù hợp, cấu hình phân quyền truy cập, quản lý siêu liên kết (hyperlink) và áp dụng nhiều phương pháp trích dẫn nguồn chuẩn xác.',
      ],
    },
  },
  {
    id: '2.3',
    domainId: '2',
    name: 'Sử dụng công nghệ số để thực hiện trách nhiệm công dân',
    summary:
      'Tham gia vào xã hội thông qua sử dụng dịch vụ công và tư kỹ thuật số; tự trao quyền và thực hiện trách nhiệm công dân qua công nghệ số.',
    pedagogicalSuggestions: {
      CB1: ['Dùng công nghệ đơn giản để tham gia hoạt động cộng đồng trường lớp (phong trào Kế hoạch nhỏ, bảo vệ môi trường).'],
      CB2: ['Làm video, đoạn ghi âm hoặc bài trình chiếu ngắn tuyên truyền hoạt động cộng đồng.'],
      TC1: ['Sử dụng hashtag phù hợp để lan tỏa thông điệp tích cực về môi trường, tiết kiệm năng lượng.'],
      TC2: ['Thiết kế poster điện tử và tổ chức khảo sát/bình chọn ý kiến cộng đồng bằng biểu mẫu trực tuyến.'],
      NC1: [
        'Sản xuất nội dung truyền thông về trách nhiệm xã hội, khai thác nguồn thông tin chính thống của cơ quan nhà nước và điều phối thảo luận trực tuyến văn minh.',
      ],
    },
  },
  {
    id: '2.4',
    domainId: '2',
    name: 'Hợp tác thông qua công nghệ số',
    summary:
      'Sử dụng công cụ và công nghệ số cho các quy trình hợp tác, đồng kiến tạo và cùng tạo ra dữ liệu, tài nguyên và tri thức.',
    pedagogicalSuggestions: {
      CB1: ['Phân công nhiệm vụ nhóm rõ ràng khi cùng nhau tạo sản phẩm số đơn giản.'],
      CB2: ['Cùng nhau soạn thảo trên tài liệu trực tuyến cho phép nhiều người chỉnh sửa.'],
      TC1: ['Cộng tác biên tập bài viết hoặc tài nguyên học tập chung trên nền tảng hỗ trợ hợp tác.'],
      TC2: ['Dùng bảng phân công công việc (Trello), sơ đồ tư duy cộng tác và tính năng bình luận để góp ý.'],
      NC1: [
        'Tổ chức không gian làm việc nhóm dùng chung, sử dụng chế độ theo dõi thay đổi/đề xuất chỉnh sửa và lựa chọn công cụ quản lý dự án học tập phù hợp.',
      ],
    },
  },
  {
    id: '2.5',
    domainId: '2',
    name: 'Thực hiện quy tắc ứng xử trên mạng',
    summary:
      'Nhận thức quy tắc ứng xử (Netiquette) khi tương tác trong môi trường số; điều chỉnh chiến lược giao tiếp phù hợp đối tượng, đa dạng văn hóa và thế hệ.',
    pedagogicalSuggestions: {
      CB1: ['Xây dựng "Nội quy giao tiếp" và điều chỉnh lời nhắn phù hợp người nhận.'],
      CB2: ['Phân loại tin nhắn/bình luận theo mức độ lịch sự với bạn bè và người lớn.'],
      TC1: ['Tôn trọng sự khác biệt văn hóa, vùng miền khi giao tiếp trong môi trường số.'],
      TC2: ['Thực hành viết email chuẩn mực (tiêu đề, lời chào, CC/BCC, chữ ký).'],
      NC1: ['Lựa chọn phương thức và chiến lược giao tiếp số chuyên nghiệp tùy bối cảnh dự án, tôn trọng đa dạng văn hóa và thế hệ.'],
    },
  },
  {
    id: '2.6',
    domainId: '2',
    name: 'Quản lý danh tính số',
    summary:
      'Tạo và quản lý danh tính số, bảo vệ danh tiếng cá nhân và xử lý dữ liệu được tạo ra thông qua các công cụ, môi trường và dịch vụ số.',
    pedagogicalSuggestions: {
      CB1: ['Chọn tên hiển thị, ảnh đại diện phù hợp trên nền tảng lớp học.'],
      CB2: ['Hiểu khái niệm "dấu vết số" (digital footprint) từ những nội dung đã đăng tải.'],
      TC1: ['Phân biệt tài khoản cá nhân và tài khoản chung của lớp, biết giữ gìn hình ảnh trực tuyến.'],
      TC2: ['Kiểm tra cài đặt bảo mật tài khoản và tìm hiểu quy định bảo vệ dữ liệu người dùng.'],
      NC1: [
        'Quản lý chế độ công khai/riêng tư của hồ sơ số, nhận biết siêu dữ liệu (metadata) của tệp ảnh và hiểu cách nền tảng thu thập dữ liệu người dùng.',
      ],
    },
  },
  {
    id: '3.1',
    domainId: '3',
    name: 'Phát triển nội dung số',
    summary:
      'Tạo lập và chỉnh sửa nội dung số ở nhiều định dạng khác nhau để thể hiện bản thân thông qua phương tiện kỹ thuật số.',
    pedagogicalSuggestions: {
      CB1: ['Tạo trang trình chiếu, sách ảnh hoặc bản ghi âm đơn giản giới thiệu sản phẩm học tập.'],
      CB2: ['Dùng công cụ âm thanh, trình chiếu, đồ họa đơn giản để tạo sản phẩm đa dạng về một chủ đề.'],
      TC1: ['Thiết kế slide, infographic hoặc báo cáo đa phương tiện phục vụ thuyết trình.'],
      TC2: ['Thiết kế tờ rơi/poster kỹ thuật số, bài trình chiếu thẩm mỹ và sơ đồ tư duy số.'],
      NC1: [
        'Tạo và chỉnh sửa nội dung đa định dạng chuyên nghiệp (đồ họa vector, bài trình chiếu dùng Styles/Templates, video hướng dẫn, sơ đồ tư duy, tài liệu siêu liên kết).',
      ],
    },
  },
  {
    id: '3.2',
    domainId: '3',
    name: 'Tích hợp và tạo lập lại nội dung số',
    summary:
      'Chỉnh sửa, tinh lọc, cải tiến và tích hợp thông tin, nội dung vào vốn tri thức hiện có để tạo ra nội dung mới và độc đáo.',
    pedagogicalSuggestions: {
      CB1: ['Tìm hình ảnh và âm thanh phù hợp ghép vào một trang trình chiếu đơn giản.'],
      CB2: ['Tổng hợp thông tin từ 2–3 nguồn và trình bày lại thành bài thuyết trình ngắn hoặc video kiến thức.'],
      TC1: ['Chuyển đổi định dạng nội dung (từ văn bản sang poster minh họa hoặc dòng thời gian trực quan).'],
      TC2: ['Biên tập video từ nhiều tư liệu hình ảnh, âm thanh có chọn lọc.'],
      NC1: [
        'Tích hợp, tinh chỉnh nhiều đối tượng đa phương tiện (hình ảnh, âm thanh, vector, văn bản, siêu liên kết) và chuyển đổi định dạng (PDF, PNG...) phù hợp sản phẩm hoàn chỉnh.',
      ],
    },
  },
  {
    id: '3.3',
    domainId: '3',
    name: 'Thực thi bản quyền và giấy phép',
    summary:
      'Hiểu và áp dụng các quy định về bản quyền và giấy phép đối với dữ liệu, thông tin và nội dung số.',
    pedagogicalSuggestions: {
      CB1: ['Ký tên khẳng định tác giả sản phẩm của mình và không sao chép bài của bạn.'],
      CB2: ['Ghi tên, ngày tháng và ghi rõ nguồn khi sử dụng lại ý tưởng hoặc hình ảnh của người khác.'],
      TC1: ['Nhận diện chủ sở hữu bản quyền của các tài nguyên số (ảnh, bài hát, văn bản) trên mạng.'],
      TC2: ['Tìm kiếm tài nguyên cho phép tái sử dụng miễn phí (Creative Commons) và nắm quy định cơ bản Luật Sở hữu trí tuệ.'],
      NC1: [
        'Áp dụng đúng quy định bản quyền, lựa chọn giấy phép Creative Commons khi xuất bản sản phẩm số và phòng tránh đạo văn.',
      ],
    },
  },
  {
    id: '3.4',
    domainId: '3',
    name: 'Lập trình',
    summary:
      'Lên kế hoạch và phát triển chuỗi các hướng dẫn dễ hiểu cho hệ thống máy tính để giải quyết vấn đề hoặc thực hiện nhiệm vụ cụ thể.',
    pedagogicalSuggestions: {
      CB1: ['Chơi trò chơi thực hiện theo chỉ dẫn tuần tự, sắp xếp thẻ lệnh (lập trình unplugged).'],
      CB2: ['Tạo chương trình kéo-thả đơn giản điều khiển nhân vật hoặc robot giáo dục.'],
      TC1: ['Làm quen tư duy lập trình khối, xây dựng thuật toán tuần tự, rẽ nhánh, lặp.'],
      TC2: ['Phát triển chương trình bằng ngôn ngữ trực quan có biến, biểu thức hoặc định dạng có điều kiện trong bảng tính.'],
      NC1: [
        'Viết, kiểm thử và gỡ lỗi chương trình bằng ngôn ngữ lập trình bậc cao/HTML-CSS/SQL, thiết lập quy tắc tự động hóa hoặc lập trình điều khiển thiết bị số.',
      ],
    },
  },
  {
    id: '4.1',
    domainId: '4',
    name: 'Bảo vệ thiết bị',
    summary:
      'Bảo vệ thiết bị và nội dung số, hiểu rõ rủi ro và mối đe dọa trong môi trường số; nắm vững các biện pháp an toàn và bảo mật.',
    pedagogicalSuggestions: {
      CB1: ['Khởi động/tắt máy đúng cách và hiểu mật khẩu như "chìa khóa" bảo vệ thiết bị.'],
      CB2: ['Đặt mật khẩu đủ mạnh và tuân thủ quy tắc an toàn khi sử dụng thiết bị.'],
      TC1: ['Đăng xuất tài khoản sau khi dùng máy chung, nhận biết virus và nguy cơ mất dữ liệu.'],
      TC2: ['Kiểm tra cập nhật phần mềm và đánh giá độ mạnh mật khẩu.'],
      NC1: [
        'Nhận diện đa dạng mối đe dọa (Trojan, tệp đính kèm độc hại, website thiếu HTTPS), sử dụng xác thực hai yếu tố và phần mềm phòng chống mã độc.',
      ],
    },
  },
  {
    id: '4.2',
    domainId: '4',
    name: 'Bảo vệ dữ liệu cá nhân và quyền riêng tư',
    summary:
      'Bảo vệ dữ liệu cá nhân và quyền riêng tư; sử dụng và chia sẻ thông tin định danh cá nhân an toàn; hiểu tuyên bố quyền riêng tư của dịch vụ số.',
    pedagogicalSuggestions: {
      CB1: ['Phân loại thông tin cá nhân không nên chia sẻ cho người lạ trên mạng.'],
      CB2: ['Nhận biết người trên mạng có thể che giấu danh tính thật để cảnh giác.'],
      TC1: ['Nhận biết "dấu vết số" (lịch sử duyệt web) và hậu quả của việc lộ dữ liệu cá nhân.'],
      TC2: ['Phân biệt tài khoản cá nhân và học tập; thiết lập quyền riêng tư trên trình duyệt và mạng xã hội.'],
      NC1: [
        'Quản lý cookie, chế độ duyệt web riêng tư, định vị địa lý và giải thích các điều khoản chính sách quyền riêng tư của dịch vụ số.',
      ],
    },
  },
  {
    id: '4.3',
    domainId: '4',
    name: 'Bảo vệ sức khỏe và an sinh số',
    summary:
      'Tránh rủi ro và đe dọa đối với sức khỏe thể chất và tinh thần khi sử dụng công nghệ số; bảo vệ bản thân và người khác khỏi nguy cơ trên mạng.',
    pedagogicalSuggestions: {
      CB1: ['Điều tiết thời gian nhìn màn hình hợp lý và giữ lời nói tử tế trên mạng.'],
      CB2: ['Nhận biết các bộ phận cơ thể bị ảnh hưởng khi ngồi máy tính sai tư thế hoặc quá lâu.'],
      TC1: ['Giữ tư thế ngồi chuẩn, cân bằng thời gian thực và thế giới số.'],
      TC2: ['Phòng tránh bắt nạt qua mạng (cyberbullying) và nắm quy trình tìm kiếm sự trợ giúp.'],
      NC1: [
        'Sàng lọc thông tin tránh quá tải, quản lý thời gian sử dụng thiết bị (screen time), ứng xử nhân văn và áp dụng các biện pháp bảo vệ sức khỏe thể chất lẫn tinh thần.',
      ],
    },
  },
  {
    id: '4.4',
    domainId: '4',
    name: 'Bảo vệ môi trường',
    summary:
      'Nhận thức được tác động môi trường của công nghệ số và việc sử dụng chúng.',
    pedagogicalSuggestions: {
      CB1: ['Phân loại pin cũ, rác thải điện tử đúng nơi quy định trong lớp học.'],
      CB2: ['Thực hành tắt màn hình khi không sử dụng, giảm độ sáng để tiết kiệm điện.'],
      TC1: ['Hiểu vòng đời thiết bị/pin và duy trì thói quen tiết kiệm năng lượng khi dùng máy tính.'],
      TC2: ['Thảo luận giải pháp giảm phát thải carbon từ sản xuất và sử dụng thiết bị công nghệ.'],
      NC1: ['Trình bày các cách thức xử lý rác thải điện tử, kéo dài vòng đời thiết bị và sử dụng công nghệ xanh bền vững.'],
    },
  },
  {
    id: '5.1',
    domainId: '5',
    name: 'Giải quyết các vấn đề kỹ thuật',
    summary:
      'Xác định các vấn đề kỹ thuật khi vận hành thiết bị và sử dụng môi trường số, đồng thời tìm giải pháp khắc phục chúng.',
    pedagogicalSuggestions: {
      CB1: ['Nhận biết nút nguồn, âm lượng, thao tác chuột/bàn phím và lệnh hoàn tác (Undo/Redo).'],
      CB2: ['Thực hiện theo chuỗi bước xử lý sự cố đơn giản thường gặp.'],
      TC1: ['Áp dụng quy trình kiểm tra từng nguyên nhân (gỡ lỗi từng bước) khi thiết bị hoặc chương trình trục trặc.'],
      TC2: ['Khôi phục tệp từ Recycle Bin, dùng mục Help và lập hướng dẫn khôi phục tài khoản.'],
      NC1: ['Chẩn đoán sự cố phần cứng/phần mềm/mạng, tra cứu tài liệu kỹ thuật tin cậy và lập sơ đồ quy trình hoặc FAQ xử lý sự cố.'],
    },
  },
  {
    id: '5.2',
    domainId: '5',
    name: 'Xác định nhu cầu và giải pháp công nghệ',
    summary:
      'Đánh giá nhu cầu cá nhân; xác định, lựa chọn và sử dụng công cụ số, giải pháp công nghệ phù hợp; tùy chỉnh môi trường số theo nhu cầu.',
    pedagogicalSuggestions: {
      CB1: ['Nhận biết mục đích sử dụng của máy tính để bàn, laptop, máy tính bảng, điện thoại.'],
      CB2: ['Gắn kết đúng thiết bị với nhiệm vụ học tập (soạn thảo, chụp ảnh, trình chiếu).'],
      TC1: ['Chọn thiết bị ngoại vi và phần mềm phù hợp nhất cho nhiệm vụ học tập cụ thể và giải thích lý do.'],
      TC2: ['Tùy chỉnh giao diện, chế độ hiển thị và cài đặt phù hợp trong phần mềm.'],
      NC1: [
        'Đánh giá nhu cầu bài toán, so sánh phần mềm mã nguồn mở và thương mại (hoặc giữa các công cụ), lựa chọn và tùy chỉnh công cụ số tối ưu để giải quyết vấn đề.',
      ],
    },
  },
  {
    id: '5.3',
    domainId: '5',
    name: 'Sử dụng sáng tạo công nghệ số',
    summary:
      'Sử dụng công cụ và công nghệ số để tạo ra tri thức cũng như các quy trình và sản phẩm đổi mới; tham gia xử lý nhận thức giải quyết vấn đề.',
    pedagogicalSuggestions: {
      CB1: ['Dùng công cụ số đơn giản để tạo sản phẩm học tập mới mẻ.'],
      CB2: ['Cùng bạn tạo sản phẩm tri thức chung như bài viết bách khoa nhỏ hoặc video giải thích kiến thức.'],
      TC1: ['Xây dựng sản phẩm số sáng tạo từ kiến thức liên môn.'],
      TC2: ['Sử dụng bảng trắng cộng tác (Padlet, Miro) động não giải quyết bài toán thực tế.'],
      NC1: [
        'Tổ chức quy trình sáng tạo sản phẩm số đổi mới (CSDL, website, thuật ngữ số, dự án mã nguồn mở, mô hình hóa) giải quyết các vấn đề thực tiễn.',
      ],
    },
  },
  {
    id: '5.4',
    domainId: '5',
    name: 'Xác định các vấn đề cần cải thiện về năng lực số',
    summary:
      'Hiểu những mặt còn thiếu trong năng lực số của bản thân để cải thiện hoặc cập nhật; hỗ trợ người khác phát triển NLS.',
    pedagogicalSuggestions: {
      CB1: ['Tham gia hoạt động "Đôi bạn cùng tiến" hỗ trợ nhau thao tác công cụ số cơ bản.'],
      CB2: ['Hoàn thành phiếu tự đánh giá đơn giản về kỹ năng sử dụng phần mềm của bản thân.'],
      TC1: ['Tự đánh giá trong hồ sơ học tập số và nêu rõ kỹ năng muốn rèn luyện thêm.'],
      TC2: ['Thực hành tìm giải pháp từ nhiều nguồn (Help, tra cứu, hỏi bạn) và lập danh sách kênh hỗ trợ kỹ thuật.'],
      NC1: [
        'Chứng minh điểm mạnh/yếu về NLS của bản thân qua sản phẩm thực tế, hỗ trợ bạn học phát triển NLS và đề xuất khóa học/tài nguyên tự cập nhật công nghệ.',
      ],
    },
  },
  {
    id: '6.1',
    domainId: '6',
    name: 'Hiểu biết về trí tuệ nhân tạo (trong đó có Gen AI)',
    summary:
      'Hiểu các khái niệm, nguyên tắc hoạt động cơ bản của AI và cách các hệ thống AI xử lý dữ liệu trong các ứng dụng cụ thể.',
    pedagogicalSuggestions: {
      CB1: ['(Ở mức CB1 trong Phụ lục 1 Thông tư 02 chưa đặt chỉ báo riêng ở mục 6.1; tập trung làm quen nhận diện ở mục 6.2 và 6.3).'],
      CB2: ['Nhận diện khái niệm cơ bản và nhớ lại các ứng dụng AI quen thuộc hàng ngày.'],
      TC1: ['Giải thích nguyên tắc hoạt động cơ bản và thuật ngữ liên quan đến AI.'],
      TC2: ['Áp dụng nguyên tắc cơ bản của AI giải quyết vấn đề đơn giản và thao tác trên công cụ AI.'],
      NC1: ['Phân tích cách AI hoạt động trong ứng dụng cụ thể (học máy, nhận dạng, trợ lý ảo, Gen AI) và so sánh cách các hệ thống AI xử lý dữ liệu.'],
    },
  },
  {
    id: '6.2',
    domainId: '6',
    name: 'Sử dụng trí tuệ nhân tạo có đạo đức và trách nhiệm',
    summary:
      'Áp dụng, điều chỉnh các công cụ và hệ thống AI phù hợp nhu cầu; đánh giá và giảm thiểu rủi ro đạo đức, pháp lý và bảo mật thông tin.',
    pedagogicalSuggestions: {
      CB1: ['Nhận diện công cụ AI đơn giản, thao tác cơ bản và bước đầu nhận thức đạo đức khi sử dụng.'],
      CB2: ['Dùng công cụ AI giải quyết bài tập đơn giản và tuân thủ quy định cơ bản.'],
      TC1: ['Thực hành sử dụng AI trong dự án nhỏ và xem xét không vi phạm quyền riêng tư, bảo mật dữ liệu.'],
      TC2: ['Tối ưu hóa sử dụng công cụ AI trong dự án nhỏ và bảo vệ dữ liệu cá nhân.'],
      NC1: ['Phát triển/tùy chỉnh ứng dụng AI giải quyết vấn đề cụ thể, đồng thời đánh giá và giảm thiểu rủi ro đạo đức, bản quyền và pháp lý khi sử dụng AI.'],
    },
  },
  {
    id: '6.3',
    domainId: '6',
    name: 'Đánh giá các công cụ AI',
    summary:
      'Đánh giá độ chính xác, độ tin cậy, hiệu quả và tác động của các hệ thống và kết quả từ công cụ AI.',
    pedagogicalSuggestions: {
      CB1: ['Nhận diện vật dụng/trò chơi thông minh có dùng AI và nhớ rằng không phải mọi thông tin từ máy móc đều đúng.'],
      CB2: ['Nhận diện yếu tố cần đánh giá và mô tả chức năng chính của hệ thống AI.'],
      TC1: ['Giải thích cách hoạt động và tóm tắt đặc điểm, ứng dụng của hệ thống AI đơn giản.'],
      TC2: ['Phân tích hiệu quả và so sánh hiệu suất giữa các hệ thống AI khác nhau.'],
      NC1: ['Đánh giá độ chính xác, độ tin cậy của hệ thống AI và xem xét kết quả để nhận xét hiệu quả của hệ thống AI.'],
    },
  },
];

type RawLevelMap = Partial<Record<NlsLevelCode, Record<string, string>>>;

interface RawIndicatorGroup {
  subId: string;
  domainId: string;
  levels: RawLevelMap;
}

// Dữ liệu nguyên văn từ Phụ lục 1: Bảng mã chỉ báo năng lực số (Thông tư 02/2025/TT-BGDĐT & Tài liệu tập huấn 2025 tr.131-146)
const RAW_INDICATOR_GROUPS: RawIndicatorGroup[] = [
  {
    subId: '1.1',
    domainId: '1',
    levels: {
      CB1: {
        a: 'Xác định được nhu cầu thông tin, tìm kiếm dữ liệu, thông tin và nội dung thông qua tìm kiếm đơn giản trong môi trường số.',
        b: 'Tìm được cách truy cập những dữ liệu, thông tin và nội dung này cũng như điều hướng giữa chúng; xác định được các chiến lược tìm kiếm đơn giản.',
      },
      CB2: {
        a: 'Xác định được nhu cầu thông tin.',
        b: 'Tìm được dữ liệu, thông tin và nội dung thông qua tìm kiếm đơn giản trong môi trường số.',
        c: 'Tìm được cách truy cập những dữ liệu, thông tin và nội dung này cũng như điều hướng giữa chúng.',
        d: 'Xác định được các chiến lược tìm kiếm đơn giản.',
      },
      TC1: {
        a: 'Giải thích được nhu cầu thông tin.',
        b: 'Thực hiện được rõ ràng và theo quy trình các tìm kiếm để tìm dữ liệu, thông tin và nội dung trong môi trường số.',
        c: 'Giải thích được cách truy cập và điều hướng các kết quả tìm kiếm.',
        d: 'Giải thích được rõ ràng và theo quy trình chiến lược tìm kiếm.',
      },
      TC2: {
        a: 'Minh họa được nhu cầu thông tin.',
        b: 'Tổ chức được tìm kiếm dữ liệu, thông tin và nội dung trong môi trường số.',
        c: 'Mô tả được cách truy cập những dữ liệu, thông tin và nội dung này cũng như điều hướng giữa chúng.',
        d: 'Tổ chức được các chiến lược tìm kiếm.',
      },
      NC1: {
        a: 'Đáp ứng được nhu cầu thông tin.',
        b: 'Áp dụng được kỹ thuật tìm kiếm để lấy được dữ liệu, thông tin và nội dung trong môi trường số.',
        c: 'Chỉ cho người khác cách truy cập những dữ liệu, thông tin và nội dung này cũng như điều hướng giữa chúng.',
        d: 'Tự đề xuất được chiến lược tìm kiếm.',
      },
    },
  },
  {
    subId: '1.2',
    domainId: '1',
    levels: {
      CB1: {
        a: 'Phát hiện được độ tin cậy và độ chính xác của các nguồn chung của dữ liệu, thông tin và nội dung số.',
      },
      CB2: {
        a: 'Phát hiện được độ tin cậy và độ chính xác của các nguồn chung của dữ liệu, thông tin và nội dung số.',
      },
      TC1: {
        a: 'Thực hiện phân tích, so sánh, đánh giá được độ tin cậy và độ chính xác của các nguồn dữ liệu, thông tin và nội dung số đã được tổ chức rõ ràng.',
        b: 'Thực hiện phân tích, diễn giải và đánh giá được dữ liệu, thông tin và nội dung số được xác định rõ ràng.',
      },
      TC2: {
        a: 'Thực hiện phân tích, so sánh và đánh giá được các nguồn dữ liệu, thông tin và nội dung số.',
        b: 'Thực hiện phân tích, diễn giải và đánh giá được dữ liệu, thông tin và nội dung số.',
      },
      NC1: {
        a: 'Thực hiện đánh giá được độ tin cậy và độ xác thực của các nguồn dữ liệu, thông tin và nội dung số.',
        b: 'Tiến hành đánh giá được các dữ liệu, thông tin và nội dung số khác nhau.',
      },
    },
  },
  {
    subId: '1.3',
    domainId: '1',
    levels: {
      CB1: {
        a: 'Xác định được cách tổ chức, lưu trữ và truy xuất dữ liệu, thông tin và nội dung một cách đơn giản trong môi trường số.',
        b: 'Nhận biết được nơi để sắp xếp dữ liệu, thông tin và nội dung một cách đơn giản trong môi trường có cấu trúc.',
      },
      CB2: {
        a: 'Xác định được cách tổ chức, lưu trữ và truy xuất dữ liệu, thông tin và nội dung một cách đơn giản trong môi trường số.',
        b: 'Nhận biết được nơi để sắp xếp dữ liệu, thông tin và nội dung một cách đơn giản trong môi trường có cấu trúc.',
      },
      TC1: {
        a: 'Lựa chọn được dữ liệu, thông tin và nội dung để tổ chức, lưu trữ và truy xuất chúng một cách thường xuyên trong môi trường số.',
        b: 'Sắp xếp chúng một cách trật tự trong một môi trường có cấu trúc.',
      },
      TC2: {
        a: 'Sắp xếp được thông tin, dữ liệu, nội dung để dễ dàng lưu trữ và truy xuất.',
        b: 'Tổ chức được thông tin, dữ liệu và nội dung trong một môi trường có cấu trúc.',
      },
      NC1: {
        a: 'Thao tác được thông tin, dữ liệu và nội dung để tổ chức, lưu trữ và truy xuất dễ dàng hơn.',
        b: 'Triển khai được việc tổ chức và sắp xếp dữ liệu, thông tin và nội dung trong môi trường có cấu trúc.',
      },
    },
  },
  {
    subId: '2.1',
    domainId: '2',
    levels: {
      CB1: {
        a: 'Lựa chọn được các công nghệ số đơn giản để tương tác.',
        b: 'Xác định được các phương tiện giao tiếp đơn giản thích hợp cho một bối cảnh cụ thể.',
      },
      CB2: {
        a: 'Lựa chọn được các công nghệ số đơn giản để tương tác.',
        b: 'Xác định được các phương tiện giao tiếp đơn giản thích hợp cho một bối cảnh cụ thể.',
      },
      TC1: {
        a: 'Thực hiện được các tương tác được xác định rõ ràng và thường xuyên với các công nghệ số.',
        b: 'Lựa chọn được các phương tiện giao tiếp số phù hợp, được xác định rõ ràng cho phù hợp với bối cảnh nhất định.',
      },
      TC2: {
        a: 'Lựa chọn được nhiều công nghệ số để tương tác.',
        b: 'Lựa chọn được nhiều phương tiện truyền thông số cho phù hợp với bối cảnh nhất định.',
      },
      NC1: {
        a: 'Sử dụng được nhiều công nghệ số để tương tác.',
        b: 'Cho người khác thấy phương tiện giao tiếp số phù hợp nhất cho một bối cảnh cụ thể.',
      },
    },
  },
  {
    subId: '2.2',
    domainId: '2',
    levels: {
      CB1: {
        a: 'Nhận biết được các công nghệ số đơn giản, phù hợp để chia sẻ dữ liệu, thông tin và nội dung kỹ thuật số.',
        b: 'Nhận biết được phương pháp trích dẫn và ghi nguồn cơ bản.',
      },
      CB2: {
        a: 'Nhận biết được các công nghệ số đơn giản, phù hợp để chia sẻ dữ liệu, thông tin và nội dung kỹ thuật số.',
        b: 'Xác định được phương pháp trích dẫn và ghi nguồn cơ bản.',
      },
      TC1: {
        a: 'Lựa chọn các công nghệ số phù hợp được xác định rõ để trao đổi dữ liệu, thông tin và nội dung số.',
        b: 'Giải thích cách thức hoạt động như một trung gian để chia sẻ thông tin và nội dung thông qua các công nghệ kỹ thuật số được xác định rõ ràng và thường xuyên.',
        c: 'Minh họa rõ ràng và thường xuyên các phương pháp tham chiếu và ghi chú nguồn.',
      },
      TC2: {
        a: 'Vận dụng được các công nghệ số phù hợp để chia sẻ dữ liệu, thông tin và nội dung số.',
        b: 'Giải thích được cách đóng vai trò trung gian để chia sẻ thông tin và nội dung thông qua công nghệ số.',
        c: 'Áp dụng được các phương pháp tham chiếu và ghi chú nguồn.',
      },
      NC1: {
        a: 'Chia sẻ dữ liệu, thông tin và nội dung số thông qua nhiều công cụ số phù hợp.',
        b: 'Hướng dẫn người khác cách đóng vai trò trung gian để chia sẻ thông tin và nội dung thông qua công nghệ số.',
        c: 'Áp dụng được nhiều phương pháp tham chiếu và ghi nguồn khác nhau.',
      },
    },
  },
  {
    subId: '2.3',
    domainId: '2',
    levels: {
      CB1: {
        a: 'Xác định được các dịch vụ số đơn giản để có thể tham gia vào xã hội.',
        b: 'Nhận biết được các công nghệ số đơn giản, phù hợp để nâng cao năng lực cho bản thân và tham gia vào xã hội với tư cách là một công dân.',
      },
      CB2: {
        a: 'Xác định được các dịch vụ số đơn giản để có thể tham gia vào xã hội.',
        b: 'Nhận biết được các công nghệ số đơn giản, phù hợp để nâng cao năng lực cho bản thân và tham gia vào xã hội với tư cách là một công dân.',
      },
      TC1: {
        a: 'Lựa chọn được các dịch vụ số được xác định rõ ràng và phổ biến để tham gia vào xã hội.',
        b: 'Xác định được các công nghệ số rõ ràng và thích hợp để tự mình trang bị và tham gia vào xã hội như một công dân.',
      },
      TC2: {
        a: 'Lựa chọn được các dịch vụ số để tham gia vào xã hội.',
        b: 'Thảo luận về các công nghệ số phù hợp để nâng cao năng lực của bản thân và tham gia vào xã hội với tư cách là một công dân.',
      },
      NC1: {
        a: 'Đề xuất được các dịch vụ số khác nhau để tham gia vào xã hội.',
        b: 'Sử dụng được các công nghệ số thích hợp để tự mình trang bị và tham gia vào xã hội như một công dân.',
      },
    },
  },
  {
    subId: '2.4',
    domainId: '2',
    levels: {
      CB1: {
        a: 'Chọn được những công cụ và công nghệ số đơn giản cho các quá trình cộng tác.',
      },
      CB2: {
        a: 'Chọn được những công cụ và công nghệ số đơn giản cho các quá trình cộng tác.',
      },
      TC1: {
        a: 'Lựa chọn được các công cụ và công nghệ số được xác định rõ ràng và thường xuyên cho các quá trình hợp tác.',
      },
      TC2: {
        a: 'Lựa chọn được các công cụ và công nghệ số cho các quá trình hợp tác.',
      },
      NC1: {
        a: 'Đề xuất được các công cụ và công nghệ số khác nhau cho các quá trình hợp tác.',
      },
    },
  },
  {
    subId: '2.5',
    domainId: '2',
    levels: {
      CB1: {
        a: 'Phân biệt được các chuẩn mực hành vi đơn giản và biết cách sử dụng công nghệ số và tương tác trong môi trường số.',
        b: 'Chọn được các phương thức và chiến lược giao tiếp đơn giản phù hợp trong môi trường số.',
        c: 'Phân biệt các khía cạnh đơn giản của sự đa dạng về văn hóa và thế hệ cần được tính đến trong môi trường số.',
      },
      CB2: {
        a: 'Phân biệt được các chuẩn mực hành vi đơn giản và bí quyết sử dụng công nghệ số và tương tác trong môi trường số.',
        b: 'Chọn được các phương thức và chiến lược giao tiếp đơn giản phù hợp trong môi trường số.',
        c: 'Phân biệt các khía cạnh đơn giản của sự đa dạng về văn hóa và thế hệ cần được tính đến trong môi trường số.',
      },
      TC1: {
        a: 'Làm rõ được các chuẩn mực hành vi thường xuyên và được xác định rõ ràng cũng như bí quyết khi sử dụng công nghệ số và tương tác trong môi trường số.',
        b: 'Thể hiện được các chiến lược giao tiếp thường xuyên và xác định rõ ràng phương thức giao tiếp phù hợp trong môi trường số.',
        c: 'Mô tả các khía cạnh đa dạng về văn hóa và thế hệ được xác định rõ ràng và thông thường cần xem xét trong môi trường số.',
      },
      TC2: {
        a: 'Thảo luận về các chuẩn mực hành vi và cách sử dụng công nghệ số và tương tác trong môi trường số.',
        b: 'Thảo luận các chiến lược giao tiếp phù hợp trong môi trường số.',
        c: 'Thảo luận các khía cạnh đa dạng về văn hóa và thế hệ cần xem xét trong môi trường số.',
      },
      NC1: {
        a: 'Áp dụng được các chuẩn mực hành vi và bí quyết khác nhau khi sử dụng công nghệ số và tương tác trong môi trường số.',
        b: 'Áp dụng được các chiến lược giao tiếp khác nhau trong môi trường số một cách phù hợp.',
        c: 'Áp dụng được các khía cạnh đa dạng về văn hóa và thế hệ khác nhau để xem xét trong môi trường số.',
      },
    },
  },
  {
    subId: '2.6',
    domainId: '2',
    levels: {
      CB1: {
        a: 'Xác định được danh tính số.',
        b: 'Mô tả được những cách đơn giản để bảo vệ danh tiếng trực tuyến của bản thân.',
        c: 'Nhận biết được dữ liệu đơn giản do mình tạo ra thông qua các công cụ, môi trường hoặc dịch vụ số.',
      },
      CB2: {
        a: 'Xác định được danh tính số.',
        b: 'Mô tả được những cách đơn giản để bảo vệ danh tiếng trực tuyến của bản thân.',
        c: 'Nhận biết được dữ liệu đơn giản do mình tạo ra thông qua các công cụ, môi trường hoặc dịch vụ số.',
      },
      TC1: {
        a: 'Phân biệt được một loạt các danh tính số thông thường và được xác định rõ ràng.',
        b: 'Giải thích được những cách được xác định rõ ràng và thường xuyên để bảo vệ danh tiếng trực tuyến của bản thân.',
        c: 'Mô tả dữ liệu được xác định rõ ràng mà bạn thường xuyên thu được thông qua các công cụ, môi trường hoặc dịch vụ số.',
      },
      TC2: {
        a: 'Hiển thị được nhiều danh tính số cụ thể.',
        b: 'Thảo luận những cách cụ thể để bảo vệ danh tiếng trực tuyến của bản thân.',
        c: 'Thao tác dữ liệu cá nhân tạo ra thông qua các công cụ, môi trường hoặc dịch vụ số.',
      },
      NC1: {
        a: 'Sử dụng được nhiều danh tính số khác nhau.',
        b: 'Áp dụng được các cách khác nhau để bảo vệ danh tính trực tuyến của bản thân.',
        c: 'Sử dụng được dữ liệu tạo ra thông qua công cụ, môi trường và một số dịch vụ số.',
      },
    },
  },
  {
    subId: '3.1',
    domainId: '3',
    levels: {
      CB1: {
        a: 'Xác định được các cách tạo và chỉnh sửa nội dung đơn giản ở các định dạng đơn giản.',
        b: 'Chọn được cách thể hiện bản thân thông qua việc tạo ra các nội dung số đơn giản.',
      },
      CB2: {
        a: 'Xác định được các cách tạo và chỉnh sửa nội dung đơn giản ở các định dạng đơn giản.',
        b: 'Chọn được cách thể hiện bản thân thông qua việc tạo ra các nội dung số đơn giản.',
      },
      TC1: {
        a: 'Chỉ ra được cách tạo và chỉnh sửa nội dung có khái niệm cụ thể và mang tính phổ thông bằng những định dạng rõ ràng, phổ biến.',
        b: 'Thể hiện được bản thân thông qua việc tạo ra các nội dung số thông thường và được xác định rõ ràng.',
      },
      TC2: {
        a: 'Chỉ ra được cách tạo và chỉnh sửa nội dung ở các định dạng khác nhau.',
        b: 'Thể hiện được bản thân thông qua việc tạo ra các nội dung số.',
      },
      NC1: {
        a: 'Áp dụng được các cách tạo và chỉnh sửa nội dung ở các định dạng khác nhau.',
        b: 'Chỉ ra được những cách thể hiện bản thân thông qua việc tạo ra các nội dung số.',
      },
    },
  },
  {
    subId: '3.2',
    domainId: '3',
    levels: {
      CB1: {
        a: 'Chọn được các cách sửa đổi, tinh chỉnh, cải thiện và tích hợp các mục đơn giản có nội dung và thông tin mới để tạo ra những nội dung và thông tin mới và độc đáo.',
      },
      CB2: {
        a: 'Chọn được các cách sửa đổi, tinh chỉnh, cải thiện và tích hợp các mục đơn giản có nội dung và thông tin mới để tạo ra những nội dung và thông tin mới và độc đáo.',
      },
      TC1: {
        a: 'Giải thích được các cách sửa đổi, tinh chỉnh, cải thiện và tích hợp các mục nội dung và thông tin mới được xác định rõ ràng để tạo ra những nội dung và thông tin mới và độc đáo.',
      },
      TC2: {
        a: 'Thảo luận các cách sửa đổi, tinh chỉnh, cải thiện và tích hợp nội dung và thông tin mới để tạo ra những nội dung và thông tin mới và độc đáo.',
      },
      NC1: {
        a: 'Làm việc với các mục nội dung và thông tin mới khác nhau, sửa đổi, tinh chỉnh, cải thiện và tích hợp chúng để tạo ra những mục mới và độc đáo.',
      },
    },
  },
  {
    subId: '3.3',
    domainId: '3',
    levels: {
      CB1: {
        a: 'Xác định được các quy tắc đơn giản về bản quyền và giấy phép áp dụng cho dữ liệu, thông tin và nội dung số.',
      },
      CB2: {
        a: 'Xác định được các quy tắc đơn giản về bản quyền và giấy phép áp dụng cho dữ liệu, thông tin và nội dung số.',
      },
      TC1: {
        a: 'Chỉ ra được các quy tắc thông thường và được xác định rõ ràng về bản quyền và giấy phép áp dụng cho dữ liệu, thông tin và nội dung số.',
      },
      TC2: {
        a: 'Thảo luận các quy tắc về bản quyền và giấy phép áp dụng cho thông tin và nội dung số.',
      },
      NC1: {
        a: 'Áp dụng được các quy định khác nhau về bản quyền và giấy phép cho dữ liệu, thông tin và nội dung số.',
      },
    },
  },
  {
    subId: '3.4',
    domainId: '3',
    levels: {
      CB1: {
        a: 'Liệt kê được các hướng dẫn đơn giản để hệ thống máy tính giải quyết một vấn đề đơn giản hoặc thực hiện một nhiệm vụ đơn giản.',
      },
      CB2: {
        a: 'Liệt kê được các hướng dẫn đơn giản để hệ thống máy tính giải quyết một vấn đề đơn giản hoặc thực hiện một nhiệm vụ đơn giản.',
      },
      TC1: {
        a: 'Liệt kê được các hướng dẫn thông thường và được xác định rõ ràng cho một hệ thống máy tính để giải quyết các vấn đề thường ngày hoặc thực hiện các tác vụ thường ngày.',
      },
      TC2: {
        a: 'Liệt kê được các hướng dẫn cho một hệ thống máy tính để giải quyết một vấn đề nhất định hoặc thực hiện một nhiệm vụ cụ thể.',
      },
      NC1: {
        a: 'Tự thao tác được bằng các hướng dẫn dành cho hệ thống máy tính để giải quyết một vấn đề khác hoặc thực hiện các nhiệm vụ khác nhau.',
      },
    },
  },
  {
    subId: '4.1',
    domainId: '4',
    levels: {
      CB1: {
        a: 'Nhận biết được cách bảo vệ thiết bị và nội dung số một cách đơn giản.',
        b: 'Phân biệt được rủi ro và mối đe dọa đơn giản trong môi trường số.',
        c: 'Chọn lựa được các biện pháp an toàn và bảo mật đơn giản.',
        d: 'Nhận biết được những cách thức đơn giản để quan tâm đến mức độ tin cậy và quyền riêng tư.',
      },
      CB2: {
        a: 'Nhận biết được cách bảo vệ thiết bị và nội dung số một cách đơn giản.',
        b: 'Phân biệt được rủi ro và mối đe dọa đơn giản trong môi trường số.',
        c: 'Tuân theo được các biện pháp an toàn và bảo mật đơn giản.',
        d: 'Nhận biết được những cách thức đơn giản để quan tâm đến mức độ tin cậy và quyền riêng tư.',
      },
      TC1: {
        a: 'Chỉ ra được những cách thức cơ bản và phổ biến để bảo vệ thiết bị và nội dung số.',
        b: 'Phân biệt được những rủi ro và mối đe dọa cơ bản và phổ biến trong môi trường số.',
        c: 'Chọn lựa được các biện pháp an toàn và bảo mật rõ ràng và thường xuyên.',
        d: 'Chỉ ra được những cách thức cơ bản và phổ biến để quan tâm đến mức độ tin cậy và quyền riêng tư.',
      },
      TC2: {
        a: 'Thiết lập được những cách thức bảo vệ thiết bị và nội dung số.',
        b: 'Phân biệt được rủi ro và mối đe dọa trong môi trường số.',
        c: 'Chọn lựa được các biện pháp an toàn và bảo mật.',
        d: 'Giải thích được các cách thức để quan tâm đến mức độ tin cậy và quyền riêng tư.',
      },
      NC1: {
        a: 'Áp dụng được các cách khác nhau để bảo vệ thiết bị và nội dung số.',
        b: 'Nhận thức được sự đa dạng của các rủi ro và đe dọa trong môi trường số.',
        c: 'Áp dụng được các biện pháp an toàn và bảo mật.',
      },
    },
  },
  {
    subId: '4.2',
    domainId: '4',
    levels: {
      CB1: {
        a: 'Lựa chọn được những cách thức đơn giản để bảo vệ dữ liệu cá nhân và quyền riêng tư trong môi trường số.',
        b: 'Nhận biết được các cách sử dụng và chia sẻ thông tin định danh cá nhân một cách an toàn, có khả năng bảo vệ bản thân và người khác.',
        c: 'Nhận diện được các tuyên bố cơ bản trong chính sách quyền riêng tư về cách sử dụng dữ liệu cá nhân trong dịch vụ số.',
      },
      CB2: {
        a: 'Lựa chọn được những cách thức đơn giản để bảo vệ dữ liệu cá nhân và quyền riêng tư trong môi trường số.',
        b: 'Nhận biết được các cách sử dụng và chia sẻ thông tin định danh cá nhân một cách an toàn, có khả năng bảo vệ bản thân và người khác.',
        c: 'Nhận diện được các tuyên bố cơ bản trong chính sách quyền riêng tư về cách sử dụng dữ liệu cá nhân trong dịch vụ số.',
      },
      TC1: {
        a: 'Giải thích được các cách thức cơ bản và phổ biến để bảo vệ dữ liệu cá nhân và quyền riêng tư trong môi trường số.',
        b: 'Giải thích được các cách thức cơ bản và phổ biến để sử dụng và chia sẻ thông tin định danh cá nhân một cách an toàn.',
        c: 'Chỉ ra được các tuyên bố cơ bản và phổ biến trong chính sách quyền riêng tư về cách sử dụng dữ liệu cá nhân trong các dịch vụ số.',
      },
      TC2: {
        a: 'Thảo luận về cách bảo vệ dữ liệu cá nhân và quyền riêng tư trong môi trường số.',
        b: 'Thảo luận về cách sử dụng và chia sẻ thông tin định danh cá nhân một cách an toàn.',
        c: 'Chỉ ra được các tuyên bố trong chính sách quyền riêng tư về cách sử dụng dữ liệu cá nhân trong các dịch vụ số.',
      },
      NC1: {
        a: 'Áp dụng được các cách thức khác nhau để bảo vệ dữ liệu cá nhân và quyền riêng tư trong môi trường số.',
        b: 'Áp dụng được các cách thức đặc thù để chia sẻ dữ liệu cá nhân một cách an toàn.',
        c: 'Giải thích được các tuyên bố trong chính sách quyền riêng tư về cách sử dụng dữ liệu cá nhân trong các dịch vụ số.',
      },
    },
  },
  {
    subId: '4.3',
    domainId: '4',
    levels: {
      CB1: {
        a: 'Phân biệt được các cách thức đơn giản để tránh rủi ro và đe dọa đến sức khỏe thể chất và tinh thần khi sử dụng công nghệ số.',
        b: 'Lựa chọn được những cách thức đơn giản để bảo vệ bản thân khỏi nguy cơ trong môi trường số.',
        c: 'Nhận biết được những công nghệ số đơn giản cho tăng cường thịnh vượng xã hội và sự hòa hợp trong xã hội.',
      },
      CB2: {
        a: 'Phân biệt được các cách thức đơn giản để tránh rủi ro và đe dọa đến sức khỏe thể chất và tinh thần khi sử dụng công nghệ số.',
        b: 'Lựa chọn được những cách thức đơn giản để bảo vệ bản thân khỏi nguy cơ trong môi trường số.',
        c: 'Nhận biết được những công nghệ số đơn giản cho tăng cường thịnh vượng xã hội và sự hòa hợp trong xã hội.',
      },
      TC1: {
        a: 'Giải thích được những cách thức cơ bản và phổ biến để tránh rủi ro và đe dọa đối với sức khỏe thể chất và tinh thần khi sử dụng công nghệ số.',
        b: 'Lựa chọn được những cách thức cơ bản và phổ biến để bảo vệ bản thân khỏi nguy cơ trong môi trường số.',
        c: 'Chỉ ra được những công nghệ số cơ bản và phổ biến giúp tăng cường thịnh vượng xã hội và sự hòa hợp trong xã hội.',
      },
      TC2: {
        a: 'Giải thích được những cách thức để tránh những sự đe dọa liên quan đến việc sử dụng công nghệ số đối với sức khỏe thể chất và tinh thần.',
        b: 'Lựa chọn được cách thức bảo vệ bản thân và người khác khỏi nguy cơ trong môi trường số.',
        c: 'Thảo luận về những công nghệ số giúp tăng cường thịnh vượng xã hội và sự hòa hợp trong xã hội.',
      },
      NC1: {
        a: 'Trình bày được các cách thức khác nhau để tránh rủi ro và đe dọa đến sức khỏe thể chất và tinh thần khi sử dụng công nghệ số.',
        b: 'Áp dụng được các cách thức khác nhau để bảo vệ bản thân và người khác khỏi nguy cơ trong môi trường số.',
        c: 'Trình bày được các công nghệ số khác nhau giúp tăng cường thịnh vượng xã hội và sự hòa hợp trong xã hội.',
      },
    },
  },
  {
    subId: '4.4',
    domainId: '4',
    levels: {
      CB1: {
        a: 'Nhận biết được tác động cơ bản của công nghệ số và việc sử dụng công nghệ số đối với môi trường.',
      },
      CB2: {
        a: 'Nhận biết được tác động cơ bản của công nghệ số và việc sử dụng công nghệ số đối với môi trường.',
      },
      TC1: {
        a: 'Chỉ ra được những tác động cơ bản và phổ biến của công nghệ số và việc sử dụng công nghệ số đối với môi trường.',
      },
      TC2: {
        a: 'Thảo luận về các cách thức bảo vệ môi trường khỏi tác động của công nghệ số và việc sử dụng công nghệ số.',
      },
      NC1: {
        a: 'Trình bày được các cách thức khác nhau để bảo vệ môi trường khỏi tác động của công nghệ số và việc sử dụng công nghệ số.',
      },
    },
  },
  {
    subId: '5.1',
    domainId: '5',
    levels: {
      CB1: {
        a: 'Xác định được các vấn đề kỹ thuật đơn giản khi vận hành thiết bị và sử dụng môi trường số.',
        b: 'Xác định được các giải pháp đơn giản để giải quyết chúng.',
      },
      CB2: {
        a: 'Xác định được các vấn đề kỹ thuật đơn giản khi vận hành thiết bị và sử dụng môi trường số.',
        b: 'Xác định được các giải pháp đơn giản để giải quyết chúng.',
      },
      TC1: {
        a: 'Chỉ ra được các vấn đề kỹ thuật thông thường và được xác định rõ ràng khi vận hành thiết bị và sử dụng môi trường số.',
        b: 'Chọn được các giải pháp được xác định rõ ràng và thông thường cho chúng.',
      },
      TC2: {
        a: 'Phân biệt được các vấn đề kỹ thuật khi vận hành thiết bị và sử dụng môi trường số.',
        b: 'Chọn được giải pháp cho chúng.',
      },
      NC1: {
        a: 'Đánh giá được các vấn đề kỹ thuật khi sử dụng môi trường số và vận hành các thiết bị số.',
        b: 'Áp dụng được các giải pháp khác nhau cho chúng.',
      },
    },
  },
  {
    subId: '5.2',
    domainId: '5',
    levels: {
      CB1: {
        a: 'Xác định được nhu cầu cá nhân.',
        b: 'Nhận ra được các công cụ số đơn giản và các giải pháp công nghệ có thể có để giải quyết những nhu cầu đó.',
        c: 'Chọn được những cách đơn giản để điều chỉnh và tùy chỉnh môi trường số theo nhu cầu cá nhân.',
      },
      CB2: {
        a: 'Xác định được nhu cầu cá nhân.',
        b: 'Nhận ra được các công cụ số đơn giản và các giải pháp công nghệ có thể có để giải quyết những nhu cầu đó.',
        c: 'Chọn được những cách đơn giản để điều chỉnh và tùy chỉnh môi trường số theo nhu cầu cá nhân.',
      },
      TC1: {
        a: 'Chỉ ra được những nhu cầu được xác định rõ ràng và thường xuyên.',
        b: 'Chọn được các công cụ số thông thường và được xác định rõ ràng cũng như các giải pháp công nghệ có thể có để giải quyết những nhu cầu đó.',
        c: 'Chọn được những cách thông thường và được xác định rõ ràng để điều chỉnh và tùy chỉnh môi trường số theo nhu cầu cá nhân.',
      },
      TC2: {
        a: 'Giải thích nhu cầu cá nhân.',
        b: 'Lựa chọn được các công cụ số và các giải pháp công nghệ có thể có để giải quyết những nhu cầu đó.',
        c: 'Chọn được cách điều chỉnh và tùy chỉnh môi trường số theo nhu cầu cá nhân.',
      },
      NC1: {
        a: 'Đánh giá được nhu cầu cá nhân.',
        b: 'Áp dụng được các công cụ số khác nhau và các giải pháp công nghệ có thể có để giải quyết những nhu cầu đó.',
        c: 'Sử dụng được các cách khác nhau để điều chỉnh và tùy chỉnh môi trường số theo nhu cầu cá nhân.',
      },
    },
  },
  {
    subId: '5.3',
    domainId: '5',
    levels: {
      CB1: {
        a: 'Xác định được các công cụ và công nghệ số đơn giản có thể được sử dụng để tạo ra kiến thức và đổi mới quy trình cũng như sản phẩm.',
        b: 'Thể hiện được sự quan tâm của cá nhân và tập thể đến quá trình xử lý nhận thức đơn giản để hiểu và giải quyết các vấn đề khái niệm đơn giản và các tình huống có vấn đề trong môi trường số.',
      },
      CB2: {
        a: 'Xác định được các công cụ và công nghệ số đơn giản có thể được sử dụng để tạo ra kiến thức và đổi mới quy trình cũng như sản phẩm.',
        b: 'Tuân theo quy trình nhận thức đơn giản của cá nhân và tập thể để hiểu và giải quyết các vấn đề khái niệm đơn giản và các tình huống có vấn đề trong môi trường số.',
      },
      TC1: {
        a: 'Chọn được các công cụ và công nghệ số có thể được sử dụng để tạo ra kiến thức rõ ràng cũng như các quy trình và sản phẩm đổi mới được xác định rõ ràng.',
        b: 'Gắn kết được cá nhân và tập thể vào một số quá trình xử lý nhận thức để hiểu và giải quyết các vấn đề mang tính khái niệm và tình huống có vấn đề thông thường và được xác định rõ ràng trong môi trường số.',
      },
      TC2: {
        a: 'Phân biệt được các công cụ và công nghệ số có thể được sử dụng để tạo ra kiến thức và đổi mới quy trình và sản phẩm.',
        b: 'Gắn kết được cá nhân và tập thể vào quá trình xử lý nhận thức để hiểu và giải quyết các vấn đề khái niệm và tình huống có vấn đề trong môi trường số.',
      },
      NC1: {
        a: 'Áp dụng được các công cụ và công nghệ số khác nhau để tạo ra kiến thức cũng như các quy trình và sản phẩm đổi mới.',
        b: 'Áp dụng xử lý nhận thức của cá nhân và tập thể để giải quyết các vấn đề khái niệm và tình huống có vấn đề khác nhau trong môi trường số.',
      },
    },
  },
  {
    subId: '5.4',
    domainId: '5',
    levels: {
      CB1: {
        a: 'Nhận ra được NLS của tôi cần được cải thiện hoặc cập nhật ở đâu.',
        b: 'Xác định được nơi để tìm kiếm cơ hội phát triển bản thân và cập nhật sự phát triển công nghệ số.',
      },
      CB2: {
        a: 'Nhận ra được NLS của tôi cần được cải thiện hoặc cập nhật ở đâu.',
        b: 'Xác định được nơi để tìm kiếm cơ hội phát triển bản thân và cập nhật sự phát triển công nghệ số.',
      },
      TC1: {
        a: 'Giải thích được NLS của bản thân cần được cải thiện hoặc cập nhật ở đâu.',
        b: 'Chỉ ra được nơi để tìm kiếm các cơ hội được xác định rõ ràng để phát triển bản thân và cập nhật sự phát triển công nghệ số.',
      },
      TC2: {
        a: 'Thảo luận về lĩnh vực NLS của bản thân cần được cải thiện hoặc cập nhật.',
        b: 'Chỉ ra được cách hỗ trợ người khác phát triển NLS của họ.',
        c: 'Chỉ ra được nơi để tìm kiếm cơ hội phát triển bản thân và cập nhật sự phát triển công nghệ số.',
      },
      NC1: {
        a: 'Chứng minh được NLS của tôi cần được cải thiện hoặc cập nhật ở đâu.',
        b: 'Minh họa được những cách khác nhau để hỗ trợ người khác phát triển NLS của họ.',
        c: 'Đề xuất được các cơ hội khác nhau để phát triển bản thân và cập nhật sự phát triển công nghệ số.',
      },
    },
  },
  {
    subId: '6.1',
    domainId: '6',
    levels: {
      CB2: {
        a: 'Xác định được các khái niệm cơ bản của AI.',
        b: 'Nhớ lại được các ứng dụng đơn giản của AI trong cuộc sống hàng ngày.',
      },
      TC1: {
        a: 'Giải thích được nguyên tắc hoạt động cơ bản của AI.',
        b: 'Diễn giải được các thuật ngữ và khái niệm liên quan đến AI.',
      },
      TC2: {
        a: 'Áp dụng được các nguyên tắc cơ bản của AI để giải quyết vấn đề đơn giản.',
        b: 'Thực hiện được các thao tác cơ bản trên các công cụ AI.',
      },
      NC1: {
        a: 'Phân tích được cách AI hoạt động trong các ứng dụng cụ thể.',
        b: 'So sánh được các hệ thống AI khác nhau và cách chúng xử lý dữ liệu.',
      },
    },
  },
  {
    subId: '6.2',
    domainId: '6',
    levels: {
      CB1: {
        a: 'Nhận diện được các công cụ AI đơn giản.',
        b: 'Thực hiện được các thao tác cơ bản với các công cụ AI.',
        c: 'Nhận thức được cơ bản về các vấn đề đạo đức và pháp lý liên quan đến AI.',
      },
      CB2: {
        a: 'Áp dụng được các công cụ AI để giải quyết vấn đề đơn giản.',
        b: 'Tương tác được với các hệ thống AI cơ bản.',
        c: 'Tuân thủ các quy định pháp luật cơ bản khi sử dụng AI.',
      },
      TC1: {
        a: 'Sử dụng được các công cụ AI trong công việc và học tập hàng ngày.',
        b: 'Thực hành được các kỹ năng sử dụng AI thông qua các bài tập và dự án nhỏ.',
        c: 'Xem xét các khía cạnh đạo đức khi sử dụng AI, bảo đảm không vi phạm quyền riêng tư và bảo mật dữ liệu.',
      },
      TC2: {
        a: 'Tối ưu hóa việc sử dụng các công cụ AI để đạt hiệu quả cao hơn.',
        b: 'Quản lý được việc triển khai các công cụ AI trong các dự án nhỏ.',
        c: 'Bảo vệ được dữ liệu cá nhân và tuân thủ các quy định pháp luật về bảo mật thông tin khi sử dụng AI.',
      },
      NC1: {
        a: 'Phát triển được các ứng dụng AI tùy chỉnh để giải quyết các vấn đề cụ thể.',
        b: 'Điều chỉnh được các hệ thống AI để phù hợp với nhu cầu cụ thể.',
        c: 'Đánh giá và giảm thiểu được các rủi ro đạo đức và pháp lý liên quan đến việc sử dụng AI.',
      },
    },
  },
  {
    subId: '6.3',
    domainId: '6',
    levels: {
      CB1: {
        a: 'Nhận diện được một số vật dụng/trò chơi thông minh có sử dụng AI.',
        b: 'Nhớ được rằng không phải mọi thông tin từ máy móc đều đúng.',
      },
      CB2: {
        a: 'Nhận diện được các yếu tố cơ bản của hệ thống AI cần được đánh giá.',
        b: 'Mô tả được các chức năng chính của hệ thống AI.',
      },
      TC1: {
        a: 'Giải thích được cách thức hoạt động của các hệ thống AI đơn giản.',
        b: 'Tóm tắt được các đặc điểm và ứng dụng của hệ thống AI.',
      },
      TC2: {
        a: 'Phân tích được hiệu quả của hệ thống AI trong việc giải quyết các vấn đề cụ thể.',
        b: 'So sánh được hiệu suất của các hệ thống AI khác nhau.',
      },
      NC1: {
        a: 'Đánh giá được độ chính xác và tin cậy của các hệ thống AI.',
        b: 'Xem xét được các kết quả và đưa ra nhận xét về hiệu quả của hệ thống AI.',
      },
    },
  },
];

export const NLS_INDICATORS: NlsIndicator[] = (() => {
  const list: NlsIndicator[] = [];
  const levels: NlsLevelCode[] = ['CB1', 'CB2', 'TC1', 'TC2', 'NC1'];
  for (const group of RAW_INDICATOR_GROUPS) {
    for (const lvl of levels) {
      const letterMap = group.levels[lvl];
      if (!letterMap) continue;
      for (const [letter, description] of Object.entries(letterMap)) {
        list.push({
          code: `${group.subId}.${lvl}${letter}`,
          domainId: group.domainId,
          subCompetencyId: group.subId,
          level: lvl,
          letter,
          description,
        });
      }
    }
  }
  return list;
})();

export const NLS_INDICATOR_MAP: Map<string, NlsIndicator> = new Map(
  NLS_INDICATORS.map((item) => [item.code, item])
);

export function normalizeNlsCode(raw: string): string {
  // Normalize spaces around dots e.g. "1.1. NC1a" -> "1.1.NC1a", "5.2 NC1b" -> "5.2.NC1b"
  const trimmed = raw.trim().replace(/\s+/g, '');
  const match = /^(\d\.\d)\.?((?:CB1|CB2|TC1|TC2|NC1)[a-d])$/i.exec(trimmed);
  if (!match) return trimmed;
  const subId = match[1];
  const suffix = match[2];
  const levelMatch = /^(CB1|CB2|TC1|TC2|NC1)([a-d])$/i.exec(suffix);
  if (!levelMatch) return trimmed;
  return `${subId}.${levelMatch[1].toUpperCase()}${levelMatch[2].toLowerCase()}`;
}

export function isValidNlsCode(code: string, requiredLevel?: NlsLevelCode): boolean {
  const normalized = normalizeNlsCode(code);
  const found = NLS_INDICATOR_MAP.get(normalized);
  if (!found) return false;
  if (requiredLevel && found.level !== requiredLevel) return false;
  return true;
}

export function getIndicatorByCode(code: string): NlsIndicator | undefined {
  return NLS_INDICATOR_MAP.get(normalizeNlsCode(code));
}

export function getIndicatorsForLevel(level: NlsLevelCode): NlsIndicator[] {
  return NLS_INDICATORS.filter((item) => item.level === level);
}

export function getIndicatorsForGrade(grade: number): NlsIndicator[] {
  return getIndicatorsForLevel(getNlsLevelForGrade(grade));
}

export function buildNlsDictionaryPromptForLevel(level: NlsLevelCode): string {
  const levelMeta = NLS_LEVEL_META[level];
  const indicators = getIndicatorsForLevel(level);
  const lines: string[] = [
    `BẬC NĂNG LỰC SỐ ÁP DỤNG: ${levelMeta.code} (${levelMeta.name} — dành cho ${levelMeta.gradesLabel})`,
    `Bối cảnh nhiệm vụ: ${levelMeta.situationComplexity} | Mức độ tự chủ: ${levelMeta.autonomyLevel}`,
    'DANH SÁCH MÃ CHỈ BÁO NĂNG LỰC SỐ HỢP LỆ DUY NHẤT (Phụ lục 1 - Thông tư 02/2025/TT-BGDĐT):',
  ];
  for (const domain of NLS_DOMAINS) {
    lines.push(`\nMiền ${domain.roman}. ${domain.name}:`);
    const subs = NLS_SUBCOMPETENCIES.filter((s) => s.domainId === domain.id);
    for (const sub of subs) {
      const subInds = indicators.filter((i) => i.subCompetencyId === sub.id);
      if (subInds.length === 0) continue;
      lines.push(`  [${sub.id}] ${sub.name}`);
      for (const ind of subInds) {
        lines.push(`    - ${ind.code}: ${ind.description}`);
      }
    }
  }
  return lines.join('\n');
}
