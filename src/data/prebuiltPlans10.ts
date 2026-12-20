import { getIndicatorByCode, isValidNlsCode, normalizeNlsCode } from './nlsCatalog.ts';
import {
  formatSgkLessonContentText,
  type SgkLessonEntry,
} from './sgk10KnttData.ts';
import {
  ALL_SGK_LESSONS,
  getSgkLessonsForGrade,
  type LoadedSgkGrade,
} from './sgkCatalog.ts';
import type {
  GeneratedLessonPlan,
  LessonActivity,
  LessonPlanInput,
  NlsAnalysisRow,
  NlsObjectiveItem,
  PeriodPlan,
  TeachingMode,
} from '../types/lessonPlan.ts';

function getTrackLabel(track: SgkLessonEntry['track']): string {
  if (track === 'ICT') return 'Định hướng Tin học ứng dụng (ICT)';
  if (track === 'CS') return 'Định hướng Khoa học máy tính (CS)';
  return 'Phần chung (bắt buộc cho cả ICT & CS)';
}

function getLessonTrackTag(lesson: SgkLessonEntry): string {
  if (lesson.grade === 10) return '';
  if (lesson.sgkDocId === 'sgk-tin-11-cs-kntt' || lesson.sgkDocId === 'sgk-tin-12-cs-kntt') {
    return 'CS';
  }
  return 'ICT';
}

function getLessonTrackLongName(lesson: SgkLessonEntry): string {
  if (lesson.grade === 10) return '';
  if (lesson.sgkDocId === 'sgk-tin-11-cs-kntt' || lesson.sgkDocId === 'sgk-tin-12-cs-kntt') {
    return ' (Định hướng Khoa học máy tính)';
  }
  return ' (Định hướng Tin học ứng dụng)';
}

function getTeachingModeLabel(mode: TeachingMode): string {
  if (mode === 'theory') return 'Lý thuyết';
  if (mode === 'practice') return 'Thực hành';
  return 'Kết hợp Lý thuyết + Thực hành';
}

