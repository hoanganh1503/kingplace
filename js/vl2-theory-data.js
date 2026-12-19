/**
 * Kingplace — Bộ 25 Câu Ôn tập Lý thuyết Tự luận Vật lý Đại cương 2 (PH1120 — HUST)
 * Nguồn rà soát: "Bộ câu hỏi Lý thuyết VLDC2 2025.1 - CLB HTHT.pdf" (46 trang, Chương 1 -> Chương 9)
 * Đã kiểm chứng vật lý/toán học và đính chính 16 lỗi / thiếu sót nghiêm trọng + lỗi ký hiệu/chính tả.
 */
(function (global) {
  "use strict";

  var CHAPTERS = [
    { id: 1, short: "Ch. 1", name: "Chương 1 · Điện trường tĩnh" },
    { id: 2, short: "Ch. 2", name: "Chương 2 · Vật dẫn" },
    { id: 3, short: "Ch. 3", name: "Chương 3 · Điện môi" },
    { id: 4, short: "Ch. 4", name: "Chương 4 · Từ trường" },
    { id: 5, short: "Ch. 5", name: "Chương 5 · Cảm ứng điện từ" },
    { id: 6, short: "Ch. 6", name: "Chương 6 · Vật liệu từ" },
    { id: 7, short: "Ch. 7", name: "Chương 7 · Trường điện từ" },
    { id: 8, short: "Ch. 8", name: "Chương 8 · Dao động điện từ" },
    { id: 9, short: "Ch. 9", name: "Chương 9 · Sóng điện từ" }
  ];

  var CORRECTIONS_SUMMARY = [
    {
      id: "err-01",
      cau: 1,
      chapter: 1,
      severity: "ký hiệu",
      original: "Định luật Coulomb bỏ dấu giá trị tuyệt đối $q_1 q_2$ ở vài chỗ; nguyên lý chồng chất viết $\\sum E_i$ thiếu dấu vectơ.",
      fixed: "Viết rõ $F = \\dfrac{|q_1 q_2|}{4\\pi\\varepsilon\\varepsilon_0 r^2}$ và $\\vec{E} = \\sum_{i=1}^n \\vec{E}_i$.",
      reason: "Lực có độ lớn không âm và nguyên lý chồng chất là phép cộng vectơ."
    },
    {
      id: "err-02",
      cau: 2,
      chapter: 1,
      severity: "nghiêm trọng",
      original: "Lưỡng cực thiếu chiều $\\vec{l}$; dây thẳng viết $dE = dE_y = dE\\cos\\alpha$; vành tròn dùng trùng góc $\\varphi$ cho cả góc cực và góc nghiêng; đĩa tròn viết $\\int_0^r \\dots dr$ trùng biến.",
      fixed: "Quy ước $\\vec{l}$ từ $-q \\to +q$; phân biệt $dE_n = dE\\cos\\alpha$; vành dùng $\\varphi \\in [0,2\\pi]$ và góc nghiêng $\\alpha$; đĩa đặt bán kính $R$, biến tích phân $r \\in [0, R]$.",
      reason: "Tránh trùng biến tích phân và nhầm hướng vectơ $\\vec{E}$ trên mặt trung trực vs trục lưỡng cực."
    },
    {
      id: "err-03",
      cau: 3,
      chapter: 1,
      severity: "nghiêm trọng",
      original: "O-G thiếu dấu vectơ $d\\vec{S}$, kết luận nhầm là \"từ thông\"; mặt phẳng vô hạn lấy diện tích đáy trụ là $2\\pi r$; hai mặt phẳng trái dấu viết nhầm $D = \\dfrac{\\sigma}{\\varepsilon\\varepsilon_0}$.",
      fixed: "Kết luận đúng là điện thông; diện tích đáy trụ là $S$ ($2DS = \\sigma S \\Rightarrow E = \\dfrac{\\sigma}{2\\varepsilon\\varepsilon_0}$); với 2 mặt phẳng trái dấu: $D = \\sigma$ và $E = \\dfrac{\\sigma}{\\varepsilon\\varepsilon_0}$; trụ rỗng nêu rõ $E(r<R)=0$.",
      reason: "Nhầm chu vi $2\\pi r$ với diện tích $S$ và nhầm điện cảm $D$ với cường độ điện trường $E$ làm sai bản chất điện môi."
    },
    {
      id: "err-04",
      cau: 4,
      chapter: 1,
      severity: "thiếu ý",
      original: "Chứng minh công lực tĩnh điện mới xét cho 1 điện tích điểm $q$, chưa nêu bước mở rộng cho hệ điện tích bất kỳ.",
      fixed: "Bổ sung bước áp dụng nguyên lý chồng chất $\\vec{E} = \\sum \\vec{E}_i$ để khẳng định $\\oint_C \\vec{E}\\cdot d\\vec{s} = 0$ đúng với mọi trường tĩnh điện.",
      reason: "Đủ logic chặt chẽ theo barem chấm tự luận HUST."
    },
    {
      id: "err-05",
      cau: 5,
      chapter: 1,
      severity: "thiếu ý",
      original: "Lỗi chính tả tiêu đề (\"Nếu định nghĩa\", \"Ý nghĩa của mặt đẳng thế\") và thiếu tính chất chiều đường sức.",
      fixed: "Sửa thành \"Nêu định nghĩa\", \"Tính chất của mặt đẳng thế\" và bổ sung tính chất thứ 4: đường sức điện luôn hướng từ nơi có điện thế cao sang nơi có điện thế thấp.",
      reason: "Tính chất thứ 4 gắn trực tiếp với hệ thức $\\vec{E} = -\\text{grad}\\,V$."
    },
    {
      id: "err-06",
      cau: 6,
      chapter: 1,
      severity: "nghiêm trọng",
      original: "Viết sai dấu liên hệ: $\\vec{E}d\\vec{s} = dV$ hay $dV = -\\vec{E}d\\vec{s}$, dính ký tự thừa `cos (I)` và thiếu dạng gradient.",
      fixed: "Sửa chuẩn: $\\vec{E}\\cdot d\\vec{s} = -dV \\Leftrightarrow dV = -\\vec{E}\\cdot d\\vec{s} = -E\\,ds\\cos\\alpha$, suy ra $E_s = -\\dfrac{\\partial V}{\\partial s}$ và $\\vec{E} = -\\text{grad}\\,V$; bổ sung $V(r\\le R) = \\dfrac{q}{4\\pi\\varepsilon\\varepsilon_0 R}$.",
      reason: "Sai dấu giữa $\\vec{E}\\cdot d\\vec{s}$ và $dV$ dẫn tới ngược chiều trường."
    },
    {
      id: "err-07",
      cau: 8,
      chapter: 2,
      severity: "nghiêm trọng",
      original: "Tụ điện cầu tính $U = V_1 - V_2 = E\\cdot d = \\dfrac{Q}{4\\pi\\varepsilon_0\\varepsilon}(\\frac{1}{R_1}-\\frac{1}{R_2})$ (dùng công thức trường đều!).",
      fixed: "Điện trường tụ cầu không đều nên phải tích phân: $U = \\int_{R_1}^{R_2} E\\,dr = \\int_{R_1}^{R_2} \\dfrac{Q}{4\\pi\\varepsilon_0\\varepsilon r^2}\\,dr = \\dfrac{Q(R_2 - R_1)}{4\\pi\\varepsilon_0\\varepsilon R_1 R_2}$.",
      reason: "Áp dụng $U = E\\cdot d$ cho tụ cầu là sai phương pháp nghiêm trọng dù đáp số cuối trùng hợp."
    },
    {
      id: "err-08",
      cau: 9,
      chapter: 2,
      severity: "ký hiệu",
      original: "Dùng chữ hoa $W_e$ cho mật độ năng lượng điện trường, trùng ký hiệu năng lượng toàn phần $W$.",
      fixed: "Chuẩn hóa chữ thường $w_e = \\dfrac{W}{\\Delta V} = \\dfrac{1}{2}\\varepsilon_0\\varepsilon E^2 = \\dfrac{1}{2}\\vec{D}\\cdot\\vec{E}$ và $W = \\int_V w_e\\,dV$.",
      reason: "Phân biệt rõ mật độ năng lượng ($w_e$, J/m³) với năng lượng ($W$, J)."
    },
    {
      id: "err-09",
      cau: 10,
      chapter: 3,
      severity: "thiếu ý · ký hiệu",
      original: "Dùng chữ hoa $\\vec{P}_{ei}$ cho mômen lưỡng cực phân tử; khẳng định $\\vec{P}_e = \\varepsilon_0\\chi_e\\vec{E}$ không nêu điều kiện; thiếu định nghĩa góc $\\alpha$ trong chứng minh $\\sigma'$.",
      fixed: "Dùng chữ thường $\\vec{p}_{ei}$; nêu rõ điều kiện **điện môi đồng chất, đẳng hướng, tuyến tính**; định nghĩa $\\alpha = (\\vec{P}_e, \\vec{n})$ để suy $\\sigma' = P_e\\cos\\alpha = P_{en}$.",
      reason: "Trong tinh thể dị hướng, $\\chi_e$ là tenxơ chứ không phải vô hướng."
    },
    {
      id: "err-10",
      cau: 13,
      chapter: 4,
      severity: "nghiêm trọng",
      original: "Chứng minh đoạn dây thẳng đặt $\\dfrac{l}{R} = \\cot\\theta \\Rightarrow dl = \\dfrac{R\\,d\\theta}{\\sin^2\\theta}$ làm mất dấu trừ vi phân; ghi lỗi cận tích phân `I \\int_A B`.",
      fixed: "Đặt tọa độ $y = -R\\cot\\theta$ dọc theo chiều dòng điện nên $dy = +\\dfrac{R\\,d\\theta}{\\sin^2\\theta} > 0$, tích phân từ $\\theta_1 \\to \\theta_2$ cho $B = \\dfrac{\\mu\\mu_0 I}{4\\pi R}(\\cos\\theta_1 - \\cos\\theta_2)$.",
      reason: "Vi phân của $\\cot\\theta$ là $-d\\theta/\\sin^2\\theta$; đổi trục $y = -R\\cot\\theta$ giúp dấu dương nhất quán."
    },
    {
      id: "err-11",
      cau: 15,
      chapter: 4,
      severity: "nghiêm trọng",
      original: "Trường hợp 2 chứng minh Ampère viết thừa nhân tử $\\varphi$ và sai tích phân kín $\\oint_{1a2}\\varphi\\,d\\varphi$; ứng dụng solenoid viết $\\oint_C \\vec{H}\\cdot d\\vec{l} = \\dfrac{nI}{L} = n_0 I$ (đánh đồng lưu số với $H$).",
      fixed: "Sửa chứng minh: $\\oint_C d\\varphi = \\int_{1a2} d\\varphi + \\int_{2b1} d\\varphi = \\Delta\\varphi - \\Delta\\varphi = 0$; solenoid dùng chu tuyến chữ nhật $abcd$: $\\oint \\vec{H}\\cdot d\\vec{l} = H\\cdot L = nI \\Rightarrow H = n_0 I$.",
      reason: "Hai lỗi toán học trực tiếp khi biến đổi tích phân đường."
    },
    {
      id: "err-12",
      cau: 16,
      chapter: 4,
      severity: "thiếu ý",
      original: "Nêu tác dụng của từ trường lên khung dòng điện nhưng bỏ sót công thức mômen ngẫu lực từ $\\vec{M}$.",
      fixed: "Bổ sung $\\vec{p}_m = I\\vec{S}$ và $\\vec{M} = \\vec{p}_m \\times \\vec{B}$ ($M = ISB\\sin\\alpha$).",
      reason: "Đây là công thức chuẩn có trong thang điểm tự luận Chương 4."
    },
    {
      id: "err-13",
      cau: 18,
      chapter: 5,
      severity: "thiếu ý",
      original: "Tiêu đề lỗi \"hiện tượng Chiều điện từ\", thiếu biểu thức $\\mathcal{E}_c = -\\dfrac{d\\Phi_m}{dt}$ ở mục định luật cơ bản và giải thích hiệu ứng bề mặt còn sơ sài.",
      fixed: "Sửa tiêu đề; ghi rõ $\\mathcal{E}_c = -\\dfrac{d\\Phi_m}{dt}$; bổ sung cơ chế từ thông biến thiên trong lõi dây sinh dòng Foucault ngược chiều dòng chính ở tâm và cùng chiều ở lớp ngoài.",
      reason: "Đảm bảo đủ công thức Faraday + giải thích vật lý hiệu ứng bề mặt."
    },
    {
      id: "err-14",
      cau: 19,
      chapter: 5,
      severity: "ký hiệu",
      original: "Dùng chữ Hy Lạp $\\omega_m$ (tần số góc) làm ký hiệu mật độ năng lượng từ trường.",
      fixed: "Đổi thành chữ Latin thường $w_m = \\dfrac{B^2}{2\\mu\\mu_0} = \\dfrac{1}{2}\\vec{B}\\cdot\\vec{H}$ và $W_m = \\int_V w_m\\,dV$.",
      reason: "Tránh nhầm lẫn với tần số góc $\\omega$."
    },
    {
      id: "err-15",
      cau: 21,
      chapter: 6,
      severity: "nghiêm trọng",
      original: "(1) Nghịch từ rơi mất mật độ nguyên tử $n_0$ trong $\\vec{J}$; (2) Xếp nhầm Niken ($\\text{Ni}$) vào nhóm chất thuận từ; (3) Định nghĩa Ferit từ còn mơ hồ.",
      fixed: "(1) $\\vec{J} = -\\dfrac{n_0 e^2 Z \\overline{r^2}}{6m}\\vec{B}_0$; (2) Chuyển $\\text{Ni}$ về **sắt từ** (tại $T < T_C \\approx 358^\\circ\\text{C}$), thuận từ ví dụ $\\text{Al, Na, K, Pt, O}_2$; (3) Ferit $\\text{MeO}\\cdot\\text{Fe}_2\\text{O}_3$ có từ tính feri mạnh và điện trở suất rất lớn, giảm tổn hao Foucault ở tần số cao.",
      reason: "Phân loại sai Ni là lỗi kiến thức cơ bản; mất $n_0$ làm sai thứ nguyên $\\vec{J}$."
    },
    {
      id: "err-16",
      cau: 24,
      chapter: 8,
      severity: "nghiêm trọng",
      original: "(1) Tích phân $q = \\int_0^t I_0\\cos(\\omega_0 t+\\varphi)dt$ bỏ sót cận dưới $0$; (2) Trùng ký hiệu $I_0$ cho cả tắt dần và cưỡng bức; (3) **Sai dấu pha cưỡng bức**: viết $\\cot\\Phi = -\\dfrac{\\Omega L - 1/(\\Omega C)}{R}$ khi $\\xi = \\xi_0\\sin\\Omega t,\\; I = I_0\\cos(\\Omega t+\\Phi)$.",
      fixed: "(1) Lấy nguyên hàm hằng số $0$: $q = \\dfrac{I_0}{\\omega_0}\\sin(\\omega_0 t+\\varphi)$; (2) Đặt $A_0$ cho thành phần quá độ; (3) Đính chính dấu **CỘNG**: $\\cot\\Phi = +\\dfrac{\\Omega L - \\frac{1}{\\Omega C}}{R}$ (hoặc dạng cùng hàm sin: $I = I_0\\sin(\\Omega t - \\varphi)$ với $\\tan\\varphi = \\dfrac{\\Omega L - \\frac{1}{\\Omega C}}{R}$) và thêm điều kiện cộng hưởng $\\Omega_{\\text{ch}} = \\dfrac{1}{\\sqrt{LC}}$.",
      reason: "Kiểm chứng bằng giới hạn thuần cảm ($R\\to 0^+$): dòng trễ pha $\\pi/2$ nên $\\Phi = -\\pi/2 - \\alpha$, suy ra $\\cot\\Phi = +\\tan\\alpha > 0$."
    }
  ];

  var QUESTIONS = [
    {
      num: 1,
      chapter: 1,
      chapterName: "Chương 1 · Điện trường tĩnh",
      title: "Định luật Coulomb, cường độ điện trường & nguyên lý chồng chất",
      prompt: "Phát biểu định luật Coulomb, định nghĩa cường độ điện trường $\\vec{E}$, vectơ điện cảm $\\vec{D}$ và nguyên lý chồng chất điện trường.",
      rubric: [
        "Công thức lực Coulomb có $|q_1 q_2|$, nêu rõ ý nghĩa $k = \\dfrac{1}{4\\pi\\varepsilon\\varepsilon_0}$ và phạm vi điện tích điểm.",
        "Định nghĩa $\\vec{E} = \\dfrac{\\vec{F}}{q_0}$ và công thức do điện tích điểm $q$ gây ra.",
        "Liên hệ $\\vec{D} = \\varepsilon\\varepsilon_0\\vec{E}$ và ý nghĩa độc lập môi trường đồng chất.",
        "Nguyên lý chồng chất dạng vectơ: $\\vec{E} = \\sum_{i=1}^n \\vec{E}_i$ và mở rộng tích phân $\\vec{E} = \\int d\\vec{E}$."
      ],
      corrections: [
        "Đính chính ký hiệu PDF: Viết đầy đủ trị tuyệt đối $|q_1 q_2|$ trong biểu thức độ lớn lực Coulomb và bổ sung dấu vectơ cho $\\vec{E}_i$ trong $\\vec{E} = \\sum_{i=1}^n \\vec{E}_i$."
      ],
      sections: [
        {
          heading: "1. Định luật Coulomb",
          lines: [
            "Lực tương tác tĩnh điện giữa hai điện tích điểm $q_1, q_2$ đứng yên đặt cách nhau một khoảng $r$ trong môi trường điện môi đồng chất, đẳng hướng có hằng số điện môi $\\varepsilon$ có phương nằm trên đường thẳng nối hai điện tích (hút nhau nếu trái dấu, đẩy nhau nếu cùng dấu) và độ lớn tỷ lệ thuận với tích độ lớn hai điện tích, tỷ lệ nghịch với bình phương khoảng cách:",
            "$$F = \\dfrac{1}{4\\pi\\varepsilon\\varepsilon_0}\\dfrac{|q_1 q_2|}{r^2}$$",
            "Trong đó $\\varepsilon_0 = 8{,}86\\cdot 10^{-12}\\,\\text{C}^2/(\\text{N}\\cdot\\text{m}^2)$ là hằng số điện, hệ số trong chân không ($\\varepsilon = 1$) là $k = \\dfrac{1}{4\\pi\\varepsilon_0} \\approx 9\\cdot 10^9\\,\\text{N}\\cdot\\text{m}^2/\\text{C}^2$."
          ]
        },
        {
          heading: "2. Cường độ điện trường & Vectơ điện cảm",
          lines: [
            "**Cường độ điện trường $\\vec{E}$** tại một điểm là đại lượng vectơ đặc trưng cho điện trường về phương diện tác dụng lực, được đo bằng thương số giữa lực tĩnh điện $\\vec{F}$ tác dụng lên điện tích thử dương $q_0$ đặt tại điểm đó và độ lớn của $q_0$:",
            "$$\\vec{E} = \\dfrac{\\vec{F}}{q_0} \\quad (\\text{đơn vị: V/m hoặc N/C})$$",
            "Điện trường do một điện tích điểm $q$ gây ra tại điểm cách nó một đoạn $r$ (vectơ $\\vec{r}$ hướng từ $q$ đến điểm xét):",
            "$$\\vec{E} = \\dfrac{q}{4\\pi\\varepsilon\\varepsilon_0 r^3}\\vec{r}, \\qquad E = \\dfrac{|q|}{4\\pi\\varepsilon\\varepsilon_0 r^2}$$",
            "**Vectơ điện cảm (cảm ứng điện) $\\vec{D}$** trong môi trường đồng chất, đẳng hướng liên hệ với $\\vec{E}$ qua:",
            "$$\\vec{D} = \\varepsilon\\varepsilon_0\\vec{E} \\quad (\\text{đơn vị: C/m}^2)$$"
          ]
        },
        {
          heading: "3. Nguyên lý chồng chất điện trường",
          lines: [
            "Vectơ cường độ điện trường tổng hợp do một hệ $n$ điện tích điểm $q_1, q_2, \\dots, q_n$ gây ra tại điểm $M$ bằng tổng vectơ các cường độ điện trường thành phần do từng điện tích gây ra tại $M$ (khi coi như các điện tích khác không có mặt):",
            "$$\\vec{E} = \\sum_{i=1}^n \\vec{E}_i$$",
            "Đối với vật tích điện phân bố liên tục, ta chia vật thành các phần tử vô cùng nhỏ mang điện tích $dq$ (coi là điện tích điểm), khi đó:",
            "$$\\vec{E} = \\int_{\\text{vật}} d\\vec{E} = \\int_{\\text{vật}} \\dfrac{dq}{4\\pi\\varepsilon\\varepsilon_0 r^3}\\vec{r}$$"
          ]
        }
      ]
    },
    {
      num: 2,
      chapter: 1,
      chapterName: "Chương 1 · Điện trường tĩnh",
      title: "Ứng dụng nguyên lý chồng chất tính $\\vec{E}$ (lưỡng cực, dây dài, vành tròn, đĩa tròn)",
      prompt: "Áp dụng nguyên lý chồng chất để thiết lập công thức tính cường độ điện trường của: (a) Lưỡng cực điện trên đường trung trực; (b) Dây dẫn thẳng dài vô hạn; (c) Vành tròn tích điện đều trên trục; (d) Đĩa tròn tích điện đều trên trục.",
      rubric: [
        "Lưỡng cực điện: nêu rõ $\\vec{P}_e = q\\vec{l}$ (chiều $-q \\to +q$), suy $\\vec{E} = -\\dfrac{\\vec{P}_e}{4\\pi\\varepsilon\\varepsilon_0 r^3}$ khi $r \\gg l$.",
        "Dây dài vô hạn: chia $dq = \\lambda\\,dx$, dùng biến góc $\\alpha \\in (-\\pi/2, \\pi/2)$ để ra $E = \\dfrac{\\lambda}{2\\pi\\varepsilon\\varepsilon_0 r}$.",
        "Vành tròn: tách thành phần dọc trục $dE_x = dE\\cos\\alpha$, tích phân theo góc phương vị $\\varphi \\in [0,2\\pi]$ ra $E = \\dfrac{qh}{4\\pi\\varepsilon\\varepsilon_0(R^2+h^2)^{3/2}}$.",
        "Đĩa tròn: chia thành các vành mảnh $dq = \\sigma(2\\pi r\\,dr)$ với $r \\in [0, R]$ để ra $E = \\dfrac{\\sigma}{2\\varepsilon\\varepsilon_0}\\left(1 - \\dfrac{1}{\\sqrt{1 + R^2/h^2}}\\right)$."
      ],
      corrections: [
        "Đính chính 4 lỗi ở PDF: (1) Bổ sung chiều $\\vec{l}$ từ $-q \\to +q$; (2) Sửa ký hiệu $dE = dE_y = dE\\cos\\alpha$ thành $dE_n = dE\\cos\\alpha$; (3) Tách riêng góc phương vị $\\varphi$ và góc nghiêng $\\alpha$ ở vành tròn; (4) Đổi bán kính đĩa thành $R$ để không trùng biến tích phân $r$ trong $\\int_0^R \\dots dr$."
      ],
      sections: [
        {
          heading: "a) Lưỡng cực điện trên đường trung trực (và trục lưỡng cực)",
          lines: [
            "Lưỡng cực điện gồm hai điện tích điểm $+q$ và $-q$ ($q > 0$) đặt cách nhau khoảng nhỏ $l$. Mômen lưỡng cực điện $\\vec{P}_e = q\\vec{l}$, trong đó vectơ $\\vec{l}$ hướng từ **$-q$ đến $+q$**.",
            "Xét điểm $M$ trên đường trung trực cách trung điểm $O$ một đoạn $r \\gg l$, khoảng cách từ mỗi điện tích tới $M$ là $R = \\sqrt{r^2 + (l/2)^2} \\approx r$. Hai vectơ $\\vec{E}_+$ và $\\vec{E}_-$ có độ lớn bằng nhau $E_+ = E_- = \\dfrac{q}{4\\pi\\varepsilon\\varepsilon_0 R^2}$. Theo đối xứng, thành phần dọc đường trung trực triệt tiêu, còn thành phần song song $\\vec{l}$ cộng lại và hướng ngược chiều $\\vec{P}_e$:",
            "$$E = 2 E_+ \\sin\\theta = 2\\dfrac{q}{4\\pi\\varepsilon\\varepsilon_0 R^2}\\cdot \\dfrac{l/2}{R} = \\dfrac{ql}{4\\pi\\varepsilon\\varepsilon_0\\left(r^2 + l^2/4\\right)^{3/2}} \\approx \\dfrac{P_e}{4\\pi\\varepsilon\\varepsilon_0 r^3}$$",
            "Dạng vectơ: $\\vec{E} = -\\dfrac{\\vec{P}_e}{4\\pi\\varepsilon\\varepsilon_0 r^3}$ (ngược chiều $\\vec{P}_e$). *Mở rộng*: Trên đường trục kéo dài của lưỡng cực ($r \\gg l$), $\\vec{E}_{\\text{trục}} = \\dfrac{2\\vec{P}_e}{4\\pi\\varepsilon\\varepsilon_0 r^3}$ (cùng chiều $\\vec{P}_e$)."
          ]
        },
        {
          heading: "b) Dây dẫn thẳng dài vô hạn tích điện đều mật độ $\\lambda$",
          lines: [
            "Xét điểm $M$ cách dây một khoảng vuông góc $r$. Hạ $MO \\perp$ dây ($MO = r$). Lấy phần tử dài $dx$ tại tọa độ $x$ mang điện tích $dq = \\lambda\\,dx$, nhìn từ $M$ dưới góc $\\alpha$ so với $MO$ (từ $M$ tới $dx$ cách $R = \\dfrac{r}{\\cos\\alpha}$, và $x = r\\tan\\alpha \\Rightarrow dx = \\dfrac{r\\,d\\alpha}{\\cos^2\\alpha}$).",
            "Do tính đối xứng của dây vô hạn, mọi cặp phần tử đối xứng qua $O$ triệt tiêu thành phần dọc theo dây, chỉ còn thành phần vuông góc hướng ra xa dây (với $\\lambda > 0$):",
            "$$dE_n = dE\\cos\\alpha = \\dfrac{\\lambda\\,dx\\cos\\alpha}{4\\pi\\varepsilon\\varepsilon_0 R^2} = \\dfrac{\\lambda\\,(r\\,d\\alpha/\\cos^2\\alpha)\\cos\\alpha}{4\\pi\\varepsilon\\varepsilon_0 (r/\\cos\\alpha)^2} = \\dfrac{\\lambda\\cos\\alpha\\,d\\alpha}{4\\pi\\varepsilon\\varepsilon_0 r}$$",
            "Lấy tích phân cho dây dài vô hạn ($\\alpha$ biến thiên từ $-\\pi/2$ đến $+\\pi/2$):",
            "$$E = \\int_{-\\pi/2}^{\\pi/2} \\dfrac{\\lambda\\cos\\alpha}{4\\pi\\varepsilon\\varepsilon_0 r}\\,d\\alpha = \\dfrac{\\lambda}{4\\pi\\varepsilon\\varepsilon_0 r}\\Big[\\sin\\alpha\\Big]_{-\\pi/2}^{\\pi/2} = \\dfrac{\\lambda}{2\\pi\\varepsilon\\varepsilon_0 r}$$"
          ]
        },
        {
          heading: "c) Vành tròn mảnh bán kính $R$ tích điện đều $q$ trên trục đối xứng",
          lines: [
            "Xét điểm $M$ nằm trên trục vuông góc với mặt phẳng vành, cách tâm $O$ một đoạn $h$. Chia vành thành các cung nhỏ góc ở tâm $d\\varphi$ ($\\varphi \\in [0, 2\\pi]$) mang điện $dq = \\dfrac{q}{2\\pi}\\,d\\varphi$. Khoảng cách từ mỗi phần tử tới $M$ không đổi bằng $\\sqrt{R^2 + h^2}$, hợp với trục góc nghiêng $\\alpha$ có $\\cos\\alpha = \\dfrac{h}{\\sqrt{R^2 + h^2}}$.",
            "Do đối xứng trục, các thành phần vuông góc với trục triệt tiêu, chỉ còn hình chiếu dọc trục:",
            "$$dE_x = dE\\cos\\alpha = \\dfrac{dq}{4\\pi\\varepsilon\\varepsilon_0(R^2 + h^2)}\\cdot\\dfrac{h}{\\sqrt{R^2 + h^2}} = \\dfrac{qh}{8\\pi^2\\varepsilon\\varepsilon_0(R^2 + h^2)^{3/2}}\\,d\\varphi$$",
            "Tích phân từ $\\varphi = 0$ đến $2\\pi$:",
            "$$E = \\int_0^{2\\pi} dE_x = \\dfrac{qh}{4\\pi\\varepsilon\\varepsilon_0\\left(R^2 + h^2\\right)^{3/2}}$$"
          ]
        },
        {
          heading: "d) Đĩa tròn phẳng bán kính $R$ tích điện đều mật độ mặt $\\sigma$",
          lines: [
            "Chia đĩa tròn thành các vành khăn đồng tâm có bán kính $r$ ($0 \\le r \\le R$), bề rộng $dr$, diện tích $dS = 2\\pi r\\,dr$, mang điện tích $dq = \\sigma\\,dS = 2\\pi\\sigma r\\,dr$. Áp dụng kết quả phần (c) cho từng vành bán kính $r$ tại điểm $M$ cách tâm đoạn $h > 0$:",
            "$$dE = \\dfrac{h\\,dq}{4\\pi\\varepsilon\\varepsilon_0(r^2 + h^2)^{3/2}} = \\dfrac{\\sigma h}{2\\varepsilon\\varepsilon_0}\\cdot\\dfrac{r\\,dr}{(r^2 + h^2)^{3/2}}$$",
            "Đặt $u = r^2 + h^2 \\Rightarrow du = 2r\\,dr$, lấy tích phân với $r$ chạy từ $0$ đến $R$:",
            "$$E = \\dfrac{\\sigma h}{4\\varepsilon\\varepsilon_0}\\int_{h^2}^{R^2+h^2} u^{-3/2}\\,du = \\dfrac{\\sigma h}{2\\varepsilon\\varepsilon_0}\\left[\\dfrac{-1}{\\sqrt{u}}\\right]_{h^2}^{R^2+h^2} = \\dfrac{\\sigma}{2\\varepsilon\\varepsilon_0}\\left(1 - \\dfrac{1}{\\sqrt{1 + R^2/h^2}}\\right)$$",
            "Khi $R \\to \\infty$ (đĩa rộng vô hạn), ta thu lại điện trường mặt phẳng vô hạn $E = \\dfrac{\\sigma}{2\\varepsilon\\varepsilon_0}$."
          ]
        }
      ]
    },
    {
      num: 3,
      chapter: 1,
      chapterName: "Chương 1 · Điện trường tĩnh",
      title: "Định lý Ostrogradsky–Gauss (O-G) cho điện trường & 4 ứng dụng đối xứng",
      prompt: "Phát biểu và chứng minh định lý Ostrogradsky–Gauss cho điện trường. Áp dụng định lý O-G tính điện trường của: mặt cầu mang điện đều, mặt phẳng vô hạn, hai mặt phẳng song song tích điện trái dấu, và mặt trụ rỗng dài vô hạn.",
      rubric: [
        "Phát biểu & chứng minh: $\\Phi_e = \\oint_S \\vec{D}\\cdot d\\vec{S} = \\sum q_{i,\\text{tự do}}$ bằng góc khối $d\\Omega$ cho điện tích trong/ngoài mặt kín + chồng chất.",
        "Mặt cầu mang điện đều bán kính $R$: ngoài cầu $E = \\dfrac{q}{4\\pi\\varepsilon\\varepsilon_0 r^2}$; trong cầu rỗng $E = 0$.",
        "Mặt phẳng vô hạn: trụ xuyên 2 đáy $S \\Rightarrow 2DS = \\sigma S \\Rightarrow E = \\dfrac{\\sigma}{2\\varepsilon\\varepsilon_0}$.",
        "Hai mặt phẳng trái dấu: giữa 2 bản $D = \\sigma$, $E = \\dfrac{\\sigma}{\\varepsilon\\varepsilon_0}$; ngoài $E = 0$. Trụ rỗng dài vô hạn: $E(r>R) = \\dfrac{\\lambda}{2\\pi\\varepsilon\\varepsilon_0 r}$, $E(r<R) = 0$."
      ],
      corrections: [
        "Đính chính 4 lỗi ở PDF: (1) Bổ sung mũi tên vectơ $d\\vec{S}$ và chứng minh tổng quát qua góc khối (thay vì chỉ mặt cầu); sửa kết luận \"Vậy từ thông...\" thành **điện thông**; (2) Mặt phẳng vô hạn sửa diện tích đáy trụ từ $2\\pi r$ (chu vi!) thành $S$; (3) Hai mặt phẳng trái dấu sửa nhầm lẫn $D = \\dfrac{\\sigma}{\\varepsilon\\varepsilon_0}$ thành $D = \\sigma$ và $E = \\dfrac{\\sigma}{\\varepsilon\\varepsilon_0}$; (4) Nêu rõ $E=0$ bên trong trụ rỗng."
      ],
      sections: [
        {
          heading: "1. Phát biểu & Chứng minh định lý O-G",
          lines: [
            "**Phát biểu**: Điện thông (thông lượng cảm ứng điện) gửi qua một mặt kín $(S)$ bất kỳ bằng tổng đại số các điện tích tự do nằm bên trong mặt kín đó:",
            "$$\\Phi_e = \\oint_{(S)} \\vec{D}\\cdot d\\vec{S} = \\sum_{i,\\text{trong }(S)} q_i$$",
            "**Chứng minh**: Xét một điện tích điểm $q$ và mặt kín $(S)$:",
            "- *Trường hợp $q$ nằm bên trong $(S)$*: Thông lượng qua phần tử mặt $d\\vec{S}$ (pháp tuyến hướng ra ngoài, hợp với $\\vec{D}$ góc $\\alpha$) là $d\\Phi_e = D\\,dS\\cos\\alpha = \\dfrac{q}{4\\pi r^2}\\,dS\\cos\\alpha = \\dfrac{q}{4\\pi}\\,d\\Omega$, với $d\\Omega = \\dfrac{dS\\cos\\alpha}{r^2}$ là góc khối nhìn $dS$ từ $q$. Tích phân trên toàn mặt kín cho góc khối toàn phần $\\oint d\\Omega = 4\\pi$, suy ra $\\Phi_e = \\dfrac{q}{4\\pi}\\cdot 4\\pi = q$.",
            "- *Trường hợp $q$ nằm bên ngoài $(S)$*: Mọi hình nón vô cùng mảnh đỉnh tại $q$ đều cắt mặt kín $(S)$ một số chẵn lần; các cặp phần tử mặt có góc khối bằng nhau nhưng dấu ngược nhau (một đi vào ứng $\\cos\\alpha < 0$, một đi ra ứng $\\cos\\alpha > 0$) nên tổng điện thông bằng $0$.",
            "- *Trường hợp hệ nhiều điện tích*: Áp dụng nguyên lý chồng chất $\\vec{D} = \\sum \\vec{D}_k$, các điện tích ngoài mặt kín cho tổng điện thông bằng $0$, suy ra $\\Phi_e = \\oint_S \\vec{D}\\cdot d\\vec{S} = \\sum q_{i,\\text{trong }(S)}$. (**Lưu ý**: đây là **điện thông**, không phải từ thông)."
          ]
        },
        {
          heading: "2. Các ứng dụng đối xứng tiêu biểu",
          lines: [
            "**(a) Mặt cầu tâm $O$ bán kính $R$ mang điện đều $q$**: Chọn mặt Gauss là mặt cầu đồng tâm bán kính $r$. Do đối xứng cầu, $\\vec{D}$ xuyên tâm và có độ lớn không đổi trên mặt cầu Gauss: $\\oint \\vec{D}\\cdot d\\vec{S} = D\\cdot 4\\pi r^2$.",
            "- Bên ngoài ($r > R$): Mặt Gauss bao trọn điện tích $q \\Rightarrow D\\cdot 4\\pi r^2 = q \\Rightarrow E = \\dfrac{|q|}{4\\pi\\varepsilon\\varepsilon_0 r^2}$.",
            "- Bên trong mặt cầu rỗng ($r < R$): Không có điện tích bên trong ($q_{\\text{trong}} = 0$) $\\Rightarrow E = 0$. *(Nếu là quả cầu đặc điện môi tích điện đều thể tích thì $q_{\\text{trong}} = q(r/R)^3 \\Rightarrow E = \\dfrac{|q|r}{4\\pi\\varepsilon\\varepsilon_0 R^3}$)*.",
            "**(b) Mặt phẳng rộng vô hạn tích điện đều mật độ $\\sigma$**: Dựng mặt Gauss hình trụ kín có đường sinh vuông góc mặt phẳng và hai đáy diện tích $S$ đối xứng qua mặt phẳng. Trên mặt xung quanh, $\\vec{D} \\perp d\\vec{S}$ nên thông lượng bằng $0$. Trên hai đáy $\\vec{D} \\parallel d\\vec{S}$:",
            "$$\\Phi_e = 2DS = \\sigma S \\implies D = \\dfrac{\\sigma}{2} \\implies E = \\dfrac{|\\sigma|}{2\\varepsilon\\varepsilon_0}$$",
            "**(c) Hai mặt phẳng song song vô hạn tích điện đều bằng nhau, trái dấu ($+\\sigma, -\\sigma$)**: Theo nguyên lý chồng chất, ở khoảng không gian bên ngoài hai mặt phẳng, $\\vec{E}_1$ và $\\vec{E}_2$ cùng độ lớn ngược chiều nên triệt tiêu ($E_{\\text{ngoài}} = 0$). Ở khoảng giữa hai mặt phẳng, chúng cùng chiều từ bản dương sang bản âm nên:",
            "$$D = 2D_1 = |\\sigma|, \\qquad E = 2E_1 = \\dfrac{|\\sigma|}{\\varepsilon\\varepsilon_0}$$",
            "**(d) Mặt trụ rỗng dài vô hạn bán kính $R$ tích điện đều (mật độ dài $\\lambda = 2\\pi R\\sigma$)**: Chọn mặt Gauss là mặt trụ đồng trục bán kính $r$, chiều cao $l$. Hai đáy trụ có thông lượng bằng $0$, mặt xung quanh có $\\Phi_e = D\\cdot 2\\pi r l$.",
            "- Bên ngoài ($r > R$): $D\\cdot 2\\pi r l = \\lambda l \\implies E = \\dfrac{|\\lambda|}{2\\pi\\varepsilon\\varepsilon_0 r} = \\dfrac{|\\sigma| R}{\\varepsilon\\varepsilon_0 r}$.",
            "- Bên trong ($r < R$): $q_{\\text{trong}} = 0 \\implies E = 0$."
          ]
        }
      ]
    },
    {
      num: 4,
      chapter: 1,
      chapterName: "Chương 1 · Điện trường tĩnh",
      title: "Công của lực tĩnh điện & Tính chất thế của trường tĩnh điện",
      prompt: "Tính công của lực tĩnh điện khi dịch chuyển một điện tích $q_0$ từ điểm $M$ đến điểm $N$ trong điện trường. Từ đó chứng minh trường tĩnh điện là một trường thế.",
      rubric: [
        "Thiết lập công nguyên tố $dA = q_0\\vec{E}\\cdot d\\vec{s} = \\dfrac{q q_0}{4\\pi\\varepsilon\\varepsilon_0 r^2}dr$.",
        "Tích phân thu được $A_{MN} = \\dfrac{q q_0}{4\\pi\\varepsilon\\varepsilon_0}\\left(\\dfrac{1}{r_M} - \\dfrac{1}{r_N}\\right)$ — chỉ phụ thuộc vị trí đầu và cuối.",
        "Mở rộng cho hệ điện tích bất kỳ bằng nguyên lý chồng chất.",
        "Suy ra lưu số dọc đường cong kín $\\oint_C \\vec{E}\\cdot d\\vec{s} = 0$ — kết luận trường tĩnh điện là trường thế."
      ],
      corrections: [
        "Bổ sung bước mở rộng theo nguyên lý chồng chất từ 1 điện tích điểm $q$ sang trường tĩnh điện của hệ điện tích bất kỳ."
      ],
      sections: [
        {
          heading: "1. Công của lực tĩnh điện",
          lines: [
            "Xét điện tích thử $q_0$ dịch chuyển từ $M$ đến $N$ trên đường cong $(C)$ bất kỳ trong điện trường của một điện tích điểm $q$ đứng yên. Trên dịch chuyển vô cùng nhỏ $d\\vec{s}$, hợp với $\\vec{r}$ (vẽ từ $q$ đến vị trí $q_0$) góc $\\alpha$ thì hình chiếu lên phương bán kính là $dr = ds\\cos\\alpha$. Công nguyên tố của lực tĩnh điện $\\vec{F} = q_0\\vec{E}$ là:",
            "$$dA = \\vec{F}\\cdot d\\vec{s} = q_0\\vec{E}\\cdot d\\vec{s} = \\dfrac{q q_0}{4\\pi\\varepsilon\\varepsilon_0 r^2}\\,ds\\cos\\alpha = \\dfrac{q q_0}{4\\pi\\varepsilon\\varepsilon_0 r^2}\\,dr$$",
            "Tích phân trên toàn bộ quỹ đạo từ $M$ (cách $q$ khoảng $r_M$) đến $N$ (cách $q$ khoảng $r_N$):",
            "$$A_{MN} = \\int_{r_M}^{r_N} \\dfrac{q q_0}{4\\pi\\varepsilon\\varepsilon_0 r^2}\\,dr = \\dfrac{q q_0}{4\\pi\\varepsilon\\varepsilon_0}\\left(\\dfrac{1}{r_M} - \\dfrac{1}{r_N}\\right)$$",
            "Nếu điện trường do hệ $n$ điện tích $q_1,\\dots,q_n$ gây ra, theo nguyên lý chồng chất $\\vec{E} = \\sum_{i=1}^n \\vec{E}_i$ nên công tổng cộng bằng tổng công của từng điện tích thành phần:",
            "$$A_{MN} = \\sum_{i=1}^n \\dfrac{q_i q_0}{4\\pi\\varepsilon\\varepsilon_0}\\left(\\dfrac{1}{r_{iM}} - \\dfrac{1}{r_{iN}}\\right)$$"
          ]
        },
        {
          heading: "2. Chứng minh tính chất thế (lưu số bằng 0)",
          lines: [
            "Biểu thức $A_{MN}$ cho thấy công của lực tĩnh điện **không phụ thuộc hình dạng đường đi** mà chỉ phụ thuộc vị trí điểm đầu $M$ và điểm cuối $N$.",
            "Đặc biệt, khi $q_0$ dịch chuyển theo một đường cong kín $(C)$ ($M \\equiv N$, tức $r_{iM} = r_{iN}$), công tổng cộng bằng không ($A = 0$). Rút $q_0 \\neq 0$ ra ngoài dấu tích phân ta có:",
            "$$A = q_0\\oint_{(C)} \\vec{E}\\cdot d\\vec{s} = 0 \\implies \\oint_{(C)} \\vec{E}\\cdot d\\vec{s} = 0$$",
            "**Kết luận**: Lưu số của vectơ cường độ điện trường dọc theo một đường cong kín bất kỳ luôn bằng $0$. Do đó trường tĩnh điện là một **trường thế**."
          ]
        }
      ]
    },
    {
      num: 5,
      chapter: 1,
      chapterName: "Chương 1 · Điện trường tĩnh",
      title: "Thế năng tĩnh điện, Điện thế, Hiệu điện thế & Mặt đẳng thế",
      prompt: "Nêu định nghĩa thế năng của điện tích trong điện trường, điện thế, hiệu điện thế và các tính chất của mặt đẳng thế.",
      rubric: [
        "Thế năng $W_M$: công dịch chuyển $q_0$ từ $M$ ra xa vô cùng (khi quy ước $W_\\infty = 0$), $A_{MN} = W_M - W_N$.",
        "Điện thế $V_M = W_M / q_0$, công thức điện thế của điện tích điểm và hệ điện tích.",
        "Hiệu điện thế $U_{MN} = V_M - V_N = A_{MN} / q_0$.",
        "Định nghĩa và đủ 4 tính chất của mặt đẳng thế."
      ],
      corrections: [
        "Sửa lỗi chính tả đề mục của PDF (\"Nếu định nghĩa\" -> \"Nêu định nghĩa\", \"Ý nghĩa của mặt đẳng thế\" -> \"Tính chất của mặt đẳng thế\") và bổ sung tính chất thứ 4 (đường sức hướng từ $V$ cao sang $V$ thấp)."
      ],
      sections: [
        {
          heading: "1. Thế năng tĩnh điện, Điện thế & Hiệu điện thế",
          lines: [
            "**Thế năng tĩnh điện $W_M$**: Vì lực tĩnh điện là lực thế nên công dịch chuyển điện tích $q_0$ từ $M$ đến $N$ bằng độ giảm thế năng: $A_{MN} = W_M - W_N$. Khi chọn mốc thế năng bằng $0$ ở vô cùng ($W_\\infty = 0$), thế năng của $q_0$ tại $M$ bằng công của lực tĩnh điện khi đưa $q_0$ từ $M$ ra xa vô cực ($W_M = A_{M\\infty}$). Trong trường điện tích điểm $q$: $W_M = \\dfrac{q q_0}{4\\pi\\varepsilon\\varepsilon_0 r_M}$.",
            "**Điện thế $V_M$** tại điểm $M$ đặc trưng cho điện trường về phương diện năng lượng, được đo bằng thế năng của một đơn vị điện tích dương đặt tại $M$:",
            "$$V_M = \\dfrac{W_M}{q_0} = \\dfrac{A_{M\\infty}}{q_0} \\quad (\\text{đơn vị: Vôn, V})$$",
            "Điện thế do điện tích điểm $q$ gây ra: $V = \\dfrac{q}{4\\pi\\varepsilon\\varepsilon_0 r}$ (với $V_\\infty = 0$). Do hệ điện tích điểm: $V = \\sum_i \\dfrac{q_i}{4\\pi\\varepsilon\\varepsilon_0 r_i}$.",
            "**Hiệu điện thế $U_{MN}$** giữa hai điểm $M, N$ là hiệu các điện thế tại $M$ và $N$, bằng công của lực tĩnh điện dịch chuyển một đơn vị điện tích dương từ $M$ tới $N$:",
            "$$U_{MN} = V_M - V_N = \\dfrac{A_{MN}}{q_0} \\implies A_{MN} = q_0(V_M - V_N) = q_0 U_{MN}$$"
          ]
        },
        {
          heading: "2. Mặt đẳng thế và 4 tính chất cơ bản",
          lines: [
            "**Định nghĩa**: Mặt đẳng thế là quỹ tích những điểm trong điện trường có cùng một giá trị điện thế ($V(x,y,z) = C = \\text{const}$).",
            "**4 tính chất của mặt đẳng thế**:",
            "1. Các mặt đẳng thế khác nhau không bao giờ cắt nhau (vì mỗi điểm trong điện trường chỉ có một giá trị điện thế xác định).",
            "2. Công của lực tĩnh điện khi dịch chuyển một điện tích trên cùng một mặt đẳng thế luôn bằng $0$: $A_{MN} = q_0(V_M - V_N) = 0$.",
            "3. Tại mọi điểm, vectơ cường độ điện trường $\\vec{E}$ luôn **vuông góc** với mặt đẳng thế đi qua điểm đó (vì với dịch chuyển $d\\vec{s}$ nằm trên mặt đẳng thế, $q_0\\vec{E}\\cdot d\\vec{s} = dA = 0 \\Rightarrow \\vec{E} \\perp d\\vec{s}$).",
            "4. Các đường sức điện trường luôn xuất phát từ mặt đẳng thế có **điện thế cao hơn** hướng tới mặt đẳng thế có **điện thế thấp hơn**."
          ]
        }
      ]
    },
    {
      num: 6,
      chapter: 1,
      chapterName: "Chương 1 · Điện trường tĩnh",
      title: "Mối liên hệ giữa $\\vec{E}$ và $V$ & Ứng dụng tính hiệu điện thế",
      prompt: "Thiết lập hệ thức liên hệ giữa cường độ điện trường $\\vec{E}$ và điện thế $V$. Áp dụng tính điện thế của mặt cầu mang điện đều, hiệu điện thế giữa hai mặt phẳng song song và giữa hai mặt trụ đồng trục.",
      rubric: [
        "Công nguyên tố $dA = q_0\\vec{E}\\cdot d\\vec{s} = -q_0\\,dV \\Rightarrow dV = -\\vec{E}\\cdot d\\vec{s}$ (lấy đúng dấu trừ!).",
        "Đạo hàm theo phương $E_s = -\\dfrac{\\partial V}{\\partial s}$ và dạng gradient $\\vec{E} = -\\text{grad}\\,V$.",
        "Hệ thức tích phân $V_M - V_N = \\int_M^N \\vec{E}\\cdot d\\vec{s}$.",
        "3 ứng dụng: mặt cầu mang điện đều (cả $r \\ge R$ và $r < R$), hai bản phẳng $U = Ed$, hai mặt trụ đồng trục $U = \\dfrac{\\lambda}{2\\pi\\varepsilon\\varepsilon_0}\\ln\\dfrac{R_2}{R_1}$."
      ],
      corrections: [
        "Đính chính lỗi dấu nghiêm trọng ở PDF: PDF viết nhầm $\\vec{E}d\\vec{s} = dV$, đúng phải là $\\vec{E}\\cdot d\\vec{s} = -dV$; xóa lỗi đánh máy `cos (I)` và bổ sung công thức gradient $\\vec{E} = -\\text{grad}\\,V$."
      ],
      sections: [
        {
          heading: "1. Thiết lập liên hệ giữa $\\vec{E}$ và $V$",
          lines: [
            "Xét một dịch chuyển vô cùng nhỏ $d\\vec{s}$ từ điểm $M$ có điện thế $V$ sang điểm $N$ có điện thế $V + dV$. Công nguyên tố của lực tĩnh điện tác dụng lên $q_0$ viết theo hai cách:",
            "$$dA = q_0\\vec{E}\\cdot d\\vec{s} \\quad\\text{và}\\quad dA = q_0\\big[V - (V + dV)\\big] = -q_0\\,dV$$",
            "Đồng nhất hai vế và rút gọn $q_0$ ta thu được liên hệ vi phân chính xác:",
            "$$\\vec{E}\\cdot d\\vec{s} = -dV \\iff dV = -\\vec{E}\\cdot d\\vec{s} = -E\\,ds\\cos\\alpha = -E_s\\,ds$$",
            "Từ đó suy ra hình chiếu của $\\vec{E}$ lên phương dịch chuyển $ds$ bất kỳ bằng trừ đạo hàm riêng của điện thế theo phương đó:",
            "$$E_s = -\\dfrac{\\partial V}{\\partial s} \\implies \\vec{E} = -\\text{grad}\\,V = -\\left(\\dfrac{\\partial V}{\\partial x}\\vec{i} + \\dfrac{\\partial V}{\\partial y}\\vec{j} + \\dfrac{\\partial V}{\\partial z}\\vec{k}\\right)$$",
            "Dạng tích phân: $V_M - V_N = \\int_M^N \\vec{E}\\cdot d\\vec{s}$. Chọn mốc $V_\\infty = 0$ thì $V_M = \\int_M^\\infty \\vec{E}\\cdot d\\vec{s}$."
          ]
        },
        {
          heading: "2. Ứng dụng tính điện thế & hiệu điện thế",
          lines: [
            "**(a) Mặt cầu tâm $O$ bán kính $R$ mang điện đều $q$** ($V_\\infty = 0$):",
            "- Ở ngoài mặt cầu ($r > R$): $E = \\dfrac{q}{4\\pi\\varepsilon\\varepsilon_0 r^2} \\Rightarrow V(r) = \\int_r^\\infty \\dfrac{q}{4\\pi\\varepsilon\\varepsilon_0 r'^2}\\,dr' = \\dfrac{q}{4\\pi\\varepsilon\\varepsilon_0 r}$.",
            "- Bên trong mặt cầu ($r \\le R$): Vì $E(r' < R) = 0$ nên $V(r) = \\int_r^R 0\\,dr' + \\int_R^\\infty E\\,dr' = \\dfrac{q}{4\\pi\\varepsilon\\varepsilon_0 R} = \\text{const}$ (điện thế bên trong không đổi và bằng điện thế mặt cầu).",
            "**(b) Hai mặt phẳng song song vô hạn tích điện trái dấu ($+\\sigma, -\\sigma$), cách nhau $d$**: Giữa hai bản là điện trường đều $E = \\dfrac{\\sigma}{\\varepsilon\\varepsilon_0}$ hướng từ bản dương $(1)$ sang bản âm $(2)$:",
            "$$U = V_1 - V_2 = \\int_0^d E\\,dx = E\\cdot d = \\dfrac{\\sigma d}{\\varepsilon\\varepsilon_0}$$",
            "**(c) Hai mặt trụ kim loại đồng trục dài vô hạn bán kính $R_1 < R_2$ tích điện trái dấu ($+\\lambda, -\\lambda$)**: Điện trường giữa hai trụ là $E(r) = \\dfrac{\\lambda}{2\\pi\\varepsilon\\varepsilon_0 r}$ hướng xuyên tâm ra ngoài:",
            "$$U = V_1 - V_2 = \\int_{R_1}^{R_2} E(r)\\,dr = \\int_{R_1}^{R_2} \\dfrac{\\lambda}{2\\pi\\varepsilon\\varepsilon_0 r}\\,dr = \\dfrac{\\lambda}{2\\pi\\varepsilon\\varepsilon_0}\\ln\\dfrac{R_2}{R_1}$$"
          ]
        }
      ]
    },
    {
      num: 7,
      chapter: 2,
      chapterName: "Chương 2 · Vật dẫn",
      title: "Điều kiện cân bằng tĩnh điện & Tính chất của vật dẫn cân bằng",
      prompt: "Nêu điều kiện cân bằng tĩnh điện và các tính chất của vật dẫn ở trạng thái cân bằng tĩnh điện.",
      rubric: [
        "Hai điều kiện cân bằng tĩnh điện: $\\vec{E}_{\\text{trong}} = 0$ và tại bề mặt $\\vec{E}_{\\text{mặt}} \\perp$ bề mặt.",
        "4 tính chất hệ quả: vật dẫn đẳng thế; điện tích chỉ phân bố trên bề mặt ngoài (mặt cắt trong $\\rho=0$); phân bố ở mũi nhọn; bên trong vật dẫn rỗng $E=0$ (màn chắn tĩnh điện)."
      ],
      corrections: [
        "Sửa các lỗi chính tả trong PDF (\"vật đẳng thể\" -> \"vật đẳng thế\", \"hiệu điện thể\" -> \"hiệu điện thế\", mã lệnh thô `Rightarrow`)."
      ],
      sections: [
        {
          heading: "1. Điều kiện cân bằng tĩnh điện",
          lines: [
            "Vật dẫn ở trạng thái cân bằng tĩnh điện khi trong vật dẫn không có sự chuyển dời có hướng của các điện tích tự do ($\\vec{j} = 0$). Để trạng thái này duy trì, hai điều kiện sau phải đồng thời thỏa mãn:",
            "1. **Bên trong vật dẫn, cường độ điện trường bằng không**: $\\vec{E}_{\\text{trong}} = \\vec{0}$ (nếu khác không, các hạt mang điện tự do sẽ dịch chuyển tạo ra dòng điện, trái với cân bằng tĩnh điện).",
            "2. **Tại mọi điểm sát bề mặt vật dẫn, vectơ cường độ điện trường vuông góc với mặt vật dẫn**: $\\vec{E}_{\\text{mặt}} \\perp$ bề mặt (tức thành phần tiếp tuyến $E_t = 0$, nếu không điện tích mặt sẽ dịch chuyển dọc bề mặt)."
          ]
        },
        {
          heading: "2. Các tính chất của vật dẫn mang điện ở trạng thái cân bằng",
          lines: [
            "1. **Vật dẫn là một khối đẳng thế**: Với hai điểm $M, N$ bất kỳ thuộc vật dẫn, $V_M - V_N = \\int_M^N \\vec{E}\\cdot d\\vec{s} = 0$ (vì bên trong $\\vec{E}=\\vec{0}$ và trên mặt $\\vec{E} \\perp d\\vec{s}$). Do đó mọi điểm trong và trên bề mặt vật dẫn có cùng điện thế $V = \\text{const}$ (mặt vật dẫn là một mặt đẳng thế).",
            "2. **Điện tích chỉ phân bố trên bề mặt ngoài của vật dẫn**: Xét một mặt kín $(S)$ bất kỳ nằm hoàn toàn trong phần thịt vật dẫn. Vì $\\vec{E}=\\vec{0}$ nên theo định lý O-G: $\\sum q_{\\text{trong }(S)} = \\oint_S \\vec{D}\\cdot d\\vec{S} = 0$. Vậy mật độ điện khối bên trong luôn bằng $0$; toàn bộ điện tích dư chỉ phân bố ở lớp bề mặt ngoài.",
            "3. **Phân bố điện tích phụ thuộc độ cong bề mặt**: Điện tích tập trung với mật độ điện mặt $|\\sigma|$ rất lớn ở các chỗ lồi ra hoặc mũi nhọn (bán kính cong nhỏ), nhỏ ở chỗ phẳng và rất nhỏ ở chỗ lõm. Hệ quả là ở mũi nhọn dễ xảy ra phóng điện (hiệu ứng mũi nhọn).",
            "4. **Vật dẫn rỗng và màn chắn tĩnh điện**: Bên trong khoang rỗng của vật dẫn rỗng không chứa điện tích, điện trường luôn bằng $0$ và điện thế bằng điện thế của vỏ vật dẫn (nhờ tính chất đẳng thế và $\\oint \\vec{E}\\cdot d\\vec{s} = 0$). Ta dùng vỏ kim loại nối đất bọc thiết bị làm màn chắn khử nhiễu điện trường ngoài."
          ]
        }
      ]
    },
    {
      num: 8,
      chapter: 2,
      chapterName: "Chương 2 · Vật dẫn",
      title: "Hiện tượng điện hưởng, Định nghĩa tụ điện & Điện dung (phẳng, trụ, cầu)",
      prompt: "Trình bày hiện tượng điện hưởng (một phần và toàn phần), định nghĩa điện dung vật dẫn cô lập, tụ điện và thiết lập công thức tính điện dung của tụ điện phẳng, tụ điện trụ, tụ điện cầu.",
      rubric: [
        "Giải thích cơ chế điện hưởng, phân biệt điện hưởng một phần ($|q'| < |q|$) và toàn phần ($|q'| = |q|$).",
        "Định nghĩa vật dẫn cô lập ($C = Q/V$), tụ điện ($C = Q/U$).",
        "Chứng minh $C_{\\text{phẳng}} = \\dfrac{\\varepsilon\\varepsilon_0 S}{d}$, $C_{\\text{trụ}} = \\dfrac{2\\pi\\varepsilon\\varepsilon_0 l}{\\ln(R_2/R_1)}$, và **tích phân chuẩn** cho tụ cầu $C_{\\text{cầu}} = 4\\pi\\varepsilon\\varepsilon_0\\dfrac{R_1 R_2}{R_2 - R_1}$."
      ],
      corrections: [
        "Đính chính lỗi sai phương pháp nghiêm trọng ở tụ điện cầu: PDF viết $U = E\\cdot d$ (công thức chỉ đúng cho điện trường đều!). Đã thay bằng tích phân chuẩn $U = \\int_{R_1}^{R_2} \\dfrac{Q}{4\\pi\\varepsilon_0\\varepsilon r^2}\\,dr$."
      ],
      sections: [
        {
          heading: "1. Hiện tượng điện hưởng & Điện dung",
          lines: [
            "**Hiện tượng điện hưởng**: Khi đưa một vật dẫn trung hòa vào trong điện trường ngoài, các điện tích tự do trong vật dẫn dịch chuyển tạo nên các điện tích cảm ứng trái dấu ở phía gần nguồn trường ngoài và cùng dấu ở phía xa, cho đến khi đạt trạng thái cân bằng tĩnh điện mới.",
            "- *Điện hưởng một phần*: Chỉ một phần các đường sức xuất phát từ vật mang điện $A$ ($q$) gặp vật dẫn $B$, khi đó độ lớn điện tích cảm ứng nhỏ hơn điện tích nguồn ($|q'| < |q|$).",
            "- *Điện hưởng toàn phần*: Vật dẫn $B$ bao bọc kín hoàn toàn vật mang điện $A$ (mọi đường sức từ $A$ đều kết thúc ở mặt trong của $B$), theo định lý O-G ta có $|q'| = |q|$.",
            "**Điện dung vật dẫn cô lập**: Điện thế của vật dẫn cô lập tỷ lệ thuận với điện tích của nó: $Q = C\\cdot V \\Rightarrow C = \\dfrac{Q}{V}$ (đơn vị: Fara, F). Với quả cầu kim loại cô lập bán kính $R$: $C = 4\\pi\\varepsilon\\varepsilon_0 R$.",
            "**Tụ điện**: Là hệ gồm hai vật dẫn đặt gần nhau ở trạng thái điện hưởng toàn phần (hai bản tụ mang điện tích $+Q$ và $-Q$), ngăn cách bởi lớp điện môi $\\varepsilon$. Điện dung tụ điện: $C = \\dfrac{Q}{U}$, với $U = V_1 - V_2$ là hiệu điện thế giữa hai bản."
          ]
        },
        {
          heading: "2. Thiết lập điện dung tụ phẳng, tụ trụ và tụ cầu",
          lines: [
            "**(a) Tụ điện phẳng**: Hai bản phẳng song song diện tích đối diện $S$, cách nhau đoạn $d$ nhỏ hơn nhiều kích thước bản, giữa có điện môi $\\varepsilon$. Điện trường trong lòng tụ là đều $E = \\dfrac{\\sigma}{\\varepsilon\\varepsilon_0} = \\dfrac{Q}{\\varepsilon\\varepsilon_0 S}$. Hiệu điện thế $U = E\\cdot d = \\dfrac{Qd}{\\varepsilon\\varepsilon_0 S}$. Suy ra:",
            "$$C_{\\text{phẳng}} = \\dfrac{Q}{U} = \\dfrac{\\varepsilon\\varepsilon_0 S}{d}$$",
            "**(b) Tụ điện trụ**: Hai bản mặt trụ kim loại đồng trục chiều cao $l$, bán kính trong $R_1$, bán kính ngoài $R_2$ ($R_2 > R_1$). Mật độ điện dài $\\lambda = \\dfrac{Q}{l}$. Điện trường giữa hai bản là $E(r) = \\dfrac{\\lambda}{2\\pi\\varepsilon\\varepsilon_0 r}$. Hiệu điện thế giữa hai bản:",
            "$$U = \\int_{R_1}^{R_2} E(r)\\,dr = \\dfrac{\\lambda}{2\\pi\\varepsilon\\varepsilon_0}\\ln\\dfrac{R_2}{R_1} = \\dfrac{Q}{2\\pi\\varepsilon\\varepsilon_0 l}\\ln\\dfrac{R_2}{R_1} \\implies C_{\\text{trụ}} = \\dfrac{2\\pi\\varepsilon\\varepsilon_0 l}{\\ln(R_2/R_1)}$$",
            "**(c) Tụ điện cầu**: Hai mặt cầu kim loại đồng tâm bán kính $R_1 < R_2$ tích điện $\\pm Q$. Vì điện trường giữa hai bản $E(r) = \\dfrac{Q}{4\\pi\\varepsilon\\varepsilon_0 r^2}$ **không đều** (phụ thuộc $r$), ta **không được** dùng $U = E\\cdot d$ mà phải lấy tích phân theo $r$:",
            "$$U = \\int_{R_1}^{R_2} E(r)\\,dr = \\int_{R_1}^{R_2} \\dfrac{Q}{4\\pi\\varepsilon\\varepsilon_0 r^2}\\,dr = \\dfrac{Q}{4\\pi\\varepsilon\\varepsilon_0}\\left(\\dfrac{1}{R_1} - \\dfrac{1}{R_2}\\right) = \\dfrac{Q(R_2 - R_1)}{4\\pi\\varepsilon\\varepsilon_0 R_1 R_2}$$",
            "Suy ra điện dung tụ điện cầu:",
            "$$C_{\\text{cầu}} = \\dfrac{Q}{U} = 4\\pi\\varepsilon\\varepsilon_0\\dfrac{R_1 R_2}{R_2 - R_1}$$"
          ]
        }
      ]
    },
    {
      num: 9,
      chapter: 2,
      chapterName: "Chương 2 · Vật dẫn",
      title: "Năng lượng tương tác hệ điện tích, vật dẫn, tụ điện & Mật độ năng lượng điện trường",
      prompt: "Thiết lập công thức tính năng lượng của hệ điện tích điểm, vật dẫn cô lập, tụ điện và mật độ năng lượng của điện trường.",
      rubric: [
        "Hệ điện tích điểm: $W = \\dfrac{1}{2}\\sum_{i=1}^n q_i V_i$.",
        "Vật dẫn cô lập: tích phân quá trình tích điện $dW = V\\,dq \\Rightarrow W = \\dfrac{1}{2}QV = \\dfrac{1}{2}CV^2$.",
        "Tụ điện: $W = \\dfrac{1}{2}QU = \\dfrac{1}{2}CU^2 = \\dfrac{Q^2}{2C}$.",
        "Mật độ năng lượng điện trường (dùng chữ thường $w_e$): $w_e = \\dfrac{1}{2}\\varepsilon\\varepsilon_0 E^2 = \\dfrac{1}{2}\\vec{D}\\cdot\\vec{E}$ và $W = \\int_V w_e\\,dV$."
      ],
      corrections: [
        "Đính chính ký hiệu PDF: Đổi ký hiệu mật độ năng lượng từ chữ hoa $W_e$ thành chữ thường $w_e$ để phân biệt rạch ròi với năng lượng toàn phần $W$."
      ],
      sections: [
        {
          heading: "1. Năng lượng của hệ điện tích, vật dẫn và tụ điện",
          lines: [
            "**Hệ 2 điện tích điểm**: Thế năng tương tác giữa $q_1, q_2$ là $W = \\dfrac{q_1 q_2}{4\\pi\\varepsilon\\varepsilon_0 r_{12}} = \\dfrac{1}{2}(q_1 V_1 + q_2 V_2)$, trong đó $V_1$ là điện thế do $q_2$ gây ra tại vị trí $q_1$ và ngược lại. Mở rộng cho **hệ $n$ điện tích điểm**:",
            "$$W = \\dfrac{1}{2}\\sum_{i=1}^n q_i V_i \\quad \\left(V_i = \\sum_{j\\neq i} \\dfrac{q_j}{4\\pi\\varepsilon\\varepsilon_0 r_{ij}}\\right)$$",
            "**Vật dẫn cô lập mang điện $Q$, điện thế $V$**: Chia quá trình tích điện thành các lượng vô cùng nhỏ $dq$ đưa từ vô cực về vật dẫn đang có điện tích $q$ và điện thế $v = q/C$. Công dịch chuyển $dq$ cũng là độ tăng năng lượng $dW = v\\,dq = \\dfrac{q}{C}\\,dq$. Tích phân từ $0$ đến $Q$:",
            "$$W = \\int_0^Q \\dfrac{q}{C}\\,dq = \\dfrac{Q^2}{2C} = \\dfrac{1}{2}QV = \\dfrac{1}{2}CV^2$$",
            "**Tụ điện** gồm hai bản mang điện $+Q, -Q$ có điện thế $V_1, V_2$ ($U = V_1 - V_2$):",
            "$$W = \\dfrac{1}{2}\\big(Q V_1 + (-Q) V_2\\big) = \\dfrac{1}{2}Q(V_1 - V_2) = \\dfrac{1}{2}QU = \\dfrac{1}{2}CU^2 = \\dfrac{Q^2}{2C}$$"
          ]
        },
        {
          heading: "2. Năng lượng & Mật độ năng lượng điện trường",
          lines: [
            "Xét tụ điện phẳng có diện tích bản $S$, khoảng cách $d$, thể tích phần không gian điện trường là $\\Delta V = S\\cdot d$, với $C = \\dfrac{\\varepsilon\\varepsilon_0 S}{d}$ và $U = E\\cdot d$. Thay vào biểu thức năng lượng tụ điện:",
            "$$W = \\dfrac{1}{2}CU^2 = \\dfrac{1}{2}\\left(\\dfrac{\\varepsilon\\varepsilon_0 S}{d}\\right)(Ed)^2 = \\dfrac{1}{2}\\varepsilon\\varepsilon_0 E^2 (S\\cdot d) = \\left(\\dfrac{1}{2}\\varepsilon\\varepsilon_0 E^2\\right)\\Delta V$$",
            "Bản chất năng lượng được tích trữ ngay trong điện trường giữa hai bản tụ. **Mật độ năng lượng điện trường $w_e$** (năng lượng trong một đơn vị thể tích không gian, đơn vị $\\text{J/m}^3$) là:",
            "$$w_e = \\dfrac{W}{\\Delta V} = \\dfrac{1}{2}\\varepsilon\\varepsilon_0 E^2 = \\dfrac{D^2}{2\\varepsilon\\varepsilon_0} = \\dfrac{1}{2}\\vec{D}\\cdot\\vec{E}$$",
            "Với điện trường bất kỳ phân bố trong thể tích $V$, năng lượng toàn phần của điện trường là:",
            "$$W = \\int_V w_e\\,dV = \\dfrac{1}{2}\\int_V \\vec{D}\\cdot\\vec{E}\\,dV$$"
          ]
        }
      ]
    },
    {
      num: 10,
      chapter: 3,
      chapterName: "Chương 3 · Điện môi",
      title: "Phân cực điện môi, $\\vec{P}_e$, điện tích liên kết & Điện trường trong điện môi",
      prompt: "Trình bày hiện tượng phân cực điện môi (nguyên nhân và hai cơ chế chính), định nghĩa vectơ phân cực điện môi $\\vec{P}_e$, tìm mật độ điện tích liên kết $\\sigma'$ và thiết lập quan hệ $\\vec{E}$, $\\vec{D}$ trong điện môi.",
      rubric: [
        "Giải thích phân cực điện môi cho phân tử không phân cực (lệch tâm electron) và phân tử phân cực (định hướng lưỡng cực vĩnh cửu).",
        "Định nghĩa $\\vec{P}_e = \\dfrac{1}{\\Delta V}\\sum \\vec{p}_{ei}$ và hệ thức tuyến tính đẳng hướng $\\vec{P}_e = \\varepsilon_0\\chi_e\\vec{E}$.",
        "Chứng minh $\\sigma' = P_e\\cos\\alpha = P_{en}$ bằng khối trụ xiên đáy $\\Delta S$.",
        "Thiết lập $E = E_0/\\varepsilon$ với $\\varepsilon = 1 + \\chi_e$ và $\\vec{D} = \\varepsilon_0\\vec{E} + \\vec{P}_e = \\varepsilon\\varepsilon_0\\vec{E}$."
      ],
      corrections: [
        "Đính chính 3 chỗ ở PDF: (1) Đổi $\\vec{P}_{ei}$ thành chữ thường $\\vec{p}_{ei}$ cho mômen lưỡng cực phân tử; (2) Nêu rõ $\\vec{P}_e = \\varepsilon_0\\chi_e\\vec{E}$ áp dụng cho điện môi đồng chất, đẳng hướng, tuyến tính; (3) Định nghĩa rõ góc $\\alpha = (\\vec{P}_e, \\vec{n})$ trong phép chứng minh $\\sigma'$."
      ],
      sections: [
        {
          heading: "1. Hiện tượng & Cơ chế phân cực điện môi",
          lines: [
            "Khi đặt một khối điện môi vào trong điện trường ngoài $\\vec{E}_0$, trên các mặt giới hạn của khối điện môi xuất hiện các điện tích trái dấu (gọi là **điện tích liên kết** hay điện tích phân cực). Hiện tượng này gọi là **hiện tượng phân cực điện môi**.",
            "- *Với điện môi có phân tử không phân cực* (ví dụ $\\text{H}_2, \\text{N}_2$, khí trơ): Khi không có điện trường, tâm điện tích dương và âm trùng nhau ($\\vec{p}_e = 0$). Dưới tác dụng của $\\vec{E}$, đám mây electron bị kéo lệch so với hạt nhân, xuất hiện mômen lưỡng cực cảm ứng $\\vec{p}_e$ cùng hướng $\\vec{E}$ (**phân cực điện tử**).",
            "- *Với điện môi có phân tử phân cực* (ví dụ $\\text{H}_2\\text{O}, \\text{HCl}$): Mỗi phân tử vốn là một lưỡng cực điện có $\\vec{p}_e \\neq 0$ nhưng chuyển động nhiệt hỗn loạn khiến tổng mômen bằng $0$. Dưới tác dụng của $\\vec{E}$, ngẫu lực điện quay các $\\vec{p}_e$ ưu tiên định hướng dọc theo $\\vec{E}$ (**phân cực định hướng**)."
          ]
        },
        {
          heading: "2. Vectơ phân cực điện môi $\\vec{P}_e$",
          lines: [
            "Xét thể tích vĩ mô vô cùng nhỏ $\\Delta V$ chứa nhiều phân tử có mômen lưỡng cực $\\vec{p}_{ei}$. **Vectơ phân cực điện môi** là tổng mômen lưỡng cực điện của các phân tử có trong một đơn vị thể tích chất điện môi:",
            "$$\\vec{P}_e = \\dfrac{\\sum_{\\Delta V} \\vec{p}_{ei}}{\\Delta V} \\quad (\\text{đơn vị: C/m}^2)$$",
            "Đối với **điện môi đồng chất, đẳng hướng, tuyến tính** (không phải tinh thể dị hướng hay chất sắt điện), $\\vec{P}_e$ tỷ lệ thuận với cường độ điện trường tổng hợp $\\vec{E}$ tại điểm đang xét:",
            "$$\\vec{P}_e = \\varepsilon_0\\chi_e\\vec{E}$$",
            "Trong đó $\\chi_e > 0$ là hệ số phân cực điện môi (độ cảm điện)."
          ]
        },
        {
          heading: "3. Liên hệ giữa $\\sigma'$ và $\\vec{P}_e$",
          lines: [
            "Xét lớp điện môi phẳng đồng chất đặt trong điện trường đều $\\vec{E}$ hợp với pháp tuyến ngoài $\\vec{n}$ của mặt đáy diện tích $\\Delta S$ một góc $\\alpha = (\\vec{P}_e, \\vec{n})$. Dựng trong điện môi một hình trụ xiên có đường sinh song song $\\vec{P}_e$, đáy là $\\Delta S$, chiều dài $l$ nên chiều cao theo phương pháp tuyến là $h = l\\cos\\alpha$ và thể tích $\\Delta V = \\Delta S\\cdot l\\cos\\alpha$.",
            "Mômen lưỡng cực tổng của khối trụ vừa bằng $P_e\\Delta V = P_e\\Delta S\\cdot l\\cos\\alpha$, vừa tương đương một lưỡng cực lớn tạo bởi hai bản tích điện liên kết $\\pm q' = \\pm\\sigma'\\Delta S$ ở hai đầu trụ cách nhau khoảng $l$ ($P_{\\text{trụ}} = \\sigma'\\Delta S\\cdot l$). Đồng nhất hai biểu thức:",
            "$$\\sigma'\\Delta S\\cdot l = P_e\\Delta S\\cdot l\\cos\\alpha \\implies \\sigma' = P_e\\cos\\alpha = P_{en} = \\vec{P}_e\\cdot\\vec{n}$$"
          ]
        },
        {
          heading: "4. Điện trường & Vectơ điện cảm trong điện môi",
          lines: [
            "Khi đặt tấm điện môi phẳng vuông góc với điện trường ngoài $\\vec{E}_0$ trong chân không, các điện tích liên kết $\\pm\\sigma'$ trên hai mặt tạo ra điện trường phụ $\\vec{E}'$ ngược chiều $\\vec{E}_0$ có độ lớn $E' = \\dfrac{\\sigma'}{\\varepsilon_0} = \\dfrac{P_e}{\\varepsilon_0} = \\chi_e E$. Điện trường tổng hợp bên trong điện môi là:",
            "$$\\vec{E} = \\vec{E}_0 + \\vec{E}' \\implies E = E_0 - \\chi_e E \\implies E = \\dfrac{E_0}{1 + \\chi_e} = \\dfrac{E_0}{\\varepsilon}$$",
            "Với $\\varepsilon = 1 + \\chi_e > 1$ là **hằng số điện môi** của môi trường. Vậy điện trường tổng hợp giảm $\\varepsilon$ lần so với trong chân không.",
            "**Vectơ điện cảm $\\vec{D}$** tổng quát trong điện môi (cơ sở để định lý O-G $\\oint_S \\vec{D}\\cdot d\\vec{S} = \\sum q_{\\text{tự do}}$ luôn đúng):",
            "$$\\vec{D} = \\varepsilon_0\\vec{E} + \\vec{P}_e = \\varepsilon_0\\vec{E} + \\varepsilon_0\\chi_e\\vec{E} = \\varepsilon_0(1 + \\chi_e)\\vec{E} = \\varepsilon\\varepsilon_0\\vec{E}$$"
          ]
        }
      ]
    },
    {
      num: 11,
      chapter: 4,
      chapterName: "Chương 4 · Từ trường",
      title: "Dòng điện không đổi, Định luật Ohm dạng vi phân, Lực lạ & Suất điện động",
      prompt: "Trình bày khái niệm dòng điện, vectơ mật độ dòng điện $\\vec{j}$, định luật Ohm dạng vi phân, khái niệm lực lạ, suất điện động nguồn điện và định luật Ohm tổng quát cho đoạn mạch.",
      rubric: [
        "Cường độ dòng điện $I = dq/dt$ và mật độ dòng $\\vec{j} = \\rho_0\\vec{v}$, $I = \\int_S \\vec{j}\\cdot d\\vec{S}$.",
        "Định luật Ohm dạng vi phân: $\\vec{j} = \\sigma\\vec{E}$ ($\\sigma = 1/\\rho$ là độ dẫn điện).",
        "Vai trò của lực lạ $\\vec{E}^*$ duy trì hiệu điện thế và định nghĩa suất điện động $\\mathcal{E} = \\int_A^B \\vec{E}^*\\cdot d\\vec{l}$.",
        "Thiết lập định luật Ohm tổng quát $I R_{AB} = (V_A - V_B) + \\mathcal{E}_{AB}$."
      ],
      corrections: [
        "Chuẩn hóa ký hiệu suất điện động là $\\mathcal{E}$ (thống nhất với Chương 5 Cảm ứng điện từ và Chương 8 Dao động)."
      ],
      sections: [
        {
          heading: "1. Cường độ dòng điện & Vectơ mật độ dòng điện",
          lines: [
            "**Dòng điện** là dòng chuyển dời có hướng của các hạt mang điện. **Cường độ dòng điện $I$** đặc trưng cho tốc độ dịch chuyển điện lượng qua tiết diện dây dẫn:",
            "$$I = \\dfrac{dq}{dt} \\quad (\\text{đơn vị: Ampe, A})$$",
            "Nếu $I$ không đổi theo thời gian gọi là dòng điện không đổi ($I = q/t$). Chiều dòng điện quy ước là chiều dịch chuyển của các điện tích dương.",
            "**Vectơ mật độ dòng điện $\\vec{j}$** tại một điểm có hướng là hướng chuyển động có hướng của hạt mang điện dương tại điểm đó, độ lớn bằng lượng điện tích đi qua một đơn vị diện tích $dS_n$ đặt vuông góc với dòng trong một đơn vị thời gian:",
            "$$j = \\dfrac{dI}{dS_n} = n|q|v_d, \\qquad I = \\int_{(S)} \\vec{j}\\cdot d\\vec{S} \\quad (\\text{đơn vị của } j: \\text{A/m}^2)$$"
          ]
        },
        {
          heading: "2. Định luật Ohm dạng vi phân",
          lines: [
            "Xét một phần tử hình trụ vô cùng nhỏ trong vật dẫn có tiết diện $dS$, chiều dài $dl$, điện trở suất $\\rho$, độ dẫn điện $\\sigma = 1/\\rho$. Theo định luật Ohm cho đoạn dây dẫn đồng chất:",
            "$$dI = \\dfrac{dU}{dR} = \\dfrac{E\\,dl}{\\rho\\,\\dfrac{dl}{dS}} = \\dfrac{1}{\\rho}E\\,dS \\implies j = \\dfrac{dI}{dS} = \\sigma E$$",
            "Dạng vectơ (**định luật Ohm dạng vi phân**): $\\vec{j} = \\sigma\\vec{E}$."
          ]
        },
        {
          heading: "3. Lực lạ, Suất điện động & Định luật Ohm tổng quát",
          lines: [
            "**Lực lạ**: Lực tĩnh điện chỉ làm điện tích dương chuyển từ điện thế cao xuống điện thế thấp và lưu số $\\oint \\vec{E}\\cdot d\\vec{l} = 0$, nên không thể tự duy trì dòng điện kín liên tục. Để duy trì hiệu điện thế hai cực và dòng điện lâu dài, trong nguồn điện phải có **lực lạ $\\vec{F}^*$** (có bản chất hóa học, cơ học, quang học...) thắng lực tĩnh điện để đẩy điện tích dương ngược từ cực âm lên cực dương.",
            "Cường độ điện trường lạ $\\vec{E}^* = \\dfrac{\\vec{F}^*}{q_0}$. **Suất điện động $\\mathcal{E}$** của nguồn điện đặc trưng cho khả năng sinh công của lực lạ, được đo bằng công dịch chuyển một đơn vị điện tích dương đi một vòng kín (hoặc từ $A$ đến $B$ bên trong nguồn):",
            "$$\\mathcal{E} = \\oint \\vec{E}^*\\cdot d\\vec{l}, \\qquad \\mathcal{E}_{AB} = \\int_A^B \\vec{E}^*\\cdot d\\vec{l} \\quad (\\text{đơn vị: V})$$",
            "**Định luật Ohm tổng quát cho đoạn mạch $AB$ chứa nguồn**: Lực tổng hợp tác dụng lên hạt mang điện là $q_0(\\vec{E} + \\vec{E}^*)$, suy ra $\\vec{j} = \\sigma(\\vec{E} + \\vec{E}^*) \\Rightarrow \\dfrac{\\vec{j}}{\\sigma}\\cdot d\\vec{l} = \\vec{E}\\cdot d\\vec{l} + \\vec{E}^*\\cdot d\\vec{l}$. Tích phân từ $A$ đến $B$:",
            "$$I\\int_A^B \\dfrac{\\rho\\,dl}{S} = \\int_A^B \\vec{E}\\cdot d\\vec{l} + \\int_A^B \\vec{E}^*\\cdot d\\vec{l} \\implies I\\,R_{AB} = (V_A - V_B) + \\mathcal{E}_{AB}$$"
          ]
        }
      ]
    },
    {
      num: 12,
      chapter: 4,
      chapterName: "Chương 4 · Từ trường",
      title: "Tương tác từ, Định luật Biot–Savart–Laplace & Nguyên lý chồng chất từ trường",
      prompt: "Trình bày bản chất tương tác từ, định luật Biot–Savart–Laplace (công thức vectơ cảm ứng từ $d\\vec{B}$, vectơ cường độ từ trường $\\vec{H}$) và nguyên lý chồng chất từ trường.",
      rubric: [
        "Tương tác từ xảy ra giữa các điện tích chuyển động (dòng điện, nam châm) thông qua từ trường.",
        "Định luật Biot–Savart–Laplace: đầy đủ công thức vectơ $d\\vec{B}$, phương/chiều (tam diện thuận / nắm tay phải) và độ lớn $dB$.",
        "Định nghĩa vectơ cường độ từ trường $\\vec{H} = \\dfrac{\\vec{B}}{\\mu\\mu_0}$.",
        "Nguyên lý chồng chất từ trường dạng vectơ và tích phân."
      ],
      corrections: [
        "Sửa lỗi diễn đạt ở PDF: \"hai vectơ $d\\vec{l}, \\vec{r}$ và $d\\vec{B}$\" -> **ba vectơ** $d\\vec{l}, \\vec{r}, d\\vec{B}$ lập thành tam diện thuận."
      ],
      sections: [
        {
          heading: "1. Tương tác từ & Từ trường",
          lines: [
            "Khác với tương tác tĩnh điện xảy ra giữa mọi điện tích đứng yên hay chuyển động, **tương tác từ** chỉ xảy ra giữa các điện tích chuyển động (các dòng điện, nam châm, hạt mang điện chuyển động) và được truyền đi với vận tốc hữu hạn qua môi trường vật chất gọi là **từ trường**.",
            "Đặc trưng cơ bản của từ trường tại mỗi điểm là tác dụng lực từ lên dòng điện hoặc hạt mang điện chuyển động đặt tại điểm đó, được biểu diễn định lượng bằng **vectơ cảm ứng từ $\\vec{B}$** (đơn vị: Tesla, T)."
          ]
        },
        {
          heading: "2. Định luật Biot–Savart–Laplace & Vectơ cường độ từ trường",
          lines: [
            "Một phần tử dòng điện vô cùng nhỏ có chiều dài $d\\vec{l}$ (hướng theo chiều dòng điện $I$) gây ra tại điểm $M$ xác định bởi vectơ vị trí $\\vec{r}$ (vẽ từ $I\\,d\\vec{l}$ đến $M$) một cảm ứng từ nguyên tố $d\\vec{B}$ tuân theo định luật Biot–Savart–Laplace:",
            "$$d\\vec{B} = \\dfrac{\\mu\\mu_0}{4\\pi}\\cdot\\dfrac{I\\,[d\\vec{l}\\times\\vec{r}]}{r^3}$$",
            "Trong đó $\\mu_0 = 4\\pi\\cdot 10^{-7}\\,\\text{H/m}$ là hằng số từ; $\\mu$ là độ từ thẩm của môi trường đồng chất, đẳng hướng.",
            "- **Phương & Chiều**: Vuông góc với mặt phẳng chứa $d\\vec{l}$ và $\\vec{r}$; ba vectơ $d\\vec{l},\\;\\vec{r},\\;d\\vec{B}$ theo đúng thứ tự lập thành một **tam diện thuận** (xác định bằng quy tắc bàn tay phải hoặc vặn đinh ốc).",
            "- **Độ lớn**: $dB = \\dfrac{\\mu\\mu_0}{4\\pi}\\dfrac{I\\,dl\\sin\\theta}{r^2}$ với $\\theta = (d\\vec{l}, \\vec{r})$.",
            "**Vectơ cường độ từ trường $\\vec{H}$** (đặc trưng cho từ trường phụ thuộc trực tiếp dòng điện dẫn, độc lập môi trường đồng chất):",
            "$$\\vec{H} = \\dfrac{\\vec{B}}{\\mu\\mu_0} \\implies d\\vec{H} = \\dfrac{I\\,[d\\vec{l}\\times\\vec{r}]}{4\\pi r^3} \\quad (\\text{đơn vị: A/m})$$"
          ]
        },
        {
          heading: "3. Nguyên lý chồng chất từ trường",
          lines: [
            "Vectơ cảm ứng từ tổng hợp $\\vec{B}$ tại một điểm do nhiều dòng điện hay nhiều phần tử dòng điện gây ra bằng tổng vectơ các cảm ứng từ thành phần do từng phần tử gây ra tại điểm đó:",
            "$$\\vec{B} = \\sum_{i=1}^n \\vec{B}_i = \\int_{\\text{mạch điện}} d\\vec{B}$$",
            "Tương tự, $\\vec{H} = \\sum_{i=1}^n \\vec{H}_i = \\int_{\\text{mạch điện}} d\\vec{H}$."
          ]
        }
      ]
    },
    {
      num: 13,
      chapter: 4,
      chapterName: "Chương 4 · Từ trường",
      title: "Ứng dụng Biot–Savart–Laplace tính $\\vec{B}$ (dây thẳng & dòng tròn)",
      prompt: "Áp dụng định luật Biot–Savart–Laplace để tính cảm ứng từ của: (a) Đoạn dây dẫn thẳng hữu hạn (suy ra dây thẳng dài vô hạn); (b) Vòng dây dẫn tròn mang dòng điện tại điểm trên trục (suy ra tâm vòng dây).",
      rubric: [
        "Đoạn dây thẳng: thiết lập biến tọa độ đúng dấu ($y = -R\\cot\\theta \\Rightarrow dy = +\\dfrac{R\\,d\\theta}{\\sin^2\\theta}$), ra $B = \\dfrac{\\mu\\mu_0 I}{4\\pi R}(\\cos\\theta_1 - \\cos\\theta_2)$.",
        "Giới hạn dây dài vô hạn ($\\theta_1 \\to 0, \\theta_2 \\to \\pi$): $B = \\dfrac{\\mu\\mu_0 I}{2\\pi R}$.",
        "Vòng dây tròn bán kính $R$ trên trục cách tâm $h$: chiếu lên trục ra $dB_x = dB\\sin\\beta$, tích phân $0 \\to 2\\pi R$ được $B = \\dfrac{\\mu\\mu_0 I R^2}{2(R^2+h^2)^{3/2}}$.",
        "Tại tâm vòng dây ($h=0$): $B = \\dfrac{\\mu\\mu_0 I}{2R}$."
      ],
      corrections: [
        "Đính chính lỗi sai dấu vi phân ở PDF: Đặt trục tọa độ $y = -R\\cot\\theta$ dọc theo dây để $dy = +\\dfrac{R\\,d\\theta}{\\sin^2\\theta} > 0$ (khắc phục lỗi mất dấu trừ khi PDF viết $l/R = \\cot\\theta$); sửa cận tích phân lỗi `I \\int_A B` và bổ sung 2 công thức giới hạn vô hạn & tâm vòng."
      ],
      sections: [
        {
          heading: "a) Cảm ứng từ của đoạn dây dẫn thẳng $AB$ mang dòng $I$",
          lines: [
            "Xét đoạn dây thẳng $AB$ mang dòng $I$ từ $A$ đến $B$, điểm $M$ cách đường thẳng chứa dây một đoạn vuông góc $MH = R$. Hạ đường vuông góc $MH$ xuống dây, chọn gốc tọa độ tại $H$ và trục $Hy$ hướng theo chiều dòng điện $I$. Gọi $\\theta$ là góc hợp bởi vectơ chiều dòng điện $\\vec{I}$ và vectơ $\\vec{r}$ nối từ phần tử $I\\,dy$ đến $M$ ($0 < \\theta < \\pi$).",
            "Từ tam giác vuông tại $H$: $\\cot\\theta = \\dfrac{-y}{R} \\Rightarrow y = -R\\cot\\theta$, suy ra $dy = +\\dfrac{R\\,d\\theta}{\\sin^2\\theta}$ (luôn dương khi $\\theta$ tăng từ $\\theta_1$ ở đầu $A$ đến $\\theta_2$ ở đầu $B$) và $r = \\dfrac{R}{\\sin\\theta}$.",
            "Mọi phần tử dòng điện đều gây ra $d\\vec{B}$ cùng phương vuông góc mặt phẳng $(M, AB)$ và cùng chiều (theo quy tắc nắm tay phải). Độ lớn cảm ứng từ tổng hợp:",
            "$$B = \\int_A^B dB = \\int_A^B \\dfrac{\\mu\\mu_0 I\\sin\\theta\\,dy}{4\\pi r^2} = \\int_{\\theta_1}^{\\theta_2} \\dfrac{\\mu\\mu_0 I\\sin\\theta}{4\\pi (R/\\sin\\theta)^2}\\cdot\\dfrac{R\\,d\\theta}{\\sin^2\\theta} = \\dfrac{\\mu\\mu_0 I}{4\\pi R}\\int_{\\theta_1}^{\\theta_2}\\sin\\theta\\,d\\theta$$",
            "$$B = \\dfrac{\\mu\\mu_0 I}{4\\pi R}(\\cos\\theta_1 - \\cos\\theta_2)$$",
            "**Trường hợp riêng — Dây dẫn thẳng dài vô hạn**: Khi dây kéo dài vô hạn hai phía, $\\theta_1 \\to 0$ và $\\theta_2 \\to \\pi$ ($\\cos 0 - \\cos\\pi = 2$), thu được:",
            "$$B = \\dfrac{\\mu\\mu_0 I}{2\\pi R}, \\qquad H = \\dfrac{I}{2\\pi R}$$"
          ]
        },
        {
          heading: "b) Cảm ứng từ của vòng dây tròn bán kính $R$ trên trục đối xứng",
          lines: [
            "Xét điểm $M$ trên trục vuông góc với mặt phẳng vòng dây và cách tâm $O$ khoảng $h$. Mọi phần tử dòng điện $I\\,d\\vec{l}$ đều vuông góc với vectơ $\\vec{r}$ nối từ phần tử đến $M$ ($\\theta = 90^\\circ$, $r = \\sqrt{R^2 + h^2}$). Do đó $dB = \\dfrac{\\mu\\mu_0 I\\,dl}{4\\pi r^2}$.",
            "Chiếu $d\\vec{B}$ xuống trục vòng dây $Ox$ (góc hợp giữa $d\\vec{B}$ và trục $Ox$ bằng góc $\\alpha$ giữa bán kính $R$ và cạnh huyền $r$, có $\\sin\\alpha = \\dfrac{R}{r}$). Do đối xứng, thành phần vuông góc trục triệt tiêu, còn thành phần dọc trục:",
            "$$dB_x = dB\\cos\\left(\\dfrac{\\pi}{2}-\\alpha\\right) = dB\\sin\\alpha = \\dfrac{\\mu\\mu_0 I\\,dl}{4\\pi r^2}\\cdot\\dfrac{R}{r} = \\dfrac{\\mu\\mu_0 I R}{4\\pi(R^2 + h^2)^{3/2}}\\,dl$$",
            "Tích phân trên toàn bộ chu vi vòng dây ($l = 2\\pi R$):",
            "$$B = \\int_0^{2\\pi R} dB_x = \\dfrac{\\mu\\mu_0 I R^2}{2\\left(R^2 + h^2\\right)^{3/2}}$$",
            "**Tại tâm vòng dây** ($h = 0$): $B_{\\text{tâm}} = \\dfrac{\\mu\\mu_0 I}{2R}$."
          ]
        }
      ]
    },
    {
      num: 14,
      chapter: 4,
      chapterName: "Chương 4 · Từ trường",
      title: "Từ thông & Định lý Ostrogradsky–Gauss (O-G) đối với từ trường",
      prompt: "Định nghĩa từ thông $\\Phi_m$, phát biểu định lý Ostrogradsky–Gauss cho từ trường và nêu ý nghĩa vật lý của định lý.",
      rubric: [
        "Công thức từ thông nguyên tố $d\\Phi_m = \\vec{B}\\cdot d\\vec{S}$ và $\\Phi_m = \\int_S \\vec{B}\\cdot d\\vec{S}$ (trường hợp đều $\\Phi_m = BS\\cos\\alpha$, đơn vị Wb).",
        "Định lý O-G: $\\oint_{(S)} \\vec{B}\\cdot d\\vec{S} = 0$.",
        "Ý nghĩa vật lý: từ trường là trường xoáy, đường sức từ khép kín, không có nguồn hay từ tích tự do."
      ],
      corrections: [
        "Nhấn mạnh đầy đủ ý nghĩa vật lý (tính chất xoáy, đường sức khép kín, không tồn tại từ tích tự do) đạt chuẩn câu hỏi lý thuyết."
      ],
      sections: [
        {
          heading: "1. Định nghĩa từ thông",
          lines: [
            "Từ thông gửi qua một phần tử diện tích vô cùng nhỏ $dS$ có vectơ pháp tuyến $\\vec{n}$ ($d\\vec{S} = \\vec{n}\\,dS$) được định nghĩa là tích vô hướng:",
            "$$d\\Phi_m = \\vec{B}\\cdot d\\vec{S} = B\\,dS\\cos\\alpha \\quad (\\alpha = (\\vec{B}, \\vec{n}))$$",
            "Từ thông gửi qua một mặt $(S)$ bất kỳ là tích phân mặt:",
            "$$\\Phi_m = \\int_{(S)} \\vec{B}\\cdot d\\vec{S} \\quad (\\text{đơn vị: Weber, Wb})$$",
            "Nếu mặt $(S)$ phẳng đặt trong từ trường đều $\\vec{B}$: $\\Phi_m = BS\\cos\\alpha$ (hoặc với khung $N$ vòng: $\\Phi_m = NBS\\cos\\alpha$)."
          ]
        },
        {
          heading: "2. Định lý Ostrogradsky–Gauss cho từ trường & Ý nghĩa vật lý",
          lines: [
            "**Phát biểu**: Từ thông toàn phần gửi qua một mặt kín $(S)$ bất kỳ đặt trong từ trường luôn bằng không:",
            "$$\\oint_{(S)} \\vec{B}\\cdot d\\vec{S} = 0 \\quad (\\text{dạng vi phân: } \\text{div}\\,\\vec{B} = 0)$$",
            "**Ý nghĩa vật lý**:",
            "1. Khác với điện trường tĩnh có đường sức xuất phát từ điện tích dương và kết thúc ở điện tích âm ($\\oint \\vec{D}\\cdot d\\vec{S} = \\sum q_i$), trong tự nhiên **không tồn tại các từ tích tự do** (không có đơn cực từ Bắc hay Nam tách rời).",
            "2. Mọi đường sức từ đi vào mặt kín $(S)$ bao nhiêu thì cũng phải xuyên ra khỏi mặt kín đó bấy nhiêu — tức đường sức từ luôn là những **đường cong khép kín** (từ trường là một **trường xoáy**)."
          ]
        }
      ]
    },
    {
      num: 15,
      chapter: 4,
      chapterName: "Chương 4 · Từ trường",
      title: "Định lý Ampère về dòng điện toàn phần & Ứng dụng tính từ trường",
      prompt: "Phát biểu và chứng minh định lý Ampère về dòng điện toàn phần (cho dòng điện thẳng dài vô hạn với hai trường hợp đường cong kín). Áp dụng định lý tính $\\vec{H}, \\vec{B}$ của ống dây điện thẳng dài (solenoid) và ống dây hình xuyến (toroid).",
      rubric: [
        "Phát biểu $\\oint_C \\vec{H}\\cdot d\\vec{l} = \\sum_{k=1}^n I_k$ và quy ước dấu theo quy tắc vặn đinh ốc.",
        "Chứng minh đúng cả 2 trường hợp (bao dòng $I$: tích phân $0 \\to 2\\pi$ ra $I$; không bao dòng $I$: $\\int_{1a2} d\\varphi + \\int_{2b1} d\\varphi = 0$ — không thừa $\\varphi$!).",
        "Solenoid: chọn chu tuyến chữ nhật $abcd$, $H\\cdot L = nI \\Rightarrow H = n_0 I,\\; B = \\mu\\mu_0 n_0 I$.",
        "Toroid: chọn đường tròn đồng tâm bán kính $r$, $H\\cdot 2\\pi r = NI \\Rightarrow B = \\dfrac{\\mu\\mu_0 NI}{2\\pi r}$."
      ],
      corrections: [
        "Đính chính 2 lỗi toán học nghiêm trọng ở PDF: (1) Trường hợp 2 chứng minh Ampère viết sai $\\oint \\varphi\\,d\\varphi$, sửa đúng thành $\\oint d\\varphi = \\int_{1a2} d\\varphi + \\int_{2b1} d\\varphi = 0$; (2) Solenoid PDF đánh đồng $\\oint \\vec{H}\\cdot d\\vec{l} = H = n_0 I$, sửa đúng bằng cách xét chu tuyến chữ nhật $abcd$ thu được $H\\cdot L = nI \\Rightarrow H = n_0 I$."
      ],
      sections: [
        {
          heading: "1. Phát biểu & Chứng minh định lý Ampère",
          lines: [
            "**Phát biểu**: Lưu số của vectơ cường độ từ trường $\\vec{H}$ dọc theo một đường cong kín $(C)$ bất kỳ bằng tổng đại số các dòng điện xuyên qua diện tích giới hạn bởi đường cong kín đó:",
            "$$\\oint_{(C)} \\vec{H}\\cdot d\\vec{l} = \\sum_{k=1}^n I_k$$",
            "*(Quy ước dấu: $I_k > 0$ nếu chiều dòng điện cùng chiều tiến của cái vặn đinh ốc quay theo chiều đi trên $(C)$, ngược lại $I_k < 0$)*.",
            "**Chứng minh cho dòng thẳng dài vô hạn $I$**: Chọn đường cong $(C)$ nằm trong mặt phẳng vuông góc với dòng điện (nếu không vuông góc có thể chiếu xuống mặt phẳng này vì $H$ chỉ nằm trong đó). Tại điểm cách dây khoảng $r$, $\\vec{H}$ tiếp tuyến đường tròn tâm $O$ bán kính $r$ với $H = \\dfrac{I}{2\\pi r}$, nên $\\vec{H}\\cdot d\\vec{l} = H\\,ds_\\perp = H\\,r\\,d\\varphi = \\dfrac{I}{2\\pi}\\,d\\varphi$:",
            "- *Trường hợp 1 ($(C)$ bao quanh dòng $I$)*: Khi đi hết 1 vòng kín theo chiều dương quy ước, góc cực $\\varphi$ biến thiên từ $0$ đến $2\\pi$:",
            "$$\\oint_{(C)} \\vec{H}\\cdot d\\vec{l} = \\dfrac{I}{2\\pi}\\int_0^{2\\pi} d\\varphi = I$$",
            "- *Trường hợp 2 ($(C)$ không bao quanh dòng $I$)*: Kẻ hai tiếp tuyến từ $O$ chạm $(C)$ tại hai điểm $1$ và $2$, chia $(C)$ thành cung ngoài $1a2$ (đi theo chiều tăng $\\varphi$ một góc $\\Delta\\varphi$) và cung trong $2b1$ (đi ngược lại một góc $-\\Delta\\varphi$):",
            "$$\\oint_{(C)} \\vec{H}\\cdot d\\vec{l} = \\dfrac{I}{2\\pi}\\oint_{(C)} d\\varphi = \\dfrac{I}{2\\pi}\\left(\\int_{1a2} d\\varphi + \\int_{2b1} d\\varphi\\right) = \\dfrac{I}{2\\pi}(\\Delta\\varphi - \\Delta\\varphi) = 0$$",
            "Mở rộng cho hệ nhiều dòng điện bằng nguyên lý chồng chất $\\vec{H} = \\sum \\vec{H}_k$: chỉ các dòng xuyên qua diện tích bao bởi $(C)$ mới đóng góp vào lưu số."
          ]
        },
        {
          heading: "2. Ứng dụng tính từ trường của Solenoid & Toroid",
          lines: [
            "**(a) Ống dây điện thẳng rất dài (Solenoid)** quấn đều $n_0 = \\dfrac{N}{l}$ vòng trên một đơn vị chiều dài, dòng điện $I$: Bên trong ống dây từ trường đều song song trục ống; bên ngoài ống dây rất dài từ trường coi như bằng không ($H_{\\text{ngoài}} \\approx 0$). Chọn chu tuyến chữ nhật kín $abcd$ có cạnh $ab = L$ nằm dọc trong lòng ống dây, $cd = L$ nằm ngoài ống dây, hai cạnh $bc, da$ vuông góc đường sức từ:",
            "$$\\oint_{abcd} \\vec{H}\\cdot d\\vec{l} = \\int_a^b H\\,dl + 0 + 0 + 0 = H\\cdot L$$",
            "Tổng dòng điện xuyên qua hình chữ nhật là $nI = (n_0 L)I$. Theo định lý Ampère:",
            "$$H\\cdot L = n_0 L I \\implies H = n_0 I = \\dfrac{N}{l}I \\implies B = \\mu\\mu_0 n_0 I$$",
            "**(b) Ống dây hình xuyến (Toroid)** có tổng cộng $N$ vòng quấn sát nhau: Chọn đường cong kín $(C)$ là đường tròn đồng tâm nằm trong lõi hình xuyến có bán kính $r$ ($R_1 < r < R_2$). Do đối xứng, $\\vec{H}$ luôn tiếp tuyến với $(C)$ và có độ lớn không đổi dọc theo $(C)$, bao trọn tổng dòng điện $NI$:",
            "$$\\oint_{(C)} \\vec{H}\\cdot d\\vec{l} = H\\cdot 2\\pi r = NI \\implies H = \\dfrac{NI}{2\\pi r}, \\qquad B = \\dfrac{\\mu\\mu_0 NI}{2\\pi r}$$"
          ]
        }
      ]
    },
    {
      num: 16,
      chapter: 4,
      chapterName: "Chương 4 · Từ trường",
      title: "Lực Ampère, Tương tác hai dòng song song, Khung dòng điện & Công từ lực",
      prompt: "Phát biểu định luật Ampère về lực từ tác dụng lên phần tử dòng điện, tính lực tương tác giữa hai dòng điện thẳng song song dài vô hạn, nêu tác dụng của từ trường lên khung dòng điện kín và thiết lập công của lực từ.",
      rubric: [
        "Công thức lực Ampère: $d\\vec{F} = I\\,[d\\vec{l}\\times\\vec{B}]$, quy tắc bàn tay trái.",
        "Hai dòng song song dài vô hạn: cùng chiều hút, ngược chiều đẩy, lực trên $1\\,\\text{m}$ chiều dài $f = \\dfrac{\\mu\\mu_0 I_1 I_2}{2\\pi d}$.",
        "Khung dây dòng điện kín trong từ trường đều: tổng lực bằng $0$, xuất hiện mômen ngẫu lực $\\vec{M} = \\vec{p}_m\\times\\vec{B}$ ($\\vec{p}_m = I\\vec{S}$).",
        "Công của lực từ: $dA = I\\,d\\Phi_m \\Rightarrow A = I(\\Phi_{m2} - \\Phi_{m1})$."
      ],
      corrections: [
        "Bổ sung công thức mômen ngẫu lực từ $\\vec{M} = \\vec{p}_m\\times\\vec{B}$ ($M = ISB\\sin\\alpha$) mà PDF gốc còn thiếu."
      ],
      sections: [
        {
          heading: "1. Định luật Ampère & Tương tác hai dòng song song",
          lines: [
            "**Định luật Ampère**: Phần tử dòng điện $I\\,d\\vec{l}$ đặt trong từ trường $\\vec{B}$ chịu tác dụng lực từ $d\\vec{F}$ (lực Ampère):",
            "$$d\\vec{F} = I\\,[d\\vec{l}\\times\\vec{B}], \\qquad dF = I\\,B\\,dl\\sin\\alpha \\quad (\\alpha = (d\\vec{l}, \\vec{B}))$$",
            "Phương vuông góc mặt phẳng $(d\\vec{l}, \\vec{B})$; chiều xác định theo quy tắc bàn tay trái (hoặc tam diện thuận $I\\,d\\vec{l}, \\vec{B}, d\\vec{F}$).",
            "**Tương tác giữa hai dòng thẳng song song dài vô hạn** mang dòng $I_1, I_2$ cách nhau $d$: Dòng $I_1$ gây ra tại vị trí $I_2$ cảm ứng từ $B_1 = \\dfrac{\\mu\\mu_0 I_1}{2\\pi d}$ vuông góc với $I_2$. Lực tác dụng lên một đơn vị chiều dài ($l=1\\,\\text{m}$) của mỗi dây là:",
            "$$F = \\dfrac{\\mu\\mu_0 I_1 I_2}{2\\pi d}l \\implies f = \\dfrac{F}{l} = \\dfrac{\\mu\\mu_0 I_1 I_2}{2\\pi d}$$",
            "Hai dòng điện **cùng chiều thì hút nhau**, **ngược chiều thì đẩy nhau**."
          ]
        },
        {
          heading: "2. Tác dụng lên khung dòng điện & Công của lực từ",
          lines: [
            "**Khung dòng điện phẳng diện tích $S$ mang dòng $I$ đặt trong từ trường đều $\\vec{B}$**: Hợp lực tác dụng lên cả khung bằng $\\vec{0}$ ($\\vec{F} = I(\\oint d\\vec{l})\\times\\vec{B} = \\vec{0}$), nhưng khung chịu tác dụng của một **ngẫu lực từ** làm khung quay tới vị trí cân bằng bền sao cho pháp tuyến dương $\\vec{n}$ của khung cùng chiều $\\vec{B}$. Định nghĩa mômen từ khung dây $\\vec{p}_m = I\\vec{S} = IS\\vec{n}$, mômen ngẫu lực là:",
            "$$\\vec{M} = \\vec{p}_m\\times\\vec{B} \\implies M = ISB\\sin\\alpha \\quad (\\alpha = (\\vec{p}_m, \\vec{B}))$$",
            "**Công của lực từ**: Xét đoạn dây thẳng $MN = l$ mang dòng $I$ trượt dọc hai thanh ray song song trong từ trường vuông góc một đoạn $dx$ ($dS = l\\,dx$ là diện tích quét thêm). Công nguyên tố của lực Ampère:",
            "$$dA = F\\,dx = (IBl)\\,dx = IB\\,dS = I\\,d\\Phi_m$$",
            "Công thức $dA = I\\,d\\Phi_m$ đúng cho mạch kín bất kỳ dịch chuyển hoặc biến dạng trong từ trường (với $I = \\text{const}$): $A = I(\\Phi_{m2} - \\Phi_{m1})$."
          ]
        }
      ]
    },
    {
      num: 17,
      chapter: 4,
      chapterName: "Chương 4 · Từ trường",
      title: "Lực Lorentz & Chuyển động của hạt mang điện trong từ trường đều",
      prompt: "Phát biểu công thức lực Lorentz tác dụng lên hạt mang điện chuyển động trong từ trường. Khảo sát chuyển động của hạt mang điện trong từ trường đều trong hai trường hợp: $\\vec{v} \\perp \\vec{B}$ và $\\vec{v}$ hợp với $\\vec{B}$ một góc $\\alpha$ bất kỳ.",
      rubric: [
        "Công thức $\\vec{F}_L = q(\\vec{v}\\times\\vec{B})$, luôn vuông góc $\\vec{v}$ nên lực Lorentz **không sinh công** ($v = \\text{const}$).",
        "Trường hợp $\\vec{v}\\perp\\vec{B}$: quỹ đạo tròn bán kính $R = \\dfrac{mv}{|q|B}$, chu kỳ $T = \\dfrac{2\\pi m}{|q|B}$, tần số góc $\\omega = \\dfrac{|q|B}{m}$.",
        "Trường hợp góc $\\alpha$ bất kỳ: phân tích $v_\\perp = v\\sin\\alpha,\\; v_\\parallel = v\\cos\\alpha \\Rightarrow$ quỹ đạo đinh ốc bán kính $R = \\dfrac{mv\\sin\\alpha}{|q|B}$ và bước ốc $h = \\dfrac{2\\pi m v\\cos\\alpha}{|q|B}$."
      ],
      corrections: [
        "Sửa lỗi diễn đạt trong PDF (\"bay và từ trường\", \"2 vectơ $q\\vec{v}, \\vec{B}, \\vec{F}_L$\" -> 3 vectơ) và phân biệt rõ $\\omega = \\dfrac{|q|B}{m}$ là **tần số góc** (không phải tần số $f$)."
      ],
      sections: [
        {
          heading: "1. Định nghĩa lực Lorentz",
          lines: [
            "Một hạt khối lượng $m$, điện tích $q$ chuyển động với vận tốc $\\vec{v}$ trong từ trường có cảm ứng từ $\\vec{B}$ sẽ chịu tác dụng của **lực Lorentz**:",
            "$$\\vec{F}_L = q(\\vec{v}\\times\\vec{B}), \\qquad F_L = |q|vB\\sin\\alpha \\quad (\\alpha = (\\vec{v}, \\vec{B}))$$",
            "**Đặc điểm**: $\\vec{F}_L$ luôn vuông góc với mặt phẳng chứa $\\vec{v}$ và $\\vec{B}$; ba vectơ $q\\vec{v},\\;\\vec{B},\\;\\vec{F}_L$ tạo thành tam diện thuận. Vì $\\vec{F}_L \\perp \\vec{v}$ nên công của lực từ $dA = \\vec{F}_L\\cdot\\vec{v}\\,dt = 0$: lực Lorentz chỉ làm đổi hướng chuyển động mà **không làm thay đổi độ lớn vận tốc $v$** và động năng của hạt."
          ]
        },
        {
          heading: "2. Chuyển động của hạt trong từ trường đều $\\vec{B}$",
          lines: [
            "**Trường hợp 1: $\\vec{v} \\perp \\vec{B}$ ($\\alpha = 90^\\circ$)**",
            "Lực Lorentz có độ lớn không đổi $F_L = |q|vB$, luôn vuông góc với $\\vec{v}$ nên đóng vai trò **lực hướng tâm**:",
            "$$|q|vB = \\dfrac{mv^2}{R} \\implies R = \\dfrac{mv}{|q|B}$$",
            "Hạt chuyển động tròn đều trong mặt phẳng vuông góc $\\vec{B}$ với chu kỳ và tần số góc độc lập với vận tốc $v$ (hạt không tương đối tính):",
            "$$T = \\dfrac{2\\pi R}{v} = \\dfrac{2\\pi m}{|q|B}, \\qquad \\omega = \\dfrac{2\\pi}{T} = \\dfrac{|q|B}{m}, \\qquad f = \\dfrac{|q|B}{2\\pi m}$$",
            "**Trường hợp 2: $\\vec{v}$ hợp với $\\vec{B}$ góc $\\alpha$ ($0 < \\alpha < \\pi, \\alpha \\neq \\pi/2$)**",
            "Phân tích $\\vec{v} = \\vec{v}_\\parallel + \\vec{v}_\\perp$: thành phần song song đường sức từ $v_\\parallel = v\\cos\\alpha$ không chịu lực từ nên hạt chuyển động thẳng đều theo phương $\\vec{B}$; thành phần vuông góc $v_\\perp = v\\sin\\alpha$ chịu lực $F_L = |q|v_\\perp B$ khiến hạt chuyển động tròn đều bán kính $R = \\dfrac{mv\\sin\\alpha}{|q|B}$.",
            "Tổng hợp hai chuyển động cho **quỹ đạo đường đinh ốc** quanh đường sức từ với bước ốc (quãng đường tịnh tiến trong một chu kỳ):",
            "$$h = v_\\parallel\\cdot T = \\dfrac{2\\pi m v\\cos\\alpha}{|q|B}$$"
          ]
        }
      ]
    },
    {
      num: 18,
      chapter: 5,
      chapterName: "Chương 5 · Cảm ứng điện từ",
      title: "Cảm ứng điện từ, Định luật Lenz–Faraday, Dòng Foucault, Tự cảm, Hỗ cảm & Hiệu ứng bề mặt",
      prompt: "Trình bày hiện tượng cảm ứng điện từ, định luật Lenz, định luật cơ bản của hiện tượng cảm ứng điện từ (Faraday), dòng điện Foucault, hiện tượng tự cảm, hỗ cảm và hiệu ứng bề mặt.",
      rubric: [
        "Định luật Lenz (chiều dòng cảm ứng chống lại nguyên nhân sinh ra nó) và định luật Faraday $\\mathcal{E}_c = -\\dfrac{d\\Phi_m}{dt}$.",
        "Dòng điện Foucault (bản chất, tác hại tỏa nhiệt và ứng dụng).",
        "Hiện tượng tự cảm: $\\Phi_m = LI$, $\\mathcal{E}_{\\text{tc}} = -L\\dfrac{dI}{dt}$, độ tự cảm solenoid $L = \\mu\\mu_0 n_0^2 V$.",
        "Hiện tượng hỗ cảm: $\\mathcal{E}_{21} = -M\\dfrac{dI_1}{dt}$, và giải thích vật lý hiệu ứng bề mặt (skin effect)."
      ],
      corrections: [
        "Sửa lỗi tiêu đề PDF (\"hiện tượng Chiều điện từ\" -> \"Cảm ứng điện từ\"), sửa \"Lenx\" -> \"Lenz\", bổ sung công thức Faraday $\\mathcal{E}_c = -\\dfrac{d\\Phi_m}{dt}$ ở mục định luật cơ bản, và hoàn thiện cơ chế vật lý của hiệu ứng bề mặt."
      ],
      sections: [
        {
          heading: "1. Hiện tượng cảm ứng điện từ & Các định luật cơ bản",
          lines: [
            "**Hiện tượng**: Khi từ thông $\\Phi_m$ gửi qua diện tích giới hạn bởi một mạch điện kín biến thiên theo thời gian thì trong mạch xuất hiện một dòng điện gọi là **dòng điện cảm ứng** (và suất điện động cảm ứng $\\mathcal{E}_c$).",
            "**Định luật Lenz**: Dòng điện cảm ứng luôn có chiều sao cho từ trường do nó sinh ra có tác dụng **chống lại** nguyên nhân đã sinh ra nó (sự biến thiên của từ thông ban đầu qua mạch).",
            "**Định luật Faraday (cơ bản của cảm ứng điện từ)**: Độ lớn suất điện động cảm ứng tỷ lệ với tốc độ biến thiên của từ thông qua mạch; dấu trừ biểu thị định luật Lenz:",
            "$$\\mathcal{E}_c = -\\dfrac{d\\Phi_m}{dt}$$"
          ]
        },
        {
          heading: "2. Dòng điện Foucault & Hiệu ứng bề mặt",
          lines: [
            "**Dòng điện Foucault (dòng điện xoáy)**: Là dòng điện cảm ứng sinh ra bên trong các khối vật dẫn kim loại khi khối đó chuyển động trong từ trường hoặc đặt trong từ trường biến thiên. *Tác hại*: gây tỏa nhiệt Joule–Lenz hao phí năng lượng trong lõi máy biến áp, động cơ điện (khắc phục bằng cách ghép nhiều lá thép kỹ thuật điện mỏng cách điện với nhau). *Ứng dụng*: lò cảm ứng luyện kim, phanh điện từ, bếp từ.",
            "**Hiệu ứng bề mặt (Skin effect)**: Khi cho dòng điện xoay chiều tần số cao chạy qua dây dẫn, từ trường biến thiên do chính dòng điện sinh ra ngay trong tiết diện dây sẽ cảm ứng ra các dòng điện Foucault xoáy. Ở gần trục dây (tâm dây), cảm ứng từ và biến thiên từ thông lớn hơn nên dòng cảm ứng ngược chiều dòng chính triệt tiêu mạnh dòng chính ở lõi dây; trong khi ở sát mặt ngoài dây, dòng cảm ứng cùng chiều tăng cường dòng chính. Hệ quả là ở tần số cao, dòng điện **hầu như chỉ tập trung chạy ở một lớp mỏng sát bề mặt ngoài của dây dẫn**, làm tăng điện trở hiệu dụng của dây."
          ]
        },
        {
          heading: "3. Hiện tượng tự cảm & Hiện tượng hỗ cảm",
          lines: [
            "**Hiện tượng tự cảm**: Là hiện tượng cảm ứng điện từ xảy ra trong chính một mạch điện khi cường độ dòng điện qua mạch biến thiên làm từ thông riêng qua mạch thay đổi. Khi không có vật liệu sắt từ, $\\Phi_m = L\\cdot I$ (với $L$ là **hệ số tự cảm**, đơn vị Henry, H). Suất điện động tự cảm:",
            "$$\\mathcal{E}_{\\text{tc}} = -\\dfrac{d\\Phi_m}{dt} = -L\\dfrac{dI}{dt}$$",
            "Độ tự cảm của ống dây Solenoid thẳng dài ($N$ vòng, chiều dài $l$, tiết diện $S$, thể tích $V = Sl$): từ $\\Phi_m = NBS = N(\\mu\\mu_0\\frac{N}{l}I)S = LI$ suy ra $L = \\mu\\mu_0\\dfrac{N^2 S}{l} = \\mu\\mu_0 n_0^2 V$.",
            "**Hiện tượng hỗ cảm**: Xét hai mạch kín $(1)$ và $(2)$ đặt gần nhau; khi dòng điện trong mạch này biến thiên, từ thông do nó gửi qua mạch kia biến thiên và gây ra suất điện động hỗ cảm ($\\Phi_{21} = M_{21}I_1,\\; \\Phi_{12} = M_{12}I_2$, chứng minh được $M_{12} = M_{21} = M$ là hệ số hỗ cảm):",
            "$$\\mathcal{E}_{21} = -M\\dfrac{dI_1}{dt}, \\qquad \\mathcal{E}_{12} = -M\\dfrac{dI_2}{dt}$$"
          ]
        }
      ]
    },
    {
      num: 19,
      chapter: 5,
      chapterName: "Chương 5 · Cảm ứng điện từ",
      title: "Năng lượng từ trường của ống dây & Mật độ năng lượng từ trường",
      prompt: "Thiết lập công thức tính năng lượng từ trường của ống dây có dòng điện và mật độ năng lượng của từ trường.",
      rubric: [
        "Thiết lập $dW_m = -\\mathcal{E}_{\\text{tc}} I\\,dt = L I\\,dI$ khi đóng mạch.",
        "Tích phân từ $0 \\to I$ thu được $W_m = \\dfrac{1}{2}LI^2$.",
        "Thay $L = \\mu\\mu_0 n_0^2 V$ và $H = n_0 I \\Rightarrow w_m = \\dfrac{B^2}{2\\mu\\mu_0} = \\dfrac{1}{2}\\mu\\mu_0 H^2 = \\dfrac{1}{2}\\vec{B}\\cdot\\vec{H}$ (ký hiệu $w_m$ chữ thường!).",
        "Mở rộng $W_m = \\int_V w_m\\,dV$."
      ],
      corrections: [
        "Đính chính ký hiệu PDF: Đổi chữ Hy Lạp $\\omega_m$ (dễ nhầm tần số góc) thành chữ Latin thường $w_m$ cho mật độ năng lượng từ trường."
      ],
      sections: [
        {
          heading: "1. Năng lượng từ trường của ống dây",
          lines: [
            "Xét mạch gồm nguồn $\\mathcal{E}$, điện trở toàn mạch $R$ và cuộn dây có độ tự cảm $L$. Khi đóng khóa K, dòng điện tăng từ $0$ đến giá trị ổn định $I$, trong cuộn dây xuất hiện suất điện động tự cảm $\\mathcal{E}_{\\text{tc}} = -L\\dfrac{dI}{dt}$. Theo định luật Ohm cho cả mạch:",
            "$$\\mathcal{E} + \\mathcal{E}_{\\text{tc}} = iR \\implies \\mathcal{E}i\\,dt = i^2 R\\,dt - \\mathcal{E}_{\\text{tc}}i\\,dt = i^2 R\\,dt + L i\\,di$$",
            "Số hạng $\\mathcal{E}i\\,dt$ là công nguồn, $i^2 R\\,dt$ là nhiệt lượng Joule–Lenz, còn phần năng lượng tích lũy lại dưới dạng năng lượng từ trường trong ống dây là $dW_m = L i\\,di$. Tích phân từ $0$ đến $I$:",
            "$$W_m = \\int_0^I L i\\,di = \\dfrac{1}{2}LI^2$$"
          ]
        },
        {
          heading: "2. Mật độ năng lượng từ trường $w_m$",
          lines: [
            "Với ống dây solenoid dài vô hạn thể tích $V = S\\cdot l$, ta có $L = \\mu\\mu_0 n_0^2 V$ và $I = \\dfrac{H}{n_0} = \\dfrac{B}{\\mu\\mu_0 n_0}$. Thay vào $W_m = \\dfrac{1}{2}LI^2$:",
            "$$W_m = \\dfrac{1}{2}(\\mu\\mu_0 n_0^2 V)\\left(\\dfrac{H}{n_0}\\right)^2 = \\left(\\dfrac{1}{2}\\mu\\mu_0 H^2\\right)V$$",
            "Do đó **mật độ năng lượng từ trường $w_m$** (năng lượng từ trường trong một đơn vị thể tích không gian, đơn vị $\\text{J/m}^3$) là:",
            "$$w_m = \\dfrac{W_m}{V} = \\dfrac{1}{2}\\mu\\mu_0 H^2 = \\dfrac{B^2}{2\\mu\\mu_0} = \\dfrac{1}{2}\\vec{B}\\cdot\\vec{H}$$",
            "Với từ trường bất kỳ trong thể tích $V$: $W_m = \\int_V w_m\\,dV = \\dfrac{1}{2}\\int_V \\vec{B}\\cdot\\vec{H}\\,dV$."
          ]
        }
      ]
    },
    {
      num: 20,
      chapter: 6,
      chapterName: "Chương 6 · Vật liệu từ",
      title: "Hiện tượng từ hóa, Mômen từ nguyên tử, Vectơ từ hóa $\\vec{J}$ & Độ từ thẩm $\\mu$",
      prompt: "Trình bày hiện tượng từ hóa của môi trường, giải thích tính chất từ của chất bằng mômen từ quỹ đạo electron và hiệu ứng con quay – từ, định nghĩa vectơ từ hóa $\\vec{J}$ và rút ra liên hệ $\\vec{B}, \\vec{H}, \\mu$.",
      rubric: [
        "Hiện tượng từ hóa: phân biệt thuận từ ($\\mu \\gtrsim 1$), nghịch từ ($\\mu \\lesssim 1$), sắt từ ($\\mu \\gg 1$).",
        "Mômen từ quỹ đạo electron: $p_m = \\dfrac{evr}{2}$ và **quan hệ ngược chiều** $\\vec{p}_m = -\\dfrac{e}{2m}\\vec{l}$.",
        "Tuế sai Larmor và mômen từ phụ $\\Delta\\vec{p}_m$ luôn ngược chiều từ trường ngoài $\\vec{B}_0$.",
        "Định nghĩa $\\vec{J} = \\dfrac{1}{\\Delta V}\\sum \\vec{p}_{mi} = \\chi_m\\vec{H}$ và hệ thức $\\vec{B} = \\mu_0(\\vec{H} + \\vec{J}) = \\mu\\mu_0\\vec{H}$ với $\\mu = 1 + \\chi_m$."
      ],
      corrections: [
        "Bổ sung công thức vectơ $\\vec{p}_m = -\\dfrac{e}{2m}\\vec{l}$ thể hiện dấu trừ do điện tích âm của electron và sửa các lỗi chính tả (\"Bimus\" -> \"Bitmut\", \"chiều tiền\" -> \"chiều tiến\")."
      ],
      sections: [
        {
          heading: "1. Hiện tượng từ hóa & Phân loại chung",
          lines: [
            "Mọi chất khi đặt trong từ trường ngoài $\\vec{B}_0$ đều bị **từ hóa** — tức tự sinh ra một từ trường phụ $\\vec{B}'$, làm cảm ứng từ tổng hợp trong chất là $\\vec{B} = \\vec{B}_0 + \\vec{B}' = \\mu\\vec{B}_0$:",
            "- **Chất thuận từ**: $\\vec{B}'$ cùng chiều $\\vec{B}_0$, $\\mu > 1$ (rất gần $1$, ví dụ $\\text{Al, Na, O}_2$).",
            "- **Chất nghịch từ**: $\\vec{B}'$ ngược chiều $\\vec{B}_0$, $0 < \\mu < 1$ (rất gần $1$, ví dụ Bitmut $\\text{Bi}$, $\\text{Cu, Ag, Au, H}_2\\text{O}$).",
            "- **Chất sắt từ**: $\\vec{B}'$ cùng chiều và lớn gấp bội $\\vec{B}_0$, $\\mu \\gg 1$ ($10^2 \\div 10^5$, ví dụ $\\text{Fe, Co, Ni}$ và hợp kim)."
          ]
        },
        {
          heading: "2. Mômen từ quỹ đạo electron & Hiệu ứng con quay – từ",
          lines: [
            "Electron chuyển động tròn bán kính $r$ với vận tốc $v$ tương đương một dòng điện kín cường độ $I = \\dfrac{e}{T} = \\dfrac{ev}{2\\pi r}$ (chiều ngược chiều quay của electron mang điện âm). Mômen từ quỹ đạo của electron có độ lớn $p_m = I\\cdot S = \\dfrac{ev}{2\\pi r}\\cdot\\pi r^2 = \\dfrac{evr}{2}$.",
            "Liên hệ với mômen động lượng quỹ đạo $\\vec{l} = m\\vec{r}\\times\\vec{v}$ ($l = mvr$): vì điện tích electron mang dấu âm ($-e < 0$), **hai vectơ $\\vec{p}_m$ và $\\vec{l}$ luôn ngược chiều nhau**:",
            "$$\\vec{p}_m = -\\dfrac{e}{2m}\\vec{l}$$",
            "Khi đặt vào từ trường ngoài $\\vec{B}_0$, ngẫu lực từ $\\vec{M} = \\vec{p}_m\\times\\vec{B}_0 = \\dfrac{d\\vec{l}}{dt}$ làm trục quỹ đạo electron quay đảo quanh phương $\\vec{B}_0$ (hiện tượng **tuế sai Larmor**) với tần số góc $\\omega_L = \\dfrac{e B_0}{2m}$ (ngược chiều $q\\vec{B}_0$ nên làm xuất hiện mômen từ cảm ứng phụ $\\Delta\\vec{p}_m$ luôn **ngược chiều $\\vec{B}_0$**)."
          ]
        },
        {
          heading: "3. Vectơ từ hóa $\\vec{J}$ & Liên hệ $\\vec{B}, \\vec{H}, \\mu$",
          lines: [
            "**Vectơ từ hóa $\\vec{J}$** đặc trưng cho mức độ từ hóa của vật liệu tại một điểm, bằng tổng mômen từ của các phân tử trong một đơn vị thể tích chất:",
            "$$\\vec{J} = \\dfrac{\\sum_{\\Delta V} \\vec{p}_{mi}}{\\Delta V} \\quad (\\text{đơn vị: A/m})$$",
            "Trong môi trường đồng chất, đẳng hướng (không phải sắt từ), $\\vec{J} = \\chi_m\\vec{H}$ với $\\chi_m$ là **độ cảm từ** của chất. Chứng minh được dòng điện phân tử mặt tương đương tạo từ trường phụ $\\vec{B}' = \\mu_0\\vec{J}$, từ đó:",
            "$$\\vec{B} = \\vec{B}_0 + \\vec{B}' = \\mu_0(\\vec{H} + \\vec{J}) = \\mu_0(1 + \\chi_m)\\vec{H} = \\mu\\mu_0\\vec{H} \\implies \\mu = 1 + \\chi_m$$"
          ]
        }
      ]
    },
    {
      num: 21,
      chapter: 6,
      chapterName: "Chương 6 · Vật liệu từ",
      title: "Giải thích bản chất Nghịch từ, Thuận từ, Sắt từ (từ trễ) & Ferit từ",
      prompt: "Giải thích bản chất các chất nghịch từ, thuận từ, sắt từ (chu trình từ trễ, sắt từ mềm/cứng, nhiệt độ Curie) và nêu đặc điểm của ferit từ.",
      rubric: [
        "Nghịch từ: $\\sum\\vec{p}_{mi}=0$, hiệu ứng Larmor cho $\\vec{J} = -\\dfrac{n_0 e^2 Z \\overline{r^2}}{6m}\\vec{B}_0$ (phải có $n_0$!) $\\Rightarrow \\chi_m < 0$.",
        "Thuận từ: phân tử có $\\vec{p}_m \\neq 0$, định hướng trong $\\vec{B}_0$ thắng nhiệt động hỗn loạn $\\Rightarrow \\chi_m = C/T > 0$ (Định luật Curie; KHÔNG xếp $\\text{Ni}$ vào thuận từ!).",
        "Sắt từ: các miền từ hóa tự phát (đômen), đường cong từ hóa & chu trình từ trễ ($J_{\\text{bh}}, B_r, H_c$), phân biệt sắt từ mềm/cứng, $T > T_C$ mất tính sắt từ.",
        "Ferit từ: hợp chất gốm $\\text{MeO}\\cdot\\text{Fe}_2\\text{O}_3$ có từ tính feri mạnh và điện trở suất rất lớn giảm tổn hao Foucault ở tần số cao."
      ],
      corrections: [
        "Đính chính 3 lỗi nghiêm trọng ở PDF: (1) Bổ sung $n_0$ vào $\\vec{J}$ chất nghịch từ (PDF bị mất $n_0$ làm sai thứ nguyên); (2) Xóa Niken ($\\text{Ni}$) khỏi danh sách thuận từ vì ở nhiệt độ thường $\\text{Ni}$ là **sắt từ** ($T_C \\approx 358^\\circ\\text{C}$); (3) Chuẩn hóa định nghĩa Ferit từ và sửa $\\chi_m$ là độ cảm từ."
      ],
      sections: [
        {
          heading: "1. Chất nghịch từ ($\\chi_m < 0,\\; \\mu < 1$)",
          lines: [
            "Xảy ra ở các chất mà phân tử khi chưa có từ trường ngoài có tổng mômen từ bằng không ($\\sum \\vec{p}_{mi} = 0$). Khi đặt vào $\\vec{B}_0$, các electron thực hiện chuyển động tuế sai Larmor làm xuất hiện ở mỗi nguyên tử có $Z$ electron một mômen từ cảm ứng $\\Delta\\vec{p}_m = -\\dfrac{e^2 Z \\overline{r^2}}{6m}\\vec{B}_0$ luôn ngược chiều $\\vec{B}_0$. Với mật độ $n_0$ nguyên tử/đơn vị thể tích, vectơ từ hóa là:",
            "$$\\vec{J} = n_0\\Delta\\vec{p}_m = -\\dfrac{n_0 e^2 Z \\overline{r^2}}{6m}\\vec{B}_0 \\implies \\chi_m < 0 \\quad (|\\chi_m| \\sim 10^{-5} \\text{ và không phụ thuộc } T)$$",
            "Ví dụ: $\\text{Bi, Cu, Ag, Au, H}_2\\text{O}$."
          ]
        },
        {
          heading: "2. Chất thuận từ ($\\chi_m > 0,\\; \\mu > 1$)",
          lines: [
            "Phân tử chất thuận từ bản thân có mômen từ riêng khác không ($\\vec{p}_m \\neq 0$), nhưng bình thường chuyển động nhiệt khiến chúng định hướng hỗn loạn ($\\vec{J}=0$). Khi đặt trong $\\vec{B}_0$, mặc dù có hiệu ứng nghịch từ rất yếu bên trong, nhưng ngẫu lực từ định hướng các $\\vec{p}_m$ dọc theo $\\vec{B}_0$ mạnh hơn hẳn, tạo nên $\\vec{J}$ cùng chiều $\\vec{B}_0$:",
            "$$\\chi_m = \\dfrac{C}{T} > 0 \\quad (\\text{Định luật Curie, } \\chi_m \\sim 10^{-5} \\div 10^{-3})$$",
            "**Lưu ý quan trọng**: Ví dụ chuẩn của chất thuận từ là $\\text{Al, Na, K, Pt, O}_2$ (không xếp $\\text{Ni}$ vào đây vì ở điều kiện thường $\\text{Ni}$ là chất sắt từ!)."
          ]
        },
        {
          heading: "3. Chất sắt từ & Chu trình từ trễ",
          lines: [
            "**Cấu trúc đômen**: Bên dưới **nhiệt độ Curie $T_C$**, nhờ tương tác trao đổi lượng tử giữa spin electron, trong chất sắt từ ($\\text{Fe, Co, Ni}$ và hợp kim) hình thành sẵn các vùng từ hóa tự phát bão hòa gọi là các **đômen** (bình thường mômen các đômen hướng hỗn loạn nên tổng $\\vec{J}=0$). Khi đặt trong $\\vec{B}_0$, các đômen cùng chiều từ trường lớn dần và quay định hướng theo $\\vec{B}_0$, tạo từ hóa cực mạnh ($\\mu \\sim 10^2 \\div 10^5$, đạt bão hòa $J_{\\text{bh}}$ ở $H$ không lớn).",
            "**Hiện tượng từ trễ**: Khi giảm $H$ về $0$, $B$ không giảm theo đường cũ về $0$ mà còn giữ lại giá trị **từ dư $B_r$**; muốn khử hoàn toàn từ dư ($B=0$) phải đặt từ trường ngược chiều có độ lớn bằng **lực kháng từ $H_c$**. Đường biểu diễn $B(H)$ khép kín gọi là **chu trình từ trễ** (diện tích chu trình tỷ lệ với năng lượng mất mát tỏa nhiệt trong một chu kỳ).",
            "- *Sắt từ mềm* ($H_c$ nhỏ, chu trình hẹp, ít hao tổn nhiệt): dùng làm lõi biến áp, nam châm điện (ví dụ thép kỹ thuật điện).",
            "- *Sắt từ cứng* ($H_c$ và $B_r$ lớn, chu trình rộng): giữ từ tính lâu dài, dùng làm nam châm vĩnh cửu.",
            "Khi nung nóng vượt quá **nhiệt độ Curie $T_C$** (với sắt $\\approx 770^\\circ\\text{C}$, Niken $\\approx 358^\\circ\\text{C}$), các đômen bị phá hủy và chất chuyển thành **thuận từ**."
          ]
        },
        {
          heading: "4. Ferit từ",
          lines: [
            "**Ferit từ** là các vật liệu gốm từ tính có công thức tổng quát $\\text{MeO}\\cdot\\text{Fe}_2\\text{O}_3$ (với $\\text{Me}$ là kim loại hóa trị II như $\\text{Mn, Zn, Ni, Mg...}$).",
            "**Đặc điểm nổi bật**: Ferit có từ tính mạnh (kiểu feri — mômen từ các phân mạng ion phản song song không bù trừ hết) tương đương vật liệu sắt từ ($\\mu$ lớn), nhưng lại là **chất bán dẫn / điện môi có điện trở suất rất lớn** ($10^2 \\div 10^8\\,\\Omega\\cdot\\text{m}$, gấp triệu lần kim loại). Nhờ đó ferit **hạn chế tối đa tổn hao năng lượng do dòng điện Foucault**, được dùng phổ biến làm lõi cuộn cảm, biến áp xung và ăng-ten ở **tần số cao** (kHz – MHz)."
          ]
        }
      ]
    },
    {
      num: 22,
      chapter: 7,
      chapterName: "Chương 7 · Trường điện từ",
      title: "Hai luận điểm Maxwell: Điện trường xoáy & Dòng điện dịch",
      prompt: "Phát biểu và thiết lập biểu thức toán học (dạng tích phân và vi phân) cho hai luận điểm của Maxwell: (1) Điện trường xoáy; (2) Dòng điện dịch.",
      rubric: [
        "Luận điểm 1: từ trường biến thiên sinh điện trường xoáy $\\vec{E}_x$ có đường sức kín; $\\oint_C \\vec{E}\\cdot d\\vec{l} = -\\int_S \\dfrac{\\partial\\vec{B}}{\\partial t}\\cdot d\\vec{S}$ và $\\text{rot}\\,\\vec{E} = -\\dfrac{\\partial\\vec{B}}{\\partial t}$.",
        "Luận điểm 2: điện trường biến thiên sinh dòng điện dịch $\\vec{j}_d = \\dfrac{\\partial\\vec{D}}{\\partial t}$, dòng toàn phần $\\vec{j}_{\\text{tp}} = \\vec{j} + \\vec{j}_d$ luôn khép kín.",
        "Tổng quát hóa định lý Ampère: $\\oint_C \\vec{H}\\cdot d\\vec{l} = \\int_S \\left(\\vec{j} + \\dfrac{\\partial\\vec{D}}{\\partial t}\\right)\\cdot d\\vec{S}$ và $\\text{rot}\\,\\vec{H} = \\vec{j} + \\dfrac{\\partial\\vec{D}}{\\partial t}$."
      ],
      corrections: [
        "Nêu rõ phép áp dụng định lý Stokes chuyển từ dạng tích phân sang dạng vi phân (`rot E`, `rot H`) và sửa lỗi chính tả ở PDF."
      ],
      sections: [
        {
          heading: "1. Luận điểm I Maxwell — Điện trường xoáy",
          lines: [
            "**Nội dung vật lý**: Khi đặt một vòng dây dẫn cố định trong từ trường biến thiên, xuất hiện suất điện động cảm ứng $\\mathcal{E}_c = -\\dfrac{d\\Phi_m}{dt}$ đẩy hạt mang điện chuyển động. Điều đó chứng tỏ mọi từ trường biến thiên theo thời gian đều sinh ra trong không gian xung quanh một **điện trường xoáy $\\vec{E}_x$** có các đường sức khép kín (ngay cả khi không có dây dẫn).",
            "**Thiết lập toán học**: Suất điện động cảm ứng chính là lưu số của $\\vec{E}$ dọc theo mạch kín $(C)$ giới hạn mặt $(S)$:",
            "$$\\oint_{(C)} \\vec{E}\\cdot d\\vec{l} = -\\dfrac{d}{dt}\\int_{(S)} \\vec{B}\\cdot d\\vec{S} = -\\int_{(S)} \\dfrac{\\partial\\vec{B}}{\\partial t}\\cdot d\\vec{S}$$",
            "Áp dụng định lý Stokes $\\oint_{(C)} \\vec{E}\\cdot d\\vec{l} = \\int_{(S)} (\\text{rot}\\,\\vec{E})\\cdot d\\vec{S}$ với mọi mặt $(S)$ bất kỳ, ta thu được phương trình vi phân:",
            "$$\\text{rot}\\,\\vec{E} = \\nabla\\times\\vec{E} = -\\dfrac{\\partial\\vec{B}}{\\partial t}$$"
          ]
        },
        {
          heading: "2. Luận điểm II Maxwell — Dòng điện dịch",
          lines: [
            "**Nội dung vật lý**: Khi nạp/phóng tụ điện bằng dòng biến thiên, dòng điện dẫn chỉ chạy đến hai bản tụ rồi bị gián đoạn ở khoảng điện môi giữa tụ, nhưng giữa hai bản tụ vẫn có từ trường và điện trường biến thiên. Maxwell đề xuất mọi **điện trường biến thiên theo thời gian đều tương đương với một dòng điện gọi là dòng điện dịch $\\vec{j}_d$** (có khả năng sinh ra từ trường như dòng điện dẫn).",
            "**Biểu thức mật độ dòng điện dịch**: Từ $\\sigma = D = Q/S$ trên bản tụ, $j_d = \\dfrac{I}{S} = \\dfrac{1}{S}\\dfrac{dQ}{dt} = \\dfrac{\\partial D}{\\partial t}$. Tổng quát dạng vectơ:",
            "$$\\vec{j}_d = \\dfrac{\\partial\\vec{D}}{\\partial t}$$",
            "**Dòng điện toàn phần** $\\vec{j}_{\\text{tp}} = \\vec{j} + \\vec{j}_d = \\vec{j} + \\dfrac{\\partial\\vec{D}}{\\partial t}$ luôn liên tục và khép kín. Tổng quát định lý Ampère:",
            "$$\\oint_{(C)} \\vec{H}\\cdot d\\vec{l} = \\int_{(S)} \\left(\\vec{j} + \\dfrac{\\partial\\vec{D}}{\\partial t}\\right)\\cdot d\\vec{S} \\xrightarrow{\\text{Stokes}} \\text{rot}\\,\\vec{H} = \\vec{j} + \\dfrac{\\partial\\vec{D}}{\\partial t}$$"
          ]
        }
      ]
    },
    {
      num: 23,
      chapter: 7,
      chapterName: "Chương 7 · Trường điện từ",
      title: "Hệ phương trình Maxwell, Phương trình vật chất & Năng lượng trường điện từ",
      prompt: "Viết hệ bốn phương trình Maxwell (cả dạng tích phân và dạng vi phân), các phương trình vật chất bổ sung và biểu thức năng lượng của trường điện từ.",
      rubric: [
        "Đủ 4 phương trình Maxwell dạng tích phân (Ampère–Maxwell, Faraday–Maxwell, O-G điện, O-G từ).",
        "Đủ 4 phương trình Maxwell dạng vi phân tương ứng ($\\text{rot}\\,\\vec{H}$, $\\text{rot}\\,\\vec{E}$, $\\text{div}\\,\\vec{D}$, $\\text{div}\\,\\vec{B}$).",
        "3 phương trình vật chất của môi trường đồng chất đẳng hướng tuyến tính: $\\vec{D} = \\varepsilon\\varepsilon_0\\vec{E},\\; \\vec{B} = \\mu\\mu_0\\vec{H},\\; \\vec{j} = \\sigma\\vec{E}$.",
        "Mật độ năng lượng trường điện từ $w = w_e + w_m = \\dfrac{1}{2}(\\vec{D}\\cdot\\vec{E} + \\vec{B}\\cdot\\vec{H})$ và định luật bảo toàn năng lượng trường điện từ."
      ],
      corrections: [
        "Chuẩn hóa đủ cả 2 hệ thức tích phân & vi phân song song, sửa lỗi chính tả \"Jun Lenxơ\" -> \"Joule–Lenz\"."
      ],
      sections: [
        {
          heading: "1. Hệ 4 phương trình Maxwell (Dạng tích phân & Dạng vi phân)",
          lines: [
            "Trường điện và trường từ biến thiên gắn kết hữu cơ thành một trường thống nhất gọi là **trường điện từ**, mô tả đầy đủ bởi hệ 4 phương trình Maxwell:",
            "1. **Phương trình Maxwell–Ampère** (quan hệ dòng điện – điện trường biến thiên – từ trường):",
            "$$\\oint_{(C)} \\vec{H}\\cdot d\\vec{l} = \\int_{(S)} \\left(\\vec{j} + \\dfrac{\\partial\\vec{D}}{\\partial t}\\right)\\cdot d\\vec{S} \\quad\\Longleftrightarrow\\quad \\text{rot}\\,\\vec{H} = \\vec{j} + \\dfrac{\\partial\\vec{D}}{\\partial t}$$",
            "2. **Phương trình Maxwell–Faraday** (từ trường biến thiên sinh điện trường xoáy):",
            "$$\\oint_{(C)} \\vec{E}\\cdot d\\vec{l} = -\\int_{(S)} \\dfrac{\\partial\\vec{B}}{\\partial t}\\cdot d\\vec{S} \\quad\\Longleftrightarrow\\quad \\text{rot}\\,\\vec{E} = -\\dfrac{\\partial\\vec{B}}{\\partial t}$$",
            "3. **Định lý O-G cho điện trường** (điện tích tự do là nguồn của $\\vec{D}$):",
            "$$\\oint_{(S)} \\vec{D}\\cdot d\\vec{S} = \\int_V \\rho\\,dV \\quad\\Longleftrightarrow\\quad \\text{div}\\,\\vec{D} = \\rho$$",
            "4. **Định lý O-G cho từ trường** (tính chất xoáy, không có từ tích tự do):",
            "$$\\oint_{(S)} \\vec{B}\\cdot d\\vec{S} = 0 \\quad\\Longleftrightarrow\\quad \\text{div}\\,\\vec{B} = 0$$"
          ]
        },
        {
          heading: "2. Các phương trình vật chất & Năng lượng trường điện từ",
          lines: [
            "**Phương trình vật chất** (cho môi trường đồng chất, đẳng hướng, tuyến tính):",
            "$$\\vec{D} = \\varepsilon\\varepsilon_0\\vec{E}, \\qquad \\vec{B} = \\mu\\mu_0\\vec{H}, \\qquad \\vec{j} = \\sigma\\vec{E}$$",
            "**Năng lượng trường điện từ**: Tại mỗi điểm trong trường điện từ, năng lượng gồm tổng mật độ năng lượng điện trường $w_e$ và từ trường $w_m$:",
            "$$w = w_e + w_m = \\dfrac{1}{2}(\\vec{D}\\cdot\\vec{E} + \\vec{B}\\cdot\\vec{H}) = \\dfrac{1}{2}\\left(\\varepsilon\\varepsilon_0 E^2 + \\mu\\mu_0 H^2\\right)$$",
            "Năng lượng trường điện từ trong thể tích $V$: $W = \\int_V \\dfrac{1}{2}(\\vec{D}\\cdot\\vec{E} + \\vec{B}\\cdot\\vec{H})\\,dV$. Định luật bảo toàn năng lượng (định lý Poynting): tốc độ giảm năng lượng điện từ trong $V$ bằng công suất tỏa nhiệt Joule–Lenz $\\int_V \\vec{j}\\cdot\\vec{E}\\,dV$ cộng với năng thông điện từ truyền ra qua mặt kín bao quanh $V$."
          ]
        }
      ]
    },
    {
      num: 24,
      chapter: 8,
      chapterName: "Chương 8 · Dao động điện từ",
      title: "Dao động điện từ điều hòa, tắt dần & cưỡng bức trong mạch RLC",
      prompt: "Thiết lập phương trình vi phân, tìm nghiệm và trình bày đặc điểm của: (a) Dao động điện từ điều hòa (mạch $LC$); (b) Dao động điện từ tắt dần (mạch $RLC$); (c) Dao động điện từ cưỡng bức và hiện tượng cộng hưởng điện.",
      rubric: [
        "Mạch $LC$: $L\\ddot{q} + \\dfrac{1}{C}q = 0 \\Rightarrow \\omega_0 = \\dfrac{1}{\\sqrt{LC}}$, bảo toàn năng lượng $\\dfrac{q^2}{2C} + \\dfrac{LI^2}{2} = \\text{const}$.",
        "Mạch $RLC$ tắt dần: $\\ddot{q} + 2\\beta\\dot{q} + \\omega_0^2 q = 0$ ($\\beta = \\dfrac{R}{2L}$), chế độ dao động ($\\beta < \\omega_0$): $\\omega = \\sqrt{\\omega_0^2 - \\beta^2}$ và giảm lượng loga $\\delta = \\beta T$.",
        "Mạch cưỡng bức với $\\xi = \\xi_0\\sin(\\Omega t)$: $I = I_0\\sin(\\Omega t - \\varphi)$ (hoặc $I_0\\cos(\\Omega t + \\Phi)$ với dấu **+** ở $\\cot\\Phi$!), $I_0 = \\dfrac{\\xi_0}{\\sqrt{R^2 + (\\Omega L - 1/(\\Omega C))^2}}$.",
        "Hiện tượng cộng hưởng điện: $\\Omega_{\\text{ch}} = \\omega_0 = \\dfrac{1}{\\sqrt{LC}}$, $Z_{\\min} = R$, $I_{0\\max} = \\dfrac{\\xi_0}{R}$."
      ],
      corrections: [
        "Đính chính 3 lỗi nghiêm trọng ở PDF: (1) Sửa lỗi tích phân $q$ bỏ sót cận dưới $0$ thành nguyên hàm dao động quanh $0$; (2) Sửa $\\xi_n \\to \\xi_0$ và đổi biên độ thành phần tắt dần thành $A_0$ (tránh trùng $I_0$); (3) **Sửa lỗi ngược dấu công thức pha cưỡng bức**: với $\\xi = \\xi_0\\sin(\\Omega t)$ và $I = I_0\\cos(\\Omega t + \\Phi)$ thì $\\cot\\Phi = +\\dfrac{\\Omega L - 1/(\\Omega C)}{R}$ (dấu CỘNG, PDF ghi nhầm dấu trừ!)."
      ],
      sections: [
        {
          heading: "a) Dao động điện từ điều hòa (Mạch $LC$ lý tưởng, $R = 0$)",
          lines: [
            "Áp dụng định luật Kirchhoff 2 (hoặc bảo toàn năng lượng) cho mạch kín $LC$: điện áp trên tụ và cuộn cảm thỏa $u_L + u_C = 0$, với $I = \\dfrac{dq}{dt}$ và $u_L = L\\dfrac{dI}{dt} = L\\ddot{q}$:",
            "$$L\\dfrac{d^2 q}{dt^2} + \\dfrac{q}{C} = 0 \\iff \\ddot{q} + \\omega_0^2 q = 0 \\quad\\left(\\omega_0 = \\dfrac{1}{\\sqrt{LC}},\\; T_0 = 2\\pi\\sqrt{LC}\\right)$$",
            "Nghiệm điều hòa của dòng điện $I(t)$ và điện tích $q(t)$ (lấy nguyên hàm với hằng số tích phân $0$ vì điện tích dao động đối xứng quanh $0$):",
            "$$I = I_0\\cos(\\omega_0 t + \\varphi), \\qquad q = \\dfrac{I_0}{\\omega_0}\\sin(\\omega_0 t + \\varphi) = q_0\\cos\\left(\\omega_0 t + \\varphi - \\dfrac{\\pi}{2}\\right)$$",
            "Với $q_0 = \\dfrac{I_0}{\\omega_0} = I_0\\sqrt{LC}$. Do $R = 0$, năng lượng điện từ toàn phần bảo toàn: $W = \\dfrac{q^2}{2C} + \\dfrac{LI^2}{2} = \\dfrac{q_0^2}{2C} = \\dfrac{LI_0^2}{2}$."
          ]
        },
        {
          heading: "b) Dao động điện từ tắt dần (Mạch $RLC$, $R > 0,\\; \\xi = 0$)",
          lines: [
            "Phương trình mạch $u_L + u_R + u_C = 0$: $L\\dfrac{d^2 q}{dt^2} + R\\dfrac{dq}{dt} + \\dfrac{q}{C} = 0$. Đặt hệ số tắt dần $\\beta = \\dfrac{R}{2L}$ và $\\omega_0 = \\dfrac{1}{\\sqrt{LC}}$:",
            "$$\\ddot{q} + 2\\beta\\dot{q} + \\omega_0^2 q = 0 \\quad\\text{(tương tự cho } I: \\ddot{I} + 2\\beta\\dot{I} + \\omega_0^2 I = 0\\text{)}$$",
            "Khi điện trở nhỏ ($\\beta < \\omega_0 \\Leftrightarrow R < 2\\sqrt{L/C}$), mạch dao động tắt dần với tần số góc $\\omega = \\sqrt{\\omega_0^2 - \\beta^2} = \\sqrt{\\dfrac{1}{LC} - \\left(\\dfrac{R}{2L}\\right)^2}$ và chu kỳ $T = \\dfrac{2\\pi}{\\omega}$:",
            "$$I(t) = A_0 e^{-\\beta t}\\cos(\\omega t + \\varphi_0)$$",
            "Biên độ giảm theo quy luật hàm mũ; **giảm lượng loga** $\\delta = \\ln\\dfrac{A(t)}{A(t+T)} = \\beta T$. Thời gian để biên độ giảm còn $\\gamma\\%$ so với ban đầu là $t = \\dfrac{1}{\\beta}\\ln\\dfrac{100}{\\gamma}$. Khi $\\beta \\ge \\omega_0$, phóng điện không còn tính chất dao động (tắt dần tới hạn hoặc quá tắt dần)."
          ]
        },
        {
          heading: "c) Dao động điện từ cưỡng bức & Cộng hưởng điện",
          lines: [
            "Mắc thêm vào mạch $RLC$ nối tiếp một suất điện động xoay chiều điều hòa $\\xi = \\xi_0\\sin(\\Omega t)$:",
            "$$L\\dfrac{d^2 I}{dt^2} + R\\dfrac{dI}{dt} + \\dfrac{I}{C} = \\dfrac{d\\xi}{dt} = \\xi_0\\Omega\\cos(\\Omega t) \\iff \\ddot{I} + 2\\beta\\dot{I} + \\omega_0^2 I = \\dfrac{\\xi_0\\Omega}{L}\\cos(\\Omega t)$$",
            "Nghiệm tổng quát là tổng của nghiệm quá độ tắt dần (tắt nhanh) và nghiệm xác lập dao động cưỡng bức ở tần số $\\Omega$ của nguồn:",
            "$$I(t) = A_0 e^{-\\beta t}\\cos(\\omega t + \\varphi_0) + I_0\\sin(\\Omega t - \\varphi)$$",
            "*(Ghi chú đính chính PDF*: Nếu viết nghiệm xác lập dạng $\\cos(\\Omega t + \\Phi)$ như trong bản CLB HTHT thì $\\sin(\\Omega t - \\varphi) = \\cos(\\Omega t - \\varphi - \\frac{\\pi}{2})$ nên $\\Phi = -\\varphi - \\frac{\\pi}{2}$, suy ra $\\cot\\Phi = +\\tan\\varphi = +\\dfrac{\\Omega L - \\frac{1}{\\Omega C}}{R}$ mang dấu **CỘNG**, không phải dấu trừ!). Trong biểu thức chuẩn cùng hàm sin $I_{\\text{xl}} = I_0\\sin(\\Omega t - \\varphi)$:",
            "$$I_0 = \\dfrac{\\xi_0}{\\sqrt{R^2 + \\left(\\Omega L - \\dfrac{1}{\\Omega C}\\right)^2}}, \\qquad \\tan\\varphi = \\dfrac{\\Omega L - \\dfrac{1}{\\Omega C}}{R}$$",
            "**Hiện tượng cộng hưởng điện**: Khi tần số góc nguồn bằng tần số riêng của mạch ($\\Omega = \\Omega_{\\text{ch}} = \\omega_0 = \\dfrac{1}{\\sqrt{LC}}$), cảm kháng bằng dung kháng ($\\Omega L = \\dfrac{1}{\\Omega C}$), tổng trở $Z$ đạt cực tiểu $Z_{\\min} = R$, dòng điện cùng pha suất điện động ($\\varphi = 0$) và biên độ dòng đạt cực đại $I_{0\\max} = \\dfrac{\\xi_0}{R}$."
          ]
        }
      ]
    },
    {
      num: 25,
      chapter: 9,
      chapterName: "Chương 9 · Sóng điện từ",
      title: "Sóng điện từ, Phương trình sóng, 4 Tính chất & Vectơ Poynting",
      prompt: "Nêu định nghĩa sóng điện từ, phương trình sóng điện từ và vận tốc truyền sóng, các tính chất cơ bản của sóng điện từ phẳng, định nghĩa vectơ mật độ dòng năng lượng (vectơ Poynting) và năng thông điện từ.",
      rubric: [
        "Định nghĩa sóng điện từ là quá trình lan truyền trường điện từ biến thiên trong không gian.",
        "Phương trình sóng $\\nabla^2\\vec{E} = \\varepsilon\\varepsilon_0\\mu\\mu_0\\dfrac{\\partial^2\\vec{E}}{\\partial t^2}$ (tương tự $\\vec{H}$) và vận tốc truyền sóng $v = \\dfrac{1}{\\sqrt{\\varepsilon\\varepsilon_0\\mu\\mu_0}} = \\dfrac{c}{\\sqrt{\\varepsilon\\mu}}$.",
        "Đủ 4 tính chất của sóng điện từ (sóng ngang; tam diện thuận $\\vec{E},\\vec{H},\\vec{v}$ vuông góc từng đôi một; $\\vec{E}$ và $\\vec{H}$ cùng pha với $\\sqrt{\\varepsilon\\varepsilon_0}E = \\sqrt{\\mu\\mu_0}H$; mang năng lượng).",
        "Vectơ Poynting $\\vec{\\mathcal{P}} = \\vec{E}\\times\\vec{H}$, năng thông $\\Phi = \\int_S \\vec{\\mathcal{P}}\\cdot d\\vec{S}$ và biểu thức sóng phẳng điều hòa."
      ],
      corrections: [
        "Sửa các lỗi chính tả PDF (\"Tích chất\" -> \"Tính chất\", \"nó bước sóng\" -> \"nó có bước sóng\", \"tọa đô\" -> \"tọa độ\") và ghi đầy đủ biểu thức năng thông $\\Phi = \\int_S \\vec{\\mathcal{P}}\\cdot d\\vec{S}$."
      ],
      sections: [
        {
          heading: "1. Định nghĩa, Phương trình sóng & Vận tốc truyền sóng",
          lines: [
            "**Định nghĩa**: Trường điện từ biến thiên lan truyền trong không gian với vận tốc hữu hạn tạo thành **sóng điện từ**.",
            "**Phương trình sóng điện từ**: Xét môi trường đồng chất, đẳng hướng, không dẫn điện ($\\sigma = 0, \\vec{j} = 0$) và không chứa điện tích tự do ($\\rho = 0$). Khử $\\vec{H}$ hoặc $\\vec{E}$ từ hai phương trình Maxwell $\\text{rot}\\,\\vec{E} = -\\mu\\mu_0\\dfrac{\\partial\\vec{H}}{\\partial t}$ và $\\text{rot}\\,\\vec{H} = \\varepsilon\\varepsilon_0\\dfrac{\\partial\\vec{E}}{\\partial t}$ (dùng đồng nhất thức $\\text{rot}(\\text{rot}\\,\\vec{A}) = \\text{grad}(\\text{div}\\,\\vec{A}) - \\nabla^2\\vec{A}$ với $\\text{div}\\,\\vec{E}=0, \\text{div}\\,\\vec{H}=0$), ta thu được phương trình sóng:",
            "$$\\nabla^2\\vec{E} = \\varepsilon\\varepsilon_0\\mu\\mu_0\\dfrac{\\partial^2\\vec{E}}{\\partial t^2}, \\qquad \\nabla^2\\vec{H} = \\varepsilon\\varepsilon_0\\mu\\mu_0\\dfrac{\\partial^2\\vec{H}}{\\partial t^2}$$",
            "**Vận tốc truyền sóng điện từ**: So sánh với phương trình sóng chuẩn $\\nabla^2 f = \\dfrac{1}{v^2}\\dfrac{\\partial^2 f}{\\partial t^2}$ suy ra:",
            "$$v = \\dfrac{1}{\\sqrt{\\varepsilon\\varepsilon_0\\mu\\mu_0}} = \\dfrac{c}{\\sqrt{\\varepsilon\\mu}} = \\dfrac{c}{n}$$",
            "Trong chân không ($\\varepsilon = \\mu = 1$): $c = \\dfrac{1}{\\sqrt{\\varepsilon_0\\mu_0}} \\approx 3\\cdot 10^8\\,\\text{m/s}$, chứng tỏ ánh sáng có bản chất là sóng điện từ; $n = \\sqrt{\\varepsilon\\mu}$ là chiết suất tuyệt đối của môi trường."
          ]
        },
        {
          heading: "2. Bốn tính chất cơ bản của sóng điện từ",
          lines: [
            "Xét sóng điện từ phẳng đơn sắc truyền theo trục $Ox$ với bước sóng $\\lambda = vT$: $E = E_0\\cos\\left(\\omega t - \\dfrac{2\\pi x}{\\lambda}\\right)$, $H = H_0\\cos\\left(\\omega t - \\dfrac{2\\pi x}{\\lambda}\\right)$:",
            "1. **Là sóng ngang**: Tại mọi điểm có sóng truyền qua, các vectơ $\\vec{E}$ và $\\vec{H}$ luôn dao động theo phương vuông góc với phương truyền sóng $\\vec{v}$.",
            "2. **Tam diện thuận vuông góc từng đôi một**: Ba vectơ $\\vec{E},\\; \\vec{H},\\; \\vec{v}$ tại mọi điểm đều đôi một vuông góc với nhau và theo đúng thứ tự lập thành một **tam diện thuận** (nếu quay từ $\\vec{E}$ sang $\\vec{H}$ góc $90^\\circ$ thì chiều tiến cái vặn đinh ốc là chiều truyền sóng $\\vec{v}$).",
            "3. **Cùng pha và tỷ lệ biên độ**: Trong môi trường không hấp thụ, $\\vec{E}$ và $\\vec{H}$ biến thiên **cùng pha** nhau và liên hệ qua đẳng thức cân bằng năng lượng điện – từ ($w_e = w_m$):",
            "$$\\sqrt{\\varepsilon\\varepsilon_0}\\,E = \\sqrt{\\mu\\mu_0}\\,H \\implies E_0 = \\sqrt{\\dfrac{\\mu\\mu_0}{\\varepsilon\\varepsilon_0}}\\,H_0$$",
            "4. **Mang năng lượng**: Sóng điện từ truyền năng lượng từ nguồn phát đi xa trong không gian (ngay cả trong chân không)."
          ]
        },
        {
          heading: "3. Vectơ Poynting & Năng thông điện từ",
          lines: [
            "**Vectơ mật độ dòng năng lượng (Vectơ Poynting) $\\vec{\\mathcal{P}}$**: Đặc trưng cho hướng truyền và mật độ công suất năng lượng điện từ tải qua một đơn vị diện tích đặt vuông góc với tia truyền sóng trong một đơn vị thời gian:",
            "$$\\vec{\\mathcal{P}} = \\vec{E}\\times\\vec{H} \\quad (\\text{đơn vị: W/m}^2)$$",
            "**Năng thông điện từ $\\Phi$** gửi qua diện tích $(S)$ là năng lượng sóng truyền qua $(S)$ trong một đơn vị thời gian (công suất gửi qua $(S)$):",
            "$$\\Phi = \\int_{(S)} \\vec{\\mathcal{P}}\\cdot d\\vec{S} \\quad (\\text{đơn vị: W})$$",
            "Với sóng phẳng truyền dọc $\\vec{v}$ ($\\vec{E} \\perp \\vec{H}$): $\\vec{\\mathcal{P}}$ luôn cùng hướng truyền sóng $\\vec{v}$, có độ lớn tức thời $\\mathcal{P} = E\\cdot H = w\\cdot v$ và cường độ sóng (mật độ dòng năng lượng trung bình theo thời gian) $I_{\\text{sóng}} = \\overline{\\mathcal{P}} = \\dfrac{1}{2}E_0 H_0 = \\dfrac{1}{2}\\sqrt{\\dfrac{\\varepsilon\\varepsilon_0}{\\mu\\mu_0}}\\,E_0^2$."
          ]
        }
      ]
    }
  ];

  function buildMarkdownDoc() {
    var lines = [
      "# BỘ 25 CÂU ÔN TẬP LÝ THUYẾT TỰ LUẬN VẬT LÝ ĐẠI CƯƠNG II (PH1120)",
      "Nguồn gốc: *Bộ câu hỏi Lý thuyết VLDC2 2025.1 - CLB HTHT* (46 trang, Chương 1 → Chương 9). Toàn bộ công thức và chứng minh đã được kiểm chứng độc lập, chuẩn hóa ký hiệu và **đính chính 16 lỗi / thiếu sót**.",
      "Bạn có thể bấm nút **Mở trang Ôn tự luận chuyên biệt ↗** để dùng đầy đủ 3 chế độ học (Đọc đầy đủ, Tự khảo bài ẩn lời giải, Bốc đề ngẫu nhiên kèm nháp & theo dõi tiến độ 25 câu).",
      "",
      "# TÓM TẮT 16 ĐÍNH CHÍNH QUAN TRỌNG SO VỚI BẢN PDF GỐC"
    ];

    CORRECTIONS_SUMMARY.forEach(function (err) {
      lines.push(
        "- **Câu " + err.cau + " (Ch. " + err.chapter + " · " + err.severity + ")**: PDF gốc: " + err.original + " → **Đã sửa**: " + err.fixed
      );
    });

    var lastChap = 0;
    QUESTIONS.forEach(function (q) {
      if (q.chapter !== lastChap) {
        lastChap = q.chapter;
        lines.push("");
        lines.push("# " + q.chapterName.toUpperCase());
      }
      lines.push("");
      lines.push("## Câu " + q.num + ". " + q.title);
      lines.push("**Đề bài**: " + q.prompt);
      if (q.corrections && q.corrections.length) {
        lines.push("**Lưu ý đính chính tài liệu CLB HTHT**: " + q.corrections.join(" "));
      }
      lines.push("**Khung ý chính ăn điểm**: " + q.rubric.join(" | "));
      q.sections.forEach(function (sec) {
        lines.push("### " + sec.heading);
        sec.lines.forEach(function (ln) {
          lines.push(ln);
        });
      });
    });

    return lines.join("\n");
  }

  var VL2_THEORY_DOC = {
    id: "doc-vl2-lythuyet-25cau",
    title: "Bộ 25 Câu Ôn tập Lý thuyết Tự luận Vật lý Đại cương 2 (CLB HTHT 2025.1 — Đã kiểm chứng & sửa 16 lỗi)",
    fileName: "Bo-25-Cau-Ly-Thuyet-Tu-Luan-VLDC2-Da-Chuan-Hoa.md",
    fileKind: "text",
    hasOriginalFile: false,
    sourcePdfUrl: "docs/pdfs/vl2/Bo-cau-hoi-Ly-thuyet-VLDC2-2025.1-CLB-HTHT.pdf",
    sourcePdfTitle: "Bộ câu hỏi Lý thuyết VLDC2 2025.1 - CLB HTHT (PDF gốc)",
    externalUrl: "on-tap-ly-thuyet-vl2.html",
    externalLabel: "Mở trang Ôn tự luận chuyên biệt ↗",
    createdAt: 1765900000000,
    updatedAt: 1765900000000,
    content: buildMarkdownDoc()
  };

  global.VL2_THEORY_DATA = {
    chapters: CHAPTERS,
    correctionsSummary: CORRECTIONS_SUMMARY,
    questions: QUESTIONS,
    doc: VL2_THEORY_DOC
  };
})(window);
