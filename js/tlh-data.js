/**
 * Kingplace — Tâm lý học ứng dụng (ED3280 / TLHƯD)
 * - 100 câu hỏi trắc nghiệm khách quan (Câu 1–100) kèm đáp án chuẩn & giải thích chi tiết
 *   đối chiếu Giáo trình Tâm lý học đại cương (GS.TS. Nguyễn Quang Uẩn chủ biên)
 * - 16 thẻ Flashcards FSRS-5 tóm tắt khái niệm & quy luật cốt lõi
 * - 2 đề thi thử có bấm giờ (50 câu/đề) trong COLLECTED_EXAMS_SEED
 *
 * Lưu ý chuẩn hóa từ bản PDF gốc (Cau_hoi_on_tapTNKQ_(_tham_khao).pdf):
 *   - Sửa lỗi đánh nhãn đáp án bị trùng ở Câu 13 (a, a, b, c → A, B, C, D),
 *     Câu 38 (a, b, b, c → A, B, C, D) và Câu 49 (a, b, b, c → A, B, C, D).
 *   - Sửa một số lỗi chính tả đánh máy nhỏ (hiệu suất, di chuyển, tưởng tượng,
 *     chịu, mệnh đề, quá trình, lịch sử, một món, 50–60°C, dấu ngoặc kép cân đối).
 */