function buildInformaticsCompetencies(
  lesson: SgkLessonEntry
): GeneratedLessonPlan['objectives']['competencies']['informatics'] {
  const result: GeneratedLessonPlan['objectives']['competencies']['informatics'] = [];
  const mainObjective = lesson.objectives[0] ?? lesson.title;

  if (lesson.grade === 12) {
    if (lesson.topicNumber === 1) {
      result.push(
        {
          componentCode: 'NLc',
          componentName: 'Giải quyết vấn đề với sự hỗ trợ của công nghệ thông tin và truyền thông',
          description: `Hiểu nguyên lý, đặc trưng và ứng dụng thực tiễn của Trí tuệ nhân tạo (AI) trong bài "${lesson.title}". ${mainObjective}`,
        },
        {
          componentCode: 'NLb',
          componentName: 'Ứng xử phù hợp trong môi trường số',
          description: 'Nhận diện các cảnh báo đạo đức, quyền riêng tư và sử dụng công cụ AI có trách nhiệm, kiểm chứng thông tin.',
        }
      );
      return result;
    }
    if (lesson.topicNumber === 2) {
      result.push(
        {
          componentCode: 'NLa',
          componentName: 'Sử dụng và quản lí các phương tiện công nghệ thông tin và truyền thông',
          description: `Hiểu và thực hành thiết lập thiết bị mạng, giao thức TCP/IP và chia sẻ tài nguyên an toàn trong mạng LAN (${lesson.shortCode}).`,
        },
        {
          componentCode: 'NLe',
          componentName: 'Hợp tác trong môi trường số',
          description: 'Chia sẻ tệp, thư mục và máy in đúng phân quyền để hỗ trợ làm việc nhóm hiệu quả.',
        }
      );
      return result;
    }
    if (lesson.topicNumber === 3) {
      result.push(
        {
          componentCode: 'NLb',
          componentName: 'Ứng xử phù hợp trong môi trường số',
          description: 'Phân tích ưu/nhược điểm giao tiếp mạng và giữ gìn tính nhân văn (Tôn trọng, Lịch sự, Thấu hiểu, Hỗ trợ) theo QĐ 874/QĐ-BTTTT.',
        },
        {
          componentCode: 'NLe',
          componentName: 'Hợp tác trong môi trường số',
          description: 'Xây dựng quy ước giao tiếp tích cực, văn minh trong nhóm học tập trực tuyến.',
        }
      );
      return result;
    }
    if (lesson.topicNumber === 4) {
      result.push(
        {
          componentCode: 'NLc',
          componentName: 'Giải quyết vấn đề với sự hỗ trợ của công nghệ thông tin và truyền thông',
          description: `Vận dụng cú pháp HTML và CSS để cấu trúc, định dạng và thiết kế trang web hoàn chỉnh trong bài "${lesson.title}".`,
        },
        {
          componentCode: 'NLd',
          componentName: 'Ứng dụng công nghệ thông tin và truyền thông trong học và tự học',
          description: 'Chủ động tra cứu, thử nghiệm mã nguồn và tự sửa lỗi hiển thị trên trình duyệt.',
        }
      );
      return result;
    }
    if (lesson.topicNumber === 5) {
      result.push(
        {
          componentCode: 'NLb',
          componentName: 'Ứng xử phù hợp trong môi trường số',
          description: 'Nhận thức rõ đạo đức bảo mật dữ liệu và trách nhiệm nghề nghiệp trong lĩnh vực CNTT.',
        },
        {
          componentCode: 'NLd',
          componentName: 'Ứng dụng công nghệ thông tin và truyền thông trong học và tự học',
          description: 'Chủ động tìm hiểu ngành đào tạo, nhu cầu nhân lực và tự định hướng lộ trình học tập phù hợp.',
        }
      );
      return result;
    }
    if (lesson.topicNumber === 6) {
      if (lesson.sgkDocId === 'sgk-tin-12-cs-kntt' || lesson.track === 'CS') {
        result.push(
          {
            componentCode: 'NLa',
            componentName: 'Sử dụng và quản lí các phương tiện công nghệ thông tin và truyền thông',
            description: `Hiểu chuyên sâu thiết bị chuyển mạch/định tuyến, đường truyền mạng và quy hoạch sơ bộ mạng LAN trong bài "${lesson.title}".`,
          },
          {
            componentCode: 'NLc',
            componentName: 'Giải quyết vấn đề với sự hỗ trợ của công nghệ thông tin và truyền thông',
            description: 'Phân tích nhu cầu kết nối để lựa chọn mô hình, thiết bị và dải địa chỉ IP hợp lí, an toàn.',
          }
        );
        return result;
      }
      result.push(
        {
          componentCode: 'NLa',
          componentName: 'Sử dụng và quản lí các phương tiện công nghệ thông tin và truyền thông',
          description: `Thực hành lựa chọn chuẩn kết nối (USB, HDMI, Bluetooth, Wi-Fi) và ghép nối an toàn các thiết bị số/nhà thông minh.`,
        },
        {
          componentCode: 'NLd',
          componentName: 'Ứng dụng công nghệ thông tin và truyền thông trong học và tự học',
          description: 'Chủ động khai thác và kiểm soát bảo mật cho thiết bị IoT trong học tập và gia đình.',
        }
      );
      return result;
    }
    // Topic 7: CS (Học máy, KHDL & Mô phỏng) vs ICT (Google Sites)
    if (lesson.sgkDocId === 'sgk-tin-12-cs-kntt' || lesson.track === 'CS') {
      result.push(
        {
          componentCode: 'NLc',
          componentName: 'Giải quyết vấn đề với sự hỗ trợ của công nghệ thông tin và truyền thông',
          description: `Hiểu nguyên lí Học máy, Khoa học dữ liệu hoặc mô phỏng máy tính để khai thác tri thức và giải quyết vấn đề trong bài "${lesson.title}".`,
        },
        {
          componentCode: 'NLd',
          componentName: 'Ứng dụng công nghệ thông tin và truyền thông trong học và tự học',
          description: 'Chủ động sử dụng công cụ số (bảng tính, Python, phần mềm mô phỏng) để phân tích dữ liệu và tự khám phá liên môn.',
        }
      );
      return result;
    }
    result.push(
      {
        componentCode: 'NLc',
        componentName: 'Giải quyết vấn đề với sự hỗ trợ của công nghệ thông tin và truyền thông',
        description: `Thiết kế, tích hợp nội dung đa phương tiện, điều hướng và biểu mẫu trên Google Sites trong bài "${lesson.title}".`,
      },
      {
        componentCode: 'NLe',
        componentName: 'Hợp tác trong môi trường số',
        description: 'Cộng tác nhóm xây dựng, rà soát bản quyền và xuất bản website chia sẻ thông tin hiệu quả.',
      }
    );
    return result;
  }

  if (lesson.grade === 11) {
    if (lesson.topicNumber === 1) {
      result.push(
        {
          componentCode: 'NLa',
          componentName: 'Sử dụng và quản lí các phương tiện công nghệ thông tin và truyền thông',
          description: `Hiểu và vận hành hiệu quả hệ điều hành, phần cứng và thiết bị số trong bài "${lesson.title}". ${mainObjective}`,
        },
        {
          componentCode: 'NLd',
          componentName: 'Ứng dụng công nghệ thông tin và truyền thông trong học và tự học',
          description: 'Chủ động lựa chọn phần mềm, tối ưu thiết bị và khắc phục sự cố cơ bản phục vụ học tập.',
        }
      );
      return result;
    }
    if (lesson.topicNumber === 2) {
      result.push(
        {
          componentCode: 'NLd',
          componentName: 'Ứng dụng công nghệ thông tin và truyền thông trong học và tự học',
          description: 'Khai thác lưu trữ đám mây, tìm kiếm nâng cao và email/MXH để tổ chức tài liệu và tự học hiệu quả.',
        },
        {
          componentCode: 'NLe',
          componentName: 'Hợp tác trong môi trường số',
          description: 'Chia sẻ tài nguyên số đúng phân quyền và trao đổi thông tin rõ ràng, chuyên nghiệp.',
        }
      );
      return result;
    }
    if (lesson.topicNumber === 3) {
      result.push(
        {
          componentCode: 'NLb',
          componentName: 'Ứng xử phù hợp trong môi trường số',
          description: 'Nhận diện lừa đảo trực tuyến, bảo vệ thông tin cá nhân và thực hiện đúng QĐ 874/QĐ-BTTTT.',
        },
        {
          componentCode: 'NLe',
          componentName: 'Hợp tác trong môi trường số',
          description: 'Xây dựng môi trường giao tiếp nhóm lớp an toàn, văn minh và có trách nhiệm.',
        }
      );
      return result;
    }
    if (lesson.topicNumber === 4) {
      result.push(
        {
          componentCode: 'NLc',
          componentName: 'Giải quyết vấn đề với sự hỗ trợ của công nghệ thông tin và truyền thông',
          description: `Phân tích, thiết kế, tạo lập và truy vấn dữ liệu có cấu trúc trong bài "${lesson.title}"${lesson.softwareTools.length ? ` với ${lesson.softwareTools[0]}` : ''}.`,
        },
        {
          componentCode: 'NLa',
          componentName: 'Sử dụng và quản lí các phương tiện công nghệ thông tin và truyền thông',
          description: 'Quản lí, bảo mật và sao lưu an toàn cơ sở dữ liệu phục vụ quản lí thực tế.',
        }
      );
      return result;
    }
    if (lesson.topicNumber === 6) {
      if (lesson.sgkDocId === 'sgk-tin-11-cs-kntt' || lesson.track === 'CS') {
        result.push(
          {
            componentCode: 'NLc',
            componentName: 'Giải quyết vấn đề với sự hỗ trợ của công nghệ thông tin và truyền thông',
            description: `Vận dụng tư duy thuật toán, cấu trúc mảng, độ phức tạp và thiết kế chương trình mô đun/thư viện trong bài "${lesson.title}".`,
          },
          {
            componentCode: 'NLd',
            componentName: 'Ứng dụng công nghệ thông tin và truyền thông trong học và tự học',
            description: 'Chủ động kiểm thử, đánh giá hiệu năng và tối ưu chương trình bằng Python.',
          }
        );
        return result;
      }
      result.push(
        {
          componentCode: 'NLc',
          componentName: 'Giải quyết vấn đề với sự hỗ trợ của công nghệ thông tin và truyền thông',
          description: `Phân tích, thiết kế, tạo lập và truy vấn dữ liệu có cấu trúc trong bài "${lesson.title}"${lesson.softwareTools.length ? ` với ${lesson.softwareTools[0]}` : ''}.`,
        },
        {
          componentCode: 'NLa',
          componentName: 'Sử dụng và quản lí các phương tiện công nghệ thông tin và truyền thông',
          description: 'Quản lí, bảo mật và sao lưu an toàn cơ sở dữ liệu phục vụ quản lí thực tế.',
        }
      );
      return result;
    }
    if (lesson.topicNumber === 7) {
      result.push(
        {
          componentCode: 'NLc',
          componentName: 'Giải quyết vấn đề với sự hỗ trợ của công nghệ thông tin và truyền thông',
          description: `Thiết kế, biên tập sản phẩm ảnh/video sáng tạo bằng ${lesson.softwareTools[0] || 'GIMP / VideoPad'} đáp ứng mục tiêu truyền thông.`,
        },
        {
          componentCode: 'NLd',
          componentName: 'Ứng dụng công nghệ thông tin và truyền thông trong học và tự học',
          description: 'Chủ động học hỏi thủ thuật biên tập ảnh, âm thanh, phụ đề và tự đánh giá sản phẩm số.',
        }
      );
      return result;
    }
    // Topic 5: Hướng nghiệp DBA
    result.push(
      {
        componentCode: 'NLb',
        componentName: 'Ứng xử phù hợp trong môi trường số',
        description: 'Hiểu trách nhiệm bảo mật, đạo đức nghề nghiệp của nhà quản trị cơ sở dữ liệu.',
      },
      {
        componentCode: 'NLd',
        componentName: 'Ứng dụng công nghệ thông tin và truyền thông trong học và tự học',
        description: 'Chủ động tra cứu thông tin ngành học, tin tuyển dụng và lộ trình rèn luyện kỹ năng dữ liệu.',
      }
    );
    return result;
  }

  if (lesson.topicNumber === 1) {
    result.push({
      componentCode: 'NLa',
      componentName: 'Sử dụng và quản lí các phương tiện công nghệ thông tin và truyền thông',
      description: `Nhận diện, sử dụng đúng cách thiết bị và hệ thống số liên quan đến bài học "${lesson.title}". ${mainObjective}`,
    });
    if (lesson.track === 'CS') {
      result.push({
        componentCode: 'NLc',
        componentName: 'Giải quyết vấn đề với sự hỗ trợ của công nghệ thông tin và truyền thông',
        description:
          'Vận dụng tư duy biểu diễn nhị phân, logic hoặc số hoá dữ liệu để giải quyết các câu hỏi, bài tập nền tảng của Khoa học máy tính.',
      });
    } else {
      result.push({
        componentCode: 'NLd',
        componentName: 'Ứng dụng công nghệ thông tin và truyền thông trong học và tự học',
        description:
          'Chủ động khai thác thông tin, học liệu số và thiết bị thông minh phục vụ học tập và tự học hàng ngày.',
      });
    }
    return result;
  }

  if (lesson.topicNumber === 2) {
    result.push({
      componentCode: 'NLa',
      componentName: 'Sử dụng và quản lí các phương tiện công nghệ thông tin và truyền thông',
      description: `Hiểu và khai thác an toàn, hiệu quả các dịch vụ mạng, điện toán đám mây, IoT hoặc tài nguyên Internet trong bài "${lesson.title}".`,
    });
    result.push({
      componentCode: 'NLb',
      componentName: 'Ứng xử phù hợp trong môi trường số',
      description:
        'Nhận diện nguy cơ mất an toàn, bảo vệ dữ liệu cá nhân và tài khoản số khi học tập, giao tiếp trên không gian mạng.',
    });
    return result;
  }

  if (lesson.topicNumber === 3) {
    result.push({
      componentCode: 'NLb',
      componentName: 'Ứng xử phù hợp trong môi trường số',
      description:
        'Thực hiện đúng quy tắc ứng xử văn hoá, tôn trọng bản quyền và tuân thủ các quy định pháp luật khi sử dụng tài nguyên số và mạng xã hội.',
    });
    result.push({
      componentCode: 'NLe',
      componentName: 'Hợp tác trong môi trường số',
      description:
        'Trao đổi, phản biện văn minh các tình huống pháp lí – đạo đức số và đề xuất biện pháp chia sẻ thông tin an toàn.',
    });
    return result;
  }

  if (lesson.topicNumber === 4) {
    result.push({
      componentCode: 'NLc',
      componentName: 'Giải quyết vấn đề với sự hỗ trợ của công nghệ thông tin và truyền thông',
      description: `Lên ý tưởng và sử dụng các công cụ thiết kế đồ hoạ vector (${lesson.softwareTools[0] || 'Inkscape'}) để tạo sản phẩm số đáp ứng yêu cầu thực tế.`,
    });
    result.push({
      componentCode: 'NLa',
      componentName: 'Sử dụng và quản lí các phương tiện công nghệ thông tin và truyền thông',
      description:
        'Thao tác thành thạo giao diện, quản lí tệp đồ hoạ (.svg, .png) và phối hợp hợp lí các đối tượng hình khối, đường, văn bản.',
    });
    return result;
  }

  if (lesson.topicNumber === 5) {
    result.push({
      componentCode: 'NLc',
      componentName: 'Giải quyết vấn đề với sự hỗ trợ của công nghệ thông tin và truyền thông',
      description: `Phân tích bài toán, vận dụng kiến thức "${lesson.title}" trong Python để viết, chạy thử và kiểm thử chương trình đúng yêu cầu.`,
    });
    result.push({
      componentCode: 'NLd',
      componentName: 'Ứng dụng công nghệ thông tin và truyền thông trong học và tự học',
      description:
        'Chủ động tra cứu lỗi, đọc thông báo của môi trường lập trình và tự rèn luyện qua các bài tập thực hành mở rộng.',
    });
    return result;
  }

  // Topic 6: Hướng nghiệp
  result.push({
    componentCode: 'NLb',
    componentName: 'Ứng xử phù hợp trong môi trường số',
    description:
      'Xác định định hướng học tập, trách nhiệm nghề nghiệp và thái độ chủ động khi tìm hiểu nhóm nghề trong lĩnh vực Tin học.',
  });
  result.push({
    componentCode: 'NLd',
    componentName: 'Ứng dụng công nghệ thông tin và truyền thông trong học và tự học',
    description:
      'Tự tìm kiếm, đánh giá nguồn thông tin hướng nghiệp, chương trình đào tạo và nhu cầu nhân lực từ các kênh chính thống.',
  });
  result.push({
    componentCode: 'NLe',
    componentName: 'Hợp tác trong môi trường số',
    description:
      'Chia sẻ, trao đổi ý kiến với bạn bè và giáo viên qua các kênh số về sở thích nghề nghiệp và lộ trình phát triển bản thân.',
  });
  return result;
}

