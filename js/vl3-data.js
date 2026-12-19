/**
 * Kingplace — Vật lý Đại cương III (PH1130 & PH1131)
 * Bổ sung:
 *  - 2 Tài liệu chuẩn KaTeX: Tổng hợp Công thức 6 Chương (Vũ Tiến Lâm) & Đề cương học phần 15 tuần
 *  - 18 Flashcards FSRS-5 đơn công thức (fc-vl3-19 -> fc-vl3-36) bổ sung đủ 36 thẻ
 *  - 30 Câu trắc nghiệm hiểu bản chất (qz-vl3-1 -> qz-vl3-30) bám sát 100% Đề cương học phần PH1131 (7 Chương)
 * (Lưu ý: 4 Đề tham khảo PH1131 Mã đề 01–04 đã nằm trọn vẹn trong js/exam-data-vl3.js)
 */
(function (global) {
  "use strict";

  var VL3_DOCS = [
    {
      id: "doc-vl3-congthuc-full",
      title: "Tổng hợp Công thức Vật lý Đại cương III (PH1130 & PH1131 — 6 Chương)",
      fileName: "Cong-thuc-VLDC3-PH1130-PH1131-Vu-Tien-Lam.pdf",
      fileKind: "pdf",
      hasOriginalFile: false,
      sourcePdfUrl: "docs/pdfs/vl3/Cong-thuc-VL3-PH1130-PH1131.pdf",
      sourcePdfTitle: "Công thức VL3 PH1130 & PH1131 (PDF gốc)",
      createdAt: 1765650000000,
      updatedAt: 1765650000000,
      content: [
        "# CÔNG THỨC VẬT LÝ ĐẠI CƯƠNG III — PH1130 & PH1131",
        "Biên soạn gốc: Vũ Tiến Lâm (Viện Vật lý Kỹ thuật — ĐHBK Hà Nội) — Chuẩn hóa công thức KaTeX.",
        "",
        "# CHƯƠNG I. GIAO THOA ÁNH SÁNG",
        "## 1. Điều kiện cực đại và cực tiểu giao thoa (2 nguồn kết hợp)",
        "- Cực đại giao thoa: $\\Delta L = L_1 - L_2 = k\\lambda \\quad (k = 0, \\pm 1, \\pm 2, \\dots)$.",
        "- Cực tiểu giao thoa: $\\Delta L = L_1 - L_2 = \\left(k + \\dfrac{1}{2}\\right)\\lambda \\quad (k = 0, \\pm 1, \\pm 2, \\dots)$.",
        "- Trong chân không hoặc không khí ($n \\approx 1$): $L_1 - L_2 = r_1 - r_2$.",
        "## 2. Bài toán vân giao thoa khe Young",
        "- Vị trí vân sáng bậc $k$: $x_s = k\\dfrac{\\lambda D}{a}$.",
        "- Vị trí vân tối thứ $k$: $x_t = (2k + 1)\\dfrac{\\lambda D}{2a}$.",
        "- Khoảng vân (bề rộng vân giao thoa): $i = \\dfrac{\\lambda D}{a}$.",
        "- Đặt bản mỏng bề dày $e$, chiết suất $n$ chắn sau một khe: $\\Delta L = \\dfrac{ax}{D} - (n - 1)e$, vân sáng trung tâm dịch chuyển một đoạn $x_0 = \\dfrac{(n - 1)eD}{a}$ **về phía khe đặt bản mỏng**.",
        "- Dịch chuyển nguồn sáng $S$ đoạn $x_0$ song song với $S_1 S_2$: hệ vân dịch chuyển **ngược chiều**, khoảng vân $i$ không đổi, độ dời hệ vân $x = \\dfrac{x_0 D}{d}$.",
        "## 3. Giao thoa trên bản mỏng bề dày thay đổi (Vân cùng độ dày)",
        "- Hiệu quang lộ giữa hai tia phản xạ: $\\Delta L = 2d\\sqrt{n^2 - \\sin^2 i} - \\dfrac{\\lambda}{2}$.",
        "- Nêm không khí & Vân tròn Newton ($n=1$, chiếu vuông góc): vị trí vân tối $d_t = k\\dfrac{\\lambda}{2}\\,(k=0,1,2,\\dots)$; vị trí vân sáng $d_s = (2k-1)\\dfrac{\\lambda}{4}\\,(k=1,2,3,\\dots)$.",
        "- Bán kính vân tối thứ $k$ của vân tròn Newton: $r_k = \\sqrt{k R \\lambda}$ (trong chất lỏng chiết suất $n'$: $r'_k = \\sqrt{\\dfrac{k R \\lambda}{n'}}$).",
        "",
        "# CHƯƠNG II. NHIỄU XẠ ÁNH SÁNG",
        "## 1. Phương pháp đới cầu Fresnel",
        "- Chia mặt sóng cầu bán kính $R = OM - b$ thành các đới cầu tâm $M$ bán kính $b, b+\\frac{\\lambda}{2}, b+\\lambda, \\dots, b+k\\frac{\\lambda}{2}$.",
        "- Diện tích mỗi đới cầu: $\\Delta\\Sigma = \\dfrac{\\pi R b}{R + b}\\lambda$.",
        "- Bán kính ngoài của đới cầu thứ $k$: $r_k = \\sqrt{\\dfrac{R b \\lambda}{R + b}\\cdot k} \\quad (k = 1, 2, 3, \\dots)$.",
        "- Biên độ tổng hợp tại $M$ khi lỗ tròn chứa $n$ đới cầu: $a_M = \\dfrac{a_1}{2} \\pm \\dfrac{a_n}{2}$ ($n$ lẻ dấu $+$, $n$ chẵn dấu $-$). Cường độ sáng $I_n = a_n^2 = \\left(\\dfrac{a_1}{2} \\pm \\dfrac{a_n}{2}\\right)^2$.",
        "- Khi $n \\to \\infty$: $a_\\infty \\approx \\dfrac{a_1}{2}$, $I_0 = \\dfrac{a_1^2}{4}$. Đặc biệt: $n=1 \\Rightarrow I = a_1^2 = 4I_0$; $n=2 \\Rightarrow I \\approx 0$.",
        "- Nhiễu xạ qua đĩa tròn nhỏ che mất $m$ đới đầu: $a_M \\approx \\dfrac{a_{m+1}}{2}$. Nếu che ít đới: $I_M \\approx I_0$ (điểm sáng ở tâm bóng hình học!).",
        "## 2. Nhiễu xạ sóng phẳng qua 1 khe hẹp (bề rộng $b$)",
        "- Cực đại giữa: $\\sin\\varphi = 0$.",
        "- Cực tiểu nhiễu xạ bậc $k$: $\\sin\\varphi = k\\dfrac{\\lambda}{b} \\quad (k = \\pm 1, \\pm 2, \\dots)$.",
        "- Cực đại nhiễu xạ bậc $k$: $\\sin\\varphi = \\left(k + \\dfrac{1}{2}\\right)\\dfrac{\\lambda}{b} \\quad (k = \\pm 1, \\pm 2, \\dots)$.",
        "## 3. Cách tử nhiễu xạ phẳng (chu kỳ $d = 1/N$)",
        "- Chiếu vuông góc: cực đại chính tại $\\sin\\theta = k\\dfrac{\\lambda}{d} \\quad (k = 0, \\pm 1, \\pm 2, \\dots)$.",
        "- Chiếu xiên góc tới $\\alpha$: $d(\\sin\\alpha - \\sin\\theta) = k\\lambda \\Rightarrow \\sin\\theta = \\sin\\alpha - k\\dfrac{\\lambda}{d}$.",
        "## 4. Nhiễu xạ tia X qua mạng tinh thể (Định luật Bragg)",
        "- Hiệu quang lộ giữa hai mặt phẳng nguyên tử cách nhau $d$: $\\Delta L = 2d\\sin\\theta$.",
        "- Điều kiện cực đại nhiễu xạ Bragg: $2d\\sin\\theta = k\\lambda \\quad (k = 1, 2, 3, \\dots)$.",
        "",
        "# CHƯƠNG III. PHÂN CỰC ÁNH SÁNG",
        "- Định luật Malus: $I_2 = I_1 \\cos^2\\theta$ ($\\theta = \\pi/2 \\Rightarrow I_2 = 0$; $\\theta = 0$ hoặc $\\pi \\Rightarrow I_2 = I_1$). Ánh sáng tự nhiên qua 1 kính phân cực lý tưởng: cường độ giảm $50\\%$ ($I_1 = \\frac{1}{2}I_{\\text{tn}}$).",
        "- Quay mặt phẳng phân cực đối với tinh thể đơn trục: $\\varphi = [\\alpha]\\rho d$ ($[\\alpha]$: góc quay riêng, $\\rho$: khối lượng riêng, $d$: bề dày bản tinh thể).",
        "- Quay mặt phẳng phân cực đối với dung dịch quang hoạt: $\\varphi = [\\alpha] C d$ ($C$: nồng độ dung dịch — dùng xác định nồng độ bằng phân cực kế).",
        "",
        "# CHƯƠNG IV. QUANG HỌC LƯỢNG TỬ",
        "- Vật đen tuyệt đối (VĐTĐ): hấp thụ hoàn toàn mọi bức xạ điện từ gửi tới nó ($\\alpha = 1$).",
        "- Công thức Stefan – Boltzmann: $R_T = \\sigma T^4$ với $\\sigma = 5{,}67\\cdot 10^{-8}\\,\\text{W/(m}^2\\cdot\\text{K}^4)$. Với vật xám có hệ số hấp thụ $\\alpha$: $R'_T = \\alpha\\sigma T^4$.",
        "- Định luật dịch chuyển Wien: $\\lambda_{\\max} T = b \\Rightarrow \\lambda_{\\max} = \\dfrac{b}{T}$ với $b = 2{,}898\\cdot 10^{-3}\\,\\text{m}\\cdot\\text{K}$ (trong tài liệu ghi $2{,}896\\cdot 10^{-3}\\,\\text{m}\\cdot\\text{K}$).",
        "- Công thức Planck về năng suất phát xạ đơn sắc: $\\varepsilon_{f,T} = \\dfrac{2\\pi\\nu^2}{c^2}\\dfrac{hf}{e^{hf/(kT)}-1}$ hoặc $\\varepsilon_{\\lambda,T} = \\dfrac{2\\pi h c^2}{\\lambda^5}\\dfrac{1}{e^{hc/(\\lambda kT)}-1}$.",
        "- Liên hệ bức xạ cân bằng: $R_T = \\dfrac{d\\Phi_T}{dS} = \\int_0^\\infty r_{\\lambda,T}\\,d\\lambda$.",
        "- Phôtôn: $E = hf = \\dfrac{hc}{\\lambda}$, khối lượng $m = \\dfrac{E}{c^2} = \\dfrac{h}{\\lambda c}$, động lượng $p = mc = \\dfrac{h}{\\lambda}$.",
        "- Hiện tượng quang điện: Giới hạn đỏ $\\lambda_0 = \\dfrac{hc}{A}$; Phương trình Einstein $\\dfrac{hc}{\\lambda} = A + W_{d\\max} = A + \\frac{1}{2}m_e v_{0\\max}^2$; Hiệu điện thế hãm $eU_h = \\frac{1}{2}m_e v_{0\\max}^2$.",
        "- Hiệu ứng Compton: Bước sóng Compton $\\Lambda_C = \\dfrac{h}{m_e c} \\approx 2{,}4\\cdot 10^{-12}\\,\\text{m}$; độ dịch bước sóng $\\Delta\\lambda = \\lambda' - \\lambda = 2\\Lambda_C\\sin^2\\dfrac{\\theta}{2}$.",
        "",
        "# CHƯƠNG V. CƠ HỌC LƯỢNG TỬ",
        "- Hệ thức De Broglie: $E = hf = \\hbar\\omega$, $p = \\dfrac{h}{\\lambda}$, $\\vec{p} = \\hbar\\vec{k}$ với $\\hbar = \\dfrac{h}{2\\pi}$ và $k = \\dfrac{2\\pi}{\\lambda}$.",
        "- Khi $v \\ll c$ (phi tương đối tính): $\\lambda = \\dfrac{h}{mv} = \\dfrac{h}{\\sqrt{2m W_d}} = \\dfrac{h}{\\sqrt{2meU}}$.",
        "- Khi $v$ lớn (tương đối tính): $m = \\dfrac{m_0}{\\sqrt{1 - v^2/c^2}}$, $\\lambda = \\dfrac{hc}{\\sqrt{eU(eU + 2m_0 c^2)}} = \\dfrac{hc}{\\sqrt{W_d(W_d + 2m_0 c^2)}}$.",
        "- Hệ thức bất định Heisenberg: $\\Delta x \\cdot \\Delta p_x \\ge \\hbar$ (hoặc $\\hbar/2$) và $\\Delta E \\cdot \\Delta t \\ge \\hbar$.",
        "- Phương trình Schrödinger tổng quát: $i\\hbar\\dfrac{\\partial\\psi}{\\partial t} = \\left(-\\dfrac{\\hbar^2}{2m}\\Delta + U\\right)\\psi$. Trạng thái dừng: $\\Delta\\psi + \\dfrac{2m}{\\hbar^2}(E - U)\\psi = 0$.",
        "- Điều kiện chuẩn của hàm sóng $\\psi$: đơn trị, liên tục (cả $\\psi$ và đạo hàm cấp 1) và tiến tới $0$ khi $r \\to \\infty$.",
        "- Hạt vi mô trong giếng thế 1 chiều sâu vô hạn ($0 < x < a$): $\\psi_n(x) = \\sqrt{\\dfrac{2}{a}}\\sin\\left(\\dfrac{n\\pi x}{a}\\right)$ và $E_n = \\dfrac{\\pi^2\\hbar^2}{2ma^2}n^2 = \\dfrac{n^2 h^2}{8ma^2} \\quad (n=1,2,3,\\dots)$.",
        "",
        "# CHƯƠNG VI. NGUYÊN TỬ – PHÂN TỬ",
        "- Nguyên tử Hydro: Thế năng $U = -\\dfrac{Ze^2}{4\\pi\\varepsilon_0 r}$ ($Z=1$). Phân ly biến số $\\psi(r,\\theta,\\varphi) = R_{nl}(r)Y_{lm}(\\theta,\\varphi)$ với $n=1,2,3\\dots$, $l=0,1,\\dots,n-1$, $m=0,\\pm 1,\\dots,\\pm l$.",
        "- Mức năng lượng electron Hydro: $E_n = -\\dfrac{m_e e^4}{2(4\\pi\\varepsilon_0)^2\\hbar^2 n^2} = -\\dfrac{Rh}{n^2}$ với hằng số Rydberg $R = 3{,}29\\cdot 10^{15}\\,\\text{s}^{-1}$.",
        "- Nguyên tử kim loại kiềm: $E_{n,l} = -\\dfrac{Rh}{(n + x)^2}$ ($x$ là số bổ chính Rydberg phụ thuộc $l$ và nguyên tố). Tần số bức xạ chuyển mức $f = \\dfrac{R}{(n_1+x_1)^2} - \\dfrac{R}{(n_2+x_2)^2}$.",
        "- Quy tắc lọc lựa chuyển trạng thái: $\\Delta l = \\pm 1$. Ký hiệu số hạng quang phổ $nX$ với $X = S, P, D, F,\\dots$ ứng với $l = 0, 1, 2, 3,\\dots$; vạch cộng hưởng: $\\text{Li}(2P \\to 2S)$, $\\text{Na}(3P \\to 3S)$."
      ].join("\n")
    },
    {
      id: "doc-vl3-decuong-hp",
      title: "Đề cương học phần & Lộ trình 15 tuần PH1131 (Kèm danh sách BTVN)",
      fileName: "De-cuong-hoc-phan-PH1131.pdf",
      fileKind: "pdf",
      hasOriginalFile: false,
      sourcePdfUrl: "docs/pdfs/vl3/De-cuong-hoc-phan-VLDC3-PH1131.pdf",
      sourcePdfTitle: "Đề cương học phần VLĐC 3 PH1131 (PDF gốc)",
      createdAt: 1765649000000,
      updatedAt: 1765649000000,
      content: [
        "# ĐỀ CƯƠNG CHI TIẾT HỌC PHẦN PH1131 — VẬT LÝ ĐẠI CƯƠNG III",
        "- Tên học phần: Vật lý đại cương 3 (General Physics 3) — Khối lượng: 2(2-0-1-4): 30 tiết LT+BT, 13 tiết Thí nghiệm.",
        "- Cách đánh giá: **Quá trình 30%** (Kiểm tra giữa kỳ, Bài tập về nhà, Thảo luận + Điểm chuyên cần $-2$ đến $+1$) | **Thi cuối kỳ 70%** (Tự luận và Trắc nghiệm).",
        "",
        "## Mục tiêu & Chuẩn đầu ra (M1 – M4)",
        "- **M1 (Quang sóng)**: Phân biệt giao thoa & nhiễu xạ; vận dụng giao thoa đo chiết suất/bước sóng; nhiễu xạ tia X & quang phổ; giải bài toán phân cực ánh sáng; hiểu khái niệm tán xạ ánh sáng.",
        "- **M2**: Hiểu biết về thuyết tương đối hẹp Einstein.",
        "- **M3 (Quang lượng tử)**: Giải bài toán bức xạ nhiệt, định luật vật đen tuyệt đối, hỏa kế quang học.",
        "- **M4 (Cơ học lượng tử)**: Hiểu lưỡng tính sóng–hạt của mọi vi hạt; giải phương trình Schrödinger (giếng thế, hiệu ứng đường hầm, dao tử điều hòa).",
        "",
        "## Giáo trình & Tài liệu tham khảo",
        "1. Lương Duyên Bình (Chủ biên) — Vật lý Đại cương tập 3, NXB Giáo dục, 2006 (244 trang).",
        "2. Lương Duyên Bình — Bài tập Vật lý Đại cương tập 3: Quang học – Vật lý lượng tử, NXB Giáo dục, 1994 (211 trang).",
        "3. Trần Ngọc Hợi, Phạm Văn Thiều — Vật lý Đại cương các nguyên lý & ứng dụng, tập 3 (414 trang).",
        "4. Đặng Quang Khang, Nguyễn Xuân Chi — Vật lý Đại cương tập 3, NXB ĐH Bách khoa HN, 2001.",
        "",
        "## Lộ trình 15 tuần & Danh sách Bài tập về nhà (BTVN)",
        "- **Tuần 1–2 | Chương 1: Giao thoa ánh sáng** (Quang lộ, Định lý Malus, Khe Young, Giao thoa phản xạ Lloyd, Nêm không khí & Vân Newton, Giao thoa kế Michelson). **BTVN**: 1.2, 1.3, 1.4, 1.5, 1.14, 1.19, 1.21, 1.22, 1.24, 1.25, 1.27, 1.28, 1.30, 1.32, 1.34, 1.35.",
        "- **Tuần 3–5 | Chương 2: Nhiễu xạ ánh sáng** (Huygens–Fresnel, Đới cầu Fresnel, Nhiễu xạ qua 1 khe, Nhiều khe & Cách tử nhiễu xạ, Nhiễu xạ tia X). **BTVN**: 2.3, 2.5, 2.6, 2.8, 2.14, 2.20, 2.22, 2.23, 2.26, 2.27, 2.30.",
        "- **Tuần 6 | Chương 3: Phân cực ánh sáng** (Ánh sáng tự nhiên vs phân cực, Bản tourmaline, Định luật Malus, Hiệu ứng quay mặt phẳng phân cực). **BTVN**: 3.2, 3.3, 3.18, 3.20, 3.22.",
        "- **Tuần 7 | Chương 4: Tán xạ ánh sáng & Chương 5: Thuyết tương đối hẹp** (Tán xạ Tyndall, Tán xạ phân tử; Hai tiên đề Einstein, Biến đổi Lorentz, Co chiều dài, Dãn thời gian, Khối lượng & Năng lượng tương đối tính $E = mc^2$).",
        "- **Tuần 8–10 | Chương 6: Quang học lượng tử** (Bức xạ nhiệt, Định luật Kirchhoff, Công thức Planck, Các định luật VĐTĐ Stefan–Boltzmann & Wien, Thuyết phôtôn Einstein, Hiệu ứng Compton). **BTVN**: 4.2, 4.5, 4.11, 4.12, 4.15, 4.22, 4.31, 4.32, 4.37, 4.39, 4.40, 4.42.",
        "- **Tuần 11–14 | Chương 7: Cơ học lượng tử** (Lưỡng tính sóng–hạt, Giả thuyết De Broglie, Hệ thức bất định Heisenberg, Hàm sóng & Phương trình Schrödinger, Vi hạt trong giếng thế năng, Hiệu ứng đường hầm, Dao tử điều hòa). **BTVN**: 4.51, 4.52, 4.53, 4.54, 4.55; và 5.1–5.6, 5.10, 5.11, 5.14, 5.16, 5.19, 5.21, 5.23–5.26.",
        "- **Tuần 15**: Thí nghiệm chứng minh & Tổng kết bảo vệ thí nghiệm."
      ].join("\n")
    }
  ];

  /* ========================================================================
     14 Extra Atomic Formula Flashcards (fc-vl3-19 -> fc-vl3-32)
     ======================================================================== */
  var VL3_EXTRA_FLASHCARDS = [
    {
      id: "fc-vl3-19",
      front: "Độ dời hệ vân Young khi dịch chuyển nguồn sáng S đoạn x₀",
      formula: "x = \\dfrac{x_0 D}{d}",
      back: "Khi nguồn sáng $S$ dịch chuyển song song với $S_1 S_2$ đoạn $x_0$, hệ vân trên màn dịch chuyển **ngược chiều** đoạn $x$, trong khi khoảng vân $i = \\lambda D / a$ không thay đổi.",
      tag: "Chương 1 · Giao thoa ánh sáng",
      mastery: 0
    },
    {
      id: "fc-vl3-20",
      front: "Hiệu quang lộ giao thoa bản mỏng bề dày d thay đổi",
      formula: "\\Delta L = 2d\\sqrt{n^2 - \\sin^2 i} - \\dfrac{\\lambda}{2}",
      back: "Với $d$ là bề dày bản mỏng tại điểm quan sát, $n$ là chiết suất, $i$ là góc tới. Số hạng $-\\lambda/2$ xuất hiện do sự mất nửa bước sóng khi phản xạ ở mặt phân cách chiết suất lớn hơn.",
      tag: "Chương 1 · Giao thoa ánh sáng",
      mastery: 0
    },
    {
      id: "fc-vl3-21",
      front: "Bán kính ngoài của đới cầu Fresnel thứ k",
      formula: "r_k = \\sqrt{\\dfrac{R b \\lambda}{R + b}\\cdot k} \\quad (k = 1, 2, 3, \\dots)",
      back: "$R$ là bán kính mặt sóng cầu bao quanh nguồn $O$; $b$ là khoảng cách từ điểm quan sát $M$ tới đới cầu thứ nhất; $\\lambda$ là bước sóng ánh sáng.",
      tag: "Chương 2 · Nhiễu xạ ánh sáng",
      mastery: 0
    },
    {
      id: "fc-vl3-22",
      front: "Diện tích của mỗi đới cầu Fresnel",
      formula: "\\Delta \\Sigma = \\dfrac{\\pi R b}{R + b}\\,\\lambda",
      back: "Diện tích các đới cầu Fresnel thứ tự gần nhau xấp xỉ **bằng nhau** (không phụ thuộc chỉ số $k$). Nhờ đó biên độ $a_k$ giảm dần rất chậm theo góc nghiêng.",
      tag: "Chương 2 · Nhiễu xạ ánh sáng",
      mastery: 0
    },
    {
      id: "fc-vl3-23",
      front: "Cường độ sáng tại tâm khi sóng cầu nhiễu xạ qua lỗ tròn chứa n đới Fresnel",
      formula: "I_n = \\left(\\dfrac{a_1}{2} \\pm \\dfrac{a_n}{2}\\right)^2",
      back: "Lấy dấu $+$ nếu $n$ lẻ, dấu $-$ nếu $n$ chẵn. Trường hợp đặc biệt: $n = 1 \\Rightarrow I = 4I_0$ (sáng gấp 4 lần không có màn); $n = 2 \\Rightarrow I \\approx 0$ (tối ở tâm!).",
      tag: "Chương 2 · Nhiễu xạ ánh sáng",
      mastery: 0
    },
    {
      id: "fc-vl3-24",
      front: "Định luật Bragg về nhiễu xạ tia X qua mạng tinh thể",
      formula: "2d\\sin\\theta = k\\lambda \\quad (k = 1, 2, 3, \\dots)",
      back: "$d$ là khoảng cách giữa hai mặt phẳng nguyên tử song song liên tiếp; $\\theta$ là góc trượt (góc giữa tia tới và mặt phẳng nguyên tử). Dùng đo bước sóng tia X và khoảng cách mạng tinh thể.",
      tag: "Chương 2 · Nhiễu xạ ánh sáng",
      mastery: 0
    },
    {
      id: "fc-vl3-25",
      front: "Góc quay mặt phẳng phân cực trong tinh thể đơn trục & dung dịch quang hoạt",
      formula: "\\varphi = [\\alpha]\\rho d \\quad ; \\quad \\varphi = [\\alpha] C d",
      back: "$[\\alpha]$ là góc quay riêng đặc trưng cho chất; $\\rho$ là khối lượng riêng (tinh thể), $C$ là nồng độ dung dịch quang hoạt, $d$ là bề dày lớp chất truyền qua.",
      tag: "Chương 3 · Phân cực ánh sáng",
      mastery: 0
    },
    {
      id: "fc-vl3-26",
      front: "Năng suất phát xạ toàn phần của vật xám (vật đen không tuyệt đối)",
      formula: "R'_T = \\alpha \\sigma T^4",
      back: "$\\alpha < 1$ là hệ số hấp thụ (giả sử không đổi theo bước sóng đối với vật xám); $\\sigma = 5{,}67\\cdot 10^{-8}\\,\\text{W/(m}^2\\cdot\\text{K}^4)$.",
      tag: "Chương 5 · Quang học lượng tử",
      mastery: 0
    },
    {
      id: "fc-vl3-27",
      front: "Độ dịch bước sóng trong hiệu ứng tán xạ Compton",
      formula: "\\Delta\\lambda = \\lambda' - \\lambda = 2\\Lambda_C\\sin^2\\dfrac{\\theta}{2}",
      back: "$\\Lambda_C = \\dfrac{h}{m_e c} \\approx 2{,}426\\cdot 10^{-12}\\,\\text{m}$ là bước sóng Compton của electron; $\\theta$ là góc tán xạ. $\\Delta\\lambda$ chỉ phụ thuộc góc $\\theta$, không phụ thuộc $\\lambda$ tới hay chất tán xạ.",
      tag: "Chương 5 · Quang học lượng tử",
      mastery: 0
    },
    {
      id: "fc-vl3-28",
      front: "Bước sóng De Broglie tương đối tính khi tăng tốc hạt qua hiệu điện thế U",
      formula: "\\lambda = \\dfrac{hc}{\\sqrt{eU(eU + 2m_0 c^2)}}",
      back: "Khi $eU \\ll m_0 c^2$ (vận tốc nhỏ hơn nhiều $c$), biểu thức thu gọn về dạng phi tương đối tính $\\lambda = \\dfrac{h}{\\sqrt{2m_0 e U}}$.",
      tag: "Chương 6 · Cơ học lượng tử",
      mastery: 0
    },
    {
      id: "fc-vl3-29",
      front: "Phương trình Schrödinger ở trạng thái dừng cho hạt khối lượng m",
      formula: "\\Delta\\psi + \\dfrac{2m}{\\hbar^2}(E - U)\\psi = 0",
      back: "$\\Delta = \\dfrac{\\partial^2}{\\partial x^2} + \\dfrac{\\partial^2}{\\partial y^2} + \\dfrac{\\partial^2}{\\partial z^2}$ là toán tử Laplace; $U(r)$ là thế năng; hàm sóng $\\psi$ phải đơn trị, liên tục và tiến tới $0$ ở vô cùng.",
      tag: "Chương 6 · Cơ học lượng tử",
      mastery: 0
    },
    {
      id: "fc-vl3-30",
      front: "Hàm sóng chuẩn hóa của hạt vi mô trong giếng thế 1D sâu vô hạn bề rộng a",
      formula: "\\psi_n(x) = \\sqrt{\\dfrac{2}{a}}\\sin\\left(\\dfrac{n\\pi x}{a}\\right) \\quad (0 < x < a)",
      back: "Tại hai vách giếng ($x=0$ và $x=a$) hàm sóng triệt tiêu ($\\psi_n = 0$). Mật độ xác suất tìm thấy hạt là $|\\psi_n(x)|^2 = \\dfrac{2}{a}\\sin^2\\left(\\dfrac{n\\pi x}{a}\\right)$.",
      tag: "Chương 6 · Cơ học lượng tử",
      mastery: 0
    },
    {
      id: "fc-vl3-31",
      front: "Mức năng lượng electron trong nguyên tử Hydro",
      formula: "E_n = -\\dfrac{Rh}{n^2} \\quad (n = 1, 2, 3, \\dots)",
      back: "Với hằng số Rydberg $R = \\dfrac{m_e e^4}{4\\pi(4\\pi\\varepsilon_0)^2\\hbar^3} \\approx 3{,}29\\cdot 10^{15}\\,\\text{s}^{-1}$ ($Rh \\approx 13{,}6\\,\\text{eV}$). Dấu âm biểu thị trạng thái liên kết.",
      tag: "Chương 7 · Nguyên tử – Phân tử",
      mastery: 0
    },
    {
      id: "fc-vl3-32",
      front: "Mức năng lượng electron hóa trị trong nguyên tử kim loại kiềm",
      formula: "E_{n,l} = -\\dfrac{Rh}{(n + x)^2}",
      back: "Phụ thuộc cả hai số lượng tử $n$ và $l$ thông qua số bổ chính Rydberg $x$ (phụ thuộc $l$ và nguyên tố). Quy tắc lọc lựa chuyển trạng thái bức xạ: $\\Delta l = \\pm 1$.",
      tag: "Chương 7 · Nguyên tử – Phân tử",
      mastery: 0
    },
    {
      id: "fc-vl3-33",
      front: "Quang lộ và điều kiện dịch chuyển vân trong giao thoa kế Michelson",
      formula: "L = n d, \\quad \\Delta d = k\\dfrac{\\lambda}{2}",
      back: "Quang lộ $L$ là quãng đường ánh sáng truyền được trong chân không cùng thời gian truyền đoạn $d$ trong môi trường chiết suất $n$. Khi gương di động Michelson dịch đoạn $\\Delta d$, có $k$ vân đi qua thị trường kính.",
      tag: "Chương 1 · Quang lộ & Michelson",
      mastery: 0
    },
    {
      id: "fc-vl3-34",
      front: "Định luật tán xạ phân tử Rayleigh về cường độ ánh sáng tán xạ",
      formula: "I \\propto \\dfrac{1}{\\lambda^4}",
      back: "Cường độ ánh sáng tán xạ phân tử tỷ lệ nghịch với lũy thừa bậc $4$ của bước sóng $\\lambda$. Ánh sáng bước sóng ngắn (tím, lam) tán xạ mạnh hơn nhiều ánh sáng bước sóng dài (đỏ).",
      tag: "Chương 4 · Tán xạ ánh sáng",
      mastery: 0
    },
    {
      id: "fc-vl3-35",
      front: "Hệ thức liên hệ năng lượng – động lượng trong thuyết tương đối hẹp",
      formula: "E^2 = p^2 c^2 + m_0^2 c^4",
      back: "Bất biến Lorentz: với hạt có khối lượng nghỉ $m_0$, năng lượng toàn phần $E = \\gamma m_0 c^2$ và động lượng $p = \\gamma m_0 v$. Với phôtôn ($m_0 = 0$): $E = p c$.",
      tag: "Chương 5 · Thuyết tương đối hẹp",
      mastery: 0
    },
    {
      id: "fc-vl3-36",
      front: "Mức năng lượng lượng tử hóa của dao tử điều hòa một chiều",
      formula: "E_n = \\left(n + \\dfrac{1}{2}\\right)\\hbar\\omega \\quad (n = 0, 1, 2, \\dots)",
      back: "Các mức năng lượng cách đều nhau khoảng $\\Delta E = \\hbar\\omega$. Ở trạng thái cơ bản ($n=0$), năng lượng điểm không $E_0 = \\frac{1}{2}\\hbar\\omega > 0$ do hệ thức bất định Heisenberg.",
      tag: "Chương 7 · Dao tử điều hòa",
      mastery: 0
    }
  ];

  /* ========================================================================
     30 Conceptual MCQs for Vật lý Đại cương 3 (PH1131 — Chương 1 -> Chương 7)
     ======================================================================== */
  var VL3_QUIZZES = [
    {
      id: "qz-vl3-1",
      tag: "Chương 1 · Giao thoa khe Young",
      question: "Trong thí nghiệm Young, nếu đặt ngay sau một trong hai khe một bản mặt song song trong suốt chiết suất $n > 1$ và bề dày $e$, hệ vân trên màn sẽ thay đổi thế nào?",
      options: [
        "Khoảng vân $i$ giảm đi $(n-1)$ lần và vân trung tâm đứng yên.",
        "Khoảng vân $i$ không đổi, toàn bộ hệ vân dịch chuyển về phía khe CÓ đặt bản mỏng một đoạn $\\Delta x = \\dfrac{(n-1)eD}{a}$.",
        "Khoảng vân $i$ không đổi, hệ vân dịch chuyển về phía khe KHÔNG đặt bản mỏng.",
        "Hệ vân biến mất hoàn toàn vì hai sóng không còn kết hợp."
      ],
      answerIndex: 1,
      explanation: "Bản mỏng làm chậm ánh sáng đi qua nó, tăng quang lộ thêm $(n-1)e$ nên điều kiện vân sáng trung tâm $\\Delta L = \\frac{ax}{D} - (n-1)e = 0$ cho $x_0 = \\frac{(n-1)eD}{a}$ dịch chuyển **về phía khe đặt bản mỏng**, còn hiệu hai khe kế tiếp giữ nguyên nên khoảng vân $i = \\lambda D / a$ không đổi."
    },
    {
      id: "qz-vl3-2",
      tag: "Chương 1 · Giao thoa nguồn dịch chuyển",
      question: "Trong thí nghiệm giao thoa khe Young, nếu nguồn sáng điểm $S$ dịch chuyển song song với đoạn nối hai khe $S_1 S_2$ về phía $S_2$ một đoạn nhỏ, thì:",
      options: [
        "Hệ vân đứng yên nhưng độ sáng các vân giảm một nửa.",
        "Hệ vân dịch chuyển cùng chiều (về phía $S_2$) và khoảng vân $i$ tăng lên.",
        "Hệ vân dịch chuyển ngược chiều (về phía $S_1$) và khoảng vân $i$ không thay đổi.",
        "Khoảng vân $i$ thay đổi tỷ lệ thuận với độ dịch chuyển của $S$."
      ],
      answerIndex: 2,
      explanation: "Do hiệu quang lộ từ $S'$ là $\\Delta L = \\frac{ax_0}{d} + \\frac{ax}{D}$, tại vân trung tâm $\\Delta L = 0 \\Rightarrow x = -\\frac{x_0 D}{d}$: hệ vân dịch chuyển **ngược chiều** với nguồn $S$, còn khoảng vân $i = \\lambda D/a$ hoàn toàn không đổi."
    },
    {
      id: "qz-vl3-3",
      tag: "Chương 1 · Nêm không khí & Vân Newton",
      question: "Khi quan sát giao thoa ánh sáng phản xạ trên nêm không khí hoặc vân tròn Newton (chiếu vuông góc), tại nơi bề dày lớp không khí $d = 0$ (cạnh nêm hoặc tâm tiếp xúc) luôn quan sát thấy gì và vì sao?",
      options: [
        "Luôn là vân sáng vì hai tia phản xạ đi quãng đường bằng nhau.",
        "Không có hiện tượng giao thoa tại vị trí tiếp xúc.",
        "Có thể sáng hoặc tối tùy thuộc vào bước sóng ánh sáng chiếu tới.",
        "Luôn là vân tối vì tia phản xạ trên mặt thủy tinh phía dưới bị nhảy pha $\\pi$ (tương đương mất $\\lambda/2$)."
      ],
      answerIndex: 3,
      explanation: "Tại $d=0$, hiệu đường đi hình học bằng $0$, nhưng tia phản xạ ở mặt dưới (từ không khí $n=1$ gặp thủy tinh $n>1$) chịu sự đảo pha $\\pi$ làm hiệu quang lộ $\\Delta L = 2d - \\lambda/2 = -\\lambda/2$ — thỏa mãn điều kiện cực tiểu giao thoa nên **luôn là vân tối** với mọi bước sóng."
    },
    {
      id: "qz-vl3-4",
      tag: "Chương 2 · Đới cầu Fresnel",
      question: "Trong nhiễu xạ sóng cầu qua một lỗ tròn nhỏ, nếu kích thước lỗ tròn vừa đúng chứa **2 đới cầu Fresnel** ($n = 2$), cường độ sáng tại điểm $M$ trên trục lỗ tròn sẽ:",
      options: [
        "Xấp xỉ bằng $0$ (tối) vì sóng từ hai đới cầu ngược pha nhau từng đôi một.",
        "Lớn gấp 4 lần cường độ sáng khi không có màn chắn ($4I_0$).",
        "Đúng bằng cường độ sáng $I_0$ khi truyền tự do.",
        "Lớn gấp 2 lần cường độ sáng truyền tự do."
      ],
      answerIndex: 0,
      explanation: "Biên độ tổng hợp $a_M = \\frac{a_1}{2} \\pm \\frac{a_n}{2}$. Với $n=2$ (chẵn): $a_2 = a_1 - a_2 \\approx 0 \\Rightarrow I \\approx 0$! Ngược lại khi chỉ mở đúng $1$ đới ($n=1$): $a_M = a_1 \\approx 2a_\\infty \\Rightarrow I = 4I_0$."
    },
    {
      id: "qz-vl3-5",
      tag: "Chương 2 · Đới cầu Fresnel",
      question: "Đặt một đĩa tròn nhỏ chắn sáng trên đường truyền của sóng cầu sao cho đĩa chỉ che khuất **1 hoặc 2 đới cầu Fresnel đầu tiên**. Điểm $M$ nằm đúng tâm bóng hình học của đĩa trên màn sẽ:",
      options: [
        "Hoàn toàn tối đen theo định luật truyền thẳng ánh sáng.",
        "Có một đốm sáng nhỏ (vết sáng Poisson) với cường độ xấp xỉ bằng $I_0$ khi không có đĩa chắn.",
        "Có cường độ sáng gấp 4 lần $I_0$.",
        "Chỉ xuất hiện ánh sáng phân cực phẳng."
      ],
      answerIndex: 1,
      explanation: "Khi đĩa tròn che $m$ đới đầu ($m$ nhỏ), phần sóng đi vòng qua mép đĩa từ đới $m+1$ trở ra tổng hợp cho biên độ $a_M \\approx \\frac{a_{m+1}}{2} \\approx \\frac{a_1}{2}$, nên $I_M = a_M^2 \\approx \\frac{a_1^2}{4} = I_0$ (đốm sáng Poisson ở tâm bóng tối!)."
    },
    {
      id: "qz-vl3-6",
      tag: "Chương 2 · Nhiễu xạ 1 khe & Cách tử",
      question: "Điểm khác biệt quan trọng nhất giữa cực đại giữa trong nhiễu xạ qua 1 khe hẹp ($b\\sin\\varphi = k\\lambda$) so với các cực đại thứ cấp hai bên là:",
      options: [
        "Khi giảm bề rộng khe $b$, cực đại giữa thu hẹp lại.",
        "Cực đại giữa có cường độ bằng đúng các cực đại bậc 1 hai bên.",
        "Bề rộng góc của cực đại giữa rộng gấp đôi các cực đại phụ và tập trung phần lớn năng lượng chùm sáng.",
        "Vị trí cực tiểu đầu tiên ứng với $\\sin\\varphi_1 = \\frac{\\lambda}{2b}$."
      ],
      answerIndex: 2,
      explanation: "Các cực tiểu nằm tại $\\sin\\varphi = k\\lambda/b$ ($k = \\pm 1, \\pm 2\\dots$), nên cực đại giữa trải từ $-\\lambda/b$ đến $+\\lambda/b$ (bề rộng góc $2\\lambda/b$, gấp đôi khoảng cách $\\lambda/b$ giữa các cực tiểu khác) và càng thu hẹp $b$ thì dải sáng giữa càng loe rộng."
    },
    {
      id: "qz-vl3-7",
      tag: "Chương 2 · Định luật Bragg",
      question: "Trong nhiễu xạ tia X qua mạng tinh thể (định luật Bragg $2d\\sin\\theta = k\\lambda$), đại lượng $\\theta$ được định nghĩa là góc nào?",
      options: [
        "Góc hợp bởi tia tới và pháp tuyến của mặt phẳng nguyên tử.",
        "Góc giữa hai mặt phẳng nguyên tử kề nhau.",
        "Góc lệch giữa tia phản xạ và tia tới.",
        "Góc trượt — tức góc hợp bởi tia tới và **mặt phẳng nguyên tử**."
      ],
      answerIndex: 3,
      explanation: "Cần chú ý tránh nhầm với góc tới $i$ trong quang hình! Trong công thức Bragg $2d\\sin\\theta = k\\lambda$, $\\theta$ là góc nghiêng giữa tia X tới và chính **mặt phẳng nguyên tử** ($\\theta = 90^\\circ - i$)."
    },
    {
      id: "qz-vl3-8",
      tag: "Chương 3 · Phân cực ánh sáng",
      question: "Khi ánh sáng tự nhiên chiếu tới mặt phân cách giữa hai môi trường trong suốt ($n_1 \\to n_2$) dưới góc tới Brewster thỏa mãn $\\tan i_B = \\dfrac{n_2}{n_1}$, tính chất nào sau đây đúng?",
      options: [
        "Tia phản xạ và tia khúc xạ vuông góc với nhau ($i_B + r = 90^\\circ$) và tia phản xạ là ánh sáng phân cực toàn phần.",
        "Toàn bộ ánh sáng bị phản xạ toàn phần không có tia khúc xạ.",
        "Cả tia phản xạ và tia khúc xạ đều vẫn là ánh sáng tự nhiên.",
        "Tia phản xạ bị triệt tiêu hoàn toàn bằng $0$."
      ],
      answerIndex: 0,
      explanation: "Tại góc Brewster $i_B$: $\\tan i_B = \\frac{\\sin i_B}{\\cos i_B} = \\frac{n_2}{n_1} = \\frac{\\sin i_B}{\\sin r} \\Rightarrow \\cos i_B = \\sin r \\Rightarrow i_B + r = 90^\\circ$. Vì thế dao động điện trường dọc theo mặt phẳng tới không bức xạ được theo hướng tia phản xạ, khiến tia phản xạ **phân cực phẳng hoàn toàn** vuông góc mặt phẳng tới."
    },
    {
      id: "qz-vl3-9",
      tag: "Chương 5 · Thuyết tương đối hẹp",
      question: "Một thanh chiều dài riêng $l_0$ chuyển động dọc theo trục của nó với tốc độ $v$ đối với quan sát viên đứng yên. Theo thuyết tương đối hẹp, phát biểu nào đúng?",
      options: [
        "Thanh bị dãn dài thêm khi chuyển động nhanh.",
        "Chiều dài đo được bị co ngắn theo phương chuyển động: $l = l_0\\sqrt{1 - v^2/c^2}$, còn kích thước vuông góc phương chuyển động không đổi.",
        "Thời gian trên đồng hồ chuyển động trôi nhanh hơn đồng hồ đứng yên.",
        "Động năng của thanh vẫn tính bằng $\\frac{1}{2}m_0 v^2$ khi $v$ gần bằng $c$."
      ],
      answerIndex: 1,
      explanation: "Theo phép biến đổi Lorentz, chiều dài chỉ bị co dọc theo phương chuyển động: $l = l_0\\sqrt{1-v^2/c^2} < l_0$, còn khoảng thời gian đo được bị dãn ra: $\\Delta t = \\Delta t_0 / \\sqrt{1-v^2/c^2} > \\Delta t_0$ (đồng hồ chuyển động chạy chậm hơn)."
    },
    {
      id: "qz-vl3-10",
      tag: "Chương 6 · Vật đen tuyệt đối",
      question: "Khi nhiệt độ tuyệt đối $T$ của một vật đen tuyệt đối tăng lên gấp **2 lần** ($T_2 = 2T_1$), năng suất phát xạ toàn phần $R_T$ và bước sóng cực đại $\\lambda_{\\max}$ thay đổi thế nào?",
      options: [
        "$R_T$ tăng $8$ lần và $\\lambda_{\\max}$ giảm $4$ lần.",
        "$R_T$ tăng $4$ lần và $\\lambda_{\\max}$ tăng $2$ lần.",
        "$R_T$ tăng $16$ lần và $\\lambda_{\\max}$ giảm $2$ lần.",
        "$R_T$ tăng $16$ lần và $\\lambda_{\\max}$ không đổi."
      ],
      answerIndex: 2,
      explanation: "Theo Stefan–Boltzmann $R_T = \\sigma T^4 \\Rightarrow$ khi $T$ tăng $2$ lần thì $R_T$ tăng $2^4 = 16$ lần. Theo định luật dịch chuyển Wien $\\lambda_{\\max} = b/T \\Rightarrow$ khi $T$ tăng $2$ lần thì $\\lambda_{\\max}$ giảm $2$ lần (dịch về phía sóng ngắn)."
    },
    {
      id: "qz-vl3-11",
      tag: "Chương 6 · Hiệu ứng quang điện",
      question: "Trong thí nghiệm quang điện ngoài, nếu tăng cường độ chùm sáng kích thích nhưng vẫn giữ nguyên tần số ánh sáng ($f > f_0$), đại lượng nào sau đây **tăng lên**, còn đại lượng nào **không đổi**?",
      options: [
        "Giới hạn quang điện $\\lambda_0$ của kim loại giảm xuống.",
        "Động năng ban đầu cực đại $K_{\\max}$ tăng lên; dòng bão hòa không đổi.",
        "Cả $K_{\\max}$ và hiệu điện thế hãm $U_h$ đều tăng tỷ lệ với cường độ sáng.",
        "Cường độ dòng quang điện bão hòa tăng lên; động năng ban đầu cực đại $K_{\\max}$ của quang electron không đổi."
      ],
      answerIndex: 3,
      explanation: "Theo phương trình Einstein $hf = A + K_{\\max} = A + eU_h$, $K_{\\max}$ và $U_h$ chỉ phụ thuộc vào **tần số (bước sóng)** ánh sáng tới và công thoát $A$. Tăng cường độ sáng tức là tăng số phôtôn gửi tới mỗi giây, làm tăng số quang electron bứt ra (tăng dòng bão hòa)."
    },
    {
      id: "qz-vl3-12",
      tag: "Chương 6 · Hiệu ứng Compton",
      question: "Trong hiện tượng tán xạ Compton của tia X lên các electron tự do, độ tăng bước sóng $\\Delta\\lambda = \\lambda' - \\lambda = 2\\Lambda_C\\sin^2(\\theta/2)$ phụ thuộc vào yếu tố nào?",
      options: [
        "Chỉ phụ thuộc vào **góc tán xạ $\\theta$** (và cực đại khi tán xạ ngược $\\theta = 180^\\circ$).",
        "Phụ thuộc vào bước sóng $\\lambda$ của tia X tới và khối lượng chất tán xạ.",
        "Chỉ xảy ra khi dùng ánh sáng nhìn thấy bước sóng dài.",
        "Bằng $0$ ở mọi góc tán xạ khác $0$."
      ],
      answerIndex: 0,
      explanation: "Độ dịch bước sóng $\\Delta\\lambda = 2\\Lambda_C\\sin^2(\\theta/2)$ hoàn toàn độc lập với bước sóng $\\lambda$ tới và bản chất chất tán xạ, chỉ phụ thuộc góc tán xạ $\\theta$ (khi $\\theta = 180^\\circ \\Rightarrow \\Delta\\lambda_{\\max} = 2\\Lambda_C$). Đây là bằng chứng thực nghiệm chứng tỏ phôtôn mang động lượng $p = h/\\lambda$."
    },
    {
      id: "qz-vl3-13",
      tag: "Chương 7 · Sóng De Broglie",
      question: "Một electron và một prôtôn chuyển động phi tương đối tính với **cùng động năng** $W_d$. So sánh bước sóng De Broglie của chúng ($\\lambda_e$ và $\\lambda_p$):",
      options: [
        "$\\lambda_e = \\lambda_p$ vì cùng động năng.",
        "$\\lambda_e > \\lambda_p$ vì khối lượng electron nhỏ hơn nhiều khối lượng prôtôn ($m_e \\ll m_p$).",
        "$\\lambda_e < \\lambda_p$ vì khối lượng electron nhỏ hơn prôtôn.",
        "Electron không có bước sóng De Broglie vì có khối lượng nghỉ khác không."
      ],
      answerIndex: 1,
      explanation: "Trong giới hạn phi tương đối tính: $\\lambda = \\dfrac{h}{\\sqrt{2m W_d}}$. Cùng động năng $W_d$, hạt có khối lượng $m$ càng nhỏ thì bước sóng De Broglie $\\lambda$ càng lớn, nên $\\lambda_e \\gg \\lambda_p$."
    },
    {
      id: "qz-vl3-14",
      tag: "Chương 7 · Hệ thức bất định Heisenberg",
      question: "Hệ quả vật lý trực tiếp nào được suy ra từ hệ thức bất định Heisenberg $\\Delta x \\cdot \\Delta p_x \\ge \\hbar/2$ đối với electron trong nguyên tử hoặc trong giếng thế?",
      options: [
        "Electron luôn chuyển động theo quỹ đạo tròn phẳng xác định như hành tinh quay quanh Mặt Trời.",
        "Vận tốc của hạt vi mô luôn lớn hơn tốc độ ánh sáng $c$.",
        "Trong nguyên tử hay giếng thế không tồn tại khái niệm quỹ đạo chính xác; năng lượng cơ bản tối thiểu của hạt trong giếng thế luôn dương ($E_1 > 0$).",
        "Vị trí và động lượng của hạt vi mô có thể đo chính xác đồng thời nếu dùng kính hiển vi đủ tốt."
      ],
      answerIndex: 2,
      explanation: "Do bị giam trong vùng hẹp $\\Delta x \\sim a$, độ bất định động lượng $\\Delta p_x \\gtrsim \\hbar/a > 0$, nên động năng tối thiểu của hạt không bao giờ bằng $0$ ($E_1 > 0$) và khái niệm quỹ đạo cổ điển mất ý nghĩa trong thế giới vi mô."
    },
    {
      id: "qz-vl3-15",
      tag: "Chương 7 · Hàm sóng & Phương trình Schrödinger",
      question: "Trong cơ học lượng tử, đại lượng $|\\psi(x,y,z)|^2\\,dV$ và các điều kiện chuẩn của hàm sóng $\\psi$ có ý nghĩa gì?",
      options: [
        "$|\\psi|^2 dV$ là điện tích của hạt tại điểm $(x,y,z)$; $\\psi$ có thể gián đoạn tùy ý.",
        "$|\\psi|^2$ biểu diễn vận tốc tức thời của hạt.",
        "$\\psi$ trực tiếp đo tọa độ chính xác của hạt tại thời điểm $t$.",
        "$|\\psi|^2 dV$ là xác suất tìm thấy hạt trong phần tử thể tích $dV$; $\\psi$ phải đơn trị, liên tục (kể cả $\\psi'$) và tiến tới $0$ khi $r \\to \\infty$."
      ],
      answerIndex: 3,
      explanation: "Theo cách giải thích xác suất (Max Born): $|\\psi|^2$ là mật độ xác suất và $|\\psi|^2 dV$ là **xác suất tìm thấy hạt** trong thể tích $dV$. Vì thế hàm sóng bắt buộc phải đơn trị, liên tục (với đạo hàm bậc 1 liên tục khi thế năng hữu hạn) và hữu hạn, tiến về $0$ ở vô cùng để tích phân chuẩn hóa hội tụ về $1$."
    },
    {
      id: "qz-vl3-16",
      tag: "Chương 7 · Giếng thế 1D sâu vô hạn",
      question: "Một electron bị giam trong giếng thế 1 chiều sâu vô hạn bề rộng $a$. Xác suất tìm thấy electron ở trạng thái kích thích thứ nhất ($n = 2$) sẽ bằng $0$ tại điểm nào bên trong giếng ($0 < x < a$)?",
      options: [
        "Tại chính giữa giếng $x = a/2$.",
        "Tại $x = a/4$ và $x = 3a/4$.",
        "Không có điểm nào bên trong giếng có mật độ xác suất bằng $0$.",
        "Trên toàn bộ đoạn từ $0$ đến $a/2$."
      ],
      answerIndex: 0,
      explanation: "Hàm sóng ở trạng thái $n=2$ là $\\psi_2(x) = \\sqrt{\\frac{2}{a}}\\sin\\left(\\frac{2\\pi x}{a}\\right)$. Tại $x = a/2$, $\\sin(\\pi) = 0 \\Rightarrow |\\psi_2(a/2)|^2 = 0$ (nút sóng ở giữa giếng, hoàn toàn trái ngược trực giác cơ học cổ điển!)."
    },
    {
      id: "qz-vl3-17",
      tag: "Chương 7 · Giếng thế năng 1D",
      question: "Vi hạt trong giếng thế 1D sâu vô hạn có năng lượng cơ bản là $E_1$. Để chuyển từ trạng thái cơ bản ($n=1$) lên trạng thái kích thích thứ **hai** ($n=3$), hạt phải hấp thụ phôtôn có năng lượng bằng:",
      options: [
        "$3 E_1$.",
        "$8 E_1$.",
        "$9 E_1$.",
        "$4 E_1$."
      ],
      answerIndex: 1,
      explanation: "Lưu ý cực dễ nhầm: trạng thái cơ bản là $n=1$, kích thích thứ nhất là $n=2$, kích thích thứ **hai** là $n=3$! Năng lượng $E_3 = 3^2 E_1 = 9E_1$, nên năng lượng phôtôn hấp thụ là $\\varepsilon = E_3 - E_1 = 9E_1 - E_1 = 8E_1$."
    },
    {
      id: "qz-vl3-18",
      tag: "Chương 7 · Dao tử điều hòa lượng tử",
      question: "Theo cơ học lượng tử (Mục 7.4.3 đề cương PH1131), phổ năng lượng của một dao tử điều hòa một chiều có tần số góc $\\omega$ có đặc điểm nào sau đây?",
      options: [
        "Năng lượng biến thiên liên tục và đạt giá trị cực tiểu $E_{\\min} = 0$.",
        "Năng lượng tỷ lệ với bình phương số lượng tử $E_n \\propto n^2$.",
        "Năng lượng lượng tử hóa cách đều $E_n = \\left(n + \\dfrac{1}{2}\\right)\\hbar\\omega$ ($n = 0, 1, 2,\\dots$) với năng lượng điểm không $E_0 = \\dfrac{1}{2}\\hbar\\omega > 0$.",
        "Chỉ tồn tại hai mức năng lượng duy nhất tương ứng $n=0$ và $n=1$."
      ],
      answerIndex: 2,
      explanation: "Khác với giếng thế vô hạn ($E_n \\propto n^2$), các mức năng lượng của dao tử điều hòa **cách đều nhau** một lượng $\\Delta E = \\hbar\\omega$, và ngay ở trạng thái cơ bản ($n=0$) dao tử vẫn dao động với năng lượng điểm không $E_0 = \\frac{1}{2}\\hbar\\omega > 0$ phù hợp với hệ thức bất định Heisenberg."
    },
    {
      id: "qz-vl3-19",
      tag: "Chương 1 · Quang lộ & Định lý Malus",
      question: "Trong quang học sóng (Mục 1.1 đề cương PH1131), khái niệm **quang lộ** $L$ và nội dung **Định lý Malus** được phát biểu chuẩn xác như thế nào?",
      options: [
        "Quang lộ luôn nhỏ hơn quãng đường hình học trong môi trường chiết suất $n > 1$.",
        "Quang lộ chỉ được định nghĩa cho ánh sáng đơn sắc truyền trong chân không.",
        "Định lý Malus khẳng định vận tốc ánh sáng không phụ thuộc vào chiết suất môi trường.",
        "Quang lộ $L = n d$ (hay $\\int n\\,ds$) là quãng đường ánh sáng đi được trong chân không trong cùng khoảng thời gian truyền trong môi trường; mọi tia sáng giữa hai mặt sóng liên tiếp có quang lộ bằng nhau."
      ],
      answerIndex: 3,
      explanation: "Theo Định lý Malus, các tia sáng xuất phát từ một mặt sóng và vuông góc với nó thì sau bao nhiêu phản xạ/khúc xạ vẫn vuông góc với mặt sóng mới, đồng thời quang lộ dọc theo tất cả các tia giữa hai mặt sóng bất kỳ luôn bằng nhau."
    },
    {
      id: "qz-vl3-20",
      tag: "Chương 1 · Ánh sáng trắng & Gương Lloyd",
      question: "Khi làm thí nghiệm giao thoa bằng **ánh sáng trắng** trên khe Young và giao thoa bằng **gương Lloyd** (chiếu ánh sáng là là mặt gương), hiện tượng quan sát được ở vị trí trung tâm (hiệu đường đi hình học bằng $0$) lần lượt là:",
      options: [
        "Ở khe Young là vân sáng trắng; ở gương Lloyd tại cạnh tiếp xúc gương luôn là **vân tối** do tia phản xạ trên gương chịu bước nhảy pha $\\pi$ (mất $\\lambda/2$).",
        "Ở cả hai thí nghiệm đều thu được vân sáng trắng cực đại.",
        "Ở khe Young vân trung tâm có màu đỏ, còn ở gương Lloyd là vân sáng trắng.",
        "Ánh sáng trắng không thể tạo vân giao thoa ngay cả tại vân trung tâm."
      ],
      answerIndex: 0,
      explanation: "Ở khe Young, hiệu quang lộ tại $x=0$ bằng $0$ cho mọi bước sóng nên các màu chồng khít tạo **vân sáng trắng**, hai bên là dải màu cầu vồng. Ở gương Lloyd, tia phản xạ trên mặt gương ($n > 1$) bị đảo pha $\\pi$ (tương đương mất $\\lambda/2$) nên ngay tại mép gương ($d=0$) luôn là **vân tối**."
    },
    {
      id: "qz-vl3-21",
      tag: "Chương 1 · Giao thoa kế Michelson",
      question: "Trong giao thoa kế Michelson (Mục 1.5 đề cương PH1131), khi dịch chuyển gương di động $M_1$ tịnh tiến một đoạn $\\Delta d$, ta đếm được $m$ vân giao thoa dịch qua dấu chữ thập của kính ngắm. Bước sóng ánh sáng $\\lambda$ liên hệ với $\\Delta d$ theo hệ thức nào?",
      options: [
        "$\\Delta d = m\\lambda$",
        "$\\Delta d = m\\dfrac{\\lambda}{2}$",
        "$\\Delta d = m\\dfrac{\\lambda}{4}$",
        "$\\Delta d = 2m\\lambda$"
      ],
      answerIndex: 1,
      explanation: "Khi gương dịch đi đoạn $\\Delta d$, chùm sáng đi tới gương và phản xạ ngược lại thêm quãng đường $2\\Delta d$, nên hiệu quang lộ thay đổi $2\\Delta d = m\\lambda \\Rightarrow \\Delta d = m\\dfrac{\\lambda}{2}$ (mỗi nửa bước sóng dịch chuyển gương ứng với $1$ vân sáng đi qua)."
    },
    {
      id: "qz-vl3-22",
      tag: "Chương 2 · Phân biệt Giao thoa & Nhiễu xạ",
      question: "Theo chuẩn đầu ra M1.1 của đề cương PH1131, điểm giống nhau và khác nhau bản chất nhất giữa hai hiện tượng **Giao thoa** và **Nhiễu xạ** ánh sáng là gì?",
      options: [
        "Giao thoa là hiện tượng lượng tử của phôtôn, còn nhiễu xạ là hiện tượng truyền thẳng của tia sáng.",
        "Nhiễu xạ chỉ xảy ra với tia X, không xảy ra với ánh sáng nhìn thấy.",
        "Cả hai đều là sự chồng chất của các sóng kết hợp; nhưng giao thoa thường xét chồng chất từ số hữu hạn nguồn kết hợp rời rạc, còn nhiễu xạ là sóng lệch khỏi phương truyền thẳng qua khe/vật cản rồi tự giao thoa giữa vô số nguồn thứ cấp Huygens–Fresnel.",
        "Giao thoa luôn tạo cực đại sáng đều nhau vô tận, còn nhiễu xạ chỉ tạo một vết tối duy nhất."
      ],
      answerIndex: 2,
      explanation: "Về bản chất vật lý, cả hai đều chứng minh tính sóng và tuân theo nguyên lý chồng chất sóng kết hợp. Về mặt hiện tượng: nhiễu xạ nhấn mạnh sự uốn cong/lan truyền lệch khỏi phương thẳng của mặt sóng qua lỗ hẹp/mép vật cản, tạo các nguồn thứ cấp liên tục giao thoa với nhau."
    },
    {
      id: "qz-vl3-23",
      tag: "Chương 3 · Ánh sáng tự nhiên & Định luật Malus",
      question: "Chiếu chùm ánh sáng tự nhiên có cường độ $I_{\\text{tn}}$ truyền lần lượt qua kính phân cực $P_1$ rồi qua kính phân tích $P_2$ có quang trục hợp với nhau góc $\\alpha = 60^\\circ$ (bỏ qua hấp thụ). Cường độ sáng sau $P_1$ và sau $P_2$ lần lượt bằng:",
      options: [
        "$I_1 = I_{\\text{tn}}$ và $I_2 = \\dfrac{1}{4}I_{\\text{tn}}$",
        "$I_1 = \\dfrac{1}{2}I_{\\text{tn}}$ và $I_2 = \\dfrac{1}{4}I_{\\text{tn}}$",
        "$I_1 = \\dfrac{1}{2}I_{\\text{tn}}$ và $I_2 = \\dfrac{3}{8}I_{\\text{tn}}$",
        "$I_1 = \\dfrac{1}{2}I_{\\text{tn}}$ và $I_2 = \\dfrac{1}{8}I_{\\text{tn}}$"
      ],
      answerIndex: 3,
      explanation: "Ánh sáng tự nhiên dao động đẳng hướng theo mọi phương nên khi qua kính $P_1$, cường độ giảm đúng một nửa: $I_1 = \\frac{1}{2}I_{\\text{tn}}$. Ánh sáng sau $P_1$ là ánh sáng phân cực phẳng, truyền tiếp qua $P_2$ tuân theo Định luật Malus: $I_2 = I_1\\cos^2(60^\\circ) = \\frac{1}{2}I_{\\text{tn}}\\cdot\\left(\\frac{1}{2}\\right)^2 = \\frac{1}{8}I_{\\text{tn}}$."
    },
    {
      id: "qz-vl3-24",
      tag: "Chương 3 · Hiệu ứng quay mặt phẳng phân cực",
      question: "Khi ánh sáng phân cực phẳng truyền qua lớp dung dịch chất quang hoạt (như nước đường) bề dày $d$ và nồng độ $C$, hoặc qua bản tinh thể đơn trục khối lượng riêng $\\rho$, mặt phẳng phân cực quay đi một góc $\\varphi$ tuân theo công thức nào?",
      options: [
        "$\\varphi = [\\alpha] C d$ (dung dịch) và $\\varphi = [\\alpha] \\rho d$ (tinh thể)",
        "$\\varphi = \\dfrac{[\\alpha]}{C d}$",
        "$\\varphi = [\\alpha] C^2 d$",
        "Góc quay $\\varphi$ không phụ thuộc vào bề dày $d$ mà chỉ phụ thuộc cường độ sáng tới"
      ],
      answerIndex: 0,
      explanation: "Theo định luật Biot (Mục 3.3 đề cương PH1131), góc quay mặt phẳng phân cực tỷ lệ thuận với nồng độ $C$ (hoặc $\\rho$) và chiều dày $d$ mà tia sáng đi qua. Đây là nguyên lý chế tạo đường kế / phân cực kế dùng trong hóa học và y dược."
    },
    {
      id: "qz-vl3-25",
      tag: "Chương 4 · Tán xạ Tyndall",
      question: "Theo Chương 4 đề cương PH1131, điều kiện để ánh sáng truyền thẳng không bị tán xạ và nguyên nhân gây ra **tán xạ Tyndall** là gì?",
      options: [
        "Ánh sáng truyền thẳng tốt nhất trong môi trường vẩn có nhiều hạt bụi lơ lửng.",
        "Ánh sáng truyền thẳng trong môi trường đồng nhất quang học (chiết suất không đổi); tán xạ Tyndall xảy ra trong môi trường vẩn chứa các hạt ngoại lai lơ lửng (khói, sương mù, dung dịch keo) có kích thước cỡ bước sóng ánh sáng.",
        "Tán xạ Tyndall chỉ xảy ra trong chân không tuyệt đối.",
        "Tán xạ Tyndall làm tăng bước sóng tia X tương tự hiệu ứng Compton."
      ],
      answerIndex: 1,
      explanation: "Trong môi trường hoàn toàn đồng nhất (không có bất đồng nhất chiết suất), các sóng thứ cấp triệt tiêu theo phương bên và chỉ tăng cường theo phương truyền thẳng. Khi có các hạt lơ lửng gây bất đồng nhất chiết suất, chùm sáng bị tán xạ sang mọi phương (hiệu ứng Tyndall giúp nhìn rõ vệt nắng xuyên qua bụi hay sương)."
    },
    {
      id: "qz-vl3-26",
      tag: "Chương 4 · Tán xạ phân tử Rayleigh",
      question: "Ngay cả trong khí quyển sạch không bụi, ánh sáng Mặt Trời vẫn chịu **tán xạ phân tử** (do thăng giáng mật độ phân tử) với cường độ $I \\propto \\dfrac{1}{\\lambda^4}$. Hệ quả tự nhiên nổi bật của quy luật này là:",
      options: [
        "Bầu trời ban ngày hoàn toàn đen tối như ngoài vũ trụ.",
        "Ánh sáng đỏ bước sóng dài tán xạ mạnh nhất vào giữa trưa nên bầu trời có màu đỏ.",
        "Các tia bước sóng ngắn (xanh lam, tím) bị tán xạ mạnh gấp nhiều lần tia đỏ, khiến bầu trời ban ngày có màu xanh lam, còn lúc hoàng hôn tia sáng truyền xiên qua khí quyển mất hết tia xanh nên Mặt Trời có màu đỏ cam.",
        "Mọi bước sóng đều tán xạ với cường độ như nhau nên mây và bầu trời luôn cùng một màu."
      ],
      answerIndex: 2,
      explanation: "Vì $\\lambda_{\\text{đỏ}} \\approx 0{,}7\\,\\mu\\text{m}$ và $\\lambda_{\\text{lam}} \\approx 0{,}45\\,\\mu\\text{m}$, tỷ số $\\left(\\frac{0{,}7}{0{,}45}\\right)^4 \\approx 6$, tức ánh sáng xanh lam tán xạ mạnh hơn ánh sáng đỏ gần $6$ lần — giải thích màu xanh của bầu trời quang đãng và màu đỏ khi Mặt Trời lặn."
    },
    {
      id: "qz-vl3-27",
      tag: "Chương 5 · Hai tiên đề Einstein & Tính đồng thời",
      question: "Theo thuyết tương đối hẹp Einstein (Mục 5.1–5.3 đề cương PH1131), nhận định nào sau đây ĐÚNG về tính bất biến của tốc độ ánh sáng và **tính tương đối của sự đồng thời**?",
      options: [
        "Tốc độ ánh sáng trong chân không thay đổi tùy theo vận tốc nguồn phát sáng.",
        "Hai biến cố xảy ra đồng thời tại hai vị trí khác nhau trong hệ quy chiếu $K$ thì luôn luôn đồng thời trong mọi hệ quy chiếu $K'$ khác.",
        "Mọi định luật vật lý đều có dạng khác nhau trong các hệ quy chiếu quán tính.",
        "Tốc độ ánh sáng $c$ trong chân không như nhau trong mọi hệ quy chiếu quán tính; hai biến cố đồng thời tại hai điểm khác nhau trong hệ $K$ nói chung **không đồng thời** trong hệ $K'$ chuyển động đối với $K$."
      ],
      answerIndex: 3,
      explanation: "Từ 2 tiên đề Einstein (Nguyên lý tương đối + Nguyên lý bất biến của $c$) suy ra biến đổi Lorentz $t' = \\gamma(t - vx/c^2)$: vì số hạng $vx/c^2$ phụ thuộc tọa độ $x$, hai sự kiện cùng thời điểm $t_1 = t_2$ ở hai vị trí $x_1 \\neq x_2$ sẽ cho $t'_1 \\neq t'_2$."
    },
    {
      id: "qz-vl3-28",
      tag: "Chương 5 · Khối lượng & Hệ thức năng lượng Einstein",
      question: "Xét một hạt tự do có khối lượng nghỉ $m_0$ chuyển động với tốc độ $v$ trong thuyết tương đối hẹp ($\\gamma = 1/\\sqrt{1-v^2/c^2}$). Biểu thức ĐÚNG của năng lượng toàn phần $E$, động năng $K$ và liên hệ năng lượng – động lượng là:",
      options: [
        "$E = \\gamma m_0 c^2,\\quad K = (\\gamma - 1)m_0 c^2,\\quad E^2 = p^2 c^2 + m_0^2 c^4$",
        "$E = \\dfrac{1}{2}m_0 v^2,\\quad K = \\gamma m_0 c^2,\\quad E = p c^2$",
        "$E = m_0 c^2,\\quad K = \\gamma m_0 c^2,\\quad E^2 = p^2 c^2 - m_0^2 c^4$",
        "$E = \\gamma m_0 v^2,\\quad K = \\dfrac{1}{2}\\gamma m_0 v^2$"
      ],
      answerIndex: 0,
      explanation: "Năng lượng toàn phần $E = m c^2 = \\gamma m_0 c^2$ bằng tổng năng lượng nghỉ $E_0 = m_0 c^2$ và động năng $K = E - E_0 = (\\gamma - 1)m_0 c^2$. Khi $v \\ll c$, khai triển cho $K \\approx \\frac{1}{2}m_0 v^2$. Ngoài ra $E^2 - p^2 c^2 = (m_0 c^2)^2$ là bất biến Lorentz."
    },
    {
      id: "qz-vl3-29",
      tag: "Chương 6 · Kirchhoff, Planck & Hỏa kế quang học",
      question: "Trong Chương 6 đề cương PH1131 (M3.1–M3.2), phát biểu nào ĐÚNG về Định luật Kirchhoff, giả thuyết lượng tử Planck và ứng dụng đo nhiệt độ bằng **hỏa kế quang học**?",
      options: [
        "Theo Kirchhoff, vật có hệ số hấp thụ càng nhỏ thì phát xạ càng mạnh.",
        "Định luật Kirchhoff khẳng định tỷ số $r_{\\lambda,T}/a_{\\lambda,T}$ là hàm phổ quát chỉ phụ thuộc $\\lambda, T$ (chính bằng năng suất phát xạ của VĐTĐ); giả thuyết Planck ($\\varepsilon = hf$) giải quyết khủng hoảng tử ngoại; hỏa kế quang học dùng các định luật bức xạ nhiệt để đo nhiệt độ lò nung từ xa.",
        "Công thức Rayleigh–Jeans phù hợp hoàn toàn ở vùng bước sóng ngắn (tử ngoại).",
        "Hỏa kế quang học phải tiếp xúc trực tiếp vào lõi lò nung mới đo được nhiệt độ."
      ],
      answerIndex: 1,
      explanation: "Định luật Kirchhoff cho thấy vật hấp thụ tốt tia nào thì cũng phát xạ tốt tia đó. Dựa vào Stefan–Boltzmann và Wien/Planck, hỏa kế quang học so sánh độ chói hoặc tổng bức xạ từ vật nóng sáng ở xa mà không cần tiếp xúc."
    },
    {
      id: "qz-vl3-30",
      tag: "Chương 7 · Hiệu ứng đường ngầm",
      question: "Trong cơ học lượng tử (Mục 7.4.2 đề cương PH1131), bản chất của **hiệu ứng đường ngầm** (tunneling) là gì?",
      options: [
        "Hạt có năng lượng $E < U_0$ luôn bị phản xạ $100\\%$ tại vách rào thế giống như cơ học cổ điển.",
        "Hạt phải mượn năng lượng vô hạn từ bên ngoài để nhảy qua đỉnh rào thế.",
        "Với rào thế cao $U_0$ bề rộng hữu hạn, hàm sóng của hạt có năng lượng $E < U_0$ không triệt tiêu ngay lập tức mà suy giảm theo hàm mũ trong rào và còn khác $0$ phía sau rào — tạo xác suất khác $0$ để hạt xuyên qua rào.",
        "Hiệu ứng đường ngầm chỉ xuất hiện khi thế năng $U_0 = \\infty$."
      ],
      answerIndex: 2,
      explanation: "Do tính sóng của vi hạt, nghiệm phương trình Schrödinger bên trong vùng cấm cổ điển ($E < U_0$) có dạng suy giảm hàm mũ $e^{-\\kappa x}$. Nếu rào thế đủ hẹp, biên độ sóng lọt sang phía bên kia vẫn khác $0$, giải thích được phân rã phóng xạ $\\alpha$ và nguyên lý kính hiển vi quét đường ngầm STM."
    }
  ];

  global.VL3_DATA = {
    docs: VL3_DOCS,
    flashcards: VL3_EXTRA_FLASHCARDS,
    quizzes: VL3_QUIZZES
  };
})(window);
