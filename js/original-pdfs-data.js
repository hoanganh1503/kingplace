/**
 * Kingplace — Danh mục Tài liệu bản gốc (PDF nguyên bản)
 * Mọi file PDF người dùng gửi đều được giữ nguyên vẹn tại docs/pdfs/
 * và hiển thị tách biệt khỏi mục Tài liệu biên soạn / chuẩn hóa / ghi chú.
 */
(function (global) {
  "use strict";

  global.ORIGINAL_PDFS_CATALOG = {
    "vat-ly-dai-cuong-2": [
      {
        id: "pdf-vl2-lythuyet-htht",
        title: "Bộ câu hỏi Lý thuyết VLĐC 2 (2025.1 — CLB HTHT)",
        originalName: "Bộ câu hỏi Lý thuyết VLDC2 2025.1 - CLB HTHT.pdf",
        url: "docs/pdfs/vl2/Bo-cau-hoi-Ly-thuyet-VLDC2-2025.1-CLB-HTHT.pdf",
        sizeText: "16,0 MB",
        tag: "Lý thuyết tự luận · 46 trang",
        note: "Bản PDF gốc nguyên vẹn từ CLB HTHT. Bản đã kiểm chứng, chỉnh sửa đầy đủ 25 câu (HTML & PDF riêng) nằm ở mục Tài liệu biên soạn bên dưới."
      },
      {
        id: "pdf-vl2-congthuc",
        title: "Tổng hợp Công thức Vật lý Đại cương 2 (PH1120)",
        originalName: "Công_thức_VL2_(PH1120).pdf",
        url: "docs/pdfs/vl2/Cong-thuc-VL2-PH1120.pdf",
        sizeText: "1,3 MB",
        tag: "Công thức · 9 trang",
        note: "Bản PDF gốc nguyên vẹn dùng làm nguồn kiểm chứng công thức & sơ đồ tư duy VLĐC 2."
      }
    ],
    "vat-ly-dai-cuong-3": [
      {
        id: "pdf-vl3-congthuc",
        title: "Tổng hợp Công thức Vật lý Đại cương 3 (PH1130 & PH1131)",
        originalName: "Công_thức_VL3_(PH1130_PH1131).pdf",
        url: "docs/pdfs/vl3/Cong-thuc-VL3-PH1130-PH1131.pdf",
        sizeText: "357 KB",
        tag: "Công thức · 6 chương",
        note: "Bản PDF gốc nguyên vẹn tổng hợp công thức PH1130/PH1131."
      },
      {
        id: "pdf-vl3-decuong",
        title: "Đề cương chi tiết học phần VLĐC 3 (PH1131)",
        originalName: "2017.1.0-VLĐC-3-PH1131.pdf",
        url: "docs/pdfs/vl3/De-cuong-hoc-phan-VLDC3-PH1131.pdf",
        sizeText: "429 KB",
        tag: "Đề cương 15 tuần",
        note: "Bản PDF đề cương học phần gốc của trường."
      },
      {
        id: "pdf-vl3-dethi",
        title: "Tuyển tập Đề thi tham khảo VLĐC 3 (PH1131-26)",
        originalName: "PH1131-26.pdf",
        url: "docs/pdfs/vl3/De-thi-tham-khao-PH1131-26.pdf",
        sizeText: "878 KB",
        tag: "Đề tham khảo · 4 mã đề",
        note: "Bản PDF gốc tuyển tập đề thi tham khảo PH1131."
      }
    ],
    "triet-hoc-mac-lenin": [
      {
        id: "pdf-mln-decuong",
        title: "Đề cương Ôn tập Triết học Mác – Lênin (Bản chuẩn hóa)",
        originalName: "Đề_Cương_Ôn_Tập_Triết_Học_Mác_-_Lênin_(Chuẩn_Hóa).pdf",
        url: "docs/pdfs/mln/De-cuong-on-tap-Triet-hoc-Mac-Lenin-Chuan-Hoa.pdf",
        sizeText: "515 KB",
        tag: "Đề cương 15 câu",
        note: "Bản PDF gốc đầy đủ 15 câu đề cương ôn tập Triết học Mác – Lênin."
      }
    ],
    "tin-hieu-he-thong": [
      {
        id: "pdf-thht-ch1",
        title: "Chương 1: Tín hiệu liên tục (Signal)",
        originalName: "CH1_Signal_Vietnamese_(1).pdf",
        url: "docs/pdfs/thht/CH1-Signal-Vietnamese.pdf",
        sizeText: "1,4 MB",
        tag: "Slide PDF · Chương 1",
        note: "Bản PDF slide bài giảng gốc Chương 1 — EE2000."
      },
      {
        id: "pdf-thht-ch2",
        title: "Chương 2: Hệ thống liên tục (Systems)",
        originalName: "Ch2_Systems_Vietnamese.pdf",
        url: "docs/pdfs/thht/CH2-Systems-Vietnamese.pdf",
        sizeText: "1,3 MB",
        tag: "Slide PDF · Chương 2",
        note: "Bản PDF slide bài giảng gốc Chương 2 — EE2000."
      },
      {
        id: "pdf-thht-ch3",
        title: "Chương 3: Chuỗi Fourier (Fourier Series)",
        originalName: "CH3_Fourier_Series_Vietnamese.pdf",
        url: "docs/pdfs/thht/CH3-Fourier-Series-Vietnamese.pdf",
        sizeText: "1,3 MB",
        tag: "Slide PDF · Chương 3",
        note: "Bản PDF slide bài giảng gốc Chương 3 — EE2000."
      },
      {
        id: "pdf-thht-ch4",
        title: "Chương 4: Biến đổi Fourier (Fourier Transform)",
        originalName: "CH4_Fourier_Transform_Vietnamese.pdf",
        url: "docs/pdfs/thht/CH4-Fourier-Transform-Vietnamese.pdf",
        sizeText: "1,3 MB",
        tag: "Slide PDF · Chương 4",
        note: "Bản PDF slide bài giảng gốc Chương 4 — EE2000."
      },
      {
        id: "pdf-thht-ch5",
        title: "Chương 5: Biến đổi Laplace (Laplace Transform)",
        originalName: "CH5_Laplace_transform_Vietnamese.pdf",
        url: "docs/pdfs/thht/CH5-Laplace-Transform-Vietnamese.pdf",
        sizeText: "1,1 MB",
        tag: "Slide PDF · Chương 5",
        note: "Bản PDF slide bài giảng gốc Chương 5 — EE2000."
      },
      {
        id: "pdf-thht-ch6",
        title: "Chương 6: Tín hiệu rời rạc & Biến đổi Z (Discrete Time)",
        originalName: "CH6_Discrete_Time_Vietnamese.pdf",
        url: "docs/pdfs/thht/CH6-Discrete-Time-Vietnamese.pdf",
        sizeText: "614 KB",
        tag: "Slide PDF · Chương 6",
        note: "Bản PDF slide bài giảng gốc Chương 6 — EE2000."
      }
    ],
    "tam-ly-hoc-ung-dung": [
      {
        id: "pdf-tlh-giaotrinh",
        title: "Giáo trình Tâm lý học đại cương (GS.TS. Nguyễn Quang Uẩn)",
        originalName: "Giáo_trình_Tâm_lý_học.pdf",
        url: "docs/pdfs/tlh/Giao-trinh-Tam-ly-hoc-dai-cuong-Nguyen-Quang-Uan.pdf",
        sizeText: "7,5 MB",
        tag: "Giáo trình gốc · 233 trang",
        note: "Bản PDF giáo trình Tâm lý học đại cương gốc (Nguyễn Quang Uẩn chủ biên, NXB ĐH Sư phạm) dùng làm nguồn đối chiếu chuẩn lý thuyết và đáp án."
      },
      {
        id: "pdf-tlh-tnkq",
        title: "Bộ 100 câu hỏi ôn tập Trắc nghiệm khách quan (Tham khảo)",
        originalName: "Cau_hoi_on_tapTNKQ_(_tham_khao).pdf",
        url: "docs/pdfs/tlh/Cau-hoi-on-tap-Trac-nghiem-Tam-ly-hoc-ung-dung.pdf",
        sizeText: "293 KB",
        tag: "100 câu TNKQ · 16 trang",
        note: "Bản PDF đề cương câu hỏi trắc nghiệm gốc (Câu 1–100). Toàn bộ 100 câu kèm đáp án chuẩn và giải thích chi tiết đã được nạp vào tab Trắc nghiệm Bản chất và Đề sưu tầm."
      }
    ]
  };
})(window);