function buildValidatedDigitalCompetencies(lesson: SgkLessonEntry): {
  items: NlsObjectiveItem[];
  verifiedCodes: string[];
} {
  const seen = new Set<string>();
  const items: NlsObjectiveItem[] = [];

  for (const raw of lesson.nlsCodes) {
    const code = normalizeNlsCode(raw);
    if (seen.has(code)) continue;
    if (!isValidNlsCode(code, 'NC1')) continue;
    const indicator = getIndicatorByCode(code);
    if (!indicator) continue;
    seen.add(code);
    items.push({
      code,
      officialIndicator: indicator.description,
      manifestation:
        lesson.nlsNotes[code] ??
        lesson.nlsNotes[raw] ??
        `Vận dụng trong các hoạt động học tập bài "${lesson.title}" ở mức tự chủ hoàn toàn (NC1).`,
    });
  }

  return { items, verifiedCodes: Array.from(seen) };
}

function computeActivityTimings(periods: number): {
  durations: [number, number, number, number];
  periodLabels: [string, string, string, string];
} {
  if (periods <= 1) {
    return {
      durations: [6, 18, 14, 7],
      periodLabels: ['Tiết 1', 'Tiết 1', 'Tiết 1', 'Tiết 1'],
    };
  }
  if (periods === 2) {
    return {
      durations: [8, 37, 32, 13],
      periodLabels: ['Tiết 1', 'Tiết 1', 'Tiết 2', 'Tiết 2'],
    };
  }
  if (periods === 3) {
    return {
      durations: [10, 45, 58, 22],
      periodLabels: ['Tiết 1', 'Tiết 1–2', 'Tiết 2–3', 'Tiết 3'],
    };
  }
  const totalMinutes = periods * 45;
  const open = 12;
  const knowledge = Math.round(totalMinutes * 0.34);
  const apply = Math.round(totalMinutes * 0.16);
  const practice = Math.max(20, totalMinutes - open - knowledge - apply);
  return {
    durations: [open, knowledge, practice, apply],
    periodLabels: ['Tiết 1', 'Tiết 1–2', `Tiết 2–${periods}`, `Tiết ${periods}`],
  };
}

