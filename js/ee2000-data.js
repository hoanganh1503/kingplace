/**
 * Kingplace — EE2000 Tín hiệu và Hệ thống (SEE-HUST)
 * Bộ 33 Flashcards công thức nguyên tử (FSRS-5) + 12 Câu trắc nghiệm hiểu bản chất
 * phủ trọn 6 chương bài giảng EE2000, liên kết trực tiếp tới từng trang slide Ebook.
 */
(function (global) {
  "use strict";

  var B1 = "ee2000-chuong-1-tin-hieu-lien-tuc";
  var B2 = "ee2000-chuong-2-he-thong-lien-tuc";
  var B3 = "ee2000-chuong-3-chuoi-fourier";
  var B4 = "ee2000-chuong-4-bien-doi-fourier";
  var B5 = "ee2000-chuong-5-bien-doi-laplace";
  var B6 = "ee2000-chuong-6-tin-hieu-roi-rac-bien-doi-z";

  global.EE2000_SEED = {
    flashcards: [
      /* ==================== CHƯƠNG 1: TÍN HIỆU LIÊN TỤC ==================== */
      {
        id: "fc-thht-1",
        front: "Phân tích tín hiệu bất kỳ thành thành phần chẵn và thành phần lẻ",
        formula: "x_e(t) = \\dfrac{1}{2}\\left[x(t) + x(-t)\\right], \\qquad x_o(t) = \\dfrac{1}{2}\\left[x(t) - x(-t)\\right]",
        back: "Mọi tín hiệu $x(t)$ đều tách duy nhất thành $x(t) = x_e(t) + x_o(t)$, trong đó $x_e(t)$ đối xứng chẵn ($x_e(-t) = x_e(t)$) và $x_o(t)$ đối xứng lẻ ($x_o(-t) = -x_o(t)$).",
        tag: "Chương 1 · Tín hiệu liên tục",
        sourceBookId: B1,
        sourcePage: 18,
        mastery: 0
      },
      {
        id: "fc-thht-2",
        front: "Điều kiện để tổng hai tín hiệu tuần hoàn là tín hiệu tuần hoàn",
        formula: "\\dfrac{T_1}{T_2} = \\dfrac{l}{k} \\in \\mathbb{Q} \\;\\Longrightarrow\\; T = k T_1 = l T_2",
        back: "Tổng $z(t) = a x(t) + b y(t)$ tuần hoàn **khi và chỉ khi** tỷ số hai chu kỳ $T_1/T_2$ là số hữu tỷ (với $l/k$ tối giản thì $T = k T_1 = l T_2$ là chu kỳ cơ sở).",
        tag: "Chương 1 · Tín hiệu liên tục",
        sourceBookId: B1,
        sourcePage: 23,
        mastery: 0
      },
      {
        id: "fc-thht-3",
        front: "Năng lượng toàn phần của tín hiệu liên tục $x(t)$",
        formula: "E = \\int_{-\\infty}^{+\\infty} |x(t)|^2\\,dt",
        back: "Nếu $0 < E < \\infty$ thì $x(t)$ là **tín hiệu năng lượng** (lúc này công suất trung bình $P = 0$). Một tín hiệu không bao giờ vừa là tín hiệu năng lượng vừa là tín hiệu công suất.",
        tag: "Chương 1 · Tín hiệu liên tục",
        sourceBookId: B1,
        sourcePage: 26,
        mastery: 0
      },
      {
        id: "fc-thht-4",
        front: "Công suất trung bình của tín hiệu liên tục (và tín hiệu tuần hoàn)",
        formula: "P = \\lim_{T \\to \\infty} \\dfrac{1}{2T} \\int_{-T}^{T} |x(t)|^2\\,dt = \\dfrac{1}{T_0} \\int_{0}^{T_0} |x(t)|^2\\,dt",
        back: "Nếu $0 < P < \\infty$ thì $x(t)$ là **tín hiệu công suất** (lúc này năng lượng $E = \\infty$). Mọi tín hiệu tuần hoàn đều là tín hiệu công suất và chỉ cần tính tích phân trên 1 chu kỳ $T_0$.",
        tag: "Chương 1 · Tín hiệu liên tục",
        sourceBookId: B1,
        sourcePage: 26,
        mastery: 0
      },
      {
        id: "fc-thht-5",
        front: "Tính chất lấy mẫu và sàng lọc của xung đơn vị Dirac $\\delta(t)$",
        formula: "x(t)\\delta(t - t_0) = x(t_0)\\delta(t - t_0), \\qquad \\int_{-\\infty}^{+\\infty} x(t)\\delta(t - t_0)\\,dt = x(t_0)",
        back: "Xung Dirac chỉ khác $0$ tại $t = t_0$ và có diện tích bằng $1$. Khi tích phân trên đoạn $[a, b]$: kết quả bằng $x(t_0)$ nếu $t_0 \\in (a, b)$ và bằng $0$ nếu $t_0 \\notin [a, b]$.",
        tag: "Chương 1 · Tín hiệu liên tục",
        sourceBookId: B1,
        sourcePage: 39,
        mastery: 0
      },
      {
        id: "fc-thht-6",
        front: "Tính chất co giãn thời gian của xung đơn vị Dirac $\\delta(at + b)$",
        formula: "\\delta(at + b) = \\dfrac{1}{|a|}\\,\\delta\\!\\left(t + \\dfrac{b}{a}\\right)",
        back: "Nhớ dấu giá trị tuyệt đối $|a|$ ở mẫu! Ví dụ: $\\delta(2t - 4) = \\dfrac{1}{2}\\delta(t - 2)$ và $\\delta(-t) = \\delta(t)$ (xung Dirac là hàm chẵn).",
        tag: "Chương 1 · Tín hiệu liên tục",
        sourceBookId: B1,
        sourcePage: 40,
        mastery: 0
      },
      {
        id: "fc-thht-7",
        front: "Định nghĩa hàm lấy mẫu $\\text{Sa}(x)$ và hàm $\\text{sinc}(x)$",
        formula: "\\text{Sa}(x) = \\dfrac{\\sin x}{x}, \\qquad \\text{sinc}(x) = \\dfrac{\\sin(\\pi x)}{\\pi x} = \\text{Sa}(\\pi x)",
        back: "Tại $x = 0$, cả hai hàm đều đạt cực đại bằng $1$. Hàm $\\text{Sa}(x)$ bằng $0$ tại $x = k\\pi$, còn $\\text{sinc}(x)$ bằng $0$ tại các số nguyên $x = k \\neq 0$.",
        tag: "Chương 1 · Tín hiệu liên tục",
        sourceBookId: B1,
        sourcePage: 42,
        mastery: 0
      },

      /* ==================== CHƯƠNG 2: HỆ THỐNG LIÊN TỤC ==================== */
      {
        id: "fc-thht-8",
        front: "Đáp ứng đầu ra của hệ thống LTI liên tục qua tích chập",
        formula: "y(t) = x(t) \\otimes h(t) = \\int_{-\\infty}^{+\\infty} x(\\tau) h(t - \\tau)\\,d\\tau",
        back: "$h(t)$ là đáp ứng xung đơn vị của hệ LTI (đầu ra khi đầu vào là $\\delta(t)$). Tích chập có tính **giao hoán**, **kết hợp** (ghép nối tiếp: $h = h_1 \\otimes h_2$) và **phân phối** (ghép song song: $h = h_1 + h_2$).",
        tag: "Chương 2 · Hệ thống liên tục",
        sourceBookId: B2,
        sourcePage: 20,
        mastery: 0
      },
      {
        id: "fc-thht-9",
        front: "Điều kiện đáp ứng xung $h(t)$ của hệ LTI tĩnh và hệ LTI nhân quả",
        formula: "\\text{Hệ tĩnh: } h(t) = K\\delta(t); \\qquad \\text{Hệ nhân quả: } h(t) = 0 \\;\\; \\forall t < 0",
        back: "Hệ tĩnh (không nhớ) chỉ phụ thuộc đầu vào tại đúng thời điểm hiện tại. Hệ nhân quả không phản ứng trước khi có tác động ($t < 0$) — mọi hệ vật lý thực tế đều nhân quả.",
        tag: "Chương 2 · Hệ thống liên tục",
        sourceBookId: B2,
        sourcePage: 31,
        mastery: 0
      },
      {
        id: "fc-thht-10",
        front: "Điều kiện khả nghịch của hệ thống LTI theo đáp ứng xung",
        formula: "g(t) \\otimes h(t) = \\delta(t)",
        back: "Nếu hệ LTI $h(t)$ khả nghịch thì tồn tại hệ nghịch đảo $g(t)$ ghép nối tiếp để khôi phục tín hiệu vào ban đầu. Ví dụ: $h(t) = \\delta(t - t_0)$ có hệ nghịch đảo $g(t) = \\delta(t + t_0)$.",
        tag: "Chương 2 · Hệ thống liên tục",
        sourceBookId: B2,
        sourcePage: 32,
        mastery: 0
      },
      {
        id: "fc-thht-11",
        front: "Điều kiện cần và đủ để hệ thống LTI liên tục ổn định BIBO",
        formula: "\\int_{-\\infty}^{+\\infty} |h(t)|\\,dt < \\infty",
        back: "Hệ thống LTI ổn định vào–ra bị chặn (BIBO) khi và chỉ khi đáp ứng xung $h(t)$ **khả tích tuyệt đối** trên $(-\\infty, +\\infty)$.",
        tag: "Chương 2 · Hệ thống liên tục",
        sourceBookId: B2,
        sourcePage: 33,
        mastery: 0
      },
      {
        id: "fc-thht-12",
        front: "Phân tách đáp ứng toàn phần của hệ LTI mô tả bởi phương trình vi phân",
        formula: "y(t) = y_{zs}(t) + y_{zi}(t)",
        back: "$y_{zs}(t)$ là **đáp ứng trạng thái bằng không** (Zero-State: điều kiện đầu bằng $0$, chỉ do đầu vào $x(t)$); $y_{zi}(t)$ là **đáp ứng đầu vào bằng không** (Zero-Input: $x(t)=0$, chỉ do năng lượng tích trữ ban đầu).",
        tag: "Chương 2 · Hệ thống liên tục",
        sourceBookId: B2,
        sourcePage: 38,
        mastery: 0
      },

      /* ==================== CHƯƠNG 3: CHUỖI FOURIER ==================== */
      {
        id: "fc-thht-13",
        front: "Khai triển Chuỗi Fourier dạng mũ phức của tín hiệu tuần hoàn",
        formula: "x(t) = \\sum_{n=-\\infty}^{+\\infty} c_n e^{j n \\Omega_0 t} \\qquad \\left(\\Omega_0 = \\dfrac{2\\pi}{T_0}\\right)",
        back: "Phân tích tín hiệu tuần hoàn chu kỳ cơ sở $T_0$ thành tổng có trọng số các hàm mũ phức trực giao $e^{j n \\Omega_0 t}$ với tần số hài bậc $n$ là $n\\Omega_0$.",
        tag: "Chương 3 · Chuỗi Fourier",
        sourceBookId: B3,
        sourcePage: 8,
        mastery: 0
      },
      {
        id: "fc-thht-14",
        front: "Công thức tính hệ số Chuỗi Fourier phức $c_n$",
        formula: "c_n = \\dfrac{1}{T_0} \\int_{\\langle T_0 \\rangle} x(t) e^{-j n \\Omega_0 t}\\,dt",
        back: "Tích phân lấy trên một chu kỳ bất kỳ $\\langle T_0 \\rangle$ (như $[0, T_0]$ hay $[-T_0/2, T_0/2]$). Hệ số $c_0$ là thành phần một chiều (DC) — giá trị trung bình của tín hiệu. *(Chú ý dấu trừ ở số mũ $e^{-j n \\Omega_0 t}$!)*",
        tag: "Chương 3 · Chuỗi Fourier",
        sourceBookId: B3,
        sourcePage: 8,
        mastery: 0
      },
      {
        id: "fc-thht-15",
        front: "Tính chất dịch thời gian của Chuỗi Fourier",
        formula: "x(t - t_0) \\;\\Longleftrightarrow\\; c_n e^{-j n \\Omega_0 t_0}",
        back: "Dịch thời gian $t_0$ **không làm thay đổi phổ biên độ** $|c_n|$ mà chỉ cộng thêm một độ lệch pha tuyến tính $-n\\Omega_0 t_0$ vào phổ pha.",
        tag: "Chương 3 · Chuỗi Fourier",
        sourceBookId: B3,
        sourcePage: 23,
        mastery: 0
      },
      {
        id: "fc-thht-16",
        front: "Định lý Parseval cho Chuỗi Fourier (Công suất trên miền tần số)",
        formula: "P = \\dfrac{1}{T_0} \\int_{0}^{T_0} |x(t)|^2\\,dt = \\sum_{n=-\\infty}^{+\\infty} |c_n|^2",
        back: "Công suất trung bình của tín hiệu tuần hoàn bằng tổng bình phương môđun của toàn bộ các hệ số chuỗi Fourier — cho phép tính công suất trực tiếp trên miền tần số.",
        tag: "Chương 3 · Chuỗi Fourier",
        sourceBookId: B3,
        sourcePage: 24,
        mastery: 0
      },
      {
        id: "fc-thht-17",
        front: "Đáp ứng của hệ thống LTI với tín hiệu vào tuần hoàn qua hàm truyền $H(\\Omega)$",
        formula: "y(t) = \\sum_{n=-\\infty}^{+\\infty} c_n H(n\\Omega_0) e^{j n \\Omega_0 t}, \\qquad H(\\Omega) = \\int_{-\\infty}^{+\\infty} h(\\tau)e^{-j\\Omega\\tau}\\,d\\tau",
        back: "Mỗi thành phần hài $c_n e^{j n \\Omega_0 t}$ qua hệ LTI chỉ bị nhân với số phức $H(n\\Omega_0)$. Với hệ phương trình vi phân $\\sum p_i y^{(i)} = \\sum q_i x^{(i)}$: $H(\\Omega) = \\dfrac{\\sum q_i (j\\Omega)^i}{\\sum p_i (j\\Omega)^i}$.",
        tag: "Chương 3 · Chuỗi Fourier",
        sourceBookId: B3,
        sourcePage: 33,
        mastery: 0
      },

      /* ==================== CHƯƠNG 4: PHÉP BIẾN ĐỔI FOURIER ==================== */
      {
        id: "fc-thht-18",
        front: "Định nghĩa Phép biến đổi Fourier thuận và ngược (liên tục)",
        formula: "X(\\omega) = \\int_{-\\infty}^{+\\infty} x(t)e^{-j\\omega t}\\,dt, \\qquad x(t) = \\dfrac{1}{2\\pi} \\int_{-\\infty}^{+\\infty} X(\\omega)e^{j\\omega t}\\,d\\omega",
        back: "Áp dụng cho tín hiệu không tuần hoàn (và mở rộng cho tín hiệu tuần hoàn qua xung Dirac). Nhớ hệ số $\\dfrac{1}{2\\pi}$ và dấu cộng $e^{+j\\omega t}$ ở công thức biến đổi ngược!",
        tag: "Chương 4 · Biến đổi Fourier",
        sourceBookId: B4,
        sourcePage: 6,
        mastery: 0
      },
      {
        id: "fc-thht-19",
        front: "Biến đổi Fourier của xung chữ nhật $\\text{rect}(t/\\tau)$",
        formula: "\\text{rect}\\!\\left(\\dfrac{t}{\\tau}\\right) \\;\\Longleftrightarrow\\; \\tau\\,\\text{sinc}\\!\\left(\\dfrac{\\omega\\tau}{2\\pi}\\right) = \\dfrac{2\\sin(\\omega\\tau/2)}{\\omega}",
        back: "Xung chữ nhật rộng $\\tau$ trên miền thời gian biến đổi thành hàm $\\text{sinc}$ trên miền tần số; xung càng hẹp ($\\tau$ nhỏ) thì phổ tần số càng trải rộng.",
        tag: "Chương 4 · Biến đổi Fourier",
        sourceBookId: B4,
        sourcePage: 11,
        mastery: 0
      },
      {
        id: "fc-thht-20",
        front: "Tính chất dịch thời gian và dịch tần số của Biến đổi Fourier",
        formula: "x(t - t_0) \\Leftrightarrow X(\\omega)e^{-j\\omega t_0}; \\qquad x(t)e^{j\\omega_0 t} \\Leftrightarrow X(\\omega - \\omega_0)",
        back: "Dịch thời gian tạo dịch pha tuyến tính trên miền tần số; ngược lại nhân với hàm mũ phức $e^{j\\omega_0 t}$ trong miền thời gian sẽ dịch toàn bộ phổ sang phải một đoạn $\\omega_0$.",
        tag: "Chương 4 · Biến đổi Fourier",
        sourceBookId: B4,
        sourcePage: 27,
        mastery: 0
      },
      {
        id: "fc-thht-21",
        front: "Tính chất co giãn thời gian của Biến đổi Fourier",
        formula: "x(at) \\;\\Longleftrightarrow\\; \\dfrac{1}{|a|} X\\!\\left(\\dfrac{\\omega}{a}\\right)",
        back: "Nén tín hiệu trong miền thời gian ($|a| > 1$) sẽ làm **giãn rộng phổ** trong miền tần số (tỷ lệ nghịch giữa độ rộng thời gian và băng thông).",
        tag: "Chương 4 · Biến đổi Fourier",
        sourceBookId: B4,
        sourcePage: 17,
        mastery: 0
      },
      {
        id: "fc-thht-22",
        front: "Tính chất tích chập và phép nhân của Biến đổi Fourier",
        formula: "x(t) * h(t) \\Leftrightarrow X(\\omega)H(\\omega); \\qquad x(t)m(t) \\Leftrightarrow \\dfrac{1}{2\\pi}\\left[X(\\omega) * M(\\omega)\\right]",
        back: "Tích chập miền thời gian biến thành phép nhân đơn giản miền tần số (cơ sở thiết kế bộ lọc); nhân hai tín hiệu miền thời gian thành tích chập nhân $\\dfrac{1}{2\\pi}$ miền tần số (cơ sở điều chế và lấy mẫu).",
        tag: "Chương 4 · Biến đổi Fourier",
        sourceBookId: B4,
        sourcePage: 27,
        mastery: 0
      },
      {
        id: "fc-thht-23",
        front: "Tính chất đối ngẫu (Duality) của Biến đổi Fourier",
        formula: "g(t) \\Leftrightarrow G(\\omega) \\;\\Longrightarrow\\; G(t) \\Leftrightarrow 2\\pi g(-\\omega)",
        back: "Cực kỳ hữu ích để suy nhanh biến đổi Fourier của hàm $\\text{sinc}$ từ $\\text{rect}$, hoặc biến đổi Fourier của hằng số $1 \\Leftrightarrow 2\\pi\\delta(\\omega)$ từ $\\delta(t) \\Leftrightarrow 1$.",
        tag: "Chương 4 · Biến đổi Fourier",
        sourceBookId: B4,
        sourcePage: 24,
        mastery: 0
      },
      {
        id: "fc-thht-24",
        front: "Định lý Parseval về năng lượng (Biến đổi Fourier)",
        formula: "E = \\int_{-\\infty}^{+\\infty} |x(t)|^2\\,dt = \\dfrac{1}{2\\pi} \\int_{-\\infty}^{+\\infty} |X(\\omega)|^2\\,d\\omega",
        back: "Bảo toàn năng lượng giữa miền thời gian và miền tần số. Mật độ phổ năng lượng của tín hiệu là $|X(\\omega)|^2$.",
        tag: "Chương 4 · Biến đổi Fourier",
        sourceBookId: B4,
        sourcePage: 34,
        mastery: 0
      },
      {
        id: "fc-thht-25",
        front: "Định lý lấy mẫu Nyquist–Shannon (Điều kiện khôi phục hoàn hảo)",
        formula: "\\omega_s > 2\\omega_B \\quad \\Longleftrightarrow \\quad f_s > 2 f_B \\qquad \\left(\\omega_s = \\dfrac{2\\pi}{T_s}\\right)",
        back: "Tín hiệu giới hạn băng thông $\\omega_B$ chỉ khôi phục hoàn hảo từ các mẫu khi tần số lấy mẫu $\\omega_s$ lớn hơn gấp đôi tần số cực đại $\\omega_B$; nếu $\\omega_s < 2\\omega_B$ sẽ xảy ra **chồng phổ (aliasing)**.",
        tag: "Chương 4 · Biến đổi Fourier",
        sourceBookId: B4,
        sourcePage: 46,
        mastery: 0
      },
      {
        id: "fc-thht-26",
        front: "Biểu thức và phổ của tín hiệu Điều chế biên độ (AM)",
        formula: "s(t) = A_c m(t)\\cos(2\\pi f_c t) \\;\\Longleftrightarrow\\; S(f) = \\dfrac{A_c}{2}\\left[M(f - f_c) + M(f + f_c)\\right]",
        back: "Nhân tín hiệu dải cơ sở $m(t)$ (băng thông $W$) với sóng mang tần số cao $f_c$ giúp dời phổ về hai phía $\\pm f_c$ với độ rộng băng thông truyền $2W$.",
        tag: "Chương 4 · Biến đổi Fourier",
        sourceBookId: B4,
        sourcePage: 49,
        mastery: 0
      },

      /* ==================== CHƯƠNG 5: PHÉP BIẾN ĐỔI LAPLACE ==================== */
      {
        id: "fc-thht-27",
        front: "Định nghĩa Biến đổi Laplace một phía và hai phía",
        formula: "X(s) = \\int_{0^-}^{+\\infty} x(t)e^{-st}\\,dt, \\qquad X_B(s) = \\int_{-\\infty}^{+\\infty} x(t)e^{-st}\\,dt \\quad (s = \\sigma + j\\omega)",
        back: "Biến đổi Laplace tổng quát hóa Fourier (tồn tại cho cả $e^{at}u(t)$ hay $tu(t)$). Biến đổi Laplace **hai phía** luôn phải đi kèm **miền hội tụ (ROC)**; biến đổi **một phía** dùng cận $0^-$ để giữ cả xung $\\delta(t)$ tại gốc.",
        tag: "Chương 5 · Biến đổi Laplace",
        sourceBookId: B5,
        sourcePage: 10,
        mastery: 0
      },
      {
        id: "fc-thht-28",
        front: "Tính chất đạo hàm miền thời gian của Biến đổi Laplace một phía",
        formula: "\\dfrac{dg(t)}{dt} \\Leftrightarrow sG(s) - g(0^-); \\qquad \\dfrac{d^2 g(t)}{dt^2} \\Leftrightarrow s^2 G(s) - s g(0^-) - g'(0^-)",
        back: "Cho phép chuyển phương trình vi phân kèm điều kiện ban đầu $g(0^-), g'(0^-),\\dots$ thành phương trình đại số đơn giản trên miền $s$.",
        tag: "Chương 5 · Biến đổi Laplace",
        sourceBookId: B5,
        sourcePage: 19,
        mastery: 0
      },
      {
        id: "fc-thht-29",
        front: "Định lý Giá trị đầu và Định lý Giá trị cuối (Biến đổi Laplace)",
        formula: "x(0^+) = \\lim_{s \\to \\infty} s X(s); \\qquad \\lim_{t \\to \\infty} x(t) = \\lim_{s \\to 0} s X(s)",
        back: "**Giá trị đầu:** áp dụng khi $x(t)$ không chứa xung $\\delta(t)$ tại $0$ ($\\text{bậc tử} < \\text{bậc mẫu}$). **Giá trị cuối:** chỉ áp dụng khi mọi cực của $sX(s)$ đều nằm ở nửa mặt phẳng trái ($\\text{Re}(s) < 0$, tức $s=0$ thuộc ROC).",
        tag: "Chương 5 · Biến đổi Laplace",
        sourceBookId: B5,
        sourcePage: 31,
        mastery: 0
      },
      {
        id: "fc-thht-30",
        front: "Tiêu chuẩn ổn định BIBO của hệ LTI nhân quả theo điểm cực miền $s$",
        formula: "\\text{Hệ LTI nhân quả ổn định BIBO} \\;\\Longleftrightarrow\\; \\text{Re}(p_k) < 0 \\;\\; \\forall k",
        back: "Hệ ổn định khi và chỉ khi **mọi điểm cực** của hàm truyền $H(s) = Y(s)/X(s)$ đều nằm **nghiêm ngặt ở nửa bên trái mặt phẳng phức $s$** ($\\sigma_k < 0$). Có cực trên trục ảo hoặc bên phải đều **không ổn định BIBO**.",
        tag: "Chương 5 · Biến đổi Laplace",
        sourceBookId: B5,
        sourcePage: 48,
        mastery: 0
      },

      /* ==================== CHƯƠNG 6: TÍN HIỆU RỜI RẠC & BIẾN ĐỔI Z ==================== */
      {
        id: "fc-thht-31",
        front: "Đáp ứng hệ thống LTI rời rạc qua Tổng chập (Discrete Convolution)",
        formula: "y(n) = x(n) \\otimes h(n) = \\sum_{k=-\\infty}^{+\\infty} x(k) h(n - k)",
        back: "Tương tự miền liên tục, mọi tín hiệu rời rạc phân tích thành $x(n) = \\sum_{k=-\\infty}^{+\\infty} x(k)\\delta(n-k)$. Với hai dãy hữu hạn dài $L_1$ và $L_2$, tổng chập có độ dài $L_1 + L_2 - 1$.",
        tag: "Chương 6 · Rời rạc & Biến đổi Z",
        sourceBookId: B6,
        sourcePage: 9,
        mastery: 0
      },
      {
        id: "fc-thht-32",
        front: "Định nghĩa Biến đổi Z hai phía và một phía",
        formula: "X(z) = \\sum_{n=-\\infty}^{+\\infty} x(n) z^{-n}, \\qquad X_+(z) = \\sum_{n=0}^{+\\infty} x(n) z^{-n}",
        back: "Biến đổi Z đóng vai trò tương tự biến đổi Laplace cho tín hiệu rời rạc. Cặp cơ bản: $\\alpha^n u(n) \\Leftrightarrow \\dfrac{z}{z - \\alpha}$ với ROC $|z| > |\\alpha|$; $-\\beta^n u(-n-1) \\Leftrightarrow \\dfrac{z}{z - \\beta}$ với ROC $|z| < |\\beta|$.",
        tag: "Chương 6 · Rời rạc & Biến đổi Z",
        sourceBookId: B6,
        sourcePage: 15,
        mastery: 0
      },
      {
        id: "fc-thht-33",
        front: "Hàm truyền $H(z)$ từ phương trình sai phân và điều kiện ổn định miền $Z$",
        formula: "H(z) = \\dfrac{\\sum_{k=0}^{M} b_k z^{-k}}{\\sum_{k=0}^{N} a_k z^{-k}}; \\qquad \\text{Ổn định BIBO (nhân quả)} \\;\\Longleftrightarrow\\; |p_k| < 1 \\;\\; \\forall k",
        back: "Từ $\\sum_{k=0}^{N} a_k y(n-k) = \\sum_{k=0}^{M} b_k x(n-k)$ dùng dịch thời gian $z^{-k}$. Hệ LTI rời rạc nhân quả ổn định khi và chỉ khi **mọi điểm cực nằm bên trong vòng tròn đơn vị** $|z| < 1$.",
        tag: "Chương 6 · Rời rạc & Biến đổi Z",
        sourceBookId: B6,
        sourcePage: 22,
        mastery: 0
      }
    ],

    quizzes: [
      {
        id: "qz-thht-1",
        question: "Cho hai tín hiệu tuần hoàn $x(t) = \\sin\\!\\left(\\dfrac{\\pi}{3}t\\right)$ và $z(t) = e^{j\\frac{2}{9}t}$. Tín hiệu tổng $w(t) = x(t) + z(t)$ có tuần hoàn không và vì sao?",
        options: [
          "Có tuần hoàn với chu kỳ cơ sở $T = 18\\pi$",
          "Có tuần hoàn với chu kỳ cơ sở $T = 9$",
          "Không tuần hoàn vì tỷ số chu kỳ $T_x / T_z = \\dfrac{6}{9\\pi} = \\dfrac{2}{3\\pi}$ là số vô tỷ",
          "Không tuần hoàn vì $z(t)$ là tín hiệu phức"
        ],
        answerIndex: 2,
        explanation: "Chu kỳ của $x(t)$ là $T_x = \\dfrac{2\\pi}{\\pi/3} = 6$, còn chu kỳ của $z(t)$ là $T_z = \\dfrac{2\\pi}{2/9} = 9\\pi$. Tỷ số $\\dfrac{T_x}{T_z} = \\dfrac{6}{9\\pi} = \\dfrac{2}{3\\pi} \\notin \\mathbb{Q}$ (vô tỷ) nên tổng $x(t) + z(t)$ **không tuần hoàn**!",
        tag: "Chương 1 · Tín hiệu tuần hoàn",
        sourceBookId: B1,
        sourcePage: 24
      },
      {
        id: "qz-thht-2",
        question: "Khẳng định nào sau đây là ĐÚNG về phân loại tín hiệu năng lượng và tín hiệu công suất?",
        options: [
          "Một tín hiệu có thể đồng thời vừa là tín hiệu năng lượng vừa là tín hiệu công suất",
          "Tín hiệu $x(t) = A e^{-t} u(t)$ là tín hiệu năng lượng ($0 < E < \\infty, P = 0$), còn tín hiệu tuần hoàn $A\\cos(\\Omega_0 t + \\theta)$ là tín hiệu công suất ($E = \\infty, 0 < P < \\infty$)",
          "Mọi tín hiệu đều phải là tín hiệu năng lượng hoặc tín hiệu công suất",
          "Tín hiệu $x(t) = e^t u(t)$ là tín hiệu công suất"
        ],
        answerIndex: 1,
        explanation: "Với $x(t) = A e^{-t}u(t)$, $E = \\int_0^\\infty A^2 e^{-2t}dt = \\dfrac{A^2}{2} < \\infty$ nên là tín hiệu năng lượng ($P=0$). Tín hiệu hình sin tuần hoàn có $P = \\dfrac{A^2}{2}$ ($E=\\infty$) nên là tín hiệu công suất. Lưu ý có những tín hiệu như $e^t u(t)$ có cả $E=\\infty$ và $P=\\infty$ (không thuộc loại nào), và không tín hiệu nào đồng thời là cả hai!",
        tag: "Chương 1 · Năng lượng & Công suất",
        sourceBookId: B1,
        sourcePage: 26
      },
      {
        id: "qz-thht-3",
        question: "Giá trị của tích phân $I = \\displaystyle\\int_{-2}^{3} e^{t-1}\\delta(2t - 4)\\,dt$ bằng bao nhiêu?",
        options: [
          "$e$",
          "$\\dfrac{e}{2}$",
          "$2e$",
          "$0$"
        ],
        answerIndex: 1,
        explanation: "Áp dụng tính chất co giãn xung Dirac: $\\delta(2t - 4) = \\dfrac{1}{|2|}\\delta(t - 2) = \\dfrac{1}{2}\\delta(t - 2)$. Điểm $t_0 = 2$ nằm trong khoảng tích phân $[-2, 3]$, nên theo tính chất sàng lọc: $I = \\dfrac{1}{2} e^{2 - 1} = \\dfrac{e}{2}$.",
        tag: "Chương 1 · Xung đơn vị Dirac",
        sourceBookId: B1,
        sourcePage: 41
      },
      {
        id: "qz-thht-4",
        question: "Để biến đổi từ tín hiệu gốc $x(t)$ thành $z(t) = x(3t - 6)$, trình tự thao tác đúng theo biến thời gian $t$ là gì?",
        options: [
          "Co thời gian đi $3$ lần thành $x(3t)$, rồi dịch sang phải $6$ đơn vị",
          "Dịch sang phải $6$ đơn vị thành $x(t - 6)$, rồi co thời gian đi $3$ lần thành $x(3t - 6)$ (hoặc co $3$ lần trước rồi dịch sang phải $2$ đơn vị)",
          "Dịch sang trái $6$ đơn vị rồi giãn thời gian $3$ lần",
          "Co $3$ lần trước rồi dịch sang trái $2$ đơn vị"
        ],
        answerIndex: 1,
        explanation: "Luôn thực hiện phép biến đổi trực tiếp trên biến $t$: (Cách 1) Dịch phải $6$ trước được $y(t) = x(t-6)$, sau đó thay $t \\to 3t$ (co 3 lần) được $y(3t) = x(3t-6)$. (Cách 2) Co 3 lần trước được $y(t) = x(3t)$, sau đó thay $t \\to t - 2$ (dịch phải $6/3 = 2$) được $y(t-2) = x(3(t-2)) = x(3t-6)$!",
        tag: "Chương 1 · Phép biến đổi tín hiệu",
        sourceBookId: B1,
        sourcePage: 34
      },
      {
        id: "qz-thht-5",
        question: "Xét hệ thống bộ điều chế biên độ $y(t) = x(t)\\cos(\\Omega_0 t)$. Khẳng định nào về tính tuyến tính và bất biến theo thời gian của hệ này là ĐÚNG?",
        options: [
          "Hệ tuyến tính và bất biến theo thời gian (là hệ LTI)",
          "Hệ phi tuyến nhưng bất biến theo thời gian",
          "Hệ tuyến tính nhưng biến thiên theo thời gian (không phải hệ LTI)",
          "Hệ vừa phi tuyến vừa biến thiên theo thời gian"
        ],
        answerIndex: 2,
        explanation: "Hệ thỏa mãn nguyên lý xếp chồng ($(\\alpha x_1 + \\beta x_2)\\cos\\Omega_0 t = \\alpha y_1 + \\beta y_2$) nên **tuyến tính**. Tuy nhiên khi dịch đầu vào thành $x(t - t_0)$, đầu ra là $x(t - t_0)\\cos(\\Omega_0 t) \\neq y(t - t_0) = x(t - t_0)\\cos(\\Omega_0(t - t_0))$ nên hệ **biến thiên theo thời gian**!",
        tag: "Chương 2 · Phân loại hệ thống",
        sourceBookId: B2,
        sourcePage: 8
      },
      {
        id: "qz-thht-6",
        question: "Hệ thống liên tục $y(t) = \\dfrac{1}{T}\\displaystyle\\int_{t-T}^{t} x(\\tau)\\,d\\tau + B$ (với hằng số $B \\neq 0$) có tuyến tính không?",
        options: [
          "Tuyến tính vì tích phân là toán tử tuyến tính",
          "Không tuyến tính (phi tuyến) vì với đầu vào $x(t) = 0$ thì đầu ra $y(t) = B \\neq 0$, vi phạm nguyên lý xếp chồng",
          "Tuyến tính khi $T > 0$",
          "Chỉ tuyến tính với tín hiệu chẵn"
        ],
        answerIndex: 1,
        explanation: "Điều kiện cần rất nhanh để kiểm tra hệ tuyến tính là **đầu vào bằng $0$ phải cho đầu ra bằng $0$** (zero-in zero-out). Do có hằng số cộng $B \\neq 0$, đáp ứng của $x_1 + x_2$ chỉ có $1$ lần $B$ còn $y_1 + y_2$ có $2B$, nên hệ **phi tuyến** (là hệ affine, không tuyến tính).",
        tag: "Chương 2 · Hệ tuyến tính",
        sourceBookId: B2,
        sourcePage: 7
      },
      {
        id: "qz-thht-7",
        question: "Cho hệ thống LTI có đáp ứng xung $h_1(t) = t e^{-2t} u(t) + e^{3t} u(-t) + \\delta(t - 1)$. Kết luận nào về tính nhân quả và ổn định BIBO của hệ là ĐÚNG?",
        options: [
          "Nhân quả và ổn định BIBO",
          "Không nhân quả (phi nhân quả) nhưng ổn định BIBO",
          "Nhân quả nhưng không ổn định BIBO",
          "Vừa phi nhân quả vừa không ổn định BIBO"
        ],
        answerIndex: 1,
        explanation: "- Thành phần $e^{3t}u(-t)$ khác $0$ với $t < 0$ nên $h_1(t) \\neq 0$ khi $t < 0$ $\\Rightarrow$ **Phi nhân quả**.\n- Xét tích phân $\\int_{-\\infty}^{+\\infty}|h_1(t)|dt$: $\\int_0^\\infty t e^{-2t}dt = \\frac{1}{4}$, $\\int_{-\\infty}^0 e^{3t}dt = \\frac{1}{3}$, $\\int \\delta(t-1)dt = 1$. Tổng hữu hạn ($< \\infty$) $\\Rightarrow$ **Ổn định BIBO**!",
        tag: "Chương 2 · Tính chất hệ LTI",
        sourceBookId: B2,
        sourcePage: 34
      },
      {
        id: "qz-thht-8",
        question: "Hiện tượng Gibbs xuất hiện trong khai triển Chuỗi Fourier khi nào và có đặc điểm bản chất gì?",
        options: [
          "Xuất hiện khi tín hiệu liên tục hoàn toàn, độ vọt lố biến mất khi $N$ đủ lớn",
          "Xuất hiện khi cắt bớt chuỗi Fourier còn hữu hạn $N$ hài tại các điểm gián đoạn (bước nhảy) của tín hiệu; khi $N$ tăng, gợn sóng dồn sát điểm gián đoạn nhưng biên độ vọt lố cực đại (~9% bước nhảy) không biến mất",
          "Chỉ xảy ra với tín hiệu đối xứng chẵn",
          "Do sai số làm tròn khi tính hệ số $c_0$"
        ],
        answerIndex: 1,
        explanation: "Tại các điểm gián đoạn bước nhảy (như xung vuông), tổng hữu hạn $x_N(t)$ luôn xuất hiện dao động vọt lố (overshoot) khoảng $9\\%$ độ cao bước nhảy ngay sát điểm nhảy. Khi tăng $N \\to \\infty$, vùng dao động co hẹp về $0$ nhưng đỉnh vọt lố không giảm về $0$ — đó là **hiện tượng Gibbs**.",
        tag: "Chương 3 · Chuỗi Fourier & Gibbs",
        sourceBookId: B3,
        sourcePage: 37
      },
      {
        id: "qz-thht-9",
        question: "Theo Định lý lấy mẫu, điều gì xảy ra trong miền tần số khi ta lấy mẫu một tín hiệu liên tục $x(t)$ (băng thông $\\omega_B$) với chu kỳ $T_s$ ($\\omega_s = 2\\pi/T_s$)?",
        options: [
          "Phổ $X(\\omega)$ bị nén hẹp lại $T_s$ lần và chỉ xuất hiện tại gốc $0$",
          "Phổ $X(\\omega)$ được lặp lại tuần hoàn theo chu kỳ $\\omega_s$ với biên độ nhân $1/T_s$; nếu $\\omega_s < 2\\omega_B$ các bản sao phổ sẽ chồng lấn lên nhau (aliasing) làm mất thông tin",
          "Phổ bị triệt tiêu ở mọi tần số dương",
          "Phổ không thay đổi gì so với tín hiệu liên tục ban đầu"
        ],
        answerIndex: 1,
        explanation: "Lấy mẫu $x_s(t) = x(t)\\sum \\delta(t - nT_s)$ tương ứng miền tần số là $X_s(\\omega) = \\dfrac{1}{T_s}\\sum_{n=-\\infty}^{+\\infty} X(\\omega - n\\omega_s)$. Phổ gốc lặp lại tại các vị trí $n\\omega_s$. Chỉ khi $\\omega_s > 2\\omega_B$ các bản sao phổ mới tách rời hoàn toàn để bộ lọc thông thấp lý tưởng khôi phục chính xác $x(t)$.",
        tag: "Chương 4 · Định lý lấy mẫu",
        sourceBookId: B4,
        sourcePage: 46
      },
      {
        id: "qz-thht-10",
        question: "Tại sao trong phân tích hệ thống LTI, phép biến đổi Laplace hai phía bắt buộc phải nêu kèm Miền hội tụ (ROC)?",
        options: [
          "Vì biểu thức đại số $X_B(s)$ không xác định duy nhất tín hiệu $x(t)$; hai tín hiệu khác nhau (nhân quả và phản nhân quả) có thể có cùng biểu thức $X_B(s)$ nhưng khác ROC",
          "Vì miền hội tụ giúp tính tần số sóng mang",
          "Vì biến đổi Laplace không có tính tuyến tính nếu thiếu ROC",
          "Chỉ để xác định dấu của hằng số tích phân"
        ],
        answerIndex: 0,
        explanation: "Ví dụ kinh điển ngay trong slide Chương 5 (tr.8): cả $x_1(t) = e^{-at}u(t)$ (ROC: $\\text{Re}(s) > -a$) và $x_2(t) = -e^{-at}u(-t)$ (ROC: $\\text{Re}(s) < -a$) đều có cùng biểu thức đại số $\\dfrac{1}{s+a}$! Chỉ có **ROC** mới phân biệt được đâu là tín hiệu nhân quả, phản nhân quả hay hai phía.",
        tag: "Chương 5 · Laplace & ROC",
        sourceBookId: B5,
        sourcePage: 8
      },
      {
        id: "qz-thht-11",
        question: "Cho hệ LTI nhân quả có hàm truyền $H(s) = \\dfrac{3s + 2}{s^2 + 6s + 13}$. Hệ thống này có ổn định BIBO không và vì sao?",
        options: [
          "Không ổn định vì các cực là số phức",
          "Ổn định BIBO vì cả hai điểm cực $p_{1,2} = -3 \\pm j2$ đều có phần thực âm ($\\sigma = -3 < 0$, nằm ở nửa mặt phẳng trái)",
          "Không ổn định vì điểm không $z = -2/3$ nằm bên trái trục ảo",
          "Ổn định biên vì bậc mẫu lớn hơn bậc tử"
        ],
        answerIndex: 1,
        explanation: "Giải phương trình mẫu $s^2 + 6s + 13 = (s + 3)^2 + 4 = 0 \\Rightarrow p_{1,2} = -3 \\pm j2$. Cả hai điểm cực đều có phần thực $\\text{Re}(p) = -3 < 0$ (nằm hoàn toàn ở nửa bên trái mặt phẳng phức $s$), nên đáp ứng xung tắt dần theo $e^{-3t}$ và hệ **ổn định BIBO**!",
        tag: "Chương 5 · Điểm cực & Ổn định BIBO",
        sourceBookId: B5,
        sourcePage: 52
      },
      {
        id: "qz-thht-12",
        question: "Tín hiệu rời rạc $x(n) = \\cos(3n)$ có tuần hoàn theo $n$ hay không, và tiêu chuẩn ổn định BIBO cho hệ LTI rời rạc nhân quả theo điểm cực miền $Z$ là gì?",
        options: [
          "Tuần hoàn với chu kỳ $N = 2\\pi/3$; ổn định khi các cực nằm nửa mặt phẳng trái",
          "Không tuần hoàn (vì $2k\\pi / 3$ không bao giờ là số nguyên với mọi $k \\in \\mathbb{Z}^+$); hệ LTI rời rạc nhân quả ổn định khi mọi cực nằm trong vòng tròn đơn vị $|p_k| < 1$",
          "Tuần hoàn với chu kỳ $N = 3$; ổn định khi $|p_k| > 1$",
          "Không tuần hoàn; ổn định khi mọi cực nằm trên vòng tròn đơn vị $|p_k| = 1$"
        ],
        answerIndex: 1,
        explanation: "- Tín hiệu rời rạc $\\cos(\\omega n)$ chỉ tuần hoàn nếu tồn tại số nguyên dương $k, N$ sao cho $N = \\dfrac{2k\\pi}{\\omega} \\in \\mathbb{Z}^+$. Với $\\omega = 3$, $\\dfrac{2k\\pi}{3}$ luôn vô tỷ nên $\\cos(3n)$ **không tuần hoàn**!\n- Trên mặt phẳng $Z$, hệ LTI rời rạc nhân quả ổn định BIBO khi và chỉ khi **mọi điểm cực nằm nghiêm ngặt bên trong vòng tròn đơn vị ($|a| < 1$)** để $a^n u(n)$ tắt dần về $0$.",
        tag: "Chương 6 · Rời rạc & Biến đổi Z",
        sourceBookId: B6,
        sourcePage: 22
      }
    ],

    docs: [
      {
        id: "doc-thht-ch5-laplace-3slides",
        title: "Slide Tóm tắt Công thức & Lý thuyết Chương 5: Biến đổi Laplace (3 Slide 16:9)",
        fileName: "Slide-Tom-tat-Chuong-5-Bien-doi-Laplace-3-Slide-EE2000.pdf",
        fileKind: "text",
        hasOriginalFile: false,
        sourcePdfUrl: "docs/pdfs/thht/CH5-Laplace-Transform-Vietnamese.pdf",
        sourcePdfTitle: "Chương 5: Biến đổi Laplace (Slide PDF gốc — EE2000)",
        compiledPdfUrl: "docs/compiled/Slide-Tom-tat-Chuong-5-Bien-doi-Laplace-3-Slide-EE2000.pdf",
        compiledPdfTitle: "Slide Tóm tắt Chương 5: Biến đổi Laplace (3 Slide 16:9 · PDF)",
        compiledPdfLabel: "Xem PDF 3 Slide",
        externalUrl: "slide-tom-tat-chuong-5-laplace.html",
        externalLabel: "Mở 3 Slide trình chiếu ↗",
        createdAt: 1766402000000,
        updatedAt: 1766402000000,
        content: [
          "# 3 SLIDE TÓM TẮT CÔNG THỨC & LÝ THUYẾT CHƯƠNG 5: BIẾN ĐỔI LAPLACE (EE2000)",
          "Bản cô đọng **không ví dụ** gồm đúng **3 slide 16:9**:",
          "- **Slide 1/3**: Định nghĩa, Hai phía vs Một phía, Quy tắc Miền hội tụ (ROC) + sơ đồ `s`-plane, và **Bảng 15 cặp Laplace một phía chuẩn hóa**.",
          "- **Slide 2/3**: **Bảng 11 tính chất cốt lõi** (đủ điều kiện ROC/IVT/FVT) & **Biến đổi Laplace ngược** (Bromwich, chia đa thức, Heaviside, cực bội $N$, cực phức liên hợp).",
          "- **Slide 3/3**: **Phân tích hệ thống LTI** (Hàm truyền $H(s)$ & cực–không, ghép song song/nối tiếp/hồi tiếp âm, sơ đồ Dạng chuẩn thứ nhất) & **Ổn định BIBO** (bảng 6 trường hợp + mặt phẳng `s`)."
        ].join("\n")
      },
      {
        id: "doc-thht-ch5-laplace-tonghop",
        title: "Tổng hợp Kiến thức & Công thức Chương 5: Phép biến đổi Laplace (Chuẩn hóa)",
        fileName: "Tong-hop-Kien-thuc-Cong-thuc-Chuong-5-Bien-doi-Laplace-EE2000.pdf",
        fileKind: "text",
        hasOriginalFile: false,
        sourcePdfUrl: "docs/pdfs/thht/CH5-Laplace-Transform-Vietnamese.pdf",
        sourcePdfTitle: "Chương 5: Biến đổi Laplace (Slide PDF gốc — EE2000)",
        compiledPdfUrl: "docs/compiled/Tong-hop-Kien-thuc-Cong-thuc-Chuong-5-Bien-doi-Laplace-EE2000.pdf",
        compiledPdfTitle: "Tổng hợp Kiến thức & Công thức Chương 5: Biến đổi Laplace (PDF)",
        compiledPdfLabel: "Xem PDF tổng hợp",
        externalUrl: "tong-hop-chuong-5-laplace.html",
        externalLabel: "Mở bảng tổng hợp ↗",
        createdAt: 1766399000000,
        updatedAt: 1766399000000,
        content: [
          "# CHƯƠNG 5: PHÉP BIẾN ĐỔI LAPLACE (EE2000 — TỔNG HỢP CHUẨN HÓA)",
          "Biên soạn tinh gọn, kiểm chứng độc lập từ trọn bộ **52 slide gốc CH5_Laplace_transform_Vietnamese.pdf** (SEE-HUST) và **đính chính 6 lỗi** trên slide.",
          "",
          "## 1. Định nghĩa & Miền hội tụ (ROC)",
          "- **Hai phía**: $X_B(s) = \\int_{-\\infty}^{+\\infty} x(t)e^{-st}\\,dt$ ($s = \\sigma + j\\omega$) — bắt buộc nêu kèm ROC.",
          "- **Một phía** (dùng chính cho hệ nhân quả): $X(s) = \\int_{0^-}^{+\\infty} x(t)e^{-st}\\,dt$ — giữ được $\\delta(t)$ và điều kiện đầu $0^-$.",
          "- Nhân quả: $\\text{Re}(s) > \\sigma_{\\max}$; Phản nhân quả: $\\text{Re}(s) < \\sigma_{\\min}$; Hai phía: dải dọc $\\sigma_1 < \\text{Re}(s) < \\sigma_2$; Hữu hạn: $\\forall s \\in \\mathbb{C}$.",
          "",
          "## 2. Bảng 15 cặp Laplace một phía chuẩn (đã sửa lỗi Slide 13)",
          "- $u(t) \\leftrightarrow \\dfrac{1}{s}$; $\\delta(t) \\leftrightarrow 1$; $\\delta(t-a) \\leftrightarrow e^{-as}$; $u(t)-u(t-a) \\leftrightarrow \\dfrac{1-e^{-as}}{s}$.",
          "- $t^n u(t) \\leftrightarrow \\dfrac{n!}{s^{n+1}}$; $e^{-at}u(t) \\leftrightarrow \\dfrac{1}{s+a}$; $t^n e^{-at}u(t) \\leftrightarrow \\dfrac{n!}{(s+a)^{n+1}}$.",
          "- $\\cos\\omega_0 t\\,u(t) \\leftrightarrow \\dfrac{s}{s^2+\\omega_0^2}$; $\\sin\\omega_0 t\\,u(t) \\leftrightarrow \\dfrac{\\omega_0}{s^2+\\omega_0^2}$; $\\sin^2\\omega_0 t\\,u(t) \\leftrightarrow \\dfrac{2\\omega_0^2}{s(s^2+4\\omega_0^2)}$.",
          "- $t\\cos\\omega_0 t\\,u(t) \\leftrightarrow \\dfrac{s^2-\\omega_0^2}{(s^2+\\omega_0^2)^2}$; $t\\sin\\omega_0 t\\,u(t) \\leftrightarrow \\dfrac{2\\omega_0 s}{(s^2+\\omega_0^2)^2}$.",
          "",
          "## 3. 11 tính chất cốt lõi (đã sửa Slide 18, 27, 29, 31)",
          "- Tuyến tính, dịch thời gian $e^{-st_0}X(s)$, dịch $s$ $X(s-s_0)$, co giãn $a>0$: $\\frac{1}{a}X(s/a)$, đạo hàm $t$, tích phân $t$, đạo hàm $s$, điều chế sin $\\frac{1}{2j}[X(s-j\\omega_0)-X(s+j\\omega_0)]$, tích chập $X(s)H(s)$.",
          "- IVT: $x(0^+) = \\lim_{s\\to\\infty} sX(s)$ (không chứa $\\delta$ tại $0$); FVT: $x(\\infty) = \\lim_{s\\to 0} sX(s)$ (mọi cực của $sX(s)$ nằm trong LHP).",
          "",
          "## 4. Biến đổi ngược & Ổn định BIBO",
          "- Chia đa thức nếu $\\deg B \\ge \\deg A$; khai triển phân thức tối giản (cực đơn Heaviside, cực bội $N$, cặp cực phức liên hợp).",
          "- Hàm truyền $H(s) = K\\dfrac{\\prod (s-z_i)}{\\prod (s-p_k)}$; ghép song song, nối tiếp, hồi tiếp âm & Dạng chuẩn thứ nhất.",
          "- Hệ LTI nhân quả **ổn định BIBO $\\iff \\text{Re}(p_k) < 0\\;\\forall k$** (mọi cực đơn & bội đều nằm nghiêm ngặt bên trái trục ảo)."
        ].join("\n")
      }
    ]
  };
})(window);