(function (global) {
  "use strict";

  var TAG_CH1 = "Chương 1 · Bản chất tâm lý";
  var TAG_CH3 = "Chương 3 · Ý thức & Chú ý";
  var TAG_CH6 = "Chương 6 · Trí nhớ";
  var TAG_CH4_CG = "Chương 4 · Cảm giác & Tri giác";
  var TAG_CH4_TD = "Chương 4 · Tư duy & Tưởng tượng";

  var QUIZZES = [
    /* ======================================================================
       CHƯƠNG 1 · BẢN CHẤT TÂM LÝ NGƯỜI & PHÂN LOẠI (CÂU 1–22)
       ====================================================================== */
    {
      id: "qz-tlh-1",
      question: "Trong các hiện tượng dưới đây, hiện tượng nào là tâm lí?",
      options: [
        "Thần kinh căng thẳng như dây đàn sắp đứt.",
        "Tim đập như muốn nhảy ra khỏi lồng ngực.",
        "Ăn, ngủ đều kém.",
        "Bồn chồn như có hẹn với ai."
      ],
      answerIndex: 3,
      explanation: "“Bồn chồn như có hẹn với ai” là một trạng thái tâm lí (sắc thái cảm xúc nảy sinh trong não bộ). Các phương án còn lại mô tả phản ứng/hoạt động sinh lí cơ thể (thần kinh, tim mạch, tiêu hóa – giấc ngủ).",
      tag: TAG_CH1
    },
    {
      id: "qz-tlh-2",
      question: "Tâm lí người là:",
      options: [
        "Do một lực lượng siêu nhiên nào đó sinh ra.",
        "Do não sản sinh ra, tương tự như gan tiết ra mật.",
        "Sự phản ánh hiện thực khách quan vào não người, thông qua lăng kính chủ quan.",
        "Cả a, b, c."
      ],
      answerIndex: 2,
      explanation: "Theo quan điểm duy vật biện chứng (Giáo trình Tâm lý học đại cương, tr. 21), tâm lí người là chức năng của não bộ, phản ánh hiện thực khách quan vào não người thông qua chủ thể (lăng kính chủ quan).",
      tag: TAG_CH1
    },
    {
      id: "qz-tlh-3",
      question: "Muốn biết tâm lí của con người, chủ thể cần nhìn vào “con mắt của người ấy”. Điều đó đúng hay sai?",
      options: [
        "Điều đó đúng.",
        "Điều đó sai.",
        "Có khi đúng, có khi sai.",
        "Không có phương án trả lời."
      ],
      answerIndex: 1,
      explanation: "Điều đó sai. Tâm lí là thế giới nội tâm phức tạp, mang tính chủ thể; không thể chỉ nhìn vào đôi mắt hay biểu hiện bên ngoài một cách cảm tính mà phải nghiên cứu thông qua hoạt động, giao tiếp và sản phẩm hoạt động của người đó.",
      tag: TAG_CH1
    },
    {
      id: "qz-tlh-4",
      question: "Hiện tượng nào dưới đây cho thấy tâm lí tác động đến sinh lý?",
      options: [
        "Lo lắng đến mất ngủ.",
        "Mệt mỏi không minh mẫn.",
        "Mắt kém tri giác kém.",
        "Ăn uống đầy đủ giúp cơ thể khỏe mạnh."
      ],
      answerIndex: 0,
      explanation: "“Lo lắng” là trạng thái tâm lí gây nên “mất ngủ” (rối loạn sinh lí cơ thể). Các phương án còn lại đều là chiều ngược lại: sinh lí ảnh hưởng đến tâm lí.",
      tag: TAG_CH1
    },
    {
      id: "qz-tlh-5",
      question: "Hiện tượng nào dưới đây cho thấy sinh lý có ảnh hưởng rõ rệt đến tâm lí?",
      options: [
        "Tuyến nội tiết làm thay đổi tâm trạng.",
        "Lạnh làm run người.",
        "Buồn rầu làm ngưng trệ tiêu hóa.",
        "Thẹn làm đỏ mặt."
      ],
      answerIndex: 0,
      explanation: "Sự thay đổi hormone của tuyến nội tiết (hiện tượng sinh lí) trực tiếp làm thay đổi tâm trạng (hiện tượng tâm lí). Câu C và D là tâm lí tác động đến sinh lí; câu B là phản xạ sinh lí thuần túy.",
      tag: TAG_CH1
    },
    {
      id: "qz-tlh-6",
      question: "Hiện tượng sinh lí và hiện tượng tâm lí thường:",
      options: [
        "Diễn ra song song trong não",
        "Đồng nhất với nhau",
        "Có quan hệ chặt chẽ với nhau",
        "Có quan hệ chặt chẽ với nhau, tâm lí có cơ sở vật chất là não bộ"
      ],
      answerIndex: 3,
      explanation: "Tâm lí và sinh lí không tách rời song song cũng không đồng nhất, mà có mối quan hệ chặt chẽ, biện chứng với nhau; trong đó tâm lí có cơ sở vật chất là hoạt động của não bộ (hệ thần kinh trung ương).",
      tag: TAG_CH1
    },
    {
      id: "qz-tlh-7",
      question: "Tâm lí người có nguồn gốc từ:",
      options: [
        "Não người.",
        "Hoạt động của cá nhân.",
        "Thế giới khách quan.",
        "Giao tiếp của cá nhân."
      ],
      answerIndex: 2,
      explanation: "Theo Giáo trình Tâm lý học đại cương (tr. 24), thế giới khách quan tồn tại bên ngoài ý thức là nguồn gốc (nội dung) của tâm lí người; não là cơ quan phản ánh, còn hoạt động và giao tiếp là con đường hình thành tâm lí.",
      tag: TAG_CH1
    },
    {
      id: "qz-tlh-8",
      question: "Tâm lí người khác xa tâm lí của động vật cấp cao ở luận điểm nào dưới đây:",
      options: [
        "Tâm lí người là kết quả của quá trình phản ánh hiện thực khách quan",
        "Tâm lí người có tính chủ thể",
        "Tâm lí người mang tính bản năng",
        "Tâm lí người có bản chất xã hội và mang tính lịch sử"
      ],
      answerIndex: 3,
      explanation: "Điểm khác biệt căn bản về chất giữa tâm lí người và tâm lí động vật cấp cao là tâm lí người có bản chất xã hội và mang tính lịch sử — hình thành qua lao động, ngôn ngữ, văn hóa và lịch sử (Giáo trình tr. 24).",
      tag: TAG_CH1
    },
    {
      id: "qz-tlh-9",
      question: "Những đứa trẻ do động vật nuôi từ nhỏ không có được tâm lí người vì:",
      options: [
        "Các mối quan hệ xã hội quy định bản chất tâm lí người.",
        "Môi trường sống quy định bản chất tâm lí người.",
        "Các dạng hoạt động và giao tiếp quy định trực tiếp sự hình thành tâm lí người.",
        "Cả a, b, c"
      ],
      answerIndex: 3,
      explanation: "Tâm lí người không phải bẩm sinh sinh học mà hình thành nhờ sống trong môi trường xã hội loài người, tham gia các mối quan hệ xã hội, hoạt động và giao tiếp người. Trẻ bị động vật nuôi thiếu cả ba điều kiện này.",
      tag: TAG_CH1
    },
    {
      id: "qz-tlh-10",
      question: "Nhân tố tâm lí giữ vai trò cơ bản, có tính quy định trong hoạt động của con người, vì:",
      options: [
        "Tâm lí có chức năng định hướng cho hoạt động con người.",
        "Tâm lí điều khiển, kiểm tra và điều chỉnh hoạt động của con người.",
        "Tâm lí là động lực thúc đẩy con người hoạt động.",
        "Cả a, b, c."
      ],
      answerIndex: 3,
      explanation: "Giáo trình Tâm lý học đại cương (tr. 26) khẳng định 3 chức năng cơ bản của tâm lí đối với hoạt động: định hướng, tạo động lực thúc đẩy, và điều khiển – kiểm tra – điều chỉnh hoạt động.",
      tag: TAG_CH1
    },
    {
      id: "qz-tlh-11",
      question: "Đâu không phải là chức năng của các hiện tượng tâm lí người?",
      options: [
        "Định hướng hoạt động",
        "Điều chỉnh hoạt động",
        "Điều khiển hoạt động",
        "Dự đoán hoạt động"
      ],
      answerIndex: 3,
      explanation: "Ba chức năng cơ bản của tâm lí người là định hướng, tạo động lực, và điều khiển – kiểm tra – điều chỉnh hoạt động (Giáo trình tr. 26). “Dự đoán hoạt động” không phải là chức năng được nêu trong hệ thống này.",
      tag: TAG_CH1
    },
    {
      id: "qz-tlh-12",
      question: "Điều kiện cần và đủ để có hiện tượng tâm lí người là:",
      options: [
        "Có thế giới khách quan và não.",
        "Thế giới khách quan tác động vào não.",
        "Não hoạt động bình thường.",
        "Thế giới khách quan tác động vào não và não hoạt động bình thường."
      ],
      answerIndex: 3,
      explanation: "Cần cả hai yếu tố đồng thời: hiện thực khách quan tác động vào não người (nguồn nội dung) VÀ não bộ phải hoạt động bình thường (cơ chế vật chất phản ánh).",
      tag: TAG_CH1
    },
    {
      id: "qz-tlh-13",
      question: "Phản ánh tâm lí người là một loại phản ánh đặc biệt vì:",
      options: [
        "Hình ảnh tâm lí là sự phản ánh hiện thực khách quan vào não người.",
        "Hình ảnh tâm lí là bản sao chép về thế giới khách quan.",
        "Hình ảnh tâm lí mang tính sinh động, sáng tạo.",
        "Hình ảnh tâm lí là dấu vết của thế giới khách quan."
      ],
      answerIndex: 2,
      explanation: "Khác với phản ánh cơ học hay gương soi, hình ảnh tâm lí người là hình ảnh sinh động, sáng tạo và mang đậm màu sắc chủ thể (Giáo trình tr. 22). (Đề gốc đánh nhầm nhãn a, a, b, c; đã chuẩn hóa lại thành A, B, C, D).",
      tag: TAG_CH1
    },
    {
      id: "qz-tlh-14",
      question: "Trong các ý dưới đây, ý nào không phải là cơ sở sinh lí thần kinh của hiện tượng tâm lí cấp cao của người?",
      options: [
        "Các phản xạ có điều kiện.",
        "Các phản xạ không điều kiện.",
        "Các quá trình hưng phấn và ức chế thần kinh.",
        "Hoạt động của các trung khu thần kinh."
      ],
      answerIndex: 1,
      explanation: "Các hiện tượng tâm lí cấp cao của người dựa trên hoạt động của vỏ đại não, hệ thống các phản xạ có điều kiện, quá trình hưng phấn – ức chế và các trung khu thần kinh. Phản xạ không điều kiện là bản năng bẩm sinh ở tầng thấp (Giáo trình tr. 41 & 46).",
      tag: TAG_CH1
    },
    {
      id: "qz-tlh-15",
      question: "Khách du lịch đến từ nhiều vùng miền khác nhau, dân tộc khác nhau (Châu Âu, châu Á…) theo tôn giáo và sở thích, văn hóa khác nhau. Vậy người phục vụ bàn ăn luôn phải quan sát và tìm hiểu để có được cách ứng xử phù hợp là ứng dụng bản chất nào của tâm lý con người?",
      options: [
        "Tính chủ thể",
        "Tính khách thể",
        "Tính xã hội – lịch sử",
        "Tất cả đáp án trên"
      ],
      answerIndex: 2,
      explanation: "Sự khác biệt về vùng miền, dân tộc, tôn giáo, văn hóa là sản phẩm của điều kiện xã hội và lịch sử cụ thể — minh họa trực tiếp cho bản chất xã hội – lịch sử của tâm lí người (Giáo trình tr. 24–25).",
      tag: TAG_CH1
    },
    {
      id: "qz-tlh-16",
      question: "Hình ảnh tâm lí mang tính chủ thể được cắt nghĩa bởi:",
      options: [
        "Sự khác nhau về môi trường sống của cá nhân.",
        "Sự phong phú của các mối quan hệ xã hội.",
        "Những đặc điểm riêng về hệ thần kinh, hoàn cảnh sống và tính tích cực hoạt động của cá nhân.",
        "Tính tích cực hoạt động của cá nhân khác nhau."
      ],
      answerIndex: 2,
      explanation: "Giáo trình Tâm lý học đại cương (tr. 23) nêu 3 nguyên nhân tạo nên tính chủ thể: đặc điểm riêng về cơ thể – hệ thần kinh, hoàn cảnh sống – giáo dục và vốn kinh nghiệm, và mức độ tích cực hoạt động – giao tiếp của mỗi cá nhân.",
      tag: TAG_CH1
    },
    {
      id: "qz-tlh-17",
      question: "Hiện tượng nào dưới đây là trạng thái tâm lí?",
      options: [
        "Lành lạnh",
        "Căng thẳng",
        "Nhạy cảm",
        "Yêu đời"
      ],
      answerIndex: 1,
      explanation: "“Căng thẳng” là trạng thái tâm lí (diễn ra tương đối dài, không có mở đầu – kết thúc rạch ròi, đi kèm và làm nền cho các quá trình tâm lí). “Lành lạnh” là cảm giác (quá trình tâm lí); “nhạy cảm”, “yêu đời” là thuộc tính tâm lí.",
      tag: TAG_CH1
    },
    {
      id: "qz-tlh-18",
      question: "Trong các tình huống dưới đây, đâu là quá trình tâm lí?",
      options: [
        "Mình thoáng thấy một vật gì đo đỏ lướt qua",
        "Cô ta do dự trước quyết định học thêm Pháp văn hay không?",
        "Chị ấy luôn thích thú học môn thể dục thẩm mỹ",
        "Tôi chăm chú nghe giảng bài"
      ],
      answerIndex: 0,
      explanation: "“Thoáng thấy một vật gì đo đỏ lướt qua” là quá trình cảm giác/tri giác — có mở đầu, diễn biến và kết thúc tương đối rõ ràng, diễn ra ngắn ngủi (Giáo trình tr. 27). Câu B, D là trạng thái tâm lí; câu C là xu hướng/hứng thú (thuộc tính tâm lí).",
      tag: TAG_CH1
    },
    {
      id: "qz-tlh-19",
      question: "Những hiện tượng dưới đây, hiện tượng nào là thuộc tính tâm lí?",
      options: [
        "Nghe và nghĩ về những điều thầy giảng",
        "Chăm chú ghi chép bài",
        "Trung thực, không quay cóp khi làm bài thi",
        "Giải bài tập"
      ],
      answerIndex: 2,
      explanation: "“Trung thực” là nét tính cách bền vững, tương đối ổn định — thuộc nhóm thuộc tính tâm lí (nhân cách). Các phương án khác là quá trình hoặc trạng thái tâm lí đang diễn ra.",
      tag: TAG_CH1
    },
    {
      id: "qz-tlh-20",
      question: "Một học sinh chưa bao giờ bỏ dở công việc giáo viên giao về nhà. Khi giải bài tập, sau lần thất bại thứ nhất đã cố gắng giải tiếp lần thứ 2, thứ 3 cho đến khi nào làm xong bài mới thôi. Hãy xác định loại hiện tượng tâm lý đã được mô tả trên đây:",
      options: [
        "Quá trình tâm lý",
        "Trạng thái tâm lý",
        "Thuộc tính tâm lý",
        "Tất cả các đáp án trên"
      ],
      answerIndex: 2,
      explanation: "Cụm từ “chưa bao giờ bỏ dở” và nỗ lực lặp đi lặp lại đến cùng thể hiện nét tính cách kiên trì, bền bỉ đã hình thành ổn định ở học sinh — đó là thuộc tính tâm lí.",
      tag: TAG_CH1
    },
    {
      id: "qz-tlh-21",
      question: "Các hiện tượng tâm lí diễn ra trong thời gian tương đối dài, không có mở đầu, diễn biến và kết thúc rõ ràng là những đặc trưng của hiện tượng tâm lý nào:",
      options: [
        "Quá trình tâm lí",
        "Trạng thái tâm lí",
        "Thuộc tính tâm lí",
        "Không có đủ cơ sở để xác định rõ ràng"
      ],
      answerIndex: 1,
      explanation: "Trạng thái tâm lí diễn ra tương đối dài (hàng giờ, hàng ngày…), mở đầu và kết thúc không rạch ròi như quá trình tâm lí, thường đi kèm và chi phối các quá trình tâm lí khác (Giáo trình tr. 27).",
      tag: TAG_CH1
    },
    {
      id: "qz-tlh-22",
      question: "Thuộc tính tâm lí là những hiện tượng tâm lí:",
      options: [
        "Không thay đổi",
        "Thay đổi theo thời gian",
        "Tương đối ổn định và bền vững",
        "Tính bền vững và bất biến"
      ],
      answerIndex: 2,
      explanation: "Thuộc tính tâm lí hình thành khó khăn, kéo dài nhưng khi đã hình thành thì tương đối ổn định và bền vững (không hoàn toàn bất biến mà vẫn có thể rèn luyện, biến đổi theo cuộc sống — Giáo trình tr. 28).",
      tag: TAG_CH1
    },

    /* ======================================================================
       CHƯƠNG 3 · Ý THỨC & CHÚ Ý (CÂU 23–36)
       ====================================================================== */
    {
      id: "qz-tlh-23",
      question: "Hiện tượng nào dưới đây là ý thức:",
      options: [
        "Trên lớp, một học sinh làm tính nhân một cách nhanh chóng và chính xác mà không hề nhớ tới các qui tắc của phép nhân.",
        "Một học sinh quyết định thi vào trường Sư phạm và giải thích rằng vì em đó rất yêu trẻ.",
        "Một đứa trẻ khỏe mạnh thì ngay sau khi sinh đã nắm chặt ngón tay của người lớn hoặc cái bút chì nếu những vật đó chạm vào lòng bàn tay nó.",
        "Hôm nay, khi uống rượu say Minh đã nói ra nhiều điều tâm sự mà trước đây chính Minh còn rất mơ hồ."
      ],
      answerIndex: 1,
      explanation: "Ý thức bao hàm nhận thức rõ mục đích, thái độ và hành động có chủ định. Quyết định thi Sư phạm kèm lí do yêu trẻ thể hiện rõ điều đó. Câu A là tiềm thức (kỹ xảo); câu C là phản xạ không điều kiện; câu D là vô thức.",
      tag: TAG_CH3
    },
    {
      id: "qz-tlh-24",
      question: "Lựa chọn hiện tượng tâm lý mô tả chính xác nhất hành vi của Minh trong trường hợp sau: Khi học online, mặc dù giảng viên đã nhắc nhở nhưng Minh vẫn cố tình bật mic ngay cả khi không phát biểu xây dựng bài học.",
      options: [
        "Có ý thức",
        "Vô thức",
        "Tiềm thức",
        "Vô ý thức"
      ],
      answerIndex: 0,
      explanation: "Trong tâm lý học, “có ý thức” nghĩa là chủ thể biết rõ hành vi mình đang làm và chủ động thực hiện. Minh “vẫn cố tình bật mic” sau khi bị nhắc là hành vi có chủ tâm (cần phân biệt với nghĩa đời thường “vô ý thức” chỉ sự thiếu kỷ luật).",
      tag: TAG_CH3
    },
    {
      id: "qz-tlh-25",
      question: "Chú ý là sự tập trung của ý thức vào một nhóm sự vật hiện tượng để định hướng hoạt động, đảm bảo điều kiện thần kinh - tâm lý cần thiết cho hoạt động tiến hành có hiệu quả. Các thuộc tính cơ bản của chú ý gồm:",
      options: [
        "Sự tập trung của chú ý, sự bền bỉ của chú ý, sự phân tán chú ý và sự di chuyển chú ý",
        "Sức tập trung của chú ý, sự bền vững của chú ý, sự phân tán chú ý và sự di chuyển chú ý",
        "Sức tập trung của chú ý, sự bền vững của chú ý, sự phân phối chú ý và sự di chuyển chú ý",
        "Sự tập trung của chú ý, sự bền bỉ của chú ý, sự phân phối chú ý và sự di chuyển chú ý"
      ],
      answerIndex: 2,
      explanation: "Theo Giáo trình Tâm lý học đại cương (tr. 87), 4 thuộc tính cơ bản của chú ý là: sức tập trung của chú ý, sự bền vững của chú ý, sự phân phối chú ý và sự di chuyển chú ý. (“Sự phân tán” là hiện tượng trái ngược với tính bền vững).",
      tag: TAG_CH3
    },
    {
      id: "qz-tlh-26",
      question: "Hãy chỉ ra điều kiện nào là cần thiết để làm nảy sinh và duy trì sự chú ý có chủ định trong các ý dưới đây:",
      options: [
        "Độ mới lạ của kích thích",
        "Sự tương phản của tác nhân kích thích",
        "Sử dụng các tâm thế đang có ở chủ thể",
        "Xác định nhiệm vụ cần thực hiện để đạt mục đích tự giác"
      ],
      answerIndex: 3,
      explanation: "Chú ý có chủ định đòi hỏi xác định rõ mục đích, nhiệm vụ cần thực hiện và sự nỗ lực ý chí của bản thân (Giáo trình tr. 86). Các ý A, B, C là điều kiện gây chú ý không chủ định.",
      tag: TAG_CH3
    },
    {
      id: "qz-tlh-27",
      question: "Thầy giáo giảng bài hấp dẫn sự chú ý của học sinh đến mức không một em nào nghe thấy tiếng chuông báo hết giờ học. Trường hợp trên đã nói đến thuộc tính nào của chú ý?",
      options: [
        "Sức tập trung chú ý",
        "Sự bền vững của chú ý",
        "Sự phân phối chú ý",
        "Sự di chuyển chú ý"
      ],
      answerIndex: 0,
      explanation: "Sức tập trung chú ý là khả năng thu hẹp phạm vi ý thức vào đối tượng chính sâu sắc đến mức không nhận thấy các kích thích bên ngoài (như tiếng chuông báo hết giờ — Giáo trình tr. 87).",
      tag: TAG_CH3
    },
    {
      id: "qz-tlh-28",
      question: "Có những ý kiến cho rằng: “Một người có chú ý là người trong khi nói chuyện anh ta vẫn nhìn và nghe tất cả những gì xảy ra xung quanh mình”. Ý kiến trên đã đề cập đến thuộc tính nào của chú ý?",
      options: [
        "Sự di chuyển chú ý",
        "Sự tập trung chú ý",
        "Sự phân phối chú ý",
        "Sự phân tán chú ý"
      ],
      answerIndex: 2,
      explanation: "Sự phân phối chú ý là khả năng cùng một lúc chú ý đầy đủ đến nhiều đối tượng hoặc nhiều hoạt động khác nhau (vừa nói chuyện vừa nhìn, nghe xung quanh — Giáo trình tr. 87).",
      tag: TAG_CH3
    },
    {
      id: "qz-tlh-29",
      question: "Để làm tốt bài tập tiểu luận môn Tâm lý học ứng dụng Hoa buộc phải tìm đọc cuốn sách “Tư duy nhanh và chậm” của Daniel Kahneman. Tuy nhiên, mới chỉ đọc được vài chục trang, Hoa đã bị cuốn hút vào đọc sách tới mức quên ăn, quên ngủ. Hiện tượng đọc sách của Hoa thể hiện loại chú ý nào dưới đây?",
      options: [
        "Chú ý có sự chủ động",
        "Chú ý sau chủ động",
        "Chú ý có chủ định",
        "Chú ý sau chủ định"
      ],
      answerIndex: 3,
      explanation: "Chú ý sau chủ định ban đầu là chú ý có chủ định (buộc phải đọc để làm bài tập), nhưng sau đó do say mê, hứng thú với nội dung mà tự động bị cuốn hút, không cần căng thẳng ý chí nữa (Giáo trình tr. 86).",
      tag: TAG_CH3
    },
    {
      id: "qz-tlh-30",
      question: "Các nhà quảng cáo thường dùng những tấm biển khổ lớn với màu sắc nổi bật đặt tại những nơi đông người qua lại là nhằm vào loại chú ý nào của con người?",
      options: [
        "Chú ý không chủ định",
        "Chú ý có chủ định",
        "Chú ý không có ý thức",
        "Chú ý có ý thức"
      ],
      answerIndex: 0,
      explanation: "Kích thước lớn và màu sắc tương phản nổi bật là các yếu tố kích thích mạnh nhằm thu hút chú ý không chủ định một cách tự nhiên, không cần người xem phải cố gắng ý chí (Giáo trình tr. 85–86).",
      tag: TAG_CH3
    },
    {
      id: "qz-tlh-31",
      question: "Để học tập và làm việc hiệu quả, các chuyên gia tâm lí khuyên mọi người nên sắp xếp chỗ ngồi gọn gàng ngăn nắp ít đồ vật lạ nhằm tránh:",
      options: [
        "Sự di chuyển chú ý",
        "Sự tập trung chú ý",
        "Sự phân phối chú ý",
        "Sự phân tán chú ý"
      ],
      answerIndex: 3,
      explanation: "Đồ vật lạ, lộn xộn tạo ra các kích thích không chủ định làm chệch hướng ý thức khỏi nhiệm vụ chính — gây nên sự phân tán chú ý (làm giảm tính bền vững của chú ý).",
      tag: TAG_CH3
    },
    {
      id: "qz-tlh-32",
      question: "Trong quảng cáo sản phẩm mới để thu hút sự chú ý của người dùng đến sản phẩm, các nhà thiết kế quảng cáo thường quan tâm đến yếu tố nào dưới đây:",
      options: [
        "Độ tinh xảo của sản phẩm",
        "Độ mới lạ, độc đáo",
        "Độ thông dụng của sản phẩm",
        "Độ đặc biệt của sản phẩm"
      ],
      answerIndex: 1,
      explanation: "Độ mới lạ, độc đáo của kích thích là một trong những nguyên nhân hàng đầu gây ra chú ý không chủ định (Giáo trình tr. 85).",
      tag: TAG_CH3
    },
    {
      id: "qz-tlh-33",
      question: "Loại chú ý nào dưới đây không cần sự nỗ lực của bản thân?",
      options: [
        "Chú ý sau khi có chủ định",
        "Chú ý trong khi có chủ định",
        "Chú ý không chủ định",
        "Chú ý thiếu chủ định"
      ],
      answerIndex: 2,
      explanation: "Chú ý không chủ định là loại chú ý không có mục đích đặt trước và không cần sự nỗ lực ý chí của bản thân (Giáo trình tr. 85).",
      tag: TAG_CH3
    },
    {
      id: "qz-tlh-34",
      question: "Để đạt hiệu suất lao động, nâng cao chất lượng làm việc, con người cần có phẩm chất chú ý quan trọng nào trong những phẩm chất sau đây?",
      options: [
        "Tính bền vững của chú ý",
        "Tính tập trung của chú ý",
        "Tính phân phối của chú ý",
        "Tính di chuyển của chú ý"
      ],
      answerIndex: 1,
      explanation: "Tính (sức) tập trung của chú ý giúp người lao động dồn toàn bộ tâm trí vào đối tượng/nhiệm vụ chính, loại bỏ xao nhãng và giảm sai sót, qua đó nâng cao hiệu suất và chất lượng công việc.",
      tag: TAG_CH3
    },
    {
      id: "qz-tlh-35",
      question: "Trong câu chuyện lịch sử anh hùng dân tộc Phạm Ngũ Lão ngồi đan sọt giữa đường vì mải nghĩ việc nước mà không hề biết có đám lính dẹp đường đi qua. Đến khi bị anh lính xiên mũi giáo vào đùi làm chảy máu, ông mới giật mình ngẩng lên nhìn. Hình ảnh Phạm Ngũ Lão trong câu chuyện minh họa cho thuộc tính nào của sự chú ý?",
      options: [
        "Sức tập trung chú ý",
        "Sự bền vững của chú ý",
        "Sự phân phối chú ý",
        "Sự di chuyển chú ý"
      ],
      answerIndex: 0,
      explanation: "Mải suy nghĩ việc nước sâu sắc đến mức không hề nhận biết cả đoàn lính dẹp đường đi qua là minh họa điển hình cho cường độ (sức tập trung) rất cao của chú ý.",
      tag: TAG_CH3
    },
    {
      id: "qz-tlh-36",
      question: "Trong trưng bày sản phẩm / hàng hóa tại siêu thị (cửa hàng) người kinh doanh đã áp dụng cách bày hàng hóa như: các điểm giao của lối đi chính hoặc tại quầy thu ngân thường bày một số hàng hóa mới, hàng dễ tiêu thụ. Hiện tượng tâm lý ứng dụng trên được gọi là gì?",
      options: [
        "Chú ý sau chủ định",
        "Chú ý trước chủ định",
        "Chú ý không chủ định",
        "Chú ý có chủ định"
      ],
      answerIndex: 2,
      explanation: "Đặt hàng ở giao điểm lối đi chính và quầy thu ngân tận dụng sự xuất hiện trực tiếp trong tầm mắt để khơi gợi chú ý không chủ định của khách hàng (mua hàng ngẫu hứng).",
      tag: TAG_CH3
    },

    /* ======================================================================
       CHƯƠNG 6 · TRÍ NHỚ (CÂU 37–45)
       ====================================================================== */
    {
      id: "qz-tlh-37",
      question: "Đối tượng của trí nhớ được thể hiện đầy đủ nhất trong luận điểm nào?",
      options: [
        "Các thuộc tính bên ngoài, các mối liên hệ không gian, thời gian của thế giới mà con người đã tri giác.",
        "Các cảm xúc, tình cảm, thái độ mà con người đã trải qua.",
        "Kinh nghiệm của con người.",
        "Các kết quả mà con người tạo ra trong tư duy, tưởng tượng."
      ],
      answerIndex: 2,
      explanation: "Trí nhớ là quá trình tâm lí phản ánh những kinh nghiệm đã có của cá nhân dưới hình thức biểu tượng (Giáo trình tr. 178). “Kinh nghiệm” bao trùm cả tri thức, hình ảnh, cảm xúc lẫn hành động vận động (cả A, B, D).",
      tag: TAG_CH6
    },
    {
      id: "qz-tlh-38",
      question: "Tiêu chí để phân loại trí nhớ thành trí nhớ ngắn hạn, trí nhớ dài hạn và trí nhớ thao tác là:",
      options: [
        "Mức độ kéo dài của sự giữ gìn tài liệu đối với hoạt động",
        "Tính chất của tính tích cực tâm lí nổi bật nhất trong một hoạt động nào đó",
        "Tính chất mục đích của hoạt động",
        "Giác quan đóng vai trò chủ đạo trong trí nhớ."
      ],
      answerIndex: 0,
      explanation: "Dựa vào thời gian (mức độ kéo dài) lưu giữ tài liệu phục vụ hoạt động, người ta chia thành trí nhớ ngắn hạn, trí nhớ dài hạn và trí nhớ thao tác (Giáo trình tr. 183). (Đề gốc đánh nhầm nhãn a, b, b, c; đã chuẩn hóa thành A, B, C, D).",
      tag: TAG_CH6
    },
    {
      id: "qz-tlh-39",
      question: "Bộ nhớ nào có khả năng lưu giữ thông tin gần như không giới hạn?",
      options: [
        "Trí nhớ giác quan",
        "Trí nhớ ngắn hạn",
        "Trí nhớ dài hạn",
        "Tất cả các bộ nhớ"
      ],
      answerIndex: 2,
      explanation: "Trí nhớ dài hạn có dung lượng và thời gian lưu giữ gần như không giới hạn; trong khi trí nhớ giác quan tồn tại rất ngắn (vài phần giây đến vài giây) và trí nhớ ngắn hạn chỉ giữ được khoảng 7 ± 2 đơn vị thông tin.",
      tag: TAG_CH6
    },
    {
      id: "qz-tlh-40",
      question: "Khi bạn ở trong một cuộc hội thoại tiếng Anh, bạn sẽ cần nhớ đủ nội dung của mỗi câu để hiểu những gì họ nói và quyết định cách trả lời tốt nhất. Những câu hội thoại tiếng Anh được lưu giữ chủ yếu tại:",
      options: [
        "Trí nhớ giác quan",
        "Trí nhớ ngắn hạn",
        "Trí nhớ dài hạn",
        "Tất cả bộ nhớ"
      ],
      answerIndex: 1,
      explanation: "Lưu giữ tạm thời nội dung từng câu nói để xử lý và phản hồi tức thời trong cuộc hội thoại là chức năng điển hình của trí nhớ ngắn hạn (trí nhớ làm việc).",
      tag: TAG_CH6
    },
    {
      id: "qz-tlh-41",
      question: "Phát biểu nào không là đặc trưng của trí nhớ dài hạn?",
      options: [
        "Những ký ức được truy cập thường xuyên trở nên mạnh mẽ hơn và dễ nhớ hơn",
        "Các trải nghiệm được lưu giữ ở trạng thái cố định vĩnh viễn",
        "Trí nhớ dài hạn có khả năng lưu giữ thông tin gần như không giới hạn",
        "Các kí ức dài hạn được kích hoạt lại và diễn tập trong giấc ngủ."
      ],
      answerIndex: 1,
      explanation: "Ký ức dài hạn KHÔNG cố định vĩnh viễn mà mang tính tái cấu trúc: mỗi lần nhớ lại chúng có thể được củng cố, biến đổi hoặc bị mai một dần theo thời gian.",
      tag: TAG_CH6
    },
    {
      id: "qz-tlh-42",
      question: "Theo mô hình của Baddeley và Hitch (1974), trí nhớ làm việc là sự diễn giải rõ hơn bộ nhớ nào dưới đây:",
      options: [
        "Trí nhớ giác quan",
        "Trí nhớ ngắn hạn",
        "Trí nhớ dài hạn",
        "Tất cả bộ nhớ"
      ],
      answerIndex: 1,
      explanation: "Mô hình trí nhớ làm việc (Working Memory) của Baddeley & Hitch (1974) mở rộng và làm rõ cơ chế xử lý thông tin chủ động của trí nhớ ngắn hạn (gồm bộ điều hành trung tâm, vòng âm vị, bảng phác thảo thị giác–không gian).",
      tag: TAG_CH6
    },
    {
      id: "qz-tlh-43",
      question: "Khi bạn vừa nghe được một số điện thoại và bạn liên tục nhẩm đi nhẩm lại nó để tìm bút ghi lại số điện thoại đó. Số điện thoại ấy được lưu giữ chủ yếu tại:",
      options: [
        "Trí nhớ giác quan",
        "Trí nhớ ngắn hạn",
        "Trí nhớ dài hạn",
        "Tất cả bộ nhớ"
      ],
      answerIndex: 1,
      explanation: "Việc lặp nhẩm duy trì (maintenance rehearsal) giữ số điện thoại tạm thời trong vòng âm vị của trí nhớ ngắn hạn cho đến khi bạn ghi chép xong.",
      tag: TAG_CH6
    },
    {
      id: "qz-tlh-44",
      question: "Một học sinh đang trả lời câu hỏi về bộ môn lịch sử được giao từ tuần trước và đã nhớ lại được 70% nội dung trong sách giáo khoa. Sau một tháng trả lời cũng câu hỏi đó nhưng chỉ nhớ được 45% tài liệu. Hãy xác định xem quá trình nào của trí nhớ được thể hiện trong một hành động được mô tả trên đây?",
      options: [
        "Quá trình giữ gìn",
        "Quá trình nhớ lại",
        "Quá trình ghi nhớ",
        "Sự quên"
      ],
      answerIndex: 0,
      explanation: "Mức độ tài liệu còn lại từ 70% (sau 1 tuần) giảm xuống 45% (sau 1 tháng) thể hiện hiệu quả lưu giữ và hao hụt theo thời gian của quá trình giữ gìn (đường cong lưu giữ/quên Ebbinghaus — Giáo trình tr. 192).",
      tag: TAG_CH6
    },
    {
      id: "qz-tlh-45",
      question: "Trong một buổi kiểm tra môn toán, một học sinh rất lâu không nhớ được công thức cần thiết. Giáo viên chỉ cần nhắc một phần công thức là đủ để em đó xác định ngay “Đó là hằng đẳng thức đáng nhớ”.",
      options: [
        "Quá trình nhớ lại",
        "Quá trình giữ gìn",
        "Quá trình ghi nhớ",
        "Sự quên"
      ],
      answerIndex: 0,
      explanation: "Khi có gợi ý (nhắc một phần công thức), học sinh tái hiện lại được tri thức đã học — trong 4 lựa chọn, “quá trình nhớ lại” là quá trình thuộc khâu tái hiện (bao gồm nhận lại và nhớ lại).",
      tag: TAG_CH6
    },

    /* ======================================================================
       CHƯƠNG 4 · CẢM GIÁC & TRI GIÁC (CÂU 46–76)
       ====================================================================== */
    {
      id: "qz-tlh-46",
      question: "Nhận thức cảm tính là một quá trình phản ánh những thuộc tính như thế nào của sự vật và hiện tượng?",
      options: [
        "Mối liên hệ có tính bản chất",
        "Mối liên hệ có tính quy luật",
        "Thuộc tính bên trong, khái quát",
        "Thuộc tính bề ngoài, cụ thể"
      ],
      answerIndex: 3,
      explanation: "Nhận thức cảm tính (cảm giác và tri giác) chỉ phản ánh các thuộc tính bề ngoài, trực quan, cụ thể của sự vật khi chúng đang trực tiếp tác động vào giác quan (Giáo trình tr. 91–95).",
      tag: TAG_CH4_CG
    },
    {
      id: "qz-tlh-47",
      question: "Tri giác là một quá trình phản ánh những thuộc tính như thế nào của sự vật và hiện tượng?",
      options: [
        "Mối liên hệ mang tính bản chất",
        "Mối liên hệ mang tính quy luật",
        "Từng thuộc tính riêng lẻ bề ngoài",
        "Trọn vẹn các thuộc tính bề ngoài"
      ],
      answerIndex: 3,
      explanation: "Tri giác phản ánh trọn vẹn các thuộc tính bề ngoài của sự vật, hiện tượng trong một cấu trúc chỉnh thể khi chúng tác động trực tiếp vào giác quan (Giáo trình tr. 94).",
      tag: TAG_CH4_CG
    },
    {
      id: "qz-tlh-48",
      question: "Đặc điểm thể hiện sự khác biệt căn bản của tri giác so với cảm giác là:",
      options: [
        "Phản ánh từng thuộc tính bên ngoài của sự vật, hiện tượng.",
        "Phản ánh trọn vẹn các thuộc tính bề ngoài.",
        "Sự phản ánh khi sự vật hiện tượng tác động trực tiếp vào giác quan.",
        "Sự phản ánh của chủ thể đối với thế giới bên ngoài."
      ],
      answerIndex: 1,
      explanation: "Cảm giác phản ánh từng thuộc tính riêng lẻ, còn tri giác phản ánh trọn vẹn các thuộc tính bề ngoài của sự vật, hiện tượng thành hình ảnh chỉnh thể (Giáo trình tr. 94).",
      tag: TAG_CH4_CG
    },
    {
      id: "qz-tlh-49",
      question: "Hiện tượng tâm lý nào sau đây sẽ xuất hiện khi con người phản ánh các thuộc tính riêng lẻ, bề ngoài của sự vật hiện tượng đang tác động trực tiếp vào giác quan của họ?",
      options: [
        "Tư duy",
        "Tưởng tượng",
        "Tri giác",
        "Cảm giác"
      ],
      answerIndex: 3,
      explanation: "Định nghĩa cảm giác (Giáo trình tr. 91): là quá trình tâm lí phản ánh từng thuộc tính riêng lẻ, bề ngoài của sự vật, hiện tượng đang trực tiếp tác động vào giác quan. (Đề gốc đánh nhầm nhãn a, b, b, c và “Tượng tượng”; đã chuẩn hóa thành A, B, C, D).",
      tag: TAG_CH4_CG
    },
    {
      id: "qz-tlh-50",
      question: "Dựa vào cách phân loại nào, người ta chia tri giác của con người ra làm tri giác nhìn, tri giác nghe, tri giác ngửi, tri giác nếm, tri giác sờ mó?",
      options: [
        "Tính mục đích khi tri giác",
        "Cơ quan phân tích tri giác",
        "Thuộc tính của đối tượng tri giác",
        "Đối tượng tri giác"
      ],
      answerIndex: 1,
      explanation: "Cách chia nhìn (thị giác), nghe (thính giác), ngửi (khứu giác), nếm (vị giác), sờ mó (xúc giác) dựa trên cơ quan phân tích giữ vai trò chủ đạo trong quá trình tri giác.",
      tag: TAG_CH4_CG
    },
    {
      id: "qz-tlh-51",
      question: "“Hình ảnh trực quan mà tri giác đem lại bao giờ cũng thuộc về một sự vật hiện tượng nhất định nào đó của thế giới bên ngoài” là biểu hiện của quy luật tri giác nào?",
      options: [
        "Tính đối tượng",
        "Tính lựa chọn",
        "Tính ý nghĩa",
        "Tính ổn định"
      ],
      answerIndex: 0,
      explanation: "Quy luật tính đối tượng của tri giác khẳng định hình ảnh tri giác luôn gắn liền và hướng về một sự vật, hiện tượng xác định trong thế giới khách quan (Giáo trình tr. 100).",
      tag: TAG_CH4_CG
    },
    {
      id: "qz-tlh-52",
      question: "Phản ánh một vài đối tượng nào đó trong vô số những sự vật, hiện tượng xung quanh là biểu hiện của quy luật tri giác nào?",
      options: [
        "Tính lựa chọn",
        "Tính ý nghĩa",
        "Tính ổn định",
        "Tổng giác"
      ],
      answerIndex: 0,
      explanation: "Quy luật tính lựa chọn của tri giác là khả năng tách đối tượng cần tri giác ra khỏi bối cảnh xung quanh (Giáo trình tr. 101).",
      tag: TAG_CH4_CG
    },
    {
      id: "qz-tlh-53",
      question: "“Khả năng phản ánh sự vật một cách không đổi khi điều kiện tri giác bị thay đổi” là biểu hiện của quy luật tri giác nào?",
      options: [
        "Tính ý nghĩa",
        "Tính ổn định",
        "Tổng giác",
        "Ảo ảnh tri giác"
      ],
      answerIndex: 1,
      explanation: "Quy luật tính ổn định của tri giác giúp ta nhận ra kích thước, hình dạng, màu sắc sự vật tương đối không đổi dù khoảng cách, góc nhìn hay ánh sáng thay đổi (Giáo trình tr. 102).",
      tag: TAG_CH4_CG
    },
    {
      id: "qz-tlh-54",
      question: "“Sự phản ánh sai lệch các sự vật, hiện tượng một cách khách quan của con người” là biểu hiện của quy luật tri giác nào?",
      options: [
        "Tính đối tượng",
        "Tính lựa chọn",
        "Tổng giác",
        "Ảo ảnh tri giác"
      ],
      answerIndex: 3,
      explanation: "Ảo ảnh tri giác (khác với ảo giác bệnh lý) là sự phản ánh sai lệch về đối tượng một cách khách quan do điều kiện vật lý hoặc bối cảnh tri giác gây ra (Giáo trình tr. 103–104).",
      tag: TAG_CH4_CG
    },
    {
      id: "qz-tlh-55",
      question: "“Tri giác chịu ảnh hưởng nội dung của đời sống tâm lý con người, vào đặc điểm nhân cách của họ” là biểu hiện của quy luật tri giác nào?",
      options: [
        "Tính ý nghĩa",
        "Tính ổn định",
        "Tổng giác",
        "Ảo giác"
      ],
      answerIndex: 2,
      explanation: "Quy luật tổng giác khẳng định ngoài kích thích hiện tại, tri giác còn phụ thuộc vào toàn bộ nội dung đời sống tâm lí, vốn kinh nghiệm, nhu cầu và nhân cách của chủ thể (Giáo trình tr. 103).",
      tag: TAG_CH4_CG
    },
    {
      id: "qz-tlh-56",
      question: "Luận điểm nào không đúng về hiện tượng ảo ảnh trong tri giác?",
      options: [
        "Cho hình ảnh tri giác sai lệch về đối tượng.",
        "Không cần thiết trong đời sống con người.",
        "Phụ thuộc vào bối cảnh tri giác.",
        "Ít xảy ra nhưng vẫn là quy luật."
      ],
      answerIndex: 1,
      explanation: "Ảo ảnh tri giác được ứng dụng rất nhiều và hữu ích trong đời sống (kiến trúc, nội thất, thiết kế thời trang, điện ảnh, nghệ thuật sân khấu…), nên nói “không cần thiết” là sai (Giáo trình tr. 104).",
      tag: TAG_CH4_CG
    },
    {
      id: "qz-tlh-57",
      question: "Sau khi tiếp nhận kích thích, cơ quan thị giác đưa thông tin lên não bộ dưới dạng xung thần kinh nào sau đây?",
      options: [
        "Sóng âm thanh",
        "Sóng ánh sáng",
        "Phản ứng hóa học",
        "Áp lực, nhiệt độ"
      ],
      answerIndex: 1,
      explanation: "Trong 4 dạng kích thích đặc hiệu, cơ quan thị giác tiếp nhận thông tin từ sóng ánh sáng (thính giác: sóng âm; vị giác/khứu giác: hóa học; da: áp lực, nhiệt độ).",
      tag: TAG_CH4_CG
    },
    {
      id: "qz-tlh-58",
      question: "Loại cảm giác nào thuộc nhóm cảm giác bên ngoài?",
      options: [
        "Cảm giác vận động.",
        "Cảm giác nén.",
        "Cảm giác sờ mó.",
        "Cảm giác rung."
      ],
      answerIndex: 2,
      explanation: "Cảm giác bên ngoài gồm nhìn, nghe, ngửi, nếm và cảm giác da (sờ mó, đụng chạm, nhiệt độ, đau bề mặt). Vận động, rung, nén/thăng bằng thuộc nhóm cảm giác bên trong cơ thể.",
      tag: TAG_CH4_CG
    },
    {
      id: "qz-tlh-59",
      question: "Cảm giác nào sau đây liên quan đến việc duy trì cân bằng?",
      options: [
        "Cảm giác đau",
        "Cảm giác bên trong cơ thể",
        "Cảm giác thăng bằng",
        "Cảm giác vận động"
      ],
      answerIndex: 2,
      explanation: "Cảm giác thăng bằng (do cơ quan tiền đình ở tai trong đảm nhiệm) phản ánh vị trí và chuyển động của đầu, cơ thể trong không gian nhằm giữ tư thế thăng bằng.",
      tag: TAG_CH4_CG
    },
    {
      id: "qz-tlh-60",
      question: "Cách hiểu nào sau đây đúng với ngưỡng cảm giác?",
      options: [
        "Ngưỡng cảm giác là giới hạn mà ở đó kích thích gây được cảm giác",
        "Mỗi giác quan ứng với một loại kích thích nhất định có ngưỡng cảm giác như nhau ở tất cả mọi người",
        "Ngưỡng cảm giác không thay đổi trong cuộc sống",
        "Tất cả đáp án trên"
      ],
      answerIndex: 0,
      explanation: "Ngưỡng cảm giác là giới hạn cường độ kích thích (ngưỡng dưới và ngưỡng trên) mà ở đó kích thích gây được cảm giác (Giáo trình tr. 97). Ngưỡng có thể khác nhau giữa mỗi người và thay đổi theo rèn luyện, trạng thái cơ thể.",
      tag: TAG_CH4_CG
    },
    {
      id: "qz-tlh-61",
      question: "Ngưỡng cảm giác sai biệt được hiểu là:",
      options: [
        "Cường độ kích thích tối thiểu gây ra được cảm giác",
        "Cường độ kích thích tối đa gây ra được cảm giác",
        "Mức độ chênh lệch tối thiểu về cường độ kích thích để phân biệt được chúng",
        "Mức độ chênh lệch tối đa về cường độ kích thích để phân biệt được chúng"
      ],
      answerIndex: 2,
      explanation: "Ngưỡng sai biệt là mức độ chênh lệch tối thiểu về cường độ hoặc tính chất giữa hai kích thích để giác quan đủ khả năng phân biệt sự khác nhau giữa chúng (Giáo trình tr. 98).",
      tag: TAG_CH4_CG
    },
    {
      id: "qz-tlh-62",
      question: "Khi ta đi từ chỗ sáng (cường độ kích thích mạnh) vào chỗ tối (cường độ kích thích yếu) lúc đầu ta chưa nhìn thấy rõ, sau vài giây (độ nhạy cảm thị giác tăng lên) mới nhìn thấy rõ hơn. Hiện tượng này là do độ nhạy cảm của cảm giác nhìn:",
      options: [
        "Tăng độ nhạy cảm của cảm giác nhìn",
        "Giảm độ nhạy cảm của cảm giác nhìn",
        "Không thay đổi",
        "Tất cả đáp án trên"
      ],
      answerIndex: 0,
      explanation: "Theo quy luật thích ứng (Giáo trình tr. 99), khi cường độ kích thích giảm (vào chỗ tối), độ nhạy cảm của thị giác tăng lên dần nên sau vài giây ta nhìn thấy rõ hơn.",
      tag: TAG_CH4_CG
    },
    {
      id: "qz-tlh-63",
      question: "Các chỉ dẫn và ghi chú đầy đủ ở các thiết bị máy móc hoặc đồ dùng trong sinh hoạt được ứng dụng quy luật gì trong tri giác?",
      options: [
        "Quy luật lựa chọn",
        "Quy luật trọn vẹn",
        "Quy luật ý nghĩa",
        "Qui luật tính đối tượng"
      ],
      answerIndex: 2,
      explanation: "Ghi chú, nhãn hướng dẫn giúp người dùng gọi tên, hiểu đúng chức năng và ý nghĩa của từng nút/bộ phận trên máy móc — ứng dụng quy luật tính ý nghĩa của tri giác (Giáo trình tr. 102).",
      tag: TAG_CH4_CG
    },
    {
      id: "qz-tlh-64",
      question: "Hãy giải thích việc giáo viên dùng bút đỏ để chấm bài là ứng dụng qui luật nào của tri giác:",
      options: [
        "Quy luật tính lựa chọn",
        "Quy luật ảo ảnh tri giác",
        "Qui luật tính ý nghĩa",
        "Quy luật tính tổng giác"
      ],
      answerIndex: 0,
      explanation: "Màu mực đỏ tương phản mạnh với nền giấy trắng và mực xanh/đen, giúp tách nét chữa bài (đối tượng) nổi bật khỏi phần còn lại (bối cảnh) — ứng dụng quy luật tính lựa chọn của tri giác (Giáo trình tr. 101).",
      tag: TAG_CH4_CG
    },
    {
      id: "qz-tlh-65",
      question: "Các nhà thiết kế thời trang khuyên rằng: Với người gầy nên mặc trang phục có đường kẻ ngang và với những người béo nên chọn trang phục có họa tiết kẻ sọc hoặc kẻ dọc. Lời khuyên được đề xuất dựa trên quy luật nào của tri giác?",
      options: [
        "Tính ổn định",
        "Tính có ý nghĩa",
        "Ảo ảnh tri giác",
        "Tổng giác"
      ],
      answerIndex: 2,
      explanation: "Kẻ ngang tạo ảo ảnh bề ngang rộng hơn, kẻ dọc tạo ảo ảnh thon dài hơn — ứng dụng trực tiếp quy luật ảo ảnh tri giác vào thiết kế trang phục (Giáo trình tr. 104).",
      tag: TAG_CH4_CG
    },
    {
      id: "qz-tlh-66",
      question: "Ăn mãi một món dù ngon đến đâu cũng thấy bình thường. Đó là do quy luật nào của cảm giác quy định?",
      options: [
        "Thích ứng",
        "Thích nghi",
        "Tác động qua lại",
        "Ngưỡng cảm giác"
      ],
      answerIndex: 0,
      explanation: "Khi một kích thích (mùi vị món ăn) tác động kéo dài không đổi, độ nhạy cảm của vị giác giảm dần khiến cảm giác ngon nhạt bớt — đó là quy luật thích ứng của cảm giác (Giáo trình tr. 98–99).",
      tag: TAG_CH4_CG
    },
    {
      id: "qz-tlh-67",
      question: "Để giảm thiểu cảm giác bị khô và mỏi mắt khi ngồi trước màn hình máy tính, nhiều nghiên cứu đã chỉ ra rằng khoảng cách thích hợp nhất từ mắt đến màn hình là 50 cm. Kết quả này phản ánh nhiều hơn đến quy luật nào của cảm giác?",
      options: [
        "Quy luật ngưỡng cảm giác",
        "Quy luật thích ứng của cảm giác",
        "Quy luật về sự tác động qua lại lẫn nhau giữa các cảm giác",
        "Tất cả các quy luật trên"
      ],
      answerIndex: 0,
      explanation: "Khoảng cách 50 cm giữ kích thích ánh sáng và góc nhìn nằm trong vùng phản ánh tối ưu giữa ngưỡng dưới và ngưỡng trên của thị giác, tránh mỏi mắt do kích thích quá gần/mạnh hoặc quá xa/yếu.",
      tag: TAG_CH4_CG
    },
    {
      id: "qz-tlh-68",
      question: "Người kỹ sư khi thiết kế bộ phận chỉ báo có kim chỉ và bộ phận chỉ báo bằng đồng hồ phải chú ý đến: “Thời gian lộ sáng dưới 0.5 giây thì mặt số chuyển động, kim cố định sẽ giúp con người đọc chính xác; Thời gian lộ sáng trên 0.5 giây dẫn tới kim chuyển động, còn bảng chia độ mặt số cố định đứng yên là tốt hơn”. Ứng dụng trên thuộc quá trình nhận thức nào?",
      options: [
        "Cảm giác",
        "Tri giác",
        "Tư duy",
        "Tưởng tượng"
      ],
      answerIndex: 1,
      explanation: "Việc đọc hiểu trọn vẹn mặt đồng hồ, kim chỉ và vạch chia độ trong không gian và thời gian là quá trình tri giác (tri giác không gian, vận động và thời gian).",
      tag: TAG_CH4_CG
    },
    {
      id: "qz-tlh-69",
      question: "Trong khi thuyết trình, diễn giả cần phải nói rõ ràng, ngắn gọn và âm lượng tới thính giả đủ nghe là 1000 Hz. Quy luật nào của cảm giác đã xuất hiện trong tình huống trên?",
      options: [
        "Tác động qua lại của các cảm giác",
        "Ngưỡng cảm giác",
        "Thích ứng của cảm giác",
        "Không đủ thông tin để xác định"
      ],
      answerIndex: 1,
      explanation: "Theo Giáo trình Tâm lý học đại cương (tr. 98), vùng phản ánh tốt nhất (nhạy nhất) của thính giác người nằm quanh tần số 1000 Hz — ứng dụng trực tiếp quy luật ngưỡng cảm giác.",
      tag: TAG_CH4_CG
    },
    {
      id: "qz-tlh-70",
      question: "Hãy tìm màu phấn tương phản nhất khi viết chữ, viết số trên bảng màu xanh, màu đen:",
      options: [
        "Phấn ghi",
        "Phấn trắng",
        "Phấn đỏ",
        "Phấn tím"
      ],
      answerIndex: 1,
      explanation: "Phấn trắng có độ tương phản sáng–tối cao nhất so với nền bảng xanh đậm hoặc đen, giúp tối ưu hóa quy luật tính lựa chọn của tri giác.",
      tag: TAG_CH4_CG
    },
    {
      id: "qz-tlh-71",
      question: "Khi mất điện, lúc đầu bạn sẽ không nhìn thấy gì sau đó sẽ nhìn thấy mọi vật rõ hơn. Đó là quy luật nào của cảm giác?",
      options: [
        "Tác động qua lại của các cảm giác",
        "Ngưỡng cảm giác",
        "Thích ứng của cảm giác",
        "Không đủ thông tin để xác định"
      ],
      answerIndex: 2,
      explanation: "Khi môi trường đột ngột tối (cường độ ánh sáng giảm mạnh), mắt dần tăng độ nhạy cảm để nhìn rõ hơn — biểu hiện kinh điển của quy luật thích ứng cảm giác (Giáo trình tr. 99).",
      tag: TAG_CH4_CG
    },
    {
      id: "qz-tlh-72",
      question: "“Khi dấp nước lạnh lên mặt thì độ tinh mắt của người phi công tăng lên” là biểu hiện quy luật nào?",
      options: [
        "Sự thích ứng của cảm giác",
        "Ngưỡng cảm giác",
        "Sự tác động lẫn nhau giữa các cảm giác",
        "Tất cả các đáp án trên"
      ],
      answerIndex: 2,
      explanation: "Kích thích nhiệt/xúc giác yếu (nước lạnh trên da mặt) làm tăng độ nhạy cảm của một giác quan khác (thị giác) — đúng theo quy luật tác động qua lại giữa các cảm giác (Giáo trình tr. 99).",
      tag: TAG_CH4_CG
    },
    {
      id: "qz-tlh-73",
      question: "“Người công nhân đốt máy xe lửa hay thợ luyện kim có thể làm việc hàng giờ dưới nhiệt độ 50–60°C” thể hiện nội dung quy luật nào dưới đây:",
      options: [
        "Quy luật về ngưỡng cảm giác",
        "Quy luật về sự thích ứng của cảm giác",
        "Quy luật về sự tác động qua lại giữa các cảm giác",
        "Tất cả các đáp án trên"
      ],
      answerIndex: 1,
      explanation: "Cường độ kích thích nhiệt độ cao kéo dài khiến độ nhạy cảm nhiệt của cơ thể giảm xuống để chịu đựng được môi trường khắc nghiệt — đó là sự thích ứng của cảm giác (Giáo trình tr. 99).",
      tag: TAG_CH4_CG
    },
    {
      id: "qz-tlh-74",
      question: "Để khách hàng quan sát sản phẩm rõ nhất, độ cao được khuyến cáo đối với người châu Á không nên cao quá 1,5 m so với mặt đất. Khuyến cáo này được các chuyên gia quản trị học kinh doanh đề xuất đã dựa trên lý thuyết tâm lý nào trong tri giác:",
      options: [
        "Tính trọn vẹn",
        "Tính bề ngoài của sự vật, hiện tượng",
        "Tính trực tiếp",
        "Tính tích cực, tự giác"
      ],
      answerIndex: 0,
      explanation: "Bố trí kệ hàng ngang tầm mắt (≤ 1,5 m phù hợp vóc dáng người châu Á) giúp khách hàng bao quát và thu nhận đầy đủ, trọn vẹn hình ảnh sản phẩm mà không bị che khuất hay mỏi cổ.",
      tag: TAG_CH4_CG
    },
    {
      id: "qz-tlh-75",
      question: "Hãy giải thích yêu cầu trong nghề Sư phạm: “Mọi tác động trong dạy học và trong giáo dục phải đủ ngưỡng thì mới mang lại hiệu quả giáo dục” là ứng dụng qui luật nào của cảm giác?",
      options: [
        "Tác động qua lại của các cảm giác",
        "Ngưỡng cảm giác",
        "Thích ứng của cảm giác",
        "Không đủ thông tin để xác định"
      ],
      answerIndex: 1,
      explanation: "Tác động dạy học quá yếu (dưới ngưỡng) sẽ không gây được phản ứng nhận thức, còn quá mạnh (vượt ngưỡng trên) sẽ gây quá tải/ức chế — đây là ứng dụng quy luật ngưỡng cảm giác.",
      tag: TAG_CH4_CG
    },
    {
      id: "qz-tlh-76",
      question: "Quy luật nào của tri giác đã được sử dụng trong tình huống sau: khi muốn người sử dụng thang máy không có cảm giác chật, hẹp người kỹ sư đã lắp thêm gương bên trong thang máy.",
      options: [
        "Quy luật về tính có ý nghĩa",
        "Quy luật ảo ảnh tri giác",
        "Quy luật tính lựa chọn",
        "Quy luật tổng giác"
      ],
      answerIndex: 1,
      explanation: "Phản chiếu hình ảnh qua gương tạo ảo ảnh không gian sâu và rộng hơn thực tế, giúp giảm cảm giác chật chội, bí bách — ứng dụng quy luật ảo ảnh tri giác trong kiến trúc/nội thất.",
      tag: TAG_CH4_CG
    },

    /* ======================================================================
       CHƯƠNG 4 · TƯ DUY & TƯỞNG TƯỢNG (CÂU 77–100)
       ====================================================================== */
    {
      id: "qz-tlh-77",
      question: "Hãy đánh dấu vào mệnh đề đúng với tư duy:",
      options: [
        "Xuất hiện khi tính bất định của tình huống có vấn đề ít (dữ liệu rõ ràng, đầy đủ)",
        "Xuất hiện khi tính bất định của tình huống có vấn đề lớn (dữ liệu không rõ ràng, không đầy đủ)",
        "Sáng tạo ra hình ảnh mới bằng các thủ thuật đặc biệt",
        "Sản phẩm tạo ra là các biểu tượng"
      ],
      answerIndex: 0,
      explanation: "Theo Giáo trình Tâm lý học đại cương (tr. 129), tư duy nảy sinh khi tính bất định của tình huống có vấn đề ít (dữ liệu rõ ràng, đủ để suy luận logic chặt chẽ); còn khi tính bất định lớn thì tưởng tượng sẽ chiếm ưu thế. C và D là đặc trưng của tưởng tượng.",
      tag: TAG_CH4_TD
    },
    {
      id: "qz-tlh-78",
      question: "Tìm dấu hiệu không phù hợp với quá trình tư duy của con người.",
      options: [
        "Phản ánh những trải nghiệm của cuộc sống.",
        "Phản ánh hiện thực bằng con đường gián tiếp.",
        "Kết quả nhận thức mang tính khái quát.",
        "Diễn ra theo một quá trình."
      ],
      answerIndex: 0,
      explanation: "“Phản ánh những trải nghiệm của cuộc sống” là định nghĩa của trí nhớ, không phải tư duy. Ba phương án B, C, D đều là đặc điểm cốt lõi của tư duy.",
      tag: TAG_CH4_TD
    },
    {
      id: "qz-tlh-79",
      question: "Ý nào không phản ánh đúng vai trò của tư duy đối với con người?",
      options: [
        "Giúp con người hành động có ý thức.",
        "Không bao giờ sai lầm trong nhận thức.",
        "Mở rộng vô hạn phạm vi nhận thức của con người.",
        "Giúp con người vượt khỏi sự thích nghi thụ động với môi trường."
      ],
      answerIndex: 1,
      explanation: "Tư duy vẫn có thể mắc sai lầm do thiếu dữ liệu, định kiến hoặc lỗi suy luận logic — nên khẳng định “không bao giờ sai lầm” là sai.",
      tag: TAG_CH4_TD
    },
    {
      id: "qz-tlh-80",
      question: "Tư duy là quá trình phản ánh các thuộc tính như thế nào của sự vật, hiện tượng?",
      options: [
        "Riêng lẻ bề ngoài",
        "Trọn vẹn bề ngoài",
        "Bản chất, mối liên hệ, quan hệ có tính quy luật mà ta đã biết",
        "Bản chất, mối liên hệ, quan hệ có tính quy luật mà trước đó ta chưa biết"
      ],
      answerIndex: 3,
      explanation: "Giáo trình Tâm lý học đại cương (tr. 107) nêu rõ: tư duy phản ánh những thuộc tính bản chất, những mối liên hệ và quan hệ có tính quy luật mà trước đó ta chưa biết.",
      tag: TAG_CH4_TD
    },
    {
      id: "qz-tlh-81",
      question: "Sản phẩm của quá trình tư duy là gì?",
      options: [
        "Biểu tượng mới",
        "Biểu tượng đã có",
        "Hình ảnh",
        "Lập luận, phán đoán, suy luận"
      ],
      answerIndex: 3,
      explanation: "Sản phẩm của tư duy là khái niệm, phán đoán, suy luận (lập luận logic — Giáo trình tr. 130). Biểu tượng mới là của tưởng tượng; biểu tượng đã có là của trí nhớ; hình ảnh trực quan là của cảm giác/tri giác.",
      tag: TAG_CH4_TD
    },
    {
      id: "qz-tlh-82",
      question: "Trong quá trình tư duy nhằm xem xét sự đúng đắn của các giả thuyết để khẳng định (hoặc phủ định) giả thuyết là biểu hiện của giai đoạn nào:",
      options: [
        "Xác định và biểu đạt vấn đề",
        "Xuất hiện các liên tưởng",
        "Sàng lọc liên tưởng và hình thành giả thuyết",
        "Kiểm tra giả thuyết"
      ],
      answerIndex: 3,
      explanation: "Kiểm tra giả thuyết là khâu xem xét tính đúng đắn để khẳng định (giải quyết xong vấn đề), phủ định (tìm giả thuyết khác) hoặc chính xác hóa giả thuyết (Giáo trình tr. 115).",
      tag: TAG_CH4_TD
    },
    {
      id: "qz-tlh-83",
      question: "Tư duy khác tưởng tượng chủ yếu ở đặc điểm nào:",
      options: [
        "Làm cho hoạt động con người có ý thức.",
        "Sự chặt chẽ trong cách giải quyết vấn đề.",
        "Liên quan đến nhận thức cảm tính.",
        "Cả a, b, c."
      ],
      answerIndex: 1,
      explanation: "Cả tư duy và tưởng tượng đều làm hoạt động có ý thức và đều gắn với nhận thức cảm tính. Điểm khác biệt chính là tính chặt chẽ, logic trong giải quyết vấn đề của tư duy so với tính đột biến, bay bổng hơn của tưởng tượng (Giáo trình tr. 123 & 131).",
      tag: TAG_CH4_TD
    },
    {
      id: "qz-tlh-84",
      question: "Bạn đang cố gắng sử dụng các định luật vật lí để chứng minh tại sao xe máy thường bị trượt ngã khi người lái phanh cứng bánh xe phía sau. Điều này phản ánh hiện tượng tâm lý nào dưới đây?",
      options: [
        "Quá trình cảm giác",
        "Quá trình tri giác",
        "Quá trình tưởng tượng",
        "Quá trình tư duy"
      ],
      answerIndex: 3,
      explanation: "Vận dụng các định luật (tri thức khái quát, quy luật nhân quả) để suy luận và giải thích nguyên nhân vật lí là biểu hiện điển hình của quá trình tư duy.",
      tag: TAG_CH4_TD
    },
    {
      id: "qz-tlh-85",
      question: "Trong hành động tư duy, việc thực hiện các thao tác (phân tích - tổng hợp; so sánh; trừu tượng hoá và khái quát hoá) thường diễn ra như thế nào?",
      options: [
        "Linh hoạt tuỳ theo nhiệm vụ tư duy.",
        "Thực hiện các thao tác theo đúng một trình tự xác định như trên.",
        "Thực hiện đầy đủ các thao tác tư duy.",
        "Mỗi thao tác tiến hành độc lập, không phụ thuộc vào nhau."
      ],
      answerIndex: 0,
      explanation: "Các thao tác tư duy có quan hệ mật thiết nhưng không máy móc đi theo một thứ tự cố định mà diễn ra linh hoạt tùy thuộc vào nhiệm vụ tư duy cụ thể (Giáo trình tr. 118–119).",
      tag: TAG_CH4_TD
    },
    {
      id: "qz-tlh-86",
      question: "Tư duy trực quan - hành động là loại tư duy giải quyết nhiệm vụ được thực hiện:",
      options: [
        "Nhờ cải tổ thực tế tình huống bằng hành động vận động có thể quan sát được",
        "Nhờ cải tổ tình huống chỉ trên bình diện hình ảnh của sự vật hiện tượng",
        "Dựa trên sự sử dụng các khái niệm, các mối quan hệ logic và vận hành nhờ ngôn ngữ",
        "Tất cả các đáp án trên"
      ],
      answerIndex: 0,
      explanation: "Tư duy trực quan – hành động giải quyết nhiệm vụ bằng các thao tác, hành động vận động trực tiếp trên vật thật có thể quan sát được (Giáo trình tr. 119). Câu B là trực quan – hình ảnh; câu C là trừu tượng.",
      tag: TAG_CH4_TD
    },
    {
      id: "qz-tlh-87",
      question: "Trẻ em làm toán bằng cách dùng tay di chuyển các que tính tương ứng với các dữ kiện của bài toán. Loại tư duy nào ở trẻ em đang sử dụng dưới đây:",
      options: [
        "Tư duy trực quan hành động",
        "Tư duy trực quan hình ảnh",
        "Tư duy trừu tượng",
        "Tư duy thực hành"
      ],
      answerIndex: 0,
      explanation: "Dùng tay di chuyển các que tính cụ thể để tìm kết quả phép toán là dạng tư duy trực quan – hành động (Giáo trình tr. 119).",
      tag: TAG_CH4_TD
    },
    {
      id: "qz-tlh-88",
      question: "Một kỹ sư đang quan sát sơ đồ nguyên lý của một thiết bị để tìm ra nguyên nhân của sự cố đã xảy ra trên thiết bị, người kỹ sư đó đang sử dụng loại tư duy nào dưới đây:",
      options: [
        "Tư duy trực quan hành động",
        "Tư duy trực quan hình ảnh",
        "Tư duy trừu tượng",
        "Tư duy lí luận"
      ],
      answerIndex: 1,
      explanation: "Quan sát và phân tích sự cố trực tiếp trên bình diện hình ảnh sơ đồ nguyên lý (chưa dùng tay tháo lắp vật thật) là ví dụ điển hình của tư duy trực quan hình ảnh ở người lớn (đáp án chuẩn học phần ED3280).",
      tag: TAG_CH4_TD
    },
    {
      id: "qz-tlh-89",
      question: "Học sinh đã không dùng đến thao tác tư duy nào trong trường hợp sau đây: Học sinh xếp cá voi vào loài cá vì sống ở dưới nước và có cùng chữ cá.",
      options: [
        "Thao tác phân tích",
        "Thao tác so sánh",
        "Thao tác trừu tượng hóa",
        "Thao tác tổng hợp"
      ],
      answerIndex: 2,
      explanation: "Học sinh không gạt bỏ được các dấu hiệu phụ bề ngoài (“sống ở dưới nước”, tên gọi có chữ “cá”) để giữ lại dấu hiệu bản chất (đẻ con, nuôi con bằng sữa, thở bằng phổi) — tức là thiếu thao tác trừu tượng hóa (Giáo trình tr. 118).",
      tag: TAG_CH4_TD
    },
    {
      id: "qz-tlh-90",
      question: "Có lần khi về nhà người mẹ đã nhận ra rằng cậu con trai nhỏ có hành động lặng lẽ và âm thầm một cách khác thường, bà liền nghĩ rằng nó bị ốm hay trở trò gì đây. Hãy xác định đặc điểm nào của quá trình tư duy được thể hiện trong ví dụ đã nói trên?",
      options: [
        "Tính “có vấn đề” của tư duy",
        "Tính gián tiếp của tư duy",
        "Tính trực tiếp của tư duy",
        "Tính trừu tượng và khái quát của tư duy"
      ],
      answerIndex: 0,
      explanation: "Biểu hiện “lặng lẽ và âm thầm khác thường” của cậu con trai phá vỡ trạng thái bình thường, tạo nên một tình huống có vấn đề khiến người mẹ băn khoăn và kích hoạt quá trình tư duy (đáp án chuẩn ED3280).",
      tag: TAG_CH4_TD
    },
    {
      id: "qz-tlh-91",
      question: "Người ta đọc bài khóa hai lần cho học sinh nghe sau đó yêu cầu học sinh viết lại nội dung của tài liệu theo khả năng của mình. Những giờ học được mô tả trên đây có tác dụng giáo dục năng lực nào ở người học?",
      options: [
        "Năng lực trí nhớ",
        "Năng lực tư duy",
        "Năng lực tưởng tượng",
        "Năng lực quan sát"
      ],
      answerIndex: 0,
      explanation: "Nghe bài khóa hai lần rồi tái hiện viết lại nội dung đã nghe là bài tập rèn luyện trực tiếp các quá trình ghi nhớ, giữ gìn và nhớ lại — tức năng lực trí nhớ.",
      tag: TAG_CH4_TD
    },
    {
      id: "qz-tlh-92",
      question: "Hãy đánh dấu vào mệnh đề đúng với tưởng tượng:",
      options: [
        "Tạo ra sản phẩm bằng cách sắp xếp các biểu tượng đã có theo một cấu trúc mới",
        "Tạo ra sản phẩm bằng cách sắp xếp các khái niệm theo một cấu trúc mới",
        "Sản phẩm phản ánh có tính chính xác, hợp lý và chặt chẽ cao",
        "Tìm ra cái mới bằng cách tiến hành các thao tác trí tuệ trải qua nhiều giai đoạn khác nhau"
      ],
      answerIndex: 0,
      explanation: "Tưởng tượng là quá trình tạo ra những hình ảnh mới (biểu tượng mới) trên cơ sở chắp ghép, sắp xếp lại các biểu tượng đã có theo cấu trúc mới (Giáo trình tr. 122). B, C, D là đặc trưng của tư duy.",
      tag: TAG_CH4_TD
    },
    {
      id: "qz-tlh-93",
      question: "Tưởng tượng sáng tạo có đặc điểm:",
      options: [
        "Luôn tạo ra cái mới cho cá nhân và xã hội.",
        "Luôn được thực hiện có ý thức.",
        "Luôn có giá trị với xã hội.",
        "Cả a, b, c."
      ],
      answerIndex: 3,
      explanation: "Khác với tưởng tượng tái tạo (chỉ tạo hình ảnh mới đối với cá nhân), tưởng tượng sáng tạo được thực hiện có ý thức và tạo ra hình ảnh mới độc lập, có giá trị cho cả cá nhân lẫn xã hội (Giáo trình tr. 125).",
      tag: TAG_CH4_TD
    },
    {
      id: "qz-tlh-94",
      question: "Robot lau nhà được trang bị cảm biến siêu âm và cảm biến tiệm cận giúp phát hiện và tránh vật cản trong lúc làm việc. Khi thiết kế, người kỹ sư đã dùng phương pháp sáng tạo nào là chủ yếu trong quá trình tưởng tượng?",
      options: [
        "Thay đổi kích thước số lượng",
        "Liên hợp (đa năng)",
        "Loại suy (mô phỏng)",
        "Nhấn mạnh"
      ],
      answerIndex: 2,
      explanation: "Cảm biến siêu âm giúp robot phát hiện và né vật cản mô phỏng theo cơ chế định vị bằng sóng siêu âm tự nhiên của dơi, cá heo — đó là phương pháp loại suy / mô phỏng (phỏng sinh học, Giáo trình tr. 128).",
      tag: TAG_CH4_TD
    },
    {
      id: "qz-tlh-95",
      question: "Xe tăng lội nước, thủy phi cơ, ô tô bay là những ý tưởng kỹ thuật nhấn mạnh nhiều hơn đến cách tưởng tượng nào:",
      options: [
        "Chắp ghép",
        "Điển hình hóa",
        "Loại suy",
        "Liên hợp"
      ],
      answerIndex: 3,
      explanation: "Liên hợp là cách sáng tạo hình ảnh mới bằng cách kết hợp nhiều đối tượng lại đồng thời cải biến các bộ phận để tạo ra một sản phẩm kỹ thuật đa năng mới (Giáo trình tr. 127).",
      tag: TAG_CH4_TD
    },
    {
      id: "qz-tlh-96",
      question: "Hình tượng Phật Bà Nghìn mắt Nghìn tay đã được con người tạo ra bằng cách (thủ thuật) sáng tạo trong quá trình tưởng tượng nào dưới đây. Hãy xác định cách sáng tạo hình ảnh mới cho phù hợp:",
      options: [
        "Nhấn mạnh",
        "Chắp ghép",
        "Thay đổi kích thước",
        "Điển hình hóa"
      ],
      answerIndex: 2,
      explanation: "Hình tượng Phật Bà Nghìn mắt Nghìn tay tăng mạnh số lượng bộ phận (mắt, tay) — thuộc thủ thuật “thay đổi kích thước, số lượng” của sự vật hay các thành phần của sự vật (Giáo trình tr. 126–127).",
      tag: TAG_CH4_TD
    },
    {
      id: "qz-tlh-97",
      question: "Hình ảnh “Nàng tiên cá” – một biểu tượng cho vẻ đẹp, quyến rũ của người phụ nữ đã được con người tạo ra bằng cách (thủ thuật) sáng tạo trong quá trình tưởng tượng nào dưới đây. Hãy xác định cách sáng tạo hình ảnh mới cho phù hợp:",
      options: [
        "Nhấn mạnh",
        "Điển hình hóa",
        "Thay đổi kích thước",
        "Chắp ghép"
      ],
      answerIndex: 3,
      explanation: "Chắp ghép (kết dính) là gắn ghép nguyên xi bộ phận của nhiều sự vật khác nhau (thân trên người phụ nữ + đuôi cá) mà không làm biến đổi cấu trúc từng phần (Giáo trình tr. 127).",
      tag: TAG_CH4_TD
    },
    {
      id: "qz-tlh-98",
      question: "“Quả cầu địa lý” mô phỏng Trái đất thường sử dụng làm giáo cụ trực quan trong các nhà trường, đã được con người tạo ra dựa theo cách (thủ thuật) sáng tạo trong quá trình tưởng tượng nào dưới đây. Hãy xác định cách sáng tạo hình ảnh mới cho phù hợp:",
      options: [
        "Nhấn mạnh",
        "Điển hình hóa",
        "Thay đổi kích thước",
        "Chắp ghép"
      ],
      answerIndex: 2,
      explanation: "Quả cầu địa lý thu nhỏ kích thước của Trái Đất hàng chục triệu lần để tiện quan sát và giảng dạy — thuộc cách thay đổi kích thước (và số lượng).",
      tag: TAG_CH4_TD
    },
    {
      id: "qz-tlh-99",
      question: "Nhân vật Chí Phèo đã được nhà văn Nam Cao xây dựng dựa theo cách sáng tạo trong tưởng tượng nào dưới đây:",
      options: [
        "Nhấn mạnh",
        "Điển hình hóa",
        "Thay đổi kích thước",
        "Chắp ghép"
      ],
      answerIndex: 1,
      explanation: "Điển hình hóa là tổng hợp những nét đặc trưng nhất của một loại người (người nông dân nghèo bị tha hóa trước Cách mạng tháng Tám) vào một nhân vật đại diện sống động — thường dùng trong văn học nghệ thuật (Giáo trình tr. 127–128).",
      tag: TAG_CH4_TD
    },
    {
      id: "qz-tlh-100",
      question: "Hình ảnh của tranh biếm họa đã được con người tạo ra bằng cách (thủ thuật) sáng tạo trong quá trình tưởng tượng nào dưới đây. Hãy xác định cách sáng tạo hình ảnh mới cho phù hợp:",
      options: [
        "Nhấn mạnh",
        "Chắp ghép",
        "Liên hợp",
        "Điển hình hóa"
      ],
      answerIndex: 0,
      explanation: "Tranh biếm họa cường điệu, phóng đại đặc biệt một nét nổi trội (mũi to, bụng phệ, cái bóng…) để gây ấn tượng mạnh hoặc châm biếm — đúng với cách sáng tạo “nhấn mạnh” (Giáo trình tr. 127).",
      tag: TAG_CH4_TD
    }
  ];

  /* ========================================================================
     16 Core Concept Flashcards (FSRS-5 Spaced Repetition)
     ======================================================================== */
  var FLASHCARDS = [
    {
      id: "fc-tlh-1",
      front: "Bản chất tâm lí người gồm 3 luận điểm cốt lõi nào?",
      formula: "",
      back: "1) Sự phản ánh hiện thực khách quan vào não người (chức năng của não). 2) Mang tính chủ thể (qua lăng kính riêng: hệ thần kinh, hoàn cảnh sống, tích cực hoạt động). 3) Có bản chất xã hội và mang tính lịch sử (hình thành qua hoạt động & giao tiếp người).",
      tag: TAG_CH1,
      mastery: 0
    },
    {
      id: "fc-tlh-2",
      front: "3 chức năng cơ bản của hiện tượng tâm lí đối với hoạt động?",
      formula: "",
      back: "1) Định hướng hoạt động (mục đích, kế hoạch). 2) Động lực thúc đẩy hoạt động (nhu cầu, hứng thú, tình cảm). 3) Điều khiển, kiểm tra và điều chỉnh hoạt động cho phù hợp mục tiêu. (Không bao gồm 'dự đoán hoạt động'!).",
      tag: TAG_CH1,
      mastery: 0
    },
    {
      id: "fc-tlh-3",
      front: "Phân biệt 3 loại hiện tượng tâm lí: Quá trình · Trạng thái · Thuộc tính?",
      formula: "",
      back: "• Quá trình tâm lí: ngắn ngủi, có mở đầu – diễn biến – kết thúc rõ ràng (cảm giác, tri giác, trí nhớ, tư duy).\n• Trạng thái tâm lí: tương đối dài, không rạch ròi, làm nền cho quá trình (căng thẳng, bồn chồn, chú ý, do dự).\n• Thuộc tính tâm lí: tương đối ổn định, bền vững (trung thực, kiên trì, năng lực, khí chất).",
      tag: TAG_CH1,
      mastery: 0
    },
    {
      id: "fc-tlh-4",
      front: "Phân biệt 3 cấp độ ý thức: Có ý thức · Tiềm thức · Vô thức?",
      formula: "",
      back: "• Có ý thức: nhận thức rõ mục đích, thái độ và chủ động kiểm soát hành vi (kể cả cố tình làm sai).\n• Tiềm thức: tri thức/kỹ xảo đã tự động hóa, sẵn sàng hỗ trợ (làm tính nhân không nhớ quy tắc).\n• Vô thức: không có sự kiểm soát của ý thức (bản năng bẩm sinh, say rượu, mộng du).",
      tag: TAG_CH3,
      mastery: 0
    },
    {
      id: "fc-tlh-5",
      front: "Phân biệt 3 loại chú ý: Không chủ định · Có chủ định · Sau chủ định?",
      formula: "",
      back: "• Không chủ định: không mục đích, không nỗ lực ý chí (do độ mới lạ, cường độ mạnh, màu sắc tương phản — quảng cáo).\n• Có chủ định: có mục đích tự giác, cần nỗ lực ý chí.\n• Sau chủ định: ban đầu có chủ định, sau bị cuốn hút say mê tự nhiên (quên ăn quên ngủ đọc sách).",
      tag: TAG_CH3,
      mastery: 0
    },
    {
      id: "fc-tlh-6",
      front: "4 thuộc tính cơ bản của chú ý là gì?",
      formula: "",
      back: "1) Sức tập trung của chú ý (độ sâu thu hẹp vào đối tượng — Phạm Ngũ Lão, quên tiếng chuông).\n2) Sự bền vững của chú ý (duy trì lâu dài; trái ngược là phân tán chú ý).\n3) Sự phân phối chú ý (cùng lúc chú ý nhiều việc).\n4) Sự di chuyển chú ý (chuyển nhanh, chủ động sang đối tượng khác).",
      tag: TAG_CH3,
      mastery: 0
    },
    {
      id: "fc-tlh-7",
      front: "Đối tượng và 3 quá trình cơ bản của trí nhớ?",
      formula: "",
      back: "• Đối tượng: Kinh nghiệm đã có của con người (nhận thức, cảm xúc, vận động) dưới dạng biểu tượng.\n• 3 quá trình cơ bản: Ghi nhớ → Giữ gìn (củng cố/hao hụt theo thời gian, đường cong Ebbinghaus) → Tái hiện (nhận lại và nhớ lại).",
      tag: TAG_CH6,
      mastery: 0
    },
    {
      id: "fc-tlh-8",
      front: "Phân loại trí nhớ theo thời gian lưu giữ?",
      formula: "",
      back: "• Trí nhớ giác quan: rất ngắn (vài phần giây – vài giây).\n• Trí nhớ ngắn hạn (trí nhớ làm việc — mô hình Baddeley & Hitch 1974): giữ tạm để xử lý tức thời (nhẩm số điện thoại, nghe hội thoại).\n• Trí nhớ dài hạn: dung lượng gần như không giới hạn, KHÔNG cố định vĩnh viễn (tái cấu trúc khi truy xuất).",
      tag: TAG_CH6,
      mastery: 0
    },
    {
      id: "fc-tlh-9",
      front: "Phân biệt Cảm giác và Tri giác (nhận thức cảm tính)?",
      formula: "",
      back: "• Điểm giống: cùng thuộc nhận thức cảm tính, phản ánh thuộc tính bề ngoài khi sự vật tác động trực tiếp vào giác quan.\n• Điểm khác căn bản: Cảm giác phản ánh TỪNG thuộc tính riêng lẻ; Tri giác phản ánh TRỌN VẸN các thuộc tính bề ngoài thành hình ảnh chỉnh thể.",
      tag: TAG_CH4_CG,
      mastery: 0
    },
    {
      id: "fc-tlh-10",
      front: "Các loại ngưỡng cảm giác và vùng phản ánh tốt nhất?",
      formula: "",
      back: "• Ngưỡng dưới (tuyệt đối dưới): cường độ kích thích tối thiểu gây được cảm giác.\n• Ngưỡng trên (tuyệt đối trên): cường độ tối đa còn giữ được cảm giác.\n• Ngưỡng sai biệt: mức chênh lệch tối thiểu để phân biệt 2 kích thích.\n• Vùng phản ánh tốt nhất: nằm giữa ngưỡng dưới & trên (âm thanh ~1000 Hz, khoảng cách màn hình ~50 cm).",
      tag: TAG_CH4_CG,
      mastery: 0
    },
    {
      id: "fc-tlh-11",
      front: "Quy luật thích ứng vs. Quy luật tác động lẫn nhau giữa các cảm giác?",
      formula: "",
      back: "• Thích ứng: CÙNG 1 giác quan tự thay đổi độ nhạy cảm theo kích thích (vào chỗ tối tăng nhạy cảm; ăn mãi 1 món thấy bình thường; thợ luyện kim chịu 50–60°C).\n• Tác động lẫn nhau: kích thích của giác quan NÀY ảnh hưởng độ nhạy cảm của giác quan KIA (dấp nước lạnh lên mặt giúp phi công tinh mắt hơn).",
      tag: TAG_CH4_CG,
      mastery: 0
    },
    {
      id: "fc-tlh-12",
      front: "6 quy luật cơ bản của tri giác và ví dụ ứng dụng nhanh?",
      formula: "",
      back: "1) Tính đối tượng: hình ảnh luôn gắn với vật thật xác định.\n2) Tính lựa chọn: tách đối tượng khỏi nền (bút đỏ, phấn trắng).\n3) Tính ý nghĩa: gọi tên, hiểu công dụng (ghi chú máy móc).\n4) Tính ổn định: không đổi khi điều kiện đổi.\n5) Tổng giác: phụ thuộc vốn sống, nhân cách.\n6) Ảo ảnh tri giác: sai lệch khách quan (kẻ sọc/ngang, lắp gương thang máy).",
      tag: TAG_CH4_CG,
      mastery: 0
    },
    {
      id: "fc-tlh-13",
      front: "Các đặc điểm cốt lõi và sản phẩm của tư duy?",
      formula: "",
      back: "• Đặc điểm: Tính “có vấn đề” (kích hoạt khi gặp tình huống mới/khác thường); Tính gián tiếp; Tính trừu tượng & khái quát; Gắn liền với ngôn ngữ; Quan hệ mật thiết với nhận thức cảm tính.\n• Phản ánh: thuộc tính bản chất, quy luật CHƯA biết.\n• Sản phẩm: khái niệm, phán đoán, suy luận, lập luận.",
      tag: TAG_CH4_TD,
      mastery: 0
    },
    {
      id: "fc-tlh-14",
      front: "4 giai đoạn & 4 nhóm thao tác tư duy cơ bản?",
      formula: "",
      back: "• Giai đoạn: Xác định & biểu đạt vấn đề → Huy động liên tưởng → Sàng lọc & hình thành giả thuyết → Kiểm tra giả thuyết → Giải quyết vấn đề.\n• Thao tác (diễn ra linh hoạt): Phân tích – tổng hợp; So sánh; Trừu tượng hóa (gạt dấu hiệu phụ — vd. cá voi không phải cá); Khái quát hóa.",
      tag: TAG_CH4_TD,
      mastery: 0
    },
    {
      id: "fc-tlh-15",
      front: "Phân biệt 3 loại tư duy theo mức độ phát triển?",
      formula: "",
      back: "• Trực quan – hành động: thao tác trực tiếp lên vật thật (trẻ xếp que tính).\n• Trực quan – hình ảnh: giải quyết trên bình diện hình ảnh, sơ đồ trực quan (kỹ sư xem sơ đồ nguyên lý).\n• Trừu tượng (lôgic): dùng khái niệm, quy luật và ngôn ngữ.",
      tag: TAG_CH4_TD,
      mastery: 0
    },
    {
      id: "fc-tlh-16",
      front: "6 cách sáng tạo hình ảnh mới trong tưởng tượng?",
      formula: "",
      back: "1) Thay đổi kích thước/số lượng: Phật Bà Nghìn mắt Nghìn tay, quả cầu địa lý.\n2) Nhấn mạnh: tranh biếm họa.\n3) Chắp ghép: Nàng tiên cá (ghép nguyên xi).\n4) Liên hợp: xe tăng lội nước, thủy phi cơ, ô tô bay (cải biến đa năng).\n5) Điển hình hóa: Chí Phèo.\n6) Loại suy (mô phỏng): robot cảm biến siêu âm phỏng sinh học.",
      tag: TAG_CH4_TD,
      mastery: 0
    }
  ];

  global.TLH_DATA = {
    quizzes: QUIZZES,
    flashcards: FLASHCARDS
  };

  /* Attach 2 timed 50-question practice exams into COLLECTED_EXAMS_SEED without duplicating question text */
  global.COLLECTED_EXAMS_SEED = global.COLLECTED_EXAMS_SEED || {};
  var examQuestions = QUIZZES.map(function (q) {
    return {
      id: "ex-" + q.id,
      question: q.question,
      options: q.options.slice(),
      answerIndex: q.answerIndex,
      solution: q.explanation
    };
  });

  global.COLLECTED_EXAMS_SEED["tam-ly-hoc-ung-dung"] = [
    {
      id: "exam-tlh-de1",
      title: "Đề ôn tập 1 (Câu 1–50): Bản chất tâm lý · Ý thức – Chú ý · Trí nhớ",
      source: "Bộ 100 câu TNKQ Tâm lý học ứng dụng (ED3280)",
      durationMin: 45,
      tag: "50 câu · Phần 1",
      builtin: true,
      questions: examQuestions.slice(0, 50)
    },
    {
      id: "exam-tlh-de2",
      title: "Đề ôn tập 2 (Câu 51–100): Cảm giác – Tri giác · Tư duy · Tưởng tượng",
      source: "Bộ 100 câu TNKQ Tâm lý học ứng dụng (ED3280)",
      durationMin: 45,
      tag: "50 câu · Phần 2",
      builtin: true,
      questions: examQuestions.slice(50, 100)
    }
  ];
})(window);