function buildPeriodPlans(lesson: SgkLessonEntry): PeriodPlan[] {
  if (lesson.periodOutlines && lesson.periodOutlines.length > 0) {
    return lesson.periodOutlines.map((outline) => ({
      periodNumber: outline.periodNumber,
      title: outline.title,
      focus: outline.focus,
      durationMinutes: 45,
      mainContents: outline.mainContents,
      teacherAndStudentTasks: outline.tasks,
      deliverable: outline.deliverable,
    }));
  }

  return Array.from({ length: Math.max(1, lesson.periods) }, (_, idx) => {
    const periodNumber = idx + 1;
    const isTheory = periodNumber <= lesson.ltPeriods;
    return {
      periodNumber,
      title: isTheory ? `Khám phá kiến thức ${lesson.shortCode}` : `Thực hành & luyện tập ${lesson.shortCode}`,
      focus: isTheory ? 'Lý thuyết' : 'Thực hành',
      durationMinutes: 45,
      mainContents: isTheory ? lesson.knowledgeHighlights.slice(0, 3) : lesson.practiceTasks.slice(0, 3),
      teacherAndStudentTasks: [
        isTheory
          ? 'GV dẫn dắt qua tình huống mở đầu và tổ chức HS thảo luận khám phá nội dung SGK.'
          : 'HS thao tác trực tiếp trên máy tính/phiếu học tập theo hướng dẫn, GV hỗ trợ tại chỗ.',
        'Đại diện nhóm báo cáo, cả lớp nhận xét và chốt ghi nhớ trọng tâm.',
      ],
      deliverable: isTheory
        ? 'Sơ đồ/ghi chép đầy đủ ý chính của bài học.'
        : 'Sản phẩm thực hành hoặc lời giải hoàn chỉnh.',
    };
  });
}

