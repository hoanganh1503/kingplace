/**
 * StudyHub — Subjects, Study Documents, Flashcards & Conceptual Quiz Data Store
 */
(function (global) {
  "use strict";

  var SUBJECTS_KEY = "studyhub_subjects_v1";
  var DOCS_KEY = "studyhub_docs_v1";
  var FLASHCARDS_KEY = "studyhub_flashcards_v1";
  var QUIZZES_KEY = "studyhub_quizzes_v1";
  var USER_EXAMS_KEY = "studyhub_user_exams_v1";
  var EXAM_SCORES_KEY = "studyhub_exam_scores_v1";
  var FSRS_SETTINGS_KEY = "studyhub_fsrs_settings_v1";
  var FSRS_LOGS_KEY = "studyhub_fsrs_logs_v1";
  var SEED_VER_KEY = "studyhub_seed_ver";
  var CURRENT_SEED_VER = 16;

  var memFallback = {};

  function readJson(key) {
    try {
      var raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : null;
    } catch (e) {
      return memFallback[key] || null;
    }
  }

  function writeJson(key, val) {
    try {
      localStorage.setItem(key, JSON.stringify(val));
    } catch (e) {
      memFallback[key] = val;
    }
  }

  var DEFAULT_SUBJECTS = [
    {
      id: "vat-ly-dai-cuong-2",
      name: "Vật lý đại cương 2",
      code: "VLĐC 2",
      color: "#274c77",
      description: "Điện học & Từ học: Trường tĩnh điện, Vật dẫn – Tụ điện, Từ trường và Cảm ứng điện từ.",
      builtin: true
    },
    {
      id: "vat-ly-dai-cuong-3",
      name: "Vật lý đại cương 3",
      code: "VLĐC 3",
      color: "#6d28d9",
      description: "Quang học sóng (Giao thoa, Nhiễu xạ, Phân cực), Lượng tử ánh sáng và Vật lý nguyên tử.",
      builtin: true
    },
    {
      id: "truong-dien-tu",
      name: "Trường điện từ",
      code: "TĐT",
      color: "#0f766e",
      description: "Hệ phương trình Maxwell, Sóng điện từ phẳng, Truyền sóng trong ống dẫn sóng và Anten.",
      builtin: true
    },
    {
      id: "tin-hieu-he-thong",
      name: "Tín hiệu hệ thống",
      code: "THHT",
      color: "#b45309",
      description: "Phân tích tín hiệu & hệ thống LTI, Tích chập, Chuỗi & Biến đổi Fourier, Laplace, Biến đổi Z.",
      builtin: true
    },
    {
      id: "ly-thuyet-mach-1",
      name: "Lý thuyết mạch 1",
      code: "LTM 1",
      color: "#be123c",
      description: "Định luật Kirchhoff, Phương pháp dòng nhánh/điện thế nút, Mạch xác lập điều hòa & Quá độ.",
      builtin: true
    },
    {
      id: "triet-hoc-mac-lenin",
      name: "Triết học Mác – Lênin",
      code: "MLN",
      color: "#475569",
      description: "Chủ nghĩa duy vật biện chứng, Phép biện chứng duy vật và Chủ nghĩa duy vật lịch sử.",
      builtin: true
    },
    {
      id: "tam-ly-hoc-ung-dung",
      name: "Tâm lý học ứng dụng",
      code: "TLHƯD",
      color: "#0284c7",
      description: "Bản chất hiện tượng tâm lý, Ý thức & Chú ý, Trí nhớ, Cảm giác – Tri giác, Tư duy & Tưởng tượng (100 câu TNKQ).",
      builtin: true
    }
  ];

  /* ========================================================================
     Seed Flashcards — 22 Atomic Single-Formula Cards (1 card = 1 formula!)
     Extracted directly from Tập 3 Điện học & Tập 4 Từ học
     ======================================================================== */
  var SEED_FLASHCARDS = {
    "vat-ly-dai-cuong-2": [
      {
        id: "fc-vl2-1",
        parentId: "fc-vl2-1",
        front: "Định luật Coulomb về lực tương tác giữa hai điện tích điểm",
        formula: "F = \\dfrac{1}{4\\pi\\varepsilon\\varepsilon_0} \\cdot \\dfrac{|q_1 q_2|}{r^2}",
        back: "$\\varepsilon_0 = 8{,}86 \\cdot 10^{-12}\\,\\text{C}^2/(\\text{N}\\cdot\\text{m}^2)$ là hằng số điện; $\\varepsilon$ là hằng số điện môi của môi trường; $r$ là khoảng cách giữa hai điện tích điểm.",
        tag: "Tập 3 · Chương 1 · Tĩnh điện",
        sourceBookId: "vat-ly-dai-cuong-tap-3-dien-hoc-q1",
        sourcePage: 7,
        mastery: 0
      },
      {
        id: "fc-vl2-2a",
        parentId: "fc-vl2-2",
        front: "Cường độ điện trường do một điện tích điểm $q$ gây ra",
        formula: "E = \\dfrac{|q|}{4\\pi\\varepsilon\\varepsilon_0 r^2}",
        back: "Định nghĩa tổng quát: $\\vec{E} = \\dfrac{\\vec{F}}{q}$. Vector $\\vec{E}$ hướng ra xa $q$ nếu $q > 0$ và hướng về phía $q$ nếu $q < 0$.",
        tag: "Tập 3 · Chương 1 · Tĩnh điện",
        sourceBookId: "vat-ly-dai-cuong-tap-3-dien-hoc-q1",
        sourcePage: 7,
        mastery: 0
      },
      {
        id: "fc-vl2-2b",
        parentId: "fc-vl2-2",
        front: "Liên hệ giữa Vector điện cảm $\\vec{D}$ và Cường độ điện trường $\\vec{E}$",
        formula: "\\vec{D} = \\varepsilon\\varepsilon_0 \\vec{E}",
        back: "Trong môi trường điện môi đồng chất lấp đầy không gian, vector điện cảm $\\vec{D}$ chỉ phụ thuộc điện tích tự do, không phụ thuộc hằng số điện môi $\\varepsilon$.",
        tag: "Tập 3 · Chương 1 · Tĩnh điện",
        sourceBookId: "vat-ly-dai-cuong-tap-3-dien-hoc-q1",
        sourcePage: 7,
        mastery: 0
      },
      {
        id: "fc-vl2-3a",
        parentId: "fc-vl2-3",
        front: "Cường độ điện trường của dây thẳng dài vô hạn tích điện đều",
        formula: "E = \\dfrac{\\lambda}{2\\pi\\varepsilon\\varepsilon_0 r}",
        back: "$\\lambda$ là mật độ điện dài ($\\text{C/m}$); $r$ là khoảng cách vuông góc từ điểm xét tới dây dẫn.",
        tag: "Tập 3 · Chương 1 · Tĩnh điện",
        sourceBookId: "vat-ly-dai-cuong-tap-3-dien-hoc-q1",
        sourcePage: 7,
        mastery: 0
      },
      {
        id: "fc-vl2-3b",
        parentId: "fc-vl2-3",
        front: "Cường độ điện trường của mặt phẳng rộng vô hạn tích điện đều",
        formula: "E = \\dfrac{\\sigma}{2\\varepsilon\\varepsilon_0}",
        back: "$\\sigma$ là mật độ điện mặt ($\\text{C/m}^2$). Điện trường của mặt phẳng vô hạn là điện trường đều, không phụ thuộc khoảng cách tới mặt phẳng.",
        tag: "Tập 3 · Chương 1 · Tĩnh điện",
        sourceBookId: "vat-ly-dai-cuong-tap-3-dien-hoc-q1",
        sourcePage: 7,
        mastery: 0
      },
      {
        id: "fc-vl2-4",
        parentId: "fc-vl2-4",
        front: "Định lý Ostrogradsky-Gauss (O-G) cho điện trường",
        formula: "\\Phi_e = \\oint_{(S)} \\vec{D} \\cdot d\\vec{S} = \\sum_{i} q_i",
        back: "Thông lượng cảm ứng điện gửi qua một mặt kín $(S)$ bất kỳ bằng tổng đại số các điện tích tự do nằm bên trong mặt kín đó.",
        tag: "Tập 3 · Chương 1 · Tĩnh điện",
        sourceBookId: "vat-ly-dai-cuong-tap-3-dien-hoc-q1",
        sourcePage: 8,
        mastery: 0
      },
      {
        id: "fc-vl2-5a",
        parentId: "fc-vl2-5",
        front: "Điện dung của quả cầu kim loại cô lập bán kính $R$",
        formula: "C = 4\\pi\\varepsilon\\varepsilon_0 R",
        back: "Liên hệ giữa điện tích và điện thế của vật dẫn cô lập: $Q = C \\cdot V$.",
        tag: "Tập 3 · Chương 2 · Tụ điện",
        sourceBookId: "vat-ly-dai-cuong-tap-3-dien-hoc-q1",
        sourcePage: 77,
        mastery: 0
      },
      {
        id: "fc-vl2-5b",
        parentId: "fc-vl2-5",
        front: "Điện dung của tụ điện phẳng",
        formula: "C_{\\text{phẳng}} = \\dfrac{\\varepsilon\\varepsilon_0 S}{d}",
        back: "$S$ là diện tích phần đối diện của hai bản tụ; $d$ là khoảng cách giữa hai bản tụ; $\\varepsilon$ là hằng số điện môi giữa hai bản tụ.",
        tag: "Tập 3 · Chương 2 · Tụ điện",
        sourceBookId: "vat-ly-dai-cuong-tap-3-dien-hoc-q1",
        sourcePage: 77,
        mastery: 0
      },
      {
        id: "fc-vl2-5c",
        parentId: "fc-vl2-5",
        front: "Điện dung của tụ điện cầu",
        formula: "C_{\\text{cầu}} = 4\\pi\\varepsilon\\varepsilon_0 \\dfrac{R_1 R_2}{R_2 - R_1}",
        back: "$R_1$ và $R_2$ ($R_2 > R_1$) lần lượt là bán kính mặt cầu trong và mặt cầu ngoài của tụ điện cầu.",
        tag: "Tập 3 · Chương 2 · Tụ điện",
        sourceBookId: "vat-ly-dai-cuong-tap-3-dien-hoc-q1",
        sourcePage: 77,
        mastery: 0
      },
      {
        id: "fc-vl2-5d",
        parentId: "fc-vl2-5",
        front: "Điện dung của tụ điện trụ",
        formula: "C_{\\text{trụ}} = \\dfrac{2\\pi\\varepsilon\\varepsilon_0 l}{\\ln(R_2 / R_1)}",
        back: "$l$ là chiều cao hình trụ; $R_1, R_2$ ($R_2 > R_1$) lần lượt là bán kính mặt trụ trong và mặt trụ ngoài.",
        tag: "Tập 3 · Chương 2 · Tụ điện",
        sourceBookId: "vat-ly-dai-cuong-tap-3-dien-hoc-q1",
        sourcePage: 77,
        mastery: 0
      },
      {
        id: "fc-vl2-6a",
        parentId: "fc-vl2-6",
        front: "Năng lượng điện trường tích trữ trong tụ điện",
        formula: "W = \\dfrac{1}{2} C U^2 = \\dfrac{Q^2}{2C} = \\dfrac{1}{2} Q U",
        back: "Dùng $\\frac{1}{2}CU^2$ khi tụ nối nguồn ($U = \\text{const}$) và dùng $\\frac{Q^2}{2C}$ khi tụ ngắt khỏi nguồn ($Q = \\text{const}$).",
        tag: "Tập 3 · Chương 2 · Tụ điện",
        sourceBookId: "vat-ly-dai-cuong-tap-3-dien-hoc-q1",
        sourcePage: 78,
        mastery: 0
      },
      {
        id: "fc-vl2-6b",
        parentId: "fc-vl2-6",
        front: "Mật độ năng lượng điện trường",
        formula: "w_e = \\dfrac{1}{2} \\varepsilon\\varepsilon_0 E^2 = \\dfrac{1}{2} \\vec{E} \\cdot \\vec{D}",
        back: "Năng lượng điện trường trong một đơn vị thể tích không gian ($\\text{J/m}^3$), tỷ lệ thuận với bình phương cường độ điện trường $E^2$.",
        tag: "Tập 3 · Chương 2 · Tụ điện",
        sourceBookId: "vat-ly-dai-cuong-tap-3-dien-hoc-q1",
        sourcePage: 78,
        mastery: 0
      },
      {
        id: "fc-vl2-7",
        parentId: "fc-vl2-7",
        front: "Định luật Biot-Savart-Laplace",
        formula: "d\\vec{B} = \\dfrac{\\mu\\mu_0}{4\\pi} \\cdot \\dfrac{I\\,[d\\vec{l} \\times \\vec{r}]}{r^3}",
        back: "$\\mu_0 = 4\\pi \\cdot 10^{-7}\\,\\text{H/m}$ là hằng số từ; $\\mu$ là độ từ thẩm của môi trường; $\\vec{r}$ là vector hướng từ phần tử dòng điện $I\\,d\\vec{l}$ tới điểm xét $M$.",
        tag: "Tập 4 · Chương 1 · Từ trường",
        sourceBookId: "vat-ly-dai-cuong-tap-4-tu-hoc-q1",
        sourcePage: 6,
        mastery: 0
      },
      {
        id: "fc-vl2-8a",
        parentId: "fc-vl2-8",
        front: "Cảm ứng từ của đoạn dây dẫn thẳng hữu hạn",
        formula: "B = \\dfrac{\\mu\\mu_0 I (\\cos\\theta_1 - \\cos\\theta_2)}{4\\pi r}",
        back: "$r$ là khoảng cách từ điểm cần tính tới phương dây dẫn; $\\theta_1, \\theta_2$ là góc giữa chiều dòng điện và các đoạn nối hai đầu mút tới điểm xét.",
        tag: "Tập 4 · Chương 1 · Từ trường",
        sourceBookId: "vat-ly-dai-cuong-tap-4-tu-hoc-q1",
        sourcePage: 6,
        mastery: 0
      },
      {
        id: "fc-vl2-8b",
        parentId: "fc-vl2-8",
        front: "Cảm ứng từ của dây dẫn thẳng dài vô hạn",
        formula: "B = \\dfrac{\\mu\\mu_0 I}{2\\pi r}",
        back: "Suy ra từ công thức đoạn dây hữu hạn khi $\\theta_1 = 0$ và $\\theta_2 = \\pi$. Chiều vector $\\vec{B}$ xác định theo quy tắc nắm tay phải.",
        tag: "Tập 4 · Chương 1 · Từ trường",
        sourceBookId: "vat-ly-dai-cuong-tap-4-tu-hoc-q1",
        sourcePage: 6,
        mastery: 0
      },
      {
        id: "fc-vl2-8c",
        parentId: "fc-vl2-8",
        front: "Cảm ứng từ tại một điểm trên trục của dòng điện tròn",
        formula: "B = \\dfrac{\\mu\\mu_0 I S}{2\\pi (R^2 + h^2)^{3/2}}",
        back: "Với $S = \\pi R^2$ là diện tích vòng dây, $h$ là khoảng cách từ tâm tới điểm xét trên trục. Tại tâm vòng dây ($h = 0$): $B = \\dfrac{\\mu\\mu_0 I}{2R}$.",
        tag: "Tập 4 · Chương 1 · Từ trường",
        sourceBookId: "vat-ly-dai-cuong-tap-4-tu-hoc-q1",
        sourcePage: 6,
        mastery: 0
      },
      {
        id: "fc-vl2-9",
        parentId: "fc-vl2-9",
        front: "Định lý Ampere về lưu số của cường độ từ trường",
        formula: "\\oint_{(C)} \\vec{H} \\cdot d\\vec{l} = \\sum_{k} I_k",
        back: "Liên hệ giữa cảm ứng từ và cường độ từ trường: $\\vec{B} = \\mu\\mu_0 \\vec{H}$. Tổng $\\sum I_k$ là tổng đại số các dòng điện xuyên qua đường cong kín $(C)$.",
        tag: "Tập 4 · Chương 1 · Từ trường",
        sourceBookId: "vat-ly-dai-cuong-tap-4-tu-hoc-q1",
        sourcePage: 7,
        mastery: 0
      },
      {
        id: "fc-vl2-10",
        parentId: "fc-vl2-10",
        front: "Định luật Faraday về suất điện động cảm ứng",
        formula: "\\mathcal{E}_c = -\\dfrac{d\\Phi}{dt}",
        back: "$\\Phi$ là từ thông gửi qua diện tích mạch kín. Dấu trừ thể hiện định luật Lenz: dòng điện cảm ứng có chiều chống lại nguyên nhân sinh ra nó.",
        tag: "Tập 4 · Chương 2 · Cảm ứng ĐT",
        sourceBookId: "vat-ly-dai-cuong-tap-4-tu-hoc-q1",
        sourcePage: 84,
        mastery: 0
      },
      {
        id: "fc-vl2-11a",
        parentId: "fc-vl2-11",
        front: "Độ tự cảm của ống dây thẳng dài vô hạn (Solenoid)",
        formula: "L = \\mu\\mu_0 \\dfrac{N^2 S}{l}",
        back: "$N$ là tổng số vòng dây, $S$ là tiết diện ngang, $l$ là chiều dài ống dây, $\\mu$ là độ từ thẩm của lõi ống dây.",
        tag: "Tập 4 · Chương 2 · Cảm ứng ĐT",
        sourceBookId: "vat-ly-dai-cuong-tap-4-tu-hoc-q1",
        sourcePage: 84,
        mastery: 0
      },
      {
        id: "fc-vl2-11b",
        parentId: "fc-vl2-11",
        front: "Suất điện động tự cảm trong một cuộn dây",
        formula: "\\mathcal{E}_{\\text{tc}} = -L\\,\\dfrac{dI}{dt}",
        back: "Từ thông tự cảm qua cuộn dây là $\\Phi = L \\cdot I$. Suất điện động tự cảm luôn chống lại sự tăng hoặc giảm đột ngột của dòng điện $I$.",
        tag: "Tập 4 · Chương 2 · Cảm ứng ĐT",
        sourceBookId: "vat-ly-dai-cuong-tap-4-tu-hoc-q1",
        sourcePage: 84,
        mastery: 0
      },
      {
        id: "fc-vl2-12a",
        parentId: "fc-vl2-12",
        front: "Năng lượng từ trường của ống dây có dòng điện",
        formula: "W_m = \\dfrac{1}{2} L I^2",
        back: "$L$ là độ tự cảm của ống dây ($\\text{H}$); $I$ là cường độ dòng điện chạy qua ống dây ($\\text{A}$).",
        tag: "Tập 4 · Chương 2 · Cảm ứng ĐT",
        sourceBookId: "vat-ly-dai-cuong-tap-4-tu-hoc-q1",
        sourcePage: 85,
        mastery: 0
      },
      {
        id: "fc-vl2-12b",
        parentId: "fc-vl2-12",
        front: "Mật độ năng lượng từ trường",
        formula: "w_m = \\dfrac{B^2}{2\\mu\\mu_0} = \\dfrac{1}{2} \\vec{B} \\cdot \\vec{H}",
        back: "Năng lượng từ trường trong một đơn vị thể tích không gian ($\\text{J/m}^3$), tỷ lệ thuận với $B^2$.",
        tag: "Tập 4 · Chương 2 · Cảm ứng ĐT",
        sourceBookId: "vat-ly-dai-cuong-tap-4-tu-hoc-q1",
        sourcePage: 85,
        mastery: 0
      }
    ],
    "vat-ly-dai-cuong-3": [
      {
        id: "fc-vl3-1",
        front: "Khoảng vân giao thoa trong thí nghiệm khe Young",
        formula: "i = \\dfrac{\\lambda D}{a}",
        back: "$\\lambda$ là bước sóng ánh sáng đơn sắc; $D$ là khoảng cách từ hai khe đến màn; $a$ là khoảng cách giữa hai khe. Vị trí vân sáng: $x_s = k i$; vân tối: $x_t = (k + \\frac{1}{2})i$.",
        tag: "Chương 1 · Giao thoa ánh sáng",
        mastery: 0
      },
      {
        id: "fc-vl3-2",
        front: "Độ dịch chuyển hệ vân Young khi đặt bản mỏng sau một khe",
        formula: "\\Delta x = \\dfrac{(n - 1) e D}{a}",
        back: "Bản mặt song song chiết suất $n$, bề dày $e$ làm tăng quang lộ thêm $(n-1)e$. Hệ vân dịch chuyển **về phía khe đặt bản mỏng**.",
        tag: "Chương 1 · Giao thoa ánh sáng",
        mastery: 0
      },
      {
        id: "fc-vl3-3",
        front: "Khoảng vân giao thoa trên nêm không khí góc nghiêng nhỏ",
        formula: "i = \\dfrac{\\lambda}{2n\\alpha}",
        back: "Góc nghiêng $\\alpha$ rất nhỏ ($\\text{rad}$), chiết suất lớp nêm $n$ ($n=1$ với không khí). Tại cạnh nêm ($d=0$) luôn là vân tối do nhảy pha $\\pi$ (mất nửa bước sóng).",
        tag: "Chương 1 · Giao thoa ánh sáng",
        mastery: 0
      },
      {
        id: "fc-vl3-4",
        front: "Bán kính vân tối thứ k trong hệ vân tròn Newton",
        formula: "r_k = \\sqrt{\\dfrac{k R \\lambda}{n}}",
        back: "$R$ là bán kính cong của mặt cầu lồi, $k = 1, 2, 3,\\dots$ (không tính điểm tiếp xúc ở tâm $k=0$). Khi bơm chất lỏng chiết suất $n$ vào khe, bán kính vân giảm đi $\\sqrt{n}$ lần.",
        tag: "Chương 1 · Giao thoa ánh sáng",
        mastery: 0
      },
      {
        id: "fc-vl3-5",
        front: "Điều kiện cực tiểu nhiễu xạ Fraunhofer qua một khe hẹp",
        formula: "b\\sin\\theta = k\\lambda \\quad (k = \\pm 1, \\pm 2, \\dots)",
        back: "$b$ là bề rộng khe hẹp; $\\theta$ là góc nhiễu xạ. Cực đại trung tâm có bề rộng góc $2\\theta_1$ chứa phần lớn năng lượng chùm sáng.",
        tag: "Chương 2 · Nhiễu xạ ánh sáng",
        mastery: 0
      },
      {
        id: "fc-vl3-6",
        front: "Điều kiện cực đại chính của cách tử nhiễu xạ phẳng",
        formula: "d\\sin\\theta = k\\lambda \\quad \\left(d = \\dfrac{1}{N}\\right)",
        back: "$d$ là chu kỳ cách tử, $N$ là số vạch trên một đơn vị chiều dài. Số cực đại chính quan sát được trên màn phẳng thỏa $|k| < d/\\lambda$.",
        tag: "Chương 2 · Nhiễu xạ ánh sáng",
        mastery: 0
      },
      {
        id: "fc-vl3-7",
        front: "Định luật Malus về cường độ ánh sáng phân cực qua kính phân tích",
        formula: "I = I_0 \\cos^2\\alpha",
        back: "$I_0$ là cường độ ánh sáng phân cực phẳng tới kính phân tích; $\\alpha$ là góc giữa mặt phẳng dao động của $\\vec{E}$ và quang trục kính. Với ánh sáng tự nhiên qua kính thứ nhất: $I_1 = \\frac{1}{2}I_{\\text{tn}}$.",
        tag: "Chương 3 · Phân cực ánh sáng",
        mastery: 0
      },
      {
        id: "fc-vl3-8",
        front: "Định luật Brewster về góc phân cực toàn phần do phản xạ",
        formula: "\\tan i_B = \\dfrac{n_2}{n_1}",
        back: "Khi góc tới bằng góc Brewster $i_B$, tia phản xạ vuông góc với tia khúc xạ ($i_B + r = 90^\\circ$) và tia phản xạ là **ánh sáng phân cực toàn phần**.",
        tag: "Chương 3 · Phân cực ánh sáng",
        mastery: 0
      },
      {
        id: "fc-vl3-9",
        front: "Hiệu ứng co chiều dài trong thuyết tương đối hẹp Einstein",
        formula: "l = l_0 \\sqrt{1 - \\dfrac{v^2}{c^2}} = \\dfrac{l_0}{\\gamma}",
        back: "$l_0$ là chiều dài riêng đo trong hệ quy chiếu mà thanh đứng yên; thanh chỉ bị co dọc theo phương chuyển động với tốc độ $v$.",
        tag: "Chương 4 · Thuyết tương đối hẹp",
        mastery: 0
      },
      {
        id: "fc-vl3-10",
        front: "Hiệu ứng dãn thời gian tương đối tính",
        formula: "\\Delta t = \\dfrac{\\Delta t_0}{\\sqrt{1 - v^2/c^2}} = \\gamma\\,\\Delta t_0",
        back: "$\\Delta t_0$ là khoảng thời gian riêng đo tại cùng một vị trí gắn với đồng hồ (ví dụ thời gian sống riêng của hạt không bền). Đồng hồ chuyển động chạy chậm hơn.",
        tag: "Chương 4 · Thuyết tương đối hẹp",
        mastery: 0
      },
      {
        id: "fc-vl3-11",
        front: "Động năng tương đối tính của hạt có khối lượng nghỉ m₀",
        formula: "K = E - E_0 = (\\gamma - 1) m_0 c^2",
        back: "Với hệ số Lorentz $\\gamma = \\dfrac{1}{\\sqrt{1 - v^2/c^2}}$, năng lượng nghỉ $E_0 = m_0 c^2$ và năng lượng toàn phần $E = \\gamma m_0 c^2$.",
        tag: "Chương 4 · Thuyết tương đối hẹp",
        mastery: 0
      },
      {
        id: "fc-vl3-12",
        front: "Định luật Stefan–Boltzmann về năng suất phát xạ của vật đen tuyệt đối",
        formula: "R_T = \\sigma T^4",
        back: "$\\sigma = 5{,}67\\cdot 10^{-8}\\,\\text{W/(m}^2\\cdot\\text{K}^4)$ là hằng số Stefan–Boltzmann; $T$ là nhiệt độ tuyệt đối ($\\text{K}$). Công suất bức xạ toàn phần trên diện tích $S$: $P = S\\sigma T^4$.",
        tag: "Chương 5 · Quang học lượng tử",
        mastery: 0
      },
      {
        id: "fc-vl3-13",
        front: "Định luật dịch chuyển Wien cho vật đen tuyệt đối",
        formula: "\\lambda_m = \\dfrac{b}{T}",
        back: "$\\lambda_m$ là bước sóng mang năng suất phát xạ đơn sắc cực đại; $b = 2{,}898\\cdot 10^{-3}\\,\\text{m}\\cdot\\text{K}$ là hằng số Wien. Nhiệt độ càng cao, cực đại phổ càng dịch về bước sóng ngắn.",
        tag: "Chương 5 · Quang học lượng tử",
        mastery: 0
      },
      {
        id: "fc-vl3-14",
        front: "Phương trình Einstein cho hiện tượng quang điện ngoài",
        formula: "\\varepsilon = \\dfrac{hc}{\\lambda} = A + K_{\\max}",
        back: "$A$ là công thoát electron khỏi kim loại; $K_{\\max} = \\frac{1}{2}m_e v_{\\max}^2 = e U_h$ là động năng ban đầu cực đại. Ghi nhớ nhanh: $hc \\approx 1240\\,\\text{eV}\\cdot\\text{nm}$.",
        tag: "Chương 5 · Quang học lượng tử",
        mastery: 0
      },
      {
        id: "fc-vl3-15",
        front: "Bước sóng De Broglie của sóng vật chất",
        formula: "\\lambda = \\dfrac{h}{p} = \\dfrac{h}{m v}",
        back: "Mọi hạt vi mô có động lượng $p$ đều liên kết với sóng phẳng đơn sắc bước sóng $\\lambda = h/p$, với $h = 6{,}625\\cdot 10^{-34}\\,\\text{J}\\cdot\\text{s}$. Khi $v$ gần $c$, dùng động lượng tương đối tính $p = \\gamma m_0 v$.",
        tag: "Chương 6 · Cơ học lượng tử",
        mastery: 0
      },
      {
        id: "fc-vl3-16",
        front: "Mức năng lượng lượng tử hóa của hạt trong giếng thế 1D sâu vô hạn",
        formula: "E_n = \\dfrac{n^2 h^2}{8 m L^2} = n^2 E_1 \\quad (n = 1, 2, 3, \\dots)",
        back: "$L$ là bề rộng giếng thế; $n=1$ là trạng thái cơ bản ($E_1 > 0$, không thể bằng 0 theo bất định Heisenberg); $n=2$ là trạng thái kích thích thứ 1, $n=3$ là trạng thái kích thích thứ 2.",
        tag: "Chương 6 · Cơ học lượng tử",
        mastery: 0
      },
      {
        id: "fc-vl3-17",
        front: "Hệ thức bất định Heisenberg giữa tọa độ và động lượng",
        formula: "\\Delta x \\cdot \\Delta p_x \\ge \\dfrac{\\hbar}{2} \\quad \\left(\\hbar = \\dfrac{h}{2\\pi}\\right)",
        back: "Không thể xác định đồng thời và chính xác tuyệt đối cả vị trí lẫn động lượng của hạt vi mô theo cùng một phương. Tương tự với năng lượng – thời gian: $\\Delta E \\cdot \\Delta t \\ge \\hbar/2$.",
        tag: "Chương 6 · Cơ học lượng tử",
        mastery: 0
      },
      {
        id: "fc-vl3-18",
        front: "Phương trình Schrödinger cho trạng thái dừng của hạt vi mô",
        formula: "\\Delta \\psi + \\dfrac{2m}{\\hbar^2}\\left[E - U(x,y,z)\\right]\\psi = 0",
        back: "$|\\psi(x,y,z)|^2$ là **mật độ xác suất** tìm thấy hạt tại vị trí $(x,y,z)$, và $|\\psi|^2 dV$ là xác suất tìm thấy hạt trong thể tích $dV$. Hàm sóng phải hữu hạn, đơn trị, liên tục và chuẩn hóa $\\int |\\psi|^2 dV = 1$.",
        tag: "Chương 6 · Cơ học lượng tử",
        mastery: 0
      }
    ]
  };

  /* ========================================================================
     Seed Conceptual Quizzes (Focus on Deep Understanding — LaTeX Math)
     ======================================================================== */
  var SEED_QUIZZES = {
    "vat-ly-dai-cuong-2": [
      {
        id: "qz-vl2-1",
        question: "Điểm khác biệt bản chất nhất giữa vector cường độ điện trường $\\vec{E}$ và vector điện cảm $\\vec{D}$ trong môi trường điện môi đồng chất là gì?",
        options: [
          "$\\vec{E}$ chỉ phụ thuộc vào điện tích tự do, còn $\\vec{D}$ phụ thuộc cả điện tích liên kết",
          "$\\vec{D}$ chỉ phụ thuộc vào điện tích tự do (theo định lý O-G), còn $\\vec{E}$ bị giảm $\\varepsilon$ lần do điện trường phụ của các điện tích phân cực",
          "$\\vec{E}$ và $\\vec{D}$ luôn ngược chiều nhau trong mọi điện môi",
          "$\\vec{D}$ luôn bằng $0$ bên trong điện môi"
        ],
        answerIndex: 1,
        explanation: "Theo định lý O-G: $\\oint \\vec{D}\\cdot d\\vec{S} = \\sum q_{\\text{tự do}}$ nên $\\vec{D}$ không phụ thuộc hằng số điện môi $\\varepsilon$ (trong điện môi đồng chất lấp đầy trường). Ngược lại, các điện tích liên kết sinh ra điện trường ngược chiều làm tổng điện trường $\\vec{E} = \\dfrac{\\vec{D}}{\\varepsilon\\varepsilon_0}$ giảm đi $\\varepsilon$ lần.",
        tag: "Điện trường & Điện môi",
        sourceBookId: "vat-ly-dai-cuong-tap-3-dien-hoc-q1",
        sourcePage: 8
      },
      {
        id: "qz-vl2-2",
        question: "Một tụ điện phẳng đã được tích điện rồi NGẮT KHỎI NGUỒN ($Q$ không đổi). Nếu đưa một tấm điện môi có hằng số $\\varepsilon > 1$ lấp đầy khoảng giữa hai bản tụ thì năng lượng điện trường của tụ thay đổi thế nào và vì sao?",
        options: [
          "Tăng lên $\\varepsilon$ lần vì điện dung $C$ tăng $\\varepsilon$ lần",
          "Không đổi vì điện tích $Q$ trên tụ không đổi",
          "Giảm đi $\\varepsilon$ lần vì lực điện trường hút tấm điện môi vào đã thực hiện công dương làm giảm dự trữ năng lượng",
          "Bằng $0$ vì điện môi trung hòa hết điện tích trên bản tụ"
        ],
        answerIndex: 2,
        explanation: "Vì tụ ngắt khỏi nguồn nên $Q = \\text{const}$. Khi thêm điện môi, $C' = \\varepsilon C$ tăng lên $\\varepsilon$ lần, do đó $W' = \\dfrac{Q^2}{2C'} = \\dfrac{W}{\\varepsilon}$ giảm đi $\\varepsilon$ lần. Phần năng lượng giảm đi chính là công dương mà lực điện trường thực hiện để hút tấm điện môi vào trong lòng tụ.",
        tag: "Tụ điện · Bản chất năng lượng",
        sourceBookId: "vat-ly-dai-cuong-tap-3-dien-hoc-q1",
        sourcePage: 78
      },
      {
        id: "qz-vl2-3",
        question: "Trong trạng thái cân bằng tĩnh điện của một vật dẫn đặc mang điện tích dương, phát biểu nào sau đây phản ánh ĐÚNG bản chất vật lý?",
        options: [
          "Điện tích phân bố đều khắp thể tích vật dẫn để lực đẩy cân bằng",
          "Cường độ điện trường bên trong vật dẫn bằng $0$, điện tích chỉ phân bố trên bề mặt ngoài và toàn bộ vật dẫn là khối đẳng thế",
          "Điện thế bên trong vật dẫn luôn bằng $0$",
          "Đường sức điện trường luôn tiếp tuyến với bề mặt vật dẫn"
        ],
        answerIndex: 1,
        explanation: "Nếu bên trong vật dẫn có $\\vec{E} \\neq 0$ thì các electron tự do sẽ tiếp tục chuyển động (trái giả thiết cân bằng). Do $\\vec{E} = 0$ mọi điểm bên trong nên $dV = -\\vec{E}\\cdot d\\vec{l} = 0$ (đẳng thế), và theo định lý O-G, không có điện tích dư bên trong mà toàn bộ dồn ra mặt ngoài.",
        tag: "Vật dẫn cân bằng tĩnh điện",
        sourceBookId: "vat-ly-dai-cuong-tap-3-dien-hoc-q1",
        sourcePage: 77
      },
      {
        id: "qz-vl2-4",
        question: "Theo Định lý Ostrogradsky-Gauss cho từ trường, từ thông gửi qua một mặt kín bất kỳ luôn bằng $0$ ($\\oint \\vec{B}\\cdot d\\vec{S} = 0$). Ý nghĩa vật lý sâu xa của kết quả này là gì?",
        options: [
          "Từ trường không có năng lượng bên trong mặt kín",
          "Trong tự nhiên không tồn tại 'điện tích từ' (đơn cực từ) độc lập; đường sức từ luôn là các đường cong khép kín",
          "Cảm ứng từ $\\vec{B}$ luôn bằng $0$ tại mọi điểm trên mặt kín",
          "Từ trường chỉ tồn tại khi có dòng điện xoay chiều"
        ],
        answerIndex: 1,
        explanation: "Khác với điện trường có các điện tích dương/âm cô lập làm nguồn/đích của đường sức, mọi nam châm luôn có cả hai cực Bắc–Nam. Do đó bao nhiêu đường sức đi vào mặt kín thì có bấy nhiêu đường sức đi ra, tổng từ thông luôn bằng $0$ (từ trường là trường xoáy).",
        tag: "Bản chất Từ trường",
        sourceBookId: "vat-ly-dai-cuong-tap-4-tu-hoc-q1",
        sourcePage: 7
      },
      {
        id: "qz-vl2-5",
        question: "Một hạt mang điện bay vào vùng có từ trường tĩnh đều $\\vec{B}$ với vận tốc $\\vec{v}$. Tại sao lực từ Lorentz $\\vec{F} = q(\\vec{v} \\times \\vec{B})$ KHÔNG BAO GIỜ làm thay đổi động năng của hạt?",
        options: [
          "Vì độ lớn của lực từ luôn bằng $0$",
          "Vì lực từ luôn vuông góc với vector vận tốc $\\vec{v}$ nên công suất tức thời $P = \\vec{F}\\cdot\\vec{v} = 0$",
          "Vì từ trường tĩnh luôn cùng phương với vận tốc $\\vec{v}$",
          "Vì khối lượng hạt mang điện quá nhỏ"
        ],
        answerIndex: 1,
        explanation: "Theo tính chất tích có hướng, $\\vec{F} = q(\\vec{v} \\times \\vec{B})$ luôn vuông góc với $\\vec{v}$. Do đó lực từ chỉ đóng vai trò lực hướng tâm làm thay đổi HƯỚNG chuyển động (uốn cong quỹ đạo) chứ không sinh công và không làm đổi độ lớn vận tốc hay động năng.",
        tag: "Lực từ Lorentz",
        sourceBookId: "vat-ly-dai-cuong-tap-4-tu-hoc-q1",
        sourcePage: 7
      },
      {
        id: "qz-vl2-6",
        question: "Ý nghĩa bản chất của dấu trừ ($-$) trong định luật Faraday $\\mathcal{E}_c = -\\dfrac{d\\Phi}{dt}$ là gì?",
        options: [
          "Suất điện động cảm ứng luôn có giá trị âm",
          "Định luật Lenz: dòng điện cảm ứng luôn có chiều tạo ra từ trường chống lại sự biến thiên của từ thông ban đầu (phù hợp bảo toàn năng lượng)",
          "Từ thông $\\Phi$ luôn giảm theo thời gian",
          "Chiều dòng điện cảm ứng luôn ngược chiều kim đồng hồ"
        ],
        answerIndex: 1,
        explanation: "Dấu trừ phản ánh định luật Lenz và là hệ quả tất yếu của định luật bảo toàn năng lượng: nếu dòng cảm ứng lại hỗ trợ sự tăng từ thông thì hệ sẽ tự sinh năng lượng vô hạn từ hư không!",
        tag: "Cảm ứng điện từ",
        sourceBookId: "vat-ly-dai-cuong-tap-4-tu-hoc-q1",
        sourcePage: 84
      },
      {
        id: "qz-vl2-7",
        question: "Khi đóng khóa $K$ nối nguồn một chiều $E$ vào mạch $RL$ nối tiếp, tại sao dòng điện không đạt ngay giá trị ổn định $E/R$ tại thời điểm $t = 0$?",
        options: [
          "Vì điện trở $R$ tại $t = 0$ bằng vô cùng",
          "Vì cuộn dây xuất hiện suất điện động tự cảm $\\mathcal{E}_{\\text{tc}} = -L\\dfrac{dI}{dt}$ chống lại sự tăng đột ngột của dòng điện",
          "Vì nguồn $E$ mất thời gian khởi động",
          "Vì dòng điện bị tích trữ dưới dạng điện tích trên lõi sắt"
        ],
        answerIndex: 1,
        explanation: "Cuộn cảm có tính 'quán tính điện từ': muốn dòng điện tăng từ $0$ lên $I$ cần cung cấp năng lượng từ trường $\\frac{1}{2}LI^2$ nên dòng không thể nhảy vọt tức thời. Dòng tăng theo quy luật mũ: $I(t) = \\dfrac{E}{R}\\left(1 - e^{-\\frac{R}{L}t}\\right)$.",
        tag: "Mạch RL · Tự cảm",
        sourceBookId: "vat-ly-dai-cuong-tap-4-tu-hoc-q1",
        sourcePage: 86
      },
      {
        id: "qz-vl2-8",
        question: "Trong mạch $RC$ nối tiếp đang nạp điện từ nguồn một chiều lý tưởng $E$, ở trạng thái xác lập sau thời gian rất dài ($t \\to \\infty$), điều nào sau đây đúng?",
        options: [
          "Dòng điện qua tụ đạt cực đại $I = E/R$, hiệu điện thế trên tụ $U_C = 0$",
          "Dòng điện qua tụ tiến về $0$ (tụ như hở mạch), hiệu điện thế trên tụ tiến tới $U_C = E$",
          "Cả dòng điện và hiệu điện thế trên tụ đều bằng $0$",
          "Năng lượng toàn bộ nguồn cung cấp đều chuyển thành năng lượng điện trường trên tụ, không có hao phí trên $R$"
        ],
        answerIndex: 1,
        explanation: "Khi $t \\to \\infty$, $q(t) = CE\\left(1 - e^{-\\frac{t}{RC}}\\right) \\to CE$, nên $U_C \\to E$ và dòng nạp $i(t) = \\dfrac{dq}{dt} \\to 0$. Lưu ý bản chất: trong quá trình nạp, đúng $50\\%$ năng lượng nguồn tỏa nhiệt trên $R$ và $50\\%$ tích trữ trên tụ!",
        tag: "Mạch RC · Quá trình nạp tụ",
        sourceBookId: "vat-ly-dai-cuong-tap-4-tu-hoc-q1",
        sourcePage: 85
      }
    ]
  };

  var SEED_DOCS = {};

  /* Non-destructive migration so already-saved seed cards upgrade to LaTeX while keeping user mastery & custom cards */
  function migrateSeedMathIfNeeded() {
    if (global.EE2000_SEED) {
      if (Array.isArray(global.EE2000_SEED.flashcards)) {
        SEED_FLASHCARDS["tin-hieu-he-thong"] = global.EE2000_SEED.flashcards;
      }
      if (Array.isArray(global.EE2000_SEED.quizzes)) {
        SEED_QUIZZES["tin-hieu-he-thong"] = global.EE2000_SEED.quizzes;
      }
      if (Array.isArray(global.EE2000_SEED.docs)) {
        SEED_DOCS["tin-hieu-he-thong"] = global.EE2000_SEED.docs;
      }
    }
    if (global.MLN_DATA) {
      if (Array.isArray(global.MLN_DATA.flashcards)) {
        SEED_FLASHCARDS["triet-hoc-mac-lenin"] = global.MLN_DATA.flashcards;
      }
      if (Array.isArray(global.MLN_DATA.quizzes)) {
        SEED_QUIZZES["triet-hoc-mac-lenin"] = global.MLN_DATA.quizzes;
      }
      if (global.MLN_DATA.doc) {
        SEED_DOCS["triet-hoc-mac-lenin"] = [global.MLN_DATA.doc];
      }
    }
    if (global.VL3_DATA) {
      if (Array.isArray(global.VL3_DATA.flashcards)) {
        var curVl3Seed = Array.isArray(SEED_FLASHCARDS["vat-ly-dai-cuong-3"]) ? SEED_FLASHCARDS["vat-ly-dai-cuong-3"] : [];
        var seenVl3Ids = {};
        curVl3Seed.forEach(function (c) { seenVl3Ids[c.id] = true; });
        global.VL3_DATA.flashcards.forEach(function (c) {
          if (!seenVl3Ids[c.id]) curVl3Seed.push(c);
        });
        SEED_FLASHCARDS["vat-ly-dai-cuong-3"] = curVl3Seed;
      }
      if (Array.isArray(global.VL3_DATA.quizzes)) {
        SEED_QUIZZES["vat-ly-dai-cuong-3"] = global.VL3_DATA.quizzes;
      }
      if (Array.isArray(global.VL3_DATA.docs)) {
        SEED_DOCS["vat-ly-dai-cuong-3"] = global.VL3_DATA.docs;
      }
    }
    if (global.VL2_DATA) {
      if (Array.isArray(global.VL2_DATA.docs)) {
        SEED_DOCS["vat-ly-dai-cuong-2"] = global.VL2_DATA.docs;
      }
      if (Array.isArray(global.VL2_DATA.flashcards)) {
        var curVl2Seed = Array.isArray(SEED_FLASHCARDS["vat-ly-dai-cuong-2"]) ? SEED_FLASHCARDS["vat-ly-dai-cuong-2"] : [];
        var seenVl2Ids = {};
        curVl2Seed.forEach(function (c) { seenVl2Ids[c.id] = true; });
        global.VL2_DATA.flashcards.forEach(function (c) {
          if (!seenVl2Ids[c.id]) curVl2Seed.push(c);
        });
        SEED_FLASHCARDS["vat-ly-dai-cuong-2"] = curVl2Seed;
      }
      if (Array.isArray(global.VL2_DATA.quizzes)) {
        var curVl2Qz = Array.isArray(SEED_QUIZZES["vat-ly-dai-cuong-2"]) ? SEED_QUIZZES["vat-ly-dai-cuong-2"] : [];
        var seenVl2QzIds = {};
        curVl2Qz.forEach(function (q) { seenVl2QzIds[q.id] = true; });
        global.VL2_DATA.quizzes.forEach(function (q) {
          if (!seenVl2QzIds[q.id]) curVl2Qz.push(q);
        });
        SEED_QUIZZES["vat-ly-dai-cuong-2"] = curVl2Qz;
      }
    }
    if (global.VL2_THEORY_DATA && global.VL2_THEORY_DATA.doc) {
      var existingVl2Docs = Array.isArray(SEED_DOCS["vat-ly-dai-cuong-2"]) ? SEED_DOCS["vat-ly-dai-cuong-2"].slice() : [];
      if (!existingVl2Docs.some(function (d) { return d && d.id === global.VL2_THEORY_DATA.doc.id; })) {
        existingVl2Docs.unshift(global.VL2_THEORY_DATA.doc);
      }
      SEED_DOCS["vat-ly-dai-cuong-2"] = existingVl2Docs;
    }
    if (global.TLH_DATA) {
      if (Array.isArray(global.TLH_DATA.flashcards)) {
        SEED_FLASHCARDS["tam-ly-hoc-ung-dung"] = global.TLH_DATA.flashcards;
      }
      if (Array.isArray(global.TLH_DATA.quizzes)) {
        SEED_QUIZZES["tam-ly-hoc-ung-dung"] = global.TLH_DATA.quizzes;
      }
    }

    var ver = readJson(SEED_VER_KEY) || 1;
    if (ver >= CURRENT_SEED_VER) return;

    // v13: Append newly added builtin subject "tam-ly-hoc-ung-dung" without touching user custom subjects or resurrecting deleted ones
    var savedSubjects = readJson(SUBJECTS_KEY);
    if (Array.isArray(savedSubjects) && ver < 13) {
      if (!savedSubjects.some(function (s) { return s && s.id === "tam-ly-hoc-ung-dung"; })) {
        var tlhDefault = DEFAULT_SUBJECTS.find(function (s) { return s.id === "tam-ly-hoc-ung-dung"; });
        if (tlhDefault) {
          savedSubjects.push(Object.assign({}, tlhDefault));
          writeJson(SUBJECTS_KEY, savedSubjects);
        }
      }
    }

    var fcMap = readJson(FLASHCARDS_KEY);
    if (fcMap) {
      if (Array.isArray(fcMap["vat-ly-dai-cuong-2"]) && ver < 3) {
        var prevMasteryById = {};
        var userCustomCards = [];
        fcMap["vat-ly-dai-cuong-2"].forEach(function (existing) {
          if (existing.id && existing.id.indexOf("fc-vl2-") === 0) {
            prevMasteryById[existing.id] = existing.mastery || 0;
          } else {
            userCustomCards.push(existing);
          }
        });

        var upgradedSeeds = SEED_FLASHCARDS["vat-ly-dai-cuong-2"].map(function (seedCard) {
          var inherited =
            prevMasteryById.hasOwnProperty(seedCard.id)
              ? prevMasteryById[seedCard.id]
              : prevMasteryById.hasOwnProperty(seedCard.parentId)
                ? prevMasteryById[seedCard.parentId]
                : 0;
          return Object.assign({}, seedCard, { mastery: inherited });
        });

        fcMap["vat-ly-dai-cuong-2"] = userCustomCards.concat(upgradedSeeds);
      }

      // v8: Append any newly verified PH1120 VL2 formula flashcards non-destructively
      if (Array.isArray(SEED_FLASHCARDS["vat-ly-dai-cuong-2"])) {
        var existingVl2 = Array.isArray(fcMap["vat-ly-dai-cuong-2"]) ? fcMap["vat-ly-dai-cuong-2"] : [];
        var existingVl2Ids = {};
        existingVl2.forEach(function (c) { if (c && c.id) existingVl2Ids[c.id] = true; });
        SEED_FLASHCARDS["vat-ly-dai-cuong-2"].forEach(function (seedCard) {
          if (!existingVl2Ids[seedCard.id]) {
            existingVl2.push(JSON.parse(JSON.stringify(seedCard)));
          }
        });
        fcMap["vat-ly-dai-cuong-2"] = existingVl2;
      }

      // v4 + v7: Seed VL3 atomic formula deck non-destructively (append any missing fc-vl3-* cards)
      if (Array.isArray(SEED_FLASHCARDS["vat-ly-dai-cuong-3"])) {
        var existingVl3 = Array.isArray(fcMap["vat-ly-dai-cuong-3"]) ? fcMap["vat-ly-dai-cuong-3"] : [];
        var existingVl3Ids = {};
        existingVl3.forEach(function (c) { if (c && c.id) existingVl3Ids[c.id] = true; });
        SEED_FLASHCARDS["vat-ly-dai-cuong-3"].forEach(function (seedCard) {
          if (!existingVl3Ids[seedCard.id]) {
            existingVl3.push(JSON.parse(JSON.stringify(seedCard)));
          }
        });
        fcMap["vat-ly-dai-cuong-3"] = existingVl3;
      }

      // v5: Seed EE2000 Tín hiệu hệ thống atomic formula deck if not yet present
      if (Array.isArray(SEED_FLASHCARDS["tin-hieu-he-thong"]) && (!Array.isArray(fcMap["tin-hieu-he-thong"]) || !fcMap["tin-hieu-he-thong"].some(function (c) { return c.id && c.id.indexOf("fc-thht-") === 0; }))) {
        var existingThht = Array.isArray(fcMap["tin-hieu-he-thong"]) ? fcMap["tin-hieu-he-thong"] : [];
        fcMap["tin-hieu-he-thong"] = existingThht.concat(JSON.parse(JSON.stringify(SEED_FLASHCARDS["tin-hieu-he-thong"])));
      }

      // v6: Seed Triết học Mác – Lênin atomic memory-anchor flashcards
      if (Array.isArray(SEED_FLASHCARDS["triet-hoc-mac-lenin"]) && (!Array.isArray(fcMap["triet-hoc-mac-lenin"]) || !fcMap["triet-hoc-mac-lenin"].some(function (c) { return c.id && c.id.indexOf("fc-mln-") === 0; }))) {
        var existingFcMln = Array.isArray(fcMap["triet-hoc-mac-lenin"]) ? fcMap["triet-hoc-mac-lenin"] : [];
        fcMap["triet-hoc-mac-lenin"] = existingFcMln.concat(JSON.parse(JSON.stringify(SEED_FLASHCARDS["triet-hoc-mac-lenin"])));
      }

      // v13: Seed Tâm lý học ứng dụng core concept flashcards non-destructively
      if (Array.isArray(SEED_FLASHCARDS["tam-ly-hoc-ung-dung"])) {
        var existingTlh = Array.isArray(fcMap["tam-ly-hoc-ung-dung"]) ? fcMap["tam-ly-hoc-ung-dung"] : [];
        var existingTlhIds = {};
        existingTlh.forEach(function (c) { if (c && c.id) existingTlhIds[c.id] = true; });
        SEED_FLASHCARDS["tam-ly-hoc-ung-dung"].forEach(function (seedCard) {
          if (!existingTlhIds[seedCard.id]) {
            existingTlh.push(JSON.parse(JSON.stringify(seedCard)));
          }
        });
        fcMap["tam-ly-hoc-ung-dung"] = existingTlh;
      }

      if (global.StudyFSRS) {
        Object.keys(fcMap).forEach(function (subId) {
          if (!Array.isArray(fcMap[subId])) return;
          fcMap[subId] = fcMap[subId].map(function (c) {
            c.fsrs = global.StudyFSRS.ensureCardFsrs(c);
            return c;
          });
        });
      }

      writeJson(FLASHCARDS_KEY, fcMap);
    }

    var qzMap = readJson(QUIZZES_KEY);
    if (qzMap) {
      var upsertSeedQuizzes = function (subId) {
        var seedList = SEED_QUIZZES[subId];
        if (!Array.isArray(seedList)) return;
        if (!Array.isArray(qzMap[subId])) {
          qzMap[subId] = JSON.parse(JSON.stringify(seedList));
          return;
        }
        var seedById = {};
        seedList.forEach(function (q) { seedById[q.id] = q; });
        var existingIds = {};
        qzMap[subId] = qzMap[subId].map(function (existing) {
          var eid = existing && existing.id;
          if (eid) existingIds[eid] = true;
          return eid && seedById[eid] ? Object.assign({}, seedById[eid]) : existing;
        });
        seedList.forEach(function (seedQz) {
          if (!existingIds[seedQz.id]) {
            qzMap[subId].push(JSON.parse(JSON.stringify(seedQz)));
          }
        });
      };

      upsertSeedQuizzes("vat-ly-dai-cuong-2");
      // v5: Seed EE2000 conceptual quizzes if not yet present
      if (Array.isArray(SEED_QUIZZES["tin-hieu-he-thong"]) && (!Array.isArray(qzMap["tin-hieu-he-thong"]) || !qzMap["tin-hieu-he-thong"].some(function (q) { return q.id && q.id.indexOf("qz-thht-") === 0; }))) {
        var existingQzThht = Array.isArray(qzMap["tin-hieu-he-thong"]) ? qzMap["tin-hieu-he-thong"] : [];
        qzMap["tin-hieu-he-thong"] = existingQzThht.concat(JSON.parse(JSON.stringify(SEED_QUIZZES["tin-hieu-he-thong"])));
      }
      // v6 + v9: Seed/update Triết học Mác – Lênin outline-aligned quizzes cleanly
      upsertSeedQuizzes("triet-hoc-mac-lenin");
      // v7 + v9: Seed/update Vật lý Đại cương 3 PH1131 outline-aligned quizzes cleanly
      upsertSeedQuizzes("vat-ly-dai-cuong-3");
      // v13: Seed/update Tâm lý học ứng dụng 100 verified MCQs cleanly
      upsertSeedQuizzes("tam-ly-hoc-ung-dung");
      writeJson(QUIZZES_KEY, qzMap);
    }

      // v6 + v7 + v10 + v11 + v12: Seed/enrich outline & theory documents cleanly without overwriting user edits
    var docMap = readJson(DOCS_KEY) || {};
    var docsDirty = false;
    function prependSeedDocs(subId) {
      var seedDocs = SEED_DOCS[subId];
      if (!Array.isArray(seedDocs) || !seedDocs.length) return;
      var curDocs = Array.isArray(docMap[subId]) ? docMap[subId] : [];
      var seedById = {};
      seedDocs.forEach(function (sd) { if (sd && sd.id) seedById[sd.id] = sd; });
      var seenDocIds = {};
      curDocs.forEach(function (d) {
        if (!d || !d.id) return;
        seenDocIds[d.id] = true;
        var sd = seedById[d.id];
        if (sd) {
          ["sourcePdfUrl", "sourcePdfTitle", "compiledPdfUrl", "compiledPdfTitle", "compiledPdfLabel", "externalUrl", "externalLabel"].forEach(function (field) {
            if (sd[field] && !d[field]) {
              d[field] = sd[field];
              docsDirty = true;
            }
          });
        }
      });
      var toPrepend = [];
      seedDocs.forEach(function (seedDoc) {
        if (!seenDocIds[seedDoc.id]) {
          toPrepend.push(JSON.parse(JSON.stringify(seedDoc)));
          docsDirty = true;
        }
      });
      if (toPrepend.length) {
        docMap[subId] = toPrepend.concat(curDocs);
      }
    }
    prependSeedDocs("triet-hoc-mac-lenin");
    prependSeedDocs("vat-ly-dai-cuong-3");
    prependSeedDocs("vat-ly-dai-cuong-2");
    prependSeedDocs("tin-hieu-he-thong");

    // v14: Refresh seed doc "doc-vl2-lythuyet-25cau" with unabridged 25-question revision + compiled PDF link
    if (ver < 14 && global.VL2_THEORY_DATA && global.VL2_THEORY_DATA.doc) {
      var updatedVl2TheoryDoc = global.VL2_THEORY_DATA.doc;
      var vl2DocsList = Array.isArray(docMap["vat-ly-dai-cuong-2"]) ? docMap["vat-ly-dai-cuong-2"] : [];
      for (var vi = 0; vi < vl2DocsList.length; vi++) {
        if (vl2DocsList[vi] && vl2DocsList[vi].id === updatedVl2TheoryDoc.id) {
          vl2DocsList[vi].title = updatedVl2TheoryDoc.title;
          vl2DocsList[vi].fileName = updatedVl2TheoryDoc.fileName;
          vl2DocsList[vi].content = updatedVl2TheoryDoc.content;
          vl2DocsList[vi].compiledPdfUrl = updatedVl2TheoryDoc.compiledPdfUrl;
          vl2DocsList[vi].compiledPdfTitle = updatedVl2TheoryDoc.compiledPdfTitle;
          vl2DocsList[vi].sourcePdfUrl = updatedVl2TheoryDoc.sourcePdfUrl;
          vl2DocsList[vi].sourcePdfTitle = updatedVl2TheoryDoc.sourcePdfTitle;
          vl2DocsList[vi].externalUrl = updatedVl2TheoryDoc.externalUrl;
          vl2DocsList[vi].externalLabel = updatedVl2TheoryDoc.externalLabel;
          vl2DocsList[vi].updatedAt = updatedVl2TheoryDoc.updatedAt;
          docsDirty = true;
          break;
        }
      }
    }

    if (docsDirty) {
      writeJson(DOCS_KEY, docMap);
    }

    writeJson(SEED_VER_KEY, CURRENT_SEED_VER);
  }

  migrateSeedMathIfNeeded();

  /* ========================================================================
     Subjects API
     ======================================================================== */

  function getSubjects() {
    var saved = readJson(SUBJECTS_KEY);
    if (!Array.isArray(saved)) {
      writeJson(SUBJECTS_KEY, DEFAULT_SUBJECTS);
      return DEFAULT_SUBJECTS.slice();
    }
    return saved;
  }

  function saveSubjects(list) {
    writeJson(SUBJECTS_KEY, list);
  }

  function addSubject(input) {
    var list = getSubjects();
    var slug = (input.name || "mon-hoc")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/đ/g, "d")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");
    var id = (slug || "mon") + "-" + Date.now().toString(36);
    var sub = {
      id: id,
      name: (input.name || "Môn học mới").trim(),
      code: (input.code || "MH").trim().toUpperCase(),
      color: input.color || "#274c77",
      description: (input.description || "Không gian tài liệu, công thức và trắc nghiệm ôn tập.").trim(),
      builtin: false
    };
    list.push(sub);
    saveSubjects(list);
    return sub;
  }

  function deleteSubject(subjectId) {
    var list = getSubjects().filter(function (s) {
      return s.id !== subjectId;
    });
    saveSubjects(list);
  }

  function getMissingBuiltinSubjects() {
    var existing = getSubjects();
    var existingIds = {};
    for (var i = 0; i < existing.length; i++) {
      existingIds[existing[i].id] = true;
    }
    return DEFAULT_SUBJECTS.filter(function (s) {
      return !existingIds[s.id];
    });
  }

  function restoreBuiltinSubjects() {
    var existing = getSubjects();
    var missing = getMissingBuiltinSubjects();
    if (!missing.length) return 0;
    var restored = [];
    for (var i = 0; i < missing.length; i++) {
      restored.push(Object.assign({}, missing[i]));
    }
    saveSubjects(existing.concat(restored));
    return restored.length;
  }

  function getSubjectById(id) {
    return getSubjects().find(function (s) {
      return s.id === id;
    }) || null;
  }

  function findSubjectByName(name) {
    var norm = (name || "").trim().toLowerCase();
    return getSubjects().find(function (s) {
      return s.name.toLowerCase() === norm || s.id === norm;
    }) || null;
  }

  /* ========================================================================
     Study Text Documents per Subject
     ======================================================================== */

  function getAllDocsMap() {
    var map = readJson(DOCS_KEY);
    if (!map) {
      var initial = JSON.parse(JSON.stringify(SEED_DOCS));
      writeJson(DOCS_KEY, initial);
      return initial;
    }
    return map;
  }

  function getDocs(subjectId) {
    var map = getAllDocsMap();
    return Array.isArray(map[subjectId]) ? map[subjectId] : [];
  }

  function getOriginalPdfs(subjectId) {
    var catalog = global.ORIGINAL_PDFS_CATALOG;
    return (catalog && Array.isArray(catalog[subjectId])) ? catalog[subjectId].slice() : [];
  }

  function addDoc(subjectId, doc) {
    var map = getAllDocsMap();
    if (!Array.isArray(map[subjectId])) map[subjectId] = [];
    var now = Date.now();
    var entry = {
      id: "doc-" + now + "-" + Math.random().toString(36).slice(2, 6),
      title: (doc.title || "Tài liệu chưa đặt tên").trim(),
      content: (doc.content || "").trim(),
      fileName: (doc.fileName || "").trim(),
      fileKind: (doc.fileKind || "text").trim(),
      hasOriginalFile: !!doc.hasOriginalFile,
      createdAt: now,
      updatedAt: now
    };
    map[subjectId].unshift(entry);
    writeJson(DOCS_KEY, map);
    return entry;
  }

  function updateDoc(subjectId, docId, updates) {
    var map = getAllDocsMap();
    var list = map[subjectId] || [];
    for (var i = 0; i < list.length; i++) {
      if (list[i].id === docId) {
        if (typeof updates.title === "string") list[i].title = updates.title.trim() || list[i].title;
        if (typeof updates.content === "string") list[i].content = updates.content.trim();
        list[i].updatedAt = Date.now();
        writeJson(DOCS_KEY, map);
        return list[i];
      }
    }
    return null;
  }

  function deleteDoc(subjectId, docId) {
    var map = getAllDocsMap();
    if (!Array.isArray(map[subjectId])) return;
    map[subjectId] = map[subjectId].filter(function (d) { return d.id !== docId; });
    writeJson(DOCS_KEY, map);
    if (global.StudyStorage && global.StudyStorage.deleteDocFile) {
      global.StudyStorage.deleteDocFile(docId);
    }
  }

  /* ========================================================================
     Flashcards API
     ======================================================================== */

  function getAllFlashcardsMap() {
    var map = readJson(FLASHCARDS_KEY);
    if (!map) {
      writeJson(FLASHCARDS_KEY, SEED_FLASHCARDS);
      return JSON.parse(JSON.stringify(SEED_FLASHCARDS));
    }
    return map;
  }

  function getFlashcards(subjectId) {
    var map = getAllFlashcardsMap();
    var list = Array.isArray(map[subjectId]) ? map[subjectId] : [];
    if (global.StudyFSRS) {
      var dirty = false;
      list.forEach(function (c) {
        if (!c.fsrs || typeof c.fsrs.state !== "string") {
          c.fsrs = global.StudyFSRS.ensureCardFsrs(c);
          dirty = true;
        }
      });
      if (dirty) {
        map[subjectId] = list;
        writeJson(FLASHCARDS_KEY, map);
      }
    }
    return list;
  }

  function addFlashcard(subjectId, card) {
    var map = getAllFlashcardsMap();
    if (!Array.isArray(map[subjectId])) map[subjectId] = [];
    var item = {
      id: "fc-" + Date.now() + "-" + Math.random().toString(36).slice(2, 6),
      front: (card.front || "").trim(),
      formula: (card.formula || "").trim(),
      back: (card.back || "").trim(),
      tag: (card.tag || "Công thức").trim(),
      sourceBookId: card.sourceBookId || "",
      sourcePage: card.sourcePage ? parseInt(card.sourcePage, 10) : 0,
      mastery: 0,
      fsrs: global.StudyFSRS ? global.StudyFSRS.createEmptyState() : null
    };
    map[subjectId].unshift(item);
    writeJson(FLASHCARDS_KEY, map);
    return item;
  }

  function updateFlashcard(subjectId, cardId, updates) {
    var map = getAllFlashcardsMap();
    var list = map[subjectId] || [];
    for (var i = 0; i < list.length; i++) {
      if (list[i].id === cardId) {
        if (typeof updates.front === "string") list[i].front = updates.front.trim();
        if (typeof updates.formula === "string") list[i].formula = updates.formula.trim();
        if (typeof updates.back === "string") list[i].back = updates.back.trim();
        if (typeof updates.tag === "string") list[i].tag = updates.tag.trim() || "Công thức";
        writeJson(FLASHCARDS_KEY, map);
        return list[i];
      }
    }
    return null;
  }

  function addFlashcardsBulk(subjectId, cards) {
    var map = getAllFlashcardsMap();
    if (!Array.isArray(map[subjectId])) map[subjectId] = [];
    var added = 0;
    cards.forEach(function (c, i) {
      if (!c.front) return;
      map[subjectId].push({
        id: "fc-" + Date.now() + "-" + i + "-" + Math.random().toString(36).slice(2, 5),
        front: String(c.front || "").trim(),
        formula: String(c.formula || "").trim(),
        back: String(c.back || "").trim(),
        tag: String(c.tag || "Từ tài liệu").trim(),
        sourceBookId: c.sourceBookId || "",
        sourcePage: c.sourcePage ? parseInt(c.sourcePage, 10) : 0,
        mastery: 0,
        fsrs: global.StudyFSRS ? global.StudyFSRS.createEmptyState() : null
      });
      added++;
    });
    writeJson(FLASHCARDS_KEY, map);
    return added;
  }

  function setCardMastery(subjectId, cardId, level) {
    var map = getAllFlashcardsMap();
    var list = map[subjectId] || [];
    for (var i = 0; i < list.length; i++) {
      if (list[i].id === cardId) {
        list[i].mastery = level;
        break;
      }
    }
    writeJson(FLASHCARDS_KEY, map);
  }

  /* ========================================================================
     FSRS-5 Settings, Review Persistence, Undo, Bury & Analytics Helpers
     ======================================================================== */

  function getFsrsSettings() {
    var defaults = global.StudyFSRS ? global.StudyFSRS.DEFAULT_SETTINGS : {
      desiredRetention: 0.90,
      newCardsPerDay: 20,
      maxIntervalDays: 365,
      interleaving: true,
      leechThreshold: 4,
      enableFuzz: true,
      showRecallInput: false
    };
    var saved = readJson(FSRS_SETTINGS_KEY) || {};
    return Object.assign({}, defaults, saved);
  }

  function saveFsrsSettings(partial) {
    var merged = Object.assign({}, getFsrsSettings(), partial || {});
    writeJson(FSRS_SETTINGS_KEY, merged);
    return merged;
  }

  function getAllLogsMap() {
    return readJson(FSRS_LOGS_KEY) || {};
  }

  function getReviewLogs(subjectId) {
    var map = getAllLogsMap();
    return Array.isArray(map[subjectId]) ? map[subjectId] : [];
  }

  function recordCardReview(subjectId, cardId, grade, thinkMs, customSettings) {
    if (!global.StudyFSRS) return null;
    var map = getAllFlashcardsMap();
    var list = map[subjectId] || [];
    var card = null;
    for (var i = 0; i < list.length; i++) {
      if (list[i].id === cardId) {
        card = list[i];
        break;
      }
    }
    if (!card) return null;

    var now = Date.now();
    var prevFsrs = JSON.parse(JSON.stringify(global.StudyFSRS.ensureCardFsrs(card, now)));
    var prevMastery = card.mastery || 0;
    var settings = customSettings || getFsrsSettings();
    var outcome = global.StudyFSRS.scheduleReview(card, grade, settings, now);

    card.fsrs = outcome.fsrs;
    card.mastery = global.StudyFSRS.deriveMasteryLevel(card.fsrs, now);
    writeJson(FLASHCARDS_KEY, map);

    // Append review log (cap at 1500 per subject so localStorage stays super lean)
    var logMap = getAllLogsMap();
    if (!Array.isArray(logMap[subjectId])) logMap[subjectId] = [];
    var logEntry = {
      id: "rl-" + now + "-" + Math.random().toString(36).slice(2, 5),
      cardId: cardId,
      grade: grade,
      prevState: prevFsrs.state,
      nextState: outcome.fsrs.state,
      stability: outcome.fsrs.stability,
      difficulty: outcome.fsrs.difficulty,
      scheduledDays: outcome.fsrs.scheduledDays,
      thinkMs: Math.min(120000, Math.max(0, Math.round(thinkMs || 0))),
      ts: now
    };
    logMap[subjectId].push(logEntry);
    if (logMap[subjectId].length > 1500) {
      logMap[subjectId] = logMap[subjectId].slice(-1500);
    }
    writeJson(FSRS_LOGS_KEY, logMap);

    return {
      card: card,
      outcome: outcome,
      snapshot: {
        subjectId: subjectId,
        cardId: cardId,
        prevFsrs: prevFsrs,
        prevMastery: prevMastery,
        logId: logEntry.id
      }
    };
  }

  function undoCardReview(snapshot) {
    if (!snapshot || !snapshot.subjectId || !snapshot.cardId) return false;
    var map = getAllFlashcardsMap();
    var list = map[snapshot.subjectId] || [];
    var found = false;
    for (var i = 0; i < list.length; i++) {
      if (list[i].id === snapshot.cardId) {
        list[i].fsrs = snapshot.prevFsrs;
        list[i].mastery = snapshot.prevMastery;
        found = true;
        break;
      }
    }
    if (!found) return false;
    writeJson(FLASHCARDS_KEY, map);

    if (snapshot.logId) {
      var logMap = getAllLogsMap();
      if (Array.isArray(logMap[snapshot.subjectId])) {
        logMap[snapshot.subjectId] = logMap[snapshot.subjectId].filter(function (l) {
          return l.id !== snapshot.logId;
        });
        writeJson(FSRS_LOGS_KEY, logMap);
      }
    }
    return true;
  }

  function buryCardToday(subjectId, cardId) {
    if (!global.StudyFSRS) return false;
    var map = getAllFlashcardsMap();
    var list = map[subjectId] || [];
    for (var i = 0; i < list.length; i++) {
      if (list[i].id === cardId) {
        list[i].fsrs = global.StudyFSRS.ensureCardFsrs(list[i]);
        list[i].fsrs.buriedUntil = global.StudyFSRS.endOfTodayMs();
        writeJson(FLASHCARDS_KEY, map);
        return true;
      }
    }
    return false;
  }

  function unburyAllToday(subjectId) {
    var map = getAllFlashcardsMap();
    var list = map[subjectId] || [];
    var changed = 0;
    list.forEach(function (c) {
      if (c.fsrs && c.fsrs.buriedUntil) {
        c.fsrs.buriedUntil = 0;
        changed++;
      }
    });
    if (changed) writeJson(FLASHCARDS_KEY, map);
    return changed;
  }

  function resetCardProgress(subjectId, cardId) {
    if (!global.StudyFSRS) return false;
    var map = getAllFlashcardsMap();
    var list = map[subjectId] || [];
    for (var i = 0; i < list.length; i++) {
      if (list[i].id === cardId) {
        list[i].fsrs = global.StudyFSRS.createEmptyState();
        list[i].mastery = 0;
        writeJson(FLASHCARDS_KEY, map);
        return true;
      }
    }
    return false;
  }

  function resetDeckProgress(subjectId) {
    if (!global.StudyFSRS) return 0;
    var map = getAllFlashcardsMap();
    var list = map[subjectId] || [];
    list.forEach(function (c) {
      c.fsrs = global.StudyFSRS.createEmptyState();
      c.mastery = 0;
    });
    writeJson(FLASHCARDS_KEY, map);
    return list.length;
  }

  function getSubjectDueSummary(subjectId) {
    var cards = getFlashcards(subjectId);
    if (!global.StudyFSRS) {
      var m = cards.filter(function (c) { return c.mastery === 2; }).length;
      return { total: cards.length, dueNow: cards.length - m, maturePct: cards.length ? Math.round((m / cards.length) * 100) : 0 };
    }
    var settings = getFsrsSettings();
    var logs = getReviewLogs(subjectId);
    var analytics = global.StudyFSRS.computeDeckAnalytics(cards, logs, settings);
    var q = global.StudyFSRS.buildSmartQueue(cards, settings, analytics.todayNew);
    var known = analytics.maturity.young + analytics.maturity.mature;
    return {
      total: cards.length,
      dueNow: q.counts.totalDue,
      newCount: q.counts.newCount,
      learningCount: q.counts.learningCount,
      reviewCount: q.counts.reviewCount,
      maturePct: cards.length ? Math.round((known / cards.length) * 100) : 0,
      avgR: analytics.avgRetrievability,
      streak: analytics.streak
    };
  }

  function deleteFlashcard(subjectId, cardId) {
    var map = getAllFlashcardsMap();
    if (!Array.isArray(map[subjectId])) return;
    map[subjectId] = map[subjectId].filter(function (c) { return c.id !== cardId; });
    writeJson(FLASHCARDS_KEY, map);
  }

  /* ========================================================================
     Quizzes API
     ======================================================================== */

  function getAllQuizzesMap() {
    var map = readJson(QUIZZES_KEY);
    if (!map) {
      writeJson(QUIZZES_KEY, SEED_QUIZZES);
      return JSON.parse(JSON.stringify(SEED_QUIZZES));
    }
    return map;
  }

  function getQuizzes(subjectId) {
    var map = getAllQuizzesMap();
    return Array.isArray(map[subjectId]) ? map[subjectId] : [];
  }

  function addQuiz(subjectId, q) {
    var map = getAllQuizzesMap();
    if (!Array.isArray(map[subjectId])) map[subjectId] = [];
    var item = {
      id: "qz-" + Date.now() + "-" + Math.random().toString(36).slice(2, 6),
      question: (q.question || "").trim(),
      options: (q.options || []).map(function (o) { return String(o || "").trim(); }),
      answerIndex: clampIdx(q.answerIndex, (q.options || []).length),
      explanation: (q.explanation || "").trim(),
      tag: (q.tag || "Hiểu bản chất").trim(),
      sourceBookId: q.sourceBookId || "",
      sourcePage: q.sourcePage ? parseInt(q.sourcePage, 10) : 0
    };
    map[subjectId].push(item);
    writeJson(QUIZZES_KEY, map);
    return item;
  }

  function addQuizzesBulk(subjectId, list) {
    var map = getAllQuizzesMap();
    if (!Array.isArray(map[subjectId])) map[subjectId] = [];
    var added = 0;
    list.forEach(function (q, i) {
      if (!q.question || !Array.isArray(q.options) || q.options.length < 2) return;
      map[subjectId].push({
        id: "qz-" + Date.now() + "-" + i + "-" + Math.random().toString(36).slice(2, 5),
        question: String(q.question).trim(),
        options: q.options.map(function (o) { return String(o || "").trim(); }),
        answerIndex: clampIdx(q.answerIndex, q.options.length),
        explanation: String(q.explanation || "").trim(),
        tag: String(q.tag || "Trắc nghiệm").trim(),
        sourceBookId: q.sourceBookId || "",
        sourcePage: q.sourcePage ? parseInt(q.sourcePage, 10) : 0
      });
      added++;
    });
    writeJson(QUIZZES_KEY, map);
    return added;
  }

  function deleteQuiz(subjectId, qId) {
    var map = getAllQuizzesMap();
    if (!Array.isArray(map[subjectId])) return;
    map[subjectId] = map[subjectId].filter(function (q) { return q.id !== qId; });
    writeJson(QUIZZES_KEY, map);
  }

  function clampIdx(idx, len) {
    var n = parseInt(idx, 10);
    if (isNaN(n) || n < 0) return 0;
    if (len > 0 && n >= len) return len - 1;
    return n;
  }

  /* ========================================================================
     Smart Text Parsers (Generate Flashcards & Quizzes from Pasted Docs)
     ======================================================================== */

  function parseTextToFlashcards(rawText, defaultTag) {
    var text = (rawText || "").trim();
    if (!text) return [];

    // 1. Try JSON array first
    if (text.charAt(0) === "[") {
      try {
        var parsed = JSON.parse(text);
        if (Array.isArray(parsed)) {
          return parsed
            .filter(function (x) { return x && x.front; })
            .map(function (x) {
              return {
                front: x.front,
                formula: x.formula || "",
                back: x.back || "",
                tag: x.tag || defaultTag || "Từ tài liệu"
              };
            });
        }
      } catch (e) {}
    }

    // 2. Line-by-line intelligent extraction:
    // Supports:
    //   "Tên công thức :: Công thức | Giải thích"
    //   "Tên công thức: Công thức | Giải thích"
    //   "- Khái niệm: Nội dung giải thích"
    var lines = text.split(/\r?\n/);
    var cards = [];
    lines.forEach(function (rawLine) {
      var line = rawLine.replace(/^\s*[-*•\d.)]+\s*/, "").trim();
      if (!line || line.length < 6) return;

      var front = "";
      var rest = "";

      if (line.indexOf("::") !== -1) {
        var p1 = line.split("::");
        front = p1[0].trim();
        rest = p1.slice(1).join("::").trim();
      } else if (line.indexOf(":") !== -1) {
        var colonIdx = line.indexOf(":");
        front = line.slice(0, colonIdx).trim();
        rest = line.slice(colonIdx + 1).trim();
      } else if (line.indexOf(" — ") !== -1 || line.indexOf(" - ") !== -1) {
        var sep = line.indexOf(" — ") !== -1 ? " — " : " - ";
        var sepIdx = line.indexOf(sep);
        front = line.slice(0, sepIdx).trim();
        rest = line.slice(sepIdx + sep.length).trim();
      }

      if (!front || !rest) return;

      var formula = "";
      var back = rest;

      if (rest.indexOf("|") !== -1) {
        var parts = rest.split("|");
        formula = parts[0].trim();
        back = parts.slice(1).join(" | ").trim();
      } else if (/[=∫∑√πλσμεωΦΔ]/.test(rest) && rest.length <= 90) {
        formula = rest;
        back = "";
      }

      cards.push({
        front: front,
        formula: formula,
        back: back,
        tag: defaultTag || "Từ tài liệu"
      });
    });

    return cards;
  }

  function parseTextToQuizzes(rawText, defaultTag) {
    var text = (rawText || "").trim();
    if (!text) return [];

    // 1. Try JSON array first
    if (text.charAt(0) === "[") {
      try {
        var parsed = JSON.parse(text);
        if (Array.isArray(parsed)) {
          return parsed.filter(function (x) {
            return x && x.question && Array.isArray(x.options) && x.options.length >= 2;
          });
        }
      } catch (e) {}
    }

    // 2. Parse structured Vietnamese quiz blocks:
    // Câu 1: ...
    // A. ...
    // B. ...
    // C. ...
    // D. ...
    // Đáp án: B
    // Giải thích: ...
    var blocks = text.split(/\n\s*\n+/);
    var results = [];

    blocks.forEach(function (block) {
      var lines = block.split(/\r?\n/).map(function (l) { return l.trim(); }).filter(Boolean);
      if (lines.length < 3) return;

      var questionLines = [];
      var options = [];
      var answerIndex = 0;
      var explanation = "";

      lines.forEach(function (line) {
        var optMatch = line.match(/^([A-Da-d])[.)]\s+(.+)$/);
        var ansMatch = line.match(/^(?:Đáp án|Dap an|Answer|ĐA)\s*[:\-]\s*([A-Da-d])/i);
        var expMatch = line.match(/^(?:Giải thích|Giai thich|Note|Bản chất)\s*[:\-]\s*(.+)$/i);

        if (ansMatch) {
          answerIndex = ansMatch[1].toUpperCase().charCodeAt(0) - 65;
        } else if (expMatch) {
          explanation = expMatch[1].trim();
        } else if (optMatch) {
          options.push(optMatch[2].trim());
        } else if (options.length === 0) {
          questionLines.push(line.replace(/^(?:Câu|Cau|Question|Q)\s*\d+\s*[:.)\-]?\s*/i, ""));
        } else if (explanation) {
          explanation += " " + line;
        }
      });

      if (questionLines.length && options.length >= 2) {
        results.push({
          question: questionLines.join(" ").trim(),
          options: options,
          answerIndex: clampIdx(answerIndex, options.length),
          explanation: explanation || "Xem lại lý thuyết trong tài liệu môn học để củng cố bản chất.",
          tag: defaultTag || "Tự tạo"
        });
      }
    });

    return results;
  }

  /* ========================================================================
     Collected Exams API (Built-in Seed Exams + User-Added Exams per Subject)
     ======================================================================== */

  function getExams(subjectId) {
    var seedMap = global.COLLECTED_EXAMS_SEED || {};
    var builtinList = Array.isArray(seedMap[subjectId]) ? seedMap[subjectId].slice() : [];
    var userMap = readJson(USER_EXAMS_KEY) || {};
    var userList = Array.isArray(userMap[subjectId]) ? userMap[subjectId] : [];
    return builtinList.concat(userList);
  }

  function addExam(subjectId, examObj) {
    var userMap = readJson(USER_EXAMS_KEY) || {};
    if (!Array.isArray(userMap[subjectId])) userMap[subjectId] = [];
    var item = {
      id: "uexam-" + Date.now() + "-" + Math.random().toString(36).slice(2, 5),
      title: (examObj.title || "Đề sưu tầm mới").trim(),
      source: (examObj.source || "Sưu tầm cá nhân").trim(),
      durationMin: parseInt(examObj.durationMin, 10) || 20,
      tag: (examObj.tag || "Đề tự thêm").trim(),
      builtin: false,
      questions: examObj.questions || []
    };
    userMap[subjectId].unshift(item);
    writeJson(USER_EXAMS_KEY, userMap);
    return item;
  }

  function deleteExam(subjectId, examId) {
    var userMap = readJson(USER_EXAMS_KEY) || {};
    if (!Array.isArray(userMap[subjectId])) return;
    userMap[subjectId] = userMap[subjectId].filter(function (e) { return e.id !== examId; });
    writeJson(USER_EXAMS_KEY, userMap);
  }

  function saveExamBestScore(examId, correct, total) {
    var map = readJson(EXAM_SCORES_KEY) || {};
    var pct = total > 0 ? Math.round((correct / total) * 100) : 0;
    var prev = map[examId];
    if (!prev || pct >= prev.pct) {
      map[examId] = { correct: correct, total: total, pct: pct, updatedAt: Date.now() };
      writeJson(EXAM_SCORES_KEY, map);
    }
    return map[examId];
  }

  function getExamBestScore(examId) {
    var map = readJson(EXAM_SCORES_KEY) || {};
    return map[examId] || null;
  }

  global.StudyCourses = {
    getSubjects: getSubjects,
    addSubject: addSubject,
    deleteSubject: deleteSubject,
    getMissingBuiltinSubjects: getMissingBuiltinSubjects,
    restoreBuiltinSubjects: restoreBuiltinSubjects,
    getSubjectById: getSubjectById,
    findSubjectByName: findSubjectByName,
    getDocs: getDocs,
    getOriginalPdfs: getOriginalPdfs,
    addDoc: addDoc,
    updateDoc: updateDoc,
    deleteDoc: deleteDoc,
    getFlashcards: getFlashcards,
    addFlashcard: addFlashcard,
    updateFlashcard: updateFlashcard,
    addFlashcardsBulk: addFlashcardsBulk,
    setCardMastery: setCardMastery,
    deleteFlashcard: deleteFlashcard,
    getFsrsSettings: getFsrsSettings,
    saveFsrsSettings: saveFsrsSettings,
    getReviewLogs: getReviewLogs,
    recordCardReview: recordCardReview,
    undoCardReview: undoCardReview,
    buryCardToday: buryCardToday,
    unburyAllToday: unburyAllToday,
    resetCardProgress: resetCardProgress,
    resetDeckProgress: resetDeckProgress,
    getSubjectDueSummary: getSubjectDueSummary,
    getQuizzes: getQuizzes,
    addQuiz: addQuiz,
    addQuizzesBulk: addQuizzesBulk,
    deleteQuiz: deleteQuiz,
    getExams: getExams,
    addExam: addExam,
    deleteExam: deleteExam,
    saveExamBestScore: saveExamBestScore,
    getExamBestScore: getExamBestScore,
    parseTextToFlashcards: parseTextToFlashcards,
    parseTextToQuizzes: parseTextToQuizzes
  };
})(window);
