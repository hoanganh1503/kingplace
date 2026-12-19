/**
 * Kingplace — Vật lý Đại cương II (PH1120) — Đã kiểm chứng & đính chính công thức
 * Nguồn tham chiếu: Tổng hợp Công thức Vật lý Đại cương II (PH1120 — Vũ Tiến Lâm)
 * Bổ sung:
 *  - 1 Tài liệu Sơ đồ tư duy 8 Công thức Gốc -> 7 Chương (doc-vl2-mindmap-8goc)
 *  - 24 Flashcards FSRS-5 đơn công thức (fc-vl2-13 -> fc-vl2-36), nâng tổng VL2 lên 46 thẻ
 *  - 38 Câu trắc nghiệm bản chất & vận dụng (qz-vl2-9 -> qz-vl2-46) phủ đủ Chương I -> Chương VII,
 *    đã rà soát và đính chính 13 lỗi / thiếu sót trong tài liệu PDF gốc (nâng tổng lên 46 câu).
 */
(function (global) {
  "use strict";

  var VL2_EXTRA_FLASHCARDS = [
    {
      id: "fc-vl2-13",
      parentId: "fc-vl2-13",
      front: "Cường độ điện trường tại điểm trên trục đĩa tròn tích điện đều (cách tâm đoạn $h$)",
      formula: "E_A = \\dfrac{\\sigma}{2\\varepsilon_0\\varepsilon}\\left(1 - \\dfrac{1}{\\sqrt{1 + \\dfrac{R^2}{h^2}}}\\right)",
      back: "$R$ là bán kính đĩa tròn, $\\sigma$ là mật độ điện mặt ($\\text{C/m}^2$), $h > 0$ là khoảng cách từ tâm đĩa tới điểm xét. Khi $R \\to \\infty$ hoặc $h \\ll R$, công thức thu về điện trường mặt phẳng vô hạn $E = \\dfrac{\\sigma}{2\\varepsilon_0\\varepsilon}$.",
      tag: "Chương I · Trường tĩnh điện",
      mastery: 0
    },
    {
      id: "fc-vl2-14",
      parentId: "fc-vl2-14",
      front: "Cường độ điện trường tại điểm trên trục vòng dây tròn mảnh tích điện đều $q$",
      formula: "E_B = \\dfrac{qh}{4\\pi\\varepsilon_0\\varepsilon\\left(R^2 + h^2\\right)^{3/2}}",
      back: "$R$ là bán kính vòng dây, $h$ là khoảng cách từ tâm vòng tới điểm xét trên trục. Tại tâm ($h = 0$): $E = 0$; $E$ đạt cực đại khi $h = \\dfrac{R}{\\sqrt{2}}$.",
      tag: "Chương I · Trường tĩnh điện",
      mastery: 0
    },
    {
      id: "fc-vl2-15",
      parentId: "fc-vl2-15",
      front: "Cường độ điện trường bên trong quả cầu điện môi đặc tích điện đều theo thể tích ($r < R$)",
      formula: "E_M = \\dfrac{qr}{4\\pi\\varepsilon_0\\varepsilon R^3} \\quad (r < R)",
      back: "Chỉ đúng với quả cầu điện môi tích điện đều theo thể tích (nếu là quả cầu kim loại cân bằng tĩnh điện thì $E_M = 0$). Ở ngoài quả cầu ($r > R$): $E_N = \\dfrac{q}{4\\pi\\varepsilon_0\\varepsilon r^2}$.",
      tag: "Chương I · Trường tĩnh điện",
      mastery: 0
    },
    {
      id: "fc-vl2-16",
      parentId: "fc-vl2-16",
      front: "Cường độ điện trường bên trong ống trụ điện môi đặc dài vô hạn tích điện đều ($r < R$)",
      formula: "E_M = \\dfrac{\\lambda r}{2\\pi\\varepsilon_0\\varepsilon R^2} \\quad (r < R)",
      back: "$\\lambda$ là mật độ điện dài theo trục trụ. Ở bên ngoài ($r > R$): $E_N = \\dfrac{\\lambda}{2\\pi\\varepsilon_0\\varepsilon r}$. Nếu là trụ rỗng hoặc kim loại cân bằng tĩnh điện thì bên trong $E_M = 0$.",
      tag: "Chương I · Trường tĩnh điện",
      mastery: 0
    },
    {
      id: "fc-vl2-17",
      parentId: "fc-vl2-17",
      front: "Cường độ điện trường trên trục đĩa tròn bán kính $R$ khoét lỗ tròn bán kính $r$ (đính chính)",
      formula: "E = \\dfrac{\\sigma}{2\\varepsilon_0\\varepsilon}\\left(\\dfrac{1}{\\sqrt{1 + \\dfrac{r^2}{h^2}}} - \\dfrac{1}{\\sqrt{1 + \\dfrac{R^2}{h^2}}}\\right)",
      back: "Đính chính bản PDF: tài liệu gốc bỏ sót khoảng cách $h$ và viết nhầm $r^2/R^2$. Suy từ nguyên lý chồng chất: lấy đĩa đầy bán kính $R$ trừ đi đĩa bán kính $r$ tại cùng khoảng cách $h$.",
      tag: "Chương I · Trường tĩnh điện",
      mastery: 0
    },
    {
      id: "fc-vl2-18",
      parentId: "fc-vl2-18",
      front: "Cường độ điện trường trên đường trung trực của thanh thẳng dài hữu hạn tích điện $q$",
      formula: "E = \\dfrac{q}{4\\pi\\varepsilon_0\\varepsilon h R}",
      back: "$h$ là khoảng cách vuông góc từ điểm xét tới thanh; $R = \\sqrt{h^2 + (L/2)^2}$ là khoảng cách từ điểm xét tới mỗi đầu mút của thanh.",
      tag: "Chương I · Trường tĩnh điện",
      mastery: 0
    },
    {
      id: "fc-vl2-19",
      parentId: "fc-vl2-19",
      front: "Lực tĩnh điện tác dụng lên điện tích $q$ tại tâm nửa vòng xuyến bán kính $R$ mang điện $Q$",
      formula: "F = \\dfrac{|qQ|}{2\\pi^2\\varepsilon_0\\varepsilon R^2}",
      back: "Cường độ điện trường tại tâm nửa vòng dây tròn mảnh bán kính $R$ mang điện $Q$ đều là $E = \\dfrac{|Q|}{2\\pi^2\\varepsilon_0\\varepsilon R^2}$, suy ra $F = |q|E$.",
      tag: "Chương I · Trường tĩnh điện",
      mastery: 0
    },
    {
      id: "fc-vl2-20",
      parentId: "fc-vl2-20",
      front: "Điện thế bên trong và trên bề mặt cầu rỗng bán kính $R$ mang điện đều $q$ (đính chính)",
      formula: "V(r \\le R) = \\dfrac{q}{4\\pi\\varepsilon_0\\varepsilon R}",
      back: "Đính chính bản PDF (tài liệu ghi nhầm $V_M = 0$): do bên trong mặt cầu $E_M = 0$ nên điện thế không đổi và liên tục từ tâm ra tới mặt cầu ($V(\\infty) = 0$). Ở ngoài ($r > R$): $V = \\dfrac{q}{4\\pi\\varepsilon_0\\varepsilon r}$.",
      tag: "Chương I · Trường tĩnh điện",
      mastery: 0
    },
    {
      id: "fc-vl2-21",
      parentId: "fc-vl2-21",
      front: "Hiệu điện thế giữa hai mặt cầu đồng tâm mang điện bằng nhau, trái dấu ($\\pm Q$)",
      formula: "U = V_1 - V_2 = \\dfrac{Q(R_2 - R_1)}{4\\pi\\varepsilon_0\\varepsilon R_1 R_2}",
      back: "$R_1 < R_2$ là bán kính hai mặt cầu. Chia $Q$ cho $U$ thu được ngay công thức điện dung tụ cầu $C = 4\\pi\\varepsilon_0\\varepsilon\\dfrac{R_1 R_2}{R_2 - R_1}$.",
      tag: "Chương I · Trường tĩnh điện",
      mastery: 0
    },
    {
      id: "fc-vl2-22",
      parentId: "fc-vl2-22",
      front: "Lực hút tĩnh điện giữa hai bản tụ điện phẳng",
      formula: "F = \\dfrac{W}{d} = \\dfrac{q^2}{2\\varepsilon_0\\varepsilon S} = \\dfrac{1}{2}qE",
      back: "Hệ số $\\frac{1}{2}$ xuất hiện vì một bản tụ chỉ chịu tác dụng của điện trường do bản kia gây ra ($E_{\\text{1 bản}} = \\dfrac{E}{2} = \\dfrac{\\sigma}{2\\varepsilon_0\\varepsilon}$), không tự tác dụng lực lên chính nó.",
      tag: "Chương II · Vật dẫn – Tụ điện",
      mastery: 0
    },
    {
      id: "fc-vl2-23",
      parentId: "fc-vl2-23",
      front: "Năng lượng điện trường bên trong quả cầu điện môi $\\varepsilon$ tích điện đều $Q$",
      formula: "W_{\\text{trong}} = \\dfrac{Q^2}{40\\pi\\varepsilon_0\\varepsilon R}",
      back: "Tích phân $\\int_0^R \\frac{1}{2}\\varepsilon_0\\varepsilon E^2 (4\\pi r^2\\,dr)$ với $E \\propto r$. Bên ngoài ($r > R$), nếu đặt trong môi trường $\\varepsilon_{\\text{ngoài}}$ thì $W_{\\text{ngoài}} = \\dfrac{Q^2}{8\\pi\\varepsilon_0\\varepsilon_{\\text{ngoài}} R}$.",
      tag: "Chương II · Vật dẫn – Tụ điện",
      mastery: 0
    },
    {
      id: "fc-vl2-24",
      parentId: "fc-vl2-24",
      front: "Điện dung của tụ cầu (hoặc tụ trụ) có một nửa chứa điện môi $\\varepsilon$, nửa kia không chứa",
      formula: "C = \\dfrac{1}{2}C_0(\\varepsilon + 1)",
      back: "Hai nửa tụ có cùng hiệu điện thế $U$ nên mắc **song song**: $C = \\frac{1}{2}C_0 + \\frac{1}{2}\\varepsilon C_0 = \\frac{1}{2}C_0(\\varepsilon + 1)$, với $C_0$ là điện dung khi chưa có điện môi.",
      tag: "Chương II · Vật dẫn – Tụ điện",
      mastery: 0
    },
    {
      id: "fc-vl2-25",
      parentId: "fc-vl2-25",
      front: "Mật độ điện tích liên kết mặt $\\sigma'$ trên bề mặt chất điện môi",
      formula: "\\sigma' = P_n = \\chi\\varepsilon_0 E_n = (\\varepsilon - 1)\\varepsilon_0 E_n",
      back: "$P_n$ và $E_n$ là hình chiếu của $\\vec{P}$ và $\\vec{E}$ lên pháp tuyến ngoài của mặt phân cách. Mặt có $\\vec{E}$ đi ra khỏi điện môi mang điện tích liên kết dương; mặt có $\\vec{E}$ đi vào mang điện tích âm.",
      tag: "Chương III · Điện môi",
      mastery: 0
    },
    {
      id: "fc-vl2-26",
      parentId: "fc-vl2-26",
      front: "Điện dung tụ phẳng khi đặt thêm tấm điện môi song song bề dày $d'$ ($d' < d$)",
      formula: "C' = \\dfrac{\\varepsilon_0\\varepsilon S}{\\varepsilon d + (1 - \\varepsilon)d'} > C",
      back: "Tương đương hai tụ mắc nối tiếp: lớp không khí dày $(d - d')$ và lớp điện môi $\\varepsilon$ dày $d'$. Khi $d' = d$, công thức trở về $C' = \\dfrac{\\varepsilon_0\\varepsilon S}{d}$.",
      tag: "Chương III · Điện môi",
      mastery: 0
    },
    {
      id: "fc-vl2-27",
      parentId: "fc-vl2-27",
      front: "Cảm ứng từ bên trong dây dẫn trụ đặc bán kính $R$ mang dòng điện $I$ phân bố đều ($r < R$)",
      formula: "B = \\dfrac{\\mu_0\\mu I r}{2\\pi R^2} \\quad (r < R)",
      back: "Suy từ định lý Ampere: dòng điện xuyên qua vòng tròn bán kính $r$ là $I\\frac{r^2}{R^2}$. Bên ngoài dây ($r > R$): $B = \\dfrac{\\mu_0\\mu I}{2\\pi r}$.",
      tag: "Chương IV · Từ trường",
      mastery: 0
    },
    {
      id: "fc-vl2-28",
      parentId: "fc-vl2-28",
      front: "Lực Lorentz và bán kính quỹ đạo xoắn ốc khi hạt bay xiên góc $\\alpha$ vào từ trường đều",
      formula: "R = \\dfrac{mv\\sin\\alpha}{|q|B}",
      back: "Chỉ thành phần vận tốc vuông góc từ trường $v_n = v\\sin\\alpha$ gây ra lực Lorentz $F = |q|vB\\sin\\alpha$ đóng vai trò lực hướng tâm. Khi $\\alpha = \\pi/2$: quỹ đạo tròn bán kính $R = \\dfrac{mv}{|q|B}$.",
      tag: "Chương IV · Từ trường",
      mastery: 0
    },
    {
      id: "fc-vl2-29",
      parentId: "fc-vl2-29",
      front: "Bước xoắn ốc $h$ và chu kỳ $T$ của hạt mang điện trong từ trường đều (đính chính)",
      formula: "h = \\dfrac{2\\pi m v \\cos\\alpha}{|q|B}, \\quad T = \\dfrac{2\\pi m}{|q|B} = \\dfrac{h}{v\\cos\\alpha}",
      back: "Đính chính bản PDF: $T$ không phụ thuộc vào tốc độ $v$; phải chia $h$ cho $v\\cos\\alpha$ hoặc chia $2\\pi R$ cho $v\\sin\\alpha$ chứ không phải chia cho $v$.",
      tag: "Chương IV · Từ trường",
      mastery: 0
    },
    {
      id: "fc-vl2-30",
      parentId: "fc-vl2-30",
      front: "Từ thông do dây dẫn thẳng dài mang dòng $I_1$ gửi qua khung chữ nhật $a\\times b$ cách dây đoạn $r$",
      formula: "\\Phi = \\dfrac{\\mu_0\\mu I_1 b}{2\\pi}\\ln\\left(\\dfrac{r + a}{r}\\right)",
      back: "Cạnh dài $b$ đặt song song dây dẫn, hai cạnh song song nằm ở khoảng cách $r$ và $r+a$. Công thức này cũng áp dụng cho thanh dài $a$ quét độ dời $b$ trong từ trường dây thẳng.",
      tag: "Chương IV · Từ trường",
      mastery: 0
    },
    {
      id: "fc-vl2-31",
      parentId: "fc-vl2-31",
      front: "Lực căng dây và lực từ trên nửa vòng tròn dây dẫn trong từ trường đều $\\vec{B}$ (đính chính)",
      formula: "T_{\\text{căng}} = B I R, \\quad F_{\\text{nửa vòng}} = 2 B I R",
      back: "Đính chính bản PDF: tổng lực từ lên **cả vòng tròn kín** trong từ trường đều bằng $0$; lực từ lên **nửa vòng** là $2BIR$; còn $BIR$ chính là **lực căng dây** của vòng dây.",
      tag: "Chương IV · Từ trường",
      mastery: 0
    },
    {
      id: "fc-vl2-32",
      parentId: "fc-vl2-32",
      front: "Suất điện động cảm ứng xuất hiện trên thanh dẫn dài $l$ chuyển động vuông góc từ trường $\\vec{B}$",
      formula: "\\mathcal{E}_c = B l v",
      back: "Trong trường hợp góc hợp bởi $\\vec{v}$ và thanh/từ trường vuông góc nhau. Chiều suất điện động xác định theo quy tắc bàn tay phải hoặc lực Lorentz lên electron tự do.",
      tag: "Chương V · Cảm ứng điện từ",
      mastery: 0
    },
    {
      id: "fc-vl2-33",
      parentId: "fc-vl2-33",
      front: "Quy luật suy giảm dòng điện trong mạch tự cảm khi ngắt nguồn (điện trở toàn mạch $R+r$)",
      formula: "I(t) = I_0 e^{-\\frac{R+r}{L}t}",
      back: "Toàn bộ năng lượng từ trường ban đầu $\\frac{1}{2}LI_0^2$ chuyển hóa hoàn toàn thành nhiệt lượng Joule–Lenz $Q = \\int_0^\\infty (R+r)I^2\\,dt$ trên điện trở của mạch.",
      tag: "Chương V · Cảm ứng điện từ",
      mastery: 0
    },
    {
      id: "fc-vl2-34",
      parentId: "fc-vl2-34",
      front: "Vector mật độ dòng điện dịch $\\vec{j}_d$ trong phương trình Maxwell–Ampère",
      formula: "\\vec{j}_d = \\dfrac{\\partial\\vec{D}}{\\partial t} = \\varepsilon_0\\varepsilon\\dfrac{\\partial\\vec{E}}{\\partial t}",
      back: "Điện trường biến thiên theo thời gian tương đương một dòng điện dịch sinh ra từ trường xoáy: $\\text{rot}\\,\\vec{H} = \\vec{j} + \\dfrac{\\partial\\vec{D}}{\\partial t}$.",
      tag: "Chương VI · Trường điện từ",
      mastery: 0
    },
    {
      id: "fc-vl2-35",
      parentId: "fc-vl2-35",
      front: "Tần số góc riêng mạch $LC$ và hệ số tắt dần mạch $RLC$",
      formula: "\\omega_0 = \\dfrac{1}{\\sqrt{LC}}, \\quad \\beta = \\dfrac{R}{2L}",
      back: "Khi có điện trở $R$ nhỏ, tần số góc dao động tắt dần là $\\omega = \\sqrt{\\omega_0^2 - \\beta^2} = \\sqrt{\\dfrac{1}{LC} - \\left(\\dfrac{R}{2L}\\right)^2}$ và giảm lượng loga $\\delta = \\beta T$.",
      tag: "Chương VII · Dao động điện từ",
      mastery: 0
    },
    {
      id: "fc-vl2-36",
      parentId: "fc-vl2-36",
      front: "Biên độ và độ lệch pha dao động điện từ cưỡng bức (đính chính)",
      formula: "I_0 = \\dfrac{\\xi_0}{\\sqrt{R^2 + \\left(\\Omega L - \\dfrac{1}{\\Omega C}\\right)^2}}, \\quad \\tan\\varphi = \\dfrac{\\Omega L - \\dfrac{1}{\\Omega C}}{R}",
      back: "Đính chính bản PDF: tài liệu gốc ghi nhầm $\\cot\\varphi$! Biểu thức đúng là $\\tan\\varphi = \\dfrac{Z_L - Z_C}{R}$ với phương trình $I = I_0\\cos(\\Omega t - \\varphi)$ (với suất điện động nguồn $\\xi = \\xi_0\\cos(\\Omega t)$).",
      tag: "Chương VII · Dao động điện từ",
      mastery: 0
    }
  ];

  var VL2_EXTRA_QUIZZES = [
    /* --- CHƯƠNG I: TRƯỜNG TĨNH ĐIỆN (qz-vl2-9 -> qz-vl2-17) --- */
    {
      id: "qz-vl2-9",
      tag: "Chương I · Trường tĩnh điện",
      question: "Một đĩa tròn mảnh bán kính $R$ mang điện tích dương phân bố đều với mật độ mặt $\\sigma$ đặt trong môi trường đồng chất $\\varepsilon$. Công thức đúng của cường độ điện trường tại điểm $A$ trên trục đĩa, cách tâm đĩa khoảng $h > 0$ là:",
      options: [
        "$E_A = \\dfrac{\\sigma}{2\\varepsilon_0\\varepsilon}\\left(1 - \\dfrac{1}{\\sqrt{1 + \\dfrac{R^2}{h^2}}}\\right)$",
        "$E_A = \\dfrac{\\sigma}{2\\varepsilon_0\\varepsilon}\\left(1 + \\dfrac{1}{\\sqrt{1 + \\dfrac{R^2}{h^2}}}\\right)$",
        "$E_A = \\dfrac{\\sigma h}{2\\varepsilon_0\\varepsilon\\left(R^2 + h^2\\right)}$",
        "$E_A = \\dfrac{\\sigma}{4\\pi\\varepsilon_0\\varepsilon\\left(R^2 + h^2\\right)}$"
      ],
      answerIndex: 0,
      explanation: "Chia đĩa thành các vành khăn đồng tâm rồi tích phân thu được $E_A = \\dfrac{\\sigma}{2\\varepsilon_0\\varepsilon}\\left(1 - \\dfrac{h}{\\sqrt{R^2+h^2}}\\right) = \\dfrac{\\sigma}{2\\varepsilon_0\\varepsilon}\\left(1 - \\dfrac{1}{\\sqrt{1 + R^2/h^2}}\\right)$. Kiểm tra giới hạn: khi $R \\to \\infty$ (hoặc $h \\to 0^+$), số hạng phân thức tiến về $0$ và $E_A \\to \\dfrac{\\sigma}{2\\varepsilon_0\\varepsilon}$ (mặt phẳng rộng vô hạn)."
    },
    {
      id: "qz-vl2-10",
      tag: "Chương I · Trường tĩnh điện",
      question: "Xét vòng dây tròn mảnh bán kính $R$ tích điện đều $q$ trong môi trường $\\varepsilon$. Cường độ điện trường trên trục vòng dây cách tâm một đoạn $h$ là $E_B = \\dfrac{|q|h}{4\\pi\\varepsilon_0\\varepsilon(R^2+h^2)^{3/2}}$. Khi dịch chuyển điểm xét dọc theo trục ($h > 0$), $E_B$ đạt giá trị cực đại tại:",
      options: [
        "$h = 0$ (tại tâm vòng dây)",
        "$h = R$",
        "$h = \\dfrac{R}{\\sqrt{2}}$",
        "$h = \\sqrt{2}\\,R$"
      ],
      answerIndex: 2,
      explanation: "Tại tâm $h = 0$, tính đối xứng khiến $E_B = 0$; ở rất xa $h \\to \\infty$, $E_B \\to 0$. Khảo sát đạo hàm $\\dfrac{dE_B}{dh} = 0 \\Leftrightarrow (R^2+h^2) - 3h^2 = 0 \\Rightarrow h = \\dfrac{R}{\\sqrt{2}}$."
    },
    {
      id: "qz-vl2-11",
      tag: "Chương I · Trường tĩnh điện",
      question: "So sánh cường độ điện trường bên trong ($r < R$) giữa hai quả cầu bán kính $R$ mang cùng điện tích $q > 0$: quả cầu (1) là **điện môi đặc** tích điện đều theo thể tích và quả cầu (2) là **kim loại đặc** cân bằng tĩnh điện:",
      options: [
        "Cả hai đều có $E_M = \\dfrac{qr}{4\\pi\\varepsilon_0\\varepsilon R^3}$ vì có cùng điện tích $q$",
        "Quả cầu (1) có $E_M = \\dfrac{qr}{4\\pi\\varepsilon_0\\varepsilon R^3}$ (tỷ lệ thuận $r$), còn quả cầu (2) có $E_M = 0$",
        "Quả cầu (1) có $E_M = 0$, còn quả cầu (2) có $E_M = \\dfrac{q}{4\\pi\\varepsilon_0 r^2}$",
        "Cả hai đều có $E_M = 0$ do tính đối xứng cầu"
      ],
      answerIndex: 1,
      explanation: "Theo định lý O-G: với điện môi tích điện đều theo thể tích, điện tích bên trong mặt cầu bán kính $r < R$ là $q(r) = q\\frac{r^3}{R^3}$ nên $E_M = \\dfrac{qr}{4\\pi\\varepsilon_0\\varepsilon R^3}$. Ngược lại, ở vật dẫn kim loại, điện tích tự do dồn hết ra bề mặt ngoài nên điện tích bên trong bằng $0$ và $E_M = 0$."
    },
    {
      id: "qz-vl2-12",
      tag: "Chương I · Trường tĩnh điện",
      question: "Một ống trụ điện môi đặc dài vô hạn bán kính $R$ tích điện đều theo thể tích, mật độ điện dài dọc theo trục là $\\lambda > 0$. Cường độ điện trường tại điểm $M$ nằm **bên trong** trụ cách trục đoạn $r < R$ bằng:",
      options: [
        "$E_M = \\dfrac{\\lambda}{2\\pi\\varepsilon_0\\varepsilon r}$",
        "$E_M = 0$",
        "$E_M = \\dfrac{\\lambda r}{2\\pi\\varepsilon_0\\varepsilon R^2}$",
        "$E_M = \\dfrac{\\lambda r^2}{2\\pi\\varepsilon_0\\varepsilon R^3}$"
      ],
      answerIndex: 2,
      explanation: "Áp dụng định lý O-G cho mặt trụ đồng trục bán kính $r < R$, chiều cao $l$: điện tích bên trong là $q_{\\text{trong}} = (\\lambda l)\\dfrac{\\pi r^2}{\\pi R^2}$. Suy ra $\\varepsilon_0\\varepsilon E_M (2\\pi r l) = \\lambda l\\dfrac{r^2}{R^2} \\Rightarrow E_M = \\dfrac{\\lambda r}{2\\pi\\varepsilon_0\\varepsilon R^2}$. Ở ngoài trụ ($r > R$), $E_N = \\dfrac{\\lambda}{2\\pi\\varepsilon_0\\varepsilon r}$."
    },
    {
      id: "qz-vl2-13",
      tag: "Chương I · Trường tĩnh điện",
      question: "Một đĩa tròn bán kính $R$ bị khoét một lỗ tròn đồng tâm bán kính $r < R$, phần vành còn lại tích điện đều với mật độ mặt $\\sigma$. Công thức ĐÚNG cho cường độ điện trường tại điểm $A$ trên trục đối xứng, cách tâm một khoảng $h > 0$ là:",
      options: [
        "$E = \\dfrac{\\sigma}{2\\varepsilon_0\\varepsilon\\sqrt{1 + \\dfrac{r^2}{R^2}}}$",
        "$E = \\dfrac{\\sigma}{2\\varepsilon_0\\varepsilon}\\left(\\dfrac{1}{\\sqrt{1 + \\dfrac{r^2}{h^2}}} - \\dfrac{1}{\\sqrt{1 + \\dfrac{R^2}{h^2}}}\\right)$",
        "$E = \\dfrac{\\sigma}{2\\varepsilon_0\\varepsilon}\\left(2 - \\dfrac{1}{\\sqrt{1 + \\dfrac{r^2}{h^2}}} - \\dfrac{1}{\\sqrt{1 + \\dfrac{R^2}{h^2}}}\\right)$",
        "$E = \\dfrac{\\sigma}{2\\varepsilon_0\\varepsilon}\\left(1 - \\dfrac{1}{\\sqrt{1 + \\dfrac{r^2}{R^2}}}\\right)$"
      ],
      answerIndex: 1,
      explanation: "Lưu ý đính chính tài liệu PDF: bản PDF trang 3 ghi $E = \\frac{\\sigma}{2\\varepsilon_0\\varepsilon\\sqrt{1+r^2/R^2}}$ bị thiếu hoàn toàn biến $h$ và nhầm bán kính! Theo nguyên lý chồng chất, vành khuyên = đĩa bán kính $R$ trừ đĩa bán kính $r$: $E = E_{\\text{đĩa }R}(h) - E_{\\text{đĩa }r}(h) = \\dfrac{\\sigma}{2\\varepsilon_0\\varepsilon}\\left(\\dfrac{1}{\\sqrt{1+r^2/h^2}} - \\dfrac{1}{\\sqrt{1+R^2/h^2}}\\right)$."
    },
    {
      id: "qz-vl2-14",
      tag: "Chương I · Trường tĩnh điện",
      question: "Một dây dẫn mảnh hình nửa vòng tròn bán kính $R$ mang điện tích $Q$ phân bố đều. Đặt điện tích điểm $q$ tại tâm vòng tròn thì độ lớn lực tĩnh điện tác dụng lên $q$ là:",
      options: [
        "$F = \\dfrac{|qQ|}{4\\pi\\varepsilon_0\\varepsilon R^2}$",
        "$F = \\dfrac{|qQ|}{2\\pi\\varepsilon_0\\varepsilon R^2}$",
        "$F = \\dfrac{|qQ|}{2\\pi^2\\varepsilon_0\\varepsilon R^2}$",
        "$F = \\dfrac{|qQ|}{\\pi^2\\varepsilon_0\\varepsilon R^2}$"
      ],
      answerIndex: 2,
      explanation: "Mỗi phần tử $dQ = \\dfrac{Q}{\\pi}d\\theta$ gây ra điện trường $dE = \\dfrac{Q\\,d\\theta}{4\\pi^2\\varepsilon_0\\varepsilon R^2}$. Chiếu lên phương đối xứng qua tâm và lấy tích phân từ $-\\pi/2$ đến $+\\pi/2$ cho hệ số $\\int_{-\\pi/2}^{\\pi/2}\\cos\\theta\\,d\\theta = 2$, được $E = \\dfrac{|Q|}{2\\pi^2\\varepsilon_0\\varepsilon R^2} \\Rightarrow F = \\dfrac{|qQ|}{2\\pi^2\\varepsilon_0\\varepsilon R^2}$."
    },
    {
      id: "qz-vl2-15",
      tag: "Chương I · Trường tĩnh điện",
      question: "Cho một mặt cầu rỗng bán kính $R$ mang điện tích dương $q$ phân bố đều trên bề mặt (chọn mốc điện thế ở vô cùng: $V(\\infty) = 0$). Kết luận nào sau đây ĐÚNG về cường độ điện trường $E_M$ và điện thế $V_M$ tại điểm $M$ nằm **bên trong** mặt cầu ($r < R$)?",
      options: [
        "$E_M = 0$ và $V_M = 0$",
        "$E_M = 0$ và $V_M = \\dfrac{q}{4\\pi\\varepsilon_0\\varepsilon R}$ (bằng điện thế trên mặt cầu)",
        "$E_M = \\dfrac{q}{4\\pi\\varepsilon_0\\varepsilon R^2}$ và $V_M = \\dfrac{q}{4\\pi\\varepsilon_0\\varepsilon r}$",
        "Điện thế không xác định tại mọi điểm có $r \\le R$"
      ],
      answerIndex: 1,
      explanation: "Lưu ý đính chính tài liệu PDF: bản PDF trang 2 ghi nhầm $V_M = 0$ và cho rằng điện thế không xác định trên mặt cầu. Thực tế vì bên trong $E_M = 0$ nên $dV = -\\vec{E}\\cdot d\\vec{r} = 0$, tức điện thế bên trong là HẰNG SỐ và liên tục qua mặt cầu: $V(r \\le R) = V(R) = \\dfrac{q}{4\\pi\\varepsilon_0\\varepsilon R}$."
    },
    {
      id: "qz-vl2-16",
      tag: "Chương I · Trường tĩnh điện",
      question: "Di chuyển một điện tích điểm $q$ trong điện trường của dây dẫn thẳng dài vô hạn tích điện đều mật độ $\\lambda$ từ điểm $A$ cách dây khoảng $r_A$ tới điểm $B$ cách dây khoảng $r_B$. Công mà lực điện trường thực hiện là:",
      options: [
        "$A_{AB} = q\\dfrac{\\lambda}{2\\pi\\varepsilon_0\\varepsilon}\\ln\\dfrac{r_B}{r_A}$",
        "$A_{AB} = q\\dfrac{\\lambda}{2\\pi\\varepsilon_0\\varepsilon}\\ln\\dfrac{r_A}{r_B}$",
        "$A_{AB} = q\\dfrac{\\lambda}{2\\pi\\varepsilon_0\\varepsilon}\\left(\\dfrac{1}{r_A} - \\dfrac{1}{r_B}\\right)$",
        "$A_{AB} = q\\dfrac{\\lambda}{4\\pi\\varepsilon_0\\varepsilon}(r_B - r_A)$"
      ],
      answerIndex: 0,
      explanation: "Công của lực điện: $A_{AB} = q\\int_{r_A}^{r_B} E\\,dr = q\\int_{r_A}^{r_B}\\dfrac{\\lambda}{2\\pi\\varepsilon_0\\varepsilon r}dr = q\\dfrac{\\lambda}{2\\pi\\varepsilon_0\\varepsilon}\\ln\\dfrac{r_B}{r_A}$. Khi $q$ và $\\lambda$ cùng dấu và đi ra xa ($r_B > r_A$), $A_{AB} > 0$ đúng như trực giác lực đẩy."
    },
    {
      id: "qz-vl2-17",
      tag: "Chương I · Trường tĩnh điện",
      question: "Hai quả cầu nhỏ giống nhau khối lượng riêng $\\rho$, tích điện như nhau, treo bằng hai sợi dây cùng chiều dài. Để góc lệch dây treo trong chất điện môi (hằng số điện môi $\\varepsilon$, khối lượng riêng $\\rho_1$) bằng đúng góc lệch trong không khí, khối lượng riêng $\\rho$ của quả cầu phải bằng $\\rho = \\dfrac{\\varepsilon\\rho_1}{\\varepsilon - 1}$. Điều kiện vật lý nào đã được dùng để suy ra công thức trên?",
      options: [
        "Lực đẩy Coulomb giảm $\\varepsilon$ lần nên trọng lực hiệu dụng (sau khi trừ lực đẩy Ác-si-mét) cũng phải giảm đúng $\\varepsilon$ lần",
        "Lực đẩy Coulomb tăng $\\varepsilon$ lần trong điện môi",
        "Điện tích trên hai quả cầu tự giảm đi $\\varepsilon$ lần khi nhúng vào điện môi",
        "Lực căng dây treo bằng $0$ trong chất điện môi"
      ],
      answerIndex: 0,
      explanation: "Góc lệch $\\alpha$ thỏa $\\tan\\alpha = \\dfrac{F_{\\text{điện}}}{P_{\\text{hiệu dụng}}}$. Trong điện môi, $F' = \\dfrac{F}{\\varepsilon}$ và trọng lực hiệu dụng $P' = P - F_A = (\\rho - \\rho_1)Vg$. Để $\\tan\\alpha' = \\tan\\alpha$ thì $\\dfrac{\\rho - \\rho_1}{\\rho} = \\dfrac{1}{\\varepsilon} \\Rightarrow \\rho = \\dfrac{\\varepsilon\\rho_1}{\\varepsilon - 1}$."
    },

    /* --- CHƯƠNG II: VẬT DẪN – TỤ ĐIỆN (qz-vl2-18 -> qz-vl2-23) --- */
    {
      id: "qz-vl2-18",
      tag: "Chương II · Vật dẫn – Tụ điện",
      question: "Một tụ điện phẳng diện tích bản $S$, khoảng cách $d$, chứa điện môi $\\varepsilon$, tích điện tích $q$ và có cường độ điện trường tổng hợp trong lòng tụ là $E = \\dfrac{\\sigma}{\\varepsilon_0\\varepsilon}$. Lực hút tĩnh điện giữa hai bản tụ bằng:",
      options: [
        "$F = qE = \\dfrac{q^2}{\\varepsilon_0\\varepsilon S}$",
        "$F = \\dfrac{1}{2}qE = \\dfrac{q^2}{2\\varepsilon_0\\varepsilon S} = \\dfrac{W}{d}$",
        "$F = 2qE = \\dfrac{2q^2}{\\varepsilon_0\\varepsilon S}$",
        "$F = \\dfrac{qE}{4\\pi}$"
      ],
      answerIndex: 1,
      explanation: "Bản tụ thứ nhất chỉ chịu tác dụng của điện trường do bản tụ thứ hai gây ra (bằng một nửa điện trường tổng hợp giữa hai bản: $E_1 = \\frac{1}{2}E$). Vì vậy $F = qE_1 = \\frac{1}{2}qE = \\frac{q^2}{2\\varepsilon_0\\varepsilon S} = \\frac{W}{d}$."
    },
    {
      id: "qz-vl2-19",
      tag: "Chương II · Vật dẫn – Tụ điện",
      question: "Hai tụ điện $C_1$ và $C_2$ được ghép nối tiếp rồi mắc vào nguồn có hiệu điện thế $U$. Nhận định nào sau đây ĐÚNG?",
      options: [
        "Điện dung tương đương $C = C_1 + C_2$ và hiệu điện thế trên mỗi tụ bằng nhau",
        "Điện tích trên hai tụ bằng nhau ($Q_1 = Q_2 = Q$) và $\\dfrac{1}{C} = \\dfrac{1}{C_1} + \\dfrac{1}{C_2}$, tụ nào có điện dung nhỏ hơn sẽ chịu hiệu điện thế lớn hơn",
        "Điện dung tương đương lớn hơn từng tụ thành phần",
        "Tụ nào có điện dung lớn hơn tích điện lượng lớn hơn"
      ],
      answerIndex: 1,
      explanation: "Khi ghép nối tiếp (giả sử ban đầu chưa tích điện), bản nối giữa hai tụ bị cô lập nên $Q_1 = Q_2 = Q$. Do $U_i = Q/C_i$ nên hiệu điện thế phân bố tỷ lệ nghịch với điện dung, và $C = \\left(\\frac{1}{C_1} + \\frac{1}{C_2}\\right)^{-1} < \\min(C_1, C_2)$."
    },
    {
      id: "qz-vl2-20",
      tag: "Chương II · Vật dẫn – Tụ điện",
      question: "Một tụ điện trụ hai mặt bán kính $R_1 < R_2$ có hiệu điện thế $U$. Một electron ban đầu đứng yên chuyển động dưới tác dụng của điện trường từ vị trí $r_A$ đến $r_B$ ($r_B > r_A$, lực điện sinh công dương $A > 0$). Biểu thức ĐÚNG của tốc độ electron khi đến $B$ là:",
      options: [
        "$v = \\sqrt{\\dfrac{2eU\\ln(r_A/r_B)}{m\\ln(R_2/R_1)}}$",
        "$v = \\sqrt{\\dfrac{2eU\\ln(r_B/r_A)}{m\\ln(R_2/R_1)}}$",
        "$v = \\sqrt{\\dfrac{eU\\ln(r_B/r_A)}{m\\ln(R_2/R_1)}}$",
        "$v = \\sqrt{\\dfrac{2eU(r_B - r_A)}{m(R_2 - R_1)}}$"
      ],
      answerIndex: 1,
      explanation: "Lưu ý đính chính tài liệu PDF: bản PDF trang 3 viết $\\sqrt{\\frac{2eU\\ln(r_A/r_B)}{m\\ln(R_2/R_1)}}$ nhưng vì giả thiết $r_B > r_A$ nên $\\ln(r_A/r_B) < 0$, làm biểu thức dưới căn bị ÂM! Định lý động năng dùng độ lớn công dương $\\frac{1}{2}mv^2 = |A| = \\dfrac{eU\\ln(r_B/r_A)}{\\ln(R_2/R_1)}$ (khi mặt ngoài mang điện dương hút electron ra xa)."
    },
    {
      id: "qz-vl2-21",
      tag: "Chương II · Vật dẫn – Tụ điện",
      question: "Trong tụ điện cầu bán kính hai mặt $R_1 < R_2$ có hiệu điện thế $U$, độ lớn công mà lực điện thực hiện lên electron khi electron đi giữa hai điểm cách tâm $r_A$ và $r_B$ là:",
      options: [
        "$|A| = \\dfrac{e U R_1 R_2 |r_B - r_A|}{(R_2 - R_1) r_A r_B}$",
        "$|A| = \\dfrac{e U |r_B - r_A|}{R_2 - R_1}$",
        "$|A| = \\dfrac{e U (R_2 - R_1)|r_B - r_A|}{R_1 R_2}$",
        "$|A| = \\dfrac{e U r_A r_B}{(R_2 - R_1)|r_B - r_A|}$"
      ],
      answerIndex: 0,
      explanation: "Do $U = \\dfrac{q(R_2 - R_1)}{4\\pi\\varepsilon_0\\varepsilon R_1 R_2}$ nên hiệu điện thế giữa $r_A$ và $r_B$ là $|\\Delta V| = \\dfrac{q}{4\\pi\\varepsilon_0\\varepsilon}\\left|\\frac{1}{r_A} - \\frac{1}{r_B}\\right| = \\dfrac{U R_1 R_2 |r_B - r_A|}{(R_2 - R_1)r_A r_B}$. Nhân với $e$ thu được công $|A| = e|\\Delta V|$."
    },
    {
      id: "qz-vl2-22",
      tag: "Chương II · Vật dẫn – Tụ điện",
      question: "Một quả cầu điện môi bán kính $R$, hằng số điện môi $\\varepsilon$, tích điện đều $Q$ theo thể tích và **đặt trong chân không**. Năng lượng điện trường bên trong quả cầu ($W_{\\text{trong}}$) và bên ngoài quả cầu ($W_{\\text{ngoài}}$) lần lượt bằng:",
      options: [
        "$W_{\\text{trong}} = \\dfrac{Q^2}{40\\pi\\varepsilon_0\\varepsilon R}$ và $W_{\\text{ngoài}} = \\dfrac{Q^2}{8\\pi\\varepsilon_0\\varepsilon R}$",
        "$W_{\\text{trong}} = \\dfrac{Q^2}{40\\pi\\varepsilon_0\\varepsilon R}$ và $W_{\\text{ngoài}} = \\dfrac{Q^2}{8\\pi\\varepsilon_0 R}$",
        "$W_{\\text{trong}} = \\dfrac{Q^2}{8\\pi\\varepsilon_0\\varepsilon R}$ và $W_{\\text{ngoài}} = \\dfrac{Q^2}{40\\pi\\varepsilon_0 R}$",
        "$W_{\\text{trong}} = 0$ và $W_{\\text{ngoài}} = \\dfrac{Q^2}{8\\pi\\varepsilon_0 R}$"
      ],
      answerIndex: 1,
      explanation: "Lưu ý đính chính tài liệu PDF: bản PDF trang 4 viết $\\varepsilon$ ở mẫu của $W_{\\text{ngoài}}$ chỉ đúng nếu toàn bộ không gian bên ngoài cũng chứa chất điện môi $\\varepsilon$. Nếu quả cầu đặt trong **chân không** ($\\varepsilon_{\\text{ngoài}} = 1$) thì tích phân $\\int_R^\\infty \\frac{1}{2}\\varepsilon_0 E^2 (4\\pi r^2 dr)$ cho $W_{\\text{ngoài}} = \\dfrac{Q^2}{8\\pi\\varepsilon_0 R}$."
    },
    {
      id: "qz-vl2-23",
      tag: "Chương II · Vật dẫn – Tụ điện",
      question: "Một tụ điện trụ (hoặc tụ cầu) có điện dung ban đầu khi chưa có điện môi là $C_0$. Nếu lấp đầy đúng một nửa thể tích giữa hai bản (chia đôi theo đường sinh của trụ hoặc đường kính mặt cầu) bằng điện môi có hằng số $\\varepsilon$, nửa còn lại vẫn là chân không thì điện dung mới bằng:",
      options: [
        "$C = \\dfrac{2\\varepsilon}{\\varepsilon + 1} C_0$",
        "$C = \\dfrac{1}{2} C_0 (\\varepsilon + 1)$",
        "$C = \\varepsilon C_0$",
        "$C = \\dfrac{1}{2} C_0 (\\varepsilon - 1)$"
      ],
      answerIndex: 1,
      explanation: "Hai nửa đều tiếp xúc trực tiếp với cả hai bản tụ nên có cùng hiệu điện thế $U$ — tức là ghép **song song** hai tụ có điện dung $C_1 = \\frac{1}{2}C_0$ và $C_2 = \\frac{1}{2}\\varepsilon C_0$. Do đó $C = C_1 + C_2 = \\frac{1}{2}C_0(\\varepsilon + 1)$."
    },

    /* --- CHƯƠNG III: ĐIỆN MÔI (qz-vl2-24 -> qz-vl2-27) --- */
    {
      id: "qz-vl2-24",
      tag: "Chương III · Điện môi",
      question: "Trong chất điện môi đồng chất đẳng hướng có hệ số phân cực điện môi $\\chi$ và hằng số điện môi $\\varepsilon$, mối liên hệ chuẩn giữa $\\vec{D}$, $\\vec{E}$ và vector phân cực $\\vec{P}$ là:",
      options: [
        "$\\vec{P} = \\chi\\varepsilon_0\\vec{E},\\quad \\vec{D} = \\varepsilon_0\\vec{E} + \\vec{P},\\quad \\varepsilon = 1 + \\chi$",
        "$\\vec{P} = \\varepsilon\\varepsilon_0\\vec{E},\\quad \\vec{D} = \\varepsilon_0\\vec{E} - \\vec{P},\\quad \\varepsilon = \\chi - 1$",
        "$\\vec{P} = \\chi\\vec{E},\\quad \\vec{D} = \\vec{E} + \\vec{P},\\quad \\varepsilon = 1 + \\chi$",
        "$\\vec{P} = (\\varepsilon + 1)\\varepsilon_0\\vec{E},\\quad \\vec{D} = \\varepsilon_0\\vec{E} + \\vec{P}$"
      ],
      answerIndex: 0,
      explanation: "Từ $\\vec{P} = \\chi\\varepsilon_0\\vec{E}$ và $\\vec{D} = \\varepsilon_0\\vec{E} + \\vec{P} = (1+\\chi)\\varepsilon_0\\vec{E} = \\varepsilon\\varepsilon_0\\vec{E}$, ta luôn có $\\varepsilon = 1 + \\chi > 1$ trong điện môi ($\\chi > 0$)."
    },
    {
      id: "qz-vl2-25",
      tag: "Chương III · Điện môi",
      question: "Đặt một tấm điện môi đồng chất có hằng số điện môi $\\varepsilon$ vào điện trường đều vuông góc với mặt tấm, hiệu điện thế giữa hai mặt tấm dày $d$ là $U$. Mật độ điện tích liên kết mặt $\\sigma'$ xuất hiện trên mặt điện môi nơi đường sức $\\vec{E}$ đi ra khỏi điện môi là:",
      options: [
        "$\\sigma' = \\varepsilon\\varepsilon_0\\dfrac{U}{d}$",
        "$\\sigma' = (\\varepsilon - 1)\\varepsilon_0\\dfrac{U}{d}$",
        "$\\sigma' = \\dfrac{\\varepsilon_0}{\\varepsilon - 1}\\dfrac{U}{d}$",
        "$\\sigma' = -(\\varepsilon + 1)\\varepsilon_0\\dfrac{U}{d}$"
      ],
      answerIndex: 1,
      explanation: "Mật độ điện tích liên kết mặt bằng hình chiếu vector phân cực lên pháp tuyến ngoài: $\\sigma' = P_n = \\chi\\varepsilon_0 E_n = (\\varepsilon - 1)\\varepsilon_0 E = (\\varepsilon - 1)\\varepsilon_0\\dfrac{U}{d}$. Nơi $\\vec{E}$ đi ra ($E_n > 0$) mang điện liên kết dương ($\\sigma' > 0$)."
    },
    {
      id: "qz-vl2-26",
      tag: "Chương III · Điện môi",
      question: "Một tụ điện phẳng không khí có điện tích bản cực $S$, khoảng cách hai bản là $d$, điện dung ban đầu $C = \\dfrac{\\varepsilon_0 S}{d}$. Đưa vào giữa hai bản một tấm điện môi phẳng song song dày $d'$ ($d' < d$) có hằng số điện môi $\\varepsilon$. Điện dung $C'$ của tụ lúc này bằng:",
      options: [
        "$C' = \\dfrac{\\varepsilon_0\\varepsilon S}{d - d'}$",
        "$C' = \\dfrac{\\varepsilon_0\\varepsilon S}{\\varepsilon d + (1 - \\varepsilon)d'}$",
        "$C' = \\dfrac{\\varepsilon_0 S}{d + \\varepsilon d'}$",
        "$C' = \\dfrac{\\varepsilon_0\\varepsilon S}{d'}$"
      ],
      answerIndex: 1,
      explanation: "Hệ tương đương hai tụ mắc nối tiếp: phần không khí dày $d - d'$ có $C_1 = \\frac{\\varepsilon_0 S}{d - d'}$ và phần điện môi dày $d'$ có $C_2 = \\frac{\\varepsilon_0\\varepsilon S}{d'}$. Do đó $\\frac{1}{C'} = \\frac{d-d'}{\\varepsilon_0 S} + \\frac{d'}{\\varepsilon_0\\varepsilon S} = \\frac{\\varepsilon(d-d') + d'}{\\varepsilon_0\\varepsilon S} \\Rightarrow C' = \\dfrac{\\varepsilon_0\\varepsilon S}{\\varepsilon d + (1 - \\varepsilon)d'} > C$."
    },
    {
      id: "qz-vl2-27",
      tag: "Chương III · Điện môi",
      question: "Định lý Ostrogradsky–Gauss đối với điện trường trong chất điện môi được phát biểu dưới dạng tích phân là:",
      options: [
        "$\\oint_{(S)} \\vec{E}\\cdot d\\vec{S} = \\sum q_{\\text{tự do}}$",
        "$\\oint_{(S)} \\vec{D}\\cdot d\\vec{S} = \\sum q_{\\text{tự do}}$",
        "$\\oint_{(S)} \\vec{P}\\cdot d\\vec{S} = \\sum q_{\\text{tự do}}$",
        "$\\oint_{(S)} \\vec{D}\\cdot d\\vec{S} = 0$"
      ],
      answerIndex: 1,
      explanation: "Khi viết bằng vector điện cảm $\\vec{D} = \\varepsilon_0\\vec{E} + \\vec{P}$, ảnh hưởng của các điện tích liên kết đã được gộp vào $\\vec{P}$, nên thông lượng của $\\vec{D}$ qua mặt kín $(S)$ chỉ phụ thuộc vào tổng đại số các **điện tích tự do** nằm bên trong $(S)$."
    },

    /* --- CHƯƠNG IV: TỪ TRƯỜNG (qz-vl2-28 -> qz-vl2-34) --- */
    {
      id: "qz-vl2-28",
      tag: "Chương IV · Từ trường",
      question: "Một dây dẫn trụ đặc dài vô hạn bán kính $R$, độ từ thẩm $\\mu$, mang dòng điện $I$ phân bố đều trên tiết diện ngang. Cảm ứng từ tại điểm $M$ nằm **bên trong** dây ($r < R$) và điểm $N$ **bên ngoài** dây ($r > R$) lần lượt bằng:",
      options: [
        "$B_M = \\dfrac{\\mu_0\\mu I r}{2\\pi R^2}$ và $B_N = \\dfrac{\\mu_0\\mu I}{2\\pi r}$",
        "$B_M = 0$ và $B_N = \\dfrac{\\mu_0\\mu I}{2\\pi r}$",
        "$B_M = \\dfrac{\\mu_0\\mu I}{2\\pi r}$ và $B_N = \\dfrac{\\mu_0\\mu I r}{2\\pi R^2}$",
        "$B_M = \\dfrac{\\mu_0\\mu I r^2}{2\\pi R^3}$ và $B_N = \\dfrac{\\mu_0\\mu I}{2\\pi r^2}$"
      ],
      answerIndex: 0,
      explanation: "Lưu ý đính chính tài liệu PDF: trang 6 viết nhầm ký hiệu $B_A$ ở cả hai mục; mục ngoài dây ($r_B > R$) đúng ký hiệu là $B_B$. Theo định lý Ampere, bên trong ($r < R$) dòng bao quanh tỷ lệ $(r/R)^2$ nên $B_M = \\dfrac{\\mu_0\\mu I r}{2\\pi R^2}$ (tăng tuyến tính theo $r$); bên ngoài ($r > R$), cả dòng $I$ đi qua vòng Ampere nên $B_N = \\dfrac{\\mu_0\\mu I}{2\\pi r}$."
    },
    {
      id: "qz-vl2-29",
      tag: "Chương IV · Từ trường",
      question: "So sánh cảm ứng từ gây bởi **nửa vòng dây tròn** bán kính $R$ mang dòng $I$ với cả vòng dây tròn mang cùng dòng $I$:",
      options: [
        "Ở mọi điểm trên trục vòng dây (kể cả khi $h \\neq 0$), độ lớn vector cảm ứng từ tổng hợp của nửa vòng luôn đúng bằng một nửa của cả vòng",
        "Tại tâm vòng dây ($h = 0$), $B_{\\text{nửa vòng}} = \\dfrac{\\mu_0\\mu I}{4R} = \\dfrac{1}{2}B_{\\text{cả vòng}}$; còn trên trục ($h \\neq 0$) thì $\\dfrac{\\mu_0\\mu I R^2}{4(R^2+h^2)^{3/2}}$ chỉ là thành phần dọc trục $B'_z$",
        "Tại tâm vòng dây ($h = 0$), $B_{\\text{nửa vòng}} = 0$",
        "Nửa vòng dây tạo cảm ứng từ lớn gấp đôi cả vòng dây"
      ],
      answerIndex: 1,
      explanation: "Lưu ý đính chính tài liệu PDF: bản PDF trang 5 ghi tổng quát $B' = \\frac{1}{2}B$ trên trục ($h \\neq 0$) là chưa chặt chẽ! Khi $h \\neq 0$, nửa vòng dây mất đối xứng qua trục nên các thành phần vuông góc trục không tự triệt tiêu nhau ($B'_\\perp \\neq 0$); do đó $\\frac{\\mu_0\\mu IR^2}{4(R^2+h^2)^{3/2}}$ chỉ là thành phần dọc trục $B'_z$, còn tại tâm $h=0$ thì đúng $B' = \\frac{1}{2}B = \\frac{\\mu_0\\mu I}{4R}$."
    },
    {
      id: "qz-vl2-30",
      tag: "Chương IV · Từ trường",
      question: "Một hạt điện tích $q$, khối lượng $m$ bay vào vùng từ trường đều $\\vec{B}$ với tốc độ $v$, hợp với $\\vec{B}$ góc nhọn $\\alpha$ ($0 < \\alpha < 90^\\circ$). Quỹ đạo của hạt có dạng đường xoắn ốc với bán kính vòng xoắn $R$ và bước xoắn $h$ bằng:",
      options: [
        "$R = \\dfrac{mv}{|q|B}$ và $h = \\dfrac{2\\pi mv}{|q|B}$",
        "$R = \\dfrac{mv\\sin\\alpha}{|q|B}$ và $h = \\dfrac{2\\pi mv\\cos\\alpha}{|q|B}$",
        "$R = \\dfrac{mv\\cos\\alpha}{|q|B}$ và $h = \\dfrac{2\\pi mv\\sin\\alpha}{|q|B}$",
        "$R = \\dfrac{qB}{mv\\sin\\alpha}$ và $h = \\dfrac{2\\pi R}{\\tan\\alpha}$"
      ],
      answerIndex: 1,
      explanation: "Phân tích vận tốc thành hai thành phần: $v_\\perp = v\\sin\\alpha$ quay tròn đều tạo bán kính $R = \\dfrac{mv\\sin\\alpha}{|q|B}$ với chu kỳ $T = \\dfrac{2\\pi m}{|q|B}$; $v_\\parallel = v\\cos\\alpha$ chuyển động thẳng đều dọc theo $\\vec{B}$ tạo bước xoắn $h = v_\\parallel T = \\dfrac{2\\pi mv\\cos\\alpha}{|q|B}$."
    },
    {
      id: "qz-vl2-31",
      tag: "Chương IV · Từ trường",
      question: "Đối với hạt mang điện chuyển động xoắn ốc (góc bay $\\alpha \\neq \\pi/2$) trong từ trường đều $\\vec{B}$, công thức ĐÚNG cho chu kỳ quay $T$ của hạt là:",
      options: [
        "$T = \\dfrac{h}{v} = \\dfrac{2\\pi R}{v}$",
        "$T = \\dfrac{2\\pi m}{|q|B} = \\dfrac{h}{v\\cos\\alpha} = \\dfrac{2\\pi R}{v\\sin\\alpha}$",
        "$T = \\dfrac{2\\pi m v}{|q|B}$",
        "$T = \\dfrac{|q|B}{2\\pi m}$"
      ],
      answerIndex: 1,
      explanation: "Lưu ý đính chính tài liệu PDF: bản PDF trang 6 ghi $T = h/v$ và $T = 2\\pi R/v$ là SAI khi $\\alpha \\neq \\pi/2$! Hạt quay một vòng hết quãng đường tròn $2\\pi R$ với tốc độ tiếp tuyến $v\\sin\\alpha$ và tiến dọc trục đoạn $h$ với tốc độ $v\\cos\\alpha$, nên $T = \\dfrac{2\\pi R}{v\\sin\\alpha} = \\dfrac{h}{v\\cos\\alpha} = \\dfrac{2\\pi m}{|q|B}$ (không phụ thuộc $v$)."
    },
    {
      id: "qz-vl2-32",
      tag: "Chương IV · Từ trường",
      question: "Cho một electron bay với vận tốc $\\vec{v}$ đồng thời đi qua vùng không gian có điện trường đều $\\vec{E}$ và từ trường đều $\\vec{B}$ vuông góc với $\\vec{v}$ và vuông góc với nhau. Để electron chuyển động thẳng **không bị lệch** khỏi quỹ đạo ban đầu, cảm ứng từ $B$ phải thỏa mãn:",
      options: [
        "$B = E \\cdot v$",
        "$B = \\dfrac{v}{E}$",
        "$B = \\dfrac{E}{v}$",
        "$B = \\dfrac{eE}{mv}$"
      ],
      answerIndex: 2,
      explanation: "Để hạt không lệch quỹ đạo, lực điện và lực Lorentz phải cân bằng về độ lớn và ngược chiều: $|q|E = |q|vB \\Rightarrow B = \\dfrac{E}{v}$ (nguyên lý bộ lọc vận tốc)."
    },
    {
      id: "qz-vl2-33",
      tag: "Chương IV · Từ trường",
      question: "Một khung dây chữ nhật kích thước $a\\times b$ mang dòng $I_2$ đặt đồng phẳng với dây thẳng dài mang dòng $I_1$, cạnh gần dài $b$ song song và cách dây đoạn $r$. Công thức $A = \\dfrac{\\mu_0\\mu I_1 I_2 b}{\\pi}\\ln\\left(\\dfrac{r+a}{r}\\right)$ cho biết công của lực từ khi thực hiện thao tác nào?",
      options: [
        "Quay khung dây một góc $90^\\circ$ ra khỏi mặt phẳng ban đầu",
        "Quay khung dây một góc $180^\\circ$ quanh trục đối xứng song song với dây dẫn thẳng",
        "Tịnh tiến khung dây song song với dây dẫn một đoạn $b$",
        "Quay khung dây một góc bất kỳ trong mặt phẳng chứa dây dẫn"
      ],
      answerIndex: 1,
      explanation: "Lưu ý đính chính tài liệu PDF: trang 6 ghi chung là 'khi cho khung dây quay' mà thiếu điều kiện góc quay! Từ thông ban đầu là $\\Phi_1 = \\frac{\\mu_0\\mu I_1 b}{2\\pi}\\ln\\frac{r+a}{r}$. Chỉ khi quay **đúng $180^\\circ$** quanh trục đối xứng song song dây (sao cho khoảng cách hai cạnh vẫn là $r$ và $r+a$ nhưng pháp tuyến đảo ngược $\\Phi_2 = -\\Phi_1$), độ biến thiên từ thông mới có độ lớn $|\\Delta\\Phi| = 2\\Phi_1$ dẫn tới kết quả gấp đôi trên."
    },
    {
      id: "qz-vl2-34",
      tag: "Chương IV · Từ trường",
      question: "Đặt một vòng dây tròn bán kính $R$ mang dòng điện $I$ trong một từ trường đều $\\vec{B}$ vuông góc với mặt phẳng vòng dây. Khẳng định nào sau đây ĐÚNG về lực từ tác dụng lên vòng dây?",
      options: [
        "Tổng hợp lực từ tác dụng lên cả vòng tròn bằng $F = BIR = \\dfrac{BIl}{\\pi}$ (với $l = \\pi R$)",
        "Tổng hợp lực từ tác dụng lên cả vòng tròn bằng $0$; độ lớn hợp lực từ tác dụng lên **nửa vòng** là $2BIR$, còn $T = BIR$ là **lực căng dây** của vòng tròn",
        "Tổng hợp lực từ tác dụng lên cả vòng tròn bằng $2\\pi BIR$",
        "Lực căng trên dây dẫn tròn bằng $0$"
      ],
      answerIndex: 1,
      explanation: "Lưu ý đính chính tài liệu PDF: trang 6 ghi lực từ lên vòng xuyến là $F = BIR = \\frac{BIl}{\\pi}$ với $l = \\pi R$ là sai nặng! (1) Chu vi cả vòng là $2\\pi R$; (2) Trong từ trường đều, tổng lực từ lên MỌI mạch kín luôn bằng $0$; (3) Lực từ lên nửa vòng có độ dài chiếu thẳng $2R$ là $F_{\\text{nửa vòng}} = I(2R)B = 2BIR$; (4) Xét cân bằng nửa vòng chịu $2T = 2BIR$ suy ra **lực căng dây** là $T = BIR$."
    },

    /* --- CHƯƠNG V: CẢM ỨNG ĐIỆN TỪ (qz-vl2-35 -> qz-vl2-38) --- */
    {
      id: "qz-vl2-35",
      tag: "Chương V · Cảm ứng điện từ",
      question: "Một khung dây gồm $N$ vòng, diện tích mỗi vòng $S$, quay đều với tốc độ góc $\\omega$ trong từ trường đều $B$ sao cho từ thông biến thiên theo quy luật $\\Phi = NBS\\cos(\\omega t)$. Biểu thức ĐÚNG của suất điện động cảm ứng $\\mathcal{E}_c$ theo định luật Faraday là:",
      options: [
        "$\\mathcal{E}_c = -NBS\\omega\\sin(\\omega t) = NBS\\omega\\cos\\left(\\omega t + \\dfrac{\\pi}{2}\\right)$",
        "$\\mathcal{E}_c = NBS\\omega\\sin(\\omega t) = NBS\\omega\\cos\\left(\\omega t - \\dfrac{\\pi}{2}\\right)$",
        "$\\mathcal{E}_c = NBS\\sin(\\omega t)$",
        "$\\mathcal{E}_c = -NBS\\omega\\cos(\\omega t)$"
      ],
      answerIndex: 1,
      explanation: "Lưu ý đính chính tài liệu PDF: bản PDF trang 7 lấy đạo hàm $\\frac{d}{dt}(\\cos\\omega t)$ bị sai dấu và thiếu số vòng $N$! Vì $\\frac{d}{dt}[\\cos(\\omega t)] = -\\omega\\sin(\\omega t)$, nên $\\mathcal{E}_c = -\\dfrac{d\\Phi}{dt} = +NBS\\omega\\sin(\\omega t) = NBS\\omega\\cos\\left(\\omega t - \\dfrac{\\pi}{2}\\right)$ (chậm pha $\\pi/2$ so với từ thông)."
    },
    {
      id: "qz-vl2-36",
      tag: "Chương V · Cảm ứng điện từ",
      question: "Một thanh kim loại thẳng dài $l$ chuyển động tịnh tiến với tốc độ $v$ trong mặt phẳng vuông góc với các đường sức từ trường đều $B$, phương chuyển động vuông góc với thanh. Suất điện động cảm ứng xuất hiện ở hai đầu thanh là:",
      options: [
        "$\\mathcal{E}_c = \\dfrac{1}{2}Blv$",
        "$\\mathcal{E}_c = Blv$",
        "$\\mathcal{E}_c = \\dfrac{Bl}{v}$",
        "$\\mathcal{E}_c = Blv^2$"
      ],
      answerIndex: 1,
      explanation: "Trong thời gian $dt$, thanh quét được diện tích $dS = l\\cdot v\\,dt$, từ thông quét qua $d\\Phi = B\\,dS = Blv\\,dt$. Suy ra $|\\mathcal{E}_c| = \\dfrac{d\\Phi}{dt} = Blv$."
    },
    {
      id: "qz-vl2-37",
      tag: "Chương V · Cảm ứng điện từ",
      question: "Một mạch kín gồm cuộn dây độ tự cảm $L$, điện trở trong $r$ và điện trở ngoài $R$ đang có dòng điện ổn định $I_0$ chạy qua. Sau khi ngắt nguồn (khép kín mạch $L - R - r$), dòng điện giảm theo quy luật $I(t) = I_0 e^{-\\frac{R+r}{L}t}$. Toàn bộ nhiệt lượng tỏa ra trên điện trở $R + r$ từ $t = 0$ đến $t \\to \\infty$ bằng:",
      options: [
        "$Q = L I_0^2$",
        "$Q = \\dfrac{1}{2} L I_0^2$",
        "$Q = \\dfrac{1}{2} (R + r) I_0^2$",
        "$Q = \\dfrac{L I_0^2}{2(R+r)}$"
      ],
      answerIndex: 1,
      explanation: "Tính tích phân $Q = \\int_0^\\infty (R+r)I_0^2 e^{-2\\frac{R+r}{L}t}dt = (R+r)I_0^2\\cdot\\dfrac{L}{2(R+r)} = \\dfrac{1}{2}LI_0^2$. Kết quả phù hợp hoàn toàn với định luật bảo toàn năng lượng: toàn bộ năng lượng từ trường tích trữ trong cuộn dây đã tỏa hết thành nhiệt."
    },
    {
      id: "qz-vl2-38",
      tag: "Chương V · Cảm ứng điện từ",
      question: "Trong một vùng không gian có từ trường bất kỳ (cảm ứng từ $\\vec{B}$, cường độ từ trường $\\vec{H}$), mật độ năng lượng từ trường $w_m$ và năng lượng từ trường toàn phần $W_m$ trong thể tích $V$ được tính bằng:",
      options: [
        "$w_m = \\dfrac{B^2}{2\\mu_0\\mu},\\quad W_m = \\dfrac{1}{2}\\int_V \\vec{B}\\cdot\\vec{H}\\,dV$",
        "$w_m = \\dfrac{1}{2}\\mu_0\\mu B^2,\\quad W_m = \\int_V \\vec{B}\\cdot\\vec{H}\\,dV$",
        "$w_m = \\dfrac{B^2}{\\mu_0\\mu},\\quad W_m = \\dfrac{1}{2}LI$",
        "$w_m = \\dfrac{H^2}{2\\mu_0\\mu},\\quad W_m = \\int_V B\\,dV$"
      ],
      answerIndex: 0,
      explanation: "Vì $\\vec{B} = \\mu_0\\mu\\vec{H}$ nên $w_m = \\dfrac{1}{2}\\vec{B}\\cdot\\vec{H} = \\dfrac{1}{2}\\mu_0\\mu H^2 = \\dfrac{B^2}{2\\mu_0\\mu}$, và tích phân trên toàn thể tích cho $W_m = \\int_V w_m\\,dV = \\dfrac{1}{2}\\int_V \\vec{B}\\cdot\\vec{H}\\,dV$."
    },

    /* --- CHƯƠNG VI: TRƯỜNG ĐIỆN TỪ (qz-vl2-39 -> qz-vl2-42) --- */
    {
      id: "qz-vl2-39",
      tag: "Chương VI · Trường điện từ",
      question: "Phương trình Maxwell–Faraday ở dạng vi phân $\\text{rot}\\,\\vec{E} = -\\dfrac{\\partial\\vec{B}}{\\partial t}$ (hay $\\oint_{(C)}\\vec{E}\\cdot d\\vec{l} = -\\dfrac{d}{dt}\\int_S\\vec{B}\\cdot d\\vec{S}$) biểu diễn nội dung vật lý cốt lõi nào?",
      options: [
        "Mọi điện trường đều là trường thế có lưu số dọc đường cong kín bằng $0$",
        "Từ trường biến thiên theo thời gian sinh ra điện trường xoáy (điện trường cảm ứng có đường sức khép kín)",
        "Điện trường tĩnh sinh ra đơn cực từ",
        "Đường sức từ luôn xuất phát từ điện tích dương"
      ],
      answerIndex: 1,
      explanation: "Khác với điện trường tĩnh ($\\text{rot}\\,\\vec{E} = 0$), khi $\\dfrac{\\partial\\vec{B}}{\\partial t} \\neq 0$ thì $\\text{rot}\\,\\vec{E} \\neq 0$, chứng tỏ từ trường biến thiên sinh ra điện trường xoáy có đường sức khép kín."
    },
    {
      id: "qz-vl2-40",
      tag: "Chương VI · Trường điện từ",
      question: "Trong phương trình Maxwell–Ampère $\\text{rot}\\,\\vec{H} = \\vec{j} + \\dfrac{\\partial\\vec{D}}{\\partial t}$, số hạng $\\vec{j}_d = \\dfrac{\\partial\\vec{D}}{\\partial t} = \\varepsilon_0\\varepsilon\\dfrac{\\partial\\vec{E}}{\\partial t}$ được Maxwell đưa thêm vào đại diện cho đại lượng nào?",
      options: [
        "Mật độ dòng điện dẫn gây tỏa nhiệt Joule",
        "Mật độ dòng điện dịch — thể hiện điện trường biến thiên theo thời gian cũng sinh ra từ trường xoáy",
        "Mật độ dòng điện đối lưu của điện tích đứng yên",
        "Mật độ năng lượng từ trường tức thời"
      ],
      answerIndex: 1,
      explanation: "Việc Maxwell bổ sung dòng điện dịch $\\vec{j}_d = \\dfrac{\\partial\\vec{D}}{\\partial t}$ đảm bảo phương trình liên tục dòng điện luôn đúng ngay cả giữa hai bản tụ điện đang nạp/phóng và chứng minh điện trường biến thiên sinh ra từ trường."
    },
    {
      id: "qz-vl2-41",
      tag: "Chương VI · Trường điện từ",
      question: "Trong một môi trường vừa có điện dẫn suất $\\sigma$ vừa có hằng số điện môi $\\varepsilon$, vector mật độ dòng điện toàn phần $\\vec{j}_{\\text{tp}}$ và dòng điện dịch $I_d$ qua mặt bản tụ phẳng diện tích $S$ lần lượt được viết chuẩn xác là:",
      options: [
        "$\\vec{j}_{\\text{tp}} = \\sigma\\vec{E} + \\varepsilon_0\\varepsilon\\dfrac{\\partial\\vec{E}}{\\partial t}$ và $I_d = j_d S$ (hay $\\int_S \\vec{j}_d\\cdot d\\vec{S}$)",
        "$\\vec{j}_{\\text{tp}} = \\sigma\\vec{E} - \\varepsilon_0\\varepsilon\\dfrac{\\partial\\vec{E}}{\\partial t}$ và $I_d = \\vec{j}_d \\cdot S$",
        "$\\vec{j}_{\\text{tp}} = \\varepsilon_0\\varepsilon\\vec{E}$ và $I_d = j S$",
        "$\\vec{j}_{\\text{tp}} = \\sigma\\vec{B} + \\mu_0\\mu\\dfrac{\\partial\\vec{H}}{\\partial t}$"
      ],
      answerIndex: 0,
      explanation: "Lưu ý đính chính tài liệu PDF: bản PDF trang 8 gõ nhầm tiêu đề mục 3 thành 'dòng điện tích' thay vì 'dòng điện dịch', và ở mục 2 viết $I_d = \\vec{j}_d\\cdot S$ trộn ký hiệu vector với diện tích vô hướng. Dạng chuẩn là $\\vec{j}_{\\text{tp}} = \\vec{j} + \\vec{j}_d = \\sigma\\vec{E} + \\varepsilon_0\\varepsilon\\dfrac{\\partial\\vec{E}}{\\partial t}$ và $I_d = j_d S$."
    },
    {
      id: "qz-vl2-42",
      tag: "Chương VI · Trường điện từ",
      question: "Mật độ năng lượng $w$ tại một điểm trong trường điện từ trong môi trường đồng chất, đẳng hướng ($\\varepsilon, \\mu$) bằng:",
      options: [
        "$w = \\dfrac{1}{2}\\left(\\varepsilon_0\\varepsilon E^2 + \\mu_0\\mu H^2\\right) = \\dfrac{1}{2}\\left(\\vec{D}\\cdot\\vec{E} + \\vec{B}\\cdot\\vec{H}\\right)$",
        "$w = \\varepsilon_0\\varepsilon E^2 + \\mu_0\\mu H^2$",
        "$w = \\dfrac{1}{2}\\left(\\dfrac{E^2}{\\varepsilon_0\\varepsilon} + \\mu_0\\mu B^2\\right)$",
        "$w = \\dfrac{1}{2}\\left(\\varepsilon_0\\varepsilon E + \\mu_0\\mu H\\right)$"
      ],
      answerIndex: 0,
      explanation: "Mật độ năng lượng trường điện từ bằng tổng mật độ năng lượng điện trường $w_e = \\frac{1}{2}\\vec{D}\\cdot\\vec{E} = \\frac{1}{2}\\varepsilon_0\\varepsilon E^2$ và mật độ năng lượng từ trường $w_m = \\frac{1}{2}\\vec{B}\\cdot\\vec{H} = \\frac{1}{2}\\mu_0\\mu H^2$."
    },

    /* --- CHƯƠNG VII: DAO ĐỘNG VÀ SÓNG ĐIỆN TỪ (qz-vl2-43 -> qz-vl2-46) --- */
    {
      id: "qz-vl2-43",
      tag: "Chương VII · Dao động điện từ",
      question: "Trong mạch dao động lý tưởng $LC$, nếu chọn gốc thời gian để điện tích trên bản tụ biến thiên theo $Q = Q_0\\cos(\\omega_0 t)$ (với $\\omega_0 = \\frac{1}{\\sqrt{LC}}$) thì dòng điện định nghĩa theo $I = \\dfrac{dQ}{dt}$ hoặc $I = -\\dfrac{dQ}{dt}$ sẽ biến thiên như thế nào?",
      options: [
        "Nếu $I = -\\dfrac{dQ}{dt}$ thì $I = Q_0\\omega_0\\cos\\left(\\omega_0 t + \\dfrac{\\pi}{2}\\right)$",
        "Nếu $I = -\\dfrac{dQ}{dt}$ thì $I = +Q_0\\omega_0\\sin(\\omega_0 t) = Q_0\\omega_0\\cos\\left(\\omega_0 t - \\dfrac{\\pi}{2}\\right)$; còn $Q_0\\omega_0\\cos\\left(\\omega_0 t + \\dfrac{\\pi}{2}\\right)$ tương ứng với $I = +\\dfrac{dQ}{dt}$",
        "Dòng điện luôn cùng pha với điện tích $Q$ trên tụ",
        "Chu kỳ dao động riêng là $T = 2\\pi\\sqrt{\\dfrac{L}{C}}$"
      ],
      answerIndex: 1,
      explanation: "Lưu ý đính chính tài liệu PDF: trang 9 viết liền $I = -\\frac{dQ}{dt} = Q_0\\omega\\cos(\\omega t + \\frac{\\pi}{2})$ là mâu thuẫn dấu! Vì $\\frac{d}{dt}[\\cos(\\omega t)] = -\\omega\\sin(\\omega t)$, nên $-\\frac{dQ}{dt} = +Q_0\\omega\\sin(\\omega t) = Q_0\\omega\\cos(\\omega t - \\frac{\\pi}{2})$, còn $+\\frac{dQ}{dt} = Q_0\\omega\\cos(\\omega t + \\frac{\\pi}{2})$."
    },
    {
      id: "qz-vl2-44",
      tag: "Chương VII · Dao động điện từ",
      question: "Một mạch dao động điện từ tắt dần gồm tụ $C$, cuộn cảm thuần $L$ và điện trở $R$ nhỏ. Hệ số tắt dần $\\beta$, tần số góc dao động $\\omega$ và giảm lượng loga $\\delta$ được xác định bởi:",
      options: [
        "$\\beta = \\dfrac{R}{L},\\quad \\omega = \\sqrt{\\dfrac{1}{LC} - \\left(\\dfrac{R}{L}\\right)^2},\\quad \\delta = \\beta T$",
        "$\\beta = \\dfrac{R}{2L},\\quad \\omega = \\sqrt{\\dfrac{1}{LC} - \\left(\\dfrac{R}{2L}\\right)^2},\\quad \\delta = \\beta T$",
        "$\\beta = \\dfrac{R}{2L},\\quad \\omega = \\sqrt{\\dfrac{1}{LC} + \\left(\\dfrac{R}{2L}\\right)^2},\\quad \\delta = \\dfrac{\\beta}{T}$",
        "$\\beta = 2RC,\\quad \\omega = \\dfrac{1}{\\sqrt{LC}},\\quad \\delta = 2\\pi\\beta$"
      ],
      answerIndex: 1,
      explanation: "Phương trình vi phân mạch $RLC$ tự do là $\\ddot{q} + \\frac{R}{L}\\dot{q} + \\frac{1}{LC}q = 0$, đặt $2\\beta = R/L \\Rightarrow \\beta = \\frac{R}{2L}$ và $\\omega = \\sqrt{\\omega_0^2 - \\beta^2}$. Giảm lượng loga $\\delta = \\ln\\frac{I(t)}{I(t+T)} = \\beta T$."
    },
    {
      id: "qz-vl2-45",
      tag: "Chương VII · Dao động điện từ",
      question: "Trong dao động điện từ tắt dần có phương trình $I(t) = I_0 e^{-\\beta t}\\cos(\\omega t + \\varphi)$, thời gian $t$ để **biên độ dòng điện** giảm đi chỉ còn $\\gamma(\\text{\\%})$ so với giá trị ban đầu bằng:",
      options: [
        "$t = \\dfrac{\\ln(\\gamma/100)}{-2\\beta}$",
        "$t = \\dfrac{\\ln(\\gamma/100)}{-\\beta} = \\dfrac{1}{\\beta}\\ln\\left(\\dfrac{100}{\\gamma}\\right)$",
        "$t = \\dfrac{\\gamma}{100\\beta}$",
        "$t = -\\beta\\ln\\left(\\dfrac{\\gamma}{100}\\right)$"
      ],
      answerIndex: 1,
      explanation: "Lưu ý đính chính tài liệu PDF: bản PDF trang 9 ghi nhầm $t = \\frac{\\ln(\\gamma/100)}{-2\\beta}$! Biên độ dòng điện giảm theo quy luật $A(t) = I_0 e^{-\\beta t}$, nên $\\dfrac{A(t)}{I_0} = \\dfrac{\\gamma}{100} \\Rightarrow e^{-\\beta t} = \\dfrac{\\gamma}{100} \\Rightarrow t = \\dfrac{\\ln(\\gamma/100)}{-\\beta}$. Hệ số $-2\\beta$ chỉ dùng khi tính thời gian suy giảm **năng lượng** ($W \\propto e^{-2\\beta t}$)."
    },
    {
      id: "qz-vl2-46",
      tag: "Chương VII · Dao động điện từ",
      question: "Cho mạch $RLC$ nối tiếp chịu tác dụng của suất điện động xoay chiều điều hòa $\\xi = \\xi_0\\cos(\\Omega t)$, dòng điện xác lập có dạng $I = I_0\\cos(\\Omega t - \\varphi)$. Công thức ĐÚNG của biên độ $I_0$, độ lệch pha $\\varphi$ và điều kiện cộng hưởng là:",
      options: [
        "$I_0 = \\dfrac{\\xi_0}{\\sqrt{R^2 + \\left(\\Omega L - \\dfrac{1}{\\Omega C}\\right)^2}},\\quad \\cot\\varphi = \\dfrac{\\Omega L - \\dfrac{1}{\\Omega C}}{R},\\quad \\Omega_{\\text{ch}} = \\dfrac{1}{\\sqrt{LC}}$",
        "$I_0 = \\dfrac{\\xi_0}{\\sqrt{R^2 + \\left(\\Omega L - \\dfrac{1}{\\Omega C}\\right)^2}},\\quad \\tan\\varphi = \\dfrac{\\Omega L - \\dfrac{1}{\\Omega C}}{R},\\quad \\Omega_{\\text{ch}} = \\dfrac{1}{\\sqrt{LC}}$",
        "$I_0 = \\dfrac{\\xi_0}{R + \\Omega L + \\dfrac{1}{\\Omega C}},\\quad \\tan\\varphi = \\dfrac{R}{\\Omega L - \\dfrac{1}{\\Omega C}},\\quad \\Omega_{\\text{ch}} = \\dfrac{R}{L}$",
        "$I_0 = \\dfrac{\\xi_0}{\\sqrt{R^2 + \\Omega^2 L^2}},\\quad \\tan\\varphi = -\\dfrac{\\Omega L}{R},\\quad \\Omega_{\\text{ch}} = \\sqrt{LC}$"
      ],
      answerIndex: 1,
      explanation: "Lưu ý đính chính tài liệu PDF: bản PDF trang 9 ghi nhầm $\\cot\\varphi = \\frac{\\Omega L - 1/(\\Omega C)}{R}$! Từ giản đồ Fresnel ($U_L - U_C$ vuông góc $U_R$), độ lệch pha đúng là $\\tan\\varphi = \\dfrac{Z_L - Z_C}{R} = \\dfrac{\\Omega L - \\frac{1}{\\Omega C}}{R}$. Khi $\\Omega = \\Omega_{\\text{ch}} = \\dfrac{1}{\\sqrt{LC}}$, $Z_L = Z_C \\Rightarrow \\varphi = 0$ và $I_0$ đạt cực đại $\\xi_0/R$."
    }
  ];

  var VL2_DOCS = [
    {
      id: "doc-vl2-mindmap-8goc",
      title: "Sơ đồ tư duy suy luận Công thức Vật lý Đại cương 2 (8 Công thức Gốc → 7 Chương)",
      fileName: "So-do-tu-duy-8-Cong-thuc-Goc-VLDC2.md",
      fileKind: "text",
      hasOriginalFile: false,
      sourcePdfUrl: "docs/pdfs/vl2/Cong-thuc-VL2-PH1120.pdf",
      sourcePdfTitle: "Công thức VL2 PH1120 (PDF gốc)",
      createdAt: 1765800000000,
      updatedAt: 1765800000000,
      content: [
        "# SƠ ĐỒ TƯ DUY SUY LUẬN CÔNG THỨC VẬT LÝ ĐẠI CƯƠNG II (PH1120)",
        "Chỉ cần thuộc **8 Công thức Gốc**, bạn có thể tự suy ra hơn 40 công thức còn lại trên toàn bộ 7 Chương (đã kiểm chứng & đính chính các lỗi trong file PDF gốc).",
        "",
        "# NHÁNH 1. TĨNH ĐIỆN, ĐIỆN MÔI & TỤ ĐIỆN (GỐC 1 – 3)",
        "",
        "## GỐC 1: Định lý Ostrogradsky–Gauss (O-G) trong điện môi",
        "- Công thức gốc: $\\oint_{(S)} \\vec{D}\\cdot d\\vec{S} = \\sum q_{\\text{tự do}}$ với $\\vec{D} = \\varepsilon_0\\varepsilon\\vec{E} = \\varepsilon_0\\vec{E} + \\vec{P}$.",
        "- **Chọn mặt cầu ($S = 4\\pi r^2$)**:",
        "  - Điện tích điểm / ngoài cầu ($r > R$): $E = \\dfrac{|q|}{4\\pi\\varepsilon_0\\varepsilon r^2} \\xrightarrow{\\times |q_2|} F = \\dfrac{|q_1 q_2|}{4\\pi\\varepsilon_0\\varepsilon r^2}$ (Coulomb).",
        "  - Trong quả cầu điện môi đặc tích điện đều thể tích ($r < R$): $q_{\\text{trong}} = q\\left(\\dfrac{r}{R}\\right)^3 \\Rightarrow E_M = \\dfrac{qr}{4\\pi\\varepsilon_0\\varepsilon R^3}$. (Quả cầu kim loại/rỗng: $E_M = 0$).",
        "- **Chọn mặt trụ ($S_{\\text{xq}} = 2\\pi r l$)**:",
        "  - Dây thẳng dài / ngoài ống trụ: $E = \\dfrac{\\lambda}{2\\pi\\varepsilon_0\\varepsilon r}$.",
        "  - Trong ống trụ điện môi đặc ($r < R$): $E_M = \\dfrac{\\lambda r}{2\\pi\\varepsilon_0\\varepsilon R^2}$.",
        "- **Chọn hộp xuyên mặt phẳng ($2S$)**:",
        "  - **1 mặt phẳng vô hạn**: $2\\varepsilon_0\\varepsilon E_1 S = \\sigma S \\Rightarrow E_1 = \\dfrac{\\sigma}{2\\varepsilon_0\\varepsilon}$.",
        "  - **Chồng chất 2 bản phẳng trái dấu (Lòng tụ phẳng)**: $E_{\\text{tụ}} = E_+ + E_- = \\dfrac{\\sigma}{\\varepsilon_0\\varepsilon} = \\dfrac{Q}{\\varepsilon_0\\varepsilon S}$.",
        "- **Suy sang Điện môi (Chương III)**:",
        "  - Từ $\\vec{D} = \\varepsilon_0\\vec{E} + \\vec{P} = \\varepsilon_0\\varepsilon\\vec{E} \\Rightarrow \\vec{P} = (\\varepsilon - 1)\\varepsilon_0\\vec{E} = \\chi\\varepsilon_0\\vec{E}$ (với $\\varepsilon = 1 + \\chi$).",
        "  - Mật độ điện tích liên kết mặt: $\\sigma' = P_n = (\\varepsilon - 1)\\varepsilon_0 E_n = (\\varepsilon - 1)\\varepsilon_0\\dfrac{U}{d}$.",
        "- **Nhánh phụ (Tích phân chồng chất Coulomb)**:",
        "  - Vòng dây tròn trên trục: $E_B = \\dfrac{qh}{4\\pi\\varepsilon_0\\varepsilon(R^2+h^2)^{3/2}}$ $\\xrightarrow{\\text{tích phân từ } 0 \\to R}$ Đĩa tròn: $E_A = \\dfrac{\\sigma}{2\\varepsilon_0\\varepsilon}\\left(1 - \\dfrac{1}{\\sqrt{1 + R^2/h^2}}\\right)$.",
        "  - Đĩa khoét lỗ ($r < R$, đính chính PDF): $E = E_{\\text{đĩa }R}(h) - E_{\\text{đĩa }r}(h) = \\dfrac{\\sigma}{2\\varepsilon_0\\varepsilon}\\left(\\dfrac{1}{\\sqrt{1 + r^2/h^2}} - \\dfrac{1}{\\sqrt{1 + R^2/h^2}}\\right)$.",
        "  - Thanh thẳng hữu hạn (trung trực): $E = \\dfrac{q}{4\\pi\\varepsilon_0\\varepsilon h R}$; Nửa vòng xuyến tại tâm: $F = \\dfrac{|qQ|}{2\\pi^2\\varepsilon_0\\varepsilon R^2}$.",
        "",
        "## GỐC 2: Liên hệ Điện thế–Điện trường & Định nghĩa Điện dung",
        "- Công thức gốc: $U_{AB} = V_A - V_B = \\int_{r_A}^{r_B} \\vec{E}\\cdot d\\vec{r}$, $C = \\dfrac{Q}{U}$, $A_{AB} = qU_{AB}$.",
        "- **Chuỗi suy Tụ điện phẳng (từ ví dụ Mặt vô hạn)**: $E_1 = \\dfrac{\\sigma}{2\\varepsilon_0\\varepsilon} \\to E_{\\text{tụ}} = \\dfrac{Q}{\\varepsilon_0\\varepsilon S} \\to U = E_{\\text{tụ}}d = \\dfrac{Qd}{\\varepsilon_0\\varepsilon S} \\to C_{\\text{phẳng}} = \\dfrac{\\varepsilon_0\\varepsilon S}{d}$.",
        "- **Đặt tấm điện môi dày $d'$ vào tụ phẳng**: Ghép nối tiếp lớp không khí ($d - d'$) với lớp điện môi ($d'$) $\\Rightarrow C' = \\dfrac{\\varepsilon_0\\varepsilon S}{\\varepsilon d + (1 - \\varepsilon)d'} > C$.",
        "- **Tụ cầu & Cầu cô lập**: Tích phân $\\int_{R_1}^{R_2} \\dfrac{Q}{4\\pi\\varepsilon_0\\varepsilon r^2}dr \\Rightarrow U = \\dfrac{Q(R_2 - R_1)}{4\\pi\\varepsilon_0\\varepsilon R_1 R_2} \\Rightarrow C_{\\text{cầu}} = 4\\pi\\varepsilon_0\\varepsilon\\dfrac{R_1 R_2}{R_2 - R_1}$. Cho $R_2 \\to \\infty \\Rightarrow C_{\\text{1 mặt}} = 4\\pi\\varepsilon_0\\varepsilon R$ và $V(r \\le R) = \\dfrac{q}{4\\pi\\varepsilon_0\\varepsilon R}$ (đính chính lỗi $V_M = 0$).",
        "- **Tụ trụ**: Tích phân $\\int_{R_1}^{R_2} \\dfrac{\\lambda}{2\\pi\\varepsilon_0\\varepsilon r}dr \\Rightarrow U = \\dfrac{\\lambda}{2\\pi\\varepsilon_0\\varepsilon}\\ln\\dfrac{R_2}{R_1}$, thay $Q = \\lambda h \\Rightarrow C_{\\text{trụ}} = \\dfrac{2\\pi\\varepsilon_0\\varepsilon h}{\\ln(R_2/R_1)}$.",
        "- **Tụ một nửa chứa điện môi**: Ghép song song hai nửa $\\Rightarrow C = \\dfrac{1}{2}C_0 + \\dfrac{1}{2}\\varepsilon C_0 = \\dfrac{1}{2}C_0(\\varepsilon + 1)$.",
        "- **Công & tốc độ electron trong tụ trụ/cầu (đính chính dấu căn)**: $|A| = e|\\Delta V| \\Rightarrow v = \\sqrt{\\dfrac{2|A|}{m}}$ (dùng $\\ln(r_B/r_A)$ khi $r_B > r_A$ và $|r_B - r_A|$ để biểu thức dưới căn luôn dương).",
        "",
        "## GỐC 3: Năng lượng & Mật độ năng lượng điện trường",
        "- Công thức gốc: $W = \\dfrac{1}{2}QU$ và $w_e = \\dfrac{1}{2}\\varepsilon_0\\varepsilon E^2 = \\dfrac{1}{2}\\vec{E}\\cdot\\vec{D}$.",
        "- Thế $Q = CU$ (Gốc 2) $\\Rightarrow W = \\dfrac{1}{2}QU = \\dfrac{1}{2}CU^2 = \\dfrac{Q^2}{2C}$ (nối nguồn giữ $U$ chọn $\\frac{1}{2}CU^2$; ngắt nguồn giữ $Q$ chọn $\\frac{Q^2}{2C}$).",
        "- Đạo hàm $W(d) = \\dfrac{Q^2 d}{2\\varepsilon_0\\varepsilon S}$ theo $d \\Rightarrow$ **Lực hút hai bản tụ phẳng**: $F = \\dfrac{W}{d} = \\dfrac{Q^2}{2\\varepsilon_0\\varepsilon S} = \\dfrac{1}{2}QE$.",
        "- Tích phân $W = \\int w_e (4\\pi r^2 dr)$ cho quả cầu điện môi đặc đặt trong chân không $\\Rightarrow W_{\\text{trong}} = \\dfrac{Q^2}{40\\pi\\varepsilon_0\\varepsilon R}$ và $W_{\\text{ngoài}} = \\dfrac{Q^2}{8\\pi\\varepsilon_0 R}$.",
        "",
        "# NHÁNH 2. TỪ TRƯỜNG & LỰC TỪ (GỐC 4 – 5)",
        "",
        "## GỐC 4: Biot–Savart–Laplace & Định lý Ampere",
        "- Công thức gốc: $d\\vec{B} = \\dfrac{\\mu_0\\mu}{4\\pi}\\dfrac{I\\,[d\\vec{l}\\times\\vec{r}]}{r^3}$ và $\\oint_{(C)} \\vec{H}\\cdot d\\vec{l} = \\sum I_k$ ($\\vec{B} = \\mu_0\\mu\\vec{H}$).",
        "- Đoạn dây thẳng hữu hạn: $B = \\dfrac{\\mu_0\\mu I(\\cos\\theta_1 - \\cos\\theta_2)}{4\\pi r} \\xrightarrow{\\theta_1=0,\\,\\theta_2=\\pi}$ Dây vô hạn: $B = \\dfrac{\\mu_0\\mu I}{2\\pi r}$.",
        "- Vòng dây tròn trên trục: $B = \\dfrac{\\mu_0\\mu I R^2}{2(R^2+h^2)^{3/2}} \\xrightarrow{h=0}$ Tâm vòng dây: $B = \\dfrac{\\mu_0\\mu I}{2R} \\xrightarrow{\\div 2}$ Tâm nửa vòng: $B' = \\dfrac{\\mu_0\\mu I}{4R}$.",
        "- Định lý Ampere cho dây trụ đặc: bên trong ($r < R$) $B = \\dfrac{\\mu_0\\mu I r}{2\\pi R^2}$; bên ngoài ($r > R$) $B = \\dfrac{\\mu_0\\mu I}{2\\pi r}$.",
        "- Định lý Ampere cho ống dây Solenoid: $H l = NI \\Rightarrow B = \\mu_0\\mu \\dfrac{N}{l}I$ (dùng thẳng ở Gốc 6!).",
        "",
        "## GỐC 5: Lực Lorentz & Lực Ampère",
        "- Công thức gốc: $\\vec{F}_L = q(\\vec{v}\\times\\vec{B})$ và $d\\vec{F} = I\\,d\\vec{l}\\times\\vec{B}$.",
        "- Phân tích $v_\\perp = v\\sin\\alpha$, $v_\\parallel = v\\cos\\alpha$, cân bằng $|q|v_\\perp B = \\dfrac{mv_\\perp^2}{R} \\Rightarrow R = \\dfrac{mv\\sin\\alpha}{|q|B}$, $T = \\dfrac{2\\pi R}{v\\sin\\alpha} = \\dfrac{2\\pi m}{|q|B} = \\dfrac{h}{v\\cos\\alpha}$ (đính chính PDF), $h = v_\\parallel T = \\dfrac{2\\pi mv\\cos\\alpha}{|q|B}$.",
        "- Bộ lọc vận tốc ($|q|E = |q|vB$) $\\Rightarrow B = \\dfrac{E}{v}$.",
        "- Vòng dây tròn trong $\\vec{B}$ đều (đính chính PDF): tổng lực từ lên cả vòng $= 0$; lên nửa vòng $= 2BIR$; **lực căng dây** $= BIR$.",
        "- Từ thông dây thẳng $I_1$ qua khung $a\\times b$: $\\Phi = \\int_r^{r+a} \\dfrac{\\mu_0\\mu I_1 b}{2\\pi x}dx = \\dfrac{\\mu_0\\mu I_1 b}{2\\pi}\\ln\\dfrac{r+a}{r} \\xrightarrow{\\text{quay }180^\\circ} A = I_2(2\\Phi) = \\dfrac{\\mu_0\\mu I_1 I_2 b}{\\pi}\\ln\\dfrac{r+a}{r}$.",
        "",
        "# NHÁNH 3. CẢM ỨNG ĐIỆN TỪ, MAXWELL & DAO ĐỘNG (GỐC 6 – 8)",
        "",
        "## GỐC 6: Định luật Faraday & Định nghĩa Tự cảm",
        "- Công thức gốc: $\\mathcal{E}_c = -\\dfrac{d\\Phi}{dt}$, $\\Phi = \\int_S \\vec{B}\\cdot d\\vec{S} = LI$.",
        "- Ghép $B = \\mu_0\\mu \\dfrac{N}{l}I$ (Gốc 4) vào $\\Phi = NBS \\Rightarrow L = \\mu_0\\mu\\dfrac{N^2 S}{l}$ và $\\mathcal{E}_{\\text{tc}} = -L\\dfrac{dI}{dt}$.",
        "- Thanh dẫn chuyển động $\\perp \\vec{B}$: $d\\Phi = B(lv\\,dt) \\Rightarrow \\mathcal{E}_c = Blv$.",
        "- Khung $N$ vòng quay đều $\\Phi = NBS\\cos(\\omega t) \\Rightarrow \\mathcal{E}_c = +NBS\\omega\\sin(\\omega t) = NBS\\omega\\cos\\left(\\omega t - \\dfrac{\\pi}{2}\\right)$ (đính chính dấu đạo hàm).",
        "- Tích phân công $dW = LI\\,dI \\Rightarrow W_m = \\dfrac{1}{2}LI^2 \\xrightarrow{\\div Sl} w_m = \\dfrac{B^2}{2\\mu_0\\mu} = \\dfrac{1}{2}\\vec{B}\\cdot\\vec{H} \\Rightarrow W_m = \\dfrac{1}{2}\\int_V \\vec{B}\\cdot\\vec{H}\\,dV$.",
        "- Ngắt nguồn mạch tự cảm ($-L\\frac{dI}{dt} = (R+r)I$): $I(t) = I_0 e^{-\\frac{R+r}{L}t}$ và toàn bộ nhiệt tỏa ra $Q = \\dfrac{1}{2}LI_0^2$.",
        "",
        "## GỐC 7: Hệ 4 Phương trình Maxwell (Gom Gốc 1, 4, 6)",
        "- $\\text{div}\\,\\vec{D} = \\rho$; $\\quad \\text{div}\\,\\vec{B} = 0$; $\\quad \\text{rot}\\,\\vec{E} = -\\dfrac{\\partial\\vec{B}}{\\partial t}$; $\\quad \\text{rot}\\,\\vec{H} = \\vec{j} + \\dfrac{\\partial\\vec{D}}{\\partial t}$.",
        "- Suy thẳng dòng điện dịch: $\\vec{j}_d = \\dfrac{\\partial\\vec{D}}{\\partial t} = \\varepsilon_0\\varepsilon\\dfrac{\\partial\\vec{E}}{\\partial t}$ và dòng toàn phần $\\vec{j}_{\\text{tp}} = \\sigma\\vec{E} + \\varepsilon_0\\varepsilon\\dfrac{\\partial\\vec{E}}{\\partial t}$.",
        "- Cộng Gốc 3 + Gốc 6 $\\Rightarrow$ Mật độ năng lượng trường điện từ: $w = w_e + w_m = \\dfrac{1}{2}(\\varepsilon_0\\varepsilon E^2 + \\mu_0\\mu H^2) = \\dfrac{1}{2}(\\vec{D}\\cdot\\vec{E} + \\vec{B}\\cdot\\vec{H})$.",
        "",
        "## GỐC 8: Phương trình vi phân mạch RLC (Dao động Điện từ)",
        "- Công thức gốc: $L\\ddot{Q} + R\\dot{Q} + \\dfrac{1}{C}Q = \\xi_0\\cos(\\Omega t)$, đặt $\\omega_0 = \\dfrac{1}{\\sqrt{LC}}$ và $\\beta = \\dfrac{R}{2L}$.",
        "- **Mạch $LC$ lý tưởng ($R=0,\\,\\xi_0=0$)**: $\\omega_0 = \\dfrac{1}{\\sqrt{LC}}$, $T = 2\\pi\\sqrt{LC}$, $Q = Q_0\\cos(\\omega_0 t)$, $I = \\dot{Q} = Q_0\\omega_0\\cos(\\omega_0 t + \\frac{\\pi}{2})$ (nếu dùng $I = -\\dot{Q}$ thì pha là $-\\frac{\\pi}{2}$).",
        "- **Dao động tắt dần ($R>0,\\,\\xi_0=0$)**: $\\omega = \\sqrt{\\dfrac{1}{LC} - \\left(\\dfrac{R}{2L}\\right)^2}$, $\\delta = \\beta T$, thời gian biên độ giảm còn $\\gamma\\%$: $t = \\dfrac{\\ln(\\gamma/100)}{-\\beta} = \\dfrac{1}{\\beta}\\ln\\dfrac{100}{\\gamma}$ (đính chính: không có số $2$ ở mẫu).",
        "- **Dao động cưỡng bức ($\\xi_0 \\neq 0$)**: $I_0 = \\dfrac{\\xi_0}{\\sqrt{R^2 + \\left(\\Omega L - \\dfrac{1}{\\Omega C}\\right)^2}}$, $\\tan\\varphi = \\dfrac{\\Omega L - \\dfrac{1}{\\Omega C}}{R}$ (đính chính $\\tan\\varphi$ thay vì $\\cot\\varphi$), cộng hưởng khi $\\Omega_{\\text{ch}} = \\omega_0 = \\dfrac{1}{\\sqrt{LC}}$."
      ].join("\n")
    }
  ];

  global.VL2_DATA = {
    docs: VL2_DOCS,
    flashcards: VL2_EXTRA_FLASHCARDS,
    quizzes: VL2_EXTRA_QUIZZES
  };
})(window);