function buildTeachingProgress(
  lesson: SgkLessonEntry,
  verifiedCodes: string[]
): LessonActivity[] {
  const { durations, periodLabels } = computeActivityTimings(lesson.periods);
  const trackTag = getLessonTrackTag(lesson);
  const sgkRef = `SGK Tin học ${lesson.grade}${trackTag ? ` ${trackTag}` : ''} KNTT, tr.${lesson.printedPageStart}–${lesson.printedPageEnd}`;
  const isLab = lesson.thPeriods > 0;
  const toolLabel = lesson.softwareTools.length > 0 ? lesson.softwareTools.join(', ') : 'máy chiếu/SGK';

  const openCodes = verifiedCodes.slice(0, 1);
  const knowledgeCodes = verifiedCodes.slice(0, Math.min(2, verifiedCodes.length));
  const practiceCodes = verifiedCodes;
  const applyCodes = verifiedCodes.slice(-Math.min(2, verifiedCodes.length));

  const sectionsSummary = lesson.sections.map((s) => `• ${s}`).join('\n');
  const highlightsSummary = lesson.knowledgeHighlights.map((k) => `• ${k}`).join('\n');
  const practiceSummary = lesson.practiceTasks.map((t, i) => `${i + 1}. ${t}`).join('\n');

  const questionLead =
    lesson.sampleQuestions.length > 0
      ? `Câu hỏi kiểm tra nhanh: ${lesson.sampleQuestions
          .slice(0, 3)
          .map((q) => `Câu ${q.index}: ${q.prompt}`)
          .join(' | ')}`
      : 'Hoàn thành các câu hỏi củng cố cuối bài trong SGK.';

  const act1: LessonActivity = {
    index: 1,
    periodLabel: periodLabels[0],
    phaseName: 'Mở đầu',
    title: `Khởi động – Kết nối vào ${lesson.shortCode}`,
    durationMinutes: durations[0],
    objectives: [
      `Tạo hứng thú học tập và kích hoạt kiến thức nền liên quan đến "${lesson.title}".`,
      'Giúp HS nêu được vấn đề cần giải quyết của bài học.',
    ],
    nlsCodesInActivity: openCodes,
    content: lesson.warmupPrompt,
    expectedProduct: lesson.warmupProduct,
    steps: {
      giaoNhiemVu: `GV chiếu tình huống mở đầu (${sgkRef}) và nêu câu hỏi: "${lesson.warmupPrompt}" Yêu cầu HS thảo luận cặp đôi hoặc cá nhân trong 2–3 phút.`,
      thucHienNhiemVu:
        'HS đọc nhanh phần mở đầu trong SGK, trao đổi theo cặp để nêu dự đoán, liên hệ ví dụ thực tế quen thuộc và ghi ý chính ra nháp/bảng con.',
      baoCaoThaoLuan:
        'GV mời 2–3 HS trình bày quan điểm; các HS khác lắng nghe, bổ sung hoặc phản biện ngắn gọn để làm rõ vấn đề.',
      nhanXetKetLuan: `GV nhận xét, ghi nhận các ý tưởng sát thực tế và dẫn dắt vào mục tiêu bài học ("Sau bài này em sẽ...").`,
    },
  };

  const act2: LessonActivity = {
    index: 2,
    periodLabel: periodLabels[1],
    phaseName: 'Hình thành kiến thức mới',
    title: `Khám phá nội dung cốt lõi (${lesson.sections.slice(0, 2).join(' · ') || lesson.title})`,
    durationMinutes: durations[1],
    objectives: lesson.objectives.slice(0, 3),
    nlsCodesInActivity: knowledgeCodes,
    content: `Các mục chính (${sgkRef}):\n${sectionsSummary}\n\nKiến thức trọng tâm:\n${highlightsSummary}`,
    expectedProduct:
      'Bản ghi chép ngắn gọn các khái niệm/cú pháp/quy trình trọng tâm, hoàn thành hoạt động khám phá và ví dụ minh hoạ trong SGK.',
    steps: {
      giaoNhiemVu: `GV chia nhóm học tập (2–4 HS/nhóm), giao nhiệm vụ đọc hiểu các mục trong ${sgkRef} và trả lời câu hỏi khám phá. Tập trung vào: ${lesson.sections.join(', ')}.`,
      thucHienNhiemVu: isLab
        ? `HS vừa đọc nội dung SGK vừa quan sát GV thao tác mẫu hoặc thử nghiệm nhanh trên ${toolLabel}; thảo luận nhóm để rút ra kết luận, ghi chép vào vở/phiếu học tập.`
        : 'HS nghiên cứu từng mục SGK, gạch chân từ khoá chính, thảo luận nhóm để hoàn thành sơ đồ tóm tắt và ví dụ minh hoạ.',
      baoCaoThaoLuan:
        'Đại diện từng nhóm trình bày kết quả khám phá (miệng, bảng phụ hoặc chiếu màn hình); các nhóm khác đặt câu hỏi, góp ý bổ sung những trường hợp dễ nhầm lẫn.',
      nhanXetKetLuan: `GV chuẩn hoá kiến thức theo đúng nội dung SGK:\n${lesson.knowledgeHighlights
        .slice(0, 4)
        .map((k) => `- ${k}`)
        .join('\n')}`,
    },
  };

  const act3: LessonActivity = {
    index: 3,
    periodLabel: periodLabels[2],
    phaseName: 'Luyện tập',
    title: isLab
      ? `Thực hành & Luyện tập (${lesson.thPeriods} tiết trọng tâm)`
      : 'Luyện tập củng cố & giải quyết bài tập',
    durationMinutes: durations[2],
    objectives: [
      `Củng cố và rèn kĩ năng vận dụng kiến thức "${lesson.title}" thông qua câu hỏi và bài tập cụ thể.`,
      isLab
        ? `Thực hiện thành thạo các thao tác/nhiệm vụ thực hành trên ${toolLabel}.`
        : 'Giải thích, phân tích chính xác các tình huống và câu hỏi luyện tập.',
    ],
    nlsCodesInActivity: practiceCodes,
    content: `Nhiệm vụ luyện tập / thực hành chính:\n${practiceSummary}\n\n${questionLead}`,
    expectedProduct: isLab
      ? `Kết quả bài làm trả lời câu hỏi nhanh và tệp/sản phẩm thực hành hoàn chỉnh lưu đúng tên, chạy hoặc hiển thị đúng yêu cầu trên ${toolLabel}.`
      : 'Đáp án đúng cho bộ câu hỏi luyện tập và lời giải/phân tích bài tập trên phiếu học tập hoặc vở ghi.',
    steps: {
      giaoNhiemVu: `GV giao riêng phần Câu hỏi kiểm tra nhanh (${lesson.sampleQuestions.length} câu) và phần Bài tập/Thực hành (${lesson.sampleExercises.length} bài) để HS làm theo mức độ từ cơ bản đến nâng cao. Quy định rõ thời gian và tiêu chí đánh giá.`,
      thucHienNhiemVu: isLab
        ? `HS làm việc cá nhân hoặc cặp đôi trên máy tính với ${toolLabel}, lần lượt thực hiện từng nhiệm vụ, chủ động kiểm thử/chỉnh sửa lỗi nếu phát sinh. GV đi từng dãy máy quan sát và hỗ trợ kịp thời.`
        : 'HS tự làm phần câu hỏi trắc nghiệm/tự luận nhanh trước, sau đó trao đổi theo cặp hoặc nhóm để xử lí các bài tập phân tích tình huống.',
      baoCaoThaoLuan:
        'GV chọn 2–3 HS/nhóm trình bày lời giải hoặc chiếu màn hình sản phẩm thực hành; lớp cùng phân tích cách làm hay, chỉ ra lỗi thường gặp và cách khắc phục.',
      nhanXetKetLuan:
        'GV công bố gợi ý đáp án, nhận xét mức độ hoàn thành của lớp, biểu dương nhóm làm tốt và lưu ý các lỗi kĩ thuật hoặc hiểu nhầm cần tránh.',
    },
  };

  const act4: LessonActivity = {
    index: 4,
    periodLabel: periodLabels[3],
    phaseName: 'Vận dụng',
    title: 'Vận dụng thực tiễn & Mở rộng sau bài học',
    durationMinutes: durations[3],
    objectives: [
      `Vận dụng kiến thức và kĩ năng của ${lesson.shortCode} vào bài toán/tình huống gần gũi trong học tập và đời sống.`,
      'Bồi dưỡng năng lực tự học, chủ động hoàn thiện và chia sẻ sản phẩm học tập.',
    ],
    nlsCodesInActivity: applyCodes,
    content: lesson.applicationTask,
    expectedProduct:
      'Ý tưởng, bản giải pháp hoặc sản phẩm số/bài làm vận dụng nộp trực tiếp trên lớp hoặc qua hệ thống học tập của lớp.',
    steps: {
      giaoNhiemVu: `GV giao nhiệm vụ vận dụng linh hoạt (${sgkRef}): "${lesson.applicationTask}" Hướng dẫn HS có thể phác thảo nhanh tại lớp và hoàn thiện mở rộng ở nhà.`,
      thucHienNhiemVu:
        'HS xác định hướng giải quyết, phân công công việc (nếu làm theo nhóm), liên hệ kiến thức bài học và bắt đầu thực hiện bản nháp/sản phẩm ban đầu.',
      baoCaoThaoLuan:
        '1–2 nhóm/HS chia sẻ nhanh hướng tiếp cận tại lớp; GV và bạn bè góp ý để sản phẩm gọn gàng, chính xác và thiết thực hơn.',
      nhanXetKetLuan:
        'GV tổng kết bài học, dặn dò thời hạn nộp sản phẩm vận dụng (nếu giao về nhà) và gợi mở nội dung chuẩn bị cho bài học tiếp theo.',
    },
  };

  return [act1, act2, act3, act4];
}

