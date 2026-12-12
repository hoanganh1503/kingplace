/**
 * Kingplace — Collected Exam Sets Dataset (Đề sưu tầm)
 * Toàn bộ 67 câu trắc nghiệm Vật lý đại cương 2 (Trần Thiên Đức – Lê Hải Thanh)
 * kèm lời giải chi tiết từng bước bằng LaTeX / KaTeX.
 */
(function (global) {
  "use strict";

  window.COLLECTED_EXAMS_SEED = {
    "vat-ly-dai-cuong-2": [
      /* ==================================================================
         ĐỀ 1: CHƯƠNG 1 — ĐIỆN TRƯỜNG TĨNH (6 CÂU)
         ================================================================== */
      {
        id: "exam-vl2-ch1",
        title: "Chuyên đề 1: Điện trường tĩnh",
        source: "Trần Thiên Đức – Lê Hải Thanh",
        durationMin: 15,
        tag: "Điện trường tĩnh",
        builtin: true,
        questions: [
          {
            id: "e1-q1",
            question: "Hai quả cầu nhỏ giống nhau tích điện, điện tích tương ứng là $q_1; q_2$ đặt trong không khí. Khi khoảng cách giữa chúng là $r_1 = 4\\,\\text{cm}$ thì chúng hút nhau với lực $F_1 = 27\\cdot 10^{-3}\\,\\text{N}$. Cho hai quả cầu tiếp xúc với nhau rồi tách chúng ra đến khoảng cách $r_2 = 3\\,\\text{cm}$ thì chúng đẩy nhau với lực $F_2 = 10^{-3}\\,\\text{N}$. Biết $k = 9\\cdot 10^9\\,\\text{Nm}^2/\\text{C}^2$; $\\varepsilon = 1$. Điện tích của các quả cầu lúc đầu là:",
            options: [
              "$q_1 = \\pm 8\\cdot 10^{-8}\\,\\text{C};\\; q_2 = \\mp 6\\cdot 10^{-8}\\,\\text{C}$.",
              "$q_1 = \\pm 6\\cdot 10^{-8}\\,\\text{C};\\; q_2 = \\pm 8\\cdot 10^{-8}\\,\\text{C}$.",
              "$q_1 = 8\\cdot 10^{-8}\\,\\text{C};\\; q_2 = 6\\cdot 10^{-8}\\,\\text{C}$.",
              "$q_1 = 6\\cdot 10^{-8}\\,\\text{C};\\; q_2 = 8\\cdot 10^{-8}\\,\\text{C}$."
            ],
            answerIndex: 0,
            solution: "1. Ban đầu hai quả cầu hút nhau nên $q_1 q_2 < 0$:\n$$|q_1 q_2| = \\dfrac{F_1 r_1^2}{k} = \\dfrac{27\\cdot 10^{-3}\\cdot (0{,}04)^2}{9\\cdot 10^9} = 4{,}8\\cdot 10^{-15}\\,\\text{C}^2$$\n2. Sau khi tiếp xúc, điện tích mỗi quả cầu là $q' = \\dfrac{q_1 + q_2}{2}$. Ta có:\n$$|q'| = \\sqrt{\\dfrac{F_2 r_2^2}{k}} = \\sqrt{\\dfrac{10^{-3}\\cdot (0{,}03)^2}{9\\cdot 10^9}} = 10^{-8}\\,\\text{C} \\Rightarrow |q_1 + q_2| = 2\\cdot 10^{-8}\\,\\text{C}$$\n3. Do $q_1, q_2$ trái dấu nên $|q_1| - |q_2| = \\pm 2\\cdot 10^{-8}\\,\\text{C}$ và $|q_1|\\cdot|q_2| = 4{,}8\\cdot 10^{-15}$. Giải hệ thu được cặp độ lớn $8\\cdot 10^{-8}\\,\\text{C}$ và $6\\cdot 10^{-8}\\,\\text{C}$ trái dấu.\n*(Lưu ý: bản in gốc đánh nhầm số mũ ở câu A là $10^{-6}$ thay vì $10^{-8}$; chỉ có câu A thể hiện đúng hai điện tích trái dấu $\\pm, \\mp$).* Chọn **A**."
          },
          {
            id: "e1-q2",
            question: "Một thanh mảnh mang điện tích $q = 2\\cdot 10^{-7}\\,\\text{C}$, được phân bố đều trên thanh. Gọi $E$ là giá trị cường độ điện trường tại một điểm cách đều hai đầu thanh một khoảng $R = 315\\,\\text{cm}$ và cách trung điểm của thanh khoảng $h = 10\\,\\text{cm}$. $E$ bằng (cho hằng số điện $\\varepsilon_0 = 1/(4\\pi\\cdot 9\\cdot 10^9)\\,\\text{C}^2/\\text{Nm}^2$):",
            options: [
              "$6{,}094\\cdot 10^3\\,\\text{V/m}$.",
              "$5{,}904\\cdot 10^3\\,\\text{V/m}$.",
              "$5{,}144\\cdot 10^3\\,\\text{V/m}$.",
              "$5{,}714\\cdot 10^3\\,\\text{V/m}$."
            ],
            answerIndex: 3,
            solution: "Với thanh mảnh chiều dài $L$ mang điện đều $\\lambda = \\dfrac{q}{L}$, điểm xét nằm trên đường trung trực cách thanh đoạn $h$ và cách hai đầu thanh đoạn $R$:\n$$E = \\dfrac{2k\\lambda}{h}\\sin\\alpha = \\dfrac{2k(q/L)}{h} \\cdot \\dfrac{L/2}{R} = \\dfrac{k q}{h R}$$\nThay số ($k = 9\\cdot 10^9$, $q = 2\\cdot 10^{-7}\\,\\text{C}$, $h = 0{,}1\\,\\text{m}$, $R = 3{,}15\\,\\text{m}$):\n$$E = \\dfrac{9\\cdot 10^9 \\cdot 2\\cdot 10^{-7}}{0{,}1 \\cdot 3{,}15} = 5714{,}3\\,\\text{V/m} = 5{,}714\\cdot 10^3\\,\\text{V/m}$$\nChọn **D**."
          },
          {
            id: "e1-q3",
            question: "Hai điện tích điểm $q_1 = -q_2 = 4\\cdot 10^{-8}\\,\\text{C}$ đặt cách nhau $d = 6\\,\\text{cm}$ trong không khí. Nếu cho điện tích $q_2$ dịch chuyển xa $q_1$ thêm một khoảng $a = 5\\,\\text{cm}$ thì công của lực điện trong dịch chuyển đó là (cho $k = 1/(4\\pi\\varepsilon_0) = 9\\cdot 10^9\\,\\text{Nm}^2/\\text{C}^2$):",
            options: [
              "$-11{,}409\\cdot 10^{-5}\\,\\text{J}$.",
              "$-10{,}909\\cdot 10^{-5}\\,\\text{J}$.",
              "$-9{,}909\\cdot 10^{-5}\\,\\text{J}$.",
              "$-9{,}409\\cdot 10^{-5}\\,\\text{J}$."
            ],
            answerIndex: 1,
            solution: "Khoảng cách ban đầu $r_1 = d = 0{,}06\\,\\text{m}$, khoảng cách sau $r_2 = d + a = 0{,}11\\,\\text{m}$. Công của lực điện trường:\n$$A = q_2(V_1 - V_2) = k q_1 q_2 \\left(\\dfrac{1}{r_1} - \\dfrac{1}{r_2}\\right)$$\nThay số ($q_1 = 4\\cdot 10^{-8}\\,\\text{C}$, $q_2 = -4\\cdot 10^{-8}\\,\\text{C}$):\n$$A = 9\\cdot 10^9 \\cdot (4\\cdot 10^{-8})(-4\\cdot 10^{-8}) \\left(\\dfrac{1}{0{,}06} - \\dfrac{1}{0{,}11}\\right) = -1{,}0909\\cdot 10^{-4}\\,\\text{J} = -10{,}909\\cdot 10^{-5}\\,\\text{J}$$\n(Công âm vì kéo hai điện tích trái dấu ra xa nhau ngược chiều lực hút). Chọn **B**."
          },
          {
            id: "e1-q4",
            question: "Một vòng tròn làm bằng một dây dẫn mảnh bán kính $a = 5\\,\\text{cm}$, mang một điện tích $q$ và được phân bố đều trên dây. Trị số cường độ điện trường tại một điểm trên trục đối xứng của vòng dây và cách tâm vòng dây một khoảng $b = 10\\,\\text{cm}$ là $E = 3{,}22\\cdot 10^4\\,\\text{V/m}$. Hỏi điện tích $q$ bằng giá trị nào dưới đây (cho $\\varepsilon_0 = 1/(4\\pi\\cdot 9\\cdot 10^9)\\,\\text{C}^2/\\text{Nm}^2$):",
            options: [
              "$4{,}62\\cdot 10^{-8}\\,\\text{C}$.",
              "$5{,}57\\cdot 10^{-8}\\,\\text{C}$.",
              "$5\\cdot 10^{-8}\\,\\text{C}$.",
              "$4{,}81\\cdot 10^{-8}\\,\\text{C}$."
            ],
            answerIndex: 2,
            solution: "Cường độ điện trường tại điểm trên trục vòng dây tích điện đều bán kính $a$, cách tâm đoạn $b$:\n$$E = \\dfrac{k q b}{(a^2 + b^2)^{3/2}} \\Rightarrow q = \\dfrac{E (a^2 + b^2)^{3/2}}{k b}$$\nThay số ($a = 0{,}05\\,\\text{m}$, $b = 0{,}1\\,\\text{m}$, $E = 3{,}22\\cdot 10^4\\,\\text{V/m}$, $k = 9\\cdot 10^9$):\n$$q = \\dfrac{3{,}22\\cdot 10^4 \\cdot (0{,}05^2 + 0{,}1^2)^{3/2}}{9\\cdot 10^9 \\cdot 0{,}1} \\approx 5{,}00\\cdot 10^{-8}\\,\\text{C}$$\nChọn **C**."
          },
          {
            id: "e1-q5",
            question: "Tại các đỉnh của tam giác đều $ABC$ cạnh $a$ có 3 điện tích điểm $q$. Cần phải đặt tại tâm tam giác điện tích $q'$ bằng bao nhiêu để toàn hệ ở trạng thái cân bằng lực:",
            options: [
              "$q' = \\sqrt{3}\\,q$.",
              "$q' = -\\dfrac{q}{\\sqrt{3}}$.",
              "$q' = \\dfrac{q}{\\sqrt{3}}$.",
              "$q' = -\\sqrt{3}\\,q$."
            ],
            answerIndex: 1,
            solution: "Do tính đối xứng, $q'$ tại tâm luôn cân bằng. Xét điều kiện cân bằng lực tại một đỉnh (ví dụ đỉnh $A$):\n- Hợp lực đẩy do 2 điện tích tại $B, C$ tác dụng lên $A$ hướng ra ngoài dọc đường trung tuyến:\n$$F_{BC} = 2 \\cdot \\dfrac{k q^2}{a^2}\\cos 30^\\circ = \\sqrt{3}\\,\\dfrac{k q^2}{a^2}$$\n- Khoảng cách từ tâm $O$ tới đỉnh $A$ là $r = \\dfrac{a}{\\sqrt{3}}$. Để cân bằng, $q'$ phải trái dấu với $q$ và hút $A$ với lực:\n$$F_O = \\dfrac{k |q q'|}{r^2} = \\dfrac{3 k |q q'|}{a^2} = F_{BC} = \\sqrt{3}\\,\\dfrac{k q^2}{a^2} \\Rightarrow q' = -\\dfrac{q}{\\sqrt{3}}$$\nChọn **B**."
          },
          {
            id: "e1-q6",
            question: "Hai điện tích điểm $q_1, q_2$ ($q_1 = -4q_2,\\; q_1 < 0$) đặt tại hai điểm $P, Q$ cách nhau một khoảng $l = 12\\,\\text{cm}$ trong không khí. Điểm $M$ có cường độ điện trường bằng $0$ cách $q_1$ là:",
            options: [
              "$23{,}4\\,\\text{cm}$.",
              "$23{,}7\\,\\text{cm}$.",
              "$24\\,\\text{cm}$.",
              "$24{,}9\\,\\text{cm}$."
            ],
            answerIndex: 2,
            solution: "Vì $q_1, q_2$ trái dấu và $|q_1| = 4|q_2| > |q_2|$, điểm $M$ có $\\vec{E} = 0$ phải nằm trên đường thẳng $PQ$, **ngoài đoạn $PQ$** và gần $q_2$ hơn. Gọi $x = PM$, suy ra $QM = x - l$:\n$$E_1 = E_2 \\Rightarrow \\dfrac{|q_1|}{x^2} = \\dfrac{|q_2|}{(x - l)^2} \\Rightarrow \\dfrac{4}{x^2} = \\dfrac{1}{(x - 12)^2}$$\nLấy căn bậc hai ($x > 12$): $\\dfrac{2}{x} = \\dfrac{1}{x - 12} \\Rightarrow 2x - 24 = x \\Rightarrow x = 24\\,\\text{cm}$. Chọn **C**."
          }
        ]
      },

      /* ==================================================================
         ĐỀ 2: CHƯƠNG 2 — VẬT DẪN VÀ TỤ ĐIỆN (10 CÂU)
         ================================================================== */
      {
        id: "exam-vl2-ch2",
        title: "Chuyên đề 2: Vật dẫn và tụ điện",
        source: "Trần Thiên Đức – Lê Hải Thanh",
        durationMin: 20,
        tag: "Vật dẫn & Tụ điện",
        builtin: true,
        questions: [
          {
            id: "e2-q1",
            question: "Một tụ điện phẳng có diện tích bản cực là $S$, khoảng cách giữa hai bản là $d$, giữa hai bản là không khí nối với nguồn hiệu điện thế ngoài không đổi. Người ta đưa vào giữa hai bản cực của tụ điện một tấm kim loại dày $d' < d$. Điện tích của tụ điện sẽ:",
            options: [
              "không đổi.",
              "tăng lên rồi sau đó trở lại giá trị ban đầu.",
              "giảm đi.",
              "tăng lên."
            ],
            answerIndex: 3,
            solution: "Khi đưa tấm kim loại dày $d'$ vào giữa hai bản tụ, bên trong kim loại $\\vec{E} = 0$, khoảng cách không khí hiệu dụng giảm từ $d$ xuống $(d - d')$.\nDo đó điện dung tăng lên:\n$$C' = \\dfrac{\\varepsilon_0 S}{d - d'} > C = \\dfrac{\\varepsilon_0 S}{d}$$\nVì tụ nối với nguồn có $U = \\text{const}$ nên điện tích $Q' = C' U > Q$ sẽ **tăng lên**. Chọn **D**."
          },
          {
            id: "e2-q2",
            question: "Hai quả cầu kim loại 1 và 2 bán kính lần lượt là $R_1 = 4\\,\\text{cm}$ và $R_2 = 9\\,\\text{cm}$, được nối với nhau bằng một sợi dây dẫn điện dài (cùng chất kim loại với hai quả cầu) có điện dung không đáng kể, và được tích một điện lượng là $Q = 13\\cdot 10^{-8}\\,\\text{C}$. Điện tích của quả cầu 1 có giá trị nào sau đây:",
            options: [
              "$1{,}09\\cdot 10^{-8}\\,\\text{C}$.",
              "$3{,}03\\cdot 10^{-8}\\,\\text{C}$.",
              "$2{,}06\\cdot 10^{-8}\\,\\text{C}$.",
              "$4\\cdot 10^{-8}\\,\\text{C}$."
            ],
            answerIndex: 3,
            solution: "Khi nối hai quả cầu ở xa nhau bằng dây dẫn, chúng có cùng điện thế $V_1 = V_2$:\n$$\\dfrac{q_1}{4\\pi\\varepsilon_0 R_1} = \\dfrac{q_2}{4\\pi\\varepsilon_0 R_2} \\Rightarrow \\dfrac{q_1}{R_1} = \\dfrac{q_2}{R_2} = \\dfrac{q_1 + q_2}{R_1 + R_2} = \\dfrac{Q}{R_1 + R_2}$$\nSuy ra:\n$$q_1 = Q\\,\\dfrac{R_1}{R_1 + R_2} = 13\\cdot 10^{-8}\\cdot \\dfrac{4}{4 + 9} = 4\\cdot 10^{-8}\\,\\text{C}$$\nChọn **D**."
          },
          {
            id: "e2-q3",
            question: "Cho một tụ điện trụ, bán kính tiết diện mặt trụ trong và mặt trụ ngoài lần lượt là $R_1 = 1\\,\\text{cm}$ và $R_2 = 2\\,\\text{cm}$, hiệu điện thế giữa hai mặt trụ là $U = 400\\,\\text{V}$. Cường độ điện trường tại điểm cách trục đối xứng của tụ một khoảng $r = 1{,}5\\,\\text{cm}$ có giá trị nào dưới đây:",
            options: [
              "$38{,}472\\,\\text{kV/m}$.",
              "$39{,}462\\,\\text{kV/m}$.",
              "$40{,}452\\,\\text{kV/m}$.",
              "$41{,}442\\,\\text{kV/m}$."
            ],
            answerIndex: 0,
            solution: "Trong lòng tụ điện trụ, $E(r) = \\dfrac{\\lambda}{2\\pi\\varepsilon\\varepsilon_0 r}$ và hiệu điện thế $U = \\dfrac{\\lambda}{2\\pi\\varepsilon\\varepsilon_0}\\ln\\dfrac{R_2}{R_1}$.\nSuy ra biểu thức cường độ điện trường theo $U$:\n$$E = \\dfrac{U}{r\\,\\ln(R_2 / R_1)} = \\dfrac{400}{0{,}015 \\cdot \\ln(2/1)} = 38471{,}9\\,\\text{V/m} \\approx 38{,}472\\,\\text{kV/m}$$\nChọn **A**."
          },
          {
            id: "e2-q4",
            question: "Một tụ điện phẳng, diện tích bản cực $S = 120\\,\\text{cm}^2$, khoảng cách giữa hai bản tụ $d = 0{,}5\\,\\text{cm}$. Giữa hai bản cực là điện môi có hằng số điện môi $\\varepsilon = 2$. Tụ được tích điện đến hiệu điện thế $U = 300\\,\\text{V}$. Nếu nối hai bản tụ với điện trở $R = 100\\,\\Omega$ thành mạch kín thì nhiệt lượng tỏa ra trên điện trở khi tụ phóng hết điện là (cho $\\varepsilon_0 = 8{,}86\\cdot 10^{-12}\\,\\text{C}^2/\\text{Nm}^2$):",
            options: [
              "$1{,}814\\cdot 10^{-6}\\,\\text{J}$.",
              "$1{,}964\\cdot 10^{-6}\\,\\text{J}$.",
              "$1{,}764\\cdot 10^{-6}\\,\\text{J}$.",
              "$1{,}914\\cdot 10^{-6}\\,\\text{J}$."
            ],
            answerIndex: 3,
            solution: "Khi tụ phóng hết điện qua điện trở $R$, toàn bộ năng lượng điện trường của tụ chuyển hóa thành nhiệt lượng trên $R$ (không phụ thuộc giá trị $R$):\n$$Q_{\\text{nhiệt}} = W = \\dfrac{1}{2} C U^2 = \\dfrac{1}{2} \\cdot \\dfrac{\\varepsilon\\varepsilon_0 S}{d} \\cdot U^2$$\nThay số ($S = 120\\cdot 10^{-4}\\,\\text{m}^2$, $d = 5\\cdot 10^{-3}\\,\\text{m}$, $\\varepsilon = 2$, $U = 300\\,\\text{V}$):\n$$Q_{\\text{nhiệt}} = \\dfrac{1}{2} \\cdot \\dfrac{2 \\cdot 8{,}86\\cdot 10^{-12} \\cdot 120\\cdot 10^{-4}}{5\\cdot 10^{-3}} \\cdot 300^2 = 1{,}9138\\cdot 10^{-6}\\,\\text{J} \\approx 1{,}914\\cdot 10^{-6}\\,\\text{J}$$\nChọn **D**."
          },
          {
            id: "e2-q5",
            question: "Một tụ phẳng có diện tích bản tụ là $S = 100\\,\\text{cm}^2$, khoảng cách giữa hai bản tụ là $d = 0{,}5\\,\\text{cm}$, giữa hai bản là không khí. Hai bản tụ được tích điện trái dấu với độ lớn bằng nhau và có hiệu điện thế là $U = 300\\,\\text{V}$. Lực hút tĩnh điện giữa hai bản có giá trị nào dưới đây (cho $\\varepsilon_0 = 8{,}86\\cdot 10^{-12}\\,\\text{C}^2/\\text{Nm}^2$):",
            options: [
              "$2{,}575\\cdot 10^{-4}\\,\\text{N}$.",
              "$1{,}595\\cdot 10^{-4}\\,\\text{N}$.",
              "$0{,}125\\cdot 10^{-4}\\,\\text{N}$.",
              "$1{,}105\\cdot 10^{-4}\\,\\text{N}$."
            ],
            answerIndex: 1,
            solution: "Mỗi bản tụ nằm trong điện trường do bản kia gây ra có cường độ $E_1 = \\dfrac{E}{2} = \\dfrac{U}{2d}$. Lực hút giữa hai bản tụ:\n$$F = q E_1 = \\dfrac{1}{2}\\varepsilon_0 S \\left(\\dfrac{U}{d}\\right)^2$$\nThay số ($S = 10^{-2}\\,\\text{m}^2$, $d = 5\\cdot 10^{-3}\\,\\text{m}$, $U = 300\\,\\text{V}$):\n$$F = \\dfrac{1}{2} \\cdot 8{,}86\\cdot 10^{-12} \\cdot 10^{-2} \\cdot \\left(\\dfrac{300}{5\\cdot 10^{-3}}\\right)^2 = 1{,}5948\\cdot 10^{-4}\\,\\text{N} \\approx 1{,}595\\cdot 10^{-4}\\,\\text{N}$$\nChọn **B**."
          },
          {
            id: "e2-q6",
            question: "Các bản cực của tụ điện phẳng không khí ($\\varepsilon = 1$) diện tích $S$ hút nhau do tích điện trái dấu $q$. Lực này tạo nên một áp suất \"tĩnh điện\". Áp suất này bằng:",
            options: [
              "$\\dfrac{q^2}{\\varepsilon_0 S}$.",
              "$\\dfrac{1}{2}\\dfrac{q^2}{\\varepsilon_0 S^2}$.",
              "$\\dfrac{q^2}{\\varepsilon_0 S^2}$.",
              "$\\dfrac{1}{2}\\dfrac{q^2}{\\varepsilon_0 S}$."
            ],
            answerIndex: 1,
            solution: "Lực hút giữa hai bản tụ là $F = q E_1 = q \\cdot \\dfrac{\\sigma}{2\\varepsilon_0} = \\dfrac{q^2}{2\\varepsilon_0 S}$.\nÁp suất tĩnh điện tác dụng lên mỗi đơn vị diện tích bản cực:\n$$p = \\dfrac{F}{S} = \\dfrac{1}{2}\\dfrac{q^2}{\\varepsilon_0 S^2}$$\nChọn **B**."
          },
          {
            id: "e2-q7",
            question: "Một pin $\\varepsilon$, một tụ điện $C$, một điện kế số không $G$ (số không ở giữa bảng chia độ), một khóa đóng mở $K$ được nối tiếp thành mạch kín. Khi đóng khóa $K$ thì kim điện kế sẽ:",
            options: [
              "Quay một góc rồi trở về số không.",
              "Quay đi quay lại quanh số không.",
              "Quay một góc rồi đứng yên ở đó.",
              "Đứng yên."
            ],
            answerIndex: 0,
            solution: "Ngay khi đóng khóa $K$, xuất hiện dòng điện nạp tức thời chạy vào tụ làm kim điện kế lệch đi một góc. Khi tụ đã nạp đầy ($U_C = \\varepsilon$), dòng điện trong mạch một chiều giảm về $0$ nên kim điện kế quay trở về vị trí số không. Chọn **A**."
          },
          {
            id: "e2-q8",
            question: "Cho một tụ điện cầu có bán kính hai bản là $R_1 = 1{,}2\\,\\text{cm}$ và $R_2 = 3{,}8\\,\\text{cm}$. Cường độ điện trường ở một điểm cách tâm tụ điện một khoảng $r = 3\\,\\text{cm}$ có trị số là $4{,}44\\cdot 10^4\\,\\text{V/m}$. Hỏi hiệu điện thế giữa hai bản của tụ bằng giá trị nào dưới đây:",
            options: [
              "$2289{,}1\\,\\text{V}$.",
              "$2310{,}5\\,\\text{V}$.",
              "$2257\\,\\text{V}$.",
              "$2278{,}4\\,\\text{V}$."
            ],
            answerIndex: 3,
            solution: "Trong khoảng giữa hai bản tụ cầu: $E(r) = \\dfrac{kQ}{r^2} \\Rightarrow kQ = E r^2$.\nHiệu điện thế giữa hai bản tụ cầu:\n$$U = kQ\\left(\\dfrac{1}{R_1} - \\dfrac{1}{R_2}\\right) = E r^2 \\left(\\dfrac{1}{R_1} - \\dfrac{1}{R_2}\\right)$$\nThay số ($r = 0{,}03\\,\\text{m}$, $R_1 = 0{,}012\\,\\text{m}$, $R_2 = 0{,}038\\,\\text{m}$, $E = 4{,}44\\cdot 10^4\\,\\text{V/m}$):\n$$U = 4{,}44\\cdot 10^4 \\cdot (0{,}03)^2 \\left(\\dfrac{1}{0{,}012} - \\dfrac{1}{0{,}038}\\right) = 2278{,}42\\,\\text{V} \\approx 2278{,}4\\,\\text{V}$$\nChọn **D**."
          },
          {
            id: "e2-q9",
            question: "Một tụ điện phẳng không khí được tích điện, điện tích trên bản cực là $Q$. Ngắt tụ khỏi nguồn và đưa khối điện môi có hằng số điện môi $\\varepsilon = 6$ lấp đầy khoảng không gian giữa hai bản cực. Câu nào dưới đây là SAI:",
            options: [
              "Điện tích ở hai bản cực không đổi.",
              "Trị số của vector điện cảm giảm đi 6 lần.",
              "Cường độ điện trường trong tụ điện giảm đi 6 lần.",
              "Hiệu điện thế giữa hai bản cực giảm đi 6 lần."
            ],
            answerIndex: 1,
            solution: "Khi ngắt tụ khỏi nguồn, $Q = \\text{const}$ nên mật độ điện mặt tự do $\\sigma = Q/S$ không đổi.\n- Vector điện cảm $D = \\sigma$ **KHÔNG ĐỔI** (do đó câu B nói giảm đi 6 lần là **SAI**).\n- Cường độ điện trường $E = \\dfrac{D}{\\varepsilon\\varepsilon_0}$ giảm 6 lần $\\Rightarrow$ hiệu điện thế $U = Ed$ giảm 6 lần.\nChọn **B**."
          },
          {
            id: "e2-q10",
            question: "Một tụ có điện dung $C = 0{,}5\\,\\mu\\text{F}$, được tích một điện lượng $Q = 3\\cdot 10^{-8}\\,\\text{C}$. Nối tụ trên với một điện trở thuần $R = 15\\,\\Omega$ thành một mạch kín. Nhiệt lượng tỏa ra trên $R$ khi tụ phóng hết điện là:",
            options: [
              "$8{,}06\\cdot 10^{-10}\\,\\text{J}$.",
              "$8{,}53\\cdot 10^{-10}\\,\\text{J}$.",
              "$9\\cdot 10^{-10}\\,\\text{J}$.",
              "$7{,}59\\cdot 10^{-10}\\,\\text{J}$."
            ],
            answerIndex: 2,
            solution: "Toàn bộ năng lượng điện trường của tụ tỏa nhiệt trên $R$:\n$$Q_{\\text{nhiệt}} = W = \\dfrac{Q^2}{2C} = \\dfrac{(3\\cdot 10^{-8})^2}{2 \\cdot 0{,}5\\cdot 10^{-6}} = 9\\cdot 10^{-10}\\,\\text{J}$$\nChọn **C**."
          }
        ]
      },

      /* ==================================================================
         ĐỀ 3: CHƯƠNG 3 — ĐIỆN MÔI (5 CÂU)
         ================================================================== */
      {
        id: "exam-vl2-ch3",
        title: "Chuyên đề 3: Điện môi",
        source: "Trần Thiên Đức – Lê Hải Thanh",
        durationMin: 12,
        tag: "Điện môi",
        builtin: true,
        questions: [
          {
            id: "e3-q1",
            question: "Một khối điện môi tâm $O$ bán kính $R$ tích điện đều theo thể tích. Một điểm $M$ cách tâm $O$ một khoảng $OM = r$. Kết luận nào sau đây đúng:",
            options: [
              "Cường độ điện trường $E \\sim 1/r$; Hiệu điện thế giữa $O$ và $M$: $U \\sim 1/r^2$ với $r > R$.",
              "Cường độ điện trường $E \\sim r$; Hiệu điện thế giữa $O$ và $M$: $U \\sim r^2$ với $r < R$.",
              "Cường độ điện trường $E = 0$; Hiệu điện thế giữa $O$ và $M$: $U = \\text{const}$ với $r > R$.",
              "Cường độ điện trường $E \\sim \\ln(R/r)$; Hiệu điện thế giữa $O$ và $M$: $U \\sim \\ln(1 + R/r)$ với $r > R$."
            ],
            answerIndex: 1,
            solution: "Áp dụng định lý O-G cho quả cầu tích điện đều mật độ $\\rho$ tại điểm bên trong ($r < R$):\n$$E(r)\\cdot 4\\pi r^2 = \\dfrac{\\rho \\cdot \\frac{4}{3}\\pi r^3}{\\varepsilon\\varepsilon_0} \\Rightarrow E(r) = \\dfrac{\\rho}{3\\varepsilon\\varepsilon_0}\\,r \\sim r$$\nHiệu điện thế giữa tâm $O$ và $M$:\n$$U_{OM} = \\int_0^r E(r)\\,dr = \\dfrac{\\rho}{6\\varepsilon\\varepsilon_0}\\,r^2 \\sim r^2$$\nChọn **B**."
          },
          {
            id: "e3-q2",
            question: "Một tấm điện môi dày $d = 0{,}02\\,\\text{cm}$ có hằng số điện môi $\\varepsilon$, được đặt vào giữa và áp sát vào hai bản của một tụ điện phẳng. Tụ này được tích đến hiệu điện thế $U = 390\\,\\text{V}$. Mật độ điện tích liên kết trên mặt tấm điện môi $\\sigma' = 7{,}09\\cdot 10^{-5}\\,\\text{C/m}^2$. Cho hằng số điện môi $\\varepsilon_0 = 8{,}86\\cdot 10^{-12}\\,\\text{C}^2/\\text{Nm}^2$. Hằng số điện môi $\\varepsilon$ là:",
            options: [
              "$4{,}764$.",
              "$5{,}274$.",
              "$5{,}104$.",
              "$5{,}614$."
            ],
            answerIndex: 2,
            solution: "Mật độ điện tích liên kết trên mặt điện môi:\n$$\\sigma' = P = (\\varepsilon - 1)\\varepsilon_0 E = (\\varepsilon - 1)\\varepsilon_0 \\dfrac{U}{d}$$\nSuy ra:\n$$\\varepsilon = 1 + \\dfrac{\\sigma' d}{\\varepsilon_0 U} = 1 + \\dfrac{7{,}09\\cdot 10^{-5} \\cdot 2\\cdot 10^{-4}}{8{,}86\\cdot 10^{-12} \\cdot 390} = 1 + 4{,}1037 = 5{,}104$$\nChọn **C**."
          },
          {
            id: "e3-q3",
            question: "Một tụ điện phẳng có diện tích bản cực là $S$, khoảng cách hai bản là $d$, giữa hai bản là không khí. Ngắt tụ ra khỏi nguồn và đưa vào giữa hai bản cực của tụ điện một tấm điện môi phẳng độ dày $b$ ($b < d$) hằng số điện môi $\\varepsilon$. Điện dung của tụ điện mới sẽ:",
            options: [
              "không đổi.",
              "tăng lên.",
              "tăng lên rồi giảm đi.",
              "giảm đi."
            ],
            answerIndex: 1,
            solution: "Hệ tương đương hai tụ mắc nối tiếp (phần không khí dày $d - b$ và phần điện môi dày $b$):\n$$C' = \\dfrac{\\varepsilon_0 S}{(d - b) + b/\\varepsilon}$$\nVì $\\varepsilon > 1$ nên $b/\\varepsilon < b \\Rightarrow (d - b) + b/\\varepsilon < d \\Rightarrow C' > C$ (điện dung **tăng lên**). Chọn **B**."
          },
          {
            id: "e3-q4",
            question: "Một quả cầu đồng tính, bán kính $R = 5\\,\\text{cm}$. Tích điện $Q = 2{,}782\\cdot 10^{-6}\\,\\text{C}$ phân bố đều theo thể tích. Cường độ điện trường tại điểm $M$ cách tâm quả cầu một khoảng $r = 2{,}4\\,\\text{cm}$ có giá trị nào dưới đây (cho $k = 1/(4\\pi\\varepsilon_0) = 9\\cdot 10^9\\,\\text{Nm}^2/\\text{C}^2$):",
            options: [
              "$4{,}807\\cdot 10^6\\,\\text{V/m}$.",
              "$4{,}598\\cdot 10^6\\,\\text{V/m}$.",
              "$5{,}098\\cdot 10^6\\,\\text{V/m}$.",
              "$4{,}898\\cdot 10^6\\,\\text{V/m}$."
            ],
            answerIndex: 0,
            solution: "Điểm $M$ nằm bên trong quả cầu tích điện đều ($r < R$), cường độ điện trường (với $\\varepsilon \\approx 1$):\n$$E = \\dfrac{k Q r}{R^3} = \\dfrac{9\\cdot 10^9 \\cdot 2{,}782\\cdot 10^{-6} \\cdot 0{,}024}{(0{,}05)^3} = 4{,}8073\\cdot 10^6\\,\\text{V/m}$$\nChọn **A**."
          },
          {
            id: "e3-q5",
            question: "Hai mặt phẳng song song vô hạn cách nhau một khoảng bằng $12\\,\\text{cm}$ mang điện bằng nhau và trái dấu. Khoảng không gian giữa hai mặt phẳng lấp đầy một chất điện môi có hằng số điện môi bằng $4$. Hiệu điện thế giữa hai mặt phẳng bằng $350\\,\\text{V}$. Hằng số điện $\\varepsilon_0 = 8{,}86\\cdot 10^{-12}\\,\\text{C}^2/\\text{Nm}^2$. Mật độ điện tích liên kết xuất hiện trên mặt điện môi bằng:",
            options: [
              "$7{,}752\\cdot 10^{-8}\\,\\text{C/m}^2$.",
              "$8{,}331\\cdot 10^{-8}\\,\\text{C/m}^2$.",
              "$9{,}489\\cdot 10^{-8}\\,\\text{C/m}^2$.",
              "$6{,}594\\cdot 10^{-8}\\,\\text{C/m}^2$."
            ],
            answerIndex: 0,
            solution: "Mật độ điện tích liên kết xuất hiện trên mặt điện môi:\n$$\\sigma' = (\\varepsilon - 1)\\varepsilon_0 E = (\\varepsilon - 1)\\varepsilon_0 \\dfrac{U}{d}$$\nThay số ($\\varepsilon = 4$, $U = 350\\,\\text{V}$, $d = 0{,}12\\,\\text{m}$):\n$$\\sigma' = (4 - 1) \\cdot 8{,}86\\cdot 10^{-12} \\cdot \\dfrac{350}{0{,}12} = 7{,}7525\\cdot 10^{-8}\\,\\text{C/m}^2$$\nChọn **A**."
          }
        ]
      },

      /* ==================================================================
         ĐỀ 4: CHƯƠNG 4 — TỪ TRƯỜNG (PHẦN 1: CÂU 1 – 16)
         ================================================================== */
      {
        id: "exam-vl2-ch4a",
        title: "Chuyên đề 4A: Từ trường (Câu 1–16)",
        source: "Trần Thiên Đức – Lê Hải Thanh",
        durationMin: 30,
        tag: "Từ trường · P1",
        builtin: true,
        questions: [
          {
            id: "e4-q1",
            question: "Một khung dây dẫn bẹt hình chữ nhật có các cạnh $a = 3\\,\\text{cm}, b = 4\\,\\text{cm}$ gồm $N = 60$ vòng dây. Cường độ dòng điện trong dây dẫn $I = 1\\,\\text{mA}$. Cho $\\mu_0 = 4\\pi\\cdot 10^{-7}\\,\\text{H/m}, \\mu = 1$. Trị số của vector cảm ứng từ tại tâm khung dây có giá trị nào dưới đây:",
            options: [
              "$0{,}22\\cdot 10^{-5}\\,\\text{T}$.",
              "$0{,}24\\cdot 10^{-5}\\,\\text{T}$.",
              "$0{,}2\\cdot 10^{-5}\\,\\text{T}$.",
              "$0{,}14\\cdot 10^{-5}\\,\\text{T}$."
            ],
            answerIndex: 2,
            solution: "Cảm ứng từ tại tâm khung dây hình chữ nhật cạnh $a, b$ gồm $N$ vòng:\n$$B = N \\cdot \\dfrac{2\\mu_0 I}{\\pi}\\cdot \\dfrac{\\sqrt{a^2 + b^2}}{ab}$$\nThay số ($N = 60$, $I = 10^{-3}\\,\\text{A}$, $a = 0{,}03\\,\\text{m}$, $b = 0{,}04\\,\\text{m}$, $\\sqrt{a^2+b^2} = 0{,}05\\,\\text{m}$):\n$$B = 60 \\cdot \\dfrac{2 \\cdot 4\\pi\\cdot 10^{-7} \\cdot 10^{-3}}{\\pi} \\cdot \\dfrac{0{,}05}{0{,}03 \\cdot 0{,}04} = 2\\cdot 10^{-6}\\,\\text{T} = 0{,}2\\cdot 10^{-5}\\,\\text{T}$$\nChọn **C**."
          },
          {
            id: "e4-q2",
            question: "Một dây dẫn được uốn thành hình chữ nhật có các cạnh $a = 10\\,\\text{cm}, b = 16\\,\\text{cm}$, có dòng điện cường độ $I = 9\\,\\text{A}$ chạy qua. Cường độ từ trường tại tâm của khung dây chữ nhật là:",
            options: [
              "$69{,}758\\,\\text{A/m}$.",
              "$67{,}566\\,\\text{A/m}$.",
              "$71{,}948\\,\\text{A/m}$.",
              "$60{,}998\\,\\text{A/m}$."
            ],
            answerIndex: 1,
            solution: "Cường độ từ trường tại tâm khung dây chữ nhật 1 vòng:\n$$H = \\dfrac{2I}{\\pi} \\cdot \\dfrac{\\sqrt{a^2 + b^2}}{ab}$$\nThay số ($I = 9\\,\\text{A}$, $a = 0{,}1\\,\\text{m}$, $b = 0{,}16\\,\\text{m}$):\n$$H = \\dfrac{2 \\cdot 9}{\\pi} \\cdot \\dfrac{\\sqrt{0{,}1^2 + 0{,}16^2}}{0{,}1 \\cdot 0{,}16} = 67{,}566\\,\\text{A/m}$$\nChọn **B**."
          },
          {
            id: "e4-q3",
            question: "Một cuộn dây gồm 5 vòng dây tròn có bán kính $R = 10\\,\\text{cm}$, có dòng điện cường độ $I = 8\\,\\text{A}$ chạy qua. Cảm ứng từ tại một điểm trên trục cách tâm cuộn dây một đoạn $h = 10\\,\\text{cm}$ có giá trị (cho $\\mu_0 = 4\\pi\\cdot 10^{-7}\\,\\text{H/m}$):",
            options: [
              "$8{,}886\\cdot 10^{-5}\\,\\text{T}$.",
              "$8{,}786\\cdot 10^{-5}\\,\\text{T}$.",
              "$8{,}936\\cdot 10^{-5}\\,\\text{T}$.",
              "$8{,}736\\cdot 10^{-5}\\,\\text{T}$."
            ],
            answerIndex: 0,
            solution: "Cảm ứng từ trên trục của cuộn dây tròn $N$ vòng:\n$$B = N\\,\\dfrac{\\mu_0 I R^2}{2(R^2 + h^2)^{3/2}}$$\nThay số ($N = 5$, $I = 8\\,\\text{A}$, $R = h = 0{,}1\\,\\text{m}$):\n$$B = 5 \\cdot \\dfrac{4\\pi\\cdot 10^{-7} \\cdot 8 \\cdot (0{,}1)^2}{2(0{,}01 + 0{,}01)^{3/2}} = 8{,}8858\\cdot 10^{-5}\\,\\text{T} \\approx 8{,}886\\cdot 10^{-5}\\,\\text{T}$$\nChọn **A**."
          },
          {
            id: "e4-q4",
            question: "Một dây dẫn được uốn thành tam giác đều mỗi cạnh $a = 50\\,\\text{cm}$. Trong dây dẫn có dòng điện cường độ $I = 3{,}14\\,\\text{A}$ chạy qua. Cường độ từ trường tại tâm của tam giác đó là:",
            options: [
              "$6{,}085\\,\\text{A/m}$.",
              "$8{,}025\\,\\text{A/m}$.",
              "$7{,}055\\,\\text{A/m}$.",
              "$8{,}995\\,\\text{A/m}$."
            ],
            answerIndex: 3,
            solution: "Khoảng cách từ tâm tam giác đều tới mỗi cạnh là $r = \\dfrac{a}{2\\sqrt{3}}$, góc nhìn mỗi cạnh từ tâm là $120^\\circ$ ($\\theta_1 = 30^\\circ, \\theta_2 = 150^\\circ$):\n$$H = 3 \\cdot \\dfrac{I}{4\\pi r}(\\cos 30^\\circ - \\cos 150^\\circ) = \\dfrac{9I}{2\\pi a}$$\nThay số ($I = 3{,}14\\,\\text{A}$, $a = 0{,}5\\,\\text{m}$):\n$$H = \\dfrac{9 \\cdot 3{,}14}{2\\pi \\cdot 0{,}5} = 8{,}995\\,\\text{A/m}$$\nChọn **D**."
          },
          {
            id: "e4-q5",
            question: "Hai vòng dây dẫn tròn có tâm trùng nhau được đặt sao cho trục đối xứng của chúng vuông góc với nhau. Bán kính các vòng dây $R_1 = 3\\,\\text{cm}$ và $R_2 = 5\\,\\text{cm}$. Cường độ dòng điện chạy trong các vòng dây lần lượt là $I_1 = 4\\,\\text{A}$ và $I_2 = 9\\,\\text{A}$. Cường độ từ trường tại tâm các vòng dây có giá trị bằng:",
            options: [
              "$1{,}21\\cdot 10^2\\,\\text{A/m}$.",
              "$1{,}09\\cdot 10^2\\,\\text{A/m}$.",
              "$1{,}12\\cdot 10^2\\,\\text{A/m}$.",
              "$1{,}06\\cdot 10^2\\,\\text{A/m}$."
            ],
            answerIndex: 2,
            solution: "Vì hai trục đối xứng vuông góc nhau nên $\\vec{H}_1 \\perp \\vec{H}_2$:\n- $H_1 = \\dfrac{I_1}{2R_1} = \\dfrac{4}{2 \\cdot 0{,}03} = 66{,}67\\,\\text{A/m}$\n- $H_2 = \\dfrac{I_2}{2R_2} = \\dfrac{9}{2 \\cdot 0{,}05} = 90\\,\\text{A/m}$\nCường độ từ trường tổng hợp:\n$$H = \\sqrt{H_1^2 + H_2^2} = \\sqrt{66{,}67^2 + 90^2} = 112{,}0\\,\\text{A/m} = 1{,}12\\cdot 10^2\\,\\text{A/m}$$\nChọn **C**."
          },
          {
            id: "e4-q6",
            question: "Cho một vòng dây dẫn tròn bán kính $R = 9\\,\\text{cm}$ có dòng điện cường độ $I = 4\\,\\text{A}$ chạy qua. Cảm ứng từ $B$ tại một điểm trên trục của vòng dây và cách tâm vòng dây một đoạn $h = 10\\,\\text{cm}$ là (hằng số từ $\\mu_0 = 4\\pi\\cdot 10^{-7}\\,\\text{H/m}$):",
            options: [
              "$0{,}642\\cdot 10^{-5}\\,\\text{T}$.",
              "$0{,}836\\cdot 10^{-5}\\,\\text{T}$.",
              "$1{,}127\\cdot 10^{-5}\\,\\text{T}$.",
              "$0{,}739\\cdot 10^{-5}\\,\\text{T}$."
            ],
            answerIndex: 1,
            solution: "Cảm ứng từ trên trục của một vòng dây tròn:\n$$B = \\dfrac{\\mu_0 I R^2}{2(R^2 + h^2)^{3/2}} = \\dfrac{4\\pi\\cdot 10^{-7} \\cdot 4 \\cdot (0{,}09)^2}{2(0{,}09^2 + 0{,}1^2)^{3/2}} = 8{,}360\\cdot 10^{-6}\\,\\text{T} = 0{,}836\\cdot 10^{-5}\\,\\text{T}$$\nChọn **B**."
          },
          {
            id: "e4-q7",
            question: "Một dây dẫn thẳng dài vô hạn có dòng điện cường độ $I = 11\\,\\text{A}$ chạy qua được uốn thành một góc vuông đỉnh góc vuông là $O$. Cường độ từ trường tại một điểm $M$ trên đường phân giác của góc vuông, nằm phía ngoài góc vuông, cách đỉnh góc vuông một đoạn $a = OM = 10\\,\\text{cm}$ có giá trị bằng:",
            options: [
              "$7{,}052\\,\\text{A/m}$.",
              "$6{,}852\\,\\text{A/m}$.",
              "$7{,}852\\,\\text{A/m}$.",
              "$7{,}252\\,\\text{A/m}$."
            ],
            answerIndex: 3,
            solution: "Dây gồm 2 nửa đường thẳng gặp nhau tại $O$. Với $M$ nằm trên phân giác **ngoài** góc vuông, khoảng cách từ $M$ tới mỗi nhánh dây là $r = a\\sin 45^\\circ = \\dfrac{a}{\\sqrt{2}}$.\nGóc hợp với mỗi nửa dây là $\\theta_1 = 135^\\circ$ và $\\theta_2 = 180^\\circ$ (hai nhánh gây ra từ trường cùng chiều):\n$$H = 2 \\cdot \\dfrac{I}{4\\pi r}(\\cos 135^\\circ - \\cos 180^\\circ) = \\dfrac{I(\\sqrt{2} - 1)}{2\\pi a}$$\nThay số ($I = 11\\,\\text{A}$, $a = 0{,}1\\,\\text{m}$):\n$$H = \\dfrac{11(\\sqrt{2} - 1)}{2\\pi \\cdot 0{,}1} = 7{,}252\\,\\text{A/m}$$\nChọn **D**."
          },
          {
            id: "e4-q8",
            question: "Một dây dẫn thẳng dài vô hạn được uốn thành một góc vuông, có dòng điện $I = 20\\,\\text{A}$ chạy qua. Cường độ từ trường tại điểm $M$ nằm trên phân giác của góc vuông và cách đỉnh góc một đoạn $a = 10\\,\\text{cm}$ là:",
            options: [
              "$82{,}76\\,\\text{A/m}$.",
              "$74{,}88\\,\\text{A/m}$.",
              "$76{,}85\\,\\text{A/m}$.",
              "$80{,}79\\,\\text{A/m}$."
            ],
            answerIndex: 2,
            solution: "Với $M$ nằm trên phân giác **trong** góc vuông, $r = \\dfrac{a}{\\sqrt{2}}$, góc $\\theta_1 = 0^\\circ, \\theta_2 = 135^\\circ$, hai nhánh gây ra từ trường cùng chiều:\n$$H = 2 \\cdot \\dfrac{I}{4\\pi r}(\\cos 0^\\circ - \\cos 135^\\circ) = \\dfrac{I(\\sqrt{2} + 1)}{2\\pi a}$$\nThay số ($I = 20\\,\\text{A}$, $a = 0{,}1\\,\\text{m}$):\n$$H = \\dfrac{20(\\sqrt{2} + 1)}{2\\pi \\cdot 0{,}1} = 76{,}847\\,\\text{A/m} \\approx 76{,}85\\,\\text{A/m}$$\nChọn **C**."
          },
          {
            id: "e4-q9",
            question: "Trong một dây dẫn được uốn thành một đa giác đều $n$ cạnh nội tiếp trong vòng tròn bán kính $R$, có một dòng điện cường độ $I$ chạy qua. Cường độ từ trường $H$ tại tâm của đa giác thỏa mãn biểu thức nào sau đây:",
            options: [
              "$H = \\dfrac{nI}{4\\pi R}\\sin\\left(\\dfrac{\\pi}{n}\\right)$.",
              "$H = \\dfrac{nI}{2\\pi R}\\tan\\left(\\dfrac{\\pi}{n}\\right)$.",
              "$H = \\dfrac{nI}{2\\pi R}\\sin\\left(\\dfrac{\\pi}{n}\\right)$.",
              "$H = \\dfrac{nI}{4\\pi R}\\tan\\left(\\dfrac{\\pi}{n}\\right)$."
            ],
            answerIndex: 1,
            solution: "Mỗi cạnh của đa giác đều $n$ cạnh nội tiếp đường tròn bán kính $R$ được nhìn từ tâm dưới góc $\\dfrac{2\\pi}{n}$, cách tâm một khoảng $r = R\\cos\\left(\\dfrac{\\pi}{n}\\right)$.\nCường độ từ trường do 1 cạnh gây ra tại tâm:\n$$H_1 = \\dfrac{I}{4\\pi r}\\cdot 2\\sin\\left(\\dfrac{\\pi}{n}\\right) = \\dfrac{I}{2\\pi R}\\tan\\left(\\dfrac{\\pi}{n}\\right)$$\nTổng cộng $n$ cạnh gây ra từ trường cùng chiều:\n$$H = n H_1 = \\dfrac{nI}{2\\pi R}\\tan\\left(\\dfrac{\\pi}{n}\\right)$$\nChọn **B**."
          },
          {
            id: "e4-q10",
            question: "Một dây dẫn hình trụ đặc dài vô hạn có cường độ dòng điện $I = 11\\,\\text{A}$ chạy qua. Đường kính của dây $d = 2\\,\\text{cm}$. Cường độ từ trường tại một điểm cách trục của dây $r = 0{,}4\\,\\text{cm}$ có giá trị là:",
            options: [
              "$69{,}03\\,\\text{A/m}$.",
              "$70{,}03\\,\\text{A/m}$.",
              "$73{,}03\\,\\text{A/m}$.",
              "$68{,}03\\,\\text{A/m}$."
            ],
            answerIndex: 1,
            solution: "Bán kính dây $R = d/2 = 1\\,\\text{cm}$. Vì $r = 0{,}4\\,\\text{cm} < R$, áp dụng định lý Ampere cho đường tròn bán kính $r$ bên trong dây:\n$$H \\cdot 2\\pi r = I \\cdot \\dfrac{\\pi r^2}{\\pi R^2} \\Rightarrow H = \\dfrac{I r}{2\\pi R^2}$$\nThay số ($I = 11\\,\\text{A}$, $r = 0{,}004\\,\\text{m}$, $R = 0{,}01\\,\\text{m}$):\n$$H = \\dfrac{11 \\cdot 0{,}004}{2\\pi \\cdot (0{,}01)^2} = 70{,}03\\,\\text{A/m}$$\nChọn **B**."
          },
          {
            id: "e4-q11",
            question: "Một vòng dây dẫn tròn bán kính $R = 16\\,\\text{cm}$ nằm trong mặt phẳng thẳng đứng, ở tâm vòng dây ta đặt một kim nam châm nhỏ có thể quay tự do quanh một trục thẳng đứng trên một mặt chia độ. Ban đầu kim nam châm nằm theo phương Nam–Bắc của từ trường Trái Đất, mặt phẳng vòng dây song song với trục kim. Cho dòng điện $I = 5{,}5\\,\\text{A}$ qua dây, kim nam châm quay góc $\\alpha = 45^\\circ$. Cảm ứng từ của Trái Đất tại nơi thí nghiệm nhận giá trị nào dưới đây (cho $\\mu_0 = 4\\pi\\cdot 10^{-7}\\,\\text{H/m}, \\pi = 3{,}14$):",
            options: [
              "$21{,}587\\cdot 10^{-6}\\,\\text{T}$.",
              "$20{,}587\\cdot 10^{-6}\\,\\text{T}$.",
              "$23{,}587\\cdot 10^{-6}\\,\\text{T}$.",
              "$24{,}587\\cdot 10^{-6}\\,\\text{T}$."
            ],
            answerIndex: 0,
            solution: "Vì mặt phẳng vòng dây song song với phương Nam–Bắc nên $\\vec{B}_{\\text{dây}} \\perp \\vec{B}_{\\text{TĐ}}$. Khi kim lệch góc $\\alpha = 45^\\circ$:\n$$\\tan\\alpha = \\dfrac{B_{\\text{dây}}}{B_{\\text{TĐ}}} = 1 \\Rightarrow B_{\\text{TĐ}} = B_{\\text{dây}} = \\dfrac{\\mu_0 I}{2R}$$\nThay số ($\\pi = 3{,}14$, $I = 5{,}5\\,\\text{A}$, $R = 0{,}16\\,\\text{m}$):\n$$B_{\\text{TĐ}} = \\dfrac{4 \\cdot 3{,}14\\cdot 10^{-7} \\cdot 5{,}5}{2 \\cdot 0{,}16} = 21{,}5875\\cdot 10^{-6}\\,\\text{T} \\approx 21{,}587\\cdot 10^{-6}\\,\\text{T}$$\nChọn **A**."
          },
          {
            id: "e4-q12",
            question: "Một dây dẫn thẳng dài vô hạn được uốn thành một góc vuông (hình vẽ). Dòng điện chạy trong dây dẫn có cường độ $I = 13\\,\\text{A}$ chạy qua. Điểm $M$ nằm trên đường phân giác có $OM = 10\\,\\text{cm}$. Cho $\\mu_0 = 4\\pi\\cdot 10^{-7}\\,\\text{H/m}$. Cảm ứng từ tại điểm $M$ do dòng điện gây ra có giá trị bằng:",
            image: "assets/exams/ch4-q12.png",
            options: [
              "$2{,}65\\cdot 10^{-5}\\,\\text{T}$.",
              "$2{,}5\\cdot 10^{-5}\\,\\text{T}$.",
              "$2{,}45\\cdot 10^{-5}\\,\\text{T}$.",
              "$2{,}6\\cdot 10^{-5}\\,\\text{T}$."
            ],
            answerIndex: 3,
            solution: "Dựa vào hình vẽ, $M$ nằm ở góc phần tư thứ IV, cách hai nhánh $Ox$ và $Oy$ cùng khoảng $r = OM\\sin 45^\\circ = \\dfrac{a}{\\sqrt{2}}$:\n- Nhánh $Ox$ (chiều hướng về $O$) gây ra $\\vec{B}_x$ hướng **ra ngoài** mặt phẳng hình vẽ: $B_x = \\dfrac{\\mu_0 I}{4\\pi r}(1 + \\cos 45^\\circ)$.\n- Nhánh $Oy$ (chiều đi lên từ $O$) gây ra $\\vec{B}_y$ hướng **vào trong** mặt phẳng hình vẽ: $B_y = \\dfrac{\\mu_0 I}{4\\pi r}(1 - \\cos 45^\\circ)$.\nVì $\\vec{B}_x$ và $\\vec{B}_y$ ngược chiều nhau:\n$$B = |B_x - B_y| = \\dfrac{\\mu_0 I}{4\\pi (a/\\sqrt{2})} \\cdot \\sqrt{2} = \\dfrac{\\mu_0 I}{2\\pi a} = \\dfrac{4\\pi\\cdot 10^{-7} \\cdot 13}{2\\pi \\cdot 0{,}1} = 2{,}6\\cdot 10^{-5}\\,\\text{T}$$\nChọn **D**."
          },
          {
            id: "e4-q13",
            question: "Trên hình vẽ biểu diễn tiết diện của ba dòng điện thẳng song song dài vô hạn. Cường độ các dòng điện lần lượt bằng $I_1 = I_2 = I,\\; I_3 = 2I$. Biết $AB = BC = 5\\,\\text{cm}$. Trên đoạn $AC$, điểm $M$ có cường độ từ trường tổng hợp bằng không cách $A$ một khoảng bằng:",
            image: "assets/exams/ch4-q13.png",
            options: [
              "$3{,}5\\,\\text{cm}$.",
              "$3{,}3\\,\\text{cm}$.",
              "$3{,}4\\,\\text{cm}$.",
              "$3{,}2\\,\\text{cm}$."
            ],
            answerIndex: 1,
            solution: "Quan sát hình vẽ: $I_1$ ($+$) và $I_2$ ($+$) đi vào mặt phẳng hình vẽ, còn $I_3$ ($\\cdot$) đi ra khỏi mặt phẳng hình vẽ.\nXét điểm $M$ nằm giữa $A$ và $B$ cách $A$ đoạn $x$ ($0 < x < 5\\,\\text{cm}$):\n- $I_1$ và $I_3$ gây ra từ trường cùng chiều (hướng xuống), còn $I_2$ gây ra từ trường ngược chiều (hướng lên).\nĐiều kiện $\\vec{H}_M = 0$:\n$$H_1 + H_3 = H_2 \\Rightarrow \\dfrac{I}{x} + \\dfrac{2I}{10 - x} = \\dfrac{I}{5 - x}$$\nQuy đồng rút gọn:\n$$(5 - x)(10 - x) + 2x(5 - x) = x(10 - x) \\Rightarrow 50 - 15x = 0 \\Rightarrow x = \\dfrac{50}{15} \\approx 3{,}33\\,\\text{cm}$$\nChọn **B**."
          },
          {
            id: "e4-q14",
            question: "Cho một đoạn dây dẫn thẳng $AB$ có dòng điện $I = 8\\,\\text{A}$ chạy qua. Cường độ từ trường tại điểm $M$ nằm trên trung trực của $AB$, cách $AB$ khoảng $r = 7\\,\\text{cm}$ và nhìn $AB$ dưới góc $\\alpha = 60^\\circ$ bằng:",
            image: "assets/exams/ch4-q14.png",
            options: [
              "$9{,}095\\,\\text{A/m}$.",
              "$14{,}405\\,\\text{A/m}$.",
              "$7{,}325\\,\\text{A/m}$.",
              "$12{,}635\\,\\text{A/m}$."
            ],
            answerIndex: 0,
            solution: "Điểm $M$ nằm trên đường trung trực nhìn đoạn dây dưới góc $\\alpha = 60^\\circ$ nên $\\theta_1 = 60^\\circ, \\theta_2 = 120^\\circ$:\n$$H = \\dfrac{I}{2\\pi r}\\sin\\dfrac{\\alpha}{2} = \\dfrac{8}{2\\pi \\cdot 0{,}07}\\sin 30^\\circ = \\dfrac{8}{4\\pi \\cdot 0{,}07} = 9{,}095\\,\\text{A/m}$$\nChọn **A**."
          },
          {
            id: "e4-q15",
            question: "Một ống dây thẳng rất dài, các vòng dây sít nhau, đường kính của dây dẫn là $d = 0{,}9\\,\\text{mm}$. Cường độ dòng điện chạy trong dây dẫn là $I = 0{,}1\\,\\text{A}$. Để có cường độ từ trường trong lòng ống dây là $1000\\,\\text{A/m}$ thì số lớp dây cần quấn là:",
            options: [
              "6 lớp.",
              "7 lớp.",
              "9 lớp.",
              "12 lớp."
            ],
            answerIndex: 2,
            solution: "Với mỗi lớp quấn sát nhau, mật độ vòng dây trên 1 mét chiều dài là $n_1 = \\dfrac{1}{d}$. Nếu quấn $k$ lớp thì $n = \\dfrac{k}{d}$.\nCường độ từ trường trong lòng ống dây thẳng dài:\n$$H = n I = \\dfrac{k I}{d} \\Rightarrow k = \\dfrac{H d}{I} = \\dfrac{1000 \\cdot 0{,}9\\cdot 10^{-3}}{0{,}1} = 9\\,\\text{lớp}$$\nChọn **C**."
          },
          {
            id: "e4-q16",
            question: "Một ống dây hình xuyến có lõi sắt có độ từ thẩm $\\mu_1 = 150$, dòng điện chạy trong ống dây có cường độ $I_1 = 3\\,\\text{A}$. Khi thay bằng lõi sắt có độ từ thẩm $\\mu_2 = 100$, muốn cảm ứng từ trong ống dây có giá trị như cũ thì cường độ dòng điện phải có giá trị bằng:",
            options: [
              "$5{,}1\\,\\text{A}$.",
              "$4{,}3\\,\\text{A}$.",
              "$4{,}1\\,\\text{A}$.",
              "$4{,}5\\,\\text{A}$."
            ],
            answerIndex: 3,
            solution: "Cảm ứng từ trong lòng ống dây hình xuyến là $B = \\mu\\mu_0 n I$. Để $B$ không đổi:\n$$\\mu_1 I_1 = \\mu_2 I_2 \\Rightarrow I_2 = I_1\\,\\dfrac{\\mu_1}{\\mu_2} = 3 \\cdot \\dfrac{150}{100} = 4{,}5\\,\\text{A}$$\nChọn **D**."
          }
        ]
      },

      /* ==================================================================
         ĐỀ 5: CHƯƠNG 4 — TỪ TRƯỜNG (PHẦN 2: CÂU 17 – 31)
         ================================================================== */
      {
        id: "exam-vl2-ch4b",
        title: "Chuyên đề 4B: Từ trường (Câu 17–31)",
        source: "Trần Thiên Đức – Lê Hải Thanh",
        durationMin: 30,
        tag: "Từ trường · P2",
        builtin: true,
        questions: [
          {
            id: "e4-q17",
            question: "Hai vòng dây dẫn tròn (có vỏ cách điện) có tâm trùng nhau và được đặt sao cho trục của chúng vuông góc với nhau. Bán kính mỗi vòng dây bằng $R = 3\\,\\text{cm}$. Dòng điện chạy qua chúng có cường độ $I_1 = I_2 = 6\\,\\text{A}$. Cường độ từ trường tại tâm của chúng là:",
            options: [
              "$135{,}63\\,\\text{A/m}$.",
              "$153\\,\\text{A/m}$.",
              "$124{,}05\\,\\text{A/m}$.",
              "$141{,}42\\,\\text{A/m}$."
            ],
            answerIndex: 3,
            solution: "Mỗi vòng gây ra $H_1 = H_2 = \\dfrac{I}{2R} = \\dfrac{6}{2 \\cdot 0{,}03} = 100\\,\\text{A/m}$.\nDo hai trục vuông góc nhau:\n$$H = \\sqrt{H_1^2 + H_2^2} = 100\\sqrt{2} \\approx 141{,}42\\,\\text{A/m}$$\nChọn **D**."
          },
          {
            id: "e4-q18",
            question: "Một vòng dây dẫn tròn bán kính $R = 2\\,\\text{cm}$ có dòng điện $I = 2\\,\\text{A}$, được đặt sao cho mặt phẳng của vòng dây vuông góc với đường sức của một từ trường đều có cảm ứng từ $B = 0{,}2\\,\\text{T}$. Công phải tốn để quay vòng dây về vị trí song song với đường sức từ là:",
            options: [
              "$18{,}966\\cdot 10^{-4}\\,\\text{J}$.",
              "$11{,}966\\cdot 10^{-4}\\,\\text{J}$.",
              "$5{,}026\\cdot 10^{-4}\\,\\text{J}$.",
              "$25{,}936\\cdot 10^{-4}\\,\\text{J}$."
            ],
            answerIndex: 2,
            solution: "Ban đầu mặt phẳng vòng dây vuông góc $\\vec{B}$ nên $\\Phi_1 = B S = B\\pi R^2$. Lúc sau song song với $\\vec{B}$ nên $\\Phi_2 = 0$.\nCông ngoại lực cần tốn bằng độ lớn công lực từ:\n$$A = I|\\Phi_2 - \\Phi_1| = I B \\pi R^2 = 2 \\cdot 0{,}2 \\cdot \\pi \\cdot (0{,}02)^2 = 5{,}0265\\cdot 10^{-4}\\,\\text{J}$$\nChọn **C**."
          },
          {
            id: "e4-q19",
            question: "Cho một ống dây dẫn thẳng dài, hai đầu dây để ở hiệu điện thế không đổi, trong ống là chân không; năng lượng từ trường trong ống là $L_0 I^2 / 2$. Bây giờ nếu đổ đầy vào trong ống một chất sắt từ (độ từ thẩm $\\mu$) thì năng lượng từ trường thay đổi như thế nào, vì sao:",
            options: [
              "Năng lượng từ trường tăng lên vì từ trường làm cho các nguyên tử sắp xếp có trật tự, làm giảm mức độ chuyển động nhiệt hỗn loạn, tức chuyển một phần năng lượng nhiệt thành năng lượng từ trường.",
              "Năng lượng từ trường không đổi vì năng lượng dòng điện cung cấp không đổi.",
              "Năng lượng từ trường tăng lên $\\mu$ lần vì các mômen từ nguyên tử sắp xếp theo từ trường.",
              "Năng lượng từ trường giảm vì hệ số tự cảm tăng ($L = \\mu L_0$) làm cho trở kháng tăng, do đó $I^2$ giảm."
            ],
            answerIndex: 2,
            solution: "Vì hiệu điện thế một chiều không đổi nên dòng điện xác lập $I = U/R$ không đổi. Khi đưa lõi sắt từ có độ từ thẩm $\\mu$ vào, các mômen từ nguyên tử định hướng theo từ trường làm độ tự cảm tăng lên $L = \\mu L_0$, suy ra:\n$$W_m = \\dfrac{1}{2} L I^2 = \\mu \\left(\\dfrac{1}{2} L_0 I^2\\right)$$\nNăng lượng từ trường tăng lên $\\mu$ lần (phần năng lượng tăng thêm do nguồn điện cung cấp trong quá trình từ hóa). Chọn **C**."
          },
          {
            id: "e4-q20",
            question: "Một vòng dây tròn có đường kính $d = 20\\,\\text{cm}$ được đặt trong một từ trường đều có cảm ứng từ $B = 5\\cdot 10^{-3}\\,\\text{T}$ sao cho pháp tuyến của mặt khung vuông góc với vector cảm ứng từ. Khi cho dòng điện có cường độ $I = 5{,}5\\,\\text{A}$ chạy qua vòng dây thì nó quay đi một góc $90^\\circ$. Công của lực từ làm quay vòng dây có giá trị bằng:",
            options: [
              "$8{,}739\\cdot 10^{-4}\\,\\text{J}$.",
              "$8{,}639\\cdot 10^{-4}\\,\\text{J}$.",
              "$8{,}789\\cdot 10^{-4}\\,\\text{J}$.",
              "$8{,}869\\cdot 10^{-4}\\,\\text{J}$."
            ],
            answerIndex: 1,
            solution: "Bán kính $R = d/2 = 0{,}1\\,\\text{m}$. Ban đầu $\\vec{n} \\perp \\vec{B} \\Rightarrow \\Phi_1 = 0$; sau khi quay $90^\\circ$ về vị trí cân bằng bền $\\Phi_2 = B\\pi R^2$.\nCông của lực từ:\n$$A = I(\\Phi_2 - \\Phi_1) = I B \\pi R^2 = 5{,}5 \\cdot 5\\cdot 10^{-3} \\cdot \\pi \\cdot (0{,}1)^2 = 8{,}6394\\cdot 10^{-4}\\,\\text{J}$$\nChọn **B**."
          },
          {
            id: "e4-q21",
            question: "Hai dây dẫn thẳng dài vô hạn đặt song song cách nhau một khoảng $r$. Dòng điện chạy qua các dây dẫn bằng nhau và cùng chiều. Biết công làm dịch chuyển một mét dài của dây ra xa dây kia tới khoảng cách $2r$ là $A' = 5{,}5\\cdot 10^{-5}\\,\\text{J/m}$. Cường độ dòng điện chạy trong mỗi dây bằng (cho hằng số từ $\\mu_0 = 4\\pi\\cdot 10^{-7}\\,\\text{H/m}$):",
            options: [
              "$14{,}008\\,\\text{A}$.",
              "$21{,}888\\,\\text{A}$.",
              "$23{,}858\\,\\text{A}$.",
              "$19{,}918\\,\\text{A}$."
            ],
            answerIndex: 3,
            solution: "Lực hút trên một mét dài giữa hai dây song song cùng chiều cách nhau đoạn $x$ là $f = \\dfrac{\\mu_0 I^2}{2\\pi x}$.\nCông cần thiết để kéo ra xa từ $r$ đến $2r$:\n$$A' = \\int_r^{2r} \\dfrac{\\mu_0 I^2}{2\\pi x}\\,dx = \\dfrac{\\mu_0 I^2}{2\\pi}\\ln 2 \\Rightarrow I = \\sqrt{\\dfrac{2\\pi A'}{\\mu_0 \\ln 2}}$$\nThay số:\n$$I = \\sqrt{\\dfrac{2\\pi \\cdot 5{,}5\\cdot 10^{-5}}{4\\pi\\cdot 10^{-7} \\cdot \\ln 2}} = 19{,}918\\,\\text{A}$$\nChọn **D**."
          },
          {
            id: "e4-q22",
            question: "Cạnh một dây dẫn thẳng dài trên có dòng điện cường độ $I_1 = 10\\,\\text{A}$ chạy qua người ta đặt một khung dây dẫn hình vuông có dòng điện cường độ $I_2 = 2{,}5\\,\\text{A}$. Khung có thể quay xung quanh một trục song song với dây dẫn và đi qua các điểm giữa của hai cạnh đối diện của khung. Trục quay cách dây dẫn một đoạn $b = 37\\,\\text{mm}$. Mỗi cạnh khung có chiều dài $a = 20\\,\\text{mm}$. Ban đầu khung và dây dẫn thẳng nằm trong cùng một mặt phẳng. Công cần thiết để quay khung $180^\\circ$ xung quanh trục của nó nhận giá trị nào dưới đây (cho $\\mu_0 = 4\\pi\\cdot 10^{-7}\\,\\text{H/m}$):",
            options: [
              "$0{,}809\\cdot 10^{-7}\\,\\text{J}$.",
              "$1{,}009\\cdot 10^{-7}\\,\\text{J}$.",
              "$1{,}109\\cdot 10^{-7}\\,\\text{J}$.",
              "$0{,}909\\cdot 10^{-7}\\,\\text{J}$."
            ],
            answerIndex: 2,
            solution: "Từ thông ban đầu gửi qua khung vuông (hai cạnh song song dây cách dây các đoạn $b - a/2$ và $b + a/2$):\n$$\\Phi_1 = \\int_{b-a/2}^{b+a/2} \\dfrac{\\mu_0 I_1}{2\\pi r}\\,a\\,dr = \\dfrac{\\mu_0 I_1 a}{2\\pi}\\ln\\dfrac{b + a/2}{b - a/2}$$\nKhi quay khung $180^\\circ$, từ thông đổi dấu $\\Phi_2 = -\\Phi_1$, suy ra công cần thiết:\n$$A = I_2|\\Phi_2 - \\Phi_1| = 2 I_2 \\Phi_1 = 2 \\cdot 2{,}5 \\cdot \\dfrac{4\\pi\\cdot 10^{-7} \\cdot 10 \\cdot 0{,}02}{2\\pi} \\ln\\dfrac{37 + 10}{37 - 10} = 1{,}1086\\cdot 10^{-7}\\,\\text{J} \\approx 1{,}109\\cdot 10^{-7}\\,\\text{J}$$\nChọn **C**."
          },
          {
            id: "e4-q23",
            question: "Một ống dây dẫn hình trụ thẳng dài $l = 56\\,\\text{cm}$ (lớn hơn nhiều đường kính ống dây) gồm $N = 500$ vòng dây, có dòng điện một chiều chạy qua. Mật độ năng lượng từ trường trong ống dây là $w = 0{,}1\\,\\text{J/m}^3$. Cường độ dòng điện chạy qua ống dây bằng (cho hằng số từ $\\mu_0 = 4\\pi\\cdot 10^{-7}\\,\\text{H/m}$):",
            options: [
              "$0{,}447\\,\\text{A}$.",
              "$0{,}487\\,\\text{A}$.",
              "$0{,}527\\,\\text{A}$.",
              "$0{,}567\\,\\text{A}$."
            ],
            answerIndex: 0,
            solution: "Mật độ năng lượng từ trường trong ống dây chân không ($\\mu = 1$):\n$$w = \\dfrac{1}{2}\\mu_0 H^2 = \\dfrac{1}{2}\\mu_0 \\left(\\dfrac{NI}{l}\\right)^2 \\Rightarrow I = \\dfrac{l}{N}\\sqrt{\\dfrac{2w}{\\mu_0}}$$\nThay số ($l = 0{,}56\\,\\text{m}$, $N = 500$, $w = 0{,}1\\,\\text{J/m}^3$):\n$$I = \\dfrac{0{,}56}{500}\\sqrt{\\dfrac{2 \\cdot 0{,}1}{4\\pi\\cdot 10^{-7}}} = 0{,}447\\,\\text{A}$$\nChọn **A**."
          },
          {
            id: "e4-q24",
            question: "Một ống dây dẫn thẳng dài được quấn bởi loại dây dẫn có đường kính $d = 6\\,\\text{mm}$. Các vòng dây được quấn sát nhau và chỉ quấn một lớp. Biết rằng khi có dòng $I$ chạy trong ống dây thì mật độ năng lượng từ trường trong ống dây bằng $w = 0{,}1\\,\\text{J/m}^3$. $I$ nhận giá trị nào dưới đây (cho $\\mu_0 = 4\\pi\\cdot 10^{-7}\\,\\text{H/m}$):",
            options: [
              "$2{,}494\\,\\text{A}$.",
              "$2{,}244\\,\\text{A}$.",
              "$2{,}394\\,\\text{A}$.",
              "$2{,}444\\,\\text{A}$."
            ],
            answerIndex: 2,
            solution: "Ống dây quấn 1 lớp sát nhau có $n = \\dfrac{1}{d}$, nên $H = n I = \\dfrac{I}{d}$.\nTừ $w = \\dfrac{1}{2}\\mu_0 H^2$ suy ra:\n$$I = d\\sqrt{\\dfrac{2w}{\\mu_0}} = 0{,}006 \\cdot \\sqrt{\\dfrac{2 \\cdot 0{,}1}{4\\pi\\cdot 10^{-7}}} = 2{,}394\\,\\text{A}$$\nChọn **C**."
          },
          {
            id: "e4-q25",
            question: "Một electron được gia tốc bởi hiệu điện thế $U = 1200\\,\\text{V}$, bay vào từ trường đều có cảm ứng từ $B = 1{,}19\\cdot 10^{-3}\\,\\text{T}$ theo hướng vuông góc với các đường sức từ. Bán kính quỹ đạo của electron là (cho $e = 1{,}6\\cdot 10^{-19}\\,\\text{C}$, khối lượng electron $m = 9{,}1\\cdot 10^{-31}\\,\\text{kg}$):",
            options: [
              "$98{,}179\\cdot 10^{-3}\\,\\text{m}$.",
              "$113{,}72\\cdot 10^{-3}\\,\\text{m}$.",
              "$90{,}409\\cdot 10^{-3}\\,\\text{m}$.",
              "$74{,}869\\cdot 10^{-3}\\,\\text{m}$."
            ],
            answerIndex: 0,
            solution: "Vận tốc electron sau khi được gia tốc bởi hiệu điện thế $U$: $v = \\sqrt{\\dfrac{2eU}{m}}$.\nBán kính quỹ đạo tròn trong từ trường đều:\n$$R = \\dfrac{mv}{eB} = \\dfrac{1}{B}\\sqrt{\\dfrac{2mU}{e}} = \\dfrac{1}{1{,}19\\cdot 10^{-3}}\\sqrt{\\dfrac{2 \\cdot 9{,}1\\cdot 10^{-31} \\cdot 1200}{1{,}6\\cdot 10^{-19}}} = 98{,}179\\cdot 10^{-3}\\,\\text{m}$$\nChọn **A**."
          },
          {
            id: "e4-q26",
            question: "Electron chuyển động trong từ trường đều có cảm ứng từ $B = 2\\cdot 10^{-6}\\,\\text{T}$ theo phương vuông góc với đường cảm ứng từ. Quỹ đạo của electron là đường tròn có bán kính $R = 5\\,\\text{cm}$. Động năng của electron có giá trị là (cho $m_e = 9{,}1\\cdot 10^{-31}\\,\\text{kg}, e = 1{,}6\\cdot 10^{-19}\\,\\text{C}$):",
            options: [
              "$13{,}966\\cdot 10^{-23}\\,\\text{J}$.",
              "$14{,}066\\cdot 10^{-23}\\,\\text{J}$.",
              "$14{,}116\\cdot 10^{-23}\\,\\text{J}$.",
              "$14{,}216\\cdot 10^{-23}\\,\\text{J}$."
            ],
            answerIndex: 1,
            solution: "Từ $R = \\dfrac{m_e v}{eB} \\Rightarrow m_e v = eBR$, động năng của electron:\n$$W_đ = \\dfrac{1}{2} m_e v^2 = \\dfrac{(e B R)^2}{2 m_e} = \\dfrac{(1{,}6\\cdot 10^{-19} \\cdot 2\\cdot 10^{-6} \\cdot 0{,}05)^2}{2 \\cdot 9{,}1\\cdot 10^{-31}} = 14{,}066\\cdot 10^{-23}\\,\\text{J}$$\nChọn **B**."
          },
          {
            id: "e4-q27",
            question: "Một electron bay vào từ trường đều với vận tốc $\\vec{v}$ có phương vuông góc với vector cảm ứng từ $\\vec{B}$. Nhận xét nào sau đây là KHÔNG đúng:",
            options: [
              "Chu kỳ quay của electron trên quỹ đạo tỷ lệ nghịch với vận tốc.",
              "Quỹ đạo của electron trong từ trường là đường tròn.",
              "Bán kính quỹ đạo của electron tỷ lệ thuận với vận tốc.",
              "Chu kỳ quay của electron trên quỹ đạo không phụ thuộc vận tốc."
            ],
            answerIndex: 0,
            solution: "Chu kỳ quay của electron là:\n$$T = \\dfrac{2\\pi R}{v} = \\dfrac{2\\pi m}{e B}$$\nChu kỳ $T$ **không phụ thuộc vào vận tốc $v$** (chỉ phụ thuộc $m, e, B$). Do đó nhận xét A nói $T$ tỷ lệ nghịch với vận tốc là **KHÔNG đúng**. Chọn **A**."
          },
          {
            id: "e4-q28",
            question: "Một điện tử chuyển động với vận tốc bằng $4\\cdot 10^7\\,\\text{m/s}$ vào một từ trường đều có cảm ứng từ bằng $10^{-3}\\,\\text{T}$ theo phương vuông góc với vector cảm ứng từ. Khối lượng của điện tử bằng $9{,}1\\cdot 10^{-31}\\,\\text{kg}$; điện tích của điện tử bằng $1{,}6\\cdot 10^{-19}\\,\\text{C}$. Gia tốc pháp tuyến của điện tử bằng:",
            options: [
              "$7\\cdot 10^{15}\\,\\text{m/s}^2$.",
              "$0$.",
              "$3{,}5\\cdot 10^{15}\\,\\text{m/s}^2$.",
              "$10{,}5\\cdot 10^{15}\\,\\text{m/s}^2$."
            ],
            answerIndex: 0,
            solution: "Lực Lorentz đóng vai trò lực hướng tâm (pháp tuyến) $F_L = e v B = m a_n$:\n$$a_n = \\dfrac{e v B}{m} = \\dfrac{1{,}6\\cdot 10^{-19} \\cdot 4\\cdot 10^7 \\cdot 10^{-3}}{9{,}1\\cdot 10^{-31}} = 7{,}03\\cdot 10^{15}\\,\\text{m/s}^2 \\approx 7\\cdot 10^{15}\\,\\text{m/s}^2$$\nChọn **A**."
          },
          {
            id: "e4-q29",
            question: "Một electron được gia tốc bởi hiệu điện thế $U = 2\\,\\text{kV}$ và bay vào từ trường đều có cảm ứng từ $B = 1{,}3\\cdot 10^{-2}\\,\\text{T}$ theo hướng hợp với từ trường một góc $\\alpha = 30^\\circ$. Quỹ đạo của electron khi đó là một đường đinh ốc. Bước của đường đinh ốc có giá trị (cho $m_e = 9{,}1\\cdot 10^{-31}\\,\\text{kg}; e = 1{,}6\\cdot 10^{-19}\\,\\text{C}$):",
            options: [
              "$7{,}313\\,\\text{cm}$.",
              "$7{,}813\\,\\text{cm}$.",
              "$6{,}813\\,\\text{cm}$.",
              "$6{,}313\\,\\text{cm}$."
            ],
            answerIndex: 3,
            solution: "Vận tốc electron: $v = \\sqrt{\\dfrac{2eU}{m_e}} = \\sqrt{\\dfrac{2 \\cdot 1{,}6\\cdot 10^{-19} \\cdot 2000}{9{,}1\\cdot 10^{-31}}} = 2{,}652\\cdot 10^7\\,\\text{m/s}$.\nChu kỳ quay: $T = \\dfrac{2\\pi m_e}{e B} = \\dfrac{2\\pi \\cdot 9{,}1\\cdot 10^{-31}}{1{,}6\\cdot 10^{-19} \\cdot 1{,}3\\cdot 10^{-2}} = 2{,}749\\cdot 10^{-9}\\,\\text{s}$.\nBước của đường đinh ốc:\n$$h = v\\cos\\alpha \\cdot T = 2{,}652\\cdot 10^7 \\cdot \\cos 30^\\circ \\cdot 2{,}749\\cdot 10^{-9} = 0{,}06313\\,\\text{m} = 6{,}313\\,\\text{cm}$$\nChọn **D**."
          },
          {
            id: "e4-q30",
            question: "Một hạt điện tích $q = 1{,}6\\cdot 10^{-19}\\,\\text{C}$ bay vào trong từ trường đều có cảm ứng từ $B = 1{,}7\\cdot 10^{-3}\\,\\text{T}$ theo hướng vuông góc với các đường sức từ. Khối lượng của hạt điện tích $m = 9{,}1\\cdot 10^{-31}\\,\\text{kg}$. Thời gian bay một vòng là:",
            options: [
              "$1{,}925\\cdot 10^{-8}\\,\\text{s}$.",
              "$2{,}102\\cdot 10^{-8}\\,\\text{s}$.",
              "$2{,}456\\cdot 10^{-8}\\,\\text{s}$.",
              "$1{,}571\\cdot 10^{-8}\\,\\text{s}$."
            ],
            answerIndex: 1,
            solution: "Thời gian bay một vòng chính là chu kỳ quay $T$:\n$$T = \\dfrac{2\\pi m}{q B} = \\dfrac{2\\pi \\cdot 9{,}1\\cdot 10^{-31}}{1{,}6\\cdot 10^{-19} \\cdot 1{,}7\\cdot 10^{-3}} = 2{,}102\\cdot 10^{-8}\\,\\text{s}$$\nChọn **B**."
          },
          {
            id: "e4-q31",
            question: "Điện trường không đổi $E$ hướng theo trục $z$ của hệ tọa độ Đề-các $Oxyz$. Một từ trường đặt dọc theo trục $x$. Điện tích $q > 0$ có khối lượng $m$ bắt đầu chuyển động theo trục $y$ với vận tốc $v$. Bỏ qua lực hút của Trái Đất lên điện tích. Quỹ đạo của điện tích là thẳng khi:",
            options: [
              "$v = EB/m$.",
              "$v = mEB$.",
              "$v = E/B$.",
              "$v = \\sqrt{2EB/m}$."
            ],
            answerIndex: 2,
            solution: "Lực điện hướng theo trục $+z$: $F_đ = qE$. Lực từ Lorentz $\\vec{F}_t = q(\\vec{v} \\times \\vec{B})$ hướng theo trục $-z$ có độ lớn $F_t = qvB$.\nĐể hạt chuyển động thẳng đều, tổng lực bằng $0$:\n$$q E = q v B \\Rightarrow v = \\dfrac{E}{B}$$\nChọn **C**."
          }
        ]
      },

      /* ==================================================================
         ĐỀ 6: CHƯƠNG 5 — CẢM ỨNG ĐIỆN TỪ (8 CÂU)
         ================================================================== */
      {
        id: "exam-vl2-ch5",
        title: "Chuyên đề 5: Cảm ứng điện từ",
        source: "Trần Thiên Đức – Lê Hải Thanh",
        durationMin: 20,
        tag: "Cảm ứng ĐT",
        builtin: true,
        questions: [
          {
            id: "e5-q1",
            question: "Một ống dây gồm $N = 130$ vòng dây đặt trong từ trường đều có cảm ứng từ $B = 0{,}2\\,\\text{T}$, trục ống dây hợp với phương từ trường một góc $\\alpha = 60^\\circ$. Tiết diện thẳng của ống dây là $S = 1\\,\\text{cm}^2$. Cho từ trường giảm đều về $0$ trong thời gian $\\Delta t = 0{,}1\\,\\text{s}$. Suất điện động cảm ứng xuất hiện trong ống dây bằng:",
            options: [
              "$12\\,\\text{mV}$.",
              "$12{,}5\\,\\text{mV}$.",
              "$14{,}5\\,\\text{mV}$.",
              "$13\\,\\text{mV}$."
            ],
            answerIndex: 3,
            solution: "Độ lớn suất điện động cảm ứng xuất hiện trong ống dây:\n$$|\\mathcal{E}_c| = \\left|\\dfrac{\\Delta\\Phi}{\\Delta t}\\right| = \\dfrac{N B S \\cos\\alpha}{\\Delta t}$$\nThay số ($N = 130$, $B = 0{,}2\\,\\text{T}$, $S = 10^{-4}\\,\\text{m}^2$, $\\cos 60^\\circ = 0{,}5$, $\\Delta t = 0{,}1\\,\\text{s}$):\n$$|\\mathcal{E}_c| = \\dfrac{130 \\cdot 0{,}2 \\cdot 10^{-4} \\cdot 0{,}5}{0{,}1} = 0{,}013\\,\\text{V} = 13\\,\\text{mV}$$\nChọn **D**."
          },
          {
            id: "e5-q2",
            question: "Một ống dây dẫn gồm $N = 200$ vòng quay trong từ trường đều có cảm ứng từ $B = 0{,}2\\,\\text{T}$ với tốc độ không đổi $f = 6\\,\\text{vòng/s}$. Biết rằng tiết diện ngang của ống dây $S = 120\\,\\text{cm}^2$, trục quay vuông góc với ống dây và vuông góc với đường sức từ. Suất điện động cực đại xuất hiện trong ống nhận giá trị nào dưới đây (lấy $\\pi = 3{,}14$):",
            options: [
              "$21{,}086\\,\\text{V}$.",
              "$16{,}086\\,\\text{V}$.",
              "$18{,}086\\,\\text{V}$.",
              "$17{,}086\\,\\text{V}$."
            ],
            answerIndex: 2,
            solution: "Vận tốc góc quay: $\\Omega = 2\\pi f = 2 \\cdot 3{,}14 \\cdot 6 = 37{,}68\\,\\text{rad/s}$.\nSuất điện động cảm ứng cực đại:\n$$\\mathcal{E}_0 = N B S \\Omega = 200 \\cdot 0{,}2 \\cdot 120\\cdot 10^{-4} \\cdot 37{,}68 = 18{,}0864\\,\\text{V} \\approx 18{,}086\\,\\text{V}$$\nChọn **C**."
          },
          {
            id: "e5-q3",
            question: "Trên hình cho biết chiều của dòng điện cảm ứng trong vòng dây. Mũi tên bên cạnh thanh nam châm chỉ chiều chuyển động của thanh nam châm. Khẳng định nào dưới đây về chiều dòng điện cảm ứng là đúng:",
            image: "assets/exams/ch5-q3.png",
            options: [
              "Hình a sai, b sai.",
              "Hình a đúng, b sai.",
              "Hình a sai, b đúng.",
              "Hình a đúng, b đúng."
            ],
            answerIndex: 1,
            solution: "Áp dụng định luật Lenz và quy tắc nắm tay phải:\n- **Hình (a)**: Cực Bắc $N$ ở trên, Nam $S$ ở dưới nên $\\vec{B}$ trong lòng nam châm hướng **lên trên**. Nam châm rút lên $\\Rightarrow$ từ thông hướng lên **giảm** $\\Rightarrow \\vec{B}_c$ phải hướng **lên trên**. Nắm tay phải với ngón cái hướng lên cho chiều dòng $I_c$ ở mặt trước đi từ **trái sang phải** $\\Rightarrow$ **Hình (a) ĐÚNG**.\n- **Hình (b)**: Cực $S$ ở trên, $N$ ở dưới nên $\\vec{B}$ hướng **xuống dưới**. Nam châm rút lên $\\Rightarrow$ từ thông hướng xuống **giảm** $\\Rightarrow \\vec{B}_c$ hướng **xuống dưới** $\\Rightarrow$ dòng $I_c$ ở mặt trước phải đi từ **phải sang trái**, trái với mũi tên trên hình $\\Rightarrow$ **Hình (b) SAI**.\nChọn **B**."
          },
          {
            id: "e5-q4",
            question: "Một đĩa kim loại bán kính $R = 25\\,\\text{cm}$ quay quanh trục của nó với vận tốc $n = 1400\\,\\text{vòng/phút}$. Lực quán tính ly tâm sẽ làm một số điện tử văng về phía mép đĩa. Hiệu điện thế xuất hiện giữa tâm đĩa và một điểm trên mép đĩa nhận giá trị là ($m_e = 9{,}1\\cdot 10^{-31}\\,\\text{kg}, e = 1{,}6\\cdot 10^{-19}\\,\\text{C}; \\pi = 3{,}14$):",
            options: [
              "$4{,}316\\cdot 10^{-9}\\,\\text{V}$.",
              "$2{,}816\\cdot 10^{-9}\\,\\text{V}$.",
              "$3{,}816\\cdot 10^{-9}\\,\\text{V}$.",
              "$2{,}316\\cdot 10^{-9}\\,\\text{V}$."
            ],
            answerIndex: 2,
            solution: "Ở trạng thái cân bằng, lực điện trường cân bằng với lực quán tính ly tâm: $e E = m_e \\omega^2 r \\Rightarrow E = \\dfrac{m_e \\omega^2}{e} r$.\nHiệu điện thế giữa tâm và mép đĩa:\n$$U = \\int_0^R E\\,dr = \\dfrac{m_e \\omega^2 R^2}{2e}$$\nVới $\\omega = 2\\pi \\cdot \\dfrac{1400}{60} = 146{,}53\\,\\text{rad/s}$, $R = 0{,}25\\,\\text{m}$:\n$$U = \\dfrac{9{,}1\\cdot 10^{-31} \\cdot (146{,}53)^2 \\cdot (0{,}25)^2}{2 \\cdot 1{,}6\\cdot 10^{-19}} = 3{,}816\\cdot 10^{-9}\\,\\text{V}$$\nChọn **C**."
          },
          {
            id: "e5-q5",
            question: "Một thanh đồng dài $l$ quay đều với vận tốc góc $\\omega$ quanh một trục cố định đi qua một đầu thanh và vuông góc với thanh. Lực quán tính ly tâm sẽ làm một số điện tử văng về phía đầu ngoài. Gọi $m$ và $e$ lần lượt là khối lượng và trị số điện tích của điện tử. Đặt $m\\omega^2 l^2 / e = U$. Hiệu điện thế giữa đầu trong và điểm giữa thanh bằng:",
            options: [
              "$4U/9$.",
              "$3U/8$.",
              "$U/2$.",
              "$U/8$."
            ],
            answerIndex: 3,
            solution: "Tương tự câu 4, hiệu điện thế giữa đầu trong ($r = 0$) và điểm giữa thanh ($r = l/2$) là:\n$$\\Delta V = \\int_0^{l/2} \\dfrac{m\\omega^2}{e}\\,r\\,dr = \\dfrac{m\\omega^2}{2e}\\left(\\dfrac{l}{2}\\right)^2 = \\dfrac{1}{8}\\dfrac{m\\omega^2 l^2}{e} = \\dfrac{U}{8}$$\nChọn **D**."
          },
          {
            id: "e5-q6",
            question: "Một thanh kim loại dài $l = 1{,}2\\,\\text{m}$ quay trong một từ trường đều có cảm ứng từ $B = 5\\cdot 10^{-2}\\,\\text{T}$ với vận tốc góc không đổi $n = 120\\,\\text{vòng/phút}$. Trục quay vuông góc với thanh, song song với đường sức từ và cách một đầu của thanh một đoạn $l_1 = 25\\,\\text{cm}$. Hiệu điện thế xuất hiện giữa hai đầu của thanh là:",
            options: [
              "$0{,}264\\,\\text{V}$.",
              "$0{,}322\\,\\text{V}$.",
              "$0{,}351\\,\\text{V}$.",
              "$0{,}235\\,\\text{V}$."
            ],
            answerIndex: 0,
            solution: "Trục quay chia thanh thành hai đoạn $l_1 = 0{,}25\\,\\text{m}$ và $l_2 = l - l_1 = 0{,}95\\,\\text{m}$. Hai suất điện động cảm ứng trên hai đoạn ngược chiều nhau nên hiệu điện thế giữa hai đầu thanh:\n$$U = \\dfrac{1}{2} B \\omega (l_2^2 - l_1^2)$$\nVới $\\omega = 2\\pi \\cdot \\dfrac{120}{60} = 4\\pi\\,\\text{rad/s}$:\n$$U = \\dfrac{1}{2} \\cdot 5\\cdot 10^{-2} \\cdot 4\\pi \\cdot (0{,}95^2 - 0{,}25^2) = 0{,}264\\,\\text{V}$$\nChọn **A**."
          },
          {
            id: "e5-q7",
            question: "Một máy bay đang bay thẳng theo phương ngang với vận tốc $v$. Khoảng cách giữa hai đầu cánh máy bay là $l = 15\\,\\text{m}$. Thành phần thẳng đứng của cảm ứng từ của từ trường Trái Đất ở độ cao của máy bay là $B = 0{,}5\\cdot 10^{-4}\\,\\text{T}$. Hiệu điện thế xuất hiện giữa hai đầu cánh máy bay là $U = 0{,}25\\,\\text{V}$. Hỏi $v$ bằng giá trị nào dưới đây:",
            options: [
              "$282{,}33\\,\\text{m/s}$.",
              "$367{,}33\\,\\text{m/s}$.",
              "$350{,}33\\,\\text{m/s}$.",
              "$333{,}33\\,\\text{m/s}$."
            ],
            answerIndex: 3,
            solution: "Suất điện động cảm ứng xuất hiện giữa hai đầu cánh cắt đường sức thẳng đứng:\n$$U = B l v \\Rightarrow v = \\dfrac{U}{B l} = \\dfrac{0{,}25}{0{,}5\\cdot 10^{-4} \\cdot 15} = 333{,}33\\,\\text{m/s}$$\nChọn **D**."
          },
          {
            id: "e5-q8",
            question: "Một vòng dây dẫn kín chuyển động trong từ trường từ vị trí (1) đến vị trí (2) xác định. Lần thứ nhất chuyển động hết thời gian $\\Delta t_1$. Lần thứ hai chuyển động hết thời gian $\\Delta t_2 = 2\\Delta t_1$. Gọi $\\xi_1, q_1, \\xi_2, q_2$ là suất điện động cảm ứng trung bình và điện lượng chạy trong vòng dây trong hai trường hợp. Kết luận nào dưới đây là đúng:",
            options: [
              "$\\xi_1 = 2\\xi_2;\\; 2q_1 = q_2$.",
              "$2\\xi_1 = \\xi_2;\\; 2q_1 = q_2$.",
              "$\\xi_1 = \\xi_2;\\; q_1 = q_2$.",
              "$\\xi_1 = 2\\xi_2;\\; q_1 = q_2$."
            ],
            answerIndex: 3,
            solution: "Độ biến thiên từ thông $\\Delta\\Phi = \\Phi_2 - \\Phi_1$ là như nhau trong cả hai lần.\n- Suất điện động trung bình: $\\xi = \\dfrac{|\\Delta\\Phi|}{\\Delta t}$. Vì $\\Delta t_2 = 2\\Delta t_1$ nên $\\xi_1 = 2\\xi_2$.\n- Điện lượng cảm ứng dịch chuyển qua mạch: $q = I\\Delta t = \\dfrac{\\xi}{R}\\Delta t = \\dfrac{|\\Delta\\Phi|}{R}$ **không phụ thuộc vào thời gian chuyển động**, nên $q_1 = q_2$.\nChọn **D**."
          }
        ]
      },

      /* ==================================================================
         ĐỀ 7: CHƯƠNG 6 & 7 — TRƯỜNG ĐIỆN TỪ & DAO ĐỘNG – SÓNG ĐIỆN TỪ (7 CÂU)
         ================================================================== */
      {
        id: "exam-vl2-ch67",
        title: "Chuyên đề 6–7: Trường ĐT & Dao động – Sóng ĐT",
        source: "Trần Thiên Đức – Lê Hải Thanh",
        durationMin: 18,
        tag: "Trường & Sóng ĐT",
        builtin: true,
        questions: [
          {
            id: "e6-q1",
            question: "Khi phóng dòng điện cao tần vào một thanh natri có điện dẫn suất $\\sigma = 0{,}23\\cdot 10^8\\,\\Omega^{-1}\\text{m}^{-1}$, dòng điện dẫn cực đại có giá trị gấp khoảng $54$ triệu lần dòng điện dịch cực đại. Chu kì biến đổi của dòng điện là (cho $\\varepsilon_0 = 8{,}86\\cdot 10^{-12}\\,\\text{C}^2/\\text{Nm}^2$):",
            options: [
              "$132{,}7\\cdot 10^{-12}\\,\\text{s}$.",
              "$133{,}7\\cdot 10^{-12}\\,\\text{s}$.",
              "$130{,}7\\cdot 10^{-12}\\,\\text{s}$.",
              "$131{,}7\\cdot 10^{-12}\\,\\text{s}$."
            ],
            answerIndex: 2,
            solution: "Mật độ dòng điện dẫn cực đại $j_{\\text{dẫn},0} = \\sigma E_0$; mật độ dòng điện dịch cực đại $j_{\\text{dịch},0} = \\varepsilon\\varepsilon_0 \\omega E_0$ (với $\\varepsilon \\approx 1$).\nTỷ số:\n$$\\dfrac{j_{\\text{dẫn},0}}{j_{\\text{dịch},0}} = \\dfrac{\\sigma}{\\varepsilon_0 \\omega} = \\dfrac{\\sigma T}{2\\pi\\varepsilon_0} = 54\\cdot 10^6$$\nSuy ra chu kỳ $T$:\n$$T = \\dfrac{2\\pi\\varepsilon_0 \\cdot 54\\cdot 10^6}{\\sigma} = \\dfrac{2\\pi \\cdot 8{,}86\\cdot 10^{-12} \\cdot 54\\cdot 10^6}{0{,}23\\cdot 10^8} = 130{,}7\\cdot 10^{-12}\\,\\text{s}$$\nChọn **C**."
          },
          {
            id: "e6-q2",
            question: "Cường độ điện trường trong một tụ điện phẳng biến đổi theo quy luật $E = E_0\\sin(\\omega t)$, với $E_0 = 208\\,\\text{V/m}$ và tần số $\\nu = 50\\,\\text{Hz}$. Khoảng cách giữa hai bản tụ là $d = 2{,}6\\,\\text{mm}$; điện dung của tụ là $C = 0{,}2\\,\\mu\\text{F}$. Giá trị cực đại của dòng điện dịch qua tụ bằng:",
            options: [
              "$2{,}601\\cdot 10^{-5}\\,\\text{A}$.",
              "$1{,}804\\cdot 10^{-5}\\,\\text{A}$.",
              "$3{,}398\\cdot 10^{-5}\\,\\text{A}$.",
              "$5{,}789\\cdot 10^{-5}\\,\\text{A}$."
            ],
            answerIndex: 2,
            solution: "Hiệu điện thế giữa hai bản tụ: $u = E d = E_0 d\\sin(\\omega t)$. Dòng điện dịch toàn phần qua tụ bằng dòng dẫn ở mạch ngoài:\n$$i_d = C\\,\\dfrac{du}{dt} = C E_0 d \\omega \\cos(\\omega t) \\Rightarrow I_{d0} = C E_0 d (2\\pi\\nu)$$\nThay số ($C = 0{,}2\\cdot 10^{-6}\\,\\text{F}$, $E_0 = 208\\,\\text{V/m}$, $d = 2{,}6\\cdot 10^{-3}\\,\\text{m}$, $\\nu = 50\\,\\text{Hz}$):\n$$I_{d0} = 0{,}2\\cdot 10^{-6} \\cdot 208 \\cdot 2{,}6\\cdot 10^{-3} \\cdot 2\\pi \\cdot 50 = 3{,}398\\cdot 10^{-5}\\,\\text{A}$$\nChọn **C**."
          },
          {
            id: "e6-q3",
            question: "Một dòng điện xoay chiều có cường độ cực đại $I_0 = 2\\,\\text{A}$ và chu kì $T = 0{,}01\\,\\text{s}$ chạy trong một dây đồng có tiết diện ngang $S = 0{,}6\\,\\text{mm}^2$, điện dẫn suất $\\sigma = 6\\cdot 10^7\\,\\Omega^{-1}\\text{m}^{-1}$. Giá trị cực đại của mật độ dòng điện dịch xuất hiện trong dây nhận giá trị nào dưới đây (cho $\\varepsilon_0 = 8{,}86\\cdot 10^{-12}\\,\\text{C}^2/\\text{Nm}^2$):",
            options: [
              "$3{,}093\\cdot 10^{-10}\\,\\text{A/m}^2$.",
              "$3{,}143\\cdot 10^{-10}\\,\\text{A/m}^2$.",
              "$2{,}993\\cdot 10^{-10}\\,\\text{A/m}^2$.",
              "$2{,}943\\cdot 10^{-10}\\,\\text{A/m}^2$."
            ],
            answerIndex: 0,
            solution: "Cường độ điện trường cực đại trong dây đồng: $E_0 = \\dfrac{j_0}{\\sigma} = \\dfrac{I_0}{S\\sigma}$.\nMật độ dòng điện dịch cực đại ($\\varepsilon = 1$):\n$$j_{\\text{dịch},0} = \\varepsilon_0 \\omega E_0 = \\varepsilon_0 \\dfrac{2\\pi}{T} \\cdot \\dfrac{I_0}{S\\sigma}$$\nThay số ($S = 0{,}6\\cdot 10^{-6}\\,\\text{m}^2$, $T = 0{,}01\\,\\text{s}$, $\\sigma = 6\\cdot 10^7$):\n$$j_{\\text{dịch},0} = 8{,}86\\cdot 10^{-12} \\cdot \\dfrac{2\\pi}{0{,}01} \\cdot \\dfrac{2}{0{,}6\\cdot 10^{-6} \\cdot 6\\cdot 10^7} = 3{,}093\\cdot 10^{-10}\\,\\text{A/m}^2$$\nChọn **A**."
          },
          {
            id: "e7-q1",
            question: "Một tụ có điện dung $C = 0{,}5\\,\\mu\\text{F}$, được tích một điện lượng $Q = 3\\cdot 10^{-8}\\,\\text{C}$. Nối tụ trên với một điện trở thuần $R = 15\\,\\Omega$ thành một mạch kín. Nhiệt lượng tỏa ra trên $R$ khi tụ phóng hết điện là:",
            options: [
              "$8{,}06\\cdot 10^{-10}\\,\\text{J}$.",
              "$8{,}53\\cdot 10^{-10}\\,\\text{J}$.",
              "$9\\cdot 10^{-10}\\,\\text{J}$.",
              "$7{,}59\\cdot 10^{-10}\\,\\text{J}$."
            ],
            answerIndex: 2,
            solution: "Toàn bộ năng lượng ban đầu của tụ chuyển thành nhiệt lượng tỏa ra trên $R$:\n$$Q_{\\text{nhiệt}} = \\dfrac{Q^2}{2C} = \\dfrac{(3\\cdot 10^{-8})^2}{2 \\cdot 0{,}5\\cdot 10^{-6}} = 9\\cdot 10^{-10}\\,\\text{J}$$\nChọn **C**."
          },
          {
            id: "e7-q2",
            question: "Một mạch dao động $LC$ có hệ số tự cảm $L = 2\\cdot 10^{-3}\\,\\text{H}$ và điện dung $C$ có thể thay đổi từ $C_1 = 6{,}76\\cdot 10^{-11}\\,\\text{F}$ đến $C_2 = 5{,}24\\cdot 10^{-10}\\,\\text{F}$. Điện trở của mạch dao động được bỏ qua. Dải sóng mà mạch dao động có thể thu được là:",
            options: [
              "từ $693\\,\\text{m}$ đến $1929\\,\\text{m}$.",
              "từ $693\\,\\text{m}$ đến $1829\\,\\text{m}$.",
              "từ $683\\,\\text{m}$ đến $1829\\,\\text{m}$.",
              "từ $683\\,\\text{m}$ đến $1929\\,\\text{m}$."
            ],
            answerIndex: 0,
            solution: "Bước sóng điện từ thu được: $\\lambda = 2\\pi c\\sqrt{LC}$ (với $c = 3\\cdot 10^8\\,\\text{m/s}$):\n- $\\lambda_1 = 2\\pi \\cdot 3\\cdot 10^8 \\cdot \\sqrt{2\\cdot 10^{-3} \\cdot 6{,}76\\cdot 10^{-11}} \\approx 693\\,\\text{m}$\n- $\\lambda_2 = 2\\pi \\cdot 3\\cdot 10^8 \\cdot \\sqrt{2\\cdot 10^{-3} \\cdot 5{,}24\\cdot 10^{-10}} \\approx 1929{,}7\\,\\text{m} \\approx 1929\\,\\text{m}$\nChọn **A**."
          },
          {
            id: "e7-q3",
            question: "Một mạch dao động gồm một ống dây có độ tự cảm $L = 4\\cdot 10^{-6}\\,\\text{H}$, một tụ điện có điện dung $C = 10^{-4}\\,\\text{F}$, hiệu điện thế cực đại trên hai bản tụ điện là $U_0 = 125\\,\\text{V}$. Điện trở của mạch coi như không đáng kể. Giá trị cực đại của từ thông gửi qua ống dây nhận giá trị nào dưới đây:",
            options: [
              "$248\\cdot 10^{-5}\\,\\text{Wb}$.",
              "$253\\cdot 10^{-5}\\,\\text{Wb}$.",
              "$251\\cdot 10^{-5}\\,\\text{Wb}$.",
              "$250\\cdot 10^{-5}\\,\\text{Wb}$."
            ],
            answerIndex: 3,
            solution: "Bảo toàn năng lượng trong mạch $LC$: $\\dfrac{1}{2} L I_0^2 = \\dfrac{1}{2} C U_0^2 \\Rightarrow I_0 = U_0\\sqrt{\\dfrac{C}{L}}$.\nTừ thông cực đại gửi qua ống dây:\n$$\\Phi_0 = L I_0 = U_0\\sqrt{L C} = 125\\sqrt{4\\cdot 10^{-6} \\cdot 10^{-4}} = 2{,}5\\cdot 10^{-3}\\,\\text{Wb} = 250\\cdot 10^{-5}\\,\\text{Wb}$$\nChọn **D**."
          },
          {
            id: "e7-q4",
            question: "Một mạch dao động có điện dung $C = 1{,}5\\cdot 10^{-9}\\,\\text{F}$, hệ số tự cảm $L = 4\\cdot 10^{-5}\\,\\text{H}$ và giảm lượng lôga $\\delta = 0{,}005$. Khoảng thời gian cần thiết để năng lượng điện từ trong mạch giảm đi $99\\%$ là:",
            options: [
              "$0{,}729\\cdot 10^{-3}\\,\\text{s}$.",
              "$0{,}669\\cdot 10^{-3}\\,\\text{s}$.",
              "$0{,}769\\cdot 10^{-3}\\,\\text{s}$.",
              "$0{,}709\\cdot 10^{-3}\\,\\text{s}$."
            ],
            answerIndex: 3,
            solution: "Chu kỳ dao động: $T = 2\\pi\\sqrt{LC} = 2\\pi\\sqrt{4\\cdot 10^{-5} \\cdot 1{,}5\\cdot 10^{-9}} = 1{,}539\\cdot 10^{-6}\\,\\text{s}$.\nNăng lượng giảm $99\\%$ nghĩa là còn lại $W/W_0 = 0{,}01 = e^{-2\\beta t} = e^{-2(\\delta/T)t}$:\n$$t = \\dfrac{T\\,\\ln 100}{2\\delta} = \\dfrac{1{,}539\\cdot 10^{-6} \\cdot \\ln 100}{2 \\cdot 0{,}005} = 7{,}088\\cdot 10^{-4}\\,\\text{s} \\approx 0{,}709\\cdot 10^{-3}\\,\\text{s}$$\nChọn **D**."
          }
        ]
      }
    ]
  };
})();
