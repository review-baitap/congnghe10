/**
 * HỆ THỐNG ÔN TẬP KIẾN THỨC - MÔN CÔNG NGHỆ 10 (THIẾT KẾ VÀ CÔNG NGHỆ)
 * Nguồn dữ liệu chính thức: Đề cương & Đáp án CK I - Trường THPT Huỳnh Thúc Kháng (Sở GD&ĐT TP Đà Nẵng)
 * Bộ sách: Kết nối tri thức với cuộc sống
 *
 * Lưu ý mở rộng: Để thêm bài học hoặc câu hỏi mới, chỉ cần bổ sung phần tử vào
 * `chapters`, `lessons` và mảng `questions` theo đúng cấu trúc bên dưới.
 */

(function (global) {
  "use strict";

  var STUDY_DATA = {
    meta: {
      systemTitle: "HỆ THỐNG ÔN TẬP KIẾN THỨC",
      subjectName: "CÔNG NGHỆ 10 (THIẾT KẾ VÀ CÔNG NGHỆ)",
      textbook: "Sách Kết nối tri thức với cuộc sống",
      schoolSource: "Trường THPT Huỳnh Thúc Kháng — Sở GD&ĐT TP Đà Nẵng",
      examPeriod: "Đề cương ôn tập Cuối kì I",
      version: "1.0.0",
      totalMcq: 60,
      totalTrueFalse: 14,
      totalStatements: 56
    },

    chapters: [
      {
        id: "ch1",
        code: "Chương I",
        title: "Đại cương về công nghệ",
        description: "Bản chất của kĩ thuật và công nghệ, hệ thống kĩ thuật, các công nghệ phổ biến, công nghệ mới, đánh giá công nghệ, các cuộc cách mạng công nghiệp và định hướng nghề nghiệp."
      },
      {
        id: "ch2",
        code: "Chương II",
        title: "Vẽ kĩ thuật",
        description: "Vai trò và tiêu chuẩn trình bày bản vẽ kĩ thuật, phương pháp hình chiếu vuông góc thứ nhất, quy trình biểu diễn hình cắt và mặt cắt."
      }
    ],

    lessons: [
      {
        id: "bai-1",
        number: 1,
        chapterId: "ch1",
        code: "Bài 1",
        title: "Công nghệ và đời sống",
        summary: "Phân loại công nghệ theo lĩnh vực kĩ thuật và đối tượng áp dụng; đặc điểm của công nghệ; khái niệm kĩ thuật và công nghệ."
      },
      {
        id: "bai-2",
        number: 2,
        chapterId: "ch1",
        code: "Bài 2",
        title: "Hệ thống kĩ thuật",
        summary: "Cấu trúc 3 phần chính của hệ thống kĩ thuật: đầu vào, bộ phận xử lí và đầu ra."
      },
      {
        id: "bai-3",
        number: 3,
        chapterId: "ch1",
        code: "Bài 3",
        title: "Công nghệ phổ biến",
        summary: "Các công nghệ phổ biến trong lĩnh vực luyện kim, cơ khí: luyện kim, đúc, gia công áp lực, gia công cắt gọt."
      },
      {
        id: "bai-4",
        number: 4,
        chapterId: "ch1",
        code: "Bài 4",
        title: "Một số công nghệ mới",
        summary: "Công nghệ nano, công nghệ CAD/CAM/CNC, công nghệ in 3D, công nghệ năng lượng tái tạo và công nghệ Robot thông minh."
      },
      {
        id: "bai-5",
        number: 5,
        chapterId: "ch1",
        code: "Bài 5",
        title: "Đánh giá công nghệ",
        summary: "Các tiêu chí đánh giá công nghệ (độ tin cậy, kinh tế, môi trường) và tiêu chí đánh giá sản phẩm công nghệ."
      },
      {
        id: "bai-6",
        number: 6,
        chapterId: "ch1",
        code: "Bài 6",
        title: "Cách mạng công nghiệp",
        summary: "4 cuộc cách mạng công nghiệp trong lịch sử loài người: bối cảnh, đặc trưng, thành tựu và tác động tới sản xuất, lao động."
      },
      {
        id: "bai-7",
        number: 7,
        chapterId: "ch1",
        code: "Bài 7",
        title: "Ngành nghề kĩ thuật, công nghệ",
        summary: "Hai nhóm ngành nghề phổ biến (cơ khí; điện, điện tử và viễn thông), căn cứ lựa chọn nghề nghiệp và năng lực môn học liên quan."
      },
      {
        id: "bai-8",
        number: 8,
        chapterId: "ch2",
        code: "Bài 8",
        title: "Bản vẽ kĩ thuật và tiêu chuẩn trình bày bản vẽ kĩ thuật",
        summary: "Vai trò bản vẽ kĩ thuật trong sản xuất và đời sống; khổ giấy TCVN 7285:2003, các loại nét vẽ, tỉ lệ và đơn vị kích thước mặc định."
      },
      {
        id: "bai-9",
        number: 9,
        chapterId: "ch2",
        code: "Bài 9",
        title: "Hình chiếu vuông góc",
        summary: "Phương pháp chiếu góc thứ nhất, các hướng chiếu cơ bản, vị trí hình chiếu và quy trình 4 bước vẽ hình chiếu vuông góc."
      },
      {
        id: "bai-10",
        number: 10,
        chapterId: "ch2",
        code: "Bài 10",
        title: "Hình cắt và mặt cắt",
        summary: "Công dụng, phân loại hình cắt (toàn bộ, bán phần, cục bộ), phân loại mặt cắt (rời, chập), kí hiệu và nét gạch gạch 45°."
      }
    ],

    questions: [
      // ============================================================
      // PHẦN I: TRẮC NGHIỆM NHIỀU PHƯƠNG ÁN LỰA CHỌN (60 CÂU)
      // ============================================================

      // --- BÀI 1 (5 câu) ---
      {
        id: "mcq-b1-c1",
        type: "mcq",
        section: "Phần I: Trắc nghiệm nhiều phương án lựa chọn",
        chapterId: "ch1",
        lessonId: "bai-1",
        orderInSource: 1,
        sourceLabel: "Phần I – Bài 1 – Câu 1",
        question: "Theo lĩnh vực kĩ thuật có công nghệ nào?",
        options: {
          A: "Công nghệ cơ khí.",
          B: "Công nghệ hóa học.",
          C: "Công nghệ sinh học.",
          D: "Công nghệ thông tin."
        },
        answer: "A",
        referenceNote: "Theo bảng đáp án chính thức Đề cương CK I (Phần I – Bài 1 – Câu 1): A. Công nghệ cơ khí."
      },
      {
        id: "mcq-b1-c2",
        type: "mcq",
        section: "Phần I: Trắc nghiệm nhiều phương án lựa chọn",
        chapterId: "ch1",
        lessonId: "bai-1",
        orderInSource: 2,
        sourceLabel: "Phần I – Bài 1 – Câu 2",
        question: "Theo đối tượng áp dụng có công nghệ nào sau đây?",
        options: {
          A: "Công nghệ sinh học.",
          B: "Công nghệ vật liệu.",
          C: "Công nghệ điện.",
          D: "Công nghệ thông tin."
        },
        answer: "B",
        referenceNote: "Theo bảng đáp án chính thức Đề cương CK I (Phần I – Bài 1 – Câu 2): B. Công nghệ vật liệu."
      },
      {
        id: "mcq-b1-c3",
        type: "mcq",
        section: "Phần I: Trắc nghiệm nhiều phương án lựa chọn",
        chapterId: "ch1",
        lessonId: "bai-1",
        orderInSource: 3,
        sourceLabel: "Phần I – Bài 1 – Câu 3",
        question: "Đâu không phải là đặc điểm của công nghệ trong mỗi giai đoạn lịch sử?",
        options: {
          A: "Tính dẫn dắt.",
          B: "Tính định hình.",
          C: "Tính chi phối.",
          D: "Tính quyết định."
        },
        answer: "D",
        referenceNote: "Theo bảng đáp án chính thức Đề cương CK I (Phần I – Bài 1 – Câu 3): D. Tính quyết định."
      },
      {
        id: "mcq-b1-c4",
        type: "mcq",
        section: "Phần I: Trắc nghiệm nhiều phương án lựa chọn",
        chapterId: "ch1",
        lessonId: "bai-1",
        orderInSource: 4,
        sourceLabel: "Phần I – Bài 1 – Câu 4",
        question: "Kĩ thuật là gì?",
        options: {
          A: "Là hệ thống tri thức về mọi quy luật và sự vận động của vật chất, những quy luật của tự nhiên, xã hội, tư duy.",
          B: "Là việc ứng dụng các nguyên lí khoa học vào việc thiết kế, chế tạo, vận hành các máy móc, thiết bị, công trình, quy trình và hệ thống một cách hiệu quả và kinh tế nhất.",
          C: "Là giải pháp, quy trình, bí quyết kĩ thuật có hoặc không kèm theo công cụ, phương tiện dùng để biến đổi nguồn lực thành sản phẩm.",
          D: "Là vấn đề cần giải quyết trong một tình huống."
        },
        answer: "B",
        referenceNote: "Theo bảng đáp án chính thức Đề cương CK I (Phần I – Bài 1 – Câu 4): B. Lưu ý phân biệt với khái niệm Công nghệ ở Câu 5 (phương án C)."
      },
      {
        id: "mcq-b1-c5",
        type: "mcq",
        section: "Phần I: Trắc nghiệm nhiều phương án lựa chọn",
        chapterId: "ch1",
        lessonId: "bai-1",
        orderInSource: 5,
        sourceLabel: "Phần I – Bài 1 – Câu 5",
        question: "Công nghệ là gì?",
        options: {
          A: "Là hệ thống tri thức về mọi quy luật và sự vận động của vật chất, những quy luật của tự nhiên, xã hội, tư duy.",
          B: "Là việc ứng dụng các nguyên lí khoa học vào việc thiết kế, chế tạo, vận hành các máy móc, thiết bị, công trình, quy trình và hệ thống một cách hiệu quả và kinh tế nhất.",
          C: "Là giải pháp, quy trình, bí quyết kĩ thuật có hoặc không kèm theo công cụ, phương tiện dùng để biến đổi nguồn lực thành sản phẩm.",
          D: "Là vấn đề cần giải quyết trong một tình huống."
        },
        answer: "C",
        referenceNote: "Theo bảng đáp án chính thức Đề cương CK I (Phần I – Bài 1 – Câu 5): C. Lưu ý phân biệt với khái niệm Kĩ thuật ở Câu 4 (phương án B)."
      },

      // --- BÀI 2 (5 câu) ---
      {
        id: "mcq-b2-c1",
        type: "mcq",
        section: "Phần I: Trắc nghiệm nhiều phương án lựa chọn",
        chapterId: "ch1",
        lessonId: "bai-2",
        orderInSource: 6,
        sourceLabel: "Phần I – Bài 2 – Câu 1",
        question: "Cấu trúc của hệ thống kĩ thuật có mấy phần chính?",
        options: {
          A: "3.",
          B: "4.",
          C: "5.",
          D: "2."
        },
        answer: "A",
        referenceNote: "Theo bảng đáp án chính thức Đề cương CK I (Phần I – Bài 2 – Câu 1): A (3 phần chính: Đầu vào, bộ phận xử lí, đầu ra — đối chiếu Câu 2)."
      },
      {
        id: "mcq-b2-c2",
        type: "mcq",
        section: "Phần I: Trắc nghiệm nhiều phương án lựa chọn",
        chapterId: "ch1",
        lessonId: "bai-2",
        orderInSource: 7,
        sourceLabel: "Phần I – Bài 2 – Câu 2",
        question: "Cấu trúc hệ thống kĩ thuật gồm",
        options: {
          A: "Đầu vào, đầu ra, tín hiệu phản hồi.",
          B: "Đầu vào, tín hiệu phản hồi, bộ phận xử lí.",
          C: "Đầu vào, bộ phận xử lí, đầu ra.",
          D: "Tín hiệu phản hồi, bộ phận xử lí, đầu ra."
        },
        answer: "C",
        referenceNote: "Theo bảng đáp án chính thức Đề cương CK I (Phần I – Bài 2 – Câu 2): C. Đầu vào, bộ phận xử lí, đầu ra."
      },
      {
        id: "mcq-b2-c3",
        type: "mcq",
        section: "Phần I: Trắc nghiệm nhiều phương án lựa chọn",
        chapterId: "ch1",
        lessonId: "bai-2",
        orderInSource: 8,
        sourceLabel: "Phần I – Bài 2 – Câu 3",
        question: "Đầu vào của hệ thống kĩ thuật có:",
        options: {
          A: "Vật liệu đã xử lí.",
          B: "Năng lượng đã xử lí.",
          C: "Thông tin cần xử lí.",
          D: "Tín hiệu phản hồi."
        },
        answer: "C",
        referenceNote: "Theo bảng đáp án chính thức Đề cương CK I (Phần I – Bài 2 – Câu 3): C. Thông tin cần xử lí (đầu vào gồm các thành phần cần xử lí)."
      },
      {
        id: "mcq-b2-c4",
        type: "mcq",
        section: "Phần I: Trắc nghiệm nhiều phương án lựa chọn",
        chapterId: "ch1",
        lessonId: "bai-2",
        orderInSource: 9,
        sourceLabel: "Phần I – Bài 2 – Câu 4",
        question: "Đầu ra của hệ thống kĩ thuật có:",
        options: {
          A: "Vật liệu đã xử lí.",
          B: "Năng lượng cần xử lí.",
          C: "Thông tin cần xử lí.",
          D: "Tín hiệu phản hồi."
        },
        answer: "A",
        referenceNote: "Theo bảng đáp án chính thức Đề cương CK I (Phần I – Bài 2 – Câu 4): A. Vật liệu đã xử lí (đầu ra gồm các thành phần đã qua xử lí)."
      },
      {
        id: "mcq-b2-c5",
        type: "mcq",
        section: "Phần I: Trắc nghiệm nhiều phương án lựa chọn",
        chapterId: "ch1",
        lessonId: "bai-2",
        orderInSource: 10,
        sourceLabel: "Phần I – Bài 2 – Câu 5",
        question: "Bộ phận xử lí của hệ thống kĩ thuật có:",
        options: {
          A: "Vật liệu.",
          B: "Năng lượng.",
          C: "Thông tin cần xử lí.",
          D: "Tín hiệu phản hồi."
        },
        answer: "B",
        referenceNote: "Theo bảng đáp án chính thức Đề cương CK I (Phần I – Bài 2 – Câu 5): B. Năng lượng."
      },

      // --- BÀI 3 (5 câu) ---
      {
        id: "mcq-b3-c1",
        type: "mcq",
        section: "Phần I: Trắc nghiệm nhiều phương án lựa chọn",
        chapterId: "ch1",
        lessonId: "bai-3",
        orderInSource: 11,
        sourceLabel: "Phần I – Bài 3 – Câu 1",
        question: "Công nghệ đầu tiên trong lĩnh vực luyện kim, cơ khí được đề cập đến là:",
        options: {
          A: "Công nghệ luyện kim.",
          B: "Công nghệ đúc.",
          C: "Công nghệ gia công cắt gọt.",
          D: "Công nghệ gia công áp lực."
        },
        answer: "A",
        referenceNote: "Theo bảng đáp án chính thức Đề cương CK I (Phần I – Bài 3 – Câu 1): A. Công nghệ luyện kim."
      },
      {
        id: "mcq-b3-c2",
        type: "mcq",
        section: "Phần I: Trắc nghiệm nhiều phương án lựa chọn",
        chapterId: "ch1",
        lessonId: "bai-3",
        orderInSource: 12,
        sourceLabel: "Phần I – Bài 3 – Câu 2",
        question: "Công nghệ thứ hai trong lĩnh vực luyện kim, cơ khí được đề cập đến là:",
        options: {
          A: "Công nghệ luyện kim.",
          B: "Công nghệ đúc.",
          C: "Công nghệ gia công cắt gọt.",
          D: "Công nghệ gia công áp lực."
        },
        answer: "B",
        referenceNote: "Theo bảng đáp án chính thức Đề cương CK I (Phần I – Bài 3 – Câu 2): B. Công nghệ đúc."
      },
      {
        id: "mcq-b3-c3",
        type: "mcq",
        section: "Phần I: Trắc nghiệm nhiều phương án lựa chọn",
        chapterId: "ch1",
        lessonId: "bai-3",
        orderInSource: 13,
        sourceLabel: "Phần I – Bài 3 – Câu 3",
        question: "Công nghệ thứ ba trong lĩnh vực luyện kim, cơ khí được đề cập đến là:",
        options: {
          A: "Công nghệ luyện kim.",
          B: "Công nghệ đúc.",
          C: "Công nghệ gia công cắt gọt.",
          D: "Công nghệ gia công áp lực."
        },
        answer: "D",
        referenceNote: "Theo bảng đáp án chính thức Đề cương CK I (Phần I – Bài 3 – Câu 3): D. Công nghệ gia công áp lực."
      },
      {
        id: "mcq-b3-c4",
        type: "mcq",
        section: "Phần I: Trắc nghiệm nhiều phương án lựa chọn",
        chapterId: "ch1",
        lessonId: "bai-3",
        orderInSource: 14,
        sourceLabel: "Phần I – Bài 3 – Câu 4",
        question: "Công nghệ đúc là gì?",
        options: {
          A: "Là công nghệ điều chế kim loại, hợp kim để dùng trong cuộc sống từ các loại quặng hoặc từ các nguyên liệu khác.",
          B: "Là công nghệ chế tạo sản phẩm kim loại bằng phương pháp nấu kim loại thành trạng thái lỏng, sau đó rót vào khuôn có hình dạng và kích thước như sản phẩm.",
          C: "Là công nghệ thực hiện việc lấy đi một phần kim loại của phôi dưới dạng phoi nhờ các dụng cụ cắt và máy cắt kim loại để tạo ra chi tiết có hình dạng, kích thước theo yêu cầu.",
          D: "Là công nghệ dựa vào tính dẻo của kim loại, dùng ngoại lực của thiết bị làm cho kim loại biến dạng theo hình dáng yêu cầu."
        },
        answer: "B",
        referenceNote: "Theo bảng đáp án chính thức Đề cương CK I (Phần I – Bài 3 – Câu 4): B. (Phương án A là công nghệ luyện kim, C là gia công cắt gọt, D là gia công áp lực)."
      },
      {
        id: "mcq-b3-c5",
        type: "mcq",
        section: "Phần I: Trắc nghiệm nhiều phương án lựa chọn",
        chapterId: "ch1",
        lessonId: "bai-3",
        orderInSource: 15,
        sourceLabel: "Phần I – Bài 3 – Câu 5",
        question: "Công nghệ gia công cắt gọt là gì?",
        options: {
          A: "Là công nghệ điều chế kim loại, hợp kim để dùng trong cuộc sống từ các loại quặng hoặc từ các nguyên liệu khác.",
          B: "Là công nghệ chế tạo sản phẩm kim loại bằng phương pháp nấu kim loại thành trạng thái lỏng, sau đó rót vào khuôn có hình dạng và kích thước như sản phẩm.",
          C: "Là công nghệ thực hiện việc lấy đi một phần kim loại của phôi dưới dạng phoi nhờ các dụng cụ cắt và máy cắt kim loại để tạo ra chi tiết có hình dạng, kích thước theo yêu cầu.",
          D: "Là công nghệ dựa vào tính dẻo của kim loại, dùng ngoại lực của thiết bị làm cho kim loại biến dạng theo hình dáng yêu cầu."
        },
        answer: "C",
        referenceNote: "Theo bảng đáp án chính thức Đề cương CK I (Phần I – Bài 3 – Câu 5): C."
      },

      // --- BÀI 4 (5 câu) ---
      {
        id: "mcq-b4-c1",
        type: "mcq",
        section: "Phần I: Trắc nghiệm nhiều phương án lựa chọn",
        chapterId: "ch1",
        lessonId: "bai-4",
        orderInSource: 16,
        sourceLabel: "Phần I – Bài 4 – Câu 1",
        question: "Công nghệ mới thứ hai được giới thiệu là:",
        options: {
          A: "Công nghệ nano.",
          B: "Công nghệ CAD/CAM/CNC.",
          C: "Công nghệ in 3D.",
          D: "Công nghệ năng lượng tái tạo."
        },
        answer: "B",
        referenceNote: "Theo bảng đáp án chính thức Đề cương CK I (Phần I – Bài 4 – Câu 1): B. Công nghệ CAD/CAM/CNC."
      },
      {
        id: "mcq-b4-c2",
        type: "mcq",
        section: "Phần I: Trắc nghiệm nhiều phương án lựa chọn",
        chapterId: "ch1",
        lessonId: "bai-4",
        orderInSource: 17,
        sourceLabel: "Phần I – Bài 4 – Câu 2",
        question: "Công nghệ mới thứ ba được giới thiệu là:",
        options: {
          A: "Công nghệ nano.",
          B: "Công nghệ CAD/CAM/CNC.",
          C: "Công nghệ in 3D.",
          D: "Công nghệ năng lượng tái tạo."
        },
        answer: "C",
        referenceNote: "Theo bảng đáp án chính thức Đề cương CK I (Phần I – Bài 4 – Câu 2): C. Công nghệ in 3D."
      },
      {
        id: "mcq-b4-c3",
        type: "mcq",
        section: "Phần I: Trắc nghiệm nhiều phương án lựa chọn",
        chapterId: "ch1",
        lessonId: "bai-4",
        orderInSource: 18,
        sourceLabel: "Phần I – Bài 4 – Câu 3",
        question: "Công nghệ mới thứ tư được giới thiệu là:",
        options: {
          A: "Công nghệ nano.",
          B: "Công nghệ CAD/CAM/CNC.",
          C: "Công nghệ in 3D.",
          D: "Công nghệ năng lượng tái tạo."
        },
        answer: "D",
        referenceNote: "Theo bảng đáp án chính thức Đề cương CK I (Phần I – Bài 4 – Câu 3): D. Công nghệ năng lượng tái tạo."
      },
      {
        id: "mcq-b4-c4",
        type: "mcq",
        section: "Phần I: Trắc nghiệm nhiều phương án lựa chọn",
        chapterId: "ch1",
        lessonId: "bai-4",
        orderInSource: 19,
        sourceLabel: "Phần I – Bài 4 – Câu 4",
        question: "Công nghệ năng lượng tái tạo là:",
        options: {
          A: "Công nghệ phân tích, chế tạo và ứng dụng các vật liệu có cấu trúc nano.",
          B: "Công nghệ sử dụng phần mềm CAD để thiết kế chi tiết sau đó chuyển mô hình thiết kế đến phần mềm CAM để lập quy trình công nghệ gia công chi tiết, sau đó sử dụng máy điều khiển số CNC.",
          C: "Công nghệ phân tách mô hình 3D thành các lớp 2D xếp chồng lên nhau.",
          D: "Công nghệ sản xuất năng lượng trên cơ sở chuyển hóa từ các nguồn năng lượng liên tục, vô hạn, ít tác động tiêu cực đến môi trường."
        },
        answer: "D",
        referenceNote: "Theo bảng đáp án chính thức Đề cương CK I (Phần I – Bài 4 – Câu 4): D. (A là công nghệ nano, B là CAD/CAM/CNC, C là công nghệ in 3D)."
      },
      {
        id: "mcq-b4-c5",
        type: "mcq",
        section: "Phần I: Trắc nghiệm nhiều phương án lựa chọn",
        chapterId: "ch1",
        lessonId: "bai-4",
        orderInSource: 20,
        sourceLabel: "Phần I – Bài 4 – Câu 5",
        question: "Công nghệ Robot có bộ não sử dụng trí tuệ nhân tạo được cải thiện về khả năng nhận thức, ra quyết định và thực thi nhiệm vụ theo cách toàn diện hơn so với robot truyền thống. Đó là công nghệ gì?",
        options: {
          A: "Công nghệ trí tuệ nhân tạo.",
          B: "Công nghệ Internet vạn vật.",
          C: "Công nghệ Robot thông minh.",
          D: "Công nghệ CAD/CAM/CNC."
        },
        answer: "C",
        referenceNote: "Theo bảng đáp án chính thức Đề cương CK I (Phần I – Bài 4 – Câu 5): C. Công nghệ Robot thông minh."
      },

      // --- BÀI 5 (4 câu) ---
      {
        id: "mcq-b5-c1",
        type: "mcq",
        section: "Phần I: Trắc nghiệm nhiều phương án lựa chọn",
        chapterId: "ch1",
        lessonId: "bai-5",
        orderInSource: 21,
        sourceLabel: "Phần I – Bài 5 – Câu 1",
        question: "Tiêu chí về độ tin cậy của đánh giá công nghệ là?",
        options: {
          A: "Đánh giá về năng suất công nghệ.",
          B: "Đánh giá về độ chính xác của công nghệ.",
          C: "Đánh giá chi phí đầu tư.",
          D: "Đánh giá sự tác động của công nghệ đến môi trường không khí."
        },
        answer: "B",
        referenceNote: "Theo bảng đáp án chính thức Đề cương CK I (Phần I – Bài 5 – Câu 1): B. Đánh giá về độ chính xác của công nghệ."
      },
      {
        id: "mcq-b5-c2",
        type: "mcq",
        section: "Phần I: Trắc nghiệm nhiều phương án lựa chọn",
        chapterId: "ch1",
        lessonId: "bai-5",
        orderInSource: 22,
        sourceLabel: "Phần I – Bài 5 – Câu 2",
        question: "Tiêu chí về kinh tế của đánh giá công nghệ là?",
        options: {
          A: "Đánh giá về năng suất công nghệ.",
          B: "Đánh giá về độ chính xác của công nghệ.",
          C: "Đánh giá chi phí đầu tư.",
          D: "Đánh giá sự tác động của công nghệ đến môi trường không khí."
        },
        answer: "C",
        referenceNote: "Theo bảng đáp án chính thức Đề cương CK I (Phần I – Bài 5 – Câu 2): C. Đánh giá chi phí đầu tư."
      },
      {
        id: "mcq-b5-c3",
        type: "mcq",
        section: "Phần I: Trắc nghiệm nhiều phương án lựa chọn",
        chapterId: "ch1",
        lessonId: "bai-5",
        orderInSource: 23,
        sourceLabel: "Phần I – Bài 5 – Câu 3",
        question: "Tiêu chí về môi trường của đánh giá công nghệ là?",
        options: {
          A: "Đánh giá về năng suất công nghệ.",
          B: "Đánh giá về độ chính xác của công nghệ.",
          C: "Đánh giá chi phí đầu tư.",
          D: "Đánh giá sự tác động của công nghệ đến môi trường không khí."
        },
        answer: "D",
        referenceNote: "Theo bảng đáp án chính thức Đề cương CK I (Phần I – Bài 5 – Câu 3): D. Đánh giá sự tác động của công nghệ đến môi trường không khí."
      },
      {
        id: "mcq-b5-c4",
        type: "mcq",
        section: "Phần I: Trắc nghiệm nhiều phương án lựa chọn",
        chapterId: "ch1",
        lessonId: "bai-5",
        orderInSource: 24,
        sourceLabel: "Phần I – Bài 5 – Câu 4",
        question: "Tiêu chí thứ hai của đánh giá sản phẩm công nghệ là:",
        options: {
          A: "Cấu tạo sản phẩm.",
          B: "Tính năng sản phẩm.",
          C: "Độ bền sản phẩm.",
          D: "Tính thẩm mĩ sản phẩm."
        },
        answer: "B",
        referenceNote: "Theo bảng đáp án chính thức Đề cương CK I (Phần I – Bài 5 – Câu 4): B. Tính năng sản phẩm."
      },

      // --- BÀI 6 (7 câu) ---
      {
        id: "mcq-b6-c1",
        type: "mcq",
        section: "Phần I: Trắc nghiệm nhiều phương án lựa chọn",
        chapterId: "ch1",
        lessonId: "bai-6",
        orderInSource: 25,
        sourceLabel: "Phần I – Bài 6 – Câu 1",
        question: "Lịch sử loài người đã trải qua mấy cuộc cách mạng công nghiệp?",
        options: {
          A: "1.",
          B: "2.",
          C: "3.",
          D: "4."
        },
        answer: "D",
        referenceNote: "Theo bảng đáp án chính thức Đề cương CK I (Phần I – Bài 6 – Câu 1): D. 4 cuộc cách mạng công nghiệp."
      },
      {
        id: "mcq-b6-c2",
        type: "mcq",
        section: "Phần I: Trắc nghiệm nhiều phương án lựa chọn",
        chapterId: "ch1",
        lessonId: "bai-6",
        orderInSource: 26,
        sourceLabel: "Phần I – Bài 6 – Câu 2",
        question: "Đặc trưng cho cuộc cách mạng công nghiệp lần thứ nhất là:",
        options: {
          A: "Động cơ hơi nước và cơ giới hóa.",
          B: "Năng lượng điện và sản xuất hàng loạt.",
          C: "Công nghệ thông tin và tự động hóa.",
          D: "Công nghệ số và trí tuệ nhân tạo."
        },
        answer: "A",
        referenceNote: "Theo bảng đáp án chính thức Đề cương CK I (Phần I – Bài 6 – Câu 2): A. Động cơ hơi nước và cơ giới hóa."
      },
      {
        id: "mcq-b6-c3",
        type: "mcq",
        section: "Phần I: Trắc nghiệm nhiều phương án lựa chọn",
        chapterId: "ch1",
        lessonId: "bai-6",
        orderInSource: 27,
        sourceLabel: "Phần I – Bài 6 – Câu 3",
        question: "Đặc trưng cho cuộc cách mạng công nghiệp lần thứ hai là:",
        options: {
          A: "Động cơ hơi nước và cơ giới hóa.",
          B: "Năng lượng điện và sản xuất hàng loạt.",
          C: "Công nghệ thông tin và tự động hóa.",
          D: "Công nghệ số và trí tuệ nhân tạo."
        },
        answer: "B",
        referenceNote: "Theo bảng đáp án chính thức Đề cương CK I (Phần I – Bài 6 – Câu 3): B. Năng lượng điện và sản xuất hàng loạt."
      },
      {
        id: "mcq-b6-c4",
        type: "mcq",
        section: "Phần I: Trắc nghiệm nhiều phương án lựa chọn",
        chapterId: "ch1",
        lessonId: "bai-6",
        orderInSource: 28,
        sourceLabel: "Phần I – Bài 6 – Câu 4",
        question: "Đặc trưng cho cuộc cách mạng công nghiệp lần thứ ba là:",
        options: {
          A: "Động cơ hơi nước và cơ giới hóa.",
          B: "Năng lượng điện và sản xuất hàng loạt.",
          C: "Công nghệ thông tin và tự động hóa.",
          D: "Công nghệ số và trí tuệ nhân tạo."
        },
        answer: "C",
        referenceNote: "Theo bảng đáp án chính thức Đề cương CK I (Phần I – Bài 6 – Câu 4): C. Công nghệ thông tin và tự động hóa."
      },
      {
        id: "mcq-b6-c5",
        type: "mcq",
        section: "Phần I: Trắc nghiệm nhiều phương án lựa chọn",
        chapterId: "ch1",
        lessonId: "bai-6",
        orderInSource: 29,
        sourceLabel: "Phần I – Bài 6 – Câu 5",
        question: "Đặc trưng cho cuộc cách mạng công nghiệp lần thứ tư là:",
        options: {
          A: "Động cơ hơi nước và cơ giới hóa.",
          B: "Năng lượng điện và sản xuất hàng loạt.",
          C: "Công nghệ thông tin và tự động hóa.",
          D: "Công nghệ số và trí tuệ nhân tạo."
        },
        answer: "D",
        referenceNote: "Theo bảng đáp án chính thức Đề cương CK I (Phần I – Bài 6 – Câu 5): D. Công nghệ số và trí tuệ nhân tạo."
      },
      {
        id: "mcq-b6-c6",
        type: "mcq",
        section: "Phần I: Trắc nghiệm nhiều phương án lựa chọn",
        chapterId: "ch1",
        lessonId: "bai-6",
        orderInSource: 30,
        sourceLabel: "Phần I – Bài 6 – Câu 6",
        question: "Vai trò nổi bật nhất của cuộc cách mạng công nghiệp lần thứ nhất là gì?",
        options: {
          A: "Chuyển lao động thủ công sang lao động sử dụng máy móc cơ khí.",
          B: "Mở đầu kỉ nguyên sản xuất tự động hóa nhờ máy tính điện tử.",
          C: "Kết nối vạn vật thông qua mạng Internet không dây tốc độ cao.",
          D: "Mở đầu kỉ nguyên điện khí hóa và sản xuất dây chuyền quy mô lớn."
        },
        answer: "A",
        referenceNote: "Theo bảng đáp án chính thức Đề cương CK I (Phần I – Bài 6 – Câu 6): A. Chuyển lao động thủ công sang lao động sử dụng máy móc cơ khí."
      },
      {
        id: "mcq-b6-c7",
        type: "mcq",
        section: "Phần I: Trắc nghiệm nhiều phương án lựa chọn",
        chapterId: "ch1",
        lessonId: "bai-6",
        orderInSource: 31,
        sourceLabel: "Phần I – Bài 6 – Câu 7",
        question: "Sự tích hợp của các công nghệ số như IoT, AI, Big Data, điện toán đám mây vào sản xuất là nền tảng của cuộc cách mạng công nghiệp nào?",
        options: {
          A: "Cách mạng công nghiệp lần thứ nhất.",
          B: "Cách mạng công nghiệp lần thứ hai.",
          C: "Cách mạng công nghiệp lần thứ ba.",
          D: "Cách mạng công nghiệp lần thứ tư."
        },
        answer: "D",
        referenceNote: "Theo bảng đáp án chính thức Đề cương CK I (Phần I – Bài 6 – Câu 7): D. Cách mạng công nghiệp lần thứ tư."
      },

      // --- BÀI 7 (7 câu) ---
      {
        id: "mcq-b7-c1",
        type: "mcq",
        section: "Phần I: Trắc nghiệm nhiều phương án lựa chọn",
        chapterId: "ch1",
        lessonId: "bai-7",
        orderInSource: 32,
        sourceLabel: "Phần I – Bài 7 – Câu 1",
        question: "Có mấy nhóm ngành nghề kĩ thuật, công nghệ phổ biến được giới thiệu?",
        options: {
          A: "1.",
          B: "2.",
          C: "3.",
          D: "4."
        },
        answer: "B",
        referenceNote: "Theo bảng đáp án chính thức Đề cương CK I (Phần I – Bài 7 – Câu 1): B (2 nhóm: nhóm ngành cơ khí và nhóm ngành điện, điện tử và viễn thông)."
      },
      {
        id: "mcq-b7-c2",
        type: "mcq",
        section: "Phần I: Trắc nghiệm nhiều phương án lựa chọn",
        chapterId: "ch1",
        lessonId: "bai-7",
        orderInSource: 33,
        sourceLabel: "Phần I – Bài 7 – Câu 2",
        question: "Nghề nào sau đây không thuộc ngành cơ khí?",
        options: {
          A: "Sửa chữa cơ khí.",
          B: "Cơ khí chế tạo.",
          C: "Chế tạo khuôn mẫu.",
          D: "Vận hành hệ thống điện."
        },
        answer: "D",
        referenceNote: "Theo bảng đáp án chính thức Đề cương CK I (Phần I – Bài 7 – Câu 2): D. Vận hành hệ thống điện (thuộc nhóm ngành điện, điện tử và viễn thông)."
      },
      {
        id: "mcq-b7-c3",
        type: "mcq",
        section: "Phần I: Trắc nghiệm nhiều phương án lựa chọn",
        chapterId: "ch1",
        lessonId: "bai-7",
        orderInSource: 34,
        sourceLabel: "Phần I – Bài 7 – Câu 3",
        question: "Ngành nghề nào thuộc nhóm ngành cơ khí?",
        options: {
          A: "Kĩ thuật lắp đặt điện và điều khiển trong công nghiệp.",
          B: "Sửa chữa, cơ khí chế tạo.",
          C: "Hệ thống điện.",
          D: "Vận hành nhà máy điện gió, điện mặt trời."
        },
        answer: "B",
        referenceNote: "Theo bảng đáp án chính thức Đề cương CK I (Phần I – Bài 7 – Câu 3): B. Sửa chữa, cơ khí chế tạo."
      },
      {
        id: "mcq-b7-c4",
        type: "mcq",
        section: "Phần I: Trắc nghiệm nhiều phương án lựa chọn",
        chapterId: "ch1",
        lessonId: "bai-7",
        orderInSource: 35,
        sourceLabel: "Phần I – Bài 7 – Câu 4",
        question: "Căn cứ đầu tiên để lựa chọn nghề nghiệp trong lĩnh vực kĩ thuật, công nghệ là:",
        options: {
          A: "Xem xét triển vọng nghề nghiệp trong lĩnh vực kĩ thuật, công nghệ.",
          B: "Xem xét các yêu cầu của thị trường lao động.",
          C: "Xem xét khả năng và kết quả học tập ở các môn liên quan.",
          D: "Xác định vị trí việc làm trong tương lai phù hợp với khả năng."
        },
        answer: "C",
        referenceNote: "Theo bảng đáp án chính thức Đề cương CK I (Phần I – Bài 7 – Câu 4): C. Xem xét khả năng và kết quả học tập ở các môn liên quan."
      },
      {
        id: "mcq-b7-c5",
        type: "mcq",
        section: "Phần I: Trắc nghiệm nhiều phương án lựa chọn",
        chapterId: "ch1",
        lessonId: "bai-7",
        orderInSource: 36,
        sourceLabel: "Phần I – Bài 7 – Câu 5",
        question: "Căn cứ thứ hai để lựa chọn nghề nghiệp trong lĩnh vực kĩ thuật, công nghệ là:",
        options: {
          A: "Xem xét triển vọng nghề nghiệp trong lĩnh vực kĩ thuật, công nghệ.",
          B: "Xem xét các yêu cầu của thị trường lao động.",
          C: "Xem xét khả năng và kết quả học tập ở các môn liên quan.",
          D: "Xác định vị trí việc làm trong tương lai phù hợp với khả năng."
        },
        answer: "A",
        referenceNote: "Theo bảng đáp án chính thức Đề cương CK I (Phần I – Bài 7 – Câu 5): A. Xem xét triển vọng nghề nghiệp trong lĩnh vực kĩ thuật, công nghệ."
      },
      {
        id: "mcq-b7-c6",
        type: "mcq",
        section: "Phần I: Trắc nghiệm nhiều phương án lựa chọn",
        chapterId: "ch1",
        lessonId: "bai-7",
        orderInSource: 37,
        sourceLabel: "Phần I – Bài 7 – Câu 6",
        question: "Nghề nào sau đây thuộc nhóm ngành điện, điện tử và viễn thông?",
        options: {
          A: "Chế tạo khuôn mẫu.",
          B: "Vận hành nhà máy điện gió, điện mặt trời.",
          C: "Cơ khí chế tạo.",
          D: "Kĩ thuật luyện kim và đúc."
        },
        answer: "B",
        referenceNote: "Theo bảng đáp án chính thức Đề cương CK I (Phần I – Bài 7 – Câu 6): B. Vận hành nhà máy điện gió, điện mặt trời."
      },
      {
        id: "mcq-b7-c7",
        type: "mcq",
        section: "Phần I: Trắc nghiệm nhiều phương án lựa chọn",
        chapterId: "ch1",
        lessonId: "bai-7",
        orderInSource: 38,
        sourceLabel: "Phần I – Bài 7 – Câu 7",
        question: "Để theo đuổi các ngành nghề thuộc lĩnh vực kĩ thuật, công nghệ, học sinh cần có năng lực học tập tốt ở các môn học nào?",
        options: {
          A: "Toán, Vật lí, Công nghệ.",
          B: "Ngữ văn, Lịch sử, Địa lí.",
          C: "Sinh học, Giáo dục thể chất, Âm nhạc.",
          D: "Lịch sử, Giáo dục kinh tế và pháp luật."
        },
        answer: "A",
        referenceNote: "Theo bảng đáp án chính thức Đề cương CK I (Phần I – Bài 7 – Câu 7): A. Toán, Vật lí, Công nghệ."
      },

      // --- BÀI 8 (8 câu) ---
      {
        id: "mcq-b8-c1",
        type: "mcq",
        section: "Phần I: Trắc nghiệm nhiều phương án lựa chọn",
        chapterId: "ch2",
        lessonId: "bai-8",
        orderInSource: 39,
        sourceLabel: "Phần I – Bài 8 – Câu 1",
        question: "Vai trò của bản vẽ kĩ thuật trong sản xuất là:",
        options: {
          A: "Thể hiện ý tưởng của nhà thiết kế.",
          B: "Là tài liệu để kiểm tra, đánh giá sản phẩm.",
          C: "Là cơ sở để tiến hành chế tạo, thi công.",
          D: "Minh họa cho hướng dẫn sử dụng sản phẩm."
        },
        answer: "C",
        referenceNote: "Theo bảng đáp án chính thức Đề cương CK I (Phần I – Bài 8 – Câu 1): C. Là cơ sở để tiến hành chế tạo, thi công."
      },
      {
        id: "mcq-b8-c2",
        type: "mcq",
        section: "Phần I: Trắc nghiệm nhiều phương án lựa chọn",
        chapterId: "ch2",
        lessonId: "bai-8",
        orderInSource: 40,
        sourceLabel: "Phần I – Bài 8 – Câu 2",
        question: "Vai trò của bản vẽ kĩ thuật trong đời sống là:",
        options: {
          A: "Minh họa cho hướng dẫn sử dụng sản phẩm.",
          B: "Thể hiện ý tưởng của nhà thiết kế.",
          C: "Là tài liệu để kiểm tra, đánh giá sản phẩm.",
          D: "Là cơ sở để tiến hành chế tạo, thi công."
        },
        answer: "A",
        referenceNote: "Theo bảng đáp án chính thức Đề cương CK I (Phần I – Bài 8 – Câu 2): A. Minh họa cho hướng dẫn sử dụng sản phẩm."
      },
      {
        id: "mcq-b8-c3",
        type: "mcq",
        section: "Phần I: Trắc nghiệm nhiều phương án lựa chọn",
        chapterId: "ch2",
        lessonId: "bai-8",
        orderInSource: 41,
        sourceLabel: "Phần I – Bài 8 – Câu 3",
        question: "Theo tiêu chuẩn TCVN 7285:2003, có mấy khổ giấy chính?",
        options: {
          A: "2.",
          B: "3.",
          C: "5.",
          D: "7."
        },
        answer: "C",
        referenceNote: "Theo bảng đáp án chính thức Đề cương CK I (Phần I – Bài 8 – Câu 3): C. 5 khổ giấy chính."
      },
      {
        id: "mcq-b8-c4",
        type: "mcq",
        section: "Phần I: Trắc nghiệm nhiều phương án lựa chọn",
        chapterId: "ch2",
        lessonId: "bai-8",
        orderInSource: 42,
        sourceLabel: "Phần I – Bài 8 – Câu 4",
        question: "Nét liền đậm dùng để vẽ đường nào sau đây?",
        options: {
          A: "Đường bao thấy.",
          B: "Đường kích thước.",
          C: "Đường bao khuất.",
          D: "Đường giới hạn."
        },
        answer: "A",
        referenceNote: "Theo bảng đáp án chính thức Đề cương CK I (Phần I – Bài 8 – Câu 4): A. Đường bao thấy."
      },
      {
        id: "mcq-b8-c5",
        type: "mcq",
        section: "Phần I: Trắc nghiệm nhiều phương án lựa chọn",
        chapterId: "ch2",
        lessonId: "bai-8",
        orderInSource: 43,
        sourceLabel: "Phần I – Bài 8 – Câu 5",
        question: "Nét liền mảnh dùng để vẽ đường nào sau đây?",
        options: {
          A: "Đường bao thấy.",
          B: "Đường kích thước.",
          C: "Đường bao khuất.",
          D: "Đường giới hạn."
        },
        answer: "B",
        referenceNote: "Theo bảng đáp án chính thức Đề cương CK I (Phần I – Bài 8 – Câu 5): B. Đường kích thước."
      },
      {
        id: "mcq-b8-c6",
        type: "mcq",
        section: "Phần I: Trắc nghiệm nhiều phương án lựa chọn",
        chapterId: "ch2",
        lessonId: "bai-8",
        orderInSource: 44,
        sourceLabel: "Phần I – Bài 8 – Câu 6",
        question: "Nét đứt mảnh dùng để vẽ đường nào sau đây?",
        options: {
          A: "Đường bao thấy.",
          B: "Đường kích thước.",
          C: "Đường bao khuất.",
          D: "Đường giới hạn."
        },
        answer: "C",
        referenceNote: "Theo bảng đáp án chính thức Đề cương CK I (Phần I – Bài 8 – Câu 6): C. Đường bao khuất."
      },
      {
        id: "mcq-b8-c7",
        type: "mcq",
        section: "Phần I: Trắc nghiệm nhiều phương án lựa chọn",
        chapterId: "ch2",
        lessonId: "bai-8",
        orderInSource: 45,
        sourceLabel: "Phần I – Bài 8 – Câu 7",
        question: "Nét lượn sóng dùng để vẽ đường nào sau đây?",
        options: {
          A: "Đường bao thấy.",
          B: "Đường kích thước.",
          C: "Đường bao khuất.",
          D: "Đường giới hạn."
        },
        answer: "D",
        referenceNote: "Theo bảng đáp án chính thức Đề cương CK I (Phần I – Bài 8 – Câu 7): D. Đường giới hạn."
      },
      {
        id: "mcq-b8-c8",
        type: "mcq",
        section: "Phần I: Trắc nghiệm nhiều phương án lựa chọn",
        chapterId: "ch2",
        lessonId: "bai-8",
        orderInSource: 46,
        sourceLabel: "Phần I – Bài 8 – Câu 8",
        question: "Trên bản vẽ kĩ thuật, đơn vị đo kích thước dài được quy định mặc định (không cần ghi đơn vị sau con số) là:",
        options: {
          A: "Milimét (mm).",
          B: "Xentimét (cm).",
          C: "Đềximét (dm).",
          D: "Mét (m)."
        },
        answer: "A",
        referenceNote: "Theo bảng đáp án chính thức Đề cương CK I (Phần I – Bài 8 – Câu 8): A. Milimét (mm)."
      },

      // --- BÀI 9 (7 câu) ---
      {
        id: "mcq-b9-c1",
        type: "mcq",
        section: "Phần I: Trắc nghiệm nhiều phương án lựa chọn",
        chapterId: "ch2",
        lessonId: "bai-9",
        orderInSource: 47,
        sourceLabel: "Phần I – Bài 9 – Câu 1",
        question: "Có mấy phương pháp chiếu góc?",
        options: {
          A: "1.",
          B: "2.",
          C: "3.",
          D: "4."
        },
        answer: "B",
        referenceNote: "Theo bảng đáp án chính thức Đề cương CK I (Phần I – Bài 9 – Câu 1): B. 2 phương pháp (góc thứ nhất và góc thứ ba)."
      },
      {
        id: "mcq-b9-c2",
        type: "mcq",
        section: "Phần I: Trắc nghiệm nhiều phương án lựa chọn",
        chapterId: "ch2",
        lessonId: "bai-9",
        orderInSource: 48,
        sourceLabel: "Phần I – Bài 9 – Câu 2",
        question: "Có phương pháp chiếu góc nào?",
        options: {
          A: "Phương pháp chiếu góc thứ nhất.",
          B: "Phương pháp chiếu góc thứ ba.",
          C: "Cả A và B đều đúng.",
          D: "Cả A và B đều sai."
        },
        answer: "C",
        referenceNote: "Theo bảng đáp án chính thức Đề cương CK I (Phần I – Bài 9 – Câu 2): C. Cả A và B đều đúng."
      },
      {
        id: "mcq-b9-c3",
        type: "mcq",
        section: "Phần I: Trắc nghiệm nhiều phương án lựa chọn",
        chapterId: "ch2",
        lessonId: "bai-9",
        orderInSource: 49,
        sourceLabel: "Phần I – Bài 9 – Câu 3",
        question: "Phương pháp chiếu góc thứ nhất có mấy hướng chiếu cơ bản?",
        options: {
          A: "1.",
          B: "2.",
          C: "3.",
          D: "4."
        },
        answer: "C",
        referenceNote: "Theo bảng đáp án chính thức Đề cương CK I (Phần I – Bài 9 – Câu 3): C. 3 hướng chiếu cơ bản."
      },
      {
        id: "mcq-b9-c4",
        type: "mcq",
        section: "Phần I: Trắc nghiệm nhiều phương án lựa chọn",
        chapterId: "ch2",
        lessonId: "bai-9",
        orderInSource: 50,
        sourceLabel: "Phần I – Bài 9 – Câu 4",
        question: "Phương pháp chiếu góc thứ nhất có mấy hình chiếu vuông góc cơ bản?",
        options: {
          A: "1.",
          B: "2.",
          C: "3.",
          D: "4."
        },
        answer: "C",
        referenceNote: "Theo bảng đáp án chính thức Đề cương CK I (Phần I – Bài 9 – Câu 4): C. 3 hình chiếu vuông góc cơ bản (đứng, bằng, cạnh)."
      },
      {
        id: "mcq-b9-c5",
        type: "mcq",
        section: "Phần I: Trắc nghiệm nhiều phương án lựa chọn",
        chapterId: "ch2",
        lessonId: "bai-9",
        orderInSource: 51,
        sourceLabel: "Phần I – Bài 9 – Câu 5",
        question: "Bước 1 của quy trình vẽ hình chiếu vuông góc là:",
        options: {
          A: "Phân tích vật thể và chọn hướng chiếu.",
          B: "Vẽ ba hình chiếu của hình hộp chữ nhật bao ngoài vật thể bằng nét liền mảnh.",
          C: "Vẽ các bộ phận của vật thể bằng nét liền mảnh.",
          D: "Hoàn thiện các nét vẽ theo đúng tiêu chuẩn, ghi kích thước."
        },
        answer: "A",
        referenceNote: "Theo bảng đáp án chính thức Đề cương CK I (Phần I – Bài 9 – Câu 5): A. Phân tích vật thể và chọn hướng chiếu (đối chiếu Phần II – Câu 7)."
      },
      {
        id: "mcq-b9-c6",
        type: "mcq",
        section: "Phần I: Trắc nghiệm nhiều phương án lựa chọn",
        chapterId: "ch2",
        lessonId: "bai-9",
        orderInSource: 52,
        sourceLabel: "Phần I – Bài 9 – Câu 6",
        question: "Trong phương pháp chiếu góc thứ nhất, vị trí của hình chiếu bằng và hình chiếu cạnh so với hình chiếu đứng lần lượt là:",
        options: {
          A: "Nằm phía dưới hình chiếu đứng và nằm bên phải hình chiếu đứng.",
          B: "Nằm phía trên hình chiếu đứng và nằm bên trái hình chiếu đứng.",
          C: "Nằm phía dưới hình chiếu đứng và nằm bên trái hình chiếu đứng.",
          D: "Nằm phía trên hình chiếu đứng và nằm bên phải hình chiếu đứng."
        },
        answer: "A",
        referenceNote: "Theo bảng đáp án chính thức Đề cương CK I (Phần I – Bài 9 – Câu 6): A. Hình chiếu bằng nằm phía dưới hình chiếu đứng; hình chiếu cạnh nằm bên phải hình chiếu đứng."
      },
      {
        id: "mcq-b9-c7",
        type: "mcq",
        section: "Phần I: Trắc nghiệm nhiều phương án lựa chọn",
        chapterId: "ch2",
        lessonId: "bai-9",
        orderInSource: 53,
        sourceLabel: "Phần I – Bài 9 – Câu 7",
        question: "Trong phương pháp chiếu góc thứ nhất, hướng chiếu từ trên xuống sẽ cho ta hình chiếu nào?",
        options: {
          A: "Hình chiếu bằng.",
          B: "Hình chiếu đứng.",
          C: "Hình chiếu cạnh.",
          D: "Hình chiếu trục đo."
        },
        answer: "A",
        referenceNote: "Theo bảng đáp án chính thức Đề cương CK I (Phần I – Bài 9 – Câu 7): A. Hình chiếu bằng."
      },

      // --- BÀI 10 (7 câu) ---
      {
        id: "mcq-b10-c1",
        type: "mcq",
        section: "Phần I: Trắc nghiệm nhiều phương án lựa chọn",
        chapterId: "ch2",
        lessonId: "bai-10",
        orderInSource: 54,
        sourceLabel: "Phần I – Bài 10 – Câu 1",
        question: "Có mấy loại hình cắt cơ bản?",
        options: {
          A: "1.",
          B: "2.",
          C: "3.",
          D: "4."
        },
        answer: "C",
        referenceNote: "Theo bảng đáp án chính thức Đề cương CK I (Phần I – Bài 10 – Câu 1): C. 3 loại (hình cắt toàn bộ, hình cắt bán phần, hình cắt cục bộ)."
      },
      {
        id: "mcq-b10-c2",
        type: "mcq",
        section: "Phần I: Trắc nghiệm nhiều phương án lựa chọn",
        chapterId: "ch2",
        lessonId: "bai-10",
        orderInSource: 55,
        sourceLabel: "Phần I – Bài 10 – Câu 2",
        question: "Hình cắt cục bộ có đường giới hạn giữa phần hình cắt và phần hình chiếu là nét:",
        options: {
          A: "Liền đậm.",
          B: "Liền mảnh.",
          C: "Lượn sóng.",
          D: "Đứt mảnh."
        },
        answer: "C",
        referenceNote: "Theo bảng đáp án chính thức Đề cương CK I (Phần I – Bài 10 – Câu 2): C. Lượn sóng."
      },
      {
        id: "mcq-b10-c3",
        type: "mcq",
        section: "Phần I: Trắc nghiệm nhiều phương án lựa chọn",
        chapterId: "ch2",
        lessonId: "bai-10",
        orderInSource: 56,
        sourceLabel: "Phần I – Bài 10 – Câu 3",
        question: "Có mấy loại mặt cắt?",
        options: {
          A: "1.",
          B: "2.",
          C: "3.",
          D: "4."
        },
        answer: "B",
        referenceNote: "Theo bảng đáp án chính thức Đề cương CK I (Phần I – Bài 10 – Câu 3): B. 2 loại (mặt cắt rời và mặt cắt chập)."
      },
      {
        id: "mcq-b10-c4",
        type: "mcq",
        section: "Phần I: Trắc nghiệm nhiều phương án lựa chọn",
        chapterId: "ch2",
        lessonId: "bai-10",
        orderInSource: 57,
        sourceLabel: "Phần I – Bài 10 – Câu 4",
        question: "Quy trình vẽ hình cắt gồm mấy bước?",
        options: {
          A: "1.",
          B: "2.",
          C: "3.",
          D: "4."
        },
        answer: "C",
        referenceNote: "Theo bảng đáp án chính thức Đề cương CK I (Phần I – Bài 10 – Câu 4): C. 3 bước."
      },
      {
        id: "mcq-b10-c5",
        type: "mcq",
        section: "Phần I: Trắc nghiệm nhiều phương án lựa chọn",
        chapterId: "ch2",
        lessonId: "bai-10",
        orderInSource: 58,
        sourceLabel: "Phần I – Bài 10 – Câu 5",
        question: "Công dụng chính của hình cắt và mặt cắt trên bản vẽ kĩ thuật là gì?",
        options: {
          A: "Biểu diễn rõ ràng hình dạng, cấu tạo bên trong bị che khuất của vật thể.",
          B: "Thể hiện màu sắc và độ bóng bề mặt bên ngoài của vật thể.",
          C: "Thay thế hoàn toàn ba hình chiếu vuông góc của vật thể.",
          D: "Xác định khối lượng và giá thành chế tạo vật thể."
        },
        answer: "A",
        referenceNote: "Theo bảng đáp án chính thức Đề cương CK I (Phần I – Bài 10 – Câu 5): A. Biểu diễn rõ ràng hình dạng, cấu tạo bên trong bị che khuất của vật thể."
      },
      {
        id: "mcq-b10-c6",
        type: "mcq",
        section: "Phần I: Trắc nghiệm nhiều phương án lựa chọn",
        chapterId: "ch2",
        lessonId: "bai-10",
        orderInSource: 59,
        sourceLabel: "Phần I – Bài 10 – Câu 6",
        question: "Đối với vật thể có cấu tạo đối xứng, loại hình cắt nào thường được sử dụng để vừa thể hiện cấu tạo bên trong vừa thể hiện hình dạng bên ngoài?",
        options: {
          A: "Hình cắt bán phần (một nửa).",
          B: "Hình cắt toàn bộ.",
          C: "Hình cắt cục bộ.",
          D: "Mặt cắt rời."
        },
        answer: "A",
        referenceNote: "Theo bảng đáp án chính thức Đề cương CK I (Phần I – Bài 10 – Câu 6): A. Hình cắt bán phần (một nửa)."
      },
      {
        id: "mcq-b10-c7",
        type: "mcq",
        section: "Phần I: Trắc nghiệm nhiều phương án lựa chọn",
        chapterId: "ch2",
        lessonId: "bai-10",
        orderInSource: 60,
        sourceLabel: "Phần I – Bài 10 – Câu 7",
        question: "Trên hình cắt và mặt cắt, phần vật thể bị mặt phẳng cắt đi qua được kẻ các đường gạch gạch bằng loại nét nào?",
        options: {
          A: "Nét liền mảnh, nghiêng 45°.",
          B: "Nét liền đậm, nghiêng 45°.",
          C: "Nét đứt mảnh, nghiêng 30°.",
          D: "Nét gạch dài chấm mảnh, nghiêng 60°."
        },
        answer: "A",
        referenceNote: "Theo bảng đáp án chính thức Đề cương CK I (Phần I – Bài 10 – Câu 7): A. Nét liền mảnh, nghiêng 45°."
      },

      // ============================================================
      // PHẦN II: TRẮC NGHIỆM ĐÚNG / SAI (14 CÂU - MỖI CÂU 4 Ý)
      // ============================================================

      {
        id: "tf-c1",
        type: "tf",
        section: "Phần II: Trắc nghiệm Đúng / Sai",
        chapterId: "ch1",
        lessonId: "bai-6",
        orderInSource: 61,
        sourceLabel: "Phần II – Câu 1",
        question: "Khi tìm hiểu về cuộc cách mạng công nghiệp lần thứ nhất, các nhận định sau đây đúng hay sai?",
        statements: [
          {
            key: "a",
            text: "Khởi phát từ cuối thế kỉ XVIII tại nước Anh, sau đó lan rộng ra châu Âu, Hoa Kì và các nước trên thế giới.",
            answer: true,
            note: "Đáp án chính thức (Phần II – Câu 1a): Đúng (Đ)."
          },
          {
            key: "b",
            text: "Thành tựu nổi bật là máy hơi nước, máy dệt vải, luyện thép, giúp ngành dệt may, luyện kim và giao thông phát triển mạnh mẽ.",
            answer: true,
            note: "Đáp án chính thức (Phần II – Câu 1b): Đúng (Đ)."
          },
          {
            key: "c",
            text: "Đặc trưng của cuộc cách mạng công nghiệp lần thứ nhất là năng lượng hơi nước và năng lượng điện.",
            answer: false,
            note: "Đáp án chính thức (Phần II – Câu 1c): Sai (S). Năng lượng điện là đặc trưng của cuộc cách mạng công nghiệp lần thứ hai."
          },
          {
            key: "d",
            text: "Năm 1814, George Stephenson (Anh) chế tạo thành công đầu máy xe lửa chạy bằng động cơ hơi nước.",
            answer: true,
            note: "Đáp án chính thức (Phần II – Câu 1d): Đúng (Đ)."
          }
        ]
      },
      {
        id: "tf-c2",
        type: "tf",
        section: "Phần II: Trắc nghiệm Đúng / Sai",
        chapterId: "ch1",
        lessonId: "bai-6",
        orderInSource: 62,
        sourceLabel: "Phần II – Câu 2",
        question: "Khi nói về cuộc cách mạng công nghiệp lần thứ hai, các nhận định sau đây đúng hay sai?",
        statements: [
          {
            key: "a",
            text: "Bắt đầu từ cuối thế kỉ XIX, gắn liền với sự phát triển công nghiệp của Anh, Đức, Hoa Kì.",
            answer: true,
            note: "Đáp án chính thức (Phần II – Câu 2a): Đúng (Đ)."
          },
          {
            key: "b",
            text: "Thành tựu tiêu biểu là Thomas Edison khai trương nhà máy điện đầu tiên trên thế giới và sự ra đời của ô tô sử dụng động cơ đốt trong.",
            answer: true,
            note: "Đáp án chính thức (Phần II – Câu 2b): Đúng (Đ)."
          },
          {
            key: "c",
            text: "Đặc điểm nổi bật là sử dụng năng lượng điện và dây chuyền sản xuất hàng loạt quy mô lớn.",
            answer: true,
            note: "Đáp án chính thức (Phần II – Câu 2c): Đúng (Đ)."
          },
          {
            key: "d",
            text: "Mở đầu kỉ nguyên điện khí hóa, tạo đà phát triển cho các ngành công nghiệp khác và hình thành lực lượng lao động mới.",
            answer: true,
            note: "Đáp án chính thức (Phần II – Câu 2d): Đúng (Đ)."
          }
        ]
      },
      {
        id: "tf-c3",
        type: "tf",
        section: "Phần II: Trắc nghiệm Đúng / Sai",
        chapterId: "ch1",
        lessonId: "bai-7",
        orderInSource: 63,
        sourceLabel: "Phần II – Câu 3",
        question: "Khi nói về nghề nghiệp thuộc nhóm ngành cơ khí, các nhận định sau đây đúng hay sai?",
        statements: [
          {
            key: "a",
            text: "Là nhóm ngành đào tạo tập trung vào áp dụng nguyên lí toán học và khoa học để thiết kế, chế tạo và vận hành các hệ thống, thiết bị cơ khí.",
            answer: true,
            note: "Đáp án chính thức (Phần II – Câu 3a): Đúng (Đ)."
          },
          {
            key: "b",
            text: "Một số nghề thuộc nhóm ngành này là sửa chữa cơ khí, cơ khí chế tạo, chế tạo khuôn mẫu, kĩ thuật lắp đặt điện và điều khiển trong công nghiệp.",
            answer: false,
            note: "Đáp án chính thức (Phần II – Câu 3b): Sai (S). Kĩ thuật lắp đặt điện và điều khiển trong công nghiệp thuộc nhóm ngành điện, điện tử và viễn thông."
          },
          {
            key: "c",
            text: "Người làm nghề cơ khí cần có khả năng đọc hiểu bản vẽ kĩ thuật, sử dụng thành thạo các dụng cụ, máy gia công cơ khí.",
            answer: true,
            note: "Đáp án chính thức (Phần II – Câu 3c): Đúng (Đ)."
          },
          {
            key: "d",
            text: "Triển vọng phát triển hiện nay là nhu cầu nhân lực ngày càng cao phục vụ quá trình công nghiệp hóa trong nước và xuất khẩu lao động.",
            answer: true,
            note: "Đáp án chính thức (Phần II – Câu 3d): Đúng (Đ)."
          }
        ]
      },
      {
        id: "tf-c4",
        type: "tf",
        section: "Phần II: Trắc nghiệm Đúng / Sai",
        chapterId: "ch1",
        lessonId: "bai-7",
        orderInSource: 64,
        sourceLabel: "Phần II – Câu 4",
        question: "Khi nói về nghề nghiệp thuộc nhóm ngành điện, điện tử và viễn thông, các nhận định sau đây đúng hay sai?",
        statements: [
          {
            key: "a",
            text: "Là nhóm ngành áp dụng các nguyên lí của toán học và khoa học để thiết kế, phát triển và vận hành hệ thống điện, điện tử và viễn thông.",
            answer: true,
            note: "Đáp án chính thức (Phần II – Câu 4a): Đúng (Đ)."
          },
          {
            key: "b",
            text: "Một số nghề tiêu biểu gồm kĩ thuật lắp đặt điện và điều khiển trong công nghiệp, hệ thống điện, vận hành nhà máy điện gió, điện mặt trời.",
            answer: true,
            note: "Đáp án chính thức (Phần II – Câu 4b): Đúng (Đ)."
          },
          {
            key: "c",
            text: "Yêu cầu của người lao động là có hiểu biết về thiết bị điện, biết sử dụng, vận hành các thiết bị đo lường và điều khiển tự động.",
            answer: true,
            note: "Đáp án chính thức (Phần II – Câu 4c): Đúng (Đ)."
          },
          {
            key: "d",
            text: "Triển vọng phát triển của ngành này đang thu hẹp dần do các hệ thống điện tự động không còn cần con người giám sát.",
            answer: false,
            note: "Đáp án chính thức (Phần II – Câu 4d): Sai (S)."
          }
        ]
      },
      {
        id: "tf-c5",
        type: "tf",
        section: "Phần II: Trắc nghiệm Đúng / Sai",
        chapterId: "ch2",
        lessonId: "bai-8",
        orderInSource: 65,
        sourceLabel: "Phần II – Câu 5",
        question: "Khi nói về vai trò của bản vẽ kĩ thuật trong sản xuất và đời sống, các nhận định sau đây đúng hay sai?",
        statements: [
          {
            key: "a",
            text: "Bản vẽ kĩ thuật là tài liệu kĩ thuật diễn tả hình dạng, kết cấu, kích thước, vật liệu và yêu cầu kĩ thuật của sản phẩm.",
            answer: true,
            note: "Đáp án chính thức (Phần II – Câu 5a): Đúng (Đ)."
          },
          {
            key: "b",
            text: "Vai trò trong đời sống là thể hiện ý tưởng nhà thiết kế, làm căn cứ chế tạo, thi công và kiểm tra, đánh giá sản phẩm.",
            answer: false,
            note: "Đáp án chính thức (Phần II – Câu 5b): Sai (S). Nội dung nêu trên là vai trò của bản vẽ kĩ thuật trong sản xuất."
          },
          {
            key: "c",
            text: "Vai trò trong sản xuất là minh họa cho hướng dẫn sử dụng sản phẩm và hỗ trợ người tiêu dùng bảo dưỡng thiết bị.",
            answer: false,
            note: "Đáp án chính thức (Phần II – Câu 5c): Sai (S). Minh họa cho hướng dẫn sử dụng là vai trò trong đời sống."
          },
          {
            key: "d",
            text: "Bản vẽ kĩ thuật phải được lập theo các quy tắc thống nhất quy định trong tiêu chuẩn quốc gia (TCVN) hoặc quốc tế (ISO).",
            answer: true,
            note: "Đáp án chính thức (Phần II – Câu 5d): Đúng (Đ)."
          }
        ]
      },
      {
        id: "tf-c6",
        type: "tf",
        section: "Phần II: Trắc nghiệm Đúng / Sai",
        chapterId: "ch2",
        lessonId: "bai-9",
        orderInSource: 66,
        sourceLabel: "Phần II – Câu 6",
        question: "Trong phương pháp chiếu góc thứ nhất, các nhận định sau đây đúng hay sai?",
        statements: [
          {
            key: "a",
            text: "Hướng chiếu từ trước vào thu được hình chiếu đứng trên mặt phẳng hình chiếu đứng.",
            answer: true,
            note: "Đáp án chính thức (Phần II – Câu 6a): Đúng (Đ)."
          },
          {
            key: "b",
            text: "Hướng chiếu từ trên xuống thu được hình chiếu cạnh trên mặt phẳng hình chiếu cạnh.",
            answer: false,
            note: "Đáp án chính thức (Phần II – Câu 6b): Sai (S). Hướng chiếu từ trên xuống thu được hình chiếu bằng trên mặt phẳng hình chiếu bằng."
          },
          {
            key: "c",
            text: "Hướng chiếu từ trái sang thu được hình chiếu bằng trên mặt phẳng hình chiếu bằng.",
            answer: false,
            note: "Đáp án chính thức (Phần II – Câu 6c): Sai (S). Hướng chiếu từ trái sang thu được hình chiếu cạnh trên mặt phẳng hình chiếu cạnh."
          },
          {
            key: "d",
            text: "Sau khi xoay các mặt phẳng hình chiếu, hình chiếu bằng nằm dưới hình chiếu đứng và hình chiếu cạnh nằm bên phải hình chiếu đứng.",
            answer: true,
            note: "Đáp án chính thức (Phần II – Câu 6d): Đúng (Đ)."
          }
        ]
      },
      {
        id: "tf-c7",
        type: "tf",
        section: "Phần II: Trắc nghiệm Đúng / Sai",
        chapterId: "ch2",
        lessonId: "bai-9",
        orderInSource: 67,
        sourceLabel: "Phần II – Câu 7",
        question: "Về quy trình vẽ các hình chiếu vuông góc của một vật thể đơn giản, các nhận định sau đây đúng hay sai?",
        statements: [
          {
            key: "a",
            text: "Bước 1 là phân tích vật thể thành các khối hình học đơn giản và chọn các hướng chiếu thích hợp.",
            answer: true,
            note: "Đáp án chính thức (Phần II – Câu 7a): Đúng (Đ)."
          },
          {
            key: "b",
            text: "Bước 2 là vẽ chi tiết từng bộ phận nhỏ của vật thể bằng nét liền đậm ngay từ đầu.",
            answer: false,
            note: "Đáp án chính thức (Phần II – Câu 7b): Sai (S). Bước 2 là vẽ ba hình chiếu của hình hộp chữ nhật bao ngoài vật thể bằng nét liền mảnh."
          },
          {
            key: "c",
            text: "Bước 3 là vẽ ba hình chiếu của hình hộp chữ nhật bao ngoài vật thể bằng nét liền mảnh.",
            answer: false,
            note: "Đáp án chính thức (Phần II – Câu 7c): Sai (S). Nội dung này thuộc Bước 2; Bước 3 là vẽ các bộ phận của vật thể bằng nét liền mảnh."
          },
          {
            key: "d",
            text: "Bước 4 là tô đậm các nét thấy, vẽ nét khuất theo đúng tiêu chuẩn và ghi đầy đủ kích thước.",
            answer: true,
            note: "Đáp án chính thức (Phần II – Câu 7d): Đúng (Đ)."
          }
        ]
      },
      {
        id: "tf-c8",
        type: "tf",
        section: "Phần II: Trắc nghiệm Đúng / Sai",
        chapterId: "ch2",
        lessonId: "bai-10",
        orderInSource: 68,
        sourceLabel: "Phần II – Câu 8",
        question: "Khi tìm hiểu về khái niệm và kí hiệu hình cắt, mặt cắt, các nhận định sau đây đúng hay sai?",
        statements: [
          {
            key: "a",
            text: "Mặt cắt là hình biểu diễn phần vật thể nằm trực tiếp trên mặt phẳng cắt.",
            answer: true,
            note: "Đáp án chính thức (Phần II – Câu 8a): Đúng (Đ)."
          },
          {
            key: "b",
            text: "Hình cắt là hình biểu diễn bao gồm mặt cắt và hình chiếu của phần vật thể còn lại nằm phía sau mặt phẳng cắt.",
            answer: true,
            note: "Đáp án chính thức (Phần II – Câu 8b): Đúng (Đ)."
          },
          {
            key: "c",
            text: "Kí hiệu hình cắt và mặt cắt gồm nét cắt chỉ vị trí mặt phẳng cắt, mũi tên chỉ hướng chiếu và chữ cái in hoa đặt tên.",
            answer: true,
            note: "Đáp án chính thức (Phần II – Câu 8c): Đúng (Đ)."
          },
          {
            key: "d",
            text: "Trên hình cắt và mặt cắt, phần vật thể bị cắt qua được kẻ đường gạch gạch bằng nét liền đậm.",
            answer: false,
            note: "Đáp án chính thức (Phần II – Câu 8d): Sai (S). Đường gạch gạch được kẻ bằng nét liền mảnh, nghiêng 45°."
          }
        ]
      },
      {
        id: "tf-c9",
        type: "tf",
        section: "Phần II: Trắc nghiệm Đúng / Sai",
        chapterId: "ch2",
        lessonId: "bai-10",
        orderInSource: 69,
        sourceLabel: "Phần II – Câu 9",
        question: "Về phân loại hình cắt và mặt cắt trên bản vẽ kĩ thuật, các nhận định sau đây đúng hay sai?",
        statements: [
          {
            key: "a",
            text: "Hình cắt bán phần là hình biểu diễn gồm một nửa là hình chiếu và nửa đối xứng còn lại là hình cắt, dùng cho vật thể đối xứng.",
            answer: true,
            note: "Đáp án chính thức (Phần II – Câu 9a): Đúng (Đ)."
          },
          {
            key: "b",
            text: "Hình cắt toàn bộ là biểu diễn một phần nhỏ vật thể dưới dạng hình cắt và giới hạn bằng nét lượn sóng.",
            answer: false,
            note: "Đáp án chính thức (Phần II – Câu 9b): Sai (S). Đặc điểm trên là của hình cắt cục bộ."
          },
          {
            key: "c",
            text: "Hình cắt cục bộ là dùng một mặt phẳng cắt để cắt xuyên suốt toàn bộ chiều dài vật thể.",
            answer: false,
            note: "Đáp án chính thức (Phần II – Câu 9c): Sai (S). Đặc điểm trên là của hình cắt toàn bộ."
          },
          {
            key: "d",
            text: "Mặt cắt rời được vẽ ở bên ngoài hình chiếu, còn mặt cắt chập được vẽ ngay trực tiếp lên trên hình chiếu tương ứng.",
            answer: true,
            note: "Đáp án chính thức (Phần II – Câu 9d): Đúng (Đ)."
          }
        ]
      },
      {
        id: "tf-c10",
        type: "tf",
        section: "Phần II: Trắc nghiệm Đúng / Sai",
        chapterId: "ch1",
        lessonId: "bai-6",
        orderInSource: 70,
        sourceLabel: "Phần II – Câu 10",
        question: "Trong một nhà máy sản xuất ô tô hiện đại ứng dụng thành tựu của cuộc cách mạng công nghiệp lần thứ ba và thứ tư, các nhận định sau đây đúng hay sai?",
        statements: [
          {
            key: "a",
            text: "Việc sử dụng dây chuyền robot tự động hóa lập trình sẵn để hàn và sơn khung xe là thành tựu đặc trưng của cách mạng công nghiệp lần thứ ba.",
            answer: true,
            note: "Đáp án chính thức (Phần II – Câu 10a): Đúng (Đ)."
          },
          {
            key: "b",
            text: "Hệ thống cảm biến IoT thu thập dữ liệu vận hành theo thời gian thực kết hợp trí tuệ nhân tạo (AI) dự báo bảo trì thuộc về cách mạng công nghiệp lần thứ tư.",
            answer: true,
            note: "Đáp án chính thức (Phần II – Câu 10b): Đúng (Đ)."
          },
          {
            key: "c",
            text: "Cuộc cách mạng công nghiệp lần thứ tư chỉ tác động đến lĩnh vực chế tạo máy móc, không làm thay đổi phương thức kinh doanh và dịch vụ.",
            answer: false,
            note: "Đáp án chính thức (Phần II – Câu 10c): Sai (S)."
          },
          {
            key: "d",
            text: "Sự phát triển của cách mạng công nghiệp lần thứ tư đòi hỏi người lao động phải không ngừng học tập, nâng cao kĩ năng số và tư duy sáng tạo.",
            answer: true,
            note: "Đáp án chính thức (Phần II – Câu 10d): Đúng (Đ)."
          }
        ]
      },
      {
        id: "tf-c11",
        type: "tf",
        section: "Phần II: Trắc nghiệm Đúng / Sai",
        chapterId: "ch1",
        lessonId: "bai-7",
        orderInSource: 71,
        sourceLabel: "Phần II – Câu 11",
        question: "Bạn Minh là học sinh lớp 10 yêu thích lắp ráp mạch điện tử, học tốt các môn Toán, Vật lí và Công nghệ, đang tìm hiểu định hướng nghề nghiệp tương lai. Các nhận định sau đây đúng hay sai?",
        statements: [
          {
            key: "a",
            text: "Nhóm ngành điện, điện tử và viễn thông là lựa chọn phù hợp với sở thích và năng lực học tập hiện tại của bạn Minh.",
            answer: true,
            note: "Đáp án chính thức (Phần II – Câu 11a): Đúng (Đ)."
          },
          {
            key: "b",
            text: "Nếu theo học ngành kĩ thuật điều khiển và tự động hóa, Minh chỉ có thể làm việc tại các công ty sản xuất cơ khí truyền thống.",
            answer: false,
            note: "Đáp án chính thức (Phần II – Câu 11b): Sai (S)."
          },
          {
            key: "c",
            text: "Việc xem xét sở thích, năng lực bản thân kết hợp với nhu cầu của thị trường lao động là những căn cứ quan trọng khi chọn nghề.",
            answer: true,
            note: "Đáp án chính thức (Phần II – Câu 11c): Đúng (Đ)."
          },
          {
            key: "d",
            text: "Trong thời đại công nghệ số, người làm nghề kĩ thuật điện tử không cần tuân thủ các quy tắc an toàn lao động vì đã có thiết bị bảo vệ tự động.",
            answer: false,
            note: "Đáp án chính thức (Phần II – Câu 11d): Sai (S)."
          }
        ]
      },
      {
        id: "tf-c12",
        type: "tf",
        section: "Phần II: Trắc nghiệm Đúng / Sai",
        chapterId: "ch2",
        lessonId: "bai-8",
        orderInSource: 72,
        sourceLabel: "Phần II – Câu 12",
        question: "Một kĩ thuật viên lập bản vẽ chế tạo một chi tiết máy nhỏ có chiều dài thực tế là 40 mm và đường kính lỗ trụ là 12 mm trên khổ giấy A4 theo tỉ lệ 2 : 1. Các nhận định sau đây đúng hay sai?",
        statements: [
          {
            key: "a",
            text: "Tỉ lệ 2 : 1 được sử dụng trên bản vẽ này là tỉ lệ phóng to giúp quan sát rõ cấu tạo chi tiết nhỏ.",
            answer: true,
            note: "Đáp án chính thức (Phần II – Câu 12a): Đúng (Đ)."
          },
          {
            key: "b",
            text: "Khi vẽ trên giấy A4, chiều dài của chi tiết máy được vẽ dài 80 mm nhưng con số kích thước ghi trên bản vẽ vẫn là 40.",
            answer: true,
            note: "Đáp án chính thức (Phần II – Câu 12b): Đúng (Đ)."
          },
          {
            key: "c",
            text: "Đường kính lỗ trụ trên bản vẽ được ghi kí hiệu là R12 để người thợ dễ dàng gia công.",
            answer: false,
            note: "Đáp án chính thức (Phần II – Câu 12c): Sai (S). Đường kính được ghi kí hiệu Ø, còn R dùng để chỉ bán kính."
          },
          {
            key: "d",
            text: "Đường tâm của lỗ trụ và trục đối xứng của chi tiết được biểu diễn bằng nét gạch dài chấm mảnh.",
            answer: true,
            note: "Đáp án chính thức (Phần II – Câu 12d): Đúng (Đ)."
          }
        ]
      },
      {
        id: "tf-c13",
        type: "tf",
        section: "Phần II: Trắc nghiệm Đúng / Sai",
        chapterId: "ch2",
        lessonId: "bai-9",
        orderInSource: 73,
        sourceLabel: "Phần II – Câu 13",
        question: "Quan sát một khối lăng trụ tam giác đều đặt đứng có đáy là tam giác đều nằm song song với mặt phẳng hình chiếu bằng và một mặt bên song song với mặt phẳng hình chiếu đứng. Khi chiếu vật thể theo phương pháp chiếu góc thứ nhất, các nhận định sau đây đúng hay sai?",
        statements: [
          {
            key: "a",
            text: "Hình chiếu đứng của khối lăng trụ tam giác đều có dạng hình chữ nhật.",
            answer: true,
            note: "Đáp án chính thức (Phần II – Câu 13a): Đúng (Đ)."
          },
          {
            key: "b",
            text: "Hình chiếu bằng của khối lăng trụ tam giác đều có dạng hình tam giác đều.",
            answer: true,
            note: "Đáp án chính thức (Phần II – Câu 13b): Đúng (Đ)."
          },
          {
            key: "c",
            text: "Hình chiếu cạnh của khối lăng trụ tam giác đều có dạng hình tam giác cân.",
            answer: false,
            note: "Đáp án chính thức (Phần II – Câu 13c): Sai (S)."
          },
          {
            key: "d",
            text: "Chiều cao của hình chiếu đứng luôn bằng chiều cao của hình chiếu cạnh.",
            answer: true,
            note: "Đáp án chính thức (Phần II – Câu 13d): Đúng (Đ)."
          }
        ]
      },
      {
        id: "tf-c14",
        type: "tf",
        section: "Phần II: Trắc nghiệm Đúng / Sai",
        chapterId: "ch2",
        lessonId: "bai-10",
        orderInSource: 74,
        sourceLabel: "Phần II – Câu 14",
        question: "Khi cần biểu diễn cấu tạo của một chiếc trục bậc bằng thép có rãnh then ở giữa (chi tiết đặc, không có lỗ rỗng dọc trục), người thiết kế sử dụng phương pháp biểu diễn mặt cắt. Các nhận định sau đây đúng hay sai?",
        statements: [
          {
            key: "a",
            text: "Sử dụng mặt cắt rời hoặc mặt cắt chập giúp thể hiện rõ hình dạng và chiều sâu của rãnh then trên trục.",
            answer: true,
            note: "Đáp án chính thức (Phần II – Câu 14a): Đúng (Đ)."
          },
          {
            key: "b",
            text: "Nếu dùng mặt cắt chập, đường bao của mặt cắt được vẽ bằng nét liền đậm đè lên hình chiếu của trục.",
            answer: false,
            note: "Đáp án chính thức (Phần II – Câu 14b): Sai (S)."
          },
          {
            key: "c",
            text: "Nếu dùng mặt cắt rời, đường bao của mặt cắt được vẽ bằng nét liền đậm và đặt ở ngoài hình chiếu, liên hệ bằng nét gạch dài chấm mảnh.",
            answer: true,
            note: "Đáp án chính thức (Phần II – Câu 14c): Đúng (Đ)."
          },
          {
            key: "d",
            text: "Việc sử dụng mặt cắt giúp bản vẽ rõ ràng hơn, tránh phải vẽ thêm nhiều hình chiếu phụ phức tạp.",
            answer: true,
            note: "Đáp án chính thức (Phần II – Câu 14d): Đúng (Đ)."
          }
        ]
      }
    ]
  };

  global.STUDY_DATA = STUDY_DATA;
})(window);