function buildNlsAnalysisTable(
  lesson: SgkLessonEntry,
  digitalCompetencies: NlsObjectiveItem[],
  activities: LessonActivity[]
): NlsAnalysisRow[] {
  const byCode = new Map(digitalCompetencies.map((item) => [item.code, item]));

  return activities.map((act, idx) => {
    const codes = act.nlsCodesInActivity.filter((code) => byCode.has(code));
    const finalCodes =
      codes.length > 0 ? codes : digitalCompetencies.slice(0, 1).map((item) => item.code);

    const orgHint =
      idx === 0
        ? `GV nêu tình huống mở đầu bài "${lesson.title}"; HS quan sát, suy nghĩ và trao đổi nhanh.`
        : idx === 1
        ? `HS đọc SGK tr.${lesson.printedPageStart}–${lesson.printedPageEnd}, thảo luận nhóm khám phá kiến thức và ghi nhận kết luận.`
        : idx === 2
        ? `HS giải ${lesson.sampleQuestions.length} câu hỏi và thực hiện ${lesson.sampleExercises.length} bài tập/thực hành${lesson.softwareTools.length ? ` trên ${lesson.softwareTools.join(', ')}` : ''}.`
        : 'HS vận dụng kiến thức giải quyết tình huống thực tiễn, chia sẻ sản phẩm và tự rút kinh nghiệm.';

    return {
      tt: idx + 1,
      activityName: `${act.phaseName}: ${act.title}`,
      teachingOrganization: orgHint,
      nlsDeveloped: finalCodes.map((code) => ({
        code,
        manifestation:
          byCode.get(code)?.manifestation ??
          lesson.nlsNotes[code] ??
          `Thể hiện chỉ báo ${code} qua hoạt động "${act.phaseName}".`,
      })),
    };
  });
}

