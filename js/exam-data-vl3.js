/**
 * Kingplace — Collected Exam Sets Dataset: Vật lý đại cương 3 (PH1131)
 * 4 đề tham khảo Cuối kì PH1131 (Năm học 2025–2026) — CLB BK0ST
 * Mỗi đề gồm 15 câu trắc nghiệm + 2 bài tự luận (tổng 60 câu TN + 8 bài Tự luận),
 * kèm lời giải chi tiết từng bước bằng LaTeX / KaTeX đã kiểm chứng số học.
 */
(function (global) {
  "use strict";

  global.COLLECTED_EXAMS_SEED = global.COLLECTED_EXAMS_SEED || {};

  global.COLLECTED_EXAMS_SEED["vat-ly-dai-cuong-3"] = [
    /* ======================================================================
       MÃ ĐỀ 01 — PH1131 CUỐI KÌ (15 CÂU TN + 2 BÀI TỰ LUẬN)
       ====================================================================== */
    {
      id: "exam-vl3-de01",
      title: "Đề Cuối kì PH1131 — Mã đề 01",
      source: "CLB BK0ST — Đề tham khảo PH1131 (2025–2026)",
      durationMin: 90,
      tag: "Mã đề 01",
      builtin: true,
      questions: [
        {
          id: "vl3-d1-q1",
          question: "Theo thuyết tương đối hẹp Einstein, tốc độ ánh sáng trong chân không:",
          options: [
            "Phụ thuộc vào chuyển động của nguồn sáng.",
            "Phụ thuộc vào chuyển động của người quan sát.",
            "Có cùng một giá trị $c$ trong mọi hệ quy chiếu quán tính.",
            "Tăng lên khi nguồn sáng chuyển động về phía người quan sát."
          ],
          answerIndex: 2,
          solution: "Theo **Tiên đề II (Nguyên lý bất biến của tốc độ ánh sáng)** trong thuyết tương đối hẹp Einstein: tốc độ ánh sáng trong chân không có cùng một giá trị không đổi $c \\approx 3\\cdot 10^8\\,\\text{m/s}$ theo mọi phương và trong mọi hệ quy chiếu quán tính, không phụ thuộc vào vận tốc của nguồn sáng hay của người quan sát.\nChọn **C**."
        },
        {
          id: "vl3-d1-q2",
          question: "Chiếu ánh sáng tự nhiên đi qua một bản tinh thể tourmaline được cắt song song với quang trục của nó. Ánh sáng ló ra khỏi bản là:",
          options: [
            "Ánh sáng tự nhiên có cường độ giảm đi một nửa.",
            "Ánh sáng phân cực phẳng (phân cực toàn phần).",
            "Ánh sáng phân cực một phần.",
            "Ánh sáng phân cực elip."
          ],
          answerIndex: 1,
          solution: "Bản tinh thể tourmaline cắt song song với quang trục có tính **lưỡng sắc mạnh**: nó hấp thụ gần như hoàn toàn tia thường ($O$) và chỉ cho tia bất thường ($E$) có phương dao động song song với quang trục đi qua. Do đó, ánh sáng ló ra khỏi bản là **ánh sáng phân cực phẳng (toàn phần)** (và có cường độ bằng $\\dfrac{1}{2}I_0$).\nChọn **B**."
        },
        {
          id: "vl3-d1-q3",
          question: "Trong thí nghiệm giao thoa khe Young trong không khí, hai khe cách nhau $a = 1{,}0\\,\\text{mm}$, khoảng cách từ mặt phẳng hai khe đến màn quan sát là $D = 2{,}0\\,\\text{m}$. Chiếu sáng hai khe bằng ánh sáng đơn sắc có bước sóng $\\lambda = 0{,}60\\,\\mu\\text{m}$. Khoảng vân giao thoa $i$ trên màn có giá trị bằng:",
          options: [
            "$0{,}60\\,\\text{mm}$.",
            "$1{,}2\\,\\text{mm}$.",
            "$2{,}4\\,\\text{mm}$.",
            "$1{,}5\\,\\text{mm}$."
          ],
          answerIndex: 1,
          solution: "Khoảng vân giao thoa trong thí nghiệm Young:\n$$i = \\dfrac{\\lambda D}{a}$$\nThay số ($\\lambda = 0{,}60\\cdot 10^{-6}\\,\\text{m}$, $D = 2{,}0\\,\\text{m}$, $a = 1{,}0\\cdot 10^{-3}\\,\\text{m}$):\n$$i = \\dfrac{0{,}60\\cdot 10^{-6} \\cdot 2{,}0}{1{,}0\\cdot 10^{-3}} = 1{,}2\\cdot 10^{-3}\\,\\text{m} = 1{,}2\\,\\text{mm}$$\nChọn **B**."
        },
        {
          id: "vl3-d1-q4",
          question: "Trong thí nghiệm Young với $a = 1{,}0\\,\\text{mm}$, $D = 2{,}0\\,\\text{m}$, $\\lambda = 0{,}60\\,\\mu\\text{m}$, đặt ngay sau một trong hai khe một bản mặt song song trong suốt có chiết suất $n = 1{,}5$ và bề dày $e = 3{,}0\\,\\mu\\text{m}$. Hệ vân giao thoa trên màn sẽ dịch chuyển một đoạn bằng:",
          options: [
            "$1{,}5\\,\\text{mm}$.",
            "$6{,}0\\,\\text{mm}$.",
            "$3{,}0\\,\\text{mm}$.",
            "$4{,}5\\,\\text{mm}$."
          ],
          answerIndex: 2,
          solution: "Khi đặt bản mỏng bề dày $e$, chiết suất $n$ sau một khe, quang lộ tia đi qua khe đó tăng thêm $\\Delta L = (n - 1)e$. Độ dịch chuyển của hệ vân trên màn (về phía khe đặt bản mỏng) là:\n$$\\Delta x = \\dfrac{(n - 1)e D}{a}$$\nThay số ($n = 1{,}5$, $e = 3{,}0\\cdot 10^{-6}\\,\\text{m}$, $D = 2{,}0\\,\\text{m}$, $a = 1{,}0\\cdot 10^{-3}\\,\\text{m}$):\n$$\\Delta x = \\dfrac{(1{,}5 - 1)\\cdot 3{,}0\\cdot 10^{-6} \\cdot 2{,}0}{1{,}0\\cdot 10^{-3}} = 3{,}0\\cdot 10^{-3}\\,\\text{m} = 3{,}0\\,\\text{mm}$$\nChọn **C**."
        },
        {
          id: "vl3-d1-q5",
          question: "Chiếu chùm ánh sáng đơn sắc song song bước sóng $\\lambda = 0{,}50\\,\\mu\\text{m}$ vuông góc với một khe hẹp có bề rộng $b = 1{,}0\\,\\mu\\text{m}$. Góc nhiễu xạ $\\theta$ ứng với cực tiểu nhiễu xạ bậc nhất ($k = 1$) là:",
          options: [
            "$15^\\circ$.",
            "$45^\\circ$.",
            "$60^\\circ$.",
            "$30^\\circ$."
          ],
          answerIndex: 3,
          solution: "Điều kiện cực tiểu nhiễu xạ qua một khe hẹp bề rộng $b$:\n$$b\\sin\\theta = k\\lambda \\quad (k = \\pm 1, \\pm 2, \\dots)$$\nVới cực tiểu bậc nhất ($k = 1$):\n$$\\sin\\theta = \\dfrac{\\lambda}{b} = \\dfrac{0{,}50\\,\\mu\\text{m}}{1{,}0\\,\\mu\\text{m}} = 0{,}5 \\Rightarrow \\theta = 30^\\circ$$\nChọn **D**."
        },
        {
          id: "vl3-d1-q6",
          question: "Chiếu ánh sáng tự nhiên có cường độ $I_0$ lần lượt đi qua hai kính phân cực lý tưởng có quang trục hợp với nhau một góc $\\alpha = 60^\\circ$. Cường độ ánh sáng ló ra khỏi kính thứ hai bằng:",
          options: [
            "$0{,}50\\,I_0$.",
            "$0{,}125\\,I_0$.",
            "$0{,}25\\,I_0$.",
            "$0{,}75\\,I_0$."
          ],
          answerIndex: 1,
          solution: "1. Sau khi đi qua kính phân cực thứ nhất (lý tưởng), ánh sáng tự nhiên trở thành ánh sáng phân cực phẳng với cường độ giảm một nửa:\n$$I_1 = \\dfrac{1}{2}I_0$$\n2. Áp dụng **định luật Malus** khi ánh sáng đi qua kính phân cực thứ hai hợp góc $\\alpha = 60^\\circ$:\n$$I_2 = I_1\\cos^2\\alpha = \\dfrac{1}{2}I_0\\cos^2 60^\\circ = \\dfrac{1}{2}I_0 \\cdot \\left(\\dfrac{1}{2}\\right)^2 = \\dfrac{1}{8}I_0 = 0{,}125\\,I_0$$\nChọn **B**."
        },
        {
          id: "vl3-d1-q7",
          question: "Một electron chuyển động với vận tốc $v = 0{,}8c$. Gọi $m_0$ là khối lượng nghỉ của electron. Động năng tương đối tính của electron bằng:",
          options: [
            "$0{,}33\\,m_0 c^2$.",
            "$0{,}67\\,m_0 c^2$.",
            "$0{,}25\\,m_0 c^2$.",
            "$1{,}67\\,m_0 c^2$."
          ],
          answerIndex: 1,
          solution: "Hệ số Lorentz ứng với $v = 0{,}8c$:\n$$\\gamma = \\dfrac{1}{\\sqrt{1 - v^2/c^2}} = \\dfrac{1}{\\sqrt{1 - 0{,}8^2}} = \\dfrac{1}{0{,}6} = \\dfrac{5}{3}$$\nĐộng năng tương đối tính của electron:\n$$K = (\\gamma - 1)m_0 c^2 = \\left(\\dfrac{5}{3} - 1\\right)m_0 c^2 = \\dfrac{2}{3}m_0 c^2 \\approx 0{,}67\\,m_0 c^2$$\nChọn **B**."
        },
        {
          id: "vl3-d1-q8",
          question: "Chiếu chùm sáng đơn sắc bước sóng $\\lambda = 0{,}50\\,\\mu\\text{m}$ vuông góc vào mặt trên của một nêm không khí ($n = 1$). Trên mặt nêm, người ta đo được khoảng cách giữa $10$ vân tối liên tiếp là $4{,}5\\,\\text{mm}$. Góc nghiêng $\\alpha$ của nêm không khí bằng:",
          options: [
            "$1{,}0\\cdot 10^{-4}\\,\\text{rad}$.",
            "$3{,}0\\cdot 10^{-4}\\,\\text{rad}$.",
            "$5{,}0\\cdot 10^{-4}\\,\\text{rad}$.",
            "$2{,}0\\cdot 10^{-4}\\,\\text{rad}$."
          ],
          answerIndex: 2,
          solution: "1. Khoảng cách giữa $10$ vân tối liên tiếp gồm $10 - 1 = 9$ khoảng vân:\n$$9i = 4{,}5\\,\\text{mm} \\Rightarrow i = 0{,}50\\,\\text{mm} = 5{,}0\\cdot 10^{-4}\\,\\text{m}$$\n2. Công thức khoảng vân trên nêm không khí ($n = 1$, góc $\\alpha$ rất nhỏ):\n$$i = \\dfrac{\\lambda}{2n\\alpha} \\Rightarrow \\alpha = \\dfrac{\\lambda}{2i} = \\dfrac{0{,}50\\cdot 10^{-6}}{2 \\cdot 5{,}0\\cdot 10^{-4}} = 5{,}0\\cdot 10^{-4}\\,\\text{rad}$$\nChọn **C**."
        },
        {
          id: "vl3-d1-q9",
          question: "Nội dung của hệ thức bất định Heisenberg đối với tọa độ và động lượng của hạt vi mô phát biểu rằng:",
          options: [
            "Hạt vi mô luôn chuyển động theo một quỹ đạo xác định nhưng dụng cụ đo không đủ chính xác.",
            "Không thể xác định đồng thời và chính xác cả vị trí và động lượng của một hạt vi mô.",
            "Năng lượng của hạt vi mô luôn nhận giá trị liên tục và không đổi theo thời gian.",
            "Tích độ bất định của tọa độ và động lượng luôn bằng không."
          ],
          answerIndex: 1,
          solution: "Hệ thức bất định Heisenberg cho tọa độ và động lượng theo cùng một phương:\n$$\\Delta x \\cdot \\Delta p_x \\ge \\dfrac{\\hbar}{2} \\quad \\text{(hoặc } \\Delta x\\cdot \\Delta p_x \\ge \\hbar\\text{)}$$\nHệ thức này khẳng định **không thể xác định đồng thời và chính xác cả vị trí lẫn động lượng** của một hạt vi mô (đây là bản chất lượng tử nội tại của hạt vi mô, không phải do sai số dụng cụ đo).\nChọn **B**."
        },
        {
          id: "vl3-d1-q10",
          question: "Trong cơ học lượng tử, bình phương môđun của hàm sóng $|\\psi(x,y,z,t)|^2$ có ý nghĩa vật lý là:",
          options: [
            "Năng lượng toàn phần của hạt vi mô tại thời điểm $t$.",
            "Vận tốc tức thời của hạt vi mô tại điểm $(x,y,z)$.",
            "Cường độ điện trường của sóng vật chất tại điểm $(x,y,z)$.",
            "Mật độ xác suất tìm thấy hạt vi mô tại một vị trí trong không gian."
          ],
          answerIndex: 3,
          solution: "Theo cách giải thích thống kê của Max Born: $|\\psi(\\vec{r}, t)|^2$ biểu diễn **mật độ xác suất** tìm thấy hạt vi mô tại vị trí $\\vec{r}$ ở thời điểm $t$; xác suất tìm thấy hạt trong phần tử thể tích $dV$ là $dP = |\\psi|^2 dV$.\nChọn **D**."
        },
        {
          id: "vl3-d1-q11",
          question: "Chiếu bức xạ đơn sắc có bước sóng $\\lambda = 0{,}30\\,\\mu\\text{m}$ vào bề mặt một kim loại có công thoát $A = 2{,}0\\,\\text{eV}$. Cho $hc = 1240\\,\\text{eV}\\cdot\\text{nm}$. Năng lượng mỗi phôtôn của bức xạ chiếu tới bằng:",
          options: [
            "$3{,}10\\,\\text{eV}$.",
            "$4{,}13\\,\\text{eV}$.",
            "$2{,}05\\,\\text{eV}$.",
            "$5{,}16\\,\\text{eV}$."
          ],
          answerIndex: 1,
          solution: "Đổi $\\lambda = 0{,}30\\,\\mu\\text{m} = 300\\,\\text{nm}$. Năng lượng của mỗi phôtôn:\n$$\\varepsilon = \\dfrac{hc}{\\lambda} = \\dfrac{1240\\,\\text{eV}\\cdot\\text{nm}}{300\\,\\text{nm}} \\approx 4{,}13\\,\\text{eV}$$\nChọn **B**."
        },
        {
          id: "vl3-d1-q12",
          question: "Chiếu bức xạ đơn sắc bước sóng $\\lambda = 0{,}30\\,\\mu\\text{m}$ vào bề mặt kim loại có công thoát $A = 2{,}0\\,\\text{eV}$ (cho $hc = 1240\\,\\text{eV}\\cdot\\text{nm}$). Động năng ban đầu cực đại $K_{\\max}$ của các quang electron bứt ra khỏi bề mặt kim loại bằng:",
          options: [
            "$1{,}10\\,\\text{eV}$.",
            "$3{,}13\\,\\text{eV}$.",
            "$2{,}13\\,\\text{eV}$.",
            "$6{,}13\\,\\text{eV}$."
          ],
          answerIndex: 2,
          solution: "Từ phương trình Einstein cho hiện tượng quang điện ngoài:\n$$\\varepsilon = A + K_{\\max} \\Rightarrow K_{\\max} = \\dfrac{hc}{\\lambda} - A$$\nVới $\\varepsilon = \\dfrac{1240}{300} \\approx 4{,}13\\,\\text{eV}$ và $A = 2{,}0\\,\\text{eV}$:\n$$K_{\\max} = 4{,}13 - 2{,}0 = 2{,}13\\,\\text{eV}$$\nChọn **C**."
        },
        {
          id: "vl3-d1-q13",
          question: "Tính bước sóng De Broglie của một electron chuyển động với vận tốc $v = 1{,}0\\cdot 10^6\\,\\text{m/s}$. Cho khối lượng electron $m_e = 9{,}1\\cdot 10^{-31}\\,\\text{kg}$ và hằng số Planck $h = 6{,}625\\cdot 10^{-34}\\,\\text{J}\\cdot\\text{s}$.",
          options: [
            "$0{,}33\\,\\text{nm}$.",
            "$1{,}22\\,\\text{nm}$.",
            "$0{,}73\\,\\text{nm}$.",
            "$2{,}45\\,\\text{nm}$."
          ],
          answerIndex: 2,
          solution: "Vì $v = 1{,}0\\cdot 10^6\\,\\text{m/s} \\ll c$, ta dùng công thức phi tương đối tính cho bước sóng De Broglie:\n$$\\lambda = \\dfrac{h}{p} = \\dfrac{h}{m_e v} = \\dfrac{6{,}625\\cdot 10^{-34}}{9{,}1\\cdot 10^{-31} \\cdot 1{,}0\\cdot 10^6} \\approx 7{,}28\\cdot 10^{-10}\\,\\text{m} \\approx 0{,}73\\,\\text{nm}$$\nChọn **C**."
        },
        {
          id: "vl3-d1-q14",
          question: "Khi tăng nhiệt độ tuyệt đối của một vật đen tuyệt đối thêm $300\\,\\text{K}$ thì năng suất phát xạ toàn phần của nó tăng lên $16$ lần. Nhiệt độ tuyệt đối ban đầu $T_1$ của vật là:",
          options: [
            "$100\\,\\text{K}$.",
            "$200\\,\\text{K}$.",
            "$300\\,\\text{K}$.",
            "$400\\,\\text{K}$."
          ],
          answerIndex: 2,
          solution: "Theo định luật Stefan–Boltzmann, năng suất phát xạ toàn phần của vật đen tuyệt đối tỉ lệ bậc $4$ với nhiệt độ tuyệt đối: $R_T = \\sigma T^4$.\nTa có $T_2 = T_1 + 300$ và:\n$$\\dfrac{R_{T_2}}{R_{T_1}} = \\left(\\dfrac{T_2}{T_1}\\right)^4 = 16 \\Rightarrow \\dfrac{T_1 + 300}{T_1} = \\sqrt[4]{16} = 2$$\n$$\\Rightarrow T_1 + 300 = 2T_1 \\Rightarrow T_1 = 300\\,\\text{K}$$\nChọn **C**."
        },
        {
          id: "vl3-d1-q15",
          question: "Một electron chuyển động trong giếng thế một chiều có bề rộng $L = 100\\,\\text{pm}$ với thành thế cao vô hạn. Biết mức năng lượng cơ bản ($n = 1$) là $E_1 = 37{,}6\\,\\text{eV}$. Năng lượng phôtôn cần hấp thụ để electron chuyển từ mức $n = 1$ lên mức $n = 2$ là:",
          options: [
            "$37{,}6\\,\\text{eV}$.",
            "$75{,}2\\,\\text{eV}$.",
            "$112{,}8\\,\\text{eV}$.",
            "$150{,}4\\,\\text{eV}$."
          ],
          answerIndex: 2,
          solution: "Mức năng lượng lượng tử hóa của hạt trong giếng thế 1D thành cao vô hạn:\n$$E_n = n^2 E_1 \\quad (n = 1, 2, 3, \\dots)$$\nKhi chuyển từ trạng thái $n = 1$ lên $n = 2$, năng lượng phôtôn cần hấp thụ là:\n$$\\Delta E = E_2 - E_1 = (2^2 - 1^2)E_1 = 3E_1 = 3 \\cdot 37{,}6 = 112{,}8\\,\\text{eV}$$\nChọn **C**."
        },
        {
          id: "vl3-d1-tl1",
          type: "essay",
          label: "Bài 1",
          question: "**a)** Nêu điều kiện để xảy ra hiện tượng giao thoa giữa hai sóng ánh sáng. Giải thích vì sao hai ngọn đèn điện thông thường đặt gần nhau không tạo ra hệ vân giao thoa ổn định trên màn?\n\n**b)** Một electron chuyển động trong giếng thế một chiều sâu vô hạn có bề rộng $a = 2{,}0\\cdot 10^{-10}\\,\\text{m}$. Tính hai mức năng lượng thấp nhất $E_1, E_2$ (theo đơn vị $\\text{eV}$) và bước sóng $\\lambda$ của bức xạ phát ra khi electron chuyển từ trạng thái $n = 2$ về trạng thái $n = 1$.\n*(Cho $m_e = 9{,}1\\cdot 10^{-31}\\,\\text{kg}$, $h = 6{,}625\\cdot 10^{-34}\\,\\text{J}\\cdot\\text{s}$, $c = 3\\cdot 10^8\\,\\text{m/s}$, $1\\,\\text{eV} = 1{,}6\\cdot 10^{-19}\\,\\text{J}$.)*",
          solution: "**a) Điều kiện giao thoa ánh sáng & giải thích:**\n- **Điều kiện giao thoa:** Hai sóng ánh sáng giao thoa ổn định khi chúng là **hai sóng kết hợp**, tức là phải:\n  1. Có **cùng tần số** (cùng bước sóng trong cùng môi trường).\n  2. Có **cùng phương dao động** của vectơ cường độ điện trường $\\vec{E}$ (hoặc có thành phần dao động trên cùng một phương).\n  3. Có **hiệu số pha không đổi theo thời gian**.\n- **Giải thích hai ngọn đèn độc lập không giao thoa ổn định:** Ánh sáng phát ra từ mỗi ngọn đèn thông thường là tổng hợp của vô số quá trình phát xạ tự phát độc lập từ các nguyên tử; mỗi nguyên tử chỉ phát ra những đoàn sóng ngắn kéo dài cỡ $10^{-8}\\,\\text{s}$ với pha ban đầu hoàn toàn ngẫu nhiên. Do đó, hiệu số pha giữa hai nguồn thay đổi hỗn loạn rất nhanh theo thời gian — hệ vân giao thoa (nếu có tức thời) thay đổi liên tục nên mắt và màn ảnh chỉ ghi nhận cường độ sáng trung bình đều, không thấy vân giao thoa.\n\n**b) Electron trong giếng thế một chiều sâu vô hạn:**\n1. Công thức mức năng lượng thứ $n$:\n$$E_n = \\dfrac{n^2 h^2}{8 m_e a^2}$$\n2. Mức năng lượng cơ bản ($n = 1$):\n$$E_1 = \\dfrac{(6{,}625\\cdot 10^{-34})^2}{8 \\cdot 9{,}1\\cdot 10^{-31} \\cdot (2{,}0\\cdot 10^{-10})^2} = \\dfrac{4{,}3891\\cdot 10^{-67}}{2{,}912\\cdot 10^{-49}} \\approx 1{,}5072\\cdot 10^{-18}\\,\\text{J}$$\nĐổi sang $\\text{eV}$:\n$$E_1 = \\dfrac{1{,}5072\\cdot 10^{-18}}{1{,}6\\cdot 10^{-19}} \\approx 9{,}42\\,\\text{eV}$$\n3. Mức kích thích đầu tiên ($n = 2$):\n$$E_2 = 2^2 E_1 = 4 \\cdot 9{,}42 \\approx 37{,}68\\,\\text{eV}$$\n4. Bước sóng phôtôn phát ra khi chuyển $n = 2 \\to n = 1$:\n$$\\Delta E = E_2 - E_1 = 3E_1 = 28{,}26\\,\\text{eV} \\approx 4{,}5217\\cdot 10^{-18}\\,\\text{J}$$\n$$\\lambda = \\dfrac{hc}{\\Delta E} = \\dfrac{6{,}625\\cdot 10^{-34} \\cdot 3\\cdot 10^8}{4{,}5217\\cdot 10^{-18}} \\approx 4{,}395\\cdot 10^{-8}\\,\\text{m} = 43{,}95\\,\\text{nm}$$"
        },
        {
          id: "vl3-d1-tl2",
          type: "essay",
          label: "Bài 2",
          question: "**a)** Trình bày giả thuyết De Broglie về sóng vật chất (nêu rõ công thức bước sóng De Broglie) và nêu ý nghĩa vật lý của giả thuyết này trong vật lý vi mô.\n\n**b)** Chiếu chùm ánh sáng trắng (có bước sóng biến thiên từ $\\lambda_{\\text{tím}} = 0{,}40\\,\\mu\\text{m}$ đến $\\lambda_{\\text{đỏ}} = 0{,}75\\,\\mu\\text{m}$) vuông góc vào một cách tử nhiễu xạ có mật độ vạch $N = 200\\,\\text{vạch/mm}$.\n- Tính chu kỳ cách tử $d$ và góc nhiễu xạ $\\theta$ của cực đại chính bậc $2$ ứng với ánh sáng màu đỏ.\n- Quang phổ bậc $2$ và quang phổ bậc $3$ của ánh sáng trắng trên màn có bị chồng chập lên nhau không? Chứng minh.",
          solution: "**a) Giả thuyết De Broglie & ý nghĩa:**\n- **Nội dung giả thuyết:** Không chỉ ánh sáng mà **mọi hạt vật chất vi mô** (electron, proton, nguyên tử, phân tử,...) chuyển động đều mang **lưỡng tính sóng – hạt**. Một hạt có năng lượng $E$ và động lượng $p$ liên kết với một sóng phẳng đơn sắc (sóng De Broglie) có tần số và bước sóng:\n$$\\nu = \\dfrac{E}{h}, \\qquad \\lambda = \\dfrac{h}{p} = \\dfrac{h}{mv} \\quad \\left(\\text{tương đối tính: } \\lambda = \\dfrac{h\\sqrt{1 - v^2/c^2}}{m_0 v}\\right)$$\n- **Ý nghĩa:** Thống nhất bản chất sóng–hạt của vật chất trong thế giới vi mô, tiên đoán thành công hiện tượng **nhiễu xạ electron** (thực nghiệm Davisson–Germer), đặt nền móng cho sự ra đời của **cơ học lượng tử** và ứng dụng trong kính hiển vi điện tử.\n\n**b) Cách tử nhiễu xạ với ánh sáng trắng:**\n1. **Chu kỳ cách tử $d$:**\n$$d = \\dfrac{1}{N} = \\dfrac{1\\,\\text{mm}}{200} = 5{,}0\\cdot 10^{-3}\\,\\text{mm} = 5{,}0\\,\\mu\\text{m}$$\n2. **Góc nhiễu xạ cực đại chính bậc $2$ màu đỏ ($k = 2$, $\\lambda_{\\text{đỏ}} = 0{,}75\\,\\mu\\text{m}$):**\nĐiều kiện cực đại chính của cách tử: $d\\sin\\theta = k\\lambda$.\n$$\\sin\\theta_{2,\\text{đỏ}} = \\dfrac{2\\lambda_{\\text{đỏ}}}{d} = \\dfrac{2 \\cdot 0{,}75}{5{,}0} = 0{,}30 \\Rightarrow \\theta_{2,\\text{đỏ}} = \\arcsin(0{,}30) \\approx 17{,}46^\\circ$$\n3. **Kiểm tra chồng chập giữa quang phổ bậc $2$ và bậc $3$:**\n- Rìa ngoài (lớn nhất) của quang phổ bậc $2$ ứng với ánh sáng đỏ:\n$$\\sin\\theta_{2,\\text{đỏ}} = 0{,}30$$\n- Rìa trong (nhỏ nhất) của quang phổ bậc $3$ ứng với ánh sáng tím ($\\lambda_{\\text{tím}} = 0{,}40\\,\\mu\\text{m}$):\n$$\\sin\\theta_{3,\\text{tím}} = \\dfrac{3\\lambda_{\\text{tím}}}{d} = \\dfrac{3 \\cdot 0{,}40}{5{,}0} = 0{,}24$$\n- Vì $\\sin\\theta_{2,\\text{đỏ}} = 0{,}30 > \\sin\\theta_{3,\\text{tím}} = 0{,}24$ nên quang phổ bậc $2$ và quang phổ bậc $3$ **CÓ chồng chập lên nhau** (trong vùng góc nhiễu xạ thỏa mãn $0{,}24 \\le \\sin\\theta \\le 0{,}30$, tức $13{,}89^\\circ \\le \\theta \\le 17{,}46^\\circ$)."
        }
      ]
    },

    /* ======================================================================
       MÃ ĐỀ 02 — PH1131 CUỐI KÌ (15 CÂU TN + 2 BÀI TỰ LUẬN)
       ====================================================================== */
    {
      id: "exam-vl3-de02",
      title: "Đề Cuối kì PH1131 — Mã đề 02",
      source: "CLB BK0ST — Đề tham khảo PH1131 (2025–2026)",
      durationMin: 90,
      tag: "Mã đề 02",
      builtin: true,
      questions: [
        {
          id: "vl3-d2-q1",
          question: "Trong hiện tượng giao thoa trên nêm không khí quan sát bằng ánh sáng phản xạ, tại vị trí sát cạnh nêm (bề dày lớp không khí $d = 0$) ta luôn quan sát thấy:",
          options: [
            "Vân sáng bậc $0$ vì hiệu đường đi hình học bằng không.",
            "Vân tối do có sự nhảy pha $\\pi$ (mất nửa bước sóng) ở một trong hai tia phản xạ.",
            "Vân sáng hay vân tối tùy thuộc vào bước sóng ánh sáng chiếu tới.",
            "Không có vân giao thoa."
          ],
          answerIndex: 1,
          solution: "Với nêm không khí kẹp giữa hai bản thủy tinh ($n_{\\text{kk}} = 1 < n_{\\text{tt}}$), tia phản xạ tại mặt dưới của bản trên không bị mất nửa bước sóng, còn tia phản xạ tại mặt trên của bản dưới (từ môi trường chiết suất nhỏ sang lớn) bị **nhảy pha $\\pi$**, tương đương tăng thêm quang lộ $\\dfrac{\\lambda}{2}$.\nDo đó hiệu quang lộ là $\\Delta L = 2d + \\dfrac{\\lambda}{2}$. Tại cạnh nêm ($d = 0$), $\\Delta L = \\dfrac{\\lambda}{2}$ thỏa điều kiện cực tiểu giao thoa $\\Rightarrow$ **luôn là vân tối**.\nChọn **B**."
        },
        {
          id: "vl3-d2-q2",
          question: "Cho một chùm ánh sáng tự nhiên đi qua một kính phân cực lý tưởng. Ánh sáng ló ra khỏi kính phân cực là:",
          options: [
            "Ánh sáng tự nhiên.",
            "Ánh sáng phân cực một phần.",
            "Ánh sáng phân cực phẳng (toàn phần).",
            "Ánh sáng không bị thay đổi cường độ."
          ],
          answerIndex: 2,
          solution: "Kính phân cực lý tưởng chỉ cho thành phần vectơ cường độ điện trường $\\vec{E}$ dao động song song với quang trục truyền qua. Vì vậy ánh sáng tự nhiên sau khi qua kính phân cực trở thành **ánh sáng phân cực phẳng (toàn phần)** với cường độ giảm một nửa ($I = \\dfrac{1}{2}I_0$).\nChọn **C**."
        },
        {
          id: "vl3-d2-q3",
          question: "Chiếu chùm sáng đơn sắc bước sóng $\\lambda = 0{,}50\\,\\mu\\text{m}$ vuông góc vào một cách tử nhiễu xạ có mật độ $N = 400\\,\\text{vạch/mm}$. Chu kỳ cách tử $d$ bằng:",
          options: [
            "$2{,}0\\,\\mu\\text{m}$.",
            "$2{,}5\\,\\mu\\text{m}$.",
            "$4{,}0\\,\\mu\\text{m}$.",
            "$0{,}25\\,\\mu\\text{m}$."
          ],
          answerIndex: 1,
          solution: "Chu kỳ cách tử là khoảng cách giữa hai khe liên tiếp:\n$$d = \\dfrac{1}{N} = \\dfrac{1\\,\\text{mm}}{400} = 2{,}5\\cdot 10^{-3}\\,\\text{mm} = 2{,}5\\,\\mu\\text{m}$$\nChọn **B**."
        },
        {
          id: "vl3-d2-q4",
          question: "Chiếu chùm sáng đơn sắc bước sóng $\\lambda = 0{,}50\\,\\mu\\text{m}$ vuông góc vào cách tử nhiễu xạ có mật độ $N = 400\\,\\text{vạch/mm}$. Số cực đại chính tối đa có thể quan sát được trên màn phẳng đặt song song với cách tử là:",
          options: [
            "$5$ cực đại.",
            "$9$ cực đại.",
            "$11$ cực đại.",
            "$7$ cực đại."
          ],
          answerIndex: 1,
          solution: "Chu kỳ cách tử $d = 2{,}5\\,\\mu\\text{m}$. Điều kiện cực đại chính trên màn phẳng (góc nhiễu xạ $|\\theta| < 90^\\circ \\Rightarrow |\\sin\\theta| < 1$):\n$$|k| < \\dfrac{d}{\\lambda} = \\dfrac{2{,}5}{0{,}50} = 5$$\n*(Lưu ý: với $k = \\pm 5$ thì $\\sin\\theta = \\pm 1 \\Rightarrow \\theta = \\pm 90^\\circ$, tia ló đi là là song song với mặt cách tử nên không gặp màn phẳng.)*\nVậy $k \\in \\{-4, -3, -2, -1, 0, 1, 2, 3, 4\}$, có tất cả $2\\cdot 4 + 1 = 9$ cực đại chính.\nChọn **B**."
        },
        {
          id: "vl3-d2-q5",
          question: "Một thanh có chiều dài riêng $l_0 = 2{,}0\\,\\text{m}$ chuyển động dọc theo chiều dài của nó với vận tốc $v = 0{,}8c$ so với phòng thí nghiệm. Chiều dài của thanh đo được trong phòng thí nghiệm là:",
          options: [
            "$1{,}2\\,\\text{m}$.",
            "$1{,}6\\,\\text{m}$.",
            "$2{,}0\\,\\text{m}$.",
            "$3{,}33\\,\\text{m}$."
          ],
          answerIndex: 0,
          solution: "Theo hiệu ứng **co chiều dài tương đối tính** (Lorentz):\n$$l = l_0\\sqrt{1 - \\dfrac{v^2}{c^2}} = 2{,}0\\sqrt{1 - 0{,}8^2} = 2{,}0 \\cdot 0{,}6 = 1{,}2\\,\\text{m}$$\nChọn **A**."
        },
        {
          id: "vl3-d2-q6",
          question: "Trong thí nghiệm giao thoa khe Young trong không khí với $a = 1{,}0\\,\\text{mm}$, $D = 2{,}0\\,\\text{m}$, ánh sáng đơn sắc bước sóng $\\lambda = 0{,}60\\,\\mu\\text{m}$. Khoảng cách giữa hai vân sáng liên tiếp trên màn bằng:",
          options: [
            "$1{,}2\\,\\text{mm}$.",
            "$0{,}60\\,\\text{mm}$.",
            "$1{,}0\\,\\text{mm}$.",
            "$2{,}4\\,\\text{mm}$."
          ],
          answerIndex: 0,
          solution: "Khoảng cách giữa hai vân sáng liên tiếp chính là khoảng vân $i$:\n$$i = \\dfrac{\\lambda D}{a} = \\dfrac{0{,}60\\cdot 10^{-6} \\cdot 2{,}0}{1{,}0\\cdot 10^{-3}} = 1{,}2\\cdot 10^{-3}\\,\\text{m} = 1{,}2\\,\\text{mm}$$\nChọn **A**."
        },
        {
          id: "vl3-d2-q7",
          question: "Chiếu ánh sáng tự nhiên có cường độ $I_0$ qua hai kính phân cực lý tưởng có quang trục hợp với nhau góc $\\alpha = 45^\\circ$. Cường độ ánh sáng truyền qua hệ hai kính bằng:",
          options: [
            "$0{,}50\\,I_0$.",
            "$0{,}125\\,I_0$.",
            "$0{,}25\\,I_0$.",
            "$0{,}75\\,I_0$."
          ],
          answerIndex: 2,
          solution: "Qua kính thứ nhất: $I_1 = \\dfrac{1}{2}I_0$.\nQua kính thứ hai theo định luật Malus:\n$$I_2 = I_1\\cos^2 45^\\circ = \\dfrac{1}{2}I_0 \\cdot \\left(\\dfrac{\\sqrt{2}}{2}\\right)^2 = \\dfrac{1}{4}I_0 = 0{,}25\\,I_0$$\nChọn **C**."
        },
        {
          id: "vl3-d2-q8",
          question: "Một hạt tương đối tính có động năng bằng hai lần năng lượng nghỉ của nó ($K = 2m_0 c^2$). Vận tốc $v$ của hạt bằng:",
          options: [
            "$0{,}866c$.",
            "$0{,}943c$.",
            "$0{,}990c$.",
            "$0{,}800c$."
          ],
          answerIndex: 1,
          solution: "Từ công thức động năng tương đối tính $K = (\\gamma - 1)m_0 c^2$:\n$$(\\gamma - 1)m_0 c^2 = 2 m_0 c^2 \\Rightarrow \\gamma = 3$$\nMà $\\gamma = \\dfrac{1}{\\sqrt{1 - v^2/c^2}} = 3 \\Rightarrow 1 - \\dfrac{v^2}{c^2} = \\dfrac{1}{9}$:\n$$\\dfrac{v}{c} = \\sqrt{\\dfrac{8}{9}} = \\dfrac{2\\sqrt{2}}{3} \\approx 0{,}9428 \\Rightarrow v \\approx 0{,}943c$$\nChọn **B**."
        },
        {
          id: "vl3-d2-q9",
          question: "Nội dung của định luật dịch chuyển Wien về bức xạ của vật đen tuyệt đối khẳng định:",
          options: [
            "Năng suất phát xạ toàn phần tỉ lệ với lũy thừa bậc $4$ của nhiệt độ tuyệt đối.",
            "Bước sóng ứng với cực đại phát xạ tỉ lệ thuận với nhiệt độ tuyệt đối của vật.",
            "Bước sóng ứng với cực đại năng suất phát xạ đơn sắc tỉ lệ nghịch với nhiệt độ tuyệt đối của vật.",
            "Năng lượng mỗi phôtôn bức xạ chỉ phụ thuộc vào diện tích bề mặt vật."
          ],
          answerIndex: 2,
          solution: "Định luật dịch chuyển Wien phát biểu:\n$$\\lambda_m = \\dfrac{b}{T} \\quad (b = 2{,}898\\cdot 10^{-3}\\,\\text{m}\\cdot\\text{K})$$\nTức là bước sóng $\\lambda_m$ mà tại đó năng suất phát xạ đơn sắc đạt cực đại **tỉ lệ nghịch với nhiệt độ tuyệt đối $T$** của vật đen tuyệt đối.\nChọn **C**."
        },
        {
          id: "vl3-d2-q10",
          question: "Theo vật lý lượng tử hiện đại, lưỡng tính sóng – hạt tồn tại ở:",
          options: [
            "Chỉ riêng ánh sáng (phôtôn).",
            "Chỉ các hạt mang điện như electron và proton.",
            "Mọi thực thể vật chất vi mô (phôtôn, electron, proton, nguyên tử,...).",
            "Chỉ các vật thể vĩ mô chuyển động ở tốc độ gần tốc độ ánh sáng."
          ],
          answerIndex: 2,
          solution: "Theo giả thuyết De Broglie và cơ học lượng tử, lưỡng tính sóng – hạt là thuộc tính phổ quát của **mọi thực thể vật chất vi mô** (cả phôtôn lẫn các vi hạt có khối lượng nghỉ khác không như electron, nơtron, proton, nguyên tử,...).\nChọn **C**."
        },
        {
          id: "vl3-d2-q11",
          question: "Chiếu ánh sáng đơn sắc có bước sóng $\\lambda = 0{,}30\\,\\mu\\text{m}$ vào bề mặt một kim loại có công thoát $A = 2{,}20\\,\\text{eV}$. Cho $hc = 1240\\,\\text{eV}\\cdot\\text{nm}$. Năng lượng của mỗi phôtôn tới bằng:",
          options: [
            "$3{,}10\\,\\text{eV}$.",
            "$4{,}13\\,\\text{eV}$.",
            "$2{,}20\\,\\text{eV}$.",
            "$5{,}25\\,\\text{eV}$."
          ],
          answerIndex: 1,
          solution: "Đổi $\\lambda = 0{,}30\\,\\mu\\text{m} = 300\\,\\text{nm}$. Năng lượng mỗi phôtôn:\n$$\\varepsilon = \\dfrac{hc}{\\lambda} = \\dfrac{1240\\,\\text{eV}\\cdot\\text{nm}}{300\\,\\text{nm}} \\approx 4{,}13\\,\\text{eV}$$\nChọn **B**."
        },
        {
          id: "vl3-d2-q12",
          question: "Chiếu ánh sáng đơn sắc bước sóng $\\lambda = 0{,}30\\,\\mu\\text{m}$ vào bề mặt kim loại có công thoát $A = 2{,}20\\,\\text{eV}$ (cho $hc = 1240\\,\\text{eV}\\cdot\\text{nm}$). Động năng ban đầu cực đại của các quang electron là:",
          options: [
            "$1{,}93\\,\\text{eV}$.",
            "$2{,}13\\,\\text{eV}$.",
            "$0{,}83\\,\\text{eV}$.",
            "$6{,}33\\,\\text{eV}$."
          ],
          answerIndex: 0,
          solution: "Áp dụng công thức Einstein về hiện tượng quang điện ngoài:\n$$K_{\\max} = \\varepsilon - A = \\dfrac{1240}{300} - 2{,}20 \\approx 4{,}13 - 2{,}20 = 1{,}93\\,\\text{eV}$$\nChọn **A**."
        },
        {
          id: "vl3-d2-q13",
          question: "Bước sóng De Broglie của một electron chuyển động với vận tốc $v = 2{,}0\\cdot 10^6\\,\\text{m/s}$ bằng bao nhiêu? (Cho $m_e = 9{,}1\\cdot 10^{-31}\\,\\text{kg}$, $h = 6{,}625\\cdot 10^{-34}\\,\\text{J}\\cdot\\text{s}$.)",
          options: [
            "$0{,}73\\,\\text{nm}$.",
            "$0{,}36\\,\\text{nm}$.",
            "$1{,}22\\,\\text{nm}$.",
            "$0{,}18\\,\\text{nm}$."
          ],
          answerIndex: 1,
          solution: "Vì $v = 2{,}0\\cdot 10^6\\,\\text{m/s} \\ll c$, bước sóng De Broglie của electron là:\n$$\\lambda = \\dfrac{h}{m_e v} = \\dfrac{6{,}625\\cdot 10^{-34}}{9{,}1\\cdot 10^{-31} \\cdot 2{,}0\\cdot 10^6} \\approx 3{,}64\\cdot 10^{-10}\\,\\text{m} \\approx 0{,}36\\,\\text{nm}$$\nChọn **B**."
        },
        {
          id: "vl3-d2-q14",
          question: "Nếu tăng nhiệt độ tuyệt đối của một vật đen tuyệt đối thêm $600\\,\\text{K}$ thì năng suất phát xạ toàn phần của nó tăng lên $16$ lần. Nhiệt độ tuyệt đối ban đầu $T_1$ của vật bằng:",
          options: [
            "$300\\,\\text{K}$.",
            "$600\\,\\text{K}$.",
            "$1200\\,\\text{K}$.",
            "$400\\,\\text{K}$."
          ],
          answerIndex: 1,
          solution: "Theo định luật Stefan–Boltzmann $R_T = \\sigma T^4$:\n$$\\dfrac{R_{T_2}}{R_{T_1}} = \\left(\\dfrac{T_1 + 600}{T_1}\\right)^4 = 16 \\Rightarrow \\dfrac{T_1 + 600}{T_1} = 2 \\Rightarrow T_1 = 600\\,\\text{K}$$\nChọn **B**."
        },
        {
          id: "vl3-d2-q15",
          question: "Một hạt vi mô ở trong giếng thế một chiều thành cao vô hạn có năng lượng trạng thái cơ bản là $E_1$. Để chuyển từ trạng thái $n = 1$ lên trạng thái $n = 3$, hạt cần hấp thụ năng lượng bằng:",
          options: [
            "$2E_1$.",
            "$3E_1$.",
            "$8E_1$.",
            "$9E_1$."
          ],
          answerIndex: 2,
          solution: "Với giếng thế 1D thành cao vô hạn, $E_n = n^2 E_1$. Do đó:\n$$\\Delta E = E_3 - E_1 = (3^2 - 1^2)E_1 = (9 - 1)E_1 = 8E_1$$\nChọn **C**."
        },
        {
          id: "vl3-d2-tl1",
          type: "essay",
          label: "Bài 1",
          question: "**a)** Phát biểu hai tiên đề của thuyết tương đối hẹp Einstein. Viết công thức dãn thời gian tương đối tính và giải thích ý nghĩa các đại lượng.\n\n**b)** Một electron bị giam trong giếng thế một chiều thành cao vô hạn có bề rộng $L = 1{,}0\\cdot 10^{-9}\\,\\text{m}$. Tính năng lượng hai mức thấp nhất $E_1, E_2$ (theo đơn vị $\\text{eV}$) và bước sóng của phôtôn phát ra khi electron chuyển từ trạng thái $n = 2$ xuống $n = 1$.\n*(Cho $m_e = 9{,}1\\cdot 10^{-31}\\,\\text{kg}$, $h = 6{,}625\\cdot 10^{-34}\\,\\text{J}\\cdot\\text{s}$, $c = 3\\cdot 10^8\\,\\text{m/s}$, $1\\,\\text{eV} = 1{,}6\\cdot 10^{-19}\\,\\text{J}$.)*",
          solution: "**a) Hai tiên đề Einstein & công thức dãn thời gian:**\n- **Tiên đề I (Nguyên lý tương đối):** Mọi định luật vật lý đều có cùng dạng toán học như nhau trong mọi hệ quy chiếu quán tính (mọi hệ quy chiếu quán tính là hoàn toàn tương đương nhau).\n- **Tiên đề II (Nguyên lý bất biến của tốc độ ánh sáng):** Tốc độ ánh sáng trong chân không có cùng giá trị không đổi $c$ trong mọi hệ quy chiếu quán tính, không phụ thuộc vào vận tốc của nguồn sáng hay máy thu.\n- **Công thức dãn thời gian:**\n$$\\Delta t = \\dfrac{\\Delta t_0}{\\sqrt{1 - v^2/c^2}} = \\gamma\\,\\Delta t_0$$\nTrong đó: $\\Delta t_0$ là **khoảng thời gian riêng** đo trong hệ quy chiếu gắn với đồng hồ (nơi hai biến cố xảy ra tại cùng một vị trí); $\\Delta t$ là khoảng thời gian đo trong hệ quy chiếu mà đồng hồ chuyển động với vận tốc $v$; $c = 3\\cdot 10^8\\,\\text{m/s}$ là tốc độ ánh sáng trong chân không.\n\n**b) Electron trong giếng thế một chiều bề rộng $L = 1{,}0\\cdot 10^{-9}\\,\\text{m}$:**\n1. Mức năng lượng cơ bản ($n = 1$):\n$$E_1 = \\dfrac{h^2}{8 m_e L^2} = \\dfrac{(6{,}625\\cdot 10^{-34})^2}{8 \\cdot 9{,}1\\cdot 10^{-31} \\cdot (1{,}0\\cdot 10^{-9})^2} \\approx 6{,}0289\\cdot 10^{-20}\\,\\text{J}$$\nĐổi sang $\\text{eV}$:\n$$E_1 = \\dfrac{6{,}0289\\cdot 10^{-20}}{1{,}6\\cdot 10^{-19}} \\approx 0{,}377\\,\\text{eV}$$\n2. Mức năng lượng thứ hai ($n = 2$):\n$$E_2 = 2^2 E_1 = 4 \\cdot 0{,}3768 \\approx 1{,}507\\,\\text{eV}$$\n3. Bước sóng phôtôn phát ra khi chuyển $n = 2 \\to n = 1$:\n$$\\Delta E = E_2 - E_1 = 3E_1 \\approx 1{,}1304\\,\\text{eV} \\approx 1{,}8087\\cdot 10^{-19}\\,\\text{J}$$\n$$\\lambda = \\dfrac{hc}{\\Delta E} = \\dfrac{6{,}625\\cdot 10^{-34} \\cdot 3\\cdot 10^8}{1{,}8087\\cdot 10^{-19}} \\approx 1{,}099\\cdot 10^{-6}\\,\\text{m} \\approx 1099\\,\\text{nm} \\approx 1{,}10\\,\\mu\\text{m}$$"
        },
        {
          id: "vl3-d2-tl2",
          type: "essay",
          label: "Bài 2",
          question: "**a)** Viết biểu thức định luật Stefan–Boltzmann và định luật dịch chuyển Wien cho vật đen tuyệt đối. Giải thích ý nghĩa và đơn vị các đại lượng trong từng công thức.\n\n**b)** Chiếu chùm sáng đơn sắc bước sóng $\\lambda = 0{,}60\\,\\mu\\text{m}$ vuông góc vào mặt trên một nêm không khí ($n = 1$). Trên mặt nêm, người ta đo được bề rộng của $10$ khoảng vân liên tiếp là $l = 15\\,\\text{mm}$.\n- Tính khoảng vân $i$ và góc nghiêng $\\alpha$ của nêm.\n- Xác định khoảng cách từ vân tối thứ $5$ đến cạnh nêm.",
          solution: "**a) Định luật Stefan–Boltzmann & định luật dịch chuyển Wien:**\n- **Định luật Stefan–Boltzmann:**\n$$R_T = \\sigma T^4$$\nTrong đó: $R_T\\,(\\text{W/m}^2)$ là năng suất phát xạ toàn phần của vật đen tuyệt đối ở nhiệt độ tuyệt đối $T\\,(\\text{K})$; $\\sigma = 5{,}67\\cdot 10^{-8}\\,\\text{W/(m}^2\\cdot\\text{K}^4)$ là hằng số Stefan–Boltzmann.\n- **Định luật dịch chuyển Wien:**\n$$\\lambda_m = \\dfrac{b}{T}$$\nTrong đó: $\\lambda_m\\,(\\text{m})$ là bước sóng ứng với cực đại năng suất phát xạ đơn sắc; $T\\,(\\text{K})$ là nhiệt độ tuyệt đối của vật đen; $b = 2{,}898\\cdot 10^{-3}\\,\\text{m}\\cdot\\text{K}$ là hằng số Wien.\n\n**b) Giao thoa trên nêm không khí:**\n1. **Khoảng vân $i$:**\nĐề cho bề rộng của $10$ khoảng vân là $l = 15\\,\\text{mm}$:\n$$i = \\dfrac{l}{10} = \\dfrac{15}{10} = 1{,}5\\,\\text{mm} = 1{,}5\\cdot 10^{-3}\\,\\text{m}$$\n2. **Góc nghiêng $\\alpha$ của nêm ($n = 1$):**\n$$i = \\dfrac{\\lambda}{2n\\alpha} \\Rightarrow \\alpha = \\dfrac{\\lambda}{2i} = \\dfrac{0{,}60\\cdot 10^{-6}}{2 \\cdot 1{,}5\\cdot 10^{-3}} = 2{,}0\\cdot 10^{-4}\\,\\text{rad}$$\n3. **Khoảng cách từ vân tối thứ $5$ đến cạnh nêm:**\nTại cạnh nêm ($x = 0$, $d = 0$) luôn là vân tối bậc $k = 0$ (vân tối thứ nhất).\n- Nếu tính **kể cả vân tối ở cạnh nêm** (vân tối thứ $1$ là $k = 0$) thì vân tối thứ $5$ ứng với $k = 4$:\n$$x = 4i = 4 \\cdot 1{,}5 = 6{,}0\\,\\text{mm}$$\n- *(Lưu ý quy ước: nếu một số tài liệu không tính vân tối ở cạnh nêm thì vân tối thứ $5$ ứng với $k = 5 \\Rightarrow x = 5i = 7{,}5\\,\\text{mm}$. Khi làm bài thi nên ghi rõ quy ước tính từ cạnh nêm như trên.)*"
        }
      ]
    },

    /* ======================================================================
       MÃ ĐỀ 03 — PH1131 CUỐI KÌ (15 CÂU TN + 2 BÀI TỰ LUẬN)
       ====================================================================== */
    {
      id: "exam-vl3-de03",
      title: "Đề Cuối kì PH1131 — Mã đề 03",
      source: "CLB BK0ST — Đề tham khảo PH1131 (2025–2026)",
      durationMin: 90,
      tag: "Mã đề 03",
      builtin: true,
      questions: [
        {
          id: "vl3-d3-q1",
          question: "Hai nguồn kết hợp là hai nguồn phát ra hai sóng ánh sáng:",
          options: [
            "Có cùng biên độ và truyền theo cùng một phương.",
            "Có cùng phương dao động, cùng tần số và hiệu số pha không đổi theo thời gian.",
            "Có cùng bước sóng nhưng hiệu số pha thay đổi ngẫu nhiên theo thời gian.",
            "Có cường độ sáng như nhau và phân cực vuông góc nhau."
          ],
          answerIndex: 1,
          solution: "Định nghĩa hai nguồn sáng kết hợp: phát ra các sóng ánh sáng có **cùng tần số**, **cùng phương dao động** (của vectơ $\\vec{E}$) và **hiệu số pha không đổi theo thời gian**.\nChọn **B**."
        },
        {
          id: "vl3-d3-q2",
          question: "Chiếu một chùm ánh sáng tự nhiên từ môi trường chiết suất $n_1$ tới mặt phân cách với môi trường chiết suất $n_2$ dưới góc tới Brewster ($\\tan i_B = n_2/n_1$). Tia phản xạ là:",
          options: [
            "Ánh sáng tự nhiên.",
            "Ánh sáng phân cực phẳng (toàn phần).",
            "Ánh sáng phân cực một phần.",
            "Không tồn tại tia phản xạ."
          ],
          answerIndex: 1,
          solution: "Theo **định luật Brewster**, khi góc tới thỏa mãn $\\tan i_B = \\dfrac{n_2}{n_1}$ thì tia phản xạ và tia khúc xạ vuông góc nhau; lúc này tia phản xạ là **ánh sáng phân cực phẳng (toàn phần)** có vectơ $\\vec{E}$ dao động vuông góc với mặt phẳng tới (còn tia khúc xạ là ánh sáng phân cực một phần).\nChọn **B**."
        },
        {
          id: "vl3-d3-q3",
          question: "Trong thí nghiệm vân tròn Newton (khoảng giữa thấu kính và bản thủy tinh là không khí $n = 1$), bán kính cong của mặt cầu lồi là $R = 3{,}0\\,\\text{m}$, ánh sáng đơn sắc chiếu vuông góc có bước sóng $\\lambda = 0{,}60\\,\\mu\\text{m}$. Bán kính vân tối thứ $5$ (không tính vân tối ở tâm) bằng:",
          options: [
            "$1{,}5\\,\\text{mm}$.",
            "$2{,}0\\,\\text{mm}$.",
            "$2{,}5\\,\\text{mm}$.",
            "$3{,}0\\,\\text{mm}$."
          ],
          answerIndex: 3,
          solution: "Bán kính vân tối thứ $k$ (không tính điểm tiếp xúc ở tâm $k = 0$) trong hệ vân tròn Newton với môi trường chiết suất $n$:\n$$r_k = \\sqrt{\\dfrac{k R \\lambda}{n}}$$\nVới $n = 1$, $k = 5$, $R = 3{,}0\\,\\text{m}$, $\\lambda = 0{,}60\\cdot 10^{-6}\\,\\text{m}$:\n$$r_5 = \\sqrt{5 \\cdot 3{,}0 \\cdot 0{,}60\\cdot 10^{-6}} = \\sqrt{9{,}0\\cdot 10^{-6}} = 3{,}0\\cdot 10^{-3}\\,\\text{m} = 3{,}0\\,\\text{mm}$$\nChọn **D**."
        },
        {
          id: "vl3-d3-q4",
          question: "Trong thí nghiệm vân tròn Newton ở trên ($R = 3{,}0\\,\\text{m}$, $\\lambda = 0{,}60\\,\\mu\\text{m}$, trong không khí có $r_5 = 3{,}0\\,\\text{mm}$), người ta đổ đầy một chất lỏng trong suốt chiết suất $n'$ vào khoảng giữa thấu kính và bản thủy tinh thì thấy bán kính vân tối thứ $5$ giảm xuống còn $r'_5 = 2{,}5\\,\\text{mm}$. Chiết suất $n'$ của chất lỏng bằng:",
          options: [
            "$1{,}33$.",
            "$1{,}44$.",
            "$1{,}50$.",
            "$1{,}65$."
          ],
          answerIndex: 1,
          solution: "Khi lấp đầy khoảng trống bằng chất lỏng chiết suất $n'$ (với $n' < n_{\\text{tt}}$), bán kính vân tối thứ $k$ giảm đi $\\sqrt{n'}$ lần:\n$$r'_k = \\dfrac{r_k}{\\sqrt{n'}} \\Rightarrow n' = \\left(\\dfrac{r_5}{r'_5}\\right)^2 = \\left(\\dfrac{3{,}0}{2{,}5}\\right)^2 = (1{,}2)^2 = 1{,}44$$\nChọn **B**."
        },
        {
          id: "vl3-d3-q5",
          question: "Chiếu chùm sáng đơn sắc bước sóng $\\lambda = 0{,}50\\,\\mu\\text{m}$ vuông góc vào một cách tử nhiễu xạ có mật độ $N = 250\\,\\text{vạch/mm}$. Giá trị $\\sin\\theta$ ứng với cực đại chính bậc $2$ ($k = 2$) bằng:",
          options: [
            "$0{,}25$.",
            "$0{,}50$.",
            "$0{,}125$.",
            "$0{,}75$."
          ],
          answerIndex: 0,
          solution: "Chu kỳ cách tử:\n$$d = \\dfrac{1}{N} = \\dfrac{1\\,\\text{mm}}{250} = 4{,}0\\cdot 10^{-3}\\,\\text{mm} = 4{,}0\\,\\mu\\text{m}$$\nĐiều kiện cực đại chính $d\\sin\\theta = k\\lambda$ với $k = 2$:\n$$\\sin\\theta = \\dfrac{2\\lambda}{d} = \\dfrac{2 \\cdot 0{,}50}{4{,}0} = 0{,}25$$\nChọn **A**."
        },
        {
          id: "vl3-d3-q6",
          question: "Chiếu chùm ánh sáng đơn sắc song song vuông góc vào một khe hẹp có bề rộng $b = 1{,}5\\,\\mu\\text{m}$. Cực tiểu nhiễu xạ bậc nhất ($k = 1$) quan sát được dưới góc nhiễu xạ có $\\sin\\theta = \\dfrac{1}{3}$. Bước sóng $\\lambda$ của ánh sáng là:",
          options: [
            "$0{,}40\\,\\mu\\text{m}$.",
            "$0{,}60\\,\\mu\\text{m}$.",
            "$0{,}50\\,\\mu\\text{m}$.",
            "$0{,}75\\,\\mu\\text{m}$."
          ],
          answerIndex: 2,
          solution: "Từ điều kiện cực tiểu nhiễu xạ qua một khe hẹp $b\\sin\\theta = k\\lambda$ với $k = 1$:\n$$\\lambda = b\\sin\\theta = 1{,}5\\,\\mu\\text{m} \\cdot \\dfrac{1}{3} = 0{,}50\\,\\mu\\text{m}$$\nChọn **C**."
        },
        {
          id: "vl3-d3-q7",
          question: "Một hạt chuyển động với vận tốc $v = 0{,}6c$. Tỉ số giữa động năng tương đối tính $K$ và năng lượng nghỉ $m_0 c^2$ của hạt bằng:",
          options: [
            "$0{,}125$.",
            "$0{,}25$.",
            "$0{,}50$.",
            "$1{,}25$."
          ],
          answerIndex: 1,
          solution: "Với $v = 0{,}6c$, hệ số Lorentz:\n$$\\gamma = \\dfrac{1}{\\sqrt{1 - 0{,}6^2}} = \\dfrac{1}{0{,}8} = 1{,}25$$\nTỉ số động năng trên năng lượng nghỉ:\n$$\\dfrac{K}{m_0 c^2} = \\gamma - 1 = 1{,}25 - 1 = 0{,}25$$\nChọn **B**."
        },
        {
          id: "vl3-d3-q8",
          question: "Cho ba kính phân cực lý tưởng $P_1, P_2, P_3$ đặt liên tiếp nhau sao cho quang trục của $P_1$ vuông góc với $P_3$, còn quang trục của $P_2$ hợp với $P_1$ một góc $60^\\circ$. Chiếu ánh sáng tự nhiên cường độ $I_0$ vuông góc vào $P_1$. Cường độ ánh sáng ló ra khỏi $P_3$ bằng:",
          options: [
            "$0{,}125\\,I_0$.",
            "$0{,}0625\\,I_0$.",
            "$0{,}09375\\,I_0$.",
            "Không có ánh sáng truyền qua."
          ],
          answerIndex: 2,
          solution: "1. Sau $P_1$: $I_1 = \\dfrac{1}{2}I_0$.\n2. Góc giữa $P_1$ và $P_2$ là $\\alpha_1 = 60^\\circ$. Sau $P_2$:\n$$I_2 = I_1\\cos^2 60^\\circ = \\dfrac{1}{2}I_0 \\cdot \\dfrac{1}{4} = \\dfrac{1}{8}I_0$$\n3. Vì $P_1 \\perp P_3$ nên góc giữa $P_2$ và $P_3$ là $\\alpha_2 = 90^\\circ - 60^\\circ = 30^\\circ$. Sau $P_3$:\n$$I_3 = I_2\\cos^2 30^\\circ = \\dfrac{1}{8}I_0 \\cdot \\dfrac{3}{4} = \\dfrac{3}{32}I_0 = 0{,}09375\\,I_0$$\nChọn **C**."
        },
        {
          id: "vl3-d3-q9",
          question: "Vật đen tuyệt đối trong lý thuyết bức xạ nhiệt được định nghĩa là vật:",
          options: [
            "Hấp thụ hoàn toàn mọi bức xạ điện từ chiếu tới nó, bất kể bước sóng và nhiệt độ.",
            "Phản xạ hoàn toàn mọi bức xạ điện từ chiếu tới nó.",
            "Không phát ra bất kỳ bức xạ điện từ nào ở mọi nhiệt độ.",
            "Chỉ hấp thụ ánh sáng nhìn thấy và phản xạ tia hồng ngoại."
          ],
          answerIndex: 0,
          solution: "Theo định nghĩa, **vật đen tuyệt đối** có hệ số hấp thụ đơn sắc $a(\\lambda, T) = 1$ với mọi bước sóng $\\lambda$ và mọi nhiệt độ $T$, tức là nó **hấp thụ hoàn toàn mọi bức xạ điện từ chiếu tới nó** (đồng thời ở nhiệt độ $T > 0\\,\\text{K}$, nó cũng là vật phát xạ mạnh nhất).\nChọn **A**."
        },
        {
          id: "vl3-d3-q10",
          question: "Đại lượng $|\\psi(x,y,z)|^2\\,dV$ trong cơ học lượng tử biểu thị:",
          options: [
            "Mật độ khối lượng của hạt trong thể tích $dV$.",
            "Điện tích của hạt chứa trong thể tích $dV$.",
            "Xác suất tìm thấy hạt vi mô trong phần tử thể tích $dV$ lân cận điểm $(x,y,z)$.",
            "Động lượng trung bình của hạt trong thể tích $dV$."
          ],
          answerIndex: 2,
          solution: "Vì $|\\psi(x,y,z)|^2$ là mật độ xác suất, nên tích $dP = |\\psi(x,y,z)|^2\\,dV$ chính là **xác suất tìm thấy hạt vi mô trong phần tử thể tích $dV$** bao quanh tọa độ $(x,y,z)$.\nChọn **C**."
        },
        {
          id: "vl3-d3-q11",
          question: "Chiếu ánh sáng đơn sắc bước sóng $\\lambda = 0{,}40\\,\\mu\\text{m}$ vào bề mặt một kim loại có công thoát $A = 2{,}50\\,\\text{eV}$ (cho $hc = 1240\\,\\text{eV}\\cdot\\text{nm}$). Năng lượng của mỗi phôtôn tới bằng:",
          options: [
            "$3{,}10\\,\\text{eV}$.",
            "$4{,}13\\,\\text{eV}$.",
            "$2{,}50\\,\\text{eV}$.",
            "$1{,}24\\,\\text{eV}$."
          ],
          answerIndex: 0,
          solution: "Đổi $\\lambda = 0{,}40\\,\\mu\\text{m} = 400\\,\\text{nm}$. Năng lượng phôtôn:\n$$\\varepsilon = \\dfrac{hc}{\\lambda} = \\dfrac{1240\\,\\text{eV}\\cdot\\text{nm}}{400\\,\\text{nm}} = 3{,}10\\,\\text{eV}$$\nChọn **A**."
        },
        {
          id: "vl3-d3-q12",
          question: "Chiếu ánh sáng đơn sắc bước sóng $\\lambda = 0{,}40\\,\\mu\\text{m}$ vào bề mặt kim loại có công thoát $A = 2{,}50\\,\\text{eV}$ (cho $hc = 1240\\,\\text{eV}\\cdot\\text{nm}$). Động năng ban đầu cực đại của quang electron bứt ra khỏi kim loại bằng:",
          options: [
            "$1{,}24\\,\\text{eV}$.",
            "$5{,}60\\,\\text{eV}$.",
            "$1{,}60\\,\\text{eV}$.",
            "$0{,}60\\,\\text{eV}$."
          ],
          answerIndex: 3,
          solution: "Áp dụng phương trình Einstein:\n$$K_{\\max} = \\varepsilon - A = 3{,}10 - 2{,}50 = 0{,}60\\,\\text{eV}$$\nChọn **D**."
        },
        {
          id: "vl3-d3-q13",
          question: "Tính bước sóng De Broglie của một electron chuyển động với vận tốc $v = 1{,}0\\cdot 10^7\\,\\text{m/s}$. (Cho $m_e = 9{,}1\\cdot 10^{-31}\\,\\text{kg}$, $h = 6{,}625\\cdot 10^{-34}\\,\\text{J}\\cdot\\text{s}$.)",
          options: [
            "$0{,}073\\,\\text{nm}$.",
            "$0{,}122\\,\\text{nm}$.",
            "$0{,}728\\,\\text{nm}$.",
            "$0{,}364\\,\\text{nm}$."
          ],
          answerIndex: 0,
          solution: "Vì $v/c \\approx 1/30 \\ll 1$, ta dùng công thức phi tương đối tính:\n$$\\lambda = \\dfrac{h}{m_e v} = \\dfrac{6{,}625\\cdot 10^{-34}}{9{,}1\\cdot 10^{-31} \\cdot 1{,}0\\cdot 10^7} \\approx 7{,}28\\cdot 10^{-11}\\,\\text{m} \\approx 0{,}073\\,\\text{nm}$$\nChọn **A**."
        },
        {
          id: "vl3-d3-q14",
          question: "Một hạt trong giếng thế một chiều thành cao vô hạn đang ở trạng thái cơ bản với năng lượng $E_1 = 2{,}0\\,\\text{eV}$. Sau khi hấp thụ một phôtôn có năng lượng $\\varepsilon = 16{,}0\\,\\text{eV}$, hạt chuyển lên trạng thái nào?",
          options: [
            "Trạng thái kích thích thứ $1$ ($n = 2$).",
            "Trạng thái kích thích thứ $2$ ($n = 3$).",
            "Trạng thái kích thích thứ $3$ ($n = 4$).",
            "Trạng thái kích thích thứ $4$ ($n = 5$)."
          ],
          answerIndex: 1,
          solution: "Năng lượng của hạt sau khi hấp thụ phôtôn:\n$$E_n = E_1 + \\varepsilon = 2{,}0 + 16{,}0 = 18{,}0\\,\\text{eV}$$\nVì $E_n = n^2 E_1 \\Rightarrow n^2 = \\dfrac{18{,}0}{2{,}0} = 9 \\Rightarrow n = 3$.\n*(Chú ý bẫy tên gọi: $n = 1$ là trạng thái cơ bản, $n = 2$ là trạng thái kích thích thứ $1$, nên $n = 3$ là **trạng thái kích thích thứ $2$**!)*\nChọn **B**."
        },
        {
          id: "vl3-d3-q15",
          question: "Khi nhiệt độ tuyệt đối của một vật đen tuyệt đối tăng lên gấp $2$ lần thì bước sóng $\\lambda_m$ ứng với cực đại năng suất phát xạ đơn sắc sẽ thay đổi như thế nào?",
          options: [
            "Tăng lên $2$ lần.",
            "Tăng lên $16$ lần.",
            "Giảm đi $16$ lần.",
            "Giảm đi $2$ lần."
          ],
          answerIndex: 3,
          solution: "Theo định luật dịch chuyển Wien $\\lambda_m = \\dfrac{b}{T}$, bước sóng $\\lambda_m$ tỉ lệ nghịch với nhiệt độ tuyệt đối $T$. Khi $T_2 = 2T_1$ thì $\\lambda_{m2} = \\dfrac{\\lambda_{m1}}{2}$, tức **giảm đi $2$ lần**.\nChọn **D**."
        },
        {
          id: "vl3-d3-tl1",
          type: "essay",
          label: "Bài 1",
          question: "**a)** Trình bày giả thuyết lượng tử của Planck. Viết công thức Planck cho năng suất phát xạ đơn sắc của vật đen tuyệt đối.\n\n**b)** Trong thí nghiệm giao thoa khe Young trong không khí, hai khe cách nhau $a = 1{,}5\\,\\text{mm}$, khoảng cách đến màn $D = 2{,}0\\,\\text{m}$, ánh sáng đơn sắc có bước sóng $\\lambda = 0{,}60\\,\\mu\\text{m}$.\n- Tính khoảng vân giao thoa $i$.\n- Đặt ngay sau một khe một bản mỏng trong suốt có chiết suất $n = 1{,}50$ và bề dày $e = 12{,}0\\,\\mu\\text{m}$. Xác định độ dịch chuyển $\\Delta x$ và chiều dịch chuyển của hệ vân trên màn.",
          solution: "**a) Thuyết lượng tử Planck & công thức bức xạ Planck:**\n- **Nội dung giả thuyết Planck (1900):** Các nguyên tử, phân tử phát xạ hay hấp thụ năng lượng bức xạ điện từ **không liên tục** mà thành từng phần riêng biệt, gián đoạn gọi là **lượng tử năng lượng** $\\varepsilon$. Với bức xạ đơn sắc tần số $\\nu$, mỗi lượng tử mang năng lượng:\n$$\\varepsilon = h\\nu = \\dfrac{hc}{\\lambda}$$\ntrong đó $h = 6{,}625\\cdot 10^{-34}\\,\\text{J}\\cdot\\text{s}$ là hằng số Planck.\n- **Công thức Planck cho năng suất phát xạ đơn sắc của vật đen tuyệt đối:**\n  - Theo tần số $\\nu$:\n$$r(\\nu, T) = \\dfrac{2\\pi h \\nu^3}{c^2} \\cdot \\dfrac{1}{e^{h\\nu/(k_B T)} - 1}$$\n  - Hoặc viết theo bước sóng $\\lambda$:\n$$r(\\lambda, T) = \\dfrac{2\\pi h c^2}{\\lambda^5} \\cdot \\dfrac{1}{e^{hc/(\\lambda k_B T)} - 1}$$\n*(với $k_B = 1{,}38\\cdot 10^{-23}\\,\\text{J/K}$ là hằng số Boltzmann).*\n\n**b) Giao thoa khe Young & bản mỏng:**\n1. **Khoảng vân giao thoa $i$:**\n$$i = \\dfrac{\\lambda D}{a} = \\dfrac{0{,}60\\cdot 10^{-6} \\cdot 2{,}0}{1{,}5\\cdot 10^{-3}} = 0{,}80\\cdot 10^{-3}\\,\\text{m} = 0{,}80\\,\\text{mm}$$\n2. **Độ dịch chuyển & chiều dịch chuyển khi đặt bản mỏng:**\n$$\\Delta x = \\dfrac{(n - 1)e D}{a} = \\dfrac{(1{,}50 - 1) \\cdot 12{,}0\\cdot 10^{-6} \\cdot 2{,}0}{1{,}5\\cdot 10^{-3}} = 8{,}0\\cdot 10^{-3}\\,\\text{m} = 8{,}0\\,\\text{mm}$$\n- **Chiều dịch chuyển:** Hệ vân (kể cả vân sáng trung tâm) dịch chuyển đoạn $8{,}0\\,\\text{mm}$ (tức $10$ khoảng vân) **về phía khe có đặt bản mỏng**."
        },
        {
          id: "vl3-d3-tl2",
          type: "essay",
          label: "Bài 2",
          question: "**a)** Nêu hai tiên đề của thuyết tương đối hẹp Einstein. Viết biểu thức khối lượng tương đối tính và động lượng tương đối tính của một hạt có khối lượng nghỉ $m_0$ chuyển động với vận tốc $\\vec{v}$.\n\n**b)** Một electron chuyển động trong giếng thế một chiều thành cao vô hạn có bề rộng $L = 100\\,\\text{pm}$. Tính năng lượng hai mức thấp nhất $E_1, E_2$ (theo $\\text{eV}$) và bước sóng của bức xạ phát ra khi electron chuyển từ mức $n = 2$ về mức $n = 1$.\n*(Cho $m_e = 9{,}1\\cdot 10^{-31}\\,\\text{kg}$, $h = 6{,}625\\cdot 10^{-34}\\,\\text{J}\\cdot\\text{s}$, $c = 3\\cdot 10^8\\,\\text{m/s}$, $1\\,\\text{eV} = 1{,}6\\cdot 10^{-19}\\,\\text{J}$.)*",
          solution: "**a) Tiên đề Einstein, khối lượng & động lượng tương đối tính:**\n- **Tiên đề I (Nguyên lý tương đối):** Các định luật vật lý có cùng dạng như nhau trong mọi hệ quy chiếu quán tính.\n- **Tiên đề II (Bất biến tốc độ ánh sáng):** Tốc độ ánh sáng trong chân không luôn bằng $c$ trong mọi hệ quy chiếu quán tính, không phụ thuộc chuyển động của nguồn sáng hay quan sát viên.\n- **Khối lượng tương đối tính (khối lượng động):**\n$$m = \\dfrac{m_0}{\\sqrt{1 - v^2/c^2}} = \\gamma m_0$$\n- **Động lượng tương đối tính:**\n$$\\vec{p} = m\\vec{v} = \\dfrac{m_0 \\vec{v}}{\\sqrt{1 - v^2/c^2}}$$\n\n**b) Electron trong giếng thế 1D bề rộng $L = 100\\,\\text{pm} = 1{,}0\\cdot 10^{-10}\\,\\text{m}$:**\n1. Mức năng lượng cơ bản ($n = 1$):\n$$E_1 = \\dfrac{h^2}{8 m_e L^2} = \\dfrac{(6{,}625\\cdot 10^{-34})^2}{8 \\cdot 9{,}1\\cdot 10^{-31} \\cdot (1{,}0\\cdot 10^{-10})^2} \\approx 6{,}0289\\cdot 10^{-18}\\,\\text{J}$$\nĐổi sang $\\text{eV}$:\n$$E_1 = \\dfrac{6{,}0289\\cdot 10^{-18}}{1{,}6\\cdot 10^{-19}} \\approx 37{,}68\\,\\text{eV}$$\n2. Mức kích thích đầu tiên ($n = 2$):\n$$E_2 = 4E_1 \\approx 4 \\cdot 37{,}68 = 150{,}72\\,\\text{eV}$$\n3. Bước sóng phôtôn phát ra khi chuyển $n = 2 \\to n = 1$:\n$$\\Delta E = E_2 - E_1 = 3E_1 \\approx 113{,}04\\,\\text{eV} \\approx 1{,}8087\\cdot 10^{-17}\\,\\text{J}$$\n$$\\lambda = \\dfrac{hc}{\\Delta E} = \\dfrac{6{,}625\\cdot 10^{-34} \\cdot 3\\cdot 10^8}{1{,}8087\\cdot 10^{-17}} \\approx 1{,}099\\cdot 10^{-8}\\,\\text{m} \\approx 10{,}99\\,\\text{nm}$$"
        }
      ]
    },

    /* ======================================================================
       MÃ ĐỀ 04 — PH1131 CUỐI KÌ (15 CÂU TN + 2 BÀI TỰ LUẬN)
       ====================================================================== */
    {
      id: "exam-vl3-de04",
      title: "Đề Cuối kì PH1131 — Mã đề 04",
      source: "CLB BK0ST — Đề tham khảo PH1131 (2025–2026)",
      durationMin: 90,
      tag: "Mã đề 04",
      builtin: true,
      questions: [
        {
          id: "vl3-d4-q1",
          question: "Hệ vân giao thoa quan sát được trên bề mặt nêm không khí khi chiếu chùm ánh sáng đơn sắc song song vuông góc vào mặt nêm thuộc loại:",
          options: [
            "Hệ vân giao thoa cùng độ nghiêng.",
            "Hệ vân giao thoa cùng bề dày.",
            "Hệ vân nhiễu xạ Fraunhofer.",
            "Hệ vân tròn đồng tâm."
          ],
          answerIndex: 1,
          solution: "Khi chiếu chùm sáng song song (góc tới không đổi) vào bản mỏng có bề dày thay đổi (như nêm không khí hay lớp không khí tạo vân tròn Newton), mỗi vân giao thoa là quỹ tích các điểm có **cùng bề dày $d$** $\\Rightarrow$ gọi là **vân giao thoa cùng bề dày**.\nChọn **B**."
        },
        {
          id: "vl3-d4-q2",
          question: "Theo định luật Malus $I = I_0\\cos^2\\alpha$, cường độ ánh sáng phân cực phẳng truyền qua kính phân tích đạt giá trị cực đại khi góc $\\alpha$ giữa mặt phẳng dao động của ánh sáng tới và quang trục của kính phân tích bằng:",
          options: [
            "$45^\\circ$.",
            "$90^\\circ$.",
            "$0^\\circ$.",
            "$60^\\circ$."
          ],
          answerIndex: 2,
          solution: "Từ $I = I_0\\cos^2\\alpha$, cường độ $I$ đạt cực đại $I_{\\max} = I_0$ khi $\\cos^2\\alpha = 1 \\Leftrightarrow \\alpha = 0^\\circ$ (hoặc $180^\\circ$).\nChọn **C**."
        },
        {
          id: "vl3-d4-q3",
          question: "Trong thí nghiệm vân tròn Newton trong không khí ($n = 1$), bán kính cong của mặt cầu lồi là $R = 2{,}0\\,\\text{m}$, chiếu ánh sáng đơn sắc bước sóng $\\lambda = 0{,}50\\,\\mu\\text{m}$. Bán kính vân tối thứ $4$ (không tính điểm tiếp xúc ở tâm) bằng:",
          options: [
            "$1{,}0\\,\\text{mm}$.",
            "$2{,}0\\,\\text{mm}$.",
            "$1{,}4\\,\\text{mm}$.",
            "$4{,}0\\,\\text{mm}$."
          ],
          answerIndex: 1,
          solution: "Bán kính vân tối thứ $k$ trong hệ vân tròn Newton ($n = 1$):\n$$r_k = \\sqrt{k R \\lambda}$$\nVới $k = 4$, $R = 2{,}0\\,\\text{m}$, $\\lambda = 0{,}50\\cdot 10^{-6}\\,\\text{m}$:\n$$r_4 = \\sqrt{4 \\cdot 2{,}0 \\cdot 0{,}50\\cdot 10^{-6}} = \\sqrt{4{,}0\\cdot 10^{-6}} = 2{,}0\\cdot 10^{-3}\\,\\text{m} = 2{,}0\\,\\text{mm}$$\nChọn **B**."
        },
        {
          id: "vl3-d4-q4",
          question: "Trong thí nghiệm vân tròn Newton ở trên ($R = 2{,}0\\,\\text{m}$, $\\lambda = 0{,}50\\,\\mu\\text{m}$, trong không khí có $r_4 = 2{,}0\\,\\text{mm}$), bơm chất lỏng trong suốt chiết suất $n'$ lấp đầy khe giữa thấu kính và bản phẳng thì bán kính vân tối thứ $4$ còn $r'_4 = 1{,}6\\,\\text{mm}$. Chiết suất $n'$ của chất lỏng xấp xỉ bằng:",
          options: [
            "$1{,}33$.",
            "$1{,}44$.",
            "$1{,}56$.",
            "$1{,}25$."
          ],
          answerIndex: 2,
          solution: "Do $r'_k = \\dfrac{r_k}{\\sqrt{n'}}$:\n$$n' = \\left(\\dfrac{r_4}{r'_4}\\right)^2 = \\left(\\dfrac{2{,}0}{1{,}6}\\right)^2 = (1{,}25)^2 = 1{,}5625 \\approx 1{,}56$$\nChọn **C**."
        },
        {
          id: "vl3-d4-q5",
          question: "Một hạt không bền có thời gian sống riêng $\\Delta t_0 = 3{,}0\\,\\mu\\text{s}$ chuyển động với vận tốc $v = 0{,}8c$ so với phòng thí nghiệm. Thời gian sống của hạt đo được trong phòng thí nghiệm là:",
          options: [
            "$3{,}0\\,\\mu\\text{s}$.",
            "$1{,}8\\,\\mu\\text{s}$.",
            "$5{,}0\\,\\mu\\text{s}$.",
            "$4{,}0\\,\\mu\\text{s}$."
          ],
          answerIndex: 2,
          solution: "Áp dụng công thức **dãn thời gian tương đối tính**:\n$$\\Delta t = \\dfrac{\\Delta t_0}{\\sqrt{1 - v^2/c^2}} = \\dfrac{3{,}0\\,\\mu\\text{s}}{\\sqrt{1 - 0{,}8^2}} = \\dfrac{3{,}0}{0{,}6} = 5{,}0\\,\\mu\\text{s}$$\nChọn **C**."
        },
        {
          id: "vl3-d4-q6",
          question: "Chiếu vuông góc một chùm ánh sáng đơn sắc vào cách tử nhiễu xạ có mật độ $N = 500\\,\\text{vạch/mm}$. Biết cực đại chính bậc $2$ ($k = 2$) quan sát được dưới góc nhiễu xạ $\\theta = 30^\\circ$. Bước sóng $\\lambda$ của ánh sáng bằng:",
          options: [
            "$0{,}40\\,\\mu\\text{m}$.",
            "$0{,}50\\,\\mu\\text{m}$.",
            "$0{,}60\\,\\mu\\text{m}$.",
            "$0{,}75\\,\\mu\\text{m}$."
          ],
          answerIndex: 1,
          solution: "Chu kỳ cách tử:\n$$d = \\dfrac{1}{N} = \\dfrac{1\\,\\text{mm}}{500} = 2{,}0\\,\\mu\\text{m}$$\nTừ điều kiện cực đại chính $d\\sin\\theta = k\\lambda$ với $k = 2$, $\\theta = 30^\\circ$:\n$$\\lambda = \\dfrac{d\\sin 30^\\circ}{2} = \\dfrac{2{,}0 \\cdot 0{,}5}{2} = 0{,}50\\,\\mu\\text{m}$$\nChọn **B**."
        },
        {
          id: "vl3-d4-q7",
          question: "Đặt ba kính phân cực lý tưởng $P_1, P_2, P_3$ liên tiếp sao cho $P_1 \\perp P_3$, còn quang trục của $P_2$ hợp với $P_1$ góc $45^\\circ$. Chiếu ánh sáng tự nhiên cường độ $I_0$ vuông góc vào $P_1$. Cường độ ánh sáng ló ra khỏi $P_3$ bằng:",
          options: [
            "$0{,}125\\,I_0$.",
            "$0{,}25\\,I_0$.",
            "$0{,}50\\,I_0$.",
            "Không có ánh sáng truyền qua."
          ],
          answerIndex: 0,
          solution: "1. Sau $P_1$: $I_1 = \\dfrac{1}{2}I_0$.\n2. Sau $P_2$ (góc $45^\\circ$): $I_2 = I_1\\cos^2 45^\\circ = \\dfrac{1}{2}I_0 \\cdot \\dfrac{1}{2} = \\dfrac{1}{4}I_0$.\n3. Vì $P_1 \\perp P_3$ nên góc giữa $P_2$ và $P_3$ cũng là $90^\\circ - 45^\\circ = 45^\\circ$. Sau $P_3$:\n$$I_3 = I_2\\cos^2 45^\\circ = \\dfrac{1}{4}I_0 \\cdot \\dfrac{1}{2} = \\dfrac{1}{8}I_0 = 0{,}125\\,I_0$$\nChọn **A**."
        },
        {
          id: "vl3-d4-q8",
          question: "Một hạt tương đối tính chuyển động sao cho động năng của nó bằng $\\dfrac{2}{3}$ năng lượng nghỉ ($K = \\dfrac{2}{3}m_0 c^2$). Vận tốc $v$ của hạt bằng:",
          options: [
            "$0{,}60c$.",
            "$0{,}80c$.",
            "$0{,}75c$.",
            "$0{,}50c$."
          ],
          answerIndex: 1,
          solution: "Từ $K = (\\gamma - 1)m_0 c^2 = \\dfrac{2}{3}m_0 c^2 \\Rightarrow \\gamma = \\dfrac{5}{3}$.\nSuy ra:\n$$\\sqrt{1 - \\dfrac{v^2}{c^2}} = \\dfrac{1}{\\gamma} = \\dfrac{3}{5} \\Rightarrow \\dfrac{v^2}{c^2} = 1 - \\dfrac{9}{25} = \\dfrac{16}{25} \\Rightarrow v = 0{,}80c$$\nChọn **B**."
        },
        {
          id: "vl3-d4-q9",
          question: "Theo thuyết lượng tử ánh sáng của Planck và Einstein, năng lượng của mỗi phôtôn:",
          options: [
            "Tỉ lệ thuận với bước sóng của bức xạ.",
            "Tỉ lệ thuận với cường độ chùm sáng.",
            "Tỉ lệ thuận với tần số của bức xạ điện từ ($\\varepsilon = h\\nu$).",
            "Không phụ thuộc vào tần số mà chỉ phụ thuộc bản chất nguồn sáng."
          ],
          answerIndex: 2,
          solution: "Năng lượng của một phôtôn bức xạ đơn sắc có tần số $\\nu$ (bước sóng $\\lambda$) là:\n$$\\varepsilon = h\\nu = \\dfrac{hc}{\\lambda}$$\nDo đó năng lượng phôtôn **tỉ lệ thuận với tần số $\\nu$** (và tỉ lệ nghịch với bước sóng $\\lambda$).\nChọn **C**."
        },
        {
          id: "vl3-d4-q10",
          question: "Nguyên lý bất định Heisenberg thể hiện giới hạn không thể xác định đồng thời và chính xác của cặp đại lượng vật lý nào sau đây?",
          options: [
            "Khối lượng và điện tích.",
            "Tọa độ $x$ và tọa độ $y$.",
            "Tọa độ và động lượng (theo cùng một phương).",
            "Vận tốc và gia tốc."
          ],
          answerIndex: 2,
          solution: "Hai cặp đại lượng liên hợp cơ bản trong hệ thức bất định Heisenberg là **tọa độ – động lượng** ($\\Delta x\\cdot \\Delta p_x \\ge \\hbar/2$) và **năng lượng – thời gian** ($\\Delta E\\cdot \\Delta t \\ge \\hbar/2$).\nChọn **C**."
        },
        {
          id: "vl3-d4-q11",
          question: "Một vật đen tuyệt đối có diện tích bề mặt $S = 0{,}10\\,\\text{m}^2$ ở nhiệt độ tuyệt đối $T = 1000\\,\\text{K}$. Cho $\\sigma = 5{,}67\\cdot 10^{-8}\\,\\text{W/(m}^2\\cdot\\text{K}^4)$ và $b = 2{,}898\\cdot 10^{-3}\\,\\text{m}\\cdot\\text{K}$. Bước sóng $\\lambda_m$ ứng với cực đại phát xạ của vật là:",
          options: [
            "$1{,}449\\,\\mu\\text{m}$.",
            "$2{,}898\\,\\mu\\text{m}$.",
            "$5{,}796\\,\\mu\\text{m}$.",
            "$0{,}289\\,\\mu\\text{m}$."
          ],
          answerIndex: 1,
          solution: "Áp dụng định luật dịch chuyển Wien:\n$$\\lambda_m = \\dfrac{b}{T} = \\dfrac{2{,}898\\cdot 10^{-3}\\,\\text{m}\\cdot\\text{K}}{1000\\,\\text{K}} = 2{,}898\\cdot 10^{-6}\\,\\text{m} = 2{,}898\\,\\mu\\text{m}$$\nChọn **B**."
        },
        {
          id: "vl3-d4-q12",
          question: "Một vật đen tuyệt đối có diện tích bề mặt $S = 0{,}10\\,\\text{m}^2$ ở nhiệt độ $T = 1000\\,\\text{K}$ (cho $\\sigma = 5{,}67\\cdot 10^{-8}\\,\\text{W/(m}^2\\cdot\\text{K}^4)$). Công suất bức xạ toàn phần $P$ của vật bằng:",
          options: [
            "$5{,}67\\,\\text{kW}$.",
            "$56{,}7\\,\\text{kW}$.",
            "$0{,}567\\,\\text{kW}$.",
            "$567\\,\\text{kW}$."
          ],
          answerIndex: 0,
          solution: "Theo định luật Stefan–Boltzmann, công suất bức xạ toàn phần trên diện tích $S$:\n$$P = S \\cdot R_T = S\\sigma T^4 = 0{,}10 \\cdot 5{,}67\\cdot 10^{-8} \\cdot (10^3)^4 = 5670\\,\\text{W} = 5{,}67\\,\\text{kW}$$\nChọn **A**."
        },
        {
          id: "vl3-d4-q13",
          question: "Bước sóng De Broglie của một electron chuyển động với vận tốc $v = 2{,}0\\cdot 10^6\\,\\text{m/s}$ bằng bao nhiêu? (Cho $m_e = 9{,}1\\cdot 10^{-31}\\,\\text{kg}$, $h = 6{,}625\\cdot 10^{-34}\\,\\text{J}\\cdot\\text{s}$.)",
          options: [
            "$0{,}73\\,\\text{nm}$.",
            "$0{,}36\\,\\text{nm}$.",
            "$0{,}18\\,\\text{nm}$.",
            "$1{,}22\\,\\text{nm}$."
          ],
          answerIndex: 1,
          solution: "Bước sóng De Broglie phi tương đối tính ($v \\ll c$):\n$$\\lambda = \\dfrac{h}{m_e v} = \\dfrac{6{,}625\\cdot 10^{-34}}{9{,}1\\cdot 10^{-31} \\cdot 2{,}0\\cdot 10^6} \\approx 3{,}64\\cdot 10^{-10}\\,\\text{m} \\approx 0{,}36\\,\\text{nm}$$\nChọn **B**."
        },
        {
          id: "vl3-d4-q14",
          question: "Một hạt trong giếng thế một chiều thành cao vô hạn hấp thụ phôtôn bước sóng $\\lambda$ để chuyển từ mức $n = 1$ lên $n = 2$, và hấp thụ phôtôn bước sóng $\\lambda'$ để chuyển từ mức $n = 2$ lên $n = 3$. Tỉ số $\\dfrac{\\lambda'}{\\lambda}$ bằng:",
          options: [
            "$0{,}60$.",
            "$1{,}67$.",
            "$0{,}36$.",
            "$0{,}64$."
          ],
          answerIndex: 0,
          solution: "Vì $E_n = n^2 E_1$ và $\\Delta E = \\dfrac{hc}{\\lambda}$:\n- Chuyển $1 \\to 2$: $\\Delta E_1 = (2^2 - 1^2)E_1 = 3E_1 = \\dfrac{hc}{\\lambda}$.\n- Chuyển $2 \\to 3$: $\\Delta E_2 = (3^2 - 2^2)E_1 = 5E_1 = \\dfrac{hc}{\\lambda'}$.\nLập tỉ số:\n$$\\dfrac{\\lambda'}{\\lambda} = \\dfrac{\\Delta E_1}{\\Delta E_2} = \\dfrac{3E_1}{5E_1} = \\dfrac{3}{5} = 0{,}60$$\nChọn **A**."
        },
        {
          id: "vl3-d4-q15",
          question: "Một electron bị định xứ trong vùng không gian có kích thước $\\Delta x = 0{,}10\\,\\text{nm}$. Dùng hệ thức bất định Heisenberg dạng $\\Delta x \\cdot \\Delta p \\ge \\hbar$ (với $\\hbar = 1{,}055\\cdot 10^{-34}\\,\\text{J}\\cdot\\text{s}$, $m_e = 9{,}1\\cdot 10^{-31}\\,\\text{kg}$), ước lượng động năng tối thiểu của electron (theo $\\text{eV}$):",
          options: [
            "$3{,}8\\,\\text{eV}$.",
            "$1{,}5\\,\\text{eV}$.",
            "$13{,}6\\,\\text{eV}$.",
            "$38\\,\\text{eV}$."
          ],
          answerIndex: 0,
          solution: "Từ hệ thức bất định $\\Delta p_{\\min} \\approx \\dfrac{\\hbar}{\\Delta x}$, động lượng tối thiểu có bậc độ lớn $p_{\\min} \\approx \\Delta p_{\\min} = \\dfrac{\\hbar}{\\Delta x}$.\nĐộng năng tối thiểu của electron:\n$$K_{\\min} = \\dfrac{p_{\\min}^2}{2m_e} = \\dfrac{\\hbar^2}{2m_e (\\Delta x)^2} = \\dfrac{(1{,}055\\cdot 10^{-34})^2}{2 \\cdot 9{,}1\\cdot 10^{-31} \\cdot (1{,}0\\cdot 10^{-10})^2} \\approx 6{,}115\\cdot 10^{-19}\\,\\text{J}$$\nĐổi sang $\\text{eV}$:\n$$K_{\\min} = \\dfrac{6{,}115\\cdot 10^{-19}}{1{,}6\\cdot 10^{-19}} \\approx 3{,}82\\,\\text{eV} \\approx 3{,}8\\,\\text{eV}$$\nChọn **A**."
        },
        {
          id: "vl3-d4-tl1",
          type: "essay",
          label: "Bài 1",
          question: "**a)** Thiết lập biểu thức hiệu quang lộ giữa hai tia phản xạ và điều kiện xác định vị trí các vân tối trong hiện tượng giao thoa trên nêm không khí góc nghiêng $\\alpha$ rất nhỏ (khi chiếu vuông góc ánh sáng đơn sắc bước sóng $\\lambda$).\n\n**b)** Một electron ở trong giếng thế một chiều thành cao vô hạn có bề rộng $a = 0{,}20\\,\\text{nm}$. Tính năng lượng các mức $E_1, E_3$ (theo $\\text{eV}$) và bước sóng của phôtôn phát ra khi electron chuyển từ mức $n = 3$ về mức $n = 1$.\n*(Cho $m_e = 9{,}1\\cdot 10^{-31}\\,\\text{kg}$, $h = 6{,}625\\cdot 10^{-34}\\,\\text{J}\\cdot\\text{s}$, $c = 3\\cdot 10^8\\,\\text{m/s}$, $1\\,\\text{eV} = 1{,}6\\cdot 10^{-19}\\,\\text{J}$.)*",
          solution: "**a) Hiệu quang lộ và vị trí vân tối trên nêm không khí:**\n- Xét điểm trên mặt nêm có bề dày lớp không khí là $d$ (chiết suất $n = 1$), khoảng cách tới cạnh nêm là $x$ với $d = x\\tan\\alpha \\approx x\\alpha$ (vì $\\alpha \\ll 1$).\n- Tia sáng chiếu vuông góc tách thành 2 tia phản xạ: tia $(1)$ phản xạ ở mặt trên của lớp không khí (từ thủy tinh ra không khí: **không mất nửa bước sóng**); tia $(2)$ đi qua lớp không khí hai lần (quãng đường $2d$) và phản xạ ở mặt dưới (từ không khí gặp thủy tinh: **mất nửa bước sóng**, tương đương tăng quang lộ $\\dfrac{\\lambda}{2}$).\n- Hiệu quang lộ giữa hai tia:\n$$\\Delta L = 2nd + \\dfrac{\\lambda}{2} = 2d + \\dfrac{\\lambda}{2}$$\n- Điều kiện cực tiểu giao thoa (vân tối):\n$$\\Delta L = (2k + 1)\\dfrac{\\lambda}{2} \\Rightarrow 2d_k + \\dfrac{\\lambda}{2} = (2k + 1)\\dfrac{\\lambda}{2} \\Rightarrow d_k = k\\dfrac{\\lambda}{2} \\quad (k = 0, 1, 2, \\dots)$$\n- Vị trí vân tối bậc $k$ tính từ cạnh nêm:\n$$x_k = \\dfrac{d_k}{\\alpha} = k\\dfrac{\\lambda}{2\\alpha} = k i \\qquad \\left(\\text{khoảng vân } i = \\dfrac{\\lambda}{2\\alpha}\\right)$$\n\n**b) Electron trong giếng thế 1D bề rộng $a = 0{,}20\\,\\text{nm} = 2{,}0\\cdot 10^{-10}\\,\\text{m}$:**\n1. Mức năng lượng cơ bản ($n = 1$):\n$$E_1 = \\dfrac{h^2}{8 m_e a^2} = \\dfrac{(6{,}625\\cdot 10^{-34})^2}{8 \\cdot 9{,}1\\cdot 10^{-31} \\cdot (2{,}0\\cdot 10^{-10})^2} \\approx 1{,}5072\\cdot 10^{-18}\\,\\text{J} \\approx 9{,}42\\,\\text{eV}$$\n2. Mức năng lượng thứ ba ($n = 3$):\n$$E_3 = 3^2 E_1 = 9 \\cdot 9{,}42 \\approx 84{,}78\\,\\text{eV}$$\n3. Bước sóng phôtôn phát ra khi chuyển $n = 3 \\to n = 1$:\n$$\\Delta E = E_3 - E_1 = 8E_1 \\approx 75{,}36\\,\\text{eV} \\approx 1{,}2058\\cdot 10^{-17}\\,\\text{J}$$\n$$\\lambda = \\dfrac{hc}{\\Delta E} = \\dfrac{6{,}625\\cdot 10^{-34} \\cdot 3\\cdot 10^8}{1{,}2058\\cdot 10^{-17}} \\approx 1{,}648\\cdot 10^{-8}\\,\\text{m} = 16{,}48\\,\\text{nm}$$"
        },
        {
          id: "vl3-d4-tl2",
          type: "essay",
          label: "Bài 2",
          question: "**a)** Viết phương trình Schrödinger cho trạng thái dừng của hạt vi mô chuyển động trong trường thế $U(x,y,z)$. Nêu ý nghĩa của hàm sóng $\\psi$ và các điều kiện tiêu chuẩn của hàm sóng.\n\n**b)** Trong thí nghiệm giao thoa khe Young trong không khí: $a = 1{,}0\\,\\text{mm}$, $D = 2{,}0\\,\\text{m}$, $\\lambda = 0{,}50\\,\\mu\\text{m}$.\n- Tính khoảng vân $i$.\n- Đặt sau một khe một bản mặt song song chiết suất $n = 1{,}50$ thì hệ vân dịch chuyển đoạn $\\Delta x = 5{,}0\\,\\text{mm}$. Tính bề dày $e$ của bản.\n- Nếu bề rộng vùng giao thoa trên màn là $L = 20\\,\\text{mm}$ (đối xứng qua tâm màn $O$ ban đầu) thì sau khi đặt bản mỏng, số vân sáng quan sát được trên màn là bao nhiêu?",
          solution: "**a) Phương trình Schrödinger dừng & điều kiện hàm sóng:**\n- **Phương trình Schrödinger cho trạng thái dừng:**\n$$\\Delta \\psi + \\dfrac{2m}{\\hbar^2}\\left[E - U(x,y,z)\\right]\\psi = 0 \\quad \\Longleftrightarrow \\quad -\\dfrac{\\hbar^2}{2m}\\nabla^2\\psi + U\\psi = E\\psi$$\n*(với $\\Delta = \\nabla^2 = \\dfrac{\\partial^2}{\\partial x^2} + \\dfrac{\\partial^2}{\\partial y^2} + \\dfrac{\\partial^2}{\\partial z^2}$ là toán tử Laplace, $E$ là năng lượng toàn phần, $U$ là thế năng).* \n- **Ý nghĩa vật lý:** Bản thân $\\psi$ không có ý nghĩa đo trực tiếp, nhưng $|\\psi(x,y,z)|^2$ là **mật độ xác suất** tìm thấy hạt tại vị trí $(x,y,z)$.\n- **Các điều kiện tiêu chuẩn của hàm sóng $\\psi$:**\n  1. **Hữu hạn** tại mọi điểm trong không gian.\n  2. **Đơn trị** tại mỗi điểm.\n  3. **Liên tục** cùng với đạo hàm bậc nhất của nó.\n  4. Thỏa mãn **điều kiện chuẩn hóa**: $\\displaystyle\\int_{\\text{toàn không gian}} |\\psi|^2\\,dV = 1$.\n\n**b) Giao thoa khe Young & đếm số vân sáng:**\n1. **Khoảng vân giao thoa $i$:**\n$$i = \\dfrac{\\lambda D}{a} = \\dfrac{0{,}50\\cdot 10^{-6} \\cdot 2{,}0}{1{,}0\\cdot 10^{-3}} = 1{,}0\\cdot 10^{-3}\\,\\text{m} = 1{,}0\\,\\text{mm}$$\n2. **Bề dày $e$ của bản mỏng:**\n$$\\Delta x = \\dfrac{(n - 1)e D}{a} \\Rightarrow e = \\dfrac{\\Delta x \\cdot a}{(n - 1)D} = \\dfrac{5{,}0\\cdot 10^{-3} \\cdot 1{,}0\\cdot 10^{-3}}{(1{,}50 - 1) \\cdot 2{,}0} = 5{,}0\\cdot 10^{-6}\\,\\text{m} = 5{,}0\\,\\mu\\text{m}$$\n3. **Số vân sáng trên vùng rộng $L = 20\\,\\text{mm}$ (từ $x = -10\\,\\text{mm}$ đến $x = +10\\,\\text{mm}$):**\nSau khi đặt bản mỏng, tọa độ vân sáng bậc $k$ bị dịch đi $+5{,}0\\,\\text{mm}$:\n$$x_k = k i + \\Delta x = k\\cdot 1{,}0 + 5{,}0 \\quad (\\text{mm})$$\nĐiều kiện vân sáng nằm trên màn:\n$$-10 \\le k + 5 \\le 10 \\iff -15 \\le k \\le 5$$\nVì $k \\in \\mathbb{Z}$, số giá trị nguyên của $k$ là:\n$$N_{\\text{sáng}} = 5 - (-15) + 1 = 21\\,\\text{vân sáng}$$"
        }
      ]
    }
  ];
})(window);
