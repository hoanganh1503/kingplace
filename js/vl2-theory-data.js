/**
 * Kingplace — Bộ 25 Câu Ôn tập Lý thuyết Tự luận Vật lý Đại cương 2 (PH1120 — HUST)
 * Nguồn gốc đối chiếu: "Bộ câu hỏi Lý thuyết VLDC2 2025.1 - CLB HTHT.pdf" (46 trang, Chương 1 -> Chương 9)
 * Nguyên tắc biên soạn:
 *   - Giữ ĐẦY ĐỦ 100% 25 câu hỏi (Câu 1 -> Câu 25) và toàn bộ ý hỏi phụ, chứng minh, ví dụ, kết luận của bản gốc.
 *   - Không cắt bỏ, không rút gọn, không gộp hay đảo vị trí ý giữa các câu.
 *   - Kiểm chứng vật lý/toán học độc lập và đính chính rõ ràng 18 lỗi toán, ký hiệu, thiếu ý & chính tả.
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
      original: "Định luật Coulomb bỏ dấu trị tuyệt đối ở $q_1 q_2$ trong biểu thức độ lớn lực; nguyên lý chồng chất viết $\\sum E_i$ thiếu dấu vectơ.",
      fixed: "Viết rõ $F = \\dfrac{1}{4\\pi\\varepsilon_0\\varepsilon}\\dfrac{|q_1 q_2|}{r^2}$ và $\\vec{E} = \\sum_{i=1}^n \\vec{E}_i$.",
      reason: "Độ lớn lực luôn không âm và nguyên lý chồng chất là phép cộng vectơ."
    },
    {
      id: "err-02",
      cau: 2,
      chapter: 1,
      severity: "nghiêm trọng",
      original: "Lưỡng cực thiếu quy ước chiều $\\vec{l}$; dây thẳng viết $dE = dE_y = dE\\cos\\alpha$; vành tròn dùng trùng $\\varphi$ cho cả góc phương vị và góc nghiêng; đĩa tròn viết $\\int_0^r \\dots dr$ trùng biến.",
      fixed: "Quy ước $\\vec{l}$ hướng từ $-q \\to +q$; phân biệt $dE_n = dE\\cos\\alpha$; vành tròn tách $\\varphi \\in [0, 2\\pi]$ và góc nghiêng $\\alpha$; đĩa tròn đặt bán kính $R$, biến tích phân $r \\in [0, R]$.",
      reason: "Tránh trùng biến tích phân và nhầm hướng của vectơ cường độ điện trường."
    },
    {
      id: "err-03",
      cau: 3,
      chapter: 1,
      severity: "nghiêm trọng",
      original: "Định lý O-G thiếu dấu vectơ $d\\vec{S}$, kết luận nhầm là \"từ thông\" và chỉ chứng minh cho mặt cầu; mặt phẳng vô hạn dùng $2\\pi r$ thay vì diện tích đáy $S$; hai mặt phẳng trái dấu viết $D = 2D_1 = \\dfrac{\\sigma}{\\varepsilon_0\\varepsilon}$.",
      fixed: "Sửa kết luận là **điện thông**; bổ sung chứng minh mặt kín bất kỳ qua góc khối $d\\Omega$; sửa đáy trụ thành $S$ ($2DS = \\sigma S \\Rightarrow E = \\dfrac{\\sigma}{2\\varepsilon_0\\varepsilon}$); hai mặt phẳng trái dấu: $D = |\\sigma|$, $E = \\dfrac{|\\sigma|}{\\varepsilon_0\\varepsilon}$; trụ rỗng nêu rõ $E(r<R) = 0$.",
      reason: "Nhầm chu vi $2\\pi r$ với diện tích $S$ và nhầm điện cảm $D$ với cường độ điện trường $E$."
    },
    {
      id: "err-04",
      cau: 4,
      chapter: 1,
      severity: "thiếu ý",
      original: "Chứng minh công lực tĩnh điện mới xét cho 1 điện tích điểm $q$, chưa nêu bước mở rộng cho hệ điện tích bất kỳ.",
      fixed: "Bổ sung bước áp dụng nguyên lý chồng chất $\\vec{E} = \\sum_{i=1}^n \\vec{E}_i$ để khẳng định $\\oint_C \\vec{E}\\cdot d\\vec{s} = 0$ đúng với mọi trường tĩnh điện.",
      reason: "Đảm bảo lập luận chặt chẽ theo barem tự luận HUST."
    },
    {
      id: "err-05",
      cau: 5,
      chapter: 1,
      severity: "thiếu ý · chính tả",
      original: "Lỗi đề mục \"Nếu định nghĩa\" và \"Ý nghĩa của mặt đẳng thế\"; chưa nêu rõ tính chất chiều đường sức so với điện thế.",
      fixed: "Sửa thành \"Nêu định nghĩa\", \"Tính chất của mặt đẳng thế\"; bổ sung tính chất thứ 4: đường sức điện luôn hướng từ nơi có điện thế cao sang nơi có điện thế thấp.",
      reason: "Chuẩn hóa thuật ngữ và liên kết trực tiếp với hệ thức $\\vec{E} = -\\text{grad}\\,V$."
    },
    {
      id: "err-06",
      cau: 6,
      chapter: 1,
      severity: "nghiêm trọng",
      original: "Viết sai dấu liên hệ $\\vec{E}d\\vec{s} = dV$, dính ký tự thừa `cos (I)`, thiếu dạng gradient và thiếu $V(r \\le R)$ bên trong mặt cầu.",
      fixed: "Sửa chuẩn: $\\vec{E}\\cdot d\\vec{s} = -dV \\Leftrightarrow dV = -E\\,ds\\cos\\alpha$, $E_s = -\\dfrac{\\partial V}{\\partial s}$, $\\vec{E} = -\\text{grad}\\,V$; bổ sung $V(r \\le R) = \\dfrac{q}{4\\pi\\varepsilon_0\\varepsilon R}$.",
      reason: "Sai dấu giữa $\\vec{E}\\cdot d\\vec{s}$ và $dV$ làm đảo ngược chiều điện trường."
    },
    {
      id: "err-07",
      cau: 7,
      chapter: 2,
      severity: "chính tả · ký hiệu",
      original: "Lỗi chính tả \"vật đẳng thể\", \"hiệu điện thể\" và sót mã lệnh thô `Rightarrow` trong bản PDF gốc.",
      fixed: "Sửa thành \"vật đẳng thế\", \"hiệu điện thế\", chuẩn hóa mũi tên suy ra $\\Rightarrow$ và giữ trọn phần điện dung vật dẫn cô lập kèm ví dụ $C = 1\\,\\text{F}$.",
      reason: "Đảm bảo chuẩn xác thuật ngữ vật lý và trình bày sạch đẹp."
    },
    {
      id: "err-08",
      cau: 8,
      chapter: 2,
      severity: "nghiêm trọng",
      original: "Tụ điện cầu tính $U = V_1 - V_2 = E\\cdot d = \\dfrac{Q}{4\\pi\\varepsilon_0\\varepsilon}\\left(\\dfrac{1}{R_1} - \\dfrac{1}{R_2}\\right)$ (áp dụng công thức của điện trường đều!).",
      fixed: "Điện trường trong tụ cầu không đều nên phải tính bằng tích phân: $U = \\int_{R_1}^{R_2} \\dfrac{Q}{4\\pi\\varepsilon_0\\varepsilon r^2}\\,dr = \\dfrac{Q(R_2 - R_1)}{4\\pi\\varepsilon_0\\varepsilon R_1 R_2}$.",
      reason: "Dùng $U = E\\cdot d$ cho tụ cầu là sai phương pháp nghiêm trọng dù trùng đáp số cuối."
    },
    {
      id: "err-09",
      cau: 9,
      chapter: 2,
      severity: "ký hiệu",
      original: "Dùng chữ hoa $W_e$ cho mật độ năng lượng điện trường, dễ trùng với năng lượng toàn phần $W$.",
      fixed: "Chuẩn hóa chữ thường $w_e = \\dfrac{W}{\\Delta V} = \\dfrac{1}{2}\\varepsilon_0\\varepsilon E^2 = \\dfrac{D^2}{2\\varepsilon_0\\varepsilon} = \\dfrac{1}{2}\\vec{D}\\cdot\\vec{E}$ và $W = \\int_V w_e\\,dV$.",
      reason: "Phân biệt rõ mật độ năng lượng ($w_e$, J/m³) với năng lượng ($W$, J)."
    },
    {
      id: "err-10",
      cau: 10,
      chapter: 3,
      severity: "thiếu ý · ký hiệu",
      original: "Dùng chữ hoa $\\vec{P}_{ei}$ cho mômen lưỡng cực phân tử; viết $\\vec{P}_e = \\varepsilon_0\\chi_e\\vec{E}$ mà không nêu điều kiện; thiếu định nghĩa góc $\\alpha$ khi chứng minh $\\sigma'$.",
      fixed: "Dùng chữ thường $\\vec{p}_{ei}$; nêu rõ điều kiện **điện môi đồng chất, đẳng hướng, tuyến tính**; định nghĩa $\\alpha = (\\vec{P}_e, \\vec{n})$ để suy $\\sigma' = P_e\\cos\\alpha = P_{en}$.",
      reason: "Trong tinh thể dị hướng, độ cảm điện $\\chi_e$ là tenxơ chứ không phải vô hướng."
    },
    {
      id: "err-11",
      cau: 12,
      chapter: 4,
      severity: "chính tả · diễn đạt",
      original: "Phần quy tắc chiều cảm ứng từ viết nhầm \"2 vectơ $d\\vec{l}, \\vec{r}, d\\vec{B}$ tạo thành tam diện thuận\".",
      fixed: "Sửa thành **3 vectơ** $d\\vec{l},\\; \\vec{r},\\; d\\vec{B}$ theo thứ tự đó tạo thành tam diện thuận; chuẩn hóa dấu tích có hướng $\\times$ trong dạng vectơ định luật Ampère và Biot–Savart–Laplace.",
      reason: "Tam diện thuận bắt buộc xác định bởi 3 vectơ."
    },
    {
      id: "err-12",
      cau: 13,
      chapter: 4,
      severity: "nghiêm trọng",
      original: "Đoạn dây thẳng đặt $\\dfrac{l}{R} = \\cot\\theta \\Rightarrow dl = \\dfrac{R\\,d\\theta}{\\sin^2\\theta}$ (mất dấu trừ vi phân) và dính lỗi gõ cận `I \\int_A B`.",
      fixed: "Đặt trục $y = -R\\cot\\theta$ hướng theo chiều dòng điện để $dy = +\\dfrac{R\\,d\\theta}{\\sin^2\\theta} > 0$, tích phân từ $\\theta_1 \\to \\theta_2$ cho $B = \\dfrac{\\mu\\mu_0 I}{4\\pi R}(\\cos\\theta_1 - \\cos\\theta_2)$.",
      reason: "Đạo hàm của $\\cot\\theta$ là $-1/\\sin^2\\theta$; chọn $y = -R\\cot\\theta$ giữ đúng dấu dương."
    },
    {
      id: "err-13",
      cau: 15,
      chapter: 4,
      severity: "nghiêm trọng",
      original: "Trường hợp 2 chứng minh định lý Ampère viết thừa nhân tử $\\varphi$ trong $\\oint_{1a2}\\varphi\\,d\\varphi$; ứng dụng ống dây thẳng dài viết $\\oint_C \\vec{H}\\cdot d\\vec{l} = n_0 I$ (đánh đồng lưu số với $H$).",
      fixed: "Sửa chứng minh TH2: $\\oint_C d\\varphi = \\int_{1a2} d\\varphi + \\int_{2b1} d\\varphi = \\Delta\\varphi - \\Delta\\varphi = 0$; solenoid dùng chu tuyến chữ nhật $abcd$: $\\oint \\vec{H}\\cdot d\\vec{l} = H\\cdot L = nI \\Rightarrow H = n_0 I$.",
      reason: "Hai lỗi toán học trực tiếp khi biến đổi tích phân đường."
    },
    {
      id: "err-14",
      cau: 16,
      chapter: 4,
      severity: "thiếu ý",
      original: "Phân tích khung dây chữ nhật quay trong từ trường đều nhưng bỏ sót công thức mômen ngẫu lực từ $\\vec{M}$.",
      fixed: "Bổ sung $\\vec{p}_m = I\\vec{S}$ và $\\vec{M} = \\vec{p}_m \\times \\vec{B}$ ($M = ISB\\sin\\alpha$).",
      reason: "Công thức trọng tâm nằm trong thang điểm tự luận Chương 4."
    },
    {
      id: "err-15",
      cau: 17,
      chapter: 4,
      severity: "chính tả · diễn đạt",
      original: "Đề bài viết \"bay và từ trường\"; phần đặc điểm viết \"2 vectơ $q\\vec{v}, \\vec{B}, \\vec{F}_L$\"; dễ nhầm $\\omega$ là tần số.",
      fixed: "Sửa thành \"bay vào từ trường\", **3 vectơ** $q\\vec{v},\\; \\vec{B},\\; \\vec{F}_L$ tạo thành tam diện thuận, phân biệt rõ tần số góc $\\omega = \\dfrac{|q|B}{m}$ và tần số $f = \\dfrac{|q|B}{2\\pi m}$.",
      reason: "Diễn đạt chính xác đại lượng động học tròn."
    },
    {
      id: "err-16",
      cau: 18,
      chapter: 5,
      severity: "thiếu ý · chính tả",
      original: "Nội dung PDF lỗi chữ \"hiện tượng Chiều điện từ\", \"Lenx\", thiếu công thức Faraday $\\mathcal{E}_c = -\\dfrac{d\\Phi_m}{dt}$ ở mục định luật cơ bản.",
      fixed: "Sửa \"Cảm ứng điện từ\", \"Lenz\"; ghi rõ $\\mathcal{E}_c = -\\dfrac{d\\Phi_m}{dt}$; hoàn thiện giải thích cơ chế hiệu ứng bề mặt cả khi $I$ tăng và khi $I$ giảm.",
      reason: "Đủ công thức định luật cơ bản và giải thích vật lý đầy đủ."
    },
    {
      id: "err-17",
      cau: 19,
      chapter: 5,
      severity: "ký hiệu",
      original: "Dùng chữ Hy Lạp $\\omega_m$ (dễ nhầm tần số góc) làm ký hiệu mật độ năng lượng từ trường.",
      fixed: "Đổi thành chữ Latin thường $w_m = \\dfrac{1}{2}\\mu\\mu_0 H^2 = \\dfrac{B^2}{2\\mu\\mu_0} = \\dfrac{1}{2}\\vec{B}\\cdot\\vec{H}$ và $W_m = \\int_V w_m\\,dV$.",
      reason: "Đồng nhất ký hiệu với mật độ năng lượng điện trường $w_e$ và tránh nhầm với $\\omega$."
    },
    {
      id: "err-18",
      cau: 20,
      chapter: 6,
      severity: "chính tả · thiếu ý",
      original: "PDF viết sai \"Bimus\", \"chiều tiền\"; chưa ghi biểu thức vectơ liên hệ ngược chiều giữa $\\vec{p}_m$ và $\\vec{l}$.",
      fixed: "Sửa \"Bismut (Bi)\", \"chiều tiến\"; bổ sung $\\vec{p}_m = -\\dfrac{e}{2m}\\vec{l}$ (do điện tích electron mang dấu âm).",
      reason: "Chuẩn hóa thuật ngữ và làm rõ bản chất cơ sở hiệu ứng nghịch từ."
    },
    {
      id: "err-19",
      cau: 21,
      chapter: 6,
      severity: "nghiêm trọng",
      original: "(1) Nghịch từ rơi mất mật độ nguyên tử $n_0$ trong $\\vec{J}$; (2) Xếp nhầm Niken ($\\text{Ni}$) vào nhóm chất thuận từ; (3) Định nghĩa Ferit từ còn sơ sài.",
      fixed: "(1) $\\vec{J} = -\\dfrac{n_0 e^2 Z \\overline{r^2}}{6m}\\vec{B}_0 \\Rightarrow \\chi_m = -\\dfrac{n_0 e^2 Z \\overline{r^2}}{6m}\\mu_0$; (2) Chuyển $\\text{Ni}$ sang **sắt từ** ($T_C \\approx 358^\\circ\\text{C}$), thuận từ ví dụ $\\text{Na, K, Al, Pt, O}_2$; (3) Bổ sung công thức Ferit $\\text{MeO}\\cdot\\text{Fe}_2\\text{O}_3$ và điện trở suất cao giảm tổn hao Foucault.",
      reason: "Mất $n_0$ làm sai thứ nguyên $\\vec{J}$; phân loại sai Ni là lỗi kiến thức cơ bản."
    },
    {
      id: "err-20",
      cau: 23,
      chapter: 7,
      severity: "chính tả",
      original: "Bản PDF viết \"Jun Lenxơ\" và trình bày thiếu song song cả hai dạng tích phân – vi phân của hệ Maxwell.",
      fixed: "Sửa \"Joule–Lenz\", trình bày đầy đủ 4 phương trình Maxwell dạng tích phân & vi phân cùng 3 phương trình vật chất môi trường.",
      reason: "Dễ học thuộc và áp dụng khi viết hệ phương trình Maxwell."
    },
    {
      id: "err-21",
      cau: 24,
      chapter: 8,
      severity: "nghiêm trọng",
      original: "(1) Tích phân $q = \\int_0^t I_0\\cos(\\omega_0 t + \\varphi)dt$ bỏ sót cận dưới $0$; (2) Ký hiệu nguồn $\\xi_n$ và trùng $I_0$ cho cả tắt dần và cưỡng bức; (3) **Sai dấu pha cưỡng bức**: viết $\\cot\\Phi = -\\dfrac{\\Omega L - 1/(\\Omega C)}{R}$ khi $\\xi = \\xi_0\\sin\\Omega t,\\; I = I_0\\cos(\\Omega t + \\Phi)$.",
      fixed: "(1) Lấy nguyên hàm hằng số $0$: $q = \\dfrac{I_0}{\\omega_0}\\sin(\\omega_0 t + \\varphi)$; (2) Sửa $\\xi_0$ và dùng $A_0$ cho phần quá độ; (3) Đính chính dấu **CỘNG**: $\\cot\\Phi = +\\dfrac{\\Omega L - 1/(\\Omega C)}{R}$ (tương đương $I = I_0\\sin(\\Omega t - \\varphi)$ với $\\tan\\varphi = \\dfrac{\\Omega L - 1/(\\Omega C)}{R}$) và nêu rõ cộng hưởng $\\Omega_{\\text{ch}} = \\dfrac{1}{\\sqrt{LC}}$.",
      reason: "Kiểm chứng với mạch thuần cảm ($R \\to 0^+$): dòng trễ pha $\\pi/2$ nên $\\Phi = -\\pi/2 - \\alpha \\Rightarrow \\cot\\Phi = +\\tan\\alpha > 0$."
    },
    {
      id: "err-22",
      cau: 25,
      chapter: 9,
      severity: "chính tả · thiếu ý",
      original: "Lỗi chính tả \"Tích chất\", \"nó bước sóng\", \"tọa đô\"; thiếu dạng tích phân tường minh của năng thông điện từ.",
      fixed: "Sửa thành \"Tính chất\", \"nó có bước sóng\", \"tọa độ\"; bổ sung $\\Phi = \\int_{(S)} \\vec{\\mathcal{P}}\\cdot d\\vec{S}$ và cường độ sóng trung bình $I_{\\text{sóng}} = \\dfrac{1}{2}E_m H_m$.",
      reason: "Đủ toàn bộ nội dung mục năng lượng & năng thông sóng điện từ."
    }
  ];

  var QUESTIONS = [
    {
      num: 1,
      chapter: 1,
      chapterName: "Chương 1 · Điện trường tĩnh",
      pdfPages: "Trang 4–5",
      title: "Định luật Coulomb, Định nghĩa điện trường, Véctơ cường độ điện trường & Nguyên lý chồng chất",
      prompt: "Phát biểu định luật Coulomb. Định nghĩa điện trường. Nêu đặc điểm của véctơ cường độ điện trường. Phát biểu nguyên lý chồng chất điện trường.",
      rubric: [
        "Định luật Coulomb (phát biểu đầy đủ, $F = \\dfrac{1}{4\\pi\\varepsilon_0\\varepsilon}\\dfrac{|q_1 q_2|}{r^2}$, dạng vectơ và các hằng số $\\varepsilon_0, k$).",
        "Định nghĩa điện trường (môi trường vật chất bao quanh điện tích, tính chất cơ bản tác dụng lực tĩnh điện).",
        "Đặc điểm véctơ cường độ điện trường $\\vec{E} = \\vec{F}/q_0$: điểm đặt, phương, chiều (xét $q_0>0$ và $q_0<0$), độ lớn, đơn vị V/m.",
        "Nguyên lý chồng chất điện trường dạng vectơ: $\\vec{E} = \\sum_{i=1}^n \\vec{E}_i$ (và ghi chú liên hệ $\\vec{D} = \\varepsilon_0\\varepsilon\\vec{E}$)."
      ],
      corrections: [
        "Đính chính ký hiệu PDF (Câu 1): Giữ trị tuyệt đối $|q_1 q_2|$ trong biểu thức độ lớn lực Coulomb và bổ sung dấu vectơ cho $\\vec{E}_i$ trong $\\vec{E} = \\sum_{i=1}^n \\vec{E}_i$."
      ],
      sections: [
        {
          heading: "1. Định luật Coulomb",
          lines: [
            "**Phát biểu**: Lực tương tác tĩnh điện giữa hai điện tích điểm $q_1, q_2$ đứng yên đặt trong môi trường đồng chất, đẳng hướng có hằng số điện môi $\\varepsilon$ có phương nằm trên đường thẳng nối hai điện tích (đẩy nhau nếu cùng dấu, hút nhau nếu trái dấu), có độ lớn tỷ lệ thuận với tích độ lớn của hai điện tích và tỷ lệ nghịch với bình phương khoảng cách $r$ giữa chúng.",
            "$$F = \\dfrac{1}{4\\pi\\varepsilon_0\\varepsilon}\\cdot\\dfrac{|q_1 q_2|}{r^2}$$",
            "Trong đó $\\varepsilon_0 = 8{,}86\\cdot 10^{-12}\\,\\text{C}^2/(\\text{N}\\cdot\\text{m}^2)$ là hằng số điện; trong chân không ($\\varepsilon = 1$) ta có $k = \\dfrac{1}{4\\pi\\varepsilon_0} \\approx 9\\cdot 10^9\\,\\text{N}\\cdot\\text{m}^2/\\text{C}^2$.",
            "**Dạng vectơ** (lực do $q_1$ tác dụng lên $q_2$, với $\\vec{r}_{12}$ hướng từ $q_1$ tới $q_2$):",
            "$$\\vec{F}_{12} = \\dfrac{q_1 q_2}{4\\pi\\varepsilon_0\\varepsilon r_{12}^2}\\cdot\\dfrac{\\vec{r}_{12}}{r_{12}}$$"
          ]
        },
        {
          heading: "2. Định nghĩa điện trường",
          lines: [
            "**Điện trường** là môi trường vật chất đặc biệt tồn tại xung quanh các điện tích và truyền tương tác giữa các điện tích.",
            "**Tính chất cơ bản của điện trường** là tác dụng lực tĩnh điện lên mọi điện tích khác đặt trong nó. Để nghiên cứu điện trường tại một điểm, người ta đặt vào điểm đó một **điện tích thử $q_0$** (có kích thước và độ lớn đủ nhỏ để không làm thay đổi điện trường đang xét)."
          ]
        },
        {
          heading: "3. Đặc điểm của véctơ cường độ điện trường",
          lines: [
            "Đại lượng đặc trưng cho điện trường tại mỗi điểm về phương diện tác dụng lực là **véctơ cường độ điện trường $\\vec{E}$**, định nghĩa bằng tỉ số giữa lực tĩnh điện $\\vec{F}$ tác dụng lên điện tích thử $q_0$ đặt tại điểm đó và điện tích $q_0$:",
            "$$\\vec{E} = \\dfrac{\\vec{F}}{q_0}$$",
            "- **Điểm đặt**: Tại điểm đang xét trong điện trường.",
            "- **Phương**: Trùng với phương của lực tĩnh điện $\\vec{F}$ tác dụng lên điện tích thử $q_0$.",
            "- **Chiều**: Cùng chiều với $\\vec{F}$ nếu $q_0 > 0$, ngược chiều với $\\vec{F}$ nếu $q_0 < 0$.",
            "- **Độ lớn**: $E = \\dfrac{F}{|q_0|}$ — có trị số bằng độ lớn lực điện tác dụng lên một đơn vị điện tích dương đặt tại điểm đang xét.",
            "- **Đơn vị**: V/m (hoặc N/C).",
            "*(Chú thích mở rộng)*: Trong môi trường đồng chất, đẳng hướng, người ta còn dùng **véctơ điện cảm** $\\vec{D} = \\varepsilon_0\\varepsilon\\vec{E}$ (đơn vị $\\text{C/m}^2$)."
          ]
        },
        {
          heading: "4. Nguyên lý chồng chất điện trường",
          lines: [
            "Cường độ điện trường tổng hợp $\\vec{E}$ tại một điểm $M$ do một hệ $n$ điện tích điểm $q_1, q_2, \\dots, q_n$ gây ra bằng tổng véctơ các cường độ điện trường thành phần do từng điện tích điểm gây ra tại điểm đó (khi coi như các điện tích còn lại không có mặt):",
            "$$\\vec{E} = \\vec{E}_1 + \\vec{E}_2 + \\dots + \\vec{E}_n = \\sum_{i=1}^n \\vec{E}_i$$"
          ]
        }
      ]
    },
    {
      num: 2,
      chapter: 1,
      chapterName: "Chương 1 · Điện trường tĩnh",
      pdfPages: "Trang 5–6",
      title: "Xác định $\\vec{E}$ của điện tích điểm, hệ gián đoạn, hệ liên tục & 4 áp dụng",
      prompt: "Nêu cách xác định véctơ cường độ điện trường của điện tích điểm, hệ điện tích điểm phân bố gián đoạn và hệ điện tích phân bố liên tục. Áp dụng cho lưỡng cực điện, dây dẫn thẳng dài (vô hạn), vành tròn, đĩa tròn tích điện đều.",
      rubric: [
        "Đủ 3 cách xác định: điện tích điểm, hệ điện tích điểm phân bố gián đoạn, hệ điện tích phân bố liên tục ($dq = \\lambda\\,dl,\\; \\sigma\\,dS,\\; \\rho\\,dV$).",
        "Lưỡng cực điện: $\\vec{p}_e = q\\vec{l}$ ($-q \\to +q$), chứng minh đầy đủ trên đường trung trực và trên đường trục ($r \\gg l$).",
        "Dây dẫn thẳng dài: thiết lập $dE_n = dE\\cos\\alpha$ cho đoạn hữu hạn rồi lấy giới hạn vô hạn $E = \\dfrac{|\\lambda|}{2\\pi\\varepsilon_0\\varepsilon h}$.",
        "Vành tròn tích điện đều trên trục (tách $\\varphi$ và $\\alpha$): $E = \\dfrac{qh}{4\\pi\\varepsilon_0\\varepsilon(R^2+h^2)^{3/2}}$; Đĩa tròn (tích phân $r \\in [0, R]$): $E = \\dfrac{\\sigma}{2\\varepsilon_0\\varepsilon}\\left(1 - \\dfrac{h}{\\sqrt{R^2+h^2}}\\right)$ và hệ quả $R\\to\\infty$."
      ],
      corrections: [
        "Khôi phục đầy đủ toàn bộ Phần 1 (3 cách xác định $\\vec{E}$) bị thiếu ở bản trước.",
        "Đính chính 4 lỗi PDF: (1) Quy ước chiều $\\vec{l}$ từ $-q \\to +q$; (2) Dây thẳng đổi $dE = dE_y = dE\\cos\\alpha$ thành $dE_n = dE\\cos\\alpha$; (3) Vành tròn tách góc phương vị $\\varphi$ khỏi góc nghiêng $\\alpha$; (4) Đĩa tròn dùng bán kính $R$, biến tích phân $r \\in [0, R]$."
      ],
      sections: [
        {
          heading: "1. Cách xác định $\\vec{E}$ của điện tích điểm, hệ gián đoạn và hệ liên tục",
          lines: [
            "**(a) Một điện tích điểm $q$**: Xét điện tích thử $q_0$ đặt tại $M$ xác định bởi véctơ vị trí $\\vec{r}$ (gốc tại $q$, ngọn tại $M$). Từ định luật Coulomb và định nghĩa $\\vec{E} = \\vec{F}/q_0$:",
            "$$\\vec{E} = \\dfrac{q}{4\\pi\\varepsilon_0\\varepsilon r^2}\\cdot\\dfrac{\\vec{r}}{r}, \\qquad E = \\dfrac{|q|}{4\\pi\\varepsilon_0\\varepsilon r^2}$$",
            "Nếu $q > 0$, $\\vec{E}$ hướng ra xa $q$; nếu $q < 0$, $\\vec{E}$ hướng về phía $q$.",
            "**(b) Hệ điện tích điểm phân bố gián đoạn** ($q_1, q_2, \\dots, q_n$): Áp dụng nguyên lý chồng chất điện trường, với $\\vec{r}_i$ là véctơ vị trí từ $q_i$ đến điểm xét $M$:",
            "$$\\vec{E} = \\sum_{i=1}^n \\vec{E}_i = \\sum_{i=1}^n \\dfrac{q_i}{4\\pi\\varepsilon_0\\varepsilon r_i^2}\\cdot\\dfrac{\\vec{r}_i}{r_i}$$",
            "**(c) Hệ điện tích phân bố liên tục**: Chia vật tích điện thành vô số phần tử vô cùng nhỏ sao cho mỗi phần tử coi là một điện tích điểm $dq$ (tùy phân bố: dây $dq = \\lambda\\,dl$, mặt $dq = \\sigma\\,dS$, khối $dq = \\rho\\,dV$). Mỗi phần tử $dq$ gây ra tại $M$ cường độ điện trường nguyên tố $d\\vec{E} = \\dfrac{dq}{4\\pi\\varepsilon_0\\varepsilon r^2}\\cdot\\dfrac{\\vec{r}}{r}$. Theo nguyên lý chồng chất:",
            "$$\\vec{E} = \\int_{\\text{vật}} d\\vec{E} = \\int_{\\text{vật}} \\dfrac{dq}{4\\pi\\varepsilon_0\\varepsilon r^2}\\cdot\\dfrac{\\vec{r}}{r}$$"
          ]
        },
        {
          heading: "2. Áp dụng 1 — Lưỡng cực điện",
          lines: [
            "Lưỡng cực điện gồm hai điện tích điểm $+q$ và $-q$ ($q > 0$) cách nhau một khoảng rất nhỏ $l$. Mômen lưỡng cực điện định nghĩa bởi $\\vec{p}_e = q\\vec{l}$, với véctơ $\\vec{l}$ hướng từ **$-q$ đến $+q$**.",
            "- **Trên đường trung trực** (điểm $M$ cách trung điểm $O$ đoạn $r \\gg l$): Khoảng cách từ $+q$ và $-q$ tới $M$ đều là $R = \\sqrt{r^2 + l^2/4}$. Do đó $E_+ = E_- = \\dfrac{q}{4\\pi\\varepsilon_0\\varepsilon R^2}$. Theo đối xứng, thành phần dọc đường trung trực triệt tiêu; thành phần song song $\\vec{l}$ cộng lại và hướng ngược chiều $\\vec{p}_e$:",
            "$$E = 2E_+\\dfrac{l/2}{R} = \\dfrac{ql}{4\\pi\\varepsilon_0\\varepsilon(r^2 + l^2/4)^{3/2}} \\approx \\dfrac{p_e}{4\\pi\\varepsilon_0\\varepsilon r^3}$$",
            "Dạng véctơ: $\\vec{E} = -\\dfrac{\\vec{p}_e}{4\\pi\\varepsilon_0\\varepsilon r^3}$ (ngược chiều $\\vec{p}_e$).",
            "- **Trên đường trục lưỡng cực** (điểm $M$ cách $O$ đoạn $r \\gg l$, cùng phía với $+q$): Hai véctơ $\\vec{E}_+, \\vec{E}_-$ cùng phương ngược chiều, $\\vec{E}_+$ mạnh hơn hướng cùng chiều $\\vec{p}_e$:",
            "$$E = \\dfrac{q}{4\\pi\\varepsilon_0\\varepsilon}\\left[\\dfrac{1}{(r - l/2)^2} - \\dfrac{1}{(r + l/2)^2}\\right] = \\dfrac{2qlr}{4\\pi\\varepsilon_0\\varepsilon(r^2 - l^2/4)^2} \\approx \\dfrac{2p_e}{4\\pi\\varepsilon_0\\varepsilon r^3}$$"
          ]
        },
        {
          heading: "3. Áp dụng 2 — Dây dẫn thẳng dài (vô hạn) tích điện đều",
          lines: [
            "Xét dây dẫn thẳng $AB$ tích điện đều với mật độ điện dài $\\lambda$, điểm $M$ cách đường thẳng chứa dây khoảng vuông góc $MH = h$. Chọn gốc tọa độ tại $H$, trục $Hy$ dọc dây. Phần tử $dy$ mang điện $dq = \\lambda\\,dy$ nhìn từ $M$ dưới góc $\\alpha$ so với $MH$ ($y = h\\tan\\alpha \\Rightarrow dy = \\dfrac{h\\,d\\alpha}{\\cos^2\\alpha}$, khoảng cách $r = \\dfrac{h}{\\cos\\alpha}$).",
            "Chiếu $d\\vec{E}$ lên phương pháp tuyến ($n$) vuông góc dây và phương tiếp tuyến ($t$) dọc dây:",
            "$$dE_n = dE\\cos\\alpha = \\dfrac{\\lambda\\,dy\\cos\\alpha}{4\\pi\\varepsilon_0\\varepsilon r^2} = \\dfrac{\\lambda\\cos\\alpha\\,d\\alpha}{4\\pi\\varepsilon_0\\varepsilon h}$$",
            "$$dE_t = dE\\sin\\alpha = \\dfrac{\\lambda\\sin\\alpha\\,d\\alpha}{4\\pi\\varepsilon_0\\varepsilon h}$$",
            "Tích phân từ đầu $A$ (góc $\\alpha_1$) đến đầu $B$ (góc $\\alpha_2$) của đoạn dây hữu hạn:",
            "$$E_n = \\dfrac{\\lambda}{4\\pi\\varepsilon_0\\varepsilon h}(\\sin\\alpha_2 - \\sin\\alpha_1), \\qquad E_t = \\dfrac{\\lambda}{4\\pi\\varepsilon_0\\varepsilon h}(\\cos\\alpha_1 - \\cos\\alpha_2)$$",
            "Khi dây **thẳng dài vô hạn** ($\\alpha_1 \\to -\\pi/2$, $\\alpha_2 \\to +\\pi/2$), thành phần dọc dây triệt tiêu ($E_t = 0$) và:",
            "$$E = E_n = \\dfrac{|\\lambda|}{2\\pi\\varepsilon_0\\varepsilon h}$$"
          ]
        },
        {
          heading: "4. Áp dụng 3 — Vành tròn mảnh tích điện đều",
          lines: [
            "Xét vành tròn tâm $O$ bán kính $R$ tích điện đều $q$. Tính $\\vec{E}$ tại điểm $M$ nằm trên trục vuông góc mặt phẳng vành, cách tâm $O$ đoạn $h$. Chia vành thành các cung nhỏ ứng với góc phương vị $d\\varphi$ ($\\varphi \\in [0, 2\\pi]$) mang điện tích $dq = \\dfrac{q}{2\\pi}\\,d\\varphi$. Mỗi phần tử cách $M$ một đoạn không đổi $r = \\sqrt{R^2 + h^2}$, hợp với trục góc nghiêng $\\alpha$ sao cho $\\cos\\alpha = \\dfrac{h}{\\sqrt{R^2 + h^2}}$.",
            "Do tính đối xứng trục, các thành phần vuông góc trục triệt tiêu đôi một; chỉ còn thành phần dọc trục:",
            "$$dE_x = dE\\cos\\alpha = \\dfrac{dq}{4\\pi\\varepsilon_0\\varepsilon(R^2 + h^2)}\\cdot\\dfrac{h}{\\sqrt{R^2 + h^2}} = \\dfrac{qh}{8\\pi^2\\varepsilon_0\\varepsilon(R^2 + h^2)^{3/2}}\\,d\\varphi$$",
            "Tích phân theo $\\varphi$ từ $0$ đến $2\\pi$:",
            "$$E = \\int_0^{2\\pi} dE_x = \\dfrac{qh}{4\\pi\\varepsilon_0\\varepsilon(R^2 + h^2)^{3/2}}$$",
            "*(Nhận xét)*: Tại tâm vành ($h = 0$) thì $E = 0$; ở rất xa ($h \\gg R$) thì $E \\approx \\dfrac{q}{4\\pi\\varepsilon_0\\varepsilon h^2}$ (như một điện tích điểm)."
          ]
        },
        {
          heading: "5. Áp dụng 4 — Đĩa tròn phẳng tích điện đều",
          lines: [
            "Xét đĩa tròn bán kính $R$ tích điện đều với mật độ điện mặt $\\sigma$. Tính $\\vec{E}$ tại điểm $M$ trên trục đĩa, cách tâm đoạn $h > 0$. Chia đĩa thành các vành khăn đồng tâm bán kính $r$ ($0 \\le r \\le R$), bề rộng $dr$, diện tích $dS = 2\\pi r\\,dr$, mang điện tích $dq = \\sigma\\,dS = 2\\pi\\sigma r\\,dr$. Áp dụng kết quả vành tròn ở mục 4:",
            "$$dE = \\dfrac{h\\,dq}{4\\pi\\varepsilon_0\\varepsilon(r^2 + h^2)^{3/2}} = \\dfrac{\\sigma h}{2\\varepsilon_0\\varepsilon}\\cdot\\dfrac{r\\,dr}{(r^2 + h^2)^{3/2}}$$",
            "Đặt $u = r^2 + h^2 \\Rightarrow du = 2r\\,dr$ và tích phân từ $r = 0$ đến $r = R$:",
            "$$\\begin{aligned} E &= \\dfrac{\\sigma h}{4\\varepsilon_0\\varepsilon}\\int_{h^2}^{R^2+h^2} u^{-3/2}\\,du = \\dfrac{\\sigma h}{2\\varepsilon_0\\varepsilon}\\left[\\dfrac{-1}{\\sqrt{u}}\\right]_{h^2}^{R^2+h^2} \\\\ &= \\dfrac{\\sigma}{2\\varepsilon_0\\varepsilon}\\left(1 - \\dfrac{h}{\\sqrt{R^2 + h^2}}\\right) \\end{aligned}$$",
            "*(Hệ quả)*: Khi $R \\to \\infty$ (đĩa rộng thành mặt phẳng vô hạn), ta thu được $E = \\dfrac{\\sigma}{2\\varepsilon_0\\varepsilon}$."
          ]
        }
      ]
    },
    {
      num: 3,
      chapter: 1,
      chapterName: "Chương 1 · Điện trường tĩnh",
      pdfPages: "Trang 6–8",
      title: "Định lý Ostrogradski–Gauss (O-G) cho điện trường & 4 ứng dụng đối xứng",
      prompt: "Phát biểu và chứng minh định lý Ostrogradski-Gauss (Định luật Gauss). Áp dụng cho trường hợp mặt cầu mang điện đều, mặt phẳng vô hạn mang điện đều, hai mặt phẳng mang điện tích đối nhau, mặt trụ thẳng dài vô hạn mang điện đều.",
      rubric: [
        "Định nghĩa điện thông $d\\Phi_e = \\vec{D}\\cdot d\\vec{S}$ và phát biểu định lý O-G: $\\oint_{(S)} \\vec{D}\\cdot d\\vec{S} = \\sum q_{i,\\text{trong }(S)}$.",
        "Chứng minh bằng góc khối $d\\Omega$ cho mặt kín bất kỳ (cả $q$ trong, $q$ ngoài và hệ nhiều điện tích) — kết luận đúng **điện thông**.",
        "Áp dụng mặt cầu mang điện đều: $E(r>R) = \\dfrac{|q|}{4\\pi\\varepsilon_0\\varepsilon r^2}$, $E(r<R) = 0$.",
        "Áp dụng mặt phẳng vô hạn (đáy trụ $S$): $E = \\dfrac{|\\sigma|}{2\\varepsilon_0\\varepsilon}$; hai mặt phẳng đối nhau: $D = |\\sigma|$, $E = \\dfrac{|\\sigma|}{\\varepsilon_0\\varepsilon}$; mặt trụ dài vô hạn: $E(r>R) = \\dfrac{|\\lambda|}{2\\pi\\varepsilon_0\\varepsilon r}$, $E(r<R) = 0$."
      ],
      corrections: [
        "Đính chính 4 lỗi PDF: (1) Bổ sung vectơ $d\\vec{S}$, chứng minh tổng quát qua góc khối $d\\Omega$, sửa \"từ thông\" thành **điện thông**; (2) Mặt phẳng vô hạn sửa đáy trụ từ $2\\pi r$ thành $S$; (3) Hai mặt phẳng trái dấu sửa $D = |\\sigma|$ và $E = \\dfrac{|\\sigma|}{\\varepsilon_0\\varepsilon}$; (4) Bổ sung rõ $E(r<R) = 0$ cho mặt trụ rỗng."
      ],
      sections: [
        {
          heading: "1. Điện thông, Phát biểu & Chứng minh định lý O-G",
          lines: [
            "**Định nghĩa điện thông**: Thông lượng cảm ứng điện (điện thông) gửi qua phần tử diện tích $dS$ có véctơ pháp tuyến $\\vec{n}$ ($d\\vec{S} = \\vec{n}\\,dS$) là $d\\Phi_e = \\vec{D}\\cdot d\\vec{S} = D\\,dS\\cos\\alpha$ (với $\\alpha = (\\vec{D}, \\vec{n})$). Điện thông qua mặt $(S)$ là $\\Phi_e = \\int_{(S)} \\vec{D}\\cdot d\\vec{S}$.",
            "**Phát biểu định lý O-G**: Điện thông toàn phần gửi qua một mặt kín $(S)$ bất kỳ bằng tổng đại số các điện tích tự do nằm bên trong mặt kín đó:",
            "$$\\Phi_e = \\oint_{(S)} \\vec{D}\\cdot d\\vec{S} = \\sum_{i,\\text{trong }(S)} q_i$$",
            "**Chứng minh**:",
            "- *Trực quan với mặt cầu đồng tâm bán kính $r$ bao điện tích $q$*: Trên mọi điểm của mặt cầu, $\\vec{D} \\parallel d\\vec{S}$ và $D = \\dfrac{q}{4\\pi r^2}$ không đổi nên $\\Phi_e = \\oint D\\,dS = \\dfrac{q}{4\\pi r^2}\\cdot 4\\pi r^2 = q$.",
            "- *Trường hợp tổng quát với mặt kín $(S)$ bất kỳ và $q$ nằm bên trong $(S)$*: Thông lượng qua phần tử mặt $d\\vec{S}$ (pháp tuyến hướng ra ngoài) là $d\\Phi_e = \\dfrac{q}{4\\pi r^2}\\,dS\\cos\\alpha = \\dfrac{q}{4\\pi}\\,d\\Omega$, với $d\\Omega = \\dfrac{dS\\cos\\alpha}{r^2}$ là góc khối nhìn $dS$ từ $q$. Lấy tích phân toàn mặt kín có $\\oint d\\Omega = 4\\pi \\Rightarrow \\Phi_e = \\dfrac{q}{4\\pi}\\cdot 4\\pi = q$.",
            "- *Trường hợp $q$ nằm bên ngoài $(S)$*: Mọi hình nón mảnh đỉnh $q$ cắt $(S)$ một số chẵn lần thành từng cặp phần tử có cùng góc khối nhưng dấu $\\cos\\alpha$ trái ngược nhau (đi vào $< 0$, đi ra $> 0$) nên tổng điện thông bằng $0$.",
            "- *Hệ nhiều điện tích*: Áp dụng nguyên lý chồng chất $\\vec{D} = \\sum \\vec{D}_i$, các điện tích bên ngoài cho điện thông bằng $0$, suy ra $\\Phi_e = \\oint_{(S)} \\vec{D}\\cdot d\\vec{S} = \\sum q_{i,\\text{trong }(S)}$ (lưu ý kết luận đúng là **điện thông**, không phải từ thông)."
          ]
        },
        {
          heading: "2. Áp dụng 1 — Mặt cầu mang điện đều",
          lines: [
            "Xét mặt cầu tâm $O$ bán kính $R$ mang điện tích $q$ phân bố đều trên bề mặt. Chọn mặt Gauss là mặt cầu đồng tâm bán kính $r$. Do đối xứng cầu, $\\vec{D}$ hướng xuyên tâm, độ lớn như nhau trên mọi điểm mặt Gauss: $\\Phi_e = \\oint \\vec{D}\\cdot d\\vec{S} = D\\cdot 4\\pi r^2$.",
            "- **Bên ngoài mặt cầu ($r > R$)**: Tổng điện tích trong mặt Gauss là $q \\Rightarrow D\\cdot 4\\pi r^2 = q \\Rightarrow D = \\dfrac{q}{4\\pi r^2}$ và $E = \\dfrac{|q|}{4\\pi\\varepsilon_0\\varepsilon r^2}$.",
            "- **Bên trong mặt cầu rỗng ($r < R$)**: $q_{\\text{trong}} = 0 \\Rightarrow D = 0,\\; E = 0$. *(Ghi chú: nếu là quả cầu đặc điện môi tích điện đều thể tích thì $q_{\\text{trong}} = q(r/R)^3 \\Rightarrow E = \\dfrac{|q|r}{4\\pi\\varepsilon_0\\varepsilon R^3}$)*."
          ]
        },
        {
          heading: "3. Áp dụng 2 — Mặt phẳng vô hạn mang điện đều",
          lines: [
            "Mặt phẳng vô hạn tích điện đều mật độ điện mặt $\\sigma$. Dựng mặt Gauss hình trụ kín có đường sinh vuông góc mặt phẳng, hai đáy diện tích **$S$** đối xứng qua mặt phẳng. Trên mặt xung quanh, $\\vec{D} \\perp d\\vec{S}$ nên thông lượng bằng $0$. Trên hai đáy, $\\vec{D} \\parallel d\\vec{S}$:",
            "$$\\Phi_e = 2DS = \\sigma S \\implies D = \\dfrac{|\\sigma|}{2} \\implies E = \\dfrac{|\\sigma|}{2\\varepsilon_0\\varepsilon}$$"
          ]
        },
        {
          heading: "4. Áp dụng 3 — Hai mặt phẳng song song vô hạn mang điện tích đối nhau",
          lines: [
            "Hai mặt phẳng song song tích điện đều $+\\sigma$ và $-\\sigma$ ($\\sigma > 0$). Mỗi mặt tạo điện cảm $D_1 = D_2 = \\dfrac{\\sigma}{2}$ và điện trường $E_1 = E_2 = \\dfrac{\\sigma}{2\\varepsilon_0\\varepsilon}$.",
            "- **Vùng bên ngoài hai mặt phẳng**: $\\vec{E}_1$ và $\\vec{E}_2$ cùng độ lớn, ngược chiều nên triệt tiêu nhau: $D_{\\text{ngoài}} = 0,\\; E_{\\text{ngoài}} = 0$.",
            "- **Vùng giữa hai mặt phẳng**: $\\vec{E}_1$ và $\\vec{E}_2$ cùng chiều hướng từ mặt dương sang mặt âm nên:",
            "$$D = 2D_1 = \\sigma, \\qquad E = 2E_1 = \\dfrac{\\sigma}{\\varepsilon_0\\varepsilon}$$"
          ]
        },
        {
          heading: "5. Áp dụng 4 — Mặt trụ thẳng dài vô hạn mang điện đều",
          lines: [
            "Mặt trụ rỗng thẳng dài vô hạn bán kính $R$, mật độ điện mặt $\\sigma$ (hoặc mật độ điện dài $\\lambda = 2\\pi R\\sigma$). Chọn mặt Gauss là mặt trụ đồng trục bán kính $r$, chiều cao $l$. Hai đáy có thông lượng bằng $0$; mặt xung quanh có $\\Phi_e = D\\cdot 2\\pi r l$.",
            "- **Bên ngoài mặt trụ ($r > R$)**: Tổng điện tích trong mặt Gauss là $\\lambda l = 2\\pi R\\sigma l$:",
            "$$D\\cdot 2\\pi r l = \\lambda l \\implies E = \\dfrac{|\\lambda|}{2\\pi\\varepsilon_0\\varepsilon r} = \\dfrac{|\\sigma| R}{\\varepsilon_0\\varepsilon r}$$",
            "- **Bên trong mặt trụ rỗng ($r < R$)**: $q_{\\text{trong}} = 0 \\Rightarrow D = 0,\\; E = 0$."
          ]
        }
      ]
    },
    {
      num: 4,
      chapter: 1,
      chapterName: "Chương 1 · Điện trường tĩnh",
      pdfPages: "Trang 8",
      title: "Công của lực tĩnh điện & Chứng minh trường tĩnh điện là trường thế",
      prompt: "Tính công của lực tĩnh điện. Từ đó chứng tỏ trường tĩnh điện là một trường thế.",
      rubric: [
        "Thiết lập công nguyên tố $dA = q_0\\vec{E}\\cdot d\\vec{s} = \\dfrac{q q_0}{4\\pi\\varepsilon_0\\varepsilon r^2}\\,dr$.",
        "Tích phân $M \\to N$: $A_{MN} = \\dfrac{q q_0}{4\\pi\\varepsilon_0\\varepsilon}\\left(\\dfrac{1}{r_M} - \\dfrac{1}{r_N}\\right)$ — chỉ phụ thuộc điểm đầu và cuối.",
        "Mở rộng bằng nguyên lý chồng chất cho hệ $n$ điện tích bất kỳ.",
        "Lưu số dọc đường cong kín $\\oint_{(C)} \\vec{E}\\cdot d\\vec{s} = 0$ — kết luận trường tĩnh điện là trường thế."
      ],
      corrections: [
        "Bổ sung bước mở rộng theo nguyên lý chồng chất từ 1 điện tích điểm $q$ sang trường tĩnh điện của hệ điện tích bất kỳ."
      ],
      sections: [
        {
          heading: "1. Tính công của lực tĩnh điện",
          lines: [
            "Xét điện tích thử $q_0$ dịch chuyển từ điểm $M$ đến điểm $N$ theo một đường cong bất kỳ trong điện trường do điện tích điểm $q$ đứng yên gây ra. Trên đoạn dịch chuyển vô cùng nhỏ $d\\vec{s}$ hợp với véctơ $\\vec{r}$ (vẽ từ $q$ đến vị trí $q_0$) một góc $\\alpha$, hình chiếu lên phương bán kính là $dr = ds\\cos\\alpha$. Công nguyên tố của lực tĩnh điện $\\vec{F} = q_0\\vec{E}$:",
            "$$dA = \\vec{F}\\cdot d\\vec{s} = q_0\\vec{E}\\cdot d\\vec{s} = \\dfrac{q q_0}{4\\pi\\varepsilon_0\\varepsilon r^2}\\,ds\\cos\\alpha = \\dfrac{q q_0}{4\\pi\\varepsilon_0\\varepsilon r^2}\\,dr$$",
            "Công toàn phần khi $q_0$ đi từ $M$ (cách $q$ khoảng $r_M$) đến $N$ (cách $q$ khoảng $r_N$):",
            "$$A_{MN} = \\int_{r_M}^{r_N} \\dfrac{q q_0}{4\\pi\\varepsilon_0\\varepsilon r^2}\\,dr = \\dfrac{q q_0}{4\\pi\\varepsilon_0\\varepsilon}\\left(\\dfrac{1}{r_M} - \\dfrac{1}{r_N}\\right)$$",
            "**Mở rộng cho hệ điện tích bất kỳ**: Với điện trường do hệ $n$ điện tích điểm $q_1, q_2, \\dots, q_n$ gây ra, theo nguyên lý chồng chất $\\vec{E} = \\sum_{i=1}^n \\vec{E}_i$ nên:",
            "$$A_{MN} = \\sum_{i=1}^n A_{i,MN} = \\sum_{i=1}^n \\dfrac{q_i q_0}{4\\pi\\varepsilon_0\\varepsilon}\\left(\\dfrac{1}{r_{iM}} - \\dfrac{1}{r_{iN}}\\right)$$"
          ]
        },
        {
          heading: "2. Chứng tỏ trường tĩnh điện là một trường thế",
          lines: [
            "Từ biểu thức trên, công $A_{MN}$ **không phụ thuộc vào hình dạng đường đi** mà chỉ phụ thuộc vào vị trí điểm đầu $M$ và điểm cuối $N$.",
            "Do đó, nếu dịch chuyển điện tích $q_0$ theo một đường cong kín $(C)$ bất kỳ ($M \\equiv N$, tức $r_{iM} = r_{iN}$), công của lực tĩnh điện luôn bằng không:",
            "$$A = \\oint_{(C)} q_0\\vec{E}\\cdot d\\vec{s} = q_0\\oint_{(C)} \\vec{E}\\cdot d\\vec{s} = 0$$",
            "Vì $q_0 \\neq 0$ nên ta thu được:",
            "$$\\oint_{(C)} \\vec{E}\\cdot d\\vec{s} = 0$$",
            "**Kết luận**: Lưu số của véctơ cường độ điện trường tĩnh dọc theo một đường cong kín bất kỳ luôn bằng $0$, suy ra **trường tĩnh điện là một trường thế**."
          ]
        }
      ]
    },
    {
      num: 5,
      chapter: 1,
      chapterName: "Chương 1 · Điện trường tĩnh",
      pdfPages: "Trang 8–9",
      title: "Thế năng tĩnh điện, Điện thế, Hiệu điện thế & Mặt đẳng thế",
      prompt: "Dẫn ra công thức tính thế năng của điện tích trong điện trường. Nêu định nghĩa, ý nghĩa của điện thế và hiệu điện thế. Nêu định nghĩa và các tính chất của mặt đẳng thế.",
      rubric: [
        "Dẫn xuất công thức thế năng $W = \\dfrac{q_0 q}{4\\pi\\varepsilon_0\\varepsilon r} + C$, chọn mốc $W_\\infty = 0 \\Rightarrow C = 0$, mở rộng cho hệ điện tích điểm và trường bất kỳ.",
        "Định nghĩa và **ý nghĩa** của điện thế ($V_M = W_M/q_0 = A_{M\\infty}/q_0$) và hiệu điện thế ($U_{MN} = V_M - V_N = A_{MN}/q_0$).",
        "Định nghĩa mặt đẳng thế và đủ 4 tính chất (không cắt nhau, công $=0$, $\\vec{E} \\perp$ mặt đẳng thế, đường sức hướng từ $V$ cao sang $V$ thấp)."
      ],
      corrections: [
        "Khôi phục đầy đủ phần **dẫn ra công thức thế năng** và phần **ý nghĩa của điện thế, hiệu điện thế** bị rút gọn ở bản trước.",
        "Sửa lỗi tiêu đề PDF (\"Nếu định nghĩa\" → \"Nêu định nghĩa\", \"Ý nghĩa của mặt đẳng thế\" → \"Tính chất của mặt đẳng thế\") và bổ sung tính chất thứ 4."
      ],
      sections: [
        {
          heading: "1. Dẫn ra công thức thế năng của điện tích trong điện trường",
          lines: [
            "Vì trường tĩnh điện là trường thế nên lực tĩnh điện là lực bảo toàn. Công dịch chuyển điện tích $q_0$ từ điểm $M$ đến điểm $N$ bằng độ giảm thế năng của nó: $A_{MN} = W_M - W_N$.",
            "Trong điện trường của một điện tích điểm $q$, theo kết quả Câu 4:",
            "$$A_{MN} = \\dfrac{q_0 q}{4\\pi\\varepsilon_0\\varepsilon}\\left(\\dfrac{1}{r_M} - \\dfrac{1}{r_N}\\right) = \\left(\\dfrac{q_0 q}{4\\pi\\varepsilon_0\\varepsilon r_M} + C\\right) - \\left(\\dfrac{q_0 q}{4\\pi\\varepsilon_0\\varepsilon r_N} + C\\right)$$",
            "Do đó thế năng của $q_0$ tại vị trí cách $q$ khoảng $r$ có dạng $W = \\dfrac{q_0 q}{4\\pi\\varepsilon_0\\varepsilon r} + C$ (với $C$ là hằng số tùy chọn mốc thế năng). Nếu chọn mốc thế năng ở vô cùng bằng không ($W_\\infty = 0$ khi $r \\to \\infty$) thì $C = 0$, ta thu được:",
            "$$W = \\dfrac{q_0 q}{4\\pi\\varepsilon_0\\varepsilon r}$$",
            "- **Trong điện trường của hệ $n$ điện tích điểm**: $W = \\sum_{i=1}^n \\dfrac{q_0 q_i}{4\\pi\\varepsilon_0\\varepsilon r_i}$.",
            "- **Trong điện trường bất kỳ** (với mốc $W_\\infty = 0$): Thế năng của $q_0$ tại điểm $M$ bằng công của lực tĩnh điện khi đưa $q_0$ từ $M$ ra xa vô cực:",
            "$$W_M = A_{M\\infty} = \\int_M^\\infty q_0\\vec{E}\\cdot d\\vec{s}$$"
          ]
        },
        {
          heading: "2. Định nghĩa và ý nghĩa của điện thế, hiệu điện thế",
          lines: [
            "**(a) Điện thế**: Đại lượng đặc trưng cho điện trường về phương diện năng lượng tại điểm $M$, đo bằng tỉ số giữa thế năng $W_M$ của điện tích thử $q_0$ đặt tại $M$ và độ lớn điện tích $q_0$ (đơn vị: Vôn, V):",
            "$$V_M = \\dfrac{W_M}{q_0} = \\dfrac{A_{M\\infty}}{q_0}$$",
            "- *Với một điện tích điểm $q$*: $V = \\dfrac{q}{4\\pi\\varepsilon_0\\varepsilon r}$. *Với hệ $n$ điện tích điểm*: $V = \\sum_{i=1}^n \\dfrac{q_i}{4\\pi\\varepsilon_0\\varepsilon r_i}$.",
            "- **Ý nghĩa của điện thế**: Điện thế tại một điểm về mặt trị số bằng công của lực tĩnh điện khi dịch chuyển một đơn vị điện tích dương ($q_0 = +1\\,\\text{C}$) từ điểm đó ra xa vô cực (với quy ước $V_\\infty = 0$).",
            "**(b) Hiệu điện thế**: Giữa hai điểm $M$ và $N$, hiệu điện thế $U_{MN} = V_M - V_N$ liên hệ với công lực tĩnh điện theo:",
            "$$U_{MN} = V_M - V_N = \\dfrac{A_{MN}}{q_0} \\implies A_{MN} = q_0(V_M - V_N) = q_0 U_{MN}$$",
            "- **Ý nghĩa của hiệu điện thế**: Hiệu điện thế giữa hai điểm $M, N$ về mặt trị số bằng công của lực tĩnh điện khi dịch chuyển một đơn vị điện tích dương từ điểm $M$ đến điểm $N$ (không phụ thuộc chọn mốc điện thế)."
          ]
        },
        {
          heading: "3. Định nghĩa và các tính chất của mặt đẳng thế",
          lines: [
            "**Định nghĩa**: Mặt đẳng thế là quỹ tích những điểm trong điện trường có cùng một giá trị điện thế: $V(x, y, z) = C = \\text{const}$.",
            "**Các tính chất của mặt đẳng thế**:",
            "1. Các mặt đẳng thế khác nhau **không bao giờ cắt nhau** (vì tại mỗi điểm điện thế chỉ có một giá trị duy nhất).",
            "2. Công của lực tĩnh điện khi dịch chuyển một điện tích trên cùng một mặt đẳng thế luôn **bằng $0$**: $A_{MN} = q_0(V_M - V_N) = 0$.",
            "3. Tại mọi điểm, véctơ cường độ điện trường $\\vec{E}$ luôn **vuông góc** với mặt đẳng thế đi qua điểm đó (do $dA = q_0\\vec{E}\\cdot d\\vec{s} = 0$ với mọi $d\\vec{s}$ tiếp tuyến mặt đẳng thế).",
            "4. Các đường sức điện trường luôn hướng từ mặt đẳng thế có **điện thế cao hơn** sang mặt đẳng thế có **điện thế thấp hơn**."
          ]
        }
      ]
    },
    {
      num: 6,
      chapter: 1,
      chapterName: "Chương 1 · Điện trường tĩnh",
      pdfPages: "Trang 9–11",
      title: "Mối liên hệ giữa cường độ điện trường và điện thế & 3 áp dụng",
      prompt: "Trình bày về mối liên hệ giữa cường độ điện trường và điện thế. Áp dụng cho hai mặt phẳng song song vô hạn mang điện đều, trái dấu; mặt cầu mang điện đều; mặt trụ thẳng dài vô hạn mang điện đều.",
      rubric: [
        "Thiết lập đúng dấu $\\vec{E}\\cdot d\\vec{s} = -dV$, $E_s = -\\dfrac{\\partial V}{\\partial s}$ và $\\vec{E} = -\\text{grad}\\,V$; nêu rõ **2 kết luận**.",
        "Hai mặt phẳng song song vô hạn trái dấu: $U = V_1 - V_2 = E\\cdot d = \\dfrac{\\sigma d}{\\varepsilon_0\\varepsilon}$.",
        "Mặt cầu mang điện đều: $V_1 - V_2 = \\dfrac{q}{4\\pi\\varepsilon_0\\varepsilon}\\left(\\dfrac{1}{R_1} - \\dfrac{1}{R_2}\\right)$ ($R_2 > R_1 \\ge R$), suy $V(r \\ge R) = \\dfrac{q}{4\\pi\\varepsilon_0\\varepsilon r}$ và $V(r \\le R) = \\dfrac{q}{4\\pi\\varepsilon_0\\varepsilon R}$.",
        "Mặt trụ thẳng dài vô hạn: đủ 3 dạng biểu thức tương đương theo $\\lambda$, $Q/l$ và $\\sigma R$."
      ],
      corrections: [
        "Đính chính lỗi dấu nghiêm trọng PDF: $\\vec{E}\\cdot d\\vec{s} = -dV$ (PDF ghi nhầm $+dV$), bỏ ký tự lỗi `cos (I)` và bổ sung $\\vec{E} = -\\text{grad}\\,V$ cùng $V(r\\le R)$.",
        "Khôi phục đầy đủ 2 **Kết luận**, biểu thức tổng quát $V_1 - V_2$ của mặt cầu và đủ 3 dạng tương đương của mặt trụ."
      ],
      sections: [
        {
          heading: "1. Thiết lập mối liên hệ giữa $\\vec{E}$ và $V$",
          lines: [
            "Xét điện tích thử $q_0$ dịch chuyển một đoạn vô cùng nhỏ $d\\vec{s}$ từ điểm $M$ có điện thế $V$ đến điểm $N$ có điện thế $V + dV$. Công nguyên tố của lực tĩnh điện viết theo hai cách:",
            "$$dA = q_0\\vec{E}\\cdot d\\vec{s} \\quad\\text{và}\\quad dA = q_0\\big[V - (V + dV)\\big] = -q_0\\,dV$$",
            "Đồng nhất hai vế và rút gọn $q_0 \\neq 0$:",
            "$$\\vec{E}\\cdot d\\vec{s} = -dV \\iff dV = -\\vec{E}\\cdot d\\vec{s} = -E\\,ds\\cos\\alpha = -E_s\\,ds$$",
            "Trong đó $E_s = E\\cos\\alpha$ là hình chiếu của $\\vec{E}$ lên phương dịch chuyển $d\\vec{s}$. Do đó:",
            "$$E_s = -\\dfrac{\\partial V}{\\partial s} \\implies \\vec{E} = -\\text{grad}\\,V = -\\left(\\dfrac{\\partial V}{\\partial x}\\vec{i} + \\dfrac{\\partial V}{\\partial y}\\vec{j} + \\dfrac{\\partial V}{\\partial z}\\vec{k}\\right)$$",
            "Dạng tích phân giữa hai điểm $M, N$: $V_M - V_N = \\int_M^N \\vec{E}\\cdot d\\vec{s}$. Chọn $V_\\infty = 0$ thì $V_M = \\int_M^\\infty \\vec{E}\\cdot d\\vec{s}$.",
            "**Hai kết luận quan trọng**:",
            "1. *Về chiều*: Véctơ cường độ điện trường $\\vec{E}$ luôn hướng về phía điện thế **giảm** nhanh nhất.",
            "2. *Về độ lớn*: Hình chiếu của $\\vec{E}$ lên một phương bất kỳ bằng độ giảm điện thế trên một đơn vị chiều dài dọc theo phương đó."
          ]
        },
        {
          heading: "2. Áp dụng 1 — Hai mặt phẳng song song vô hạn mang điện đều, trái dấu",
          lines: [
            "Hai mặt phẳng song song tích điện $+\\sigma$ và $-\\sigma$ ($\\sigma > 0$), cách nhau khoảng $d$. Giữa hai mặt là điện trường đều $E = \\dfrac{\\sigma}{\\varepsilon_0\\varepsilon}$ hướng từ mặt dương $(1)$ sang mặt âm $(2)$:",
            "$$U = V_1 - V_2 = \\int_0^d E\\,dx = E\\cdot d = \\dfrac{\\sigma d}{\\varepsilon_0\\varepsilon} \\implies E = \\dfrac{U}{d}$$"
          ]
        },
        {
          heading: "3. Áp dụng 2 — Mặt cầu mang điện đều",
          lines: [
            "Xét mặt cầu tâm $O$ bán kính $R$ mang điện đều $q$. Xét hai điểm nằm ngoài mặt cầu cách tâm khoảng $R_1$ và $R_2$ ($R_2 > R_1 \\ge R$). Vì $E(r) = \\dfrac{q}{4\\pi\\varepsilon_0\\varepsilon r^2}$ hướng xuyên tâm nên:",
            "$$V_1 - V_2 = \\int_{R_1}^{R_2} \\dfrac{q}{4\\pi\\varepsilon_0\\varepsilon r^2}\\,dr = \\dfrac{q}{4\\pi\\varepsilon_0\\varepsilon}\\left(\\dfrac{1}{R_1} - \\dfrac{1}{R_2}\\right)$$",
            "- Cho $R_2 \\to \\infty$ ($V_\\infty = 0$) và đặt $R_1 = r \\ge R$, ta được điện thế ở ngoài (và trên) mặt cầu: $V(r \\ge R) = \\dfrac{q}{4\\pi\\varepsilon_0\\varepsilon r}$.",
            "- Bên trong mặt cầu ($r \\le R$): Vì $E(r' < R) = 0$ nên $V(r) = \\int_r^R 0\\,dr' + \\int_R^\\infty E\\,dr' = \\dfrac{q}{4\\pi\\varepsilon_0\\varepsilon R} = \\text{const}$."
          ]
        },
        {
          heading: "4. Áp dụng 3 — Mặt trụ thẳng dài vô hạn mang điện đều",
          lines: [
            "Xét mặt trụ dài vô hạn bán kính $R$ mang điện đều với mật độ dài $\\lambda = Q/l = 2\\pi R\\sigma$. Xét hai điểm ngoài mặt trụ cách trục đoạn $R_1$ và $R_2$ ($R_2 > R_1 \\ge R$). Điện trường ngoài trụ là $E(r) = \\dfrac{\\lambda}{2\\pi\\varepsilon_0\\varepsilon r}$:",
            "$$V_1 - V_2 = \\int_{R_1}^{R_2} \\dfrac{\\lambda}{2\\pi\\varepsilon_0\\varepsilon r}\\,dr = \\dfrac{\\lambda}{2\\pi\\varepsilon_0\\varepsilon}\\ln\\dfrac{R_2}{R_1}$$",
            "Viết đủ **3 dạng biểu thức tương đương** theo $\\lambda$, $Q/l$ và $\\sigma R$:",
            "$$V_1 - V_2 = \\dfrac{\\lambda}{2\\pi\\varepsilon_0\\varepsilon}\\ln\\dfrac{R_2}{R_1} = \\dfrac{Q}{2\\pi\\varepsilon_0\\varepsilon l}\\ln\\dfrac{R_2}{R_1} = \\dfrac{\\sigma R}{\\varepsilon_0\\varepsilon}\\ln\\dfrac{R_2}{R_1}$$"
          ]
        }
      ]
    },
    {
      num: 7,
      chapter: 2,
      chapterName: "Chương 2 · Vật dẫn",
      pdfPages: "Trang 12–13",
      title: "Cân bằng tĩnh điện, Tính chất vật dẫn & Điện dung của vật dẫn cô lập",
      prompt: "Nêu điều kiện cân bằng tĩnh điện và tính chất của vật dẫn tích điện. Nêu định nghĩa và công thức tính điện dung của vật dẫn cô lập.",
      rubric: [
        "Hai điều kiện cân bằng tĩnh điện: $\\vec{E}_{\\text{trong}} = \\vec{0}$ và $\\vec{E}_{\\text{mặt}} \\perp$ bề mặt.",
        "Tính chất vật dẫn tích điện: khối đẳng thế; điện tích chỉ nằm ở bề mặt ngoài; vật dẫn rỗng / lồng Faraday / **nguyên lý máy phát Van de Graaff**; phân bố theo độ cong bề mặt / **hiệu ứng mũi nhọn, gió điện, cột thu lôi**.",
        "Khái niệm vật dẫn cô lập, định nghĩa điện dung $C = Q/V$ (đơn vị F, $\\mu$F, nF, pF).",
        "Công thức điện dung quả cầu cô lập $C = 4\\pi\\varepsilon_0\\varepsilon R$ và ví dụ minh họa $C = 1\\,\\text{F} \\Rightarrow R \\approx 9\\cdot 10^9\\,\\text{m} \\approx 1500 R_{\\text{Trái Đất}}$."
      ],
      corrections: [
        "Khôi phục **TOÀN BỘ vế 2** bị thiếu ở bản trước (định nghĩa vật dẫn cô lập, điện dung $C = Q/V$, công thức quả cầu cô lập $C = 4\\pi\\varepsilon_0\\varepsilon R$, ví dụ $C=1\\,\\text{F}$), cùng nguyên lý máy phát Van de Graaff và hiệu ứng mũi nhọn / gió điện / cột thu lôi.",
        "Sửa lỗi chính tả PDF (\"vật đẳng thể\" → \"vật đẳng thế\", \"hiệu điện thể\" → \"hiệu điện thế\", mã lệnh thô `Rightarrow`)."
      ],
      sections: [
        {
          heading: "1. Điều kiện cân bằng tĩnh điện",
          lines: [
            "Một vật dẫn ở trạng thái cân bằng tĩnh điện khi không có dòng chuyển dời có hướng của các điện tích tự do trong vật ($\\vec{j} = \\vec{0}$). Có **2 điều kiện** đồng thời:",
            "1. **Bên trong vật dẫn, cường độ điện trường bằng không**: $\\vec{E}_{\\text{trong}} = \\vec{0}$ (nếu khác không thì điện tích tự do sẽ chuyển động tạo thành dòng điện).",
            "2. **Tại mọi điểm sát bề mặt ngoài vật dẫn, véctơ cường độ điện trường vuông góc với bề mặt**: $\\vec{E}_{\\text{mặt}} \\perp$ bề mặt (tức thành phần tiếp tuyến $E_t = 0$)."
          ]
        },
        {
          heading: "2. Các tính chất của vật dẫn tích điện ở trạng thái cân bằng",
          lines: [
            "1. **Vật dẫn là một khối đẳng thế**: Với hai điểm $M, N$ bất kỳ trong hoặc trên vật dẫn, $V_M - V_N = \\int_M^N \\vec{E}\\cdot d\\vec{s} = 0$ (do $\\vec{E}_{\\text{trong}} = \\vec{0}$ và $\\vec{E}_{\\text{mặt}} \\perp d\\vec{s}$). Mọi điểm đều có cùng điện thế $V = \\text{const}$; bề mặt vật dẫn là một mặt đẳng thế.",
            "2. **Điện tích chỉ phân bố trên bề mặt ngoài của vật dẫn**: Dựng mặt kín $(S)$ bất kỳ nằm hoàn toàn trong phần thịt vật dẫn. Vì $\\vec{E} = \\vec{0}$ nên theo định lý O-G: $\\sum q_{\\text{trong }(S)} = \\oint_S \\vec{D}\\cdot d\\vec{S} = 0$. Do đó mật độ điện khối bên trong luôn bằng $0$; toàn bộ điện tích dư phân bố ở mặt ngoài.",
            "3. **Vật dẫn rỗng, màn chắn tĩnh điện & máy phát Van de Graaff**: Bên trong khoang rỗng của vật dẫn rỗng không chứa điện tích, điện trường bằng $0$ và điện thế bằng điện thế của vỏ (ứng dụng làm **lồng Faraday** chắn nhiễu tĩnh điện). Ngược lại, khi đưa vật mang điện vào tiếp xúc **bên trong** vỏ cầu rỗng, toàn bộ điện tích sẽ truyền hết ra mặt ngoài vỏ cầu bất kể điện thế vỏ cao đến đâu — đây là **nguyên lý hoạt động của máy phát tĩnh điện Van de Graaff** để tích điện thế rất lớn.",
            "4. **Sự phân bố điện tích phụ thuộc độ cong bề mặt (hiệu ứng mũi nhọn)**: Trên bề mặt vật dẫn cân bằng, mật độ điện mặt $|\\sigma|$ lớn nhất ở chỗ lồi ra, nhọn (bán kính cong nhỏ), nhỏ ở chỗ phẳng và rất nhỏ ở chỗ lõm. Gần mũi nhọn, điện trường $E = \\sigma/\\varepsilon_0$ rất mạnh làm ion hóa không khí tạo nên **gió điện** và hiện tượng phóng điện qua mũi nhọn (**hiệu ứng mũi nhọn**). Ứng dụng quan trọng nhất là **cột thu lôi** chống sét."
          ]
        },
        {
          heading: "3. Định nghĩa và công thức tính điện dung của vật dẫn cô lập",
          lines: [
            "**Vật dẫn cô lập** là vật dẫn đặt rất xa các vật dẫn và điện tích khác sao cho điện trường của nó không chịu ảnh hưởng của các vật xung quanh.",
            "Thực nghiệm và lý thuyết chứng minh điện tích $Q$ và điện thế $V$ của vật dẫn cô lập (chọn mốc $V_\\infty = 0$) luôn tỉ lệ thuận với nhau: $Q = C\\cdot V$.",
            "**Định nghĩa điện dung**: Điện dung $C$ của một vật dẫn cô lập là đại lượng đặc trưng cho khả năng tích điện của vật dẫn ở một điện thế nhất định, đo bằng tỉ số giữa điện tích $Q$ của vật dẫn và điện thế $V$ của nó:",
            "$$C = \\dfrac{Q}{V}$$",
            "- $C$ chỉ phụ thuộc vào hình dạng, kích thước của vật dẫn và tính chất điện môi xung quanh (không phụ thuộc $Q$ và $V$).",
            "- **Đơn vị**: Fara (F); thực tế thường dùng các ước số: $1\\,\\mu\\text{F} = 10^{-6}\\,\\text{F}$, $1\\,\\text{nF} = 10^{-9}\\,\\text{F}$, $1\\,\\text{pF} = 10^{-12}\\,\\text{F}$.",
            "**Công thức điện dung của quả cầu cô lập bán kính $R$**: Điện thế mặt cầu là $V = \\dfrac{Q}{4\\pi\\varepsilon_0\\varepsilon R}$, thay vào $C = Q/V$ ta có:",
            "$$C = 4\\pi\\varepsilon_0\\varepsilon R$$",
            "**Ví dụ minh họa độ lớn của $1\\,\\text{F}$**: Một quả cầu cô lập trong không khí ($\\varepsilon = 1$) muốn có điện dung $C = 1\\,\\text{F}$ thì phải có bán kính:",
            "$$R = \\dfrac{C}{4\\pi\\varepsilon_0} = 1\\cdot 9\\cdot 10^9 = 9\\cdot 10^9\\,\\text{m} \\approx 1500\\,R_{\\text{Trái Đất}}$$",
            "Điều này cho thấy $1\\,\\text{F}$ là đơn vị điện dung cực kỳ lớn đối với vật dẫn cô lập."
          ]
        }
      ]
    },
    {
      num: 8,
      chapter: 2,
      chapterName: "Chương 2 · Vật dẫn",
      pdfPages: "Trang 13–15",
      title: "Hiện tượng điện hưởng, Định nghĩa tụ điện & Điện dung (phẳng, trụ, cầu)",
      prompt: "Định nghĩa hiện tượng điện hưởng. Thế nào là điện hưởng một phần, điện hưởng toàn phần? Định nghĩa tụ điện. Tính điện dung của tụ phẳng, tụ trụ, và tụ cầu.",
      rubric: [
        "Định nghĩa & giải thích cơ chế hiện tượng điện hưởng (sự xuất hiện $\\vec{E}'$ chống $\\vec{E}_0$); phân biệt điện hưởng một phần ($|q'| < |q|$) và toàn phần ($|q'| = |q|$).",
        "Định nghĩa tụ điện + **cả 3 tính chất của tụ điện** (gồm chứng minh từ hệ $q_1 = C_{11}V_1 + C_{12}V_2,\\; q_2 = C_{21}V_1 + C_{22}V_2$).",
        "Tính đúng điện dung tụ phẳng $C = \\dfrac{\\varepsilon_0\\varepsilon S}{d}$, tụ trụ $C = \\dfrac{2\\pi\\varepsilon_0\\varepsilon l}{\\ln(R_2/R_1)}$, và tụ cầu (tích phân chuẩn!) $C = 4\\pi\\varepsilon_0\\varepsilon\\dfrac{R_1 R_2}{R_2 - R_1}$."
      ],
      corrections: [
        "Đính chính lỗi sai phương pháp nghiêm trọng PDF ở tụ điện cầu: thay $U = E\\cdot d$ (chỉ đúng cho trường đều) bằng tích phân chuẩn $U = \\int_{R_1}^{R_2} \\dfrac{Q}{4\\pi\\varepsilon_0\\varepsilon r^2}\\,dr$.",
        "Khôi phục đầy đủ **3 tính chất của tụ điện** kèm chứng minh đại số $q_1 = C(V_1 - V_2),\\; q_2 = -C(V_1 - V_2)$ từ bản gốc."
      ],
      sections: [
        {
          heading: "1. Hiện tượng điện hưởng (một phần và toàn phần)",
          lines: [
            "**Định nghĩa**: Khi đặt một vật dẫn trung hòa điện trong điện trường ngoài $\\vec{E}_0$, trên bề mặt vật dẫn xuất hiện các điện tích cảm ứng trái dấu ở hai phía đối diện (phía gần nguồn trường trái dấu, phía xa cùng dấu). Đó là **hiện tượng điện hưởng**.",
            "**Giải thích**: Điện trường ngoài $\\vec{E}_0$ đẩy các electron tự do dịch chuyển ngược chiều $\\vec{E}_0$, làm tích tụ điện tích âm và dương tạo ra điện trường phụ $\\vec{E}'$ ngược chiều $\\vec{E}_0$. Quá trình dừng khi $\\vec{E} = \\vec{E}_0 + \\vec{E}' = \\vec{0}$ bên trong vật dẫn.",
            "- **Điện hưởng một phần**: Chỉ một phần các đường sức điện xuất phát từ vật mang điện $A$ ($q$) kết thúc trên vật dẫn $B$; khi đó $|q'| < |q|$.",
            "- **Điện hưởng toàn phần**: Vật dẫn $B$ bao bọc kín hoàn toàn vật mang điện $A$ (mọi đường sức từ $A$ đều tới mặt trong của $B$). Áp dụng định lý O-G cho mặt kín nằm trong thịt vật dẫn $B$ ($\\vec{E}=0$): $q + q' = 0 \\Rightarrow |q'| = |q|$."
          ]
        },
        {
          heading: "2. Định nghĩa tụ điện & 3 tính chất của tụ điện",
          lines: [
            "**Định nghĩa tụ điện**: Tụ điện là hệ gồm hai vật dẫn (gọi là hai bản tụ) đặt gần nhau ở trạng thái **điện hưởng toàn phần** (tích điện $+Q$ và $-Q$), ngăn cách nhau bởi một lớp điện môi hằng số điện môi $\\varepsilon$.",
            "**3 tính chất của tụ điện** (xét 2 bản $1$ và $2$ có điện thế $V_1, V_2$ và điện tích $q_1, q_2$):",
            "1. Tổng quát điện tích mỗi bản là hàm tuyến tính của điện thế cả hai bản: $q_1 = C_{11}V_1 + C_{12}V_2$ và $q_2 = C_{21}V_1 + C_{22}V_2$ (với $C_{12} = C_{21} < 0$). Vì hai bản điện hưởng toàn phần nên $q_1 = -q_2$ với mọi $V_1, V_2$, suy ra $C_{11} = -C_{12} = C$ (gọi là **điện dung** của tụ điện) và thu được:",
            "$$q_1 = C(V_1 - V_2), \\qquad q_2 = -C(V_1 - V_2)$$",
            "2. **Điện dung tụ điện** $C = \\dfrac{Q}{U}$ (với $Q = |q_1| = |q_2|$ và $U = V_1 - V_2$) luôn dương, chỉ phụ thuộc hình dạng, kích thước hai bản và điện môi giữa hai bản.",
            "3. Bản nào tích điện dương ($q_1 > 0$) thì có điện thế lớn hơn bản tích điện âm ($V_1 > V_2$)."
          ]
        },
        {
          heading: "3. Tính điện dung tụ phẳng, tụ trụ và tụ cầu",
          lines: [
            "**(a) Tụ điện phẳng**: Hai bản phẳng song song diện tích đối diện $S$, cách nhau đoạn $d$ nhỏ hơn nhiều kích thước bản, giữa có điện môi $\\varepsilon$. Điện trường trong lòng tụ là đều $E = \\dfrac{\\sigma}{\\varepsilon_0\\varepsilon} = \\dfrac{Q}{\\varepsilon_0\\varepsilon S}$. Hiệu điện thế $U = E\\cdot d = \\dfrac{Qd}{\\varepsilon_0\\varepsilon S}$. Suy ra:",
            "$$C_{\\text{phẳng}} = \\dfrac{Q}{U} = \\dfrac{\\varepsilon_0\\varepsilon S}{d}$$",
            "**(b) Tụ điện trụ**: Hai bản mặt trụ kim loại đồng trục chiều cao $l$, bán kính trong $R_1$, bán kính ngoài $R_2$ ($R_2 > R_1$). Mật độ điện dài $\\lambda = Q/l$. Điện trường giữa hai bản là $E(r) = \\dfrac{\\lambda}{2\\pi\\varepsilon_0\\varepsilon r}$. Hiệu điện thế:",
            "$$U = \\int_{R_1}^{R_2} \\dfrac{\\lambda}{2\\pi\\varepsilon_0\\varepsilon r}\\,dr = \\dfrac{Q}{2\\pi\\varepsilon_0\\varepsilon l}\\ln\\dfrac{R_2}{R_1} \\implies C_{\\text{trụ}} = \\dfrac{2\\pi\\varepsilon_0\\varepsilon l}{\\ln(R_2/R_1)}$$",
            "**(c) Tụ điện cầu**: Hai mặt cầu kim loại đồng tâm bán kính $R_1 < R_2$ tích điện $\\pm Q$. Vì điện trường giữa hai bản $E(r) = \\dfrac{Q}{4\\pi\\varepsilon_0\\varepsilon r^2}$ **không đều** (phụ thuộc $r$), ta **bắt buộc lấy tích phân** (không dùng $U = E\\cdot d$):",
            "$$\\begin{aligned} U &= \\int_{R_1}^{R_2} E(r)\\,dr = \\int_{R_1}^{R_2} \\dfrac{Q}{4\\pi\\varepsilon_0\\varepsilon r^2}\\,dr \\\\ &= \\dfrac{Q}{4\\pi\\varepsilon_0\\varepsilon}\\left(\\dfrac{1}{R_1} - \\dfrac{1}{R_2}\\right) = \\dfrac{Q(R_2 - R_1)}{4\\pi\\varepsilon_0\\varepsilon R_1 R_2} \\end{aligned}$$",
            "Suy ra điện dung tụ điện cầu:",
            "$$C_{\\text{cầu}} = \\dfrac{Q}{U} = 4\\pi\\varepsilon_0\\varepsilon\\dfrac{R_1 R_2}{R_2 - R_1}$$"
          ]
        }
      ]
    },
    {
      num: 9,
      chapter: 2,
      chapterName: "Chương 2 · Vật dẫn",
      pdfPages: "Trang 15–16",
      title: "Năng lượng tương tác hệ điện tích, vật dẫn cô lập, tụ phẳng & điện trường",
      prompt: "Chứng minh công thức tính năng lượng tương tác điện của hệ điện tích điểm, vật dẫn cô lập tích điện, năng lượng tụ điện phẳng và năng lượng điện trường.",
      rubric: [
        "Quy nạp chặt chẽ: hệ 2 điện tích → **hệ 3 điện tích** → hệ $n$ điện tích $W = \\dfrac{1}{2}\\sum_{i=1}^n q_i V_i$.",
        "Vật dẫn cô lập tích điện: $W = \\int_0^Q v\\,dq = \\dfrac{Q^2}{2C} = \\dfrac{1}{2}QV = \\dfrac{1}{2}CV^2$.",
        "Tụ điện phẳng: $W = \\dfrac{1}{2}QU = \\dfrac{1}{2}CU^2 = \\dfrac{Q^2}{2C}$.",
        "Mật độ năng lượng điện trường $w_e = \\dfrac{1}{2}\\varepsilon_0\\varepsilon E^2 = \\dfrac{D^2}{2\\varepsilon_0\\varepsilon} = \\dfrac{1}{2}\\vec{D}\\cdot\\vec{E}$ (chữ thường $w_e$) và $W = \\int_V w_e\\,dV$."
      ],
      corrections: [
        "Đính chính ký hiệu PDF: Đổi chữ hoa $W_e$ thành chữ thường $w_e$ cho mật độ năng lượng điện trường.",
        "Giữ trọn bước chứng minh quy nạp hệ 2 → hệ 3 → hệ $n$ điện tích điểm từ PDF gốc."
      ],
      sections: [
        {
          heading: "1. Năng lượng tương tác của hệ điện tích điểm",
          lines: [
            "**Hệ 2 điện tích điểm $q_1, q_2$**: Thế năng tương tác giữa chúng là:",
            "$$W = \\dfrac{q_1 q_2}{4\\pi\\varepsilon_0\\varepsilon r_{12}} = \\dfrac{1}{2}\\left(q_1 V_1 + q_2 V_2\\right)$$",
            "Trong đó $V_1 = \\dfrac{q_2}{4\\pi\\varepsilon_0\\varepsilon r_{12}}$ là điện thế do $q_2$ gây ra tại $q_1$, $V_2 = \\dfrac{q_1}{4\\pi\\varepsilon_0\\varepsilon r_{12}}$ là điện thế do $q_1$ gây ra tại $q_2$.",
            "**Hệ 3 điện tích điểm $q_1, q_2, q_3$**: Gồm 3 cặp tương tác $(1,2), (1,3), (2,3)$:",
            "$$W = W_{12} + W_{13} + W_{23} = \\dfrac{1}{2}(q_1 V_1 + q_2 V_2 + q_3 V_3)$$",
            "với $V_1 = V_{2\\to 1} + V_{3\\to 1}$ là tổng điện thế do các điện tích còn lại gây ra tại vị trí $q_1$ (tương tự cho $V_2, V_3$).",
            "**Tổng quát cho hệ $n$ điện tích điểm**:",
            "$$W = \\dfrac{1}{2}\\sum_{i=1}^n q_i V_i \\qquad \\left(V_i = \\sum_{j \\neq i} \\dfrac{q_j}{4\\pi\\varepsilon_0\\varepsilon r_{ij}}\\right)$$"
          ]
        },
        {
          heading: "2. Năng lượng của vật dẫn cô lập tích điện",
          lines: [
            "Tưởng tượng tích điện dần dần từ $0$ đến $Q$ bằng cách chia thành các phần tử vô cùng nhỏ $dq$ đưa từ vô cực về vật dẫn. Ở trạng thái trung gian vật có điện tích $q$ và điện thế $v = q/C$. Công đưa thêm $dq$ chính là độ tăng năng lượng $dW = v\\,dq = \\dfrac{q}{C}\\,dq$. Tích phân từ $0$ đến $Q$:",
            "$$W = \\int_0^Q \\dfrac{q}{C}\\,dq = \\dfrac{Q^2}{2C} = \\dfrac{1}{2}QV = \\dfrac{1}{2}CV^2$$"
          ]
        },
        {
          heading: "3. Năng lượng của tụ điện phẳng",
          lines: [
            "Tụ điện gồm hai bản mang điện tích $+Q, -Q$ có điện thế $V_1, V_2$ ($U = V_1 - V_2$). Coi tụ như hệ hai vật dẫn tích điện, áp dụng công thức năng lượng hệ:",
            "$$W = \\dfrac{1}{2}\\big(Q V_1 + (-Q) V_2\\big) = \\dfrac{1}{2}Q(V_1 - V_2) = \\dfrac{1}{2}QU = \\dfrac{1}{2}CU^2 = \\dfrac{Q^2}{2C}$$"
          ]
        },
        {
          heading: "4. Năng lượng & Mật độ năng lượng điện trường",
          lines: [
            "Xét tụ điện phẳng diện tích bản $S$, khoảng cách $d$, thể tích vùng không gian chứa điện trường đều là $\\Delta V = S\\cdot d$. Thay $C = \\dfrac{\\varepsilon_0\\varepsilon S}{d}$ và $U = E\\cdot d$ vào công thức năng lượng tụ phẳng:",
            "$$W = \\dfrac{1}{2}CU^2 = \\dfrac{1}{2}\\left(\\dfrac{\\varepsilon_0\\varepsilon S}{d}\\right)(Ed)^2 = \\left(\\dfrac{1}{2}\\varepsilon_0\\varepsilon E^2\\right)\\Delta V$$",
            "**Mật độ năng lượng điện trường $w_e$** (năng lượng điện trường trong một đơn vị thể tích không gian, đơn vị $\\text{J/m}^3$) là:",
            "$$w_e = \\dfrac{W}{\\Delta V} = \\dfrac{1}{2}\\varepsilon_0\\varepsilon E^2 = \\dfrac{D^2}{2\\varepsilon_0\\varepsilon} = \\dfrac{1}{2}\\vec{D}\\cdot\\vec{E}$$",
            "**Năng lượng của điện trường bất kỳ** trong thể tích $V$ (chia thành các phần tử thể tích $dV$ coi điện trường đều):",
            "$$W = \\int_V w_e\\,dV = \\dfrac{1}{2}\\int_V \\vec{D}\\cdot\\vec{E}\\,dV = \\dfrac{1}{2}\\int_V \\varepsilon_0\\varepsilon E^2\\,dV$$"
          ]
        }
      ]
    },
    {
      num: 10,
      chapter: 3,
      chapterName: "Chương 3 · Điện môi",
      pdfPages: "Trang 17–19",
      title: "Phân cực điện môi, $\\vec{P}_e$, Mật độ điện liên kết $\\sigma'$ & $\\vec{E}, \\vec{D}$ trong điện môi",
      prompt: "Sự phân cực điện môi là gì? Giải thích hiện tượng phân cực điện môi. Định nghĩa và công thức tính độ lớn của véctơ phân cực điện môi. Trình bày về mối liên hệ giữa véctơ phân cực điện môi và mật độ điện mặt của các điện tích liên kết. Nêu công thức tính cường độ điện trường và điện cảm trong điện môi.",
      rubric: [
        "Định nghĩa sự phân cực điện môi, điện tích liên kết và điện trường tổng hợp $\\vec{E} = \\vec{E}_0 + \\vec{E}'$.",
        "Giải thích cả phân tử không phân cực ($\\vec{p}_e = \\alpha\\varepsilon_0\\vec{E}$) và phân tử phân cực.",
        "Định nghĩa $\\vec{P}_e = \\dfrac{\\sum \\vec{p}_{ei}}{\\Delta V}$ và **đủ 3 trường hợp**: không phân cực ($\\chi_e = n_0\\alpha$), phân cực ($\\chi_e = \\dfrac{n_0 p_e^2}{3\\varepsilon_0 kT}$ + **bão hòa**), tinh thể ion (nêu rõ điều kiện đẳng hướng tuyến tính).",
        "Chứng minh khối trụ xiên $\\sigma' = P_e\\cos\\alpha = P_{en}$ với $\\alpha = (\\vec{P}_e, \\vec{n})$.",
        "Thiết lập $E = E_0/\\varepsilon$ ($\\varepsilon = 1 + \\chi_e$) và $\\vec{D} = \\varepsilon_0\\vec{E} + \\vec{P}_e = \\varepsilon_0\\varepsilon\\vec{E}$."
      ],
      corrections: [
        "Đính chính 3 lỗi PDF: (1) Đổi $\\vec{P}_{ei} \\to \\vec{p}_{ei}$ (chữ thường cho mômen lưỡng cực phân tử); (2) Nêu rõ điều kiện **điện môi đồng chất, đẳng hướng, tuyến tính** cho $\\vec{P}_e = \\varepsilon_0\\chi_e\\vec{E}$; (3) Định nghĩa tường minh $\\alpha = (\\vec{P}_e, \\vec{n})$ khi chứng minh $\\sigma'$.",
        "Khôi phục đầy đủ cả 3 trường hợp phân tử/tinh thể và trạng thái phân cực bão hòa từ bản gốc."
      ],
      sections: [
        {
          heading: "1. Sự phân cực điện môi là gì?",
          lines: [
            "Khi đặt một khối điện môi vào trong điện trường ngoài $\\vec{E}_0$, trên các mặt giới hạn của khối điện môi xuất hiện các điện tích trái dấu gọi là **điện tích liên kết** (hay điện tích phân cực). Hiện tượng đó gọi là **sự phân cực điện môi**.",
            "Các điện tích liên kết sinh ra điện trường phụ $\\vec{E}'$ ngược chiều $\\vec{E}_0$, nên điện trường tổng hợp bên trong điện môi là $\\vec{E} = \\vec{E}_0 + \\vec{E}'$ (có độ lớn nhỏ hơn $E_0$)."
          ]
        },
        {
          heading: "2. Giải thích hiện tượng phân cực điện môi",
          lines: [
            "- **Với chất điện môi có phân tử không phân cực** (như $\\text{H}_2, \\text{N}_2$, khí trơ): Khi không có điện trường, tâm điện tích dương và âm của phân tử trùng nhau ($\\vec{p}_e = \\vec{0}$). Khi đặt vào điện trường $\\vec{E}$, lực điện kéo đám mây electron lệch ngược chiều $\\vec{E}$, tạo nên mômen lưỡng cực cảm ứng $\\vec{p}_e = \\alpha\\varepsilon_0\\vec{E}$ ($\\alpha$ là độ phân cực phân tử).",
            "- **Với chất điện môi có phân tử phân cực** (như $\\text{H}_2\\text{O}, \\text{HCl}$): Mỗi phân tử vốn có mômen lưỡng cực riêng $\\vec{p}_e \\neq \\vec{0}$. Khi chưa có $\\vec{E}$, chuyển động nhiệt hỗn loạn làm tổng mômen trung bình bằng $0$. Khi có $\\vec{E}$, ngẫu lực điện tác dụng làm các véctơ $\\vec{p}_e$ quay ưu tiên định hướng dọc theo $\\vec{E}$."
          ]
        },
        {
          heading: "3. Định nghĩa & độ lớn véctơ phân cực điện môi $\\vec{P}_e$",
          lines: [
            "**Định nghĩa**: Véctơ phân cực điện môi $\\vec{P}_e$ là đại lượng đo bằng tổng mômen lưỡng cực điện của tất cả các phân tử có trong một đơn vị thể tích chất điện môi (xét thể tích vĩ mô vô cùng nhỏ $\\Delta V$):",
            "$$\\vec{P}_e = \\dfrac{\\sum_{\\Delta V} \\vec{p}_{ei}}{\\Delta V} \\qquad (\\text{đơn vị: C/m}^2)$$",
            "**Biểu thức trong 3 trường hợp chất điện môi** (mật độ $n_0$ phân tử/m³):",
            "1. *Chất điện môi có phân tử không phân cực*: $\\vec{P}_e = n_0\\vec{p}_e = n_0\\alpha\\varepsilon_0\\vec{E} = \\varepsilon_0\\chi_e\\vec{E}$ với hệ số phân cực $\\chi_e = n_0\\alpha$.",
            "2. *Chất điện môi có phân tử phân cực*: Khi $E$ không quá lớn, cạnh tranh với chuyển động nhiệt ($kT$) cho độ cảm điện:",
            "$$\\chi_e = \\dfrac{n_0 p_e^2}{3\\varepsilon_0 k T} \\implies P_e = \\varepsilon_0\\chi_e E = \\dfrac{n_0 p_e^2}{3kT}E$$",
            "Khi $E$ rất mạnh và nhiệt độ $T$ rất thấp, tất cả các lưỡng cực đều xếp song song hoàn toàn theo $\\vec{E}$ — chất đạt trạng thái **phân cực bão hòa** ($P_{e\\max} = n_0 p_e$, không tăng thêm theo $E$).",
            "3. *Chất điện môi tinh thể ion*: Dưới tác dụng của $\\vec{E}$, mạng tinh thể ion dương và ion âm dịch lệch tương đối nhau. Đối với **điện môi đồng chất, đẳng hướng, tuyến tính** (không phải tinh thể dị hướng hay sắt điện), luôn có hệ thức $\\vec{P}_e = \\varepsilon_0\\chi_e\\vec{E}$ (trong tinh thể dị hướng, $\\chi_e$ là một tenxơ)."
          ]
        },
        {
          heading: "4. Liên hệ giữa $\\vec{P}_e$ và mật độ điện mặt liên kết $\\sigma'$",
          lines: [
            "Xét tấm điện môi đồng chất đặt trong điện trường đều $\\vec{E}$. Dựng một khối trụ xiên bên trong điện môi có đường sinh song song $\\vec{P}_e$, chiều dài $l$, hai đáy có diện tích $\\Delta S$, pháp tuyến ngoài $\\vec{n}$ hợp với $\\vec{P}_e$ một góc $\\alpha = (\\vec{P}_e, \\vec{n})$. Thể tích khối trụ là $\\Delta V = \\Delta S\\cdot l\\cos\\alpha$.",
            "Mômen lưỡng cực tổng của khối trụ tính theo $\\vec{P}_e$ là $P_e\\Delta V = P_e\\Delta S\\cdot l\\cos\\alpha$. Mặt khác, điện tích bên trong triệt tiêu nhau, chỉ còn hai lớp điện tích liên kết $\\pm q' = \\pm\\sigma'\\Delta S$ ở hai mặt đáy cách nhau $l$ tạo nên mômen $q'l = \\sigma'\\Delta S\\cdot l$. Đồng nhất hai biểu thức:",
            "$$\\sigma'\\Delta S\\cdot l = P_e\\Delta S\\cdot l\\cos\\alpha \\implies \\sigma' = P_e\\cos\\alpha = P_{en} = \\vec{P}_e\\cdot\\vec{n}$$"
          ]
        },
        {
          heading: "5. Cường độ điện trường và điện cảm trong điện môi",
          lines: [
            "Khi đặt khối điện môi vuông góc với điện trường ngoài $\\vec{E}_0$ trong chân không, các điện tích liên kết $\\pm\\sigma'$ trên hai mặt tạo điện trường phụ ngược chiều $E' = \\dfrac{\\sigma'}{\\varepsilon_0} = \\dfrac{P_e}{\\varepsilon_0} = \\chi_e E$. Do đó:",
            "$$E = E_0 - E' = E_0 - \\chi_e E \\implies E = \\dfrac{E_0}{1 + \\chi_e} = \\dfrac{E_0}{\\varepsilon}$$",
            "Trong đó $\\varepsilon = 1 + \\chi_e > 1$ là **hằng số điện môi** của môi trường.",
            "**Véctơ điện cảm $\\vec{D}$ trong điện môi** (cơ sở giữ nguyên định lý O-G $\\oint_S \\vec{D}\\cdot d\\vec{S} = \\sum q_{\\text{tự do}}$):",
            "$$\\vec{D} = \\varepsilon_0\\vec{E} + \\vec{P}_e = \\varepsilon_0\\vec{E} + \\varepsilon_0\\chi_e\\vec{E} = \\varepsilon_0(1 + \\chi_e)\\vec{E} = \\varepsilon_0\\varepsilon\\vec{E}$$"
          ]
        }
      ]
    },
    {
      num: 11,
      chapter: 4,
      chapterName: "Chương 4 · Từ trường",
      pdfPages: "Trang 20–21",
      title: "Véctơ mật độ dòng điện $\\vec{j}$, Định luật Ohm vi phân & Suất điện động tổng quát",
      prompt: "Nêu định nghĩa, đặc điểm, ý nghĩa vật lý của véctơ mật độ dòng điện. Chứng minh công thức định luật Ohm dạng vi phân. Tìm biểu thức suất điện động của nguồn điện trong trường hợp tổng quát.",
      rubric: [
        "Định nghĩa, đặc điểm (điểm đặt, hướng, độ lớn $j = dI/dS_n$, đơn vị $\\text{A/m}^2$) và ý nghĩa vật lý của $\\vec{j}$.",
        "Chứng minh định luật Ohm dạng vi phân $\\vec{j} = \\sigma\\vec{E}$ qua khối trụ nhỏ dài $dl$, đáy $dS_n$, điện thế $V$ và $V + dV$.",
        "Chứng minh suất điện động tổng quát $\\mathcal{E} = \\oint_{(C)} \\vec{E}^*\\cdot d\\vec{s}$ (từ lực lạ và $\\oint_C \\vec{E}\\cdot d\\vec{s} = 0$)."
      ],
      corrections: [
        "Chuẩn hóa ký hiệu suất điện động là $\\mathcal{E}$ (thống nhất với Chương 5 & Chương 8) và làm rõ dấu $dU = V - (V + dV) = -dV = E\\,dl$ trong phép chứng minh $\\vec{j} = \\sigma\\vec{E}$."
      ],
      sections: [
        {
          heading: "1. Véctơ mật độ dòng điện $\\vec{j}$",
          lines: [
            "**Định nghĩa**: Tại một điểm trong vật dẫn có dòng điện chạy qua, véctơ mật độ dòng điện $\\vec{j}$ là đại lượng véctơ đặc trưng cho mật độ và chiều dòng điện tại điểm đó.",
            "**Đặc điểm**:",
            "- **Phương, chiều**: Cùng phương và cùng chiều với chuyển động có hướng của các hạt mang điện dương tại điểm đang xét (ngược chiều chuyển động của electron tự do).",
            "- **Độ lớn**: $j = \\dfrac{dI}{dS_n}$, trong đó $dI$ là cường độ dòng điện chạy qua phần tử diện tích $dS_n$ đặt **vuông góc** với phương chuyển động của hạt mang điện. Khi mặt $(S)$ bất kỳ: $I = \\int_{(S)} \\vec{j}\\cdot d\\vec{S}$.",
            "- **Đơn vị**: $\\text{A/m}^2$.",
            "**Ý nghĩa vật lý**: Độ lớn véctơ mật độ dòng điện $j$ có trị số bằng lượng điện tích dịch chuyển qua một đơn vị diện tích đặt vuông góc với dòng điện trong một đơn vị thời gian."
          ]
        },
        {
          heading: "2. Chứng minh định luật Ohm dạng vi phân",
          lines: [
            "Xét một phần tử hình trụ vô cùng nhỏ trong môi trường dẫn đồng chất (điện trở suất $\\rho$, độ dẫn điện $\\sigma = 1/\\rho$), có trục dọc theo chiều dòng điện, diện tích đáy $dS_n$, chiều dài $dl$. Điện thế hai đáy lần lượt là $V$ và $V + dV$ (giả sử dòng chảy theo chiều điện thế giảm nên $dV < 0$).",
            "Áp dụng định luật Ohm cho đoạn trụ nhỏ:",
            "$$dI = \\dfrac{dU}{dR} = \\dfrac{V - (V + dV)}{\\rho\\,\\dfrac{dl}{dS_n}} = \\dfrac{-dV}{dl}\\cdot\\dfrac{dS_n}{\\rho}$$",
            "Vì trục trụ dọc theo chiều $\\vec{E}$ nên $-\\dfrac{dV}{dl} = E$. Thay $\\sigma = 1/\\rho$ và chia hai vế cho $dS_n$:",
            "$$j = \\dfrac{dI}{dS_n} = \\dfrac{1}{\\rho}E = \\sigma E$$",
            "Do $\\vec{j}$ và $\\vec{E}$ cùng hướng nên viết dưới dạng véctơ (**định luật Ohm dạng vi phân**): $\\vec{j} = \\sigma\\vec{E}$."
          ]
        },
        {
          heading: "3. Biểu thức suất điện động của nguồn điện trong trường hợp tổng quát",
          lines: [
            "Lực tĩnh điện chỉ làm điện tích dương đi từ nơi điện thế cao xuống nơi điện thế thấp và $\\oint \\vec{E}\\cdot d\\vec{s} = 0$, nên không thể tự duy trì dòng điện lâu dài. Để duy trì hiệu điện thế hai cực, bên trong nguồn điện phải tồn tại **lực lạ $\\vec{F}^*$** (có bản chất hóa học, cơ học, quang học...) đặc trưng bởi cường độ trường lạ $\\vec{E}^* = \\vec{F}^*/q_0$.",
            "Khi dịch chuyển điện tích dương $q_0$ đi trọn một vòng mạch kín $(C)$, công của tổng hợp lực tĩnh điện và lực lạ là:",
            "$$A = \\oint_{(C)} q_0(\\vec{E} + \\vec{E}^*)\\cdot d\\vec{s} = q_0\\oint_{(C)} \\vec{E}\\cdot d\\vec{s} + q_0\\oint_{(C)} \\vec{E}^*\\cdot d\\vec{s}$$",
            "Vì trường tĩnh điện là trường thế nên $\\oint_{(C)} \\vec{E}\\cdot d\\vec{s} = 0$, suy ra $A = q_0\\oint_{(C)} \\vec{E}^*\\cdot d\\vec{s}$.",
            "**Suất điện động tổng quát $\\mathcal{E}$** của nguồn điện bằng công của lực lạ dịch chuyển một đơn vị điện tích dương đi một vòng kín:",
            "$$\\mathcal{E} = \\dfrac{A}{q_0} = \\oint_{(C)} \\vec{E}^*\\cdot d\\vec{s} \\qquad (\\text{đơn vị: V})$$",
            "*(Ghi chú mở rộng)*: Với đoạn mạch $AB$ chứa nguồn, $\\mathcal{E}_{AB} = \\int_A^B \\vec{E}^*\\cdot d\\vec{s}$ và định luật Ohm tổng quát là $I R_{AB} = (V_A - V_B) + \\mathcal{E}_{AB}$."
          ]
        }
      ]
    },
    {
      num: 12,
      chapter: 4,
      chapterName: "Chương 4 · Từ trường",
      pdfPages: "Trang 21–22",
      title: "Tương tác từ, Định luật Ampère (hai phần tử dòng), Từ trường & Véctơ $\\vec{B}$",
      prompt: "Tương tác từ là gì? Nêu nội dung của định luật Ampere. Định nghĩa từ trường. Nêu đặc điểm của véctơ cảm ứng từ.",
      rubric: [
        "Định nghĩa tương tác từ (tương tác giữa các dòng điện / điện tích chuyển động).",
        "Định luật Ampère về tương tác giữa **hai phần tử dòng điện** $I d\\vec{l}$ và $I_0 d\\vec{l}_0$: phương, chiều (tam diện thuận), độ lớn chân không & dạng véctơ trong môi trường.",
        "Định nghĩa từ trường.",
        "Đủ đặc điểm véctơ cảm ứng từ $d\\vec{B}$ (điểm đặt, phương, chiều **3 véctơ** tam diện thuận, độ lớn & dạng véctơ Biot–Savart–Laplace, ghi chú $\\vec{H} = \\vec{B}/(\\mu_0\\mu)$)."
      ],
      corrections: [
        "Khôi phục đúng **cấu trúc gốc của Câu 12** trong PDF CLB HTHT: Định luật Ampère về tương tác giữa **hai phần tử dòng điện** $I d\\vec{l}$ và $I_0 d\\vec{l}_0$ (bản trước đã thay nhầm bằng nguyên lý chồng chất).",
        "Sửa lỗi diễn đạt PDF: \"2 vectơ $d\\vec{l}, \\vec{r}, d\\vec{B}$\" → **3 véctơ** $d\\vec{l},\\; \\vec{r},\\; d\\vec{B}$ tạo thành tam diện thuận."
      ],
      sections: [
        {
          heading: "1. Tương tác từ là gì?",
          lines: [
            "Khác với tương tác tĩnh điện xảy ra giữa mọi điện tích đứng yên hay chuyển động, **tương tác từ** là tương tác lực chỉ xảy ra giữa các điện tích chuyển động (giữa các dòng điện với nhau, giữa nam châm với nam châm, hoặc giữa nam châm với dòng điện)."
          ]
        },
        {
          heading: "2. Nội dung định luật Ampère (tương tác giữa hai phần tử dòng điện)",
          lines: [
            "Xét hai phần tử dòng điện vô cùng nhỏ $I d\\vec{l}$ và $I_0 d\\vec{l}_0$ đặt cách nhau một khoảng $r$ trong chân không, véctơ $\\vec{r}$ vẽ từ $I d\\vec{l}$ tới $I_0 d\\vec{l}_0$. Gọi $\\theta = (I d\\vec{l}, \\vec{r})$ và $\\theta_0$ là góc giữa $I_0 d\\vec{l}_0$ với véctơ pháp tuyến $\\vec{n}$ của mặt phẳng chứa $(I d\\vec{l}, \\vec{r})$. Lực từ $d\\vec{F}_0$ do $I d\\vec{l}$ tác dụng lên $I_0 d\\vec{l}_0$ có:",
            "- **Điểm đặt**: Tại phần tử dòng điện $I_0 d\\vec{l}_0$.",
            "- **Phương**: Vuông góc với mặt phẳng chứa $I_0 d\\vec{l}_0$ và véctơ pháp tuyến $\\vec{n}$ (hay nằm trong mặt phẳng chứa $I d\\vec{l}, \\vec{r}$ và vuông góc với $I_0 d\\vec{l}_0$).",
            "- **Chiều**: Sao cho ba véctơ $I_0 d\\vec{l}_0$, $\\vec{n}$ và $d\\vec{F}_0$ lập thành **tam diện thuận**.",
            "- **Độ lớn trong chân không**:",
            "$$dF_0 = \\dfrac{\\mu_0}{4\\pi}\\cdot\\dfrac{(I\\,dl\\sin\\theta)(I_0\\,dl_0\\sin\\theta_0)}{r^2}$$",
            "Với $\\mu_0 = 4\\pi\\cdot 10^{-7}\\,\\text{H/m}$ là hằng số từ.",
            "- **Dạng véctơ trong chân không và trong môi trường đồng chất đẳng hướng** (có độ từ thẩm $\\mu$):",
            "$$d\\vec{F}_0 = \\dfrac{\\mu_0}{4\\pi}\\cdot\\dfrac{I_0 d\\vec{l}_0 \\times (I d\\vec{l} \\times \\vec{r})}{r^3}, \\qquad d\\vec{F} = \\dfrac{\\mu\\mu_0}{4\\pi}\\cdot\\dfrac{I_0 d\\vec{l}_0 \\times (I d\\vec{l} \\times \\vec{r})}{r^3}$$"
          ]
        },
        {
          heading: "3. Định nghĩa từ trường",
          lines: [
            "**Từ trường** là môi trường vật chất đặc biệt tồn tại xung quanh các dòng điện (hoặc các điện tích chuyển động, nam châm) và truyền tương tác từ giữa chúng.",
            "Tính chất cơ bản của từ trường là tác dụng lực từ lên bất kỳ dòng điện hay điện tích chuyển động nào đặt trong nó."
          ]
        },
        {
          heading: "4. Đặc điểm của véctơ cảm ứng từ $d\\vec{B}$ (Định luật Biot–Savart–Laplace)",
          lines: [
            "Từ định luật Ampère, viết lại $d\\vec{F} = I_0 d\\vec{l}_0 \\times d\\vec{B}$, ta xác định được véctơ cảm ứng từ $d\\vec{B}$ do một phần tử dòng điện $I d\\vec{l}$ gây ra tại điểm $M$ cách nó véctơ $\\vec{r}$ (vẽ từ $I d\\vec{l}$ đến $M$):",
            "- **Điểm đặt**: Tại điểm xét $M$.",
            "- **Phương**: Vuông góc với mặt phẳng chứa phần tử dòng điện $I d\\vec{l}$ và véctơ vị trí $\\vec{r}$.",
            "- **Chiều**: Sao cho **3 véctơ** $d\\vec{l},\\; \\vec{r},\\; d\\vec{B}$ theo đúng thứ tự đó lập thành một **tam diện thuận** (xác định bằng quy tắc cái vặn đinh ốc hoặc quy tắc nắm bàn tay phải).",
            "- **Độ lớn**: $dB = \\dfrac{\\mu\\mu_0}{4\\pi}\\cdot\\dfrac{I\\,dl\\sin\\theta}{r^2}$, với $\\theta = (d\\vec{l}, \\vec{r})$. Đơn vị của $B$ là **Tesla (T)**.",
            "- **Dạng véctơ**: $d\\vec{B} = \\dfrac{\\mu\\mu_0}{4\\pi}\\cdot\\dfrac{I\\,(d\\vec{l}\\times\\vec{r})}{r^3}$.",
            "*(Ghi chú mở rộng)*: Véctơ cường độ từ trường $\\vec{H} = \\dfrac{\\vec{B}}{\\mu\\mu_0}$ (đơn vị A/m) không phụ thuộc trực tiếp vào độ từ thẩm $\\mu$ của môi trường đồng chất."
          ]
        }
      ]
    },
    {
      num: 13,
      chapter: 4,
      chapterName: "Chương 4 · Từ trường",
      pdfPages: "Trang 22–24",
      title: "Nguyên lý chồng chất từ trường & Áp dụng (dòng thẳng, dòng tròn)",
      prompt: "Phát biểu nguyên lý chồng chất từ trường. Áp dụng cho dòng điện thẳng, dòng điện tròn.",
      rubric: [
        "Phát biểu nguyên lý chồng chất cho 1 dòng điện ($\\vec{B} = \\int d\\vec{B}$) và hệ nhiều dòng điện ($\\vec{B} = \\sum_{i=1}^n \\vec{B}_i$).",
        "Dòng điện thẳng đoạn $AB$: đặt $y = -R\\cot\\theta \\Rightarrow dy = +\\dfrac{R\\,d\\theta}{\\sin^2\\theta}$ ra $B = \\dfrac{\\mu\\mu_0 I}{4\\pi R}(\\cos\\theta_1 - \\cos\\theta_2)$ và giới hạn dây vô hạn $B = \\dfrac{\\mu\\mu_0 I}{2\\pi R}$.",
        "Dòng điện tròn bán kính $R$ trên trục cách tâm $h$: $B = \\dfrac{\\mu\\mu_0 I R^2}{2(R^2 + h^2)^{3/2}}$ và tại tâm ($h=0$): $B = \\dfrac{\\mu\\mu_0 I}{2R}$."
      ],
      corrections: [
        "Đính chính lỗi sai dấu vi phân ở PDF: Đặt trục $y = -R\\cot\\theta$ hướng theo chiều dòng điện để $dy = +\\dfrac{R\\,d\\theta}{\\sin^2\\theta} > 0$, sửa lỗi gõ cận tích phân `I \\int_A B`."
      ],
      sections: [
        {
          heading: "1. Phát biểu nguyên lý chồng chất từ trường",
          lines: [
            "Véctơ cảm ứng từ tổng hợp tại một điểm $M$ do một dòng điện có hình dạng bất kỳ (hoặc do một hệ nhiều dòng điện) gây ra bằng tổng véctơ các cảm ứng từ thành phần do từng phần tử dòng điện (hoặc từng dòng điện) gây ra tại $M$:",
            "- Với **một dòng điện bất kỳ**: $\\vec{B} = \\int_{\\text{dòng điện}} d\\vec{B}$.",
            "- Với **hệ $n$ dòng điện**: $\\vec{B} = \\sum_{i=1}^n \\vec{B}_i$."
          ]
        },
        {
          heading: "2. Áp dụng 1 — Dòng điện thẳng (đoạn $AB$ và dài vô hạn)",
          lines: [
            "Xét đoạn dây thẳng $AB$ mang dòng điện $I$ từ $A$ đến $B$, điểm $M$ cách đường thẳng chứa dây đoạn vuông góc $MH = R$. Chọn gốc tọa độ tại $H$ và trục $Hy$ cùng chiều dòng điện $I$. Gọi $\\theta$ là góc hợp bởi chiều dòng điện và véctơ $\\vec{r}$ nối từ phần tử $I\\,dy$ tới $M$ ($0 < \\theta < \\pi$).",
            "Ta có $\\cot\\theta = -\\dfrac{y}{R} \\Rightarrow y = -R\\cot\\theta$, lấy vi phân thu được $dy = +\\dfrac{R\\,d\\theta}{\\sin^2\\theta} > 0$ và $r = \\dfrac{R}{\\sin\\theta}$.",
            "Các véctơ $d\\vec{B}$ do mọi phần tử trên dây gây ra tại $M$ đều cùng phương vuông góc mặt phẳng $(M, AB)$ và cùng chiều (theo quy tắc nắm tay phải). Do đó độ lớn cảm ứng từ tổng hợp:",
            "$$\\begin{aligned} B &= \\int_A^B dB = \\int_{\\theta_1}^{\\theta_2} \\dfrac{\\mu\\mu_0 I\\sin\\theta}{4\\pi (R/\\sin\\theta)^2}\\cdot\\dfrac{R\\,d\\theta}{\\sin^2\\theta} \\\\ &= \\dfrac{\\mu\\mu_0 I}{4\\pi R}\\int_{\\theta_1}^{\\theta_2}\\sin\\theta\\,d\\theta = \\dfrac{\\mu\\mu_0 I}{4\\pi R}(\\cos\\theta_1 - \\cos\\theta_2) \\end{aligned}$$",
            "*(Hệ quả)*: Với **dây dẫn thẳng dài vô hạn**, $\\theta_1 \\to 0$ và $\\theta_2 \\to \\pi$ ($\\cos 0 - \\cos\\pi = 2$):",
            "$$B = \\dfrac{\\mu\\mu_0 I}{2\\pi R}, \\qquad H = \\dfrac{I}{2\\pi R}$$"
          ]
        },
        {
          heading: "3. Áp dụng 2 — Dòng điện tròn",
          lines: [
            "Xét vòng dây tròn tâm $O$ bán kính $R$ mang dòng điện $I$. Tính $\\vec{B}$ tại điểm $M$ nằm trên trục vòng dây, cách tâm $O$ đoạn $h$. Mọi phần tử $I d\\vec{l}$ đều vuông góc với $\\vec{r}$ ($\\theta = 90^\\circ$, $r = \\sqrt{R^2 + h^2}$) nên $dB = \\dfrac{\\mu\\mu_0 I\\,dl}{4\\pi r^2}$.",
            "Gọi $\\alpha$ là góc giữa $R$ và $r$ ($\\sin\\alpha = R/r$). Do tính đối xứng trục, các thành phần vuông góc trục triệt tiêu; chỉ còn thành phần dọc trục $dB_x = dB\\sin\\alpha$:",
            "$$dB_x = \\dfrac{\\mu\\mu_0 I\\,dl}{4\\pi r^2}\\cdot\\dfrac{R}{r} = \\dfrac{\\mu\\mu_0 I R}{4\\pi(R^2 + h^2)^{3/2}}\\,dl$$",
            "Tích phân trên toàn bộ chu vi vòng dây ($\\int dl = 2\\pi R$):",
            "$$B = \\int_0^{2\\pi R} dB_x = \\dfrac{\\mu\\mu_0 I R^2}{2(R^2 + h^2)^{3/2}}$$",
            "*(Hệ quả)*: Tại **tâm vòng dây** ($h = 0$): $B_{\\text{tâm}} = \\dfrac{\\mu\\mu_0 I}{2R}$."
          ]
        }
      ]
    },
    {
      num: 14,
      chapter: 4,
      chapterName: "Chương 4 · Từ trường",
      pdfPages: "Trang 24–25",
      title: "Từ thông & Định lý Ostrogradski–Gauss đối với từ trường",
      prompt: "Định nghĩa từ thông. Nêu nội dung định lý Ostrogradski-Gauss (Định luật Gauss) đối với từ trường.",
      rubric: [
        "Định nghĩa từ thông nguyên tố $d\\Phi_m = \\vec{B}\\cdot d\\vec{S}$ (nêu rõ $d\\vec{S} = \\vec{n}\\,dS$) và tích phân $\\Phi_m = \\int_{(S)} \\vec{B}\\cdot d\\vec{S}$, đơn vị Weber (Wb).",
        "Phát biểu định lý O-G đối với từ trường: $\\oint_{(S)} \\vec{B}\\cdot d\\vec{S} = 0$ (vi phân: $\\text{div}\\,\\vec{B} = 0$).",
        "Ý nghĩa vật lý: đường sức từ khép kín, không tồn tại đơn cực từ (từ tích tự do)."
      ],
      corrections: [],
      sections: [
        {
          heading: "1. Định nghĩa từ thông",
          lines: [
            "Xét một phần tử diện tích vô cùng nhỏ $dS$ đặt trong từ trường $\\vec{B}$. Gọi $d\\vec{S} = \\vec{n}\\,dS$ là véctơ diện tích có độ lớn bằng $dS$, phương vuông góc với mặt phẳng $dS$ và chiều theo pháp tuyến dương $\\vec{n}$.",
            "**Từ thông nguyên tố** gửi qua $dS$ là tích vô hướng:",
            "$$d\\Phi_m = \\vec{B}\\cdot d\\vec{S} = B\\,dS\\cos\\alpha \\qquad (\\alpha = (\\vec{B}, \\vec{n}))$$",
            "**Từ thông gửi qua một mặt $(S)$ bất kỳ** là tích phân mặt:",
            "$$\\Phi_m = \\int_{(S)} \\vec{B}\\cdot d\\vec{S} \\qquad (\\text{đơn vị: Weber, Wb})$$",
            "*(Trường hợp đặc biệt)*: Mặt phẳng diện tích $S$ đặt trong từ trường đều $\\vec{B}$ thì $\\Phi_m = BS\\cos\\alpha$ (khung $N$ vòng: $\\Phi_m = NBS\\cos\\alpha$)."
          ]
        },
        {
          heading: "2. Định lý Ostrogradski–Gauss đối với từ trường",
          lines: [
            "**Phát biểu**: Từ thông toàn phần gửi qua một mặt kín $(S)$ bất kỳ đặt trong từ trường luôn bằng không:",
            "$$\\oint_{(S)} \\vec{B}\\cdot d\\vec{S} = 0 \\qquad (\\text{dạng vi phân: } \\text{div}\\,\\vec{B} = 0)$$",
            "**Ý nghĩa vật lý**:",
            "1. Trong tự nhiên **không tồn tại từ tích tự do** (không có đơn cực từ Bắc hay Nam tách rời).",
            "2. Số đường sức từ đi vào một mặt kín bất kỳ luôn bằng số đường sức từ đi ra khỏi mặt kín đó, nghĩa là các đường sức từ luôn là những **đường cong khép kín** (từ trường là một trường xoáy)."
          ]
        }
      ]
    },
    {
      num: 15,
      chapter: 4,
      chapterName: "Chương 4 · Từ trường",
      pdfPages: "Trang 25–26",
      title: "Chứng minh định lý Ampère về dòng điện toàn phần & Ứng dụng (hình xuyến, ống dây)",
      prompt: "Chứng minh định lý Ampere về dòng điện toàn phần. Áp dụng cho cuộn dây hình xuyến, bên trong ống dây điện thẳng dài vô hạn.",
      rubric: [
        "Phát biểu $\\oint_{(C)} \\vec{H}\\cdot d\\vec{l} = \\sum_{k=1}^n I_k$ và quy ước dấu dòng điện.",
        "Chứng minh đủ 2 trường hợp: $(C)$ bao dòng $I$ ($0 \\to 2\\pi \\Rightarrow I$) và $(C)$ không bao dòng $I$ ($\\int_{1a2} d\\varphi + \\int_{2b1} d\\varphi = 0$, không thừa $\\varphi$!).",
        "Áp dụng 1 — Cuộn dây hình xuyến: $H = \\dfrac{nI}{2\\pi r},\\; B = \\dfrac{\\mu\\mu_0 nI}{2\\pi r}$.",
        "Áp dụng 2 — Ống dây thẳng dài vô hạn: chứng minh qua chu tuyến chữ nhật $abcd$ (và nêu liên hệ giới hạn hình xuyến $R \\to \\infty$): $H = n_0 I,\\; B = \\mu\\mu_0 n_0 I$."
      ],
      corrections: [
        "Đính chính 2 lỗi toán học nghiêm trọng PDF: (1) TH2 sửa $\\oint_{1a2}\\varphi\\,d\\varphi$ thành $\\oint_C d\\varphi = \\int_{1a2} d\\varphi + \\int_{2b1} d\\varphi = \\Delta\\varphi - \\Delta\\varphi = 0$; (2) Ống dây thẳng dài sửa phép chứng minh chuẩn bằng chu tuyến chữ nhật $abcd$ thu $H\\cdot L = nI \\Rightarrow H = n_0 I$ (không đồng nhất lưu số với $H$)."
      ],
      sections: [
        {
          heading: "1. Phát biểu & Chứng minh định lý Ampère về dòng điện toàn phần",
          lines: [
            "**Phát biểu**: Lưu số của véctơ cường độ từ trường $\\vec{H}$ dọc theo một đường cong kín $(C)$ bất kỳ bằng tổng đại số các cường độ dòng điện xuyên qua diện tích giới hạn bởi đường cong kín đó:",
            "$$\\oint_{(C)} \\vec{H}\\cdot d\\vec{l} = \\sum_{k=1}^n I_k$$",
            "*(Quy ước dấu: $I_k > 0$ nếu chiều dòng điện cùng chiều tiến của cái vặn đinh ốc quay theo chiều đi trên $(C)$; ngược lại $I_k < 0$)*.",
            "**Chứng minh cho một dòng thẳng dài vô hạn $I$**: Xét $(C)$ nằm trong mặt phẳng vuông góc với dòng điện. Tại điểm cách dây khoảng $r$, $\\vec{H}$ tiếp tuyến đường tròn bán kính $r$ với $H = \\dfrac{I}{2\\pi r}$, nên $\\vec{H}\\cdot d\\vec{l} = H\\,ds_\\perp = H\\,r\\,d\\varphi = \\dfrac{I}{2\\pi}\\,d\\varphi$.",
            "- *Trường hợp 1 ($(C)$ bao quanh dòng $I$)*: Khi đi hết vòng kín $(C)$ theo chiều dương, góc cực $\\varphi$ tăng từ $0$ đến $2\\pi$:",
            "$$\\oint_{(C)} \\vec{H}\\cdot d\\vec{l} = \\dfrac{I}{2\\pi}\\int_0^{2\\pi} d\\varphi = I$$",
            "- *Trường hợp 2 ($(C)$ không bao quanh dòng $I$)*: Từ $O$ kẻ hai tiếp tuyến tới $(C)$ tại $1$ và $2$, chia $(C)$ thành cung ngoài $1a2$ (tăng góc $+\\Delta\\varphi$) và cung trong $2b1$ (giảm góc $-\\Delta\\varphi$):",
            "$$\\oint_{(C)} \\vec{H}\\cdot d\\vec{l} = \\dfrac{I}{2\\pi}\\left(\\int_{1a2} d\\varphi + \\int_{2b1} d\\varphi\\right) = \\dfrac{I}{2\\pi}(\\Delta\\varphi - \\Delta\\varphi) = 0$$",
            "**Mở rộng cho hệ $n$ dòng điện**: Áp dụng nguyên lý chồng chất $\\vec{H} = \\sum \\vec{H}_k$; mọi dòng không xuyên qua mặt giới hạn bởi $(C)$ cho lưu số bằng $0$, suy ra $\\oint_{(C)} \\vec{H}\\cdot d\\vec{l} = \\sum_{k=1}^n I_k$."
          ]
        },
        {
          heading: "2. Áp dụng 1 — Cuộn dây hình xuyến (Toroid)",
          lines: [
            "Xét cuộn dây hình xuyến có $n$ vòng quấn đều mang dòng điện $I$. Chọn đường cong kín $(C)$ là đường tròn đồng tâm nằm trong lõi hình xuyến bán kính $r$. Do đối xứng, $\\vec{H}$ luôn tiếp tuyến $(C)$ và có độ lớn không đổi dọc $(C)$. Tổng dòng điện xuyên qua hình tròn $(C)$ là $nI$. Theo định lý Ampère:",
            "$$\\oint_{(C)} \\vec{H}\\cdot d\\vec{l} = H\\cdot 2\\pi r = nI \\implies H = \\dfrac{nI}{2\\pi r}, \\qquad B = \\dfrac{\\mu\\mu_0 nI}{2\\pi r}$$"
          ]
        },
        {
          heading: "3. Áp dụng 2 — Bên trong ống dây điện thẳng dài vô hạn (Solenoid)",
          lines: [
            "Xét ống dây thẳng rất dài quấn đều với mật độ $n_0 = \\dfrac{n}{l}$ vòng/m mang dòng $I$. Bên trong ống từ trường đều song song trục ống; bên ngoài ống rất dài từ trường coi như bằng $0$. Chọn chu tuyến chữ nhật kín $abcd$ có cạnh $ab = L$ nằm trong lòng ống, $cd = L$ nằm ngoài ống, $bc$ và $da$ vuông góc với $\\vec{H}$.",
            "Áp dụng định lý Ampère (tổng dòng xuyên qua chu tuyến là $n_0 L I$):",
            "$$\\oint_{abcd} \\vec{H}\\cdot d\\vec{l} = \\int_a^b H\\,dl + 0 + 0 + 0 = H\\cdot L = n_0 L I$$",
            "Rút gọn $L$ thu được:",
            "$$H = n_0 I = \\dfrac{n}{l}I, \\qquad B = \\mu\\mu_0 n_0 I$$",
            "*(Nhận xét)*: Ta cũng có thể coi đoạn ống dây thẳng rất dài là giới hạn của một phần cuộn dây hình xuyến khi bán kính $r \\to \\infty$, khi đó chu vi cung $2\\pi r$ tương ứng chiều dài $l$ và mật độ vòng là $n_0 = n/l$, vẫn cho đúng $H = n_0 I$."
          ]
        }
      ]
    },
    {
      num: 16,
      chapter: 4,
      chapterName: "Chương 4 · Từ trường",
      pdfPages: "Trang 26–27",
      title: "Đặc điểm lực từ (Ampère), Tác dụng lên khung dòng điện kín & Công của lực từ",
      prompt: "Nêu đặc điểm của lực từ (lực Ampere). Trình bày về tác dụng của từ trường đều lên một mạch điện kín. Tính công của lực từ.",
      rubric: [
        "Đặc điểm lực Ampère $d\\vec{F} = I d\\vec{l} \\times \\vec{B}$ (điểm đặt, phương, chiều tam diện thuận / bàn tay trái, độ lớn $dF = Idl B\\sin\\alpha$).",
        "Tác dụng của từ trường đều lên khung chữ nhật $ABCD$ cạnh $a, b$ quay quanh trục $\\Delta$: $\\vec{F}_1 \\uparrow\\downarrow \\vec{F}_2$ triệt tiêu; cặp $\\vec{F}, \\vec{F}'$ tạo ngẫu lực quay khung tới mặt khung $\\perp \\vec{B}$; **bổ sung mômen ngẫu lực** $\\vec{M} = \\vec{p}_m \\times \\vec{B}$ ($M = ISB\\sin\\alpha$).",
        "Tính công của lực từ: $dA = F\\,ds = IlB\\,ds = IB\\,dS = I\\,d\\Phi_m \\Rightarrow A = I(\\Phi_{m2} - \\Phi_{m1})$."
      ],
      corrections: [
        "Bổ sung công thức mômen ngẫu lực từ $\\vec{M} = \\vec{p}_m \\times \\vec{B}$ ($M = ISB\\sin\\alpha$) mà PDF gốc còn thiếu."
      ],
      sections: [
        {
          heading: "1. Đặc điểm của lực từ (lực Ampère)",
          lines: [
            "Phần tử dòng điện $I d\\vec{l}$ đặt trong từ trường cảm ứng từ $\\vec{B}$ chịu tác dụng của lực từ $d\\vec{F}$:",
            "$$d\\vec{F} = I\\,(d\\vec{l} \\times \\vec{B})$$",
            "- **Điểm đặt**: Tại phần tử dòng điện $I d\\vec{l}$.",
            "- **Phương**: Vuông góc với mặt phẳng chứa $I d\\vec{l}$ và $\\vec{B}$.",
            "- **Chiều**: Sao cho ba véctơ $I d\\vec{l},\\; \\vec{B},\\; d\\vec{F}$ lập thành tam diện thuận (hay dùng quy tắc bàn tay trái).",
            "- **Độ lớn**: $dF = I\\,dl\\,B\\sin\\alpha$, trong đó $\\alpha = (d\\vec{l}, \\vec{B})$."
          ]
        },
        {
          heading: "2. Tác dụng của từ trường đều lên một mạch điện kín",
          lines: [
            "Xét khung dây chữ nhật $ABCD$ (cạnh $AD = BC = a$, cạnh $AB = CD = b$, diện tích $S = ab$) mang dòng điện $I$, có thể quay quanh trục $\\Delta$ đi qua trung điểm của $AB$ và $CD$, đặt trong từ trường đều $\\vec{B} \\perp \\Delta$. Gọi $\\alpha = (\\vec{n}, \\vec{B})$ là góc giữa pháp tuyến dương $\\vec{n}$ của khung và $\\vec{B}$.",
            "- Hai lực $\\vec{F}_1, \\vec{F}_2$ tác dụng lên cạnh $AB$ và $CD$ có cùng độ lớn, ngược chiều và cùng nằm trên trục $\\Delta$ nên **triệt tiêu nhau**.",
            "- Hai lực $\\vec{F}, \\vec{F}'$ tác dụng lên cạnh $AD$ và $BC$ có cùng độ lớn $F = F' = IaB$, ngược chiều nhưng **không cùng giá**, tạo thành một **ngẫu lực từ** làm khung quay theo chiều giảm góc $\\alpha$ về vị trí cân bằng bền khi mặt khung vuông góc với $\\vec{B}$ ($\\vec{n} \\uparrow\\uparrow \\vec{B}$).",
            "- **Mômen ngẫu lực từ** (với cánh tay đòn $d = b\\sin\\alpha$ và mômen từ khung $\\vec{p}_m = I\\vec{S} = IS\\vec{n}$):",
            "$$M = F\\cdot b\\sin\\alpha = IabB\\sin\\alpha = ISB\\sin\\alpha, \\qquad \\vec{M} = \\vec{p}_m \\times \\vec{B}$$"
          ]
        },
        {
          heading: "3. Tính công của lực từ",
          lines: [
            "Xét đoạn dây dẫn $MN$ chiều dài $l$ mang dòng $I$ trượt tự do dọc theo hai thanh ray song song trong từ trường đều $\\vec{B}$ vuông góc với mặt phẳng mạch. Lực từ tác dụng lên $MN$ có độ lớn $F = IlB$. Khi $MN$ dịch chuyển một đoạn vô cùng nhỏ $ds$ theo chiều lực từ (quét thêm diện tích $dS = l\\,ds$ làm từ thông biến thiên $d\\Phi_m = B\\,dS$):",
            "$$dA = F\\,ds = IlB\\,ds = IB\\,dS = I\\,d\\Phi_m$$",
            "Tích phân từ trạng thái $(1)$ có từ thông $\\Phi_{m1}$ đến trạng thái $(2)$ có từ thông $\\Phi_{m2}$ (khi cường độ dòng điện $I$ không đổi):",
            "$$A = \\int_1^2 I\\,d\\Phi_m = I(\\Phi_{m2} - \\Phi_{m1})$$",
            "Công thức trên đúng cho mọi mạch điện kín dịch chuyển hoặc biến dạng trong từ trường bất kỳ."
          ]
        }
      ]
    },
    {
      num: 17,
      chapter: 4,
      chapterName: "Chương 4 · Từ trường",
      pdfPages: "Trang 27–29",
      title: "Đặc điểm lực Lorentz & Chuyển động hạt tích điện trong từ trường đều",
      prompt: "Nêu đặc điểm của lực Lorentz. Nêu kết quả khảo sát chuyển động của hạt tích điện trong từ trường đều (xét cả trường hợp hạt mang điện bay vào từ trường theo phương không vuông góc với đường sức từ trường đều).",
      rubric: [
        "Thiết lập $\\vec{F}_L = q(\\vec{v} \\times \\vec{B})$ từ $I d\\vec{l} = q\\vec{v}$; nêu đủ điểm đặt, phương, chiều **3 véctơ** tam diện thuận, độ lớn và tính chất **không sinh công**.",
        "Trường hợp 1 ($\\vec{v} \\perp \\vec{B}$): $R = \\dfrac{mv}{|q|B}$, $T = \\dfrac{2\\pi m}{|q|B}$, tần số góc $\\omega = \\dfrac{|q|B}{m}$, **phương trình chuyển động** $x, y$ và **phương trình quỹ đạo** $x^2 + y^2 = R^2$.",
        "Trường hợp 2 (góc $\\alpha$ bất kỳ): phân tích $\\vec{v} = \\vec{v}_\\perp + \\vec{v}_\\parallel$, quỹ đạo xoắn ốc ($R, T, \\omega$ và bước ốc $h = \\dfrac{2\\pi m v\\cos\\alpha}{|q|B}$)."
      ],
      corrections: [
        "Sửa lỗi chính tả PDF (\"bay và từ trường\" → \"bay vào từ trường\", \"2 vectơ\" → **3 véctơ** $q\\vec{v},\\; \\vec{B},\\; \\vec{F}_L$ tam diện thuận) và phân biệt rõ tần số góc $\\omega$ với tần số $f$.",
        "Khôi phục **phương trình chuyển động** và **phương trình quỹ đạo** $x^2 + y^2 = R^2$ từ bản PDF gốc."
      ],
      sections: [
        {
          heading: "1. Đặc điểm của lực Lorentz",
          lines: [
            "Một hạt mang điện tích $q$ chuyển động với vận tốc $\\vec{v}$ tương đương phần tử dòng điện $I d\\vec{l} = q\\vec{v}$. Do đó lực từ (**lực Lorentz**) tác dụng lên hạt đặt trong từ trường $\\vec{B}$ là:",
            "$$\\vec{F}_L = q(\\vec{v} \\times \\vec{B})$$",
            "- **Điểm đặt**: Tại hạt mang điện tích $q$.",
            "- **Phương**: Vuông góc với mặt phẳng chứa $\\vec{v}$ và $\\vec{B}$.",
            "- **Chiều**: Sao cho **3 véctơ** $q\\vec{v},\\; \\vec{B},\\; \\vec{F}_L$ lập thành tam diện thuận (với $q < 0$, chiều ngược quy tắc bàn tay trái cho $q > 0$).",
            "- **Độ lớn**: $F_L = |q|vB\\sin\\alpha$, trong đó $\\alpha = (\\vec{v}, \\vec{B})$.",
            "- **Tính chất**: Vì $\\vec{F}_L \\perp \\vec{v}$ nên công suất $dA = \\vec{F}_L\\cdot\\vec{v}\\,dt = 0$; lực Lorentz chỉ làm đổi hướng vận tốc chứ **không sinh công** và không làm thay đổi độ lớn vận tốc $v$."
          ]
        },
        {
          heading: "2. Trường hợp 1 — Hạt bay vuông góc với đường sức ($\\vec{v} \\perp \\vec{B}$)",
          lines: [
            "Góc $\\alpha = 90^\\circ$ nên $F_L = |q|vB = \\text{const}$, luôn vuông góc với $\\vec{v}$ và đóng vai trò lực hướng tâm. Hạt **chuyển động tròn đều** trong mặt phẳng vuông góc với $\\vec{B}$:",
            "$$|q|vB = \\dfrac{mv^2}{R} \\implies R = \\dfrac{mv}{|q|B}$$",
            "Chu kỳ, tần số góc và tần số quay (đều độc lập với vận tốc $v$ ở chế độ không tương đối tính):",
            "$$T = \\dfrac{2\\pi R}{v} = \\dfrac{2\\pi m}{|q|B}, \\qquad \\omega = \\dfrac{2\\pi}{T} = \\dfrac{|q|B}{m}, \\qquad f = \\dfrac{|q|B}{2\\pi m}$$",
            "**Phương trình chuyển động** (trong hệ tọa độ $Oxy$ nằm trong mặt phẳng quỹ đạo, gốc $O$ tại tâm vòng tròn):",
            "$$x = R\\cos(\\omega t + \\varphi), \\qquad y = R\\sin(\\omega t + \\varphi)$$",
            "**Phương trình quỹ đạo** (đường tròn tâm $O$, bán kính $R$): $x^2 + y^2 = R^2$."
          ]
        },
        {
          heading: "3. Trường hợp 2 — Hạt bay không vuông góc với đường sức (góc $\\alpha$ bất kỳ)",
          lines: [
            "Phân tích véctơ vận tốc $\\vec{v}$ thành hai thành phần: song song đường sức $\\vec{v}_\\parallel$ ($v_\\parallel = v\\cos\\alpha$) và vuông góc đường sức $\\vec{v}_\\perp$ ($v_\\perp = v\\sin\\alpha$).",
            "- Thành phần $\\vec{v}_\\parallel$ không chịu lực Lorentz nên hạt chuyển động **thẳng đều** dọc theo đường sức từ.",
            "- Thành phần $\\vec{v}_\\perp$ chịu lực $F_L = |q|v_\\perp B$ nên hạt chuyển động **tròn đều** trong mặt phẳng vuông góc với $\\vec{B}$.",
            "Tổng hợp hai chuyển động cho **quỹ đạo đường xoắn ốc** (đinh ốc) quấn quanh đường sức từ với các đặc trưng:",
            "$$R = \\dfrac{mv_\\perp}{|q|B} = \\dfrac{mv\\sin\\alpha}{|q|B}, \\qquad T = \\dfrac{2\\pi m}{|q|B}, \\qquad \\omega = \\dfrac{|q|B}{m}$$",
            "Bước xoắn ốc (quãng đường hạt tịnh tiến dọc $\\vec{B}$ sau một chu kỳ):",
            "$$h = v_\\parallel\\cdot T = \\dfrac{2\\pi m v\\cos\\alpha}{|q|B}$$"
          ]
        }
      ]
    },
    {
      num: 18,
      chapter: 5,
      chapterName: "Chương 5 · Cảm ứng điện từ",
      pdfPages: "Trang 30–31",
      title: "Cảm ứng điện từ, Các định luật, Tự cảm & Giải thích hiệu ứng bề mặt",
      prompt: "Định nghĩa hiện tượng cảm ứng điện từ. Nêu nội dung các định luật về hiện tượng cảm ứng điện từ. Hiện tượng tự cảm là gì? Nêu định nghĩa, công thức tính độ tự cảm; công thức tính suất điện động tự cảm. Giải thích định tính hiệu ứng bề mặt.",
      rubric: [
        "Định nghĩa cảm ứng điện từ và **4 kết luận thí nghiệm Faraday**.",
        "Định luật Lenz (chống nguyên nhân sinh ra nó) & Định luật cơ bản Faraday $\\mathcal{E}_c = -\\dfrac{d\\Phi_m}{dt}$.",
        "Hiện tượng tự cảm, định nghĩa độ tự cảm $L = \\Phi_m/I$, công thức ống dây thẳng dài $L = \\mu\\mu_0\\dfrac{n^2 S}{l} = \\mu\\mu_0 n_0^2 V$, suất điện động tự cảm $\\mathcal{E}_{\\text{tc}} = -L\\dfrac{dI}{dt}$.",
        "Giải thích định tính hiệu ứng bề mặt (cả $1/4$ chu kỳ đầu $I$ tăng và $1/4$ chu kỳ tiếp $I$ giảm + cơ chế dòng Foucault ở lõi vs vỏ ngoài)."
      ],
      corrections: [
        "Sửa lỗi tiêu đề PDF (\"hiện tượng Chiều điện từ\" → \"cảm ứng điện từ\", \"Lenx\" → \"Lenz\"), bổ sung biểu thức Faraday $\\mathcal{E}_c = -\\dfrac{d\\Phi_m}{dt}$ và khôi phục trọn 4 kết luận thí nghiệm Faraday."
      ],
      sections: [
        {
          heading: "1. Định nghĩa hiện tượng cảm ứng điện từ & 4 kết luận thí nghiệm Faraday",
          lines: [
            "**Định nghĩa**: Hiện tượng xuất hiện dòng điện (gọi là **dòng điện cảm ứng**) trong một mạch điện kín khi từ thông gửi qua diện tích giới hạn bởi mạch đó biến thiên theo thời gian gọi là **hiện tượng cảm ứng điện từ**.",
            "**4 kết luận rút ra từ thí nghiệm Faraday**:",
            "1. Bất cứ khi nào từ thông gửi qua mạch kín thay đổi thì trong mạch xuất hiện dòng điện cảm ứng.",
            "2. Dòng điện cảm ứng chỉ tồn tại trong thời gian từ thông qua mạch đang biến thiên.",
            "3. Khi từ thông tăng hoặc giảm, dòng điện cảm ứng có chiều ngược nhau.",
            "4. Cường độ dòng điện cảm ứng càng lớn khi tốc độ biến thiên của từ thông càng nhanh."
          ]
        },
        {
          heading: "2. Các định luật về hiện tượng cảm ứng điện từ",
          lines: [
            "**Định luật Lenz** (xác định chiều): Dòng điện cảm ứng luôn có chiều sao cho từ trường do nó sinh ra có tác dụng **chống lại** nguyên nhân đã sinh ra nó (chống lại sự biến thiên của từ thông ban đầu qua mạch).",
            "**Định luật cơ bản Faraday** (xác định độ lớn & chiều): Suất điện động cảm ứng xuất hiện trong mạch kín bằng về độ lớn và trái dấu với tốc độ biến thiên của từ thông qua mạch đó (dấu trừ thể hiện định luật Lenz):",
            "$$\\mathcal{E}_c = -\\dfrac{d\\Phi_m}{dt}$$"
          ]
        },
        {
          heading: "3. Hiện tượng tự cảm, Độ tự cảm & Suất điện động tự cảm",
          lines: [
            "**Hiện tượng tự cảm**: Là hiện tượng cảm ứng điện từ xảy ra trong chính một mạch điện khi cường độ dòng điện chạy qua mạch biến thiên làm từ thông riêng qua mạch thay đổi.",
            "**Độ tự cảm (hệ số tự cảm) $L$**: Khi xung quanh không có chất sắt từ, từ thông riêng $\\Phi_m$ qua mạch tỉ lệ thuận với dòng điện $I$: $\\Phi_m = L\\cdot I$. Do đó:",
            "$$L = \\dfrac{\\Phi_m}{I} \\qquad (\\text{đơn vị: Henry, H})$$",
            "Với **ống dây thẳng dài** ($n$ vòng, chiều dài $l$, tiết diện $S$, thể tích $V = Sl$, mật độ vòng $n_0 = n/l$): từ $B = \\mu\\mu_0\\dfrac{n}{l}I \\Rightarrow \\Phi_m = nBS = \\mu\\mu_0\\dfrac{n^2 S}{l}I$, suy ra:",
            "$$L = \\mu\\mu_0\\dfrac{n^2 S}{l} = \\mu\\mu_0 n_0^2 V$$",
            "**Suất điện động tự cảm** (khi $L = \\text{const}$):",
            "$$\\mathcal{E}_{\\text{tc}} = -\\dfrac{d\\Phi_m}{dt} = -L\\dfrac{dI}{dt}$$"
          ]
        },
        {
          heading: "4. Giải thích định tính hiệu ứng bề mặt (Skin effect)",
          lines: [
            "Xét dòng điện xoay chiều tần số cao chạy qua một dây dẫn hình trụ. Từ trường do dòng điện sinh ra biến thiên rất nhanh bên trong tiết diện dây, tạo ra các **dòng điện xoáy cảm ứng (Foucault / tự cảm)** ngay trong lòng dây dẫn chống lại sự biến thiên dòng chính:",
            "- **Trong $1/4$ chu kỳ đầu** (khi $I$ tăng): Dòng tự cảm ở phần lõi bên trong chạy **ngược chiều** với dòng chính để cản trở sự tăng dòng, trong khi sát bề mặt ngoài dòng tự cảm cùng chiều tăng cường dòng chính.",
            "- **Trong $1/4$ chu kỳ tiếp theo** (khi $I$ giảm): Dòng tự cảm đổi chiều để cản trở sự giảm dòng ở lõi, làm mật độ dòng phân bố lệch hẳn ra lớp vỏ ngoài. *(Tính chất này lặp lại ở nửa chu kỳ sau.)*",
            "Do tốc độ biến thiên từ thông $\\partial B/\\partial t$ lớn ở tần số cao, hai dòng hầu như triệt tiêu nhau trong lõi dây và cộng hưởng ra sát mặt ngoài: **dòng điện cao tần hầu như chỉ chạy ở một lớp mỏng sát bề mặt dây dẫn**, làm tăng điện trở hiệu dụng của dây."
          ]
        }
      ]
    },
    {
      num: 19,
      chapter: 5,
      chapterName: "Chương 5 · Cảm ứng điện từ",
      pdfPages: "Trang 31–32",
      title: "Năng lượng từ trường của mạch điện có độ tự cảm $L$ & từ trường bất kỳ",
      prompt: "Dẫn ra công thức tính năng lượng từ trường của mạch điện có độ tự cảm L, năng lượng của từ trường bất kỳ.",
      rubric: [
        "Thiết lập cân bằng năng lượng khi đóng mạch: $\\mathcal{E} + \\mathcal{E}_{\\text{tc}} = Ri \\Rightarrow \\mathcal{E}i\\,dt = Ri^2\\,dt + Li\\,di$.",
        "Tích phân $0 \\to I$ thu được $W_m = \\dfrac{1}{2}LI^2$.",
        "Từ ống dây thẳng dài suy mật độ năng lượng $w_m = \\dfrac{1}{2}\\mu\\mu_0 H^2 = \\dfrac{B^2}{2\\mu\\mu_0} = \\dfrac{1}{2}\\vec{B}\\cdot\\vec{H}$ (ký hiệu chữ thường $w_m$!).",
        "Từ trường bất kỳ: $W_m = \\int_V w_m\\,dV$."
      ],
      corrections: [
        "Đính chính ký hiệu PDF: Đổi chữ Hy Lạp $\\omega_m$ (dễ nhầm tần số góc) thành chữ Latin thường $w_m$ cho mật độ năng lượng từ trường."
      ],
      sections: [
        {
          heading: "1. Năng lượng từ trường của mạch điện có độ tự cảm $L$",
          lines: [
            "Xét mạch kín gồm nguồn điện $\\mathcal{E}$, điện trở toàn mạch $R$ và cuộn dây có độ tự cảm $L$. Khi đóng khóa K, dòng điện tăng từ $0$ đến giá trị ổn định $I$, xuất hiện suất điện động tự cảm $\\mathcal{E}_{\\text{tc}} = -L\\dfrac{di}{dt}$. Theo định luật Ohm cho cả mạch:",
            "$$\\mathcal{E} + \\mathcal{E}_{\\text{tc}} = Ri \\implies \\mathcal{E} - L\\dfrac{di}{dt} = Ri$$",
            "Nhân cả hai vế với $i\\,dt$:",
            "$$\\mathcal{E}i\\,dt = Ri^2\\,dt + Li\\,di$$",
            "Trong đó $\\mathcal{E}i\\,dt$ là công nguồn điện cung cấp, $Ri^2\\,dt$ là nhiệt lượng Joule–Lenz tỏa ra, còn $dW_m = Li\\,di$ là năng lượng chuyển hóa thành **năng lượng từ trường** tích lũy trong cuộn dây. Tích phân từ $i = 0$ đến $i = I$:",
            "$$W_m = \\int_0^I Li\\,di = \\dfrac{1}{2}LI^2$$"
          ]
        },
        {
          heading: "2. Mật độ năng lượng & Năng lượng của từ trường bất kỳ",
          lines: [
            "Xét ống dây solenoid thẳng dài có $L = \\mu\\mu_0\\dfrac{n^2}{l}S = \\mu\\mu_0 n_0^2 V$ (thể tích lõi $V = Sl$) và từ trường đều trong lòng $B = \\mu\\mu_0 n_0 I \\Rightarrow H = n_0 I$. Thay vào $W_m = \\dfrac{1}{2}LI^2$:",
            "$$W_m = \\dfrac{1}{2}\\mu\\mu_0\\dfrac{n^2}{l^2}I^2\\cdot V = \\left(\\dfrac{1}{2}\\mu\\mu_0 H^2\\right)V = \\left(\\dfrac{B^2}{2\\mu\\mu_0}\\right)V$$",
            "Do đó **mật độ năng lượng từ trường $w_m$** (năng lượng từ trường trong một đơn vị thể tích, đơn vị $\\text{J/m}^3$) là:",
            "$$w_m = \\dfrac{W_m}{V} = \\dfrac{1}{2}\\mu\\mu_0 H^2 = \\dfrac{B^2}{2\\mu\\mu_0} = \\dfrac{1}{2}\\vec{B}\\cdot\\vec{H}$$",
            "Với **từ trường bất kỳ** phân bố trong thể tích $V$ (chia thành các phần tử $dV$ coi từ trường đều):",
            "$$W_m = \\int_V w_m\\,dV = \\dfrac{1}{2}\\int_V \\vec{B}\\cdot\\vec{H}\\,dV = \\dfrac{1}{2}\\int_V \\mu\\mu_0 H^2\\,dV$$"
          ]
        }
      ]
    },
    {
      num: 20,
      chapter: 6,
      chapterName: "Chương 6 · Vật liệu từ",
      pdfPages: "Trang 33–34",
      title: "Sự từ hóa, Phân loại vật liệu từ, Mômen từ – Mômen động lượng & Hiệu ứng nghịch từ",
      prompt: "Sự từ hóa là gì? Phân biệt các loại vật liệu từ. Nêu đặc điểm của mômen từ và mômen động lượng của nguyên tử. Giải thích hiệu ứng nghịch từ.",
      rubric: [
        "Sự từ hóa & **3 thí nghiệm minh họa** (Sắt $\\text{Fe}$, Nhôm $\\text{Al}$, **Bismut $\\text{Bi}$**) với $\\vec{B} = \\vec{B}_0 + \\vec{B}'$.",
        "Phân biệt 3 loại vật liệu từ: nghịch từ, thuận từ, sắt từ.",
        "Đặc điểm **mômen từ quỹ đạo** $\\vec{p}_m$ ($p_m = \\dfrac{evr}{2}$, phương, chiều tiến cái vặn đinh ốc) và **mômen động lượng quỹ đạo** $\\vec{l} = \\vec{r} \\times m\\vec{v}$ ($\\vec{p}_m = -\\dfrac{e}{2m}\\vec{l}$).",
        "Giải thích hiệu ứng nghịch từ (chuyển động tuế sai Larmor tạo $\\Delta\\vec{p}_m = -\\dfrac{e^2 Z\\overline{r^2}}{6m}\\vec{B}_0$ luôn ngược chiều $\\vec{B}_0$)."
      ],
      corrections: [
        "Khôi phục đúng **cả 5 mục (a–e)** của Câu 20 trong PDF gốc (tách véctơ từ độ $\\vec{J}$ về đúng Câu 21).",
        "Sửa lỗi chính tả PDF (\"Bimus\" → \"Bismut (Bi)\", \"chiều tiền\" → \"chiều tiến\") và bổ sung biểu thức véctơ $\\vec{p}_m = -\\dfrac{e}{2m}\\vec{l}$."
      ],
      sections: [
        {
          heading: "1. Sự từ hóa là gì? (3 thí nghiệm Sắt, Nhôm, Bismut)",
          lines: [
            "**Định nghĩa**: Mọi chất khi đặt vào trong từ trường ngoài $\\vec{B}_0$ đều tự trở thành một nguồn sinh ra từ trường phụ $\\vec{B}'$, làm cảm ứng từ tổng hợp trong chất là $\\vec{B} = \\vec{B}_0 + \\vec{B}'$. Hiện tượng đó gọi là **sự từ hóa**.",
            "**3 thí nghiệm treo thanh mẫu giữa hai cực nam châm điện**:",
            "- **Thanh Sắt ($\\text{Fe}$)**: Bị hút quay rất nhanh và nằm dọc theo đường sức từ $\\vec{B}_0$.",
            "- **Thanh Nhôm ($\\text{Al}$)**: Bị quay yếu dần về hướng dọc theo đường sức từ $\\vec{B}_0$.",
            "- **Thanh Bismut ($\\text{Bi}$)**: Bị đẩy quay yếu về phương vuông góc với đường sức từ $\\vec{B}_0$."
          ]
        },
        {
          heading: "2. Phân biệt các loại vật liệu từ",
          lines: [
            "- **Chất nghịch từ**: $\\vec{B}'$ ngược chiều $\\vec{B}_0$, $|\\vec{B}| < |\\vec{B}_0|$ ($\\mu \\lesssim 1$, rất gần $1$). Ví dụ: $\\text{Bi, Cu, Ag, Au, H}_2\\text{O}$.",
            "- **Chất thuận từ**: $\\vec{B}'$ cùng chiều $\\vec{B}_0$, $|\\vec{B}| > |\\vec{B}_0|$ ($\\mu \\gtrsim 1$, rất gần $1$). Ví dụ: $\\text{Al, Na, K, Pt, O}_2$.",
            "- **Chất sắt từ**: $\\vec{B}'$ cùng chiều và lớn gấp bội $\\vec{B}_0$, $|\\vec{B}| \\gg |\\vec{B}_0|$ ($\\mu \\gg 1$, khoảng $10^2 \\div 10^5$). Ví dụ: $\\text{Fe, Co, Ni}$ và hợp kim."
          ]
        },
        {
          heading: "3. Đặc điểm của mômen từ nguyên tử (quỹ đạo electron)",
          lines: [
            "Một electron mang điện tích $-e$ chuyển động tròn đều bán kính $r$ với vận tốc $v$ tương đương dòng điện kín cường độ $I = \\dfrac{e}{T} = \\dfrac{ev}{2\\pi r}$ có chiều **ngược chiều** chuyển động của electron. Mômen từ quỹ đạo $\\vec{p}_m = I\\vec{S}$ có:",
            "- **Phương**: Vuông góc với mặt phẳng quỹ đạo của electron.",
            "- **Chiều**: Là **chiều tiến** của cái vặn đinh ốc quay theo chiều dòng điện kín (tức quay ngược chiều chuyển động của electron).",
            "- **Độ lớn**: $p_m = I\\cdot S = \\dfrac{ev}{2\\pi r}\\cdot\\pi r^2 = \\dfrac{evr}{2}$."
          ]
        },
        {
          heading: "4. Đặc điểm của mômen động lượng nguyên tử",
          lines: [
            "Mômen động lượng quỹ đạo của electron khối lượng $m$ được định nghĩa bởi $\\vec{l} = \\vec{r} \\times m\\vec{v}$:",
            "- **Phương**: Vuông góc với mặt phẳng quỹ đạo của electron (cùng phương với $\\vec{p}_m$).",
            "- **Chiều**: Là chiều tiến của cái vặn đinh ốc quay theo chiều chuyển động $\\vec{v}$ của electron — do đó **ngược chiều với $\\vec{p}_m$** (vì electron mang điện âm $-e < 0$).",
            "- **Độ lớn**: $l = rmv$.",
            "**Liên hệ véctơ giữa $\\vec{p}_m$ và $\\vec{l}$**:",
            "$$\\vec{p}_m = -\\dfrac{e}{2m}\\vec{l}$$"
          ]
        },
        {
          heading: "5. Giải thích hiệu ứng nghịch từ",
          lines: [
            "Khi đặt nguyên tử vào trong từ trường ngoài $\\vec{B}_0$, mômen từ quỹ đạo chịu tác dụng ngẫu lực $\\vec{M} = \\vec{p}_m \\times \\vec{B}_0 = \\dfrac{d\\vec{l}}{dt}$. Thay $\\vec{p}_m = -\\dfrac{e}{2m}\\vec{l}$, phương trình chuyển động cho thấy trục quỹ đạo của electron quay đảo đều quanh phương $\\vec{B}_0$ (**chuyển động tuế sai Larmor**) với tần số góc $\\vec{\\omega}_L = \\dfrac{e}{2m}\\vec{B}_0$.",
            "Chuyển động quay phụ này làm sinh ra một dòng điện cảm ứng phụ tương ứng với **mômen từ cảm ứng phụ $\\Delta\\vec{p}_m$ luôn ngược chiều với $\\vec{B}_0$** (tổng hợp trên $Z$ electron có bán kính bình phương trung bình $\\overline{r^2}$):",
            "$$\\Delta\\vec{p}_m = -\\dfrac{e^2 Z \\overline{r^2}}{6m}\\vec{B}_0$$",
            "Hiệu ứng này xảy ra với **mọi** chất đặt trong từ trường (nhưng ở chất thuận từ và sắt từ bị lấn át bởi mômen từ riêng)."
          ]
        }
      ]
    },
    {
      num: 21,
      chapter: 6,
      chapterName: "Chương 6 · Vật liệu từ",
      pdfPages: "Trang 34–36",
      title: "Véctơ từ độ $\\vec{J}$, Nghịch từ – Thuận từ, Tính chất sắt từ & Thuyết miền từ hóa tự nhiên",
      prompt: "Nêu đặc điểm của véctơ từ độ. Giải thích định tính hiện tượng nghịch từ và thuận từ. Nêu các tính chất của vật liệu sắt từ (nhiệt độ Curie, hiện tượng từ trễ, Ferit từ). Trình bày sơ lược về thuyết miền từ hóa tự nhiên.",
      rubric: [
        "Đặc điểm véctơ từ độ $\\vec{J} = \\dfrac{\\sum \\vec{p}_{mi}}{\\Delta V} = \\chi_m\\vec{H} = \\dfrac{\\chi_m}{\\mu_0}\\vec{B}_0$ và hệ thức $\\vec{B} = \\mu_0(\\vec{H} + \\vec{J}) = \\mu\\mu_0\\vec{H}$ ($\\mu = 1 + \\chi_m$).",
        "Nghịch từ ($\\vec{B}_0 = 0$ vs $\\vec{B}_0 \\neq 0$, giữ đúng **$n_0$** trong $\\vec{J}$ và $\\chi_m < 0$).",
        "Thuận từ (KHÔNG xếp $\\text{Ni}$; xét $\\vec{B}_0 = 0$ vs $\\vec{B}_0 \\neq 0$, công thức Langevin–Curie $\\overline{p}_{mB_0} = \\dfrac{p_m^2 B_0}{3kT}$ và $\\chi_m = \\dfrac{C}{T} > 0$).",
        "Tính chất sắt từ: nhiệt độ Curie $T_C$, hiện tượng từ trễ ($B_r/B_d$, $H_c/H_K$, sắt từ mềm/cứng), Ferit từ ($\\text{MeO}\\cdot\\text{Fe}_2\\text{O}_3$).",
        "**Thuyết miền từ hóa tự nhiên** (đômen từ khi $\\vec{B}_0 = 0$ và $\\vec{B}_0 \\neq 0$)."
      ],
      corrections: [
        "Đính chính 3 lỗi nghiêm trọng PDF: (1) Bổ sung mật độ nguyên tử $n_0$ vào $\\vec{J}$ và $\\chi_m$ của chất nghịch từ; (2) Bỏ **Niken ($\\text{Ni}$)** khỏi nhóm thuận từ (vì ở nhiệt độ thường $\\text{Ni}$ là **sắt từ**, $T_C \\approx 358^\\circ\\text{C}$); (3) Chuẩn hóa định nghĩa **Ferit từ** $\\text{MeO}\\cdot\\text{Fe}_2\\text{O}_3$ và điện trở suất cao giảm tổn hao Foucault.",
        "Khôi phục riêng mục **Thuyết miền từ hóa tự nhiên** và công thức Langevin–Curie $\\overline{p}_{mB_0} = \\dfrac{p_m^2 B_0}{3kT}$."
      ],
      sections: [
        {
          heading: "1. Đặc điểm của véctơ từ độ $\\vec{J}$",
          lines: [
            "**Định nghĩa**: Véctơ từ độ $\\vec{J}$ (véctơ từ hóa) đặc trưng cho mức độ từ hóa của vật liệu tại một điểm, bằng tổng véctơ mômen từ của các phân tử trong một đơn vị thể tích chất:",
            "$$\\vec{J} = \\dfrac{\\sum_{\\Delta V} \\vec{p}_{mi}}{\\Delta V} \\qquad (\\text{đơn vị: A/m})$$",
            "Đối với môi trường đồng chất, đẳng hướng (không phải sắt từ), $\\vec{J}$ tỉ lệ thuận với cường độ từ trường $\\vec{H}$ (hay $\\vec{B}_0 = \\mu_0\\vec{H}$):",
            "$$\\vec{J} = \\chi_m\\vec{H} = \\dfrac{\\chi_m}{\\mu_0}\\vec{B}_0$$",
            "Trong đó $\\chi_m$ là **độ cảm từ** (hệ số từ hóa). Từ trường phụ do các dòng phân tử gây ra là $\\vec{B}' = \\mu_0\\vec{J}$, nên:",
            "$$\\vec{B} = \\vec{B}_0 + \\vec{B}' = \\mu_0(\\vec{H} + \\vec{J}) = \\mu_0(1 + \\chi_m)\\vec{H} = \\mu\\mu_0\\vec{H} \\implies \\mu = 1 + \\chi_m$$"
          ]
        },
        {
          heading: "2. Giải thích định tính hiện tượng nghịch từ và thuận từ",
          lines: [
            "**(a) Chất nghịch từ** (ví dụ: $\\text{Bi, Cu, Ag, Au, H}_2\\text{O}$):",
            "- Khi $\\vec{B}_0 = \\vec{0}$: Tổng mômen từ của các electron trong mỗi nguyên tử bằng không ($\\sum \\vec{p}_{mi} = \\vec{0}$), nên $\\vec{J} = \\vec{0}$.",
            "- Khi $\\vec{B}_0 \\neq \\vec{0}$: Do hiệu ứng nghịch từ (tuế sai Larmor), mỗi nguyên tử có $Z$ electron xuất hiện $\\Delta\\vec{p}_m = -\\dfrac{e^2 Z \\overline{r^2}}{6m}\\vec{B}_0$ ngược chiều $\\vec{B}_0$. Với mật độ **$n_0$** nguyên tử/đơn vị thể tích:",
            "$$\\vec{J} = n_0\\Delta\\vec{p}_m = -\\dfrac{n_0 e^2 Z \\overline{r^2}}{6m}\\vec{B}_0 \\implies \\chi_m = -\\dfrac{n_0 e^2 Z \\overline{r^2}}{6m}\\mu_0 < 0$$",
            "Do đó $\\mu = 1 + \\chi_m < 1$ (rất gần $1$, $|\\chi_m| \\sim 10^{-5}$ và không phụ thuộc nhiệt độ $T$).",
            "**(b) Chất thuận từ** (ví dụ chuẩn: $\\text{Na, K, Al, Pt, O}_2$ — **không xếp $\\text{Ni}$** vì ở nhiệt độ thường $\\text{Ni}$ là sắt từ!):",
            "- Khi $\\vec{B}_0 = \\vec{0}$: Mỗi phân tử có sẵn mômen từ riêng $\\vec{p}_m \\neq \\vec{0}$, nhưng chuyển động nhiệt hỗn loạn làm chúng định hướng mọi phía nên tổng $\\vec{J} = \\vec{0}$.",
            "- Khi $\\vec{B}_0 \\neq \\vec{0}$: Dù vẫn có hiệu ứng nghịch từ rất yếu, tác dụng định hướng của $\\vec{B}_0$ lên các $\\vec{p}_m$ mạnh hơn hẳn. Cạnh tranh giữa năng lượng từ và chuyển động nhiệt $kT$ theo lý thuyết Langevin–Curie cho hình chiếu trung bình dọc $\\vec{B}_0$:",
            "$$\\overline{p}_{mB_0} = \\dfrac{p_m^2 B_0}{3kT} \\implies J = n_0\\overline{p}_{mB_0} = \\dfrac{n_0 p_m^2}{3kT}B_0 \\implies \\chi_m = \\dfrac{n_0\\mu_0 p_m^2}{3kT} = \\dfrac{C}{T} > 0$$",
            "Độ cảm từ $\\chi_m$ tỉ lệ nghịch với nhiệt độ tuyệt đối $T$ (Định luật Curie), và $\\mu = 1 + \\chi_m > 1$."
          ]
        },
        {
          heading: "3. Các tính chất của vật liệu sắt từ",
          lines: [
            "1. **Nhiệt độ Curie ($T_C$)**: Mọi chất sắt từ ($\\text{Fe, Co, Ni}$...) chỉ có tính sắt từ dưới một nhiệt độ tới hạn gọi là **nhiệt độ Curie $T_C$** (với Sắt $T_C \\approx 770^\\circ\\text{C}$, Niken $T_C \\approx 358^\\circ\\text{C}$). Khi nung nóng trên $T_C$, tính sắt từ biến mất và chất trở thành **thuận từ**.",
            "2. **Hiện tượng từ trễ**: Độ từ hóa của chất sắt từ phụ thuộc không chỉ vào giá trị $H$ hiện tại mà còn vào **lịch sử từ hóa** trước đó. Khi giảm $H$ từ bão hòa về $0$, $B$ không về $0$ mà còn giữ lại **từ dư $B_r$** (hay $B_d$); muốn khử hết từ dư ($B = 0$) phải đặt từ trường ngược có độ lớn bằng **lực kháng từ $H_c$** (hay $H_K$). Đường cong $B(H)$ khép kín gọi là **chu trình từ trễ** (diện tích tỉ lệ tổn hao nhiệt trong một chu kỳ).",
            "   - *Sắt từ mềm* ($H_c$ nhỏ, chu trình hẹp): dùng làm lõi biến áp, nam châm điện.",
            "   - *Sắt từ cứng* ($H_c$ và $B_r$ lớn, chu trình rộng): dùng làm nam châm vĩnh cửu.",
            "3. **Ferit từ**: Là vật liệu gốm từ tính có công thức tổng quát $\\text{MeO}\\cdot\\text{Fe}_2\\text{O}_3$ ($\\text{Me}$ là kim loại hóa trị II như $\\text{Mn, Zn, Ni, Mg}$...). Ferit có từ tính mạnh (kiểu feri, $\\mu$ lớn) đồng thời là chất bán dẫn/điện môi có **điện trở suất rất lớn** ($10^2 \\div 10^8\\,\\Omega\\cdot\\text{m}$), giúp giảm mạnh tổn hao năng lượng do dòng điện Foucault ở tần số cao."
          ]
        },
        {
          heading: "4. Sơ lược về thuyết miền từ hóa tự nhiên",
          lines: [
            "Dưới nhiệt độ Curie $T_C$, nhờ tương tác trao đổi lượng tử giữa spin electron, trong lòng vật sắt từ hình thành sẵn vô số vùng vi mô gọi là các **miền từ hóa tự nhiên (đômen từ)** kích thước cỡ $10^{-3} \\div 10^{-1}\\,\\text{mm}$. Bên trong mỗi đômen, toàn bộ mômen từ nguyên tử tự xếp song song nhau (từ hóa tự phát bão hòa).",
            "- **Khi chưa có từ trường ngoài ($\\vec{B}_0 = \\vec{0}$)**: Các véctơ từ hóa tự phát của từng đômen hướng hỗn loạn theo các phương khác nhau nên tự khử nhau, khiến tổng từ độ của toàn khối mẫu bằng $0$ ($\\sum \\vec{p}_{mi} = \\vec{0}$).",
            "- **Khi đặt trong từ trường ngoài ($\\vec{B}_0 \\neq \\vec{0}$)**: Các đômen có mômen gần hướng $\\vec{B}_0$ sẽ **lớn dần lên** (dịch chuyển vách đômen) đồng thời mômen các đômen khác **quay dần về hướng $\\vec{B}_0$**, khiến vật sắt từ bị từ hóa rất mạnh ($\\mu \\gg 1$) cho đến khi đạt bão hòa."
          ]
        }
      ]
    },
    {
      num: 22,
      chapter: 7,
      chapterName: "Chương 7 · Trường điện từ",
      pdfPages: "Trang 37–39",
      title: "Điện trường xoáy, Dòng điện dịch & Hai luận điểm Maxwell",
      prompt: "Nêu định nghĩa và đặc điểm của điện trường xoáy. Phát biểu luận điểm I của Maxwell. Thành lập phương trình Maxwell-Faraday. Nêu định nghĩa và biểu thức của dòng điện dịch. Phát biểu luận điểm II của Maxwell. Thành lập phương trình Maxwell-Ampere.",
      rubric: [
        "Định nghĩa & 2 đặc điểm của điện trường xoáy.",
        "Luận điểm I Maxwell & thành lập phương trình Maxwell–Faraday (cả tích phân và vi phân $\\text{rot}\\,\\vec{E} = -\\dfrac{\\partial\\vec{B}}{\\partial t}$).",
        "Định nghĩa dòng điện dịch, **so sánh dòng điện dẫn vs dòng điện dịch**, biểu thức trong chân không và trong điện môi ($\\vec{j}_d = \\varepsilon_0\\dfrac{\\partial\\vec{E}}{\\partial t} + \\dfrac{\\partial\\vec{P}_e}{\\partial t} = \\dfrac{\\partial\\vec{D}}{\\partial t}$).",
        "Luận điểm II Maxwell & thành lập phương trình Maxwell–Ampère (cả tích phân và vi phân $\\text{rot}\\,\\vec{H} = \\vec{j} + \\dfrac{\\partial\\vec{D}}{\\partial t}$)."
      ],
      corrections: [
        "Khôi phục đầy đủ bảng/mục **so sánh dòng điện dịch và dòng điện dẫn**, biểu thức mật độ dòng điện dịch trong chân không & điện môi, cùng phép biến đổi Stokes sang dạng vi phân."
      ],
      sections: [
        {
          heading: "1. Định nghĩa và đặc điểm của điện trường xoáy",
          lines: [
            "**Định nghĩa**: Khi có từ trường biến thiên theo thời gian, trong không gian xuất hiện một điện trường đặc biệt có khả năng sinh ra suất điện động cảm ứng $\\mathcal{E}_c = -\\dfrac{d\\Phi_m}{dt}$ ngay cả khi không có dây dẫn; điện trường đó gọi là **điện trường xoáy $\\vec{E}_x$**.",
            "**2 đặc điểm**:",
            "1. Các đường sức của điện trường xoáy là những **đường cong khép kín** bao quanh các đường sức từ trường biến thiên.",
            "2. Lưu số của $\\vec{E}_x$ dọc theo một đường cong kín khác không ($\\oint_{(C)} \\vec{E}_x\\cdot d\\vec{l} \\neq 0$), nên điện trường xoáy **không phải là trường thế**."
          ]
        },
        {
          heading: "2. Luận điểm I của Maxwell & Thành lập phương trình Maxwell–Faraday",
          lines: [
            "**Luận điểm I của Maxwell**: Bất kỳ một từ trường nào biến thiên theo thời gian cũng sinh ra một điện trường xoáy.",
            "**Thành lập phương trình Maxwell–Faraday**: Xét vòng kín cố định $(C)$ giới hạn mặt $(S)$ đặt trong từ trường biến thiên. Suất điện động cảm ứng vừa là lưu số của điện trường $\\vec{E}$ dọc theo $(C)$, vừa bằng $-d\\Phi_m/dt$:",
            "$$\\oint_{(C)} \\vec{E}\\cdot d\\vec{l} = -\\dfrac{d\\Phi_m}{dt} = -\\dfrac{d}{dt}\\int_{(S)} \\vec{B}\\cdot d\\vec{S} = -\\int_{(S)} \\dfrac{\\partial\\vec{B}}{\\partial t}\\cdot d\\vec{S}$$",
            "Đây là **phương trình Maxwell–Faraday dạng tích phân** (lưu số của $\\vec{E}$ dọc theo đường cong kín bất kỳ bằng trừ tốc độ biến thiên từ thông qua diện tích giới hạn bởi đường cong đó).",
            "Áp dụng định lý Stokes $\\oint_{(C)} \\vec{E}\\cdot d\\vec{l} = \\int_{(S)} (\\text{rot}\\,\\vec{E})\\cdot d\\vec{S}$ cho mọi mặt $(S)$ tùy ý, ta thu được **dạng vi phân**:",
            "$$\\text{rot}\\,\\vec{E} = -\\dfrac{\\partial\\vec{B}}{\\partial t}$$"
          ]
        },
        {
          heading: "3. Định nghĩa, So sánh & Biểu thức của dòng điện dịch",
          lines: [
            "**Định nghĩa**: Dòng điện dịch là đại lượng tương đương với một dòng điện, xuất hiện do **điện trường biến thiên theo thời gian** (không phải do chuyển dời của các hạt mang điện tự do trong vật dẫn).",
            "**So sánh dòng điện dẫn và dòng điện dịch**:",
            "- *Giống nhau*: Đều sinh ra từ trường xung quanh nó và đều làm cho dòng điện toàn phần trong mạch luôn khép kín.",
            "- *Khác nhau*: Dòng điện dẫn do điện tích tự do chuyển động trong vật dẫn gây ra và **có tỏa nhiệt Joule–Lenz**; dòng điện dịch do điện trường biến thiên gây ra (tồn tại được cả trong chân không và điện môi) và **không tỏa nhiệt Joule–Lenz**.",
            "**Biểu thức mật độ dòng điện dịch**: Từ nạp tụ phẳng có $\\sigma = D = Q/S$ suy ra $j_d = \\dfrac{I}{S} = \\dfrac{1}{S}\\dfrac{dQ}{dt} = \\dfrac{\\partial D}{\\partial t}$:",
            "- Trong **chân không**: $\\vec{j}_d = \\varepsilon_0\\dfrac{\\partial\\vec{E}}{\\partial t}$.",
            "- Trong **điện môi** (có $\\vec{D} = \\varepsilon_0\\vec{E} + \\vec{P}_e$): $\\vec{j}_d = \\dfrac{\\partial\\vec{D}}{\\partial t} = \\varepsilon_0\\dfrac{\\partial\\vec{E}}{\\partial t} + \\dfrac{\\partial\\vec{P}_e}{\\partial t}$."
          ]
        },
        {
          heading: "4. Luận điểm II của Maxwell & Thành lập phương trình Maxwell–Ampère",
          lines: [
            "**Luận điểm II của Maxwell**: Bất kỳ một điện trường nào biến thiên theo thời gian cũng sinh ra một từ trường (tương đương với từ trường do dòng điện dịch gây ra).",
            "**Thành lập phương trình Maxwell–Ampère**: Mở rộng định lý Ampère về dòng điện toàn phần bằng cách thay dòng điện dẫn $\\vec{j}$ bởi dòng điện toàn phần $\\vec{j}_{\\text{tp}} = \\vec{j} + \\vec{j}_d = \\vec{j} + \\dfrac{\\partial\\vec{D}}{\\partial t}$:",
            "$$\\oint_{(C)} \\vec{H}\\cdot d\\vec{l} = \\int_{(S)} \\left(\\vec{j} + \\dfrac{\\partial\\vec{D}}{\\partial t}\\right)\\cdot d\\vec{S}$$",
            "Đây là **phương trình Maxwell–Ampère dạng tích phân** (lưu số của $\\vec{H}$ dọc theo $(C)$ bằng tổng dòng điện dẫn và dòng điện dịch xuyên qua mặt $(S)$ giới hạn bởi $(C)$).",
            "Áp dụng định lý Stokes $\\oint_{(C)} \\vec{H}\\cdot d\\vec{l} = \\int_{(S)} (\\text{rot}\\,\\vec{H})\\cdot d\\vec{S}$ cho mọi mặt $(S)$ tùy ý, ta thu được **dạng vi phân**:",
            "$$\\text{rot}\\,\\vec{H} = \\vec{j} + \\dfrac{\\partial\\vec{D}}{\\partial t}$$"
          ]
        }
      ]
    },
    {
      num: 23,
      chapter: 7,
      chapterName: "Chương 7 · Trường điện từ",
      pdfPages: "Trang 39–40",
      title: "Trường điện từ, Hệ phương trình Maxwell & Năng lượng trường điện từ",
      prompt: "Trường điện từ là gì? Viết hệ phương trình Maxwell. Trình bày về năng lượng của trường điện từ.",
      rubric: [
        "Định nghĩa trường điện từ (một trường thống nhất gồm điện trường và từ trường biến thiên gắn bó hữu cơ).",
        "Viết đủ 4 phương trình Maxwell cả **dạng tích phân** và **dạng vi phân**.",
        "Viết đủ 3 phương trình liên hệ môi trường ($\\vec{D}=\\varepsilon_0\\varepsilon\\vec{E},\\; \\vec{B}=\\mu_0\\mu\\vec{H},\\; \\vec{j}=\\sigma\\vec{E}$).",
        "Năng lượng trường điện từ: $w = w_e + w_m$, $W = \\int_V w\\,dV$ và định luật bảo toàn năng lượng (tỏa nhiệt Joule–Lenz + năng thông)."
      ],
      corrections: [
        "Sửa lỗi chính tả PDF (\"Jun Lenxơ\" → \"Joule–Lenz\") và trình bày song song đầy đủ cả dạng tích phân & vi phân."
      ],
      sections: [
        {
          heading: "1. Trường điện từ là gì?",
          lines: [
            "Điện trường biến thiên sinh ra từ trường biến thiên và từ trường biến thiên lại sinh ra điện trường xoáy biến thiên. Hai trường này không tồn tại tách rời mà gắn bó hữu cơ với nhau, tạo thành một trường thống nhất duy nhất gọi là **trường điện từ**."
          ]
        },
        {
          heading: "2. Hệ phương trình Maxwell & Các phương trình vật chất",
          lines: [
            "**1. Phương trình Maxwell–Faraday**:",
            "$$\\oint_{(C)} \\vec{E}\\cdot d\\vec{l} = -\\int_{(S)} \\dfrac{\\partial\\vec{B}}{\\partial t}\\cdot d\\vec{S} \\iff \\text{rot}\\,\\vec{E} = -\\dfrac{\\partial\\vec{B}}{\\partial t}$$",
            "**2. Phương trình Maxwell–Ampère**:",
            "$$\\oint_{(C)} \\vec{H}\\cdot d\\vec{l} = \\int_{(S)} \\left(\\vec{j} + \\dfrac{\\partial\\vec{D}}{\\partial t}\\right)\\cdot d\\vec{S} \\iff \\text{rot}\\,\\vec{H} = \\vec{j} + \\dfrac{\\partial\\vec{D}}{\\partial t}$$",
            "**3. Định lý O-G đối với điện trường**:",
            "$$\\oint_{(S)} \\vec{D}\\cdot d\\vec{S} = \\int_V \\rho\\,dV \\iff \\text{div}\\,\\vec{D} = \\rho$$",
            "**4. Định lý O-G đối với từ trường**:",
            "$$\\oint_{(S)} \\vec{B}\\cdot d\\vec{S} = 0 \\iff \\text{div}\\,\\vec{B} = 0$$",
            "**Các phương trình liên hệ của môi trường** (đồng chất, đẳng hướng, tuyến tính):",
            "$$\\vec{D} = \\varepsilon_0\\varepsilon\\vec{E}, \\qquad \\vec{B} = \\mu_0\\mu\\vec{H}, \\qquad \\vec{j} = \\sigma\\vec{E}$$"
          ]
        },
        {
          heading: "3. Năng lượng của trường điện từ",
          lines: [
            "Trường điện từ mang năng lượng gồm cả năng lượng điện trường và năng lượng từ trường. **Mật độ năng lượng trường điện từ** tại một điểm (đơn vị $\\text{J/m}^3$) là:",
            "$$w = w_e + w_m = \\dfrac{1}{2}\\left(\\varepsilon_0\\varepsilon E^2 + \\mu_0\\mu H^2\\right) = \\dfrac{1}{2}\\left(\\vec{E}\\cdot\\vec{D} + \\vec{B}\\cdot\\vec{H}\\right)$$",
            "**Năng lượng trường điện từ toàn phần** trong thể tích $V$:",
            "$$W = \\int_V w\\,dV = \\dfrac{1}{2}\\int_V \\left(\\vec{E}\\cdot\\vec{D} + \\vec{B}\\cdot\\vec{H}\\right)\\,dV$$",
            "Theo định luật bảo toàn năng lượng (định lý Poynting): tốc độ giảm năng lượng điện từ trong thể tích $V$ bằng công suất tỏa nhiệt **Joule–Lenz** $\\int_V \\vec{j}\\cdot\\vec{E}\\,dV$ cộng với năng thông điện từ truyền ra ngoài qua mặt kín bao quanh $V$."
          ]
        }
      ]
    },
    {
      num: 24,
      chapter: 8,
      chapterName: "Chương 8 · Dao động điện từ",
      pdfPages: "Trang 41–43",
      title: "Dao động điện từ điều hòa, tắt dần và cưỡng bức trong mạch RLC",
      prompt: "Trình bày về dao động điện từ điều hòa, dao động điện từ tắt dần, và dao động điện từ cưỡng bức.",
      rubric: [
        "Dao động điều hòa ($LC$): dẫn PT vi phân từ $W_e + W_m = \\text{const}$, nghiệm $I, q, U$ (nguyên hàm hằng số $0$).",
        "Dao động tắt dần ($RLC$): dẫn PT từ $-dW = RI^2\\,dt$, hệ số $\\beta = \\dfrac{R}{2L}$, điều kiện $\\omega_0 > \\beta$, nghiệm $I = I_0 e^{-\\beta t}\\cos(\\omega t + \\varphi)$, giảm lượng loga $\\delta = \\beta T$.",
        "Dao động cưỡng bức: nguồn $\\xi = \\xi_0\\sin\\Omega t$, nghiệm quá độ $A_0 e^{-\\beta t}$ + xác lập $I = I_0\\cos(\\Omega t + \\Phi)$ với **dấu `+` trong $\\cot\\Phi = +\\dfrac{\\Omega L - 1/(\\Omega C)}{R}$** (tương đương $I = I_0\\sin(\\Omega t - \\varphi)$) và điều kiện cộng hưởng $\\Omega_{\\text{ch}} = \\dfrac{1}{\\sqrt{LC}}$."
      ],
      corrections: [
        "Đính chính 4 lỗi ở PDF: (1) Sửa lỗi tích phân $q = \\int_0^t$ bỏ sót cận dưới $0$ thành nguyên hàm hằng số $0$; (2) Sửa $\\xi_n \\to \\xi_0$; (3) Đổi biên độ phần quá độ thành $A_0$ để không trùng $I_0$; (4) **Sửa lỗi ngược dấu nghiêm trọng**: khi $\\xi = \\xi_0\\sin\\Omega t$ và $I = I_0\\cos(\\Omega t + \\Phi)$ thì $\\cot\\Phi = +\\dfrac{\\Omega L - 1/(\\Omega C)}{R}$ (dấu **CỘNG**, PDF viết sai dấu trừ!)."
      ],
      sections: [
        {
          heading: "1. Dao động điện từ điều hòa (Mạch $LC$ lý tưởng, $R = 0$)",
          lines: [
            "**Khái niệm**: Trong mạch kín chỉ gồm tụ điện $C$ và cuộn cảm thuần $L$ ($R = 0$), điện tích $q$, dòng điện $I$ và hiệu điện thế $U$ biến thiên điều hòa theo thời gian.",
            "**Thiết lập phương trình vi phân**: Do không tỏa nhiệt, năng lượng điện từ toàn phần bảo toàn $W = W_e + W_m = \\dfrac{q^2}{2C} + \\dfrac{LI^2}{2} = \\text{const}$. Lấy đạo hàm theo thời gian $t$ (với $I = dq/dt$):",
            "$$\\dfrac{q}{C}\\dfrac{dq}{dt} + LI\\dfrac{dI}{dt} = 0 \\implies \\dfrac{q}{C} + L\\dfrac{dI}{dt} = 0$$",
            "Đạo hàm thêm lần nữa và đặt $\\omega_0 = \\dfrac{1}{\\sqrt{LC}}$ (tần số góc riêng, chu kỳ $T_0 = 2\\pi\\sqrt{LC}$):",
            "$$\\dfrac{d^2 I}{dt^2} + \\omega_0^2 I = 0$$",
            "**Nghiệm điều hòa của $I, q, U$** (lấy nguyên hàm với hằng số $0$ vì $q, U$ dao động đối xứng quanh $0$):",
            "$$I = I_0\\cos(\\omega_0 t + \\varphi)$$",
            "$$q = \\dfrac{I_0}{\\omega_0}\\sin(\\omega_0 t + \\varphi) = q_0\\cos\\left(\\omega_0 t + \\varphi - \\dfrac{\\pi}{2}\\right)$$",
            "$$U = \\dfrac{q}{C} = \\dfrac{I_0}{\\omega_0 C}\\sin(\\omega_0 t + \\varphi) = U_0\\cos\\left(\\omega_0 t + \\varphi - \\dfrac{\\pi}{2}\\right)$$"
          ]
        },
        {
          heading: "2. Dao động điện từ tắt dần (Mạch $RLC$, $R > 0,\\; \\xi = 0$)",
          lines: [
            "**Khái niệm**: Mạch thực tế luôn có điện trở $R > 0$, năng lượng điện từ bị tiêu hao dần thành nhiệt lượng Joule–Lenz nên biên độ dao động giảm dần theo thời gian.",
            "**Thiết lập phương trình**: Độ giảm năng lượng điện từ bằng nhiệt lượng tỏa ra $-dW = RI^2\\,dt \\Rightarrow -\\left(\\dfrac{q}{C}I + LI\\dfrac{dI}{dt}\\right) = RI^2$. Rút gọn $I$ rồi đạo hàm theo $t$, đặt $\\beta = \\dfrac{R}{2L}$ (hệ số tắt dần) và $\\omega_0 = \\dfrac{1}{\\sqrt{LC}}$:",
            "$$\\dfrac{d^2 I}{dt^2} + 2\\beta\\dfrac{dI}{dt} + \\omega_0^2 I = 0$$",
            "**Điều kiện dao động tắt dần**: Khi $R$ nhỏ sao cho $\\omega_0 > \\beta \\Leftrightarrow R < 2\\sqrt{L/C}$, phương trình có nghiệm:",
            "$$I = I_0 e^{-\\beta t}\\cos(\\omega t + \\varphi)$$",
            "Với tần số góc $\\omega = \\sqrt{\\omega_0^2 - \\beta^2} = \\sqrt{\\dfrac{1}{LC} - \\dfrac{R^2}{4L^2}}$, chu kỳ $T = \\dfrac{2\\pi}{\\omega}$.",
            "Biên độ giảm theo hàm mũ $A(t) = I_0 e^{-\\beta t}$; **giảm lượng loga** đặc trưng tốc độ tắt dần:",
            "$$\\delta = \\ln\\dfrac{A(t)}{A(t + T)} = \\beta T$$",
            "*(Nếu $\\beta \\ge \\omega_0$, quá trình phóng điện trở thành không dao động.)*"
          ]
        },
        {
          heading: "3. Dao động điện từ cưỡng bức & Cộng hưởng điện",
          lines: [
            "**Khái niệm**: Để duy trì dao động không tắt trong mạch $RLC$, ta mắc nối tiếp một suất điện động xoay chiều điều hòa $\\xi = \\xi_0\\sin\\Omega t$ (tần số góc cưỡng bức $\\Omega$).",
            "**Phương trình vi phân**: Từ $\\xi = L\\dfrac{dI}{dt} + RI + \\dfrac{q}{C}$, đạo hàm hai vế theo $t$ và chia cho $L$:",
            "$$\\dfrac{d^2 I}{dt^2} + 2\\beta\\dfrac{dI}{dt} + \\omega_0^2 I = \\dfrac{\\xi_0\\Omega}{L}\\cos\\Omega t$$",
            "**Nghiệm tổng quát** (dùng $A_0$ cho phần quá độ để không trùng ký hiệu $I_0$ của dòng xác lập):",
            "$$I(t) = A_0 e^{-\\beta t}\\cos(\\omega t + \\varphi_0) + I_0\\cos(\\Omega t + \\Phi)$$",
            "Sau thời gian ngắn, số hạng quá độ $A_0 e^{-\\beta t}$ tắt hẳn; mạch chỉ còn dao động cưỡng bức ổn định ở tần số góc $\\Omega$:",
            "$$I = I_0\\cos(\\Omega t + \\Phi), \\qquad I_0 = \\dfrac{\\xi_0}{Z}, \\qquad Z = \\sqrt{R^2 + \\left(\\Omega L - \\dfrac{1}{\\Omega C}\\right)^2}$$",
            "**Đính chính pha ban đầu $\\Phi$**: Với $\\xi = \\xi_0\\sin\\Omega t$ và $I = I_0\\cos(\\Omega t + \\Phi)$ thì:",
            "$$\\cot\\Phi = +\\dfrac{\\Omega L - \\dfrac{1}{\\Omega C}}{R} \\qquad \\text{(dấu CỘNG!)}$$",
            "*(Viết tương đương cùng hàm sin: $I = I_0\\sin(\\Omega t - \\varphi)$ với $\\tan\\varphi = \\dfrac{\\Omega L - 1/(\\Omega C)}{R}$; kiểm chứng ngay với mạch thuần cảm $R\\to 0^+$: dòng trễ pha $\\pi/2$ nên $\\varphi = +\\pi/2$, $\\Phi = -\\pi$ hay với $R > 0$ nhỏ: $\\Phi = -\\varphi - \\pi/2 \\Rightarrow \\cot\\Phi = +\\tan\\varphi > 0$.)*",
            "**Hiện tượng cộng hưởng điện**: Khi $\\Omega = \\Omega_{\\text{ch}} = \\omega_0 = \\dfrac{1}{\\sqrt{LC}}$ thì $\\Omega L = \\dfrac{1}{\\Omega C}$, tổng trở cực tiểu $Z_{\\min} = R$, dòng cùng pha nguồn ($\\varphi = 0$) và biên độ đạt cực đại $I_{0\\max} = \\dfrac{\\xi_0}{R}$."
          ]
        }
      ]
    },
    {
      num: 25,
      chapter: 9,
      chapterName: "Chương 9 · Sóng điện từ",
      pdfPages: "Trang 43–45",
      title: "Sóng điện từ, Tính chất tổng quát, Phương trình sóng phẳng đơn sắc & Năng thông",
      prompt: "Định nghĩa sóng điện từ. Nêu các tính chất tổng quát của sóng điện từ. Nêu đặc điểm, phương trình của sóng điện từ phẳng, đơn sắc. Trình bày về năng lượng và năng thông sóng điện từ.",
      rubric: [
        "Định nghĩa sóng điện từ là quá trình lan truyền trường điện từ biến thiên trong không gian.",
        "Tính chất tổng quát: truyền trong chất & chân không; là sóng ngang; vận tốc $v = \\dfrac{1}{\\sqrt{\\varepsilon_0\\varepsilon\\mu_0\\mu}} = \\dfrac{c}{\\sqrt{\\varepsilon\\mu}}$, chiết suất $n = \\sqrt{\\varepsilon\\mu}$ (kèm phương trình sóng Maxwell).",
        "Đặc điểm sóng phẳng đơn sắc ($\\omega, \\lambda = vT$, $\\vec{E} \\perp \\vec{H} \\perp \\vec{v}$ tam diện thuận, cùng pha $\\sqrt{\\varepsilon_0\\varepsilon}|\\vec{E}| = \\sqrt{\\mu_0\\mu}|\\vec{H}|$) và **phương trình sóng điện từ phẳng, đơn sắc**.",
        "Năng lượng ($w = \\varepsilon_0\\varepsilon E^2 = \\mu_0\\mu H^2$), véctơ Poynting $\\vec{\\mathcal{P}} = \\vec{E} \\times \\vec{H}$ và năng thông $\\Phi = \\int_{(S)} \\vec{\\mathcal{P}}\\cdot d\\vec{S}$."
      ],
      corrections: [
        "Sửa các lỗi chính tả PDF (\"Tích chất\" → \"Tính chất\", \"nó bước sóng\" → \"nó có bước sóng\", \"tọa đô\" → \"tọa độ\") và bổ sung biểu thức tường minh năng thông $\\Phi = \\int_{(S)} \\vec{\\mathcal{P}}\\cdot d\\vec{S}$."
      ],
      sections: [
        {
          heading: "1. Định nghĩa sóng điện từ",
          lines: [
            "**Sóng điện từ** là quá trình lan truyền trong không gian của trường điện từ biến thiên theo thời gian với một vận tốc hữu hạn."
          ]
        },
        {
          heading: "2. Các tính chất tổng quát của sóng điện từ",
          lines: [
            "Từ hệ phương trình Maxwell trong môi trường đồng chất, đẳng hướng, không dẫn điện ($\\sigma = 0, \\vec{j} = \\vec{0}$) và không chứa điện tích tự do ($\\rho = 0$), ta rút ra phương trình sóng:",
            "$$\\nabla^2\\vec{E} = \\varepsilon_0\\varepsilon\\mu_0\\mu\\dfrac{\\partial^2\\vec{E}}{\\partial t^2}, \\qquad \\nabla^2\\vec{H} = \\varepsilon_0\\varepsilon\\mu_0\\mu\\dfrac{\\partial^2\\vec{H}}{\\partial t^2}$$",
            "Các tính chất tổng quát:",
            "1. Sóng điện từ truyền được cả trong môi trường vật chất **và trong chân không**.",
            "2. Sóng điện từ là **sóng ngang** (các véctơ $\\vec{E}$ và $\\vec{H}$ dao động vuông góc với phương truyền sóng $\\vec{v}$).",
            "3. Vận tốc truyền sóng điện từ trong môi trường đồng chất đẳng hướng:",
            "$$v = \\dfrac{1}{\\sqrt{\\varepsilon_0\\varepsilon\\mu_0\\mu}} = \\dfrac{c}{\\sqrt{\\varepsilon\\mu}} = \\dfrac{c}{n}$$",
            "Trong chân không ($\\varepsilon = \\mu = 1$): $c = \\dfrac{1}{\\sqrt{\\varepsilon_0\\mu_0}} \\approx 3\\cdot 10^8\\,\\text{m/s}$; $n = \\sqrt{\\varepsilon\\mu}$ là chiết suất tuyệt đối của môi trường."
          ]
        },
        {
          heading: "3. Đặc điểm và phương trình sóng điện từ phẳng, đơn sắc",
          lines: [
            "**Khái niệm**: Sóng có mặt sóng là những mặt phẳng song song gọi là **sóng phẳng**; sóng trong đó $\\vec{E}$ và $\\vec{H}$ biến thiên điều hòa theo thời gian với tần số góc xác định $\\omega$ (nó có bước sóng $\\lambda = vT = \\dfrac{2\\pi v}{\\omega}$) gọi là **sóng đơn sắc**.",
            "**3 đặc điểm cơ bản của sóng điện từ phẳng, đơn sắc**:",
            "1. Hai véctơ $\\vec{E}$ và $\\vec{H}$ luôn **vuông góc với nhau** ($\\vec{E} \\perp \\vec{H}$).",
            "2. Ba véctơ $\\vec{E},\\; \\vec{H},\\; \\vec{v}$ đôi một vuông góc và theo đúng thứ tự lập thành một **tam diện thuận**.",
            "3. $\\vec{E}$ và $\\vec{H}$ dao động **cùng pha** nhau, với độ lớn thỏa mãn hệ thức:",
            "$$\\sqrt{\\varepsilon_0\\varepsilon}\\,|\\vec{E}| = \\sqrt{\\mu_0\\mu}\\,|\\vec{H}|$$",
            "**Phương trình sóng điện từ phẳng, đơn sắc** (truyền theo chiều dương trục $Ox$, xét tại điểm có tọa độ $x$ và thời điểm $t$):",
            "$$E = E_m\\cos\\omega\\left(t - \\dfrac{x}{v}\\right) = E_m\\cos\\left(\\omega t - \\dfrac{2\\pi x}{\\lambda}\\right)$$",
            "$$H = H_m\\cos\\omega\\left(t - \\dfrac{x}{v}\\right) = H_m\\cos\\left(\\omega t - \\dfrac{2\\pi x}{\\lambda}\\right)$$"
          ]
        },
        {
          heading: "4. Năng lượng và năng thông sóng điện từ",
          lines: [
            "**Mật độ năng lượng sóng điện từ**: Vì $\\sqrt{\\varepsilon_0\\varepsilon}\\,E = \\sqrt{\\mu_0\\mu}\\,H$ nên mật độ năng lượng điện trường và từ trường luôn bằng nhau ($w_e = w_m$):",
            "$$w = w_e + w_m = \\varepsilon_0\\varepsilon E^2 = \\mu_0\\mu H^2 = \\sqrt{\\varepsilon_0\\varepsilon}\\,E\\cdot\\sqrt{\\mu_0\\mu}\\,H$$",
            "**Mật độ dòng năng lượng (Véctơ Poynting $\\vec{\\mathcal{P}}$)**: Đo năng lượng sóng điện từ truyền qua một đơn vị diện tích đặt vuông góc với phương truyền sóng trong một đơn vị thời gian:",
            "$$\\vec{\\mathcal{P}} = w\\vec{v} \\implies \\mathcal{P} = w\\cdot v = \\sqrt{\\varepsilon_0\\varepsilon\\mu_0\\mu}\\,EH\\cdot\\dfrac{1}{\\sqrt{\\varepsilon_0\\varepsilon\\mu_0\\mu}} = EH$$",
            "Do ba véctơ $\\vec{E}, \\vec{H}, \\vec{v}$ lập thành tam diện thuận và $\\vec{E} \\perp \\vec{H}$, ta viết dưới dạng véctơ:",
            "$$\\vec{\\mathcal{P}} = \\vec{E} \\times \\vec{H} \\qquad (\\text{đơn vị: W/m}^2)$$",
            "**Năng thông điện từ** gửi qua diện tích $(S)$ là năng lượng sóng truyền qua $(S)$ trong một đơn vị thời gian:",
            "$$\\Phi = \\int_{(S)} \\vec{\\mathcal{P}}\\cdot d\\vec{S} \\qquad (\\text{đơn vị: W})$$",
            "Cường độ sóng (mật độ dòng năng lượng trung bình theo thời gian): $I_{\\text{sóng}} = \\overline{\\mathcal{P}} = \\dfrac{1}{2}E_m H_m = \\dfrac{1}{2}\\sqrt{\\dfrac{\\varepsilon_0\\varepsilon}{\\mu_0\\mu}}\\,E_m^2$."
          ]
        }
      ]
    }
  ];

  function buildMarkdownDoc() {
    var lines = [
      "# BỘ 25 CÂU LÝ THUYẾT VẬT LÝ ĐẠI CƯƠNG 2 (2025.1 — CLB HTHT)",
      "## Bản Đã Kiểm Chứng & Chỉnh Sửa Đầy Đủ 100% (KHÔNG BỚT BẤT CỨ CÂU HỎI HAY Ý HỎI NÀO)",
      "Nguồn đối chiếu nguyên bản: *Bộ câu hỏi Lý thuyết VLDC2 2025.1 - CLB HTHT.pdf* (46 trang, Chương 1 → Chương 9).",
      "Mọi định nghĩa, ý hỏi phụ, bước chứng minh, trường hợp riêng và kết luận từ Câu 1 → Câu 25 đều được giữ trọn vẹn, đồng thời **đính chính " + CORRECTIONS_SUMMARY.length + " lỗi toán học, ký hiệu, thiếu ý & chính tả**.",
      "",
      "# TÓM TẮT " + CORRECTIONS_SUMMARY.length + " ĐÍNH CHÍNH SO VỚI PDF GỐC CLB HTHT 2025.1"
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
      lines.push("## Câu " + q.num + " (" + q.pdfPages + "). " + q.title);
      lines.push("**Đề bài**: " + q.prompt);
      if (q.corrections && q.corrections.length) {
        lines.push("**Lưu ý đính chính PDF gốc**: " + q.corrections.join(" "));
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
    title: "Bộ 25 Câu Lý thuyết VLĐC 2 (2025.1 — CLB HTHT) · Bản Đã Chỉnh Sửa Đầy Đủ (Không Bớt Câu)",
    fileName: "Bo-cau-hoi-Ly-thuyet-VLDC2-2025.1-Da-Chinh-Sua-Day-Du.md",
    fileKind: "text",
    hasOriginalFile: false,
    sourcePdfUrl: "docs/pdfs/vl2/Bo-cau-hoi-Ly-thuyet-VLDC2-2025.1-CLB-HTHT.pdf",
    sourcePdfTitle: "Bộ câu hỏi Lý thuyết VLDC2 2025.1 - CLB HTHT (PDF gốc)",
    compiledPdfUrl: "docs/compiled/Bo-cau-hoi-Ly-thuyet-VLDC2-2025.1-Da-Chinh-Sua-Day-Du.pdf",
    compiledPdfTitle: "Bộ câu hỏi Lý thuyết VLĐC 2 (2025.1) — Bản Đã Chỉnh Sửa Đầy Đủ 25 Câu (PDF)",
    externalUrl: "on-tap-ly-thuyet-vl2.html",
    externalLabel: "Mở trang Ôn tự luận chuyên biệt ↗",
    createdAt: 1765900000000,
    updatedAt: 1766200000000,
    content: buildMarkdownDoc()
  };

  global.VL2_THEORY_DATA = {
    chapters: CHAPTERS,
    correctionsSummary: CORRECTIONS_SUMMARY,
    questions: QUESTIONS,
    doc: VL2_THEORY_DOC
  };
})(window);