export function buildPrebuiltPlanForLesson(lesson: SgkLessonEntry): GeneratedLessonPlan {
  const { items: digitalCompetencies, verifiedCodes } =
    buildValidatedDigitalCompetencies(lesson);
  const teachingProgress = buildTeachingProgress(lesson, verifiedCodes);
  const periodPlans = buildPeriodPlans(lesson);
  const nlsAnalysisTable = buildNlsAnalysisTable(
    lesson,
    digitalCompetencies,
    teachingProgress
  );

  return {
    metadata: {
      lessonTitle: lesson.fullTitle,
      subject: 'Tin học',
      grade: lesson.grade,
      trackLabel: getTrackLabel(lesson.track),
      textbookSeries: lesson.textbookSeries,
      topicName: `${lesson.topicCode}. ${lesson.topicName}`,
      durationPeriods: lesson.periods,
      teachingMode: lesson.teachingMode,
      teachingModeLabel: getTeachingModeLabel(lesson.teachingMode),
      teachingStyle: 'linh-hoat',
      questionCount: lesson.sampleQuestions.length,
      exerciseCount: lesson.sampleExercises.length,
      nlsLevelCode: 'NC1',
      nlsLevelLabel: 'NC1 (Nâng cao 1 – Lớp 10, 11, 12)',
      sgkStructureDetected: ['Sau bài này em sẽ', ...lesson.sections],
    },
    objectives: {
      knowledge: [...lesson.objectives],
      competencies: {
        informatics: buildInformaticsCompetencies(lesson),
        general: [
          {
            name: 'Tự chủ và tự học',
            description: `Chủ động đọc hiểu SGK Tin học ${lesson.grade}${getLessonTrackTag(lesson) ? ` ${getLessonTrackTag(lesson)}` : ''} KNTT (tr.${lesson.printedPageStart}–${lesson.printedPageEnd}), tự rèn luyện qua câu hỏi và bài tập được giao.`,
          },
          {
            name: 'Giao tiếp và hợp tác',
            description:
              'Lắng nghe, phân công công việc hợp lí và trao đổi rõ ràng trong thảo luận cặp đôi/nhóm.',
          },
          {
            name: 'Giải quyết vấn đề và sáng tạo',
            description:
              'Phân tích tình huống mở đầu, đề xuất cách giải quyết hiệu quả và vận dụng linh hoạt vào thực tiễn.',
          },
        ],
        digitalCompetencies,
      },
      qualities: [
        {
          name: 'Chăm chỉ',
          description:
            'Kiên trì hoàn thành nhiệm vụ học tập, tích cực thực hành và chủ động sửa lỗi sai.',
        },
        {
          name: 'Trách nhiệm',
          description:
            'Có ý thức bảo quản thiết bị phòng máy, hoàn thành đúng phần việc được giao trong nhóm và tuân thủ quy định sử dụng tài nguyên số.',
        },
        {
          name: 'Trung thực',
          description:
            'Trung thực trong báo cáo kết quả học tập, ghi nguồn tham khảo khi sử dụng tư liệu và tôn trọng sản phẩm của bạn.',
        },
      ],
    },
    equipmentAndMaterials: {
      classroomAndDevices: [...lesson.equipmentDevices],
      softwareAndDigitalTools:
        lesson.softwareTools.length > 0
          ? [...lesson.softwareTools]
          : ['Trình chiếu PowerPoint/Slides hoặc bảng phấn, tài liệu số đính kèm (nếu có)'],
      teacherMaterials: [
        `SGK Tin học ${lesson.grade}${getLessonTrackLongName(lesson)} – Kết nối tri thức với cuộc sống (${lesson.shortCode}, tr.${lesson.printedPageStart}–${lesson.printedPageEnd}${
          lesson.pdfAvailable === false
            ? ', xem Mục lục tại ảnh tr.6'
            : `, ảnh tr.${lesson.pdfPageStart}–${lesson.pdfPageEnd}`
        })`,
        'Kế hoạch bài dạy, bài trình chiếu minh hoạ và phiếu học tập/câu hỏi kiểm tra nhanh',
        'Đáp án gợi ý và tiêu chí đánh giá nhanh sản phẩm học tập',
      ],
      studentMaterials: [
        `SGK Tin học ${lesson.grade}${getLessonTrackTag(lesson) ? ` ${getLessonTrackTag(lesson)}` : ''} – Kết nối tri thức với cuộc sống (${lesson.shortCode}, tr.${lesson.printedPageStart}–${lesson.printedPageEnd})`,
        'Vở ghi, bút và phiếu học tập cá nhân/nhóm',
      ],
    },
    periodPlans,
    teachingProgress,
    practiceItems: {
      questions: lesson.sampleQuestions.map((q) => ({
        ...q,
        options: q.options ? [...q.options] : undefined,
      })),
      exercises: lesson.sampleExercises.map((ex) => ({ ...ex })),
    },
    nlsAnalysisTable,
    validationReport: {
      removedInvalidCodes: [],
      verifiedCodeCount: verifiedCodes.length,
    },
  };
}

const PREBUILT_PLAN_CACHE = new Map<string, GeneratedLessonPlan>();

export function getPrebuiltPlanByLessonId(lessonId: string): GeneratedLessonPlan | undefined {
  const cached = PREBUILT_PLAN_CACHE.get(lessonId);
  if (cached) return structuredClone(cached);
  const lesson = ALL_SGK_LESSONS.find((l) => l.id === lessonId);
  if (!lesson) return undefined;
  const plan = buildPrebuiltPlanForLesson(lesson);
  PREBUILT_PLAN_CACHE.set(lessonId, plan);
  return structuredClone(plan);
}

export function getAllPrebuiltPlans(grade?: LoadedSgkGrade): {
  lesson: SgkLessonEntry;
  plan: GeneratedLessonPlan;
}[] {
  const list = grade ? getSgkLessonsForGrade(grade) : ALL_SGK_LESSONS;
  return list.map((lesson) => {
    let plan = PREBUILT_PLAN_CACHE.get(lesson.id);
    if (!plan) {
      plan = buildPrebuiltPlanForLesson(lesson);
      PREBUILT_PLAN_CACHE.set(lesson.id, plan);
    }
    return { lesson, plan };
  });
}

export function getAllPrebuiltPlans10(): {
  lesson: SgkLessonEntry;
  plan: GeneratedLessonPlan;
}[] {
  return getAllPrebuiltPlans(10);
}

export function sgkLessonToComposerInput(lesson: SgkLessonEntry): LessonPlanInput {
  return {
    grade: lesson.grade,
    track: lesson.track,
    textbookSeries: lesson.textbookSeries,
    durationPeriods: lesson.periods,
    teachingMode: lesson.teachingMode,
    teachingStyle: 'linh-hoat',
    questionCount: Math.max(2, lesson.sampleQuestions.length),
    exerciseCount: Math.max(1, lesson.sampleExercises.length),
    questionStyle: 'ket-hop',
    lessonTitle: lesson.fullTitle,
    topicName: `${lesson.topicCode}. ${lesson.topicName}`,
    sgkContent: formatSgkLessonContentText(lesson),
    selectedNlsCodes: [],
    teacherNotes: `Bám sát SGK Tin học ${lesson.grade}${getLessonTrackTag(lesson) ? ` ${getLessonTrackTag(lesson)}` : ''} KNTT (tr.${lesson.printedPageStart}–${lesson.printedPageEnd}; ${lesson.ltPeriods}LT + ${lesson.thPeriods}TH).`,
    attachments: [],
  };
}
