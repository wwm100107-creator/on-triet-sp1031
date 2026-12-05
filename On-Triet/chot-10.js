"use strict";

// Nâng cấp toàn diện 14 bài học (LESSONS[0..13]): khôi phục đầy đủ 10 điều kiện biên học thuật
// theo Giáo trình Triết học Mác – Lênin (Bộ GD&ĐT, 2021) & 424 trang Slide TS. Đỗ Thị Cường,
// đồng thời chuẩn hóa mạch văn lập luận có liên từ chuyển ý rõ ràng.
(function upgradeLessonsFor10(){
 if(typeof LESSONS==="undefined"||!Array.isArray(LESSONS))return;
 const patches = [
  {
   id: 0,
   idea: "Triết học Mác – Lênin là hệ thống quan điểm duy vật biện chứng về tự nhiên, xã hội và tư duy, đồng thời vạch ra những quy luật vận động, phát triển chung nhất của cả ba lĩnh vực đó. Trong khi thế giới quan bao gồm tri thức, niềm tin và lý tưởng giúp con người định hướng thái độ sống, thì triết học giữ vai trò là hạt nhân lý luận của thế giới quan.",
   example: "Khoa học sinh học chuyên ngành giải thích cơ chế sinh hóa khi hạt lúa nảy mầm; ngược lại, triết học khái quát quá trình ấy ở bình diện phổ biến hơn để trả lời cái mới ra đời và kế thừa có chọn lọc cái cũ theo quy luật nào.",
   trap: "Thế giới quan rộng hơn triết học vì còn bao hàm cả thế giới quan huyền thoại và tôn giáo; hơn nữa, cần phân biệt một phương pháp kỹ thuật cụ thể với phương pháp luận là hệ thống nguyên tắc lý luận chỉ đạo nhận thức và thực tiễn.",
   recall: "Triết học ra đời từ những nguồn gốc nào và khác các khoa học cụ thể ở phạm vi đối tượng nghiên cứu ra sao?",
   sol: "Triết học ra đời khoảng thế kỷ VIII–VI TCN tại Ấn Độ, Trung Quốc và Hy Lạp khi tư duy con người đạt trình độ trừu tượng khái quát (nguồn gốc nhận thức) gắn liền với sự phân công lao động xã hội tách lao động trí óc khỏi lao động chân tay trong xã hội có giai cấp (nguồn gốc xã hội). Khác với khoa học chuyên ngành chỉ nghiên cứu một lĩnh vực riêng, triết học nghiên cứu những quy luật chung nhất của tự nhiên, xã hội và tư duy.",
   slideNotes: [
    {ch: 1, pg: 7, title: "Nguồn gốc nhận thức, nguồn gốc xã hội và từ nguyên Đông – Tây", body: "Về mặt nhận thức, con người phải tích lũy đủ vốn hiểu biết để khái quát những kinh nghiệm rời rạc thành quan niệm chung; mặt khác, về mặt xã hội, nền sản xuất phải đạt tới phân công lao động xã hội làm xuất hiện tầng lớp chuyên lao động trí óc. Ở Trung Quốc chữ “Triết” mang nghĩa trí tuệ sâu sắc truy tìm bản chất, ở Ấn Độ “Dar'sana” là con đường chiêm ngưỡng dẫn tới lẽ phải, còn ở Hy Lạp “Philosophia” là yêu mến sự thông thái.", more: [8, 9, 10, 11, 12]},
    {ch: 1, pg: 18, title: "Sự biến đổi đối tượng của triết học qua các thời kỳ lịch sử", body: "Thời cổ đại khi các ngành khoa học chưa tách riêng, triết học tự nhiên bao quát mọi tri thức nên mang quan niệm “khoa học của các khoa học”; tuy nhiên, sang thời Trung cổ Tây Âu nó bị biến thành nô lệ của thần học kinh viện. Đến thế kỷ XV–XVI, các phát kiến địa lý và thiên văn học đã thúc đẩy chủ nghĩa duy vật siêu hình (Bacon, Hobbes, Diderot) đấu tranh chống thần học trước khi triết học Mác xác lập đúng đối tượng là các quy luật chung nhất.", more: [17, 19, 20, 73, 75]}
   ]
  },
  {
   id: 1,
   idea: "Theo Ph. Ăngghen, vấn đề cơ bản lớn của mọi triết học là mối quan hệ giữa tư duy và tồn tại (hay giữa ý thức và vật chất), bao gồm hai mặt độc lập. Mặt thứ nhất hỏi giữa vật chất và ý thức cái nào có trước, cái nào quyết định cái nào để phân định chủ nghĩa duy vật với chủ nghĩa duy tâm; trong khi đó, mặt thứ hai hỏi con người có khả năng nhận thức được thế giới hay không để phân định thuyết khả tri với thuyết bất khả tri.",
   example: "Khẳng định “ngọn núi tồn tại độc lập dù không ai quan sát” là đứng trên lập trường duy vật; trái lại, nói “sự vật chỉ là phức hợp cảm giác của cá nhân tôi” (Berkeley) là duy tâm chủ quan, còn cho rằng “ý niệm tuyệt đối có trước và tha hóa thành tự nhiên” (Hêghen) là duy tâm khách quan.",
   trap: "Cả chủ nghĩa duy vật lẫn chủ nghĩa duy tâm đều thuộc nhất nguyên luận vì chỉ thừa nhận một bản nguyên đầu tiên, đối lập với nhị nguyên luận của Đềcáctơ thừa nhận hai bản nguyên độc lập. Đặc biệt, khi xét Hêghen phải tách rõ trục tiêu chí: theo mặt thứ nhất ông thuộc chủ nghĩa duy tâm khách quan, nhưng theo phương pháp tư duy ông là đại biểu đỉnh cao của phép biện chứng duy tâm.",
   recall: "Hãy đối chiếu ba hình thức lịch sử của chủ nghĩa duy vật với ba hình thức của phép biện chứng và chỉ rõ sai lầm cốt lõi của phương pháp siêu hình.",
   sol: "Chủ nghĩa duy vật phát triển qua ba hình thức: duy vật chất phác cổ đại (đồng nhất vật chất với dạng cụ thể như nước, lửa, nguyên tử), duy vật siêu hình thế kỷ XV–XVIII (chịu ảnh hưởng cơ học cổ điển, đồng nhất vật chất với khối lượng) và duy vật biện chứng. Tương ứng, phép biện chứng đi từ tự phát cổ đại qua duy tâm cổ điển Đức (Kant, Fichte, Schelling, Hêghen) tới biện chứng duy vật; ngược lại, phương pháp siêu hình xem xét sự vật trong trạng thái cô lập, tĩnh tại và phủ nhận mâu thuẫn nội tại.",
   slideNotes: [
    {ch: 1, pg: 26, title: "Hai mặt vấn đề cơ bản, nhất nguyên – nhị nguyên và hoài nghi luận", body: "Khi làm đề BK-LMS, lưu ý cách trích nguyên văn của Ăngghen đặt cụm “tư duy với tồn tại”. Ở mặt thứ hai, bên cạnh thuyết khả tri (khẳng định nhận thức được bản chất) và bất khả tri của Kant (tách rời hiện tượng với “vật tự nó”), lịch sử còn có hoài nghi luận của Hume nâng sự nghi ngờ lên thành nguyên tắc đối với tri thức đã đạt được.", more: [27, 29, 31, 32]},
    {ch: 1, pg: 34, title: "Đối lập giữa phương pháp siêu hình và phương pháp biện chứng", body: "Phương pháp siêu hình chỉ thấy cây mà không thấy rừng, xem sự vật đứng im và chỉ biến đổi thuần túy về lượng do cú hích bên ngoài; trái lại, phương pháp biện chứng xem xét sự vật trong mối liên hệ ràng buộc qua lại, vận động không ngừng và tự phát triển thông qua việc giải quyết mâu thuẫn bên trong.", more: [30, 35, 36]}
   ]
  },
  {
   id: 2,
   idea: "Sự ra đời của triết học Mác vào những năm 1840 là một tất yếu lịch sử hội tụ đủ điều kiện khách quan và nhân tố chủ quan. Về khách quan có sự củng cố phương thức sản xuất tư bản chủ nghĩa cùng cuộc đấu tranh độc lập của giai cấp vô sản, ba nguồn gốc lý luận trực tiếp và ba phát minh khoa học tự nhiên; về chủ quan có thiên tài trí tuệ và hoạt động cách mạng thực tiễn của C. Mác và Ph. Ăngghen, sau đó được V.I. Lênin bảo vệ và phát triển sáng tạo.",
   example: "Mác và Ăngghen không lắp ghép cơ học mà cải tạo có phê phán triết học cổ điển Đức: các ông giải thoát phép biện chứng của Hêghen khỏi lớp vỏ duy tâm thần bí, đồng thời khắc phục tính siêu hình và duy tâm về lịch sử trong chủ nghĩa duy vật nhân bản của Phoiơbắc để sáng tạo nên chủ nghĩa duy vật biện chứng và chủ nghĩa duy vật lịch sử.",
   trap: "Đừng nhầm ba nguồn gốc lý luận (Triết học cổ điển Đức, Kinh tế chính trị cổ điển Anh của A. Smith – D. Ricardo, Chủ nghĩa xã hội không tưởng Pháp – Anh của Saint-Simon, Fourier, Owen) với ba bộ phận cấu thành của chủ nghĩa Mác; đồng thời nhớ thuyết tương đối của Einstein thuộc đầu thế kỷ XX nên không nằm trong bộ ba phát minh tiền đề những năm 1840.",
   recall: "Nêu ba giai đoạn hình thành – phát triển tư tưởng của Mác – Ăngghen và ba giai đoạn bảo vệ – phát triển của V.I. Lênin gắn với các tác phẩm mốc.",
   sol: "Với Mác – Ăngghen: 1841–1844 chuyển lập trường từ duy tâm và dân chủ cách mạng sang duy vật và cộng sản (Bản thảo KT–TH 1844); 1844–1848 đề xuất các nguyên lý nền tảng (Luận cương về Phoiơbắc 1845, Hệ tư tưởng Đức 1845–1846, Tuyên ngôn của Đảng Cộng sản 2/1848); 1848–1895 bổ sung và hoàn thiện toàn diện (Bộ Tư bản tập I 1867, Chống Đuyrinh, Nguồn gốc gia đình... 1884). Với V.I. Lênin: 1893–1907 bảo vệ chủ nghĩa Mác; 1907–1917 tổng kết KHTN và phát triển phép biện chứng (CNDV & CNKNPP 1908, Bút ký triết học 1914–1916); 1917–1924 giải quyết lý luận xây dựng CNXH thời kỳ quá độ (Sáng kiến vĩ đại 1919, NEP).",
   slideNotes: [
    {ch: 1, pg: 45, title: "Ba nguồn lý luận, ba phát minh KHTN và nhân tố chủ quan", body: "Phong trào thợ dệt Lyon (Pháp), Silesia (Đức) và Hiến chương (Anh) chứng tỏ giai cấp vô sản đã bước lên vũ đài chính trị độc lập nên cần vũ khí lý luận khoa học. Định luật bảo toàn và chuyển hóa năng lượng, thuyết tế bào và thuyết tiến hóa vạch rõ tính thống nhất vật chất của giới tự nhiên, kết hợp cùng hoạt động thực tiễn gắn bó với công nhân của Mác – Ăngghen tạo nên bước ngoặt cách mạng.", more: [40, 43, 46, 47, 48, 49]},
    {ch: 1, pg: 54, title: "Hệ thống tác phẩm kinh điển của Mác – Ăngghen và V.I. Lênin", body: "Khi ôn câu hỏi mốc năm, hãy gắn từng tác phẩm với đóng góp độc đáo: Luận cương về Phoiơbắc (1845) nêu vai trò thực tiễn và bản chất con người; Hệ tư tưởng Đức (1845–1846) phác thảo duy vật lịch sử; Tuyên ngôn ĐCS (2/1848) đánh dấu sự ra đời hoàn chỉnh của học thuyết; CNDV và CNKNPP (1908) định nghĩa vật chất; Bút ký triết học (1914–1916) làm sâu sắc quy luật mâu thuẫn; Sáng kiến vĩ đại (1919) định nghĩa giai cấp.", more: [51, 52, 55, 56, 57, 62, 64, 66]}
   ]
  },
  {
   id: 3,
   idea: "Trong tác phẩm Chủ nghĩa duy vật và chủ nghĩa kinh nghiệm phê phán (1908), V.I. Lênin định nghĩa trọn vẹn: “Vật chất là một phạm trù triết học dùng để chỉ thực tại khách quan được đem lại cho con người trong cảm giác, được cảm giác của chúng ta chép lại, chụp lại, phản ánh, và tồn tại không lệ thuộc vào cảm giác”. Vận động là phương thức tồn tại và thuộc tính cố hữu, tuyệt đối của vật chất; còn không gian và thời gian là những hình thức tồn tại khách quan gắn liền với vật chất vận động.",
   example: "Các phát minh tia X (1895), phóng xạ (1896), điện tử (1897) và sự biến đổi khối lượng điện tử theo vận tốc (1901) không hề làm “vật chất tiêu tan” như phái duy tâm vật lý học lầm tưởng, bởi cái mất đi chỉ là giới hạn hiểu biết cũ của con người, còn bản thân điện tử và trường điện từ vẫn là thực tại khách quan.",
   trap: "Thuộc tính duy nhất của mọi dạng vật chất dùng để phân biệt nó với ý thức là thực tại khách quan (tồn tại độc lập với ý thức), do đó không được đồng nhất vật chất với nguyên tử hay khối lượng cơ học. Đồng thời, cần nhớ vận động là tuyệt đối, vĩnh viễn còn đứng im chỉ là tương đối, tạm thời vì chỉ xảy ra trong một quan hệ xác định và đối với một hình thức vận động xác định.",
   recall: "Định nghĩa vật chất của Lênin giải quyết hai mặt vấn đề cơ bản của triết học như thế nào, và năm hình thức vận động của Ăngghen có quan hệ gì với nhau?",
   sol: "Định nghĩa của Lênin giải quyết triệt để cả hai mặt trên lập trường duy vật biện chứng: khẳng định vật chất có trước, tồn tại khách quan không lệ thuộc cảm giác (mặt bản thể luận, bác bỏ cả duy tâm lẫn nhị nguyên), đồng thời khẳng định con người có thể nhận thức được vật chất thông qua sự chép lại, chụp lại, phản ánh của cảm giác (mặt nhận thức luận, bác bỏ thuyết bất khả tri). Năm hình thức vận động từ thấp đến cao (cơ học, vật lý, hóa học, sinh học, xã hội) gắn bó hữu cơ: hình thức cao bao hàm các hình thức thấp hơn nhưng có chất đặc thù riêng, tuyệt đối không thể quy giản hình thức cao về hình thức thấp.",
   slideNotes: [
    {ch: 2, pg: 12, title: "Quan niệm vật chất cổ đại và cuộc cách mạng KHTN cuối thế kỷ XIX", body: "Thời cổ đại, phương Đông có thuyết Ngũ hành và Tứ đại, còn Hy Lạp có nước (Talét), không khí (Anaximen), lửa (Hêraclít), Apeirôn vô định vô hạn (Anaximander) và nguyên tử Atom (Đêmôcrít). Cuối thế kỷ XIX đầu thế kỷ XX, phát hiện của Röntgen (1895), Becquerel (1896), Thomson (1897), Kaufman (1901) và thuyết tương đối Einstein (1905, 1916) bác bỏ duy vật siêu hình máy móc và được Lênin tổng kết để bảo vệ chủ nghĩa duy vật.", more: [5, 7, 8, 9, 10, 13, 14, 18, 20]},
    {ch: 2, pg: 22, title: "Năm hình thức vận động, đứng im tương đối và tính thống nhất vật chất", body: "Không gian có tính khách quan, vô tận và ba chiều; thời gian có tính khách quan, vĩnh cửu và một chiều từ quá khứ tới tương lai. Thế giới thống nhất ở tính vật chất của nó: chỉ có một thế giới duy nhất là thế giới vật chất tồn tại khách quan, vĩnh viễn và các bộ phận trong nó đều liên hệ, chuyển hóa lẫn nhau theo quy luật.", more: [21, 25, 27, 28, 29, 30, 31, 32]}
   ]
  }
 ];
 for(const p of patches)if(LESSONS[p.id])Object.assign(LESSONS[p.id],{idea:p.idea,example:p.example,trap:p.trap,recall:p.recall,sol:p.sol,slideNotes:p.slideNotes});
})();

(function upgradeLessonsCh2(){
 if(typeof LESSONS==="undefined"||!Array.isArray(LESSONS))return;
 const patches = [
  {
   id: 4,
   idea: "Ý thức có nguồn gốc tự nhiên (bộ óc người cùng sự tác động của thế giới khách quan qua bốn trình độ phản ánh) và nguồn gốc xã hội (lao động quyết định trực tiếp nhất cùng ngôn ngữ là cái vỏ vật chất của tư duy). Bản chất ý thức là hình ảnh chủ quan của thế giới khách quan mang tính tích cực, sáng tạo và tác động trở lại vật chất thông qua hoạt động thực tiễn — tức toàn bộ hoạt động vật chất – cảm tính, có tính lịch sử – xã hội của con người nhằm cải tạo tự nhiên và xã hội.",
   example: "Từ yêu cầu thực tế phải tiết kiệm năng lượng (động lực), kỹ sư thu nhận cảm giác, tri giác và biểu tượng (nhận thức cảm tính) rồi khái quát thành khái niệm, phán đoán và suy lý (nhận thức lý tính), sau đó chế tạo nguyên mẫu chạy thử để kiểm chứng (tiêu chuẩn) và đưa vào sản xuất phục vụ xã hội (mục đích).",
   trap: "Cần phân biệt bốn trình độ phản ánh (vật lý – hóa học, sinh học, tâm lý động vật, ý thức) để bác bỏ quan điểm duy vật tầm thường của Moleschott (“óc tiết ra ý thức như gan tiết ra mật”). Về thực tiễn, phải thuộc đủ ba hình thức cơ bản (sản xuất vật chất là cơ bản, quyết định nhất; chính trị – xã hội; thực nghiệm khoa học) và đủ bốn tính chất của chân lý (khách quan, cụ thể, tương đối và tuyệt đối).",
   recall: "Nêu kết cấu hai chiều của ý thức, con đường biện chứng của sự nhận thức chân lý theo V.I. Lênin và mối quan hệ giữa chân lý tương đối với chân lý tuyệt đối.",
   sol: "Theo chiều ngang, ý thức gồm tri thức (phương thức tồn tại và yếu tố quyết định), tình cảm, niềm tin, ý chí; theo chiều sâu, gồm tự ý thức, tiềm thức và vô thức. Con đường biện chứng của nhận thức đi từ trực quan sinh động đến tư duy trừu tượng và từ tư duy trừu tượng trở về thực tiễn. Mỗi chân lý tương đối phản ánh đúng nhưng chưa hoàn toàn đầy đủ về đối tượng, song đều chứa đựng những hạt nhân của chân lý tuyệt đối; ngược lại, tổng số vô hạn các chân lý tương đối trong quá trình phát triển tạo thành chân lý tuyệt đối.",
   slideNotes: [
    {ch: 2, pg: 44, title: "Nguồn gốc, bản chất và hai lát cắt kết cấu của ý thức", body: "Phản ánh là thuộc tính phổ biến của mọi dạng vật chất, nhưng chỉ khi gắn với bộ óc người cùng lao động và ngôn ngữ thì phản ánh mới đạt tới trình độ ý thức có tính sáng tạo qua ba khâu (trao đổi thông tin, mô hình hóa đối tượng trong tư duy, hiện thực hóa mô hình qua thực tiễn). Khi phân loại kết cấu ý thức, tuyệt đối không trộn lát cắt yếu tố hợp thành (tri thức, tình cảm, ý chí) với lát cắt chiều sâu (tự ý thức, tiềm thức, vô thức).", more: [33, 38, 41, 45, 48, 51, 55, 56, 57, 58, 62, 63]},
    {ch: 2, pg: 195, title: "Thực tiễn, con đường nhận thức và bốn tính chất của chân lý", body: "Thực tiễn giữ bốn vai trò cốt lõi là cơ sở, động lực, mục đích của nhận thức và là tiêu chuẩn khách quan duy nhất để kiểm nghiệm chân lý; do đó cả bệnh kinh nghiệm (coi nhẹ lý luận) lẫn bệnh giáo điều (áp dụng công thức xa rời thực tiễn) đều vi phạm nguyên tắc thống nhất lý luận với thực tiễn. Bên cạnh tính khách quan, tính cụ thể và tính tương đối, chân lý còn mang tính tuyệt đối nên tuyệt đối không rơi vào chủ nghĩa tương đối hay chủ nghĩa bảo thủ giáo điều.", more: [187, 194, 197, 198]}
   ]
  },
  {
   id: 5,
   idea: "Phép biện chứng duy vật đặt nền móng trên hai nguyên lý phổ biến (mối liên hệ phổ biến và sự phát triển) cùng sáu cặp phạm trù cơ bản: cái riêng – cái chung (và cái đơn nhất), nguyên nhân – kết quả, tất nhiên – ngẫu nhiên, nội dung – hình thức, bản chất – hiện tượng và khả năng – hiện thực. Từ hai nguyên lý đó rút ra ba nguyên tắc phương pháp luận bắt buộc là nguyên tắc toàn diện, nguyên tắc lịch sử – cụ thể và nguyên tắc phát triển.",
   example: "Một sáng kiến cải tiến ban đầu chỉ xuất hiện ở một tổ sản xuất (cái đơn nhất) rồi dần được nhân rộng ra toàn nhà máy (chuyển hóa thành cái chung); ngược lại, quy trình thủ công cũ từng phổ biến ở mọi tổ (cái chung) nay chỉ còn sót lại ở một khâu (chuyển hóa thành cái đơn nhất) trước khi bị thay thế hoàn toàn.",
   trap: "Nguyên tắc toàn diện đòi hỏi xem xét nhiều mối liên hệ nhưng phải tìm ra trọng tâm chủ yếu, đối lập hoàn toàn với chủ nghĩa chiết trung (lắp ghép vô nguyên tắc, cào bằng mọi mối liên hệ ngang nhau) và thuật ngụy biện (đánh tráo cái thứ yếu, ngẫu nhiên thành cái cơ bản, bản chất). Đặc biệt chú ý hai cặp hay bị ra bẫy: cái riêng là cái toàn bộ nên phong phú hơn cái chung, còn cái chung là cái bộ phận nhưng sâu sắc, bản chất hơn cái riêng; và giả tượng là hiện tượng khách quan nhưng phản ánh xuyên tạc, ngược lại bản chất.",
   recall: "Hãy phân biệt nguyên nhân với nguyên cớ – điều kiện, nêu nguyên tắc hành động với cặp tất nhiên – ngẫu nhiên và giải thích quan hệ hai chiều của nội dung – hình thức.",
   sol: "Nguyên nhân là sự tương tác trực tiếp sinh ra kết quả (và chịu kết quả tác động trở lại), khác với điều kiện (môi trường xúc tác) và nguyên cớ (sự kiện bề ngoài che đậy nguyên nhân thật). Trong thực tiễn phải dựa vào cái tất nhiên (bắt nguồn từ mối liên hệ bản chất bên trong) nhưng không được bỏ qua cái ngẫu nhiên vì tất nhiên luôn vạch đường đi xuyên qua vô số cái ngẫu nhiên nên cần phương án dự phòng. Về nội dung – hình thức, nội dung quyết định hình thức, song hình thức phù hợp sẽ thúc đẩy còn hình thức lỗi thời sẽ kìm hãm mạnh mẽ nội dung.",
   slideNotes: [
    {ch: 2, pg: 83, title: "Nguyên tắc toàn diện, lịch sử – cụ thể và chống chiết trung, ngụy biện", body: "Mối liên hệ phổ biến có ba tính chất (khách quan, phổ biến, đa dạng), còn sự phát triển có bốn tính chất (khách quan, phổ biến, kế thừa, đa dạng), đồng thời cần phân biệt biện chứng khách quan của bản thân thế giới với biện chứng chủ quan trong tư duy. Khi vận dụng quan điểm toàn diện phải tránh cùng lúc ba sai lầm: cái nhìn phiến diện siêu hình, chủ nghĩa chiết trung cào bằng các mặt đối lập và thuật ngụy biện đánh tráo bản chất.", more: [69, 78, 85, 89, 92, 100, 103]},
    {ch: 2, pg: 148, title: "Sáu cặp phạm trù cơ bản và các mối chuyển hóa hai chiều", body: "Sáu cặp phạm trù gồm: (1) Cái riêng – Cái chung – Cái đơn nhất (chuyển hóa hai chiều Đơn nhất ↔ Chung; bác bỏ phái Duy thực và Duy danh); (2) Nguyên nhân – Kết quả (tác động ngược và chuyển hóa dây chuyền); (3) Tất nhiên – Ngẫu nhiên (ranh giới tương đối, chuyển hóa theo điều kiện); (4) Nội dung – Hình thức (một nội dung nhiều hình thức và ngược lại); (5) Bản chất – Hiện tượng (chú ý giả tượng xuyên tạc bản chất); (6) Khả năng – Hiện thực (phân biệt khả năng thực tế với hình thức, gần với xa; trong xã hội cần hoạt động thực tiễn con người để biến khả năng thành hiện thực).", more: [146, 150, 152, 156, 160, 164, 166, 167, 171, 176, 181, 182]}
   ]
  },
  {
   id: 6,
   idea: "Quy luật thống nhất và đấu tranh của các mặt đối lập (quy luật mâu thuẫn) là hạt nhân của phép biện chứng duy vật, vì nó vạch ra nguồn gốc và động lực bên trong của mọi sự vận động, phát triển. Trong cùng một chỉnh thể, các mặt đối lập vừa thống nhất (nương tựa, quy định làm tiền đề tồn tại cho nhau) vừa đấu tranh (bài trừ, phủ định nhau theo xu hướng trái ngược) dẫn tới sự chuyển hóa các mặt đối lập khi điều kiện chín muồi.",
   example: "Trong cơ thể sinh vật, quá trình đồng hóa (tổng hợp tích lũy chất) và quá trình dị hóa (phân giải giải phóng năng lượng) mang xu hướng trái ngược nhưng ràng buộc chặt chẽ nhau để duy trì sự sống; tương tự, trong thị trường, cung và cầu đối lập về xu hướng giá cả nhưng không thể tồn tại tách rời nhau.",
   trap: "Không phải mọi sự khác biệt ngẫu nhiên hay cuộc tranh cãi lời nói nào cũng là mâu thuẫn biện chứng, bởi điều kiện cần là hai khuynh hướng trái ngược phải cùng quy định nhau trong một chỉnh thể. Ngoài ra, luôn nhớ tính chất đối xứng: sự thống nhất của các mặt đối lập là tương đối, có điều kiện, tạm thời (gắn với đứng im tương đối), còn sự đấu tranh của các mặt đối lập là tuyệt đối, vĩnh viễn (gắn với vận động tuyệt đối).",
   recall: "Hãy phân biệt bốn trục phân loại mâu thuẫn và giải thích vì sao mâu thuẫn được giải quyết bằng sự chuyển hóa các mặt đối lập chứ không phải điều hòa mâu thuẫn.",
   sol: "Có bốn trục phân loại độc lập: cơ bản (quy định bản chất suốt quá trình) vs không cơ bản; chủ yếu (nổi lên chi phối một giai đoạn) vs thứ yếu; bên trong (nội tại chỉnh thể, giữ vai trò quyết định trực tiếp) vs bên ngoài; đối kháng (lợi ích cơ bản đối lập giữa các giai cấp) vs không đối kháng. Vì đấu tranh là tuyệt đối nên khi mâu thuẫn phát triển gay gắt và hội đủ điều kiện, các mặt đối lập chuyển hóa lẫn nhau (hoặc cả hai đều chuyển hóa lên hình thức cao hơn) làm sự vật cũ mất đi và sự vật mới tiến bộ hơn ra đời.",
   slideNotes: [
    {ch: 2, pg: 119, title: "Hạt nhân phép biện chứng: Thống nhất tương đối và Đấu tranh tuyệt đối", body: "Để nhận diện đúng một câu hỏi về quy luật mâu thuẫn, trước hết phải xác định xem đề đang hỏi vị trí quy luật (hạt nhân, nguồn gốc – động lực), hỏi tính chất của thống nhất (tương đối, tạm thời) và đấu tranh (tuyệt đối), hay hỏi một trong bốn tiêu chí phân loại mâu thuẫn. Đặc biệt chú ý ranh giới đối tượng đang xét vì đổi hệ quy chiếu chỉnh thể có thể chuyển mâu thuẫn bên ngoài thành mâu thuẫn bên trong.", more: [120, 121, 122, 124, 125, 126, 127]}
   ]
  },
  {
   id: 7,
   idea: "Chương hai hoàn thiện bằng hai quy luật lớn về cách thức và khuynh hướng phát triển. Quy luật lượng – chất chỉ ra cách thức vận động: sự tích lũy dần về lượng trong giới hạn độ đến điểm nút sẽ thực hiện bước nhảy làm thay đổi căn bản về chất; ngược lại, khi chất mới ra đời lại tác động trở lại quy định quy mô, trình độ và nhịp điệu vận động mới của lượng. Quy luật phủ định của phủ định chỉ ra khuynh hướng phát triển tiến lên theo đường xoáy ốc thông qua ít nhất hai lần phủ định biện chứng (mang tính khách quan và kế thừa có chọn lọc).",
   example: "Ở quy luật lượng – chất, học sinh phổ thông tích lũy kiến thức đủ chuẩn thi đậu đại học (bước nhảy về chất), rồi chính tư cách sinh viên (chất mới) lại đòi hỏi khối lượng đọc và nhịp độ tự học cao hơn hẳn (lượng mới); ngoài ra than chì và kim cương cùng làm từ cacbon nhưng khác chất do khác phương thức liên kết nguyên tử. Ở quy luật phủ định của phủ định, hạt lúa gieo xuống đất nảy thành cây lúa (phủ định lần 1) rồi trổ bông cho nhiều hạt lúa mới ở trình độ cao hơn (phủ định lần 2), khác hẳn việc đem hạt lúa xay thành bột (phủ định siêu hình chấm dứt phát triển).",
   trap: "Trong quy luật lượng – chất, cần chống cùng lúc hai sai lầm cực đoan: bệnh tả khuynh (nóng vội, chủ quan đốt cháy giai đoạn khi chưa tích lũy đủ lượng) và bệnh hữu khuynh (bảo thủ, trì trệ, không dám thực hiện bước nhảy khi lượng đã đạt điểm nút); đồng thời không nhầm trục phạm vi bước nhảy (toàn bộ / cục bộ) với trục thời gian (tức thời / dần dần) và không để đề tráo chữ “phương thức liên kết” thành “quá trình liên kết”. Trong quy luật phủ định của phủ định, cần bác bỏ cả chủ nghĩa hư vô phủ định sạch trơn lẫn thái độ bảo thủ kế thừa nguyên xi, và nhớ một chu kỳ phát triển cần ít nhất hai lần phủ định (có thể nhiều hơn hai lần).",
   recall: "So sánh vai trò của ba quy luật cơ bản trong phép biện chứng duy vật và giải thích ý nghĩa hình ảnh đường xoáy ốc đi lên.",
   sol: "Quy luật mâu thuẫn vạch ra nguồn gốc, động lực của sự phát triển; quy luật lượng – chất chỉ ra cách thức diễn ra quá trình biến đổi hai chiều lượng ↔ chất; còn quy luật phủ định của phủ định chỉ ra khuynh hướng vận động đi lên. Hình ảnh đường xoáy ốc diễn tả đồng thời hai đặc trưng của sự phát triển: tính chu kỳ có lặp lại một số nét của điểm xuất phát sau ít nhất hai lần phủ định, nhưng tính kế thừa biện chứng bảo đảm mỗi vòng xoáy đều nằm trên cơ sở cao hơn chứ không khép kín như vòng tròn.",
   slideNotes: [
    {ch: 2, pg: 112, title: "Chiều thuận – chiều ngược Lượng ↔ Chất, bốn loại bước nhảy và tả – hữu khuynh", body: "Chất của sự vật không chỉ do các yếu tố cấu thành mà còn do phương thức liên kết giữa các yếu tố quyết định. Khi tích lũy đủ lượng tới điểm nút, bước nhảy diễn ra dưới bốn hình thức theo hai tiêu chí độc lập (tức thời vs dần dần theo nhịp độ thời gian; toàn bộ vs cục bộ theo quy mô), sau đó chất mới ra đời lập tức mở ra một độ mới cùng tốc độ tích lũy lượng mới.", more: [105, 106, 108, 110, 113, 114, 115, 116, 117, 118]},
    {ch: 2, pg: 133, title: "Phủ định biện chứng, chu kỳ đường xoáy ốc và tổng kết ba quy luật", body: "Phủ định biện chứng có bốn tính chất (khách quan, phổ biến, đa dạng – phong phú và kế thừa biện chứng, trong đó khách quan và kế thừa là hai đặc trưng nổi bật nhất), xuất phát từ mâu thuẫn tự thân của sự vật. Chu kỳ phát triển qua ít nhất hai lần phủ định tạo nên đường xoáy ốc quanh co, phức tạp nhưng xét về khuynh hướng chung cái mới tất yếu thắng cái cũ.", more: [131, 134, 138, 142, 145]}
   ]
  },
  {
   id: 8,
   idea: "Sản xuất vật chất là cơ sở tồn tại và phát triển của xã hội loài người (bên cạnh sản xuất tinh thần và sản xuất ra bản thân con người). Phương thức sản xuất là sự thống nhất biện chứng giữa lực lượng sản xuất (biểu thị năng lực chinh phục tự nhiên, gồm người lao động và tư liệu sản xuất) với quan hệ sản xuất (biểu thị quan hệ kinh tế giữa người với người gồm sở hữu tư liệu sản xuất, tổ chức quản lý và phân phối sản phẩm).",
   example: "Cối xay quay bằng tay đưa lại xã hội có lãnh chúa phong kiến, còn cối xay chạy bằng hơi nước đưa lại xã hội có nhà tư bản công nghiệp (LLSX quyết định QHSX); ngược lại, khi một hợp tác xã giữ nguyên máy móc nhưng cải tiến cơ chế khoán quản và phân phối hợp lý làm năng suất lao động tăng vọt, đó là QHSX tác động trở lại thúc đẩy LLSX.",
   trap: "Phải phân biệt rạch ròi ba tiêu chí hay bị hỏi chéo: trong lực lượng sản xuất, người lao động là nhân tố hàng đầu giữ vai trò quyết định, còn công cụ lao động là yếu tố động nhất, cách mạng nhất và là thước đo phân biệt các thời đại kinh tế; trong khi đó, quan hệ sở hữu tư liệu sản xuất là mặt quyết định nhất của quan hệ sản xuất. Đặc biệt, QHSX có thể trở thành “xiềng xích” kìm hãm LLSX theo cả hai hướng: lạc hậu hơn hoặc vượt trước giả tạo chủ quan duy ý chí so với trình độ LLSX.",
   recall: "Trình bày kết cấu chi tiết của lực lượng sản xuất và cơ chế tác động hai chiều của quy luật quan hệ sản xuất phù hợp với trình độ phát triển của lực lượng sản xuất.",
   sol: "Lực lượng sản xuất gồm người lao động (thể lực, trí lực, kỹ năng, kinh nghiệm) và tư liệu sản xuất (gồm đối tượng lao động và tư liệu lao động, trong tư liệu lao động có công cụ lao động và phương tiện lao động; ngày nay khoa học đã trở thành lực lượng sản xuất trực tiếp). Về quy luật: LLSX là mặt năng động quyết định sự ra đời, tính chất và biến đổi của QHSX; ngược lại, QHSX mang tính độc lập tương đối nên khi phù hợp sẽ mở đường thúc đẩy LLSX phát triển, còn khi không phù hợp (lạc hậu hoặc vượt trước giả tạo) sẽ kìm hãm LLSX, đòi hỏi giải quyết mâu thuẫn để chuyển sang phương thức sản xuất mới.",
   slideNotes: [
    {ch: 3, pg: 15, title: "Sản xuất vật chất, người lao động, công cụ lao động và khoa học trực tiếp", body: "Tiêu chí quan trọng nhất để đánh giá trình độ phát triển của nền sản xuất xã hội là năng suất lao động xã hội (tránh nhầm với thu nhập bình quân đầu người hay quy mô GDP). Trong xưởng sản xuất, đối tượng lao động là vật nhận tác động để biến đổi (như khúc gỗ), công cụ lao động là vật truyền tác động trực tiếp (như lưỡi cưa), còn tri thức khoa học trở thành lực lượng sản xuất trực tiếp khi kết tinh vào máy móc, quy trình và trình độ người lao động.", more: [5, 9, 14, 18, 19, 20, 21, 24]},
    {ch: 3, pg: 32, title: "Quy luật QHSX phù hợp với trình độ phát triển của LLSX", body: "Quy luật này là quy luật cơ bản nhất, phổ biến nhất chi phối toàn bộ sự vận động lịch sử xã hội loài người qua mọi phương thức sản xuất. Khi phân tích tình huống, luôn kiểm tra mũi tên nhân quả xem công cụ/kỹ năng đổi trước kéo theo tổ chức đổi theo (LLSX quyết định QHSX) hay cơ chế quản lý/phân phối đổi trước kích thích năng suất tăng lên (QHSX tác động trở lại LLSX).", more: [28, 29, 34, 37]}
   ]
  }
 ];
 for(const p of patches)if(LESSONS[p.id])Object.assign(LESSONS[p.id],{idea:p.idea,example:p.example,trap:p.trap,recall:p.recall,sol:p.sol,slideNotes:p.slideNotes});
})();

(function upgradeLessonsCh3AndIntro(){
 if(typeof LESSONS==="undefined"||!Array.isArray(LESSONS))return;
 const patches = [
  {
   id: 9,
   idea: "Cơ sở hạ tầng là toàn bộ những quan hệ sản xuất hợp thành cơ cấu kinh tế của một xã hội (gồm quan hệ sản xuất thống trị giữ vai trò chi phối, quan hệ sản xuất tàn dư và quan hệ sản xuất mầm mống), còn kiến trúc thượng tầng là toàn bộ hệ thống quan điểm xã hội cùng những thiết chế tương ứng hình thành trên cơ sở kinh tế ấy (trong đó nhà nước có sức mạnh tác động trực tiếp nhất). Sự vận động thay thế lẫn nhau của các hình thái kinh tế – xã hội (gồm ba bộ phận cơ bản: lực lượng sản xuất, quan hệ sản xuất và kiến trúc thượng tầng) là một quá trình lịch sử – tự nhiên.",
   example: "Khi một chế độ kinh tế mới xác lập quan hệ sở hữu mới, hệ thống pháp luật và tổ chức nhà nước phải thay đổi theo để phù hợp (cơ sở hạ tầng quyết định kiến trúc thượng tầng); ngược lại, một đạo luật tiến bộ tháo gỡ điểm nghẽn giao dịch sẽ tạo xung lực mạnh mẽ cho cơ sở kinh tế phát triển (kiến trúc thượng tầng tác động trở lại).",
   trap: "Tuyệt đối không hiểu “cơ sở hạ tầng” trong duy vật lịch sử theo nghĩa đời thường là đường sá, cầu cống hay điện lưới; đồng thời không tuyệt đối hóa kinh tế thành nhân tố duy nhất kẻo rơi vào chủ nghĩa duy vật tầm thường. Riêng luận điểm Việt Nam quá độ lên CNXH bỏ qua chế độ TBCN phải nắm đúng từ khóa giáo trình: đó là bỏ qua việc xác lập vị trí thống trị của quan hệ sản xuất và kiến trúc thượng tầng tư bản chủ nghĩa, đồng thời kế thừa thành tựu khoa học, công nghệ của nhân loại.",
   recall: "Giải thích ý nghĩa luận điểm “sự phát triển các hình thái kinh tế – xã hội là một quá trình lịch sử – tự nhiên” và nêu tiêu chuẩn phân biệt bản chất các chế độ xã hội.",
   sol: "Quá trình lịch sử – tự nhiên khẳng định sự phát triển xã hội tuân theo các quy luật khách quan độc lập với ý muốn chủ quan, nhưng các quy luật ấy được thực hiện thông qua hoạt động có ý thức của con người; do đó, xét tiến trình chung nhân loại phát triển tuần tự, song từng quốc gia cụ thể vẫn có thể rút ngắn, bỏ qua một vài hình thái nhờ điều kiện lịch sử và giao lưu quốc tế. Tiêu chuẩn quan trọng nhất để phân biệt bản chất các chế độ xã hội khác nhau là quan hệ sản xuất (trước hết là quan hệ sở hữu tư liệu sản xuất thống trị), khác với công cụ lao động dùng phân biệt các thời đại kinh tế.",
   slideNotes: [
    {ch: 3, pg: 41, title: "Kết cấu CSHT – KTTT và tác động hai chiều kinh tế – chính trị", body: "Trong kết cấu cơ sở hạ tầng có ba loại quan hệ sản xuất cùng tồn tại, trong đó quan hệ sản xuất thống trị quyết định tính chất toàn bộ cơ cấu kinh tế. Trong kiến trúc thượng tầng, chính trị và pháp luật phản ứng nhanh nhất với biến đổi kinh tế, còn nhà nước là công cụ quyền lực công tác động mạnh nhất trở lại cơ sở hạ tầng theo chiều thúc đẩy (nếu phù hợp quy luật kinh tế) hoặc kìm hãm (nếu đi ngược quy luật).", more: [40, 42, 43, 44, 46, 47, 49]},
    {ch: 3, pg: 55, title: "Học thuyết hình thái KT–XH và con đường quá độ bỏ qua ở Việt Nam", body: "Học thuyết hình thái kinh tế – xã hội cung cấp phương pháp khoa học để phân kỳ lịch sử và bác bỏ quan điểm phiến diện của Rousseau hay cách phân chia thuần túy công nghệ của Alvin Toffler. Con đường bỏ qua chế độ TBCN ở Việt Nam không phủ định sạch trơn mà tiếp thu khoa học – công nghệ, quản lý hiện đại và duy trì kinh tế nhiều thành phần trong thời kỳ quá độ từ nền sản xuất nhỏ phổ biến.", more: [54, 56, 58, 60, 61]}
   ]
  },
  {
   id: 10,
   idea: "Theo định nghĩa kinh điển của V.I. Lênin (Sáng kiến vĩ đại, 1919), giai cấp là những tập đoàn người to lớn khác nhau về địa vị trong một hệ thống sản xuất xã hội nhất định trong lịch sử, khác nhau về quan hệ đối với tư liệu sản xuất, về vai trò trong tổ chức lao động xã hội, và do đó khác nhau về cách thức hưởng thụ và quy mô hưởng thụ phần của cải xã hội — nhờ vậy tập đoàn này có thể chiếm đoạt lao động của tập đoàn khác. Khi mâu thuẫn giai cấp phát triển đến mức không thể điều hòa thì nhà nước tất yếu ra đời với tư cách cơ quan thống trị giai cấp mang ba đặc trưng cơ bản và thực hiện cả chức năng thống trị chính trị lẫn chức năng xã hội.",
   example: "Sản xuất phát triển làm xuất hiện sản phẩm dư thừa tương đối là nguyên nhân sâu xa, còn chế độ sở hữu tư nhân về tư liệu sản xuất là nguyên nhân trực tiếp làm phân hóa giai cấp; tương tự, mâu thuẫn LLSX – QHSX là nguyên nhân sâu xa, còn đấu tranh giai cấp là nguyên nhân trực tiếp dẫn tới cách mạng xã hội.",
   trap: "Phải phân biệt rạch ròi ba đặc trưng cơ bản của nhà nước (quản lý cư dân theo lãnh thổ, thiết lập quyền lực công cộng đặc biệt có bộ máy cưỡng chế chuyên nghiệp, thu thuế khóa nuôi bộ máy) với nguồn gốc (mâu thuẫn giai cấp không thể điều hòa) và bốn kiểu nhà nước lịch sử (chủ nô, phong kiến, tư sản, vô sản). Đồng thời cần phân biệt cách mạng xã hội (thay đổi căn bản chế độ, bằng phương pháp bạo lực hoặc hòa bình) với cải cách và đảo chính, cũng như tách đặc thù dân tộc Việt Nam hình thành sớm do yêu cầu trị thủy và chống ngoại xâm khỏi trình tự gắn với CNTB ở Tây Âu.",
   recall: "Nêu ba hình thức đấu tranh của giai cấp vô sản trước khi giành chính quyền, tiến trình bốn hình thức cộng đồng người trong lịch sử và quan hệ giai cấp – dân tộc – nhân loại.",
   sol: "Trước khi giành chính quyền, giai cấp vô sản tiến hành ba hình thức đấu tranh cơ bản gồm đấu tranh kinh tế (đòi tăng lương, giảm giờ làm), đấu tranh tư tưởng (phê phán hệ tư tưởng tư sản) và đấu tranh chính trị (hình thức cao nhất nhằm giành chính quyền); sang thời kỳ quá độ lên CNXH, đấu tranh giai cấp tiếp tục trong điều kiện mới với nội dung trọng tâm là phát triển kinh tế – xã hội và bảo vệ thành quả cách mạng. Lịch sử cộng đồng người đi qua thị tộc → bộ lạc → bộ tộc → dân tộc (với năm đặc trưng về lãnh thổ, kinh tế, ngôn ngữ, văn hóa – tâm lý và nhà nước); trong quan hệ giai cấp – dân tộc – nhân loại, lợi ích giai cấp công nhân thống nhất với lợi ích chân chính của dân tộc và sự tiến bộ của nhân loại.",
   slideNotes: [
    {ch: 3, pg: 69, title: "Giai cấp, đấu tranh giai cấp và đặc thù dân tộc Việt Nam", body: "Trong định nghĩa giai cấp của Lênin, quan hệ sở hữu đối với tư liệu sản xuất là tiêu chuẩn quyết định nhất (lưu ý riêng câu BK-LMS b3-12 chấm “quan hệ sản xuất”, còn giáo trình chuẩn ghi “phương thức sản xuất”). Dân tộc ở châu Âu hình thành gắn với sự ra đời của CNTB, nhưng ở phương Đông và Việt Nam dân tộc hình thành rất sớm do yêu cầu cố kết cộng đồng để trị thủy, làm thủy lợi và chống ngoại xâm bảo vệ độc lập.", more: [73, 75, 83, 86, 87, 88, 89, 95, 97, 98, 100, 101, 102]},
    {ch: 3, pg: 105, title: "Nhà nước, bốn kiểu nhà nước lịch sử và cách mạng xã hội", body: "Nhà nước vô sản là “nhà nước nửa nhà nước” của số đông nhân dân lao động thống trị số ít bóc lột và sẽ tự tiêu vong khi hoàn thành chức năng lịch sử làm mất cơ sở đối kháng giai cấp. Cách mạng xã hội đòi hỏi sự kết hợp giữa điều kiện khách quan (tình thế cách mạng) và nhân tố chủ quan để tạo thành thời cơ cách mạng, được thực hiện chủ yếu bằng bạo lực cách mạng và trong điều kiện hiếm hoi thuận lợi có thể bằng phương pháp hòa bình.", more: [107, 108, 109, 110, 111, 113, 114, 116, 117, 118]}
   ]
  },
  {
   id: 11,
   idea: "Tồn tại xã hội (gồm phương thức sản xuất vật chất giữ vai trò quyết định nhất, điều kiện tự nhiên và dân số) quyết định ý thức xã hội; tuy nhiên, ý thức xã hội có tính độc lập tương đối thể hiện rõ qua năm phương diện: thường lạc hậu hơn, có thể vượt trước, có tính kế thừa trong phát triển, có sự tác động qua lại giữa bảy hình thái ý thức xã hội và tác động trở lại tồn tại xã hội. Về triết học con người, con người là thực thể sinh học – xã hội, trong tính hiện thực bản chất con người là tổng hòa những quan hệ xã hội, đồng thời quần chúng nhân dân là lực lượng quyết định sáng tạo nên lịch sử.",
   example: "Khi một làng đã có hệ thống nước máy hiện đại mà vẫn giữ thói quen cũ thì đó là tính lạc hậu; khi tư tưởng khoa học dự báo trúng xu hướng kinh tế xanh là tính vượt trước; khi triết học Mác tiếp thu phép biện chứng Hêghen là tính kế thừa; và khi ý thức chính trị – pháp quyền định hướng các cải cách đời sống là sự tác động trở lại tồn tại xã hội.",
   trap: "Cần nắm đủ bảy hình thái ý thức xã hội (chính trị, pháp quyền, đạo đức, khoa học, nghệ thuật/thẩm mỹ, tôn giáo, triết học) và không trộn lát cắt lĩnh vực này với lát cắt trình độ phản ánh (ý thức thông thường vs ý thức lý luận; tâm lý xã hội vs hệ tư tưởng). Về tha hóa lao động, phải nhớ nguyên nhân sâu xa là chế độ tư hữu tư liệu sản xuất và phân công lao động tự phát, dẫn tới tình trạng sản phẩm và hoạt động lao động trở thành sức mạnh xa lạ thống trị ngược lại con người, đảo lộn chức năng người – con vật và làm tha hóa quan hệ giữa người với người.",
   recall: "Hãy nêu năm biểu hiện tính độc lập tương đối của ý thức xã hội, ba bộ phận cấu thành quần chúng nhân dân và mối quan hệ giữa quần chúng nhân dân với lãnh tụ.",
   sol: "Năm biểu hiện tính độc lập tương đối gồm: (1) thường lạc hậu hơn tồn tại xã hội; (2) có thể vượt trước tồn tại xã hội; (3) có tính kế thừa lịch sử; (4) các hình thái ý thức xã hội tác động qua lại lẫn nhau; (5) ý thức xã hội tác động trở lại tồn tại xã hội theo hướng thúc đẩy hoặc kìm hãm. Quần chúng nhân dân gồm ba bộ phận (người lao động sản xuất vật chất – tinh thần là hạt nhân cơ bản; các bộ phận chống giai cấp thống trị áp bức; các tầng lớp thúc đẩy tiến bộ xã hội), giữ vai trò quyết định sự phát triển lịch sử, còn cá nhân lãnh tụ giữ vai trò định hướng và tổ chức phong trào trên cơ sở lợi ích quần chúng (tránh tệ sùng bái cá nhân).",
   slideNotes: [
    {ch: 3, pg: 123, title: "Kết cấu ý thức xã hội, năm biểu hiện độc lập tương đối và bảy hình thái", body: "Trong năm biểu hiện tính độc lập tương đối, sinh viên rất hay bỏ quên ba biểu hiện cuối là tính kế thừa, sự tác động qua lại giữa các hình thái ý thức xã hội (mỗi thời đại thường có một hình thái nổi lên chi phối như tôn giáo thời Trung cổ hay chính trị – khoa học thời hiện đại) và chiều ý thức xã hội tác động trở lại tồn tại xã hội thông qua hoạt động thực tiễn của quần chúng.", more: [120, 124, 125, 126, 127, 128, 129, 130]},
    {ch: 3, pg: 136, title: "Bản chất con người, tha hóa lao động và quan hệ quần chúng – lãnh tụ", body: "Lao động là điều kiện tiên quyết, chủ yếu quyết định sự hình thành và phát triển con người cả về mặt sinh vật lẫn xã hội. Hiện tượng tha hóa lao động chỉ bị xóa bỏ triệt để khi xóa bỏ chế độ tư hữu tư bản chủ nghĩa để giải phóng giai cấp công nhân, giải phóng con người và giải phóng toàn thể nhân loại phát triển toàn diện.", more: [133, 134, 138, 140, 141, 142, 143, 145, 147, 148]}
   ]
  },
  {
   id: 12,
   idea: "Chủ nghĩa Mác – Lênin là một hệ thống lý luận khoa học thống nhất do C. Mác và Ph. Ăngghen sáng lập vào những năm 1840 ở Tây Âu và được V.I. Lênin bảo vệ, phát triển trong thời đại đế quốc chủ nghĩa cuối thế kỷ XIX – đầu thế kỷ XX. Hệ thống ấy gồm ba bộ phận lý luận cấu thành gắn bó hữu cơ là Triết học Mác – Lênin (nền tảng thế giới quan và phương pháp luận), Kinh tế chính trị học Mác – Lênin và Chủ nghĩa xã hội khoa học.",
   example: "Cùng phân tích một nhà máy công nghiệp: hỏi quy luật chung giữa công cụ sản xuất và cách tổ chức xã hội thuộc Triết học (duy vật lịch sử); hỏi nguồn gốc giá trị thặng dư thuộc Kinh tế chính trị học; còn hỏi sứ mệnh lịch sử của giai cấp công nhân trong việc xây dựng xã hội mới thuộc Chủ nghĩa xã hội khoa học.",
   trap: "Không đánh đồng tên toàn hệ thống (Chủ nghĩa Mác – Lênin) với riêng học phần Triết học, đồng thời tách rõ ba bộ phận cấu thành (Triết học, KTCT học, CNXHKH) khỏi ba nguồn gốc lý luận trực tiếp mà Mác – Ăngghen đã kế thừa (Triết học cổ điển Đức, KTCT cổ điển Anh, CNXH không tưởng Pháp – Anh).",
   recall: "Hãy xác định vai trò lịch sử của Mác, Ăngghen, Lênin và chỉ ra mục tiêu cuối cùng cùng chức năng cốt lõi của học phần Triết học Mác – Lênin.",
   sol: "C. Mác và Ph. Ăngghen sáng lập học thuyết trong bối cảnh chủ nghĩa tư bản tự do cạnh tranh, còn V.I. Lênin kế tục, bảo vệ và phát triển sáng tạo trong điều kiện chủ nghĩa tư bản chuyển sang giai đoạn đế quốc chủ nghĩa và thực tiễn xây dựng CNXH sau Cách mạng Tháng Mười. Mục đích cuối cùng của học thuyết là giải phóng giai cấp công nhân, giải phóng con người và giải phóng nhân loại, còn học phần Triết học trang bị thế giới quan duy vật biện chứng và phương pháp luận khoa học cho người học.",
   slideNotes: [
    {ch: 1, pg: 71, title: "Vị trí học phần và chức năng phương pháp luận trong thực tiễn hiện đại", body: "Triết học Mác – Lênin không làm thay các phép tính chuyên ngành kỹ thuật hay kinh tế, mà cung cấp thế giới quan duy vật và phương pháp luận biện chứng giúp phân tích điều kiện khách quan, nhận diện mối liên hệ chủ yếu và kiểm nghiệm giải pháp bằng thực tiễn.", more: [59, 72, 75, 76]}
   ]
  },
  {
   id: 13,
   idea: "Theo sơ đồ định hướng của học phần (đề cương trang 12), cùng một đối tượng thực tế có thể được soi chiếu từ ba góc tiếp cận triết học cơ bản là bản thể luận, nhận thức luận và giá trị luận. Cụ thể, bản thể luận truy hỏi cái gì tồn tại và nền tảng khách quan của tồn tại là gì; nhận thức luận truy hỏi con người biết bằng con đường nào và dựa vào căn cứ nào để kiểm chứng chân lý; còn giá trị luận truy hỏi điều gì đáng coi trọng và nên ưu tiên tiêu chuẩn lựa chọn nào.",
   example: "Trước hiện tượng một dòng sông bị ô nhiễm, câu hỏi “các kim loại nặng có tồn tại độc lập với ý kiến cư dân hay không?” thuộc bản thể luận; câu hỏi “quy trình lấy mẫu nào đủ độ tin cậy để khẳng định mức ô nhiễm?” thuộc nhận thức luận; còn câu hỏi “nên ưu tiên sức khỏe cộng đồng hay việc làm trước mắt khi xử lý?” thuộc giá trị luận.",
   trap: "Không được nhìn một danh từ đơn lẻ như “công bằng” hay “ô nhiễm” để đoán góc tiếp cận, mà phải đọc động từ chính của câu hỏi: chẳng hạn “làm thế nào biết người được khảo sát thực sự coi trọng công bằng?” chứa từ “coi trọng” nhưng động từ hỏi cách thu thập và kiểm chứng bằng chứng nên vẫn thuộc nhận thức luận.",
   recall: "Một trường đại học dự định dùng hệ thống AI hỗ trợ chấm điểm tự luận. Hãy đặt ba câu hỏi tương ứng với bản thể luận, nhận thức luận và giá trị luận cho tình huống này.",
   sol: "Câu hỏi “năng lực lập luận thực tế của sinh viên có tồn tại độc lập với thuật toán chấm điểm hay không?” thuộc bản thể luận; câu hỏi “bằng chứng thực nghiệm nào chứng minh điểm do AI chấm phản ánh chính xác năng lực viết?” thuộc nhận thức luận; và câu hỏi “khi thiết kế quy chế chấm thi, quyền được giải thích minh bạch của sinh viên nên được đặt ở mức ưu tiên nào?” thuộc giá trị luận.",
   slideNotes: [
    {ch: 1, pg: 27, title: "Liên kết ba góc tiếp cận với hai mặt vấn đề cơ bản của triết học", body: "Trong chương trình học phần, bản thể luận gắn trực tiếp với mặt thứ nhất (vật chất và ý thức cái nào có trước), nhận thức luận gắn trực tiếp với mặt thứ hai (khả năng nhận thức thế giới), còn giá trị luận mở rộng sang ý nghĩa nhân sinh và chuẩn mực hành động thực tiễn của con người.", more: [26, 32]}
   ]
  }
 ];
 for(const p of patches)if(LESSONS[p.id])Object.assign(LESSONS[p.id],{idea:p.idea,example:p.example,trap:p.trap,recall:p.recall,sol:p.sol,slideNotes:p.slideNotes});
})();

function cheatPage(){
 const head = typeof header==="function"
  ? header("Chốt điểm 10 · Tờ A4 Cấm Sai","Bản đồ khóa 40/40 SP1031","Tổng hợp toàn bộ cảnh báo quy chế, đính chính đáp án sai trong tài liệu PDF gốc, 6 quy ước chấm BK-LMS, 18 vùng trắng phân loại 9–10 điểm và chiến thuật 50 phút phòng thi.")
  : `<div class="pagehead"><div class="eyebrow">Chốt điểm 10 · Tờ A4 Cấm Sai</div><h1>Bản đồ khóa 40/40 SP1031</h1></div>`;
 const killerCount = typeof assessed!=="undefined"
  ? assessed.filter(q=>q.killer||q.id.startsWith("chot10-")||q.id.startsWith("hai-ngay-")).length
  : 20;
 const dLink = (doc,pg,label)=>typeof docLink==="function"?docLink(doc,pg,label):`${label} (tr. ${pg})`;
 const sLink = (ch,pg)=>typeof slideLink==="function"?slideLink(ch,pg):`Slide Ch.${ch} · tr. ${pg}`;
 const navLink = (r,label,cls)=>typeof link==="function"?link(r,label,cls):`<a class="${cls||"btn"}" href="#${r}">${label}</a>`;

 return head+`<div class="reading stack">
  <section class="panel splitline">
   <div>
    <div class="chapter">Bộ lọc phân loại 9,0 – 10,0 điểm</div>
    <h3>Luyện ngay nhóm câu bẫy biện chứng & vùng trắng (${killerCount} câu trọng tâm)</h3>
    <p class="sub">Dùng cuối Ngày 1 và sáng – chiều Ngày 2 sau khi đã đọc qua bảng đính chính bên dưới.</p>
   </div>
   <div class="actions" style="margin:0">
    <button type="button" class="btn dark" data-killer>Luyện 20 câu chốt chặn điểm 10 →</button>
    ${navLink("day/1","Về lịch Ngày 2","btn")}
   </div>
  </section>

  <section class="panel warn-box">
   <div class="chapter">1 · Cảnh báo đỏ quy chế & đính chính tài liệu gốc</div>
   <h2>Bắt buộc đọc kỹ trước khi ôn để không mất điểm oan</h2>
   <div class="resultrow">
    <b>CẤM THI CUỐI KỲ (0 ĐIỂM) NẾU THIẾU 4/4 QUIZ BK-LMS (${dLink(2,9,"Đề cương")})</b>
    <p>Sinh viên bắt buộc hoàn thành đủ <b>4 bài Quiz trên BK-LMS đúng hạn</b> (gồm <i>Quiz 1 – Giới thiệu học phần</i> và 3 Quiz Chương 1, 2, 3), đồng thời không nghỉ quá số buổi quy định và không có cột quá trình 0 điểm. Làm bài trên web này <b>không thay thế</b> việc nộp bài trên BK-LMS.</p>
   </div>
   <div class="resultrow">
    <b>CẢNH BÁO FILE <code>so-do-triet.pdf</code> (Tài liệu cũ HK213)</b>
    <p>Sơ đồ này có ghi chú tay <code>(o thi HK213)</code> và đã cắt bỏ 5 mảng lớn (<i>Ý thức, 6 cặp phạm trù, Lý luận nhận thức, Nhà nước – CMXH, Ý thức xã hội</i>). Đề cương HK261 (${dLink(2,8,"Quy cách thi")}) quy định <b>KHÔNG giới hạn nội dung ôn tập</b> theo Giáo trình Bộ GD&amp;ĐT (2021) — tuyệt đối không bỏ thi 5 mảng này.</p>
   </div>
   <h3>Bảng đính chính 4 đáp án tô/khoanh SAI &amp; 1 lỗi gõ trong <code>on-triet-242.pdf</code></h3>
   <div style="overflow-x:auto">
    <table>
     <thead><tr><th>Trang PDF</th><th>Nội dung câu hỏi trong bản chụp</th><th>Bản PDF gốc tô/ghi SAI</th><th>Đáp án ĐÚNG chuẩn học thuật</th></tr></thead>
     <tbody>
      <tr><td>${dLink(0,25,"tr. 25")} (ảnh 3)</td><td>Chỉ tiêu quan trọng nhất đánh giá trình độ phát triển nền sản xuất xã hội</td><td>Tô vàng sai: <i>c. Thu nhập bình quân đầu người</i> (bị cắt mất dòng d)</td><td><b>Năng suất lao động xã hội</b> (khớp <code>b3-30</code>)</td></tr>
      <tr><td>${dLink(0,31,"tr. 31")} (ảnh 1)</td><td>Cơ chế vận động của nguyên tử theo quan niệm cổ đại của Đêmôcrít</td><td>Khoanh sai: <i>c. không theo quy luật, ngẫu nhiên và bất định</i></td><td><b>a. Trong chân không theo đường elíp, nặng ở tâm, nhẹ bay lên cao</b> (khớp tr. 37)</td></tr>
      <tr><td>${dLink(0,31,"tr. 31")} (ảnh 3)</td><td>Quan điểm “nhân tố kinh tế là nhân tố quyết định duy nhất trong lịch sử”</td><td>Khoanh &amp; tô sai: <i>c. Chủ nghĩa duy vật biện chứng</i></td><td><b>a. Chủ nghĩa duy vật tầm thường</b> (giản lược lịch sử vào kinh tế, <code>p76</code>)</td></tr>
      <tr><td>${dLink(0,33,"tr. 33")} (ảnh 1)</td><td>Thành tựu thúc đẩy đấu tranh giữa KH/CNDV với CNDT và tôn giáo TK XV–XVI</td><td>Khoanh &amp; tô sai: <i>a. sinh học và vật lý học</i></td><td><b>c. Phát kiến địa lý, thiên văn học và KH thực nghiệm TK XV–XVI</b> (${sLink(1,19)})</td></tr>
      <tr><td>${dLink(0,24,"tr. 24")} (câu 1)</td><td>Lỗi gõ khi định nghĩa lực lượng sản xuất</td><td>Đáp án B tô vàng bị gõ nhầm thành <i>Lực lượng lao động</i></td><td><b>Lực lượng sản xuất</b> (phân biệt rõ với sức lao động)</td></tr>
     </tbody>
    </table>
   </div>
   <h3>6 quy ước chấm đặc thù của ngân hàng BK-LMS cần thuộc lòng nếu đề trích nguyên văn</h3>
   <div style="overflow-x:auto">
    <table>
     <thead><tr><th>Mã câu</th><th>Điểm vênh / bẫy trong câu gốc BK-LMS</th><th>Cách xử lý an toàn trong phòng thi</th></tr></thead>
     <tbody>
      <tr><td><code>b1-2</code></td><td>Trích Ăngghen có cả “tư duy với tồn tại” và “tồn tại với tư duy”.</td><td>Chọn đúng thứ tự nguyên văn <b>“tư duy với tồn tại”</b> (${sLink(1,26)}).</td></tr>
      <tr><td><code>b1-29</code></td><td>Dùng từ tiếng Anh <i>“Gnosticism”</i> (có xuất hiện trong đề Moodle thật tr. 30).</td><td>Chọn <b>“khẳng định khả năng nhận thức của con người”</b> (quy ước là thuyết khả tri, ${sLink(1,32)}).</td></tr>
      <tr><td><code>b2-10</code></td><td>Câu gốc gõ nhầm năm Thomson tìm ra điện tử là <b>1987</b> (năm đúng: <b>1897</b>).</td><td>Vẫn chọn <b>“bác bỏ quan niệm nguyên tử là nhỏ nhất”</b> (${sLink(2,12)}).</td></tr>
      <tr><td><code>b3-4</code></td><td>Hỏi yếu tố tạo thành “toàn bộ sinh hoạt vật chất” của tồn tại xã hội.</td><td>Chọn <b>“phương thức sản xuất vật chất”</b> (yếu tố cơ bản, quyết định nhất, ${sLink(3,120)}).</td></tr>
      <tr><td><code>b3-11</code></td><td>Luận điểm Lênin nhà nước ra đời khi mâu thuẫn giai cấp không thể điều hòa.</td><td>Nếu đúng nguyên văn LMS hỏi nhấn mạnh điều gì thì chấm <b>“vai trò của nhà nước”</b>; nếu đề mới hỏi lý do xuất hiện thì chọn <b>nguồn gốc</b> (${sLink(3,105)}).</td></tr>
      <tr><td><code>b3-12</code></td><td>Địa vị giai cấp quy định bởi quan hệ kinh tế – vật chất “trong một …”.</td><td>LMS chấm <b>“quan hệ sản xuất”</b> (giáo trình chuẩn ghi <b>“phương thức sản xuất”</b>); quan sát 4 phương án để chọn đúng ngữ cảnh (${sLink(3,69)}).</td></tr>
     </tbody>
    </table>
   </div>
  </section>

  <section class="panel">
   <div class="chapter">2 · Khóa 18 vùng trắng phân loại 9,0 – 10,0 điểm</div>
   <h2>A. Bảng 15 tác phẩm kinh điển &amp; mốc năm cấm nhầm (${sLink(1,54)} · ${sLink(1,64)})</h2>
   <div style="overflow-x:auto">
    <table>
     <thead><tr><th>Năm</th><th>Tác phẩm kinh điển</th><th>Tác giả</th><th>Từ khóa chốt đáp án</th></tr></thead>
     <tbody>
      <tr><td><b>1844</b></td><td><i>Bản thảo kinh tế – triết học năm 1844</i></td><td>C. Mác</td><td>Phân tích <b>tha hóa lao động</b>, hoàn tất chuyển lập trường duy vật – cộng sản.</td></tr>
      <tr><td><b>2/1845</b></td><td><i>Gia đình thần thánh</i></td><td>Mác &amp; Ăngghen</td><td>Phê phán phái Hêghen trẻ, đặt nền tảng vai trò quần chúng nhân dân.</td></tr>
      <tr><td><b>1845</b></td><td><i>Luận cương về Phoiơbắc</i></td><td>C. Mác</td><td>Xác lập vai trò <b>thực tiễn</b>; bản chất con người là <b>tổng hòa những quan hệ xã hội</b>.</td></tr>
      <tr><td><b>1845–46</b></td><td><i>Hệ tư tưởng Đức</i></td><td>Mác &amp; Ăngghen</td><td>Trình bày hệ thống đầu tiên nguyên lý <b>chủ nghĩa duy vật lịch sử</b> (LLSX – QHSX).</td></tr>
      <tr><td><b>1847</b></td><td><i>Sự khốn cùng của triết học</i></td><td>C. Mác</td><td>Phê phán Proudhon, khẳng định phép biện chứng duy vật và kinh tế chính trị.</td></tr>
      <tr><td><b>2/1848</b></td><td><i>Tuyên ngôn của Đảng Cộng sản</i></td><td>Mác &amp; Ăngghen</td><td>Cương lĩnh đánh dấu <b>sự ra đời hoàn chỉnh</b> của chủ nghĩa Mác.</td></tr>
      <tr><td><b>1859</b></td><td><i>Góp phần phê phán khoa KTCT</i></td><td>C. Mác</td><td>Lời tựa nêu công thức kinh điển về <b>CSHT – KTTT</b> và <b>hình thái KT–XH</b>.</td></tr>
      <tr><td><b>9/1867</b></td><td><i>Bộ Tư bản (Tập I)</i></td><td>C. Mác</td><td>Học thuyết <b>giá trị thặng dư</b>; mẫu mực vận dụng phép biện chứng duy vật.</td></tr>
      <tr><td><b>1876–78</b></td><td><i>Chống Đuyrinh</i></td><td>Ph. Ăngghen</td><td>Hệ thống 3 bộ phận CN Mác; định nghĩa <b>phép biện chứng</b> và tính thống nhất vật chất.</td></tr>
      <tr><td><b>1873–86</b></td><td><i>Biện chứng của tự nhiên</i></td><td>Ph. Ăngghen</td><td>Định nghĩa <b>vận động</b> là mọi sự thay đổi; phân chia <b>5 hình thức vận động</b>.</td></tr>
      <tr><td><b>1884</b></td><td><i>Nguồn gốc gia đình, tư hữu &amp; nhà nước</i></td><td>Ph. Ăngghen</td><td>Nguồn gốc giai cấp (tư hữu TLSX) và nhà nước (mâu thuẫn GC không thể điều hòa).</td></tr>
      <tr><td><b>1886/88</b></td><td><i>L. Phoiơbắc và sự cáo chung TH cổ điển Đức</i></td><td>Ph. Ăngghen</td><td>Định nghĩa kinh điển <b>vấn đề cơ bản lớn của mọi triết học</b> (tư duy với tồn tại).</td></tr>
      <tr><td><b>1908/09</b></td><td><i>CNDV và CN kinh nghiệm phê phán</i></td><td>V.I. Lênin</td><td>Tổng kết CM KHTN; nêu <b>định nghĩa kinh điển về Vật chất</b>.</td></tr>
      <tr><td><b>1914–16</b></td><td><i>Bút ký triết học</i></td><td>V.I. Lênin</td><td>Phát triển PBCDV; xác định <b>quy luật mâu thuẫn là hạt nhân</b>; con đường nhận thức.</td></tr>
      <tr><td><b>1919</b></td><td><i>Sáng kiến vĩ đại</i> (kèm <i>NN &amp; CM</i> 1917)</td><td>V.I. Lênin</td><td>Nêu <b>định nghĩa hoàn chỉnh về Giai cấp</b> (1919) và chuyên chính vô sản, NN tự tiêu vong (1917).</td></tr>
     </tbody>
    </table>
   </div>

   <h3>B. Cuộc Cách mạng KHTN 1895–1916, Triết học Đông – Tây &amp; Bộ 4 Cổ điển Đức</h3>
   <div class="twocol">
    <div class="card">
     <div class="chapter">Cách mạng KHTN cuối XIX – đầu XX (${sLink(2,12)})</div>
     <p><b>1895</b> Röntgen phát hiện <b>tia X</b> · <b>1896</b> Becquerel phát hiện <b>phóng xạ</b> (nguyên tử không bất biến) · <b>1897</b> Thomson tìm ra <b>điện tử</b> (nguyên tử phân chia được) · <b>1901</b> Kaufman chứng minh <b>khối lượng đổi theo vận tốc</b> · <b>1905 &amp; 1916</b> Einstein nêu <b>Thuyết tương đối hẹp &amp; rộng</b>.</p>
     <p class="sub">Chống duy tâm vật lý học (Mach, Ostwald, Pearson): <i>không phải “vật chất tiêu tan”</i> mà chỉ giới hạn nhận thức cũ về cấu trúc vật chất tiêu tan!</p>
    </div>
    <div class="card">
     <div class="chapter">Đông – Tây cổ đại &amp; Bộ 4 Cổ điển Đức (${sLink(1,9)} · ${sLink(2,5)})</div>
     <p><b>Từ nguyên:</b> TQ <i>Triết = Trí</i> (Ngũ hành); Ấn Độ <i>Dar'sana = Chiêm ngưỡng</i> (Tứ đại); Hy Lạp <i>Philosophia = Yêu thông thái</i> (Talét–nước, Anaximen–khí, Hêraclít–lửa, Anaximander–<b>Apeirôn</b>, Đêmôcrít–Atom).</p>
     <p><b>Bộ 4 Cổ điển Đức:</b> <b>Kant</b> (nhị nguyên/bất khả tri “vật tự nó”) → <b>Fichte</b> (CNDT chủ quan) → <b>Schelling</b> (CNDT khách quan) → <b>Hegel</b> (đỉnh cao <b>CNDT khách quan + PBCDT</b>); sau đó <b>Feuerbach</b> khôi phục CNDV nhân bản.</p>
    </div>
   </div>

   <h3>C. Bốn mệnh đề chứa chữ “TUYỆT ĐỐI / DUY NHẤT” mà ĐÚNG 100% (Phá bẫy mẹo ngôn ngữ)</h3>
   <div class="cards">
    <div class="card"><div class="chapter">Mệnh đề 1 &amp; 2</div><p><b>1. Vận động là tuyệt đối, vĩnh viễn</b> (còn đứng im là tương đối, tạm thời).<br><b>2. Đấu tranh của các mặt đối lập là tuyệt đối</b> (còn thống nhất là tương đối, có điều kiện).</p></div>
    <div class="card"><div class="chapter">Mệnh đề 3 &amp; 4</div><p><b>3. Thực tại khách quan là thuộc tính duy nhất</b> của vật chất phân biệt nó với ý thức (Lênin).<br><b>4. Thực tiễn là tiêu chuẩn khách quan duy nhất</b> để kiểm nghiệm chân lý.</p></div>
    <div class="card"><div class="chapter">So sánh bậc nhất hay bị tráo</div><p>• <b>Công cụ lao động</b>: yếu tố <i>động nhất, cách mạng nhất</i> của LLSX (phân biệt <i>thời đại kinh tế</i>).<br>• <b>QHSX thống trị</b>: phân biệt <i>bản chất chế độ xã hội</i>.<br>• <b>Đấu tranh chính trị</b>: hình thức đấu tranh <i>cao nhất</i> của vô sản.</p></div>
   </div>

   <h3>D. Ma trận bẫy Phép biện chứng duy vật &amp; Lý luận nhận thức (${sLink(2,83)} · ${sLink(2,146)})</h3>
   <div style="overflow-x:auto">
    <table>
     <thead><tr><th>Cặp / Nhóm bẫy</th><th>Nội dung chuẩn Giáo trình 2021</th><th>Bẫy tráo chữ hay gặp trong đề SP1031</th></tr></thead>
     <tbody>
      <tr><td><b>Toàn diện · Phiến diện · Chiết trung · Ngụy biện</b></td><td><b>Toàn diện</b>: xét nhiều liên hệ + rút ra <i>khâu trọng tâm</i>. <b>Phiến diện</b>: nhìn 1 mặt cô lập. <b>Chiết trung</b>: ghép vô nguyên tắc, <i>cào bằng mọi liên hệ ngang nhau</i>. <b>Ngụy biện</b>: cố ý <i>đánh tráo cái thứ yếu/ngẫu nhiên thành bản chất</i>.</td><td>Coi liệt kê đủ mọi mặt ngang bằng nhau là “toàn diện” → thực chất là <b>chiết trung</b>!</td></tr>
      <tr><td><b>Lượng ↔ Chất · 4 bước nhảy · Tả/Hữu khuynh</b></td><td>Lượng đổi (trong <b>Độ</b>) tới <b>Điểm nút</b> tạo <b>Bước nhảy</b> đổi Chất; <b>ngược lại Chất mới quy định quy mô, tốc độ, nhịp điệu Lượng mới</b>. 4 loại bước nhảy: <i>toàn bộ/cục bộ</i> (quy mô) và <i>tức thời/dần dần</i> (thời gian).</td><td>Tráo <b>“phương thức liên kết”</b> thành <i>“quá trình liên kết”</i>; bỏ quên <b>hữu khuynh</b> (bảo thủ không dám nhảy khi đã đủ lượng) bên cạnh <b>tả khuynh</b> (nóng vội).</td></tr>
      <tr><td><b>Phủ định của phủ định</b></td><td>Phủ định biện chứng mang tính <b>khách quan &amp; kế thừa có chọn lọc</b> (tự thân); hoàn thành chu kỳ đường xoáy ốc qua <b>ít nhất 2 lần phủ định</b>.</td><td>Nhầm phủ định siêu hình bên ngoài (xay hạt thành bột) với phủ định biện chứng; ép cứng mọi chu kỳ chỉ đúng 2 lần.</td></tr>
      <tr><td><b>Cái riêng – Chung – Đơn nhất &amp; Bản chất – Giả tượng</b></td><td><b>Cái riêng</b> (toàn bộ) <i>phong phú hơn</i> cái chung; <b>Cái chung</b> (bộ phận) <i>sâu sắc, bản chất hơn</i> cái riêng. Chuyển hóa 2 chiều: <i>Đơn nhất → Chung</i> (cái mới) và <i>Chung → Đơn nhất</i> (cái cũ). <b>Giả tượng</b> là hiện tượng khách quan nhưng phản ánh <i>xuyên tạc, ngược lại bản chất</i>.</td><td>Đảo vế “cái riêng sâu sắc hơn”; quên chiều <i>Chung → Đơn nhất</i>; cho rằng giả tượng là sản phẩm tưởng tượng chủ quan.</td></tr>
      <tr><td><b>2 cặp phạm trù thiếu slide riêng</b></td><td><b>Tất nhiên – Ngẫu nhiên</b>: thực tiễn <i>dựa vào cái tất nhiên</i> nhưng không bỏ qua ngẫu nhiên (cần phương án dự phòng; ranh giới tương đối). <b>Nội dung – Hình thức</b>: nội dung quyết định hình thức, song hình thức tác động ngược thúc đẩy/kìm hãm nội dung; 1 nội dung có thể nhiều hình thức.</td><td>Nhầm “ngẫu nhiên không có nguyên nhân” (SAI — ngẫu nhiên vẫn có nguyên nhân từ liên hệ bên ngoài) hoặc “1 nội dung chỉ 1 hình thức” (<code>b2-26</code>).</td></tr>
      <tr><td><b>4 trình độ phản ánh · Thực tiễn · Chân lý</b></td><td>4 trình độ phản ánh: <i>vật lý–hóa học → sinh học → tâm lý động vật → ý thức</i> (bác bỏ Moleschott “óc tiết ý thức như gan tiết mật”). <b>Thực tiễn</b>: hoạt động <i>vật chất – cảm tính, lịch sử – xã hội</i> gồm 3 hình thức (<i>SXVC quyết định nhất</i>, CT–XH, thực nghiệm KH). <b>4 tính chất chân lý</b>: khách quan, cụ thể, tương đối và <b>tuyệt đối</b>.</td><td>Bỏ quên <b>tính tuyệt đối của chân lý</b> (mỗi chân lý tương đối chứa hạt nhân chân lý tuyệt đối) hoặc nhầm 3 hình thức thực tiễn với 3 giai đoạn nhận thức.</td></tr>
     </tbody>
    </table>
   </div>

   <h3>E. Chốt chặn vùng trống Chương 3 – Chủ nghĩa duy vật lịch sử (${sLink(3,89)} · ${sLink(3,126)})</h3>
   <div class="twocol">
    <div class="card">
     <div class="chapter">Giai cấp · Dân tộc VN · Nhà nước · Cách mạng</div>
     <p>• <b>Đấu tranh GC thời kỳ quá độ VN</b> (${sLink(3,89)}): diễn ra trong điều kiện giai cấp công nhân &amp; nhân dân đã nắm chính quyền; nội dung chủ yếu là CNH–HĐH, phát triển KTTT định hướng XHCN, chống diễn biến hòa bình.<br>
     • <b>Đặc thù dân tộc Việt Nam</b> (${sLink(3,100)}): hình thành <b>rất sớm</b> (trước CNTB) do yêu cầu <b>trị thủy – thủy lợi</b> và <b>chống ngoại xâm</b>; lợi ích giai cấp công nhân thống nhất với dân tộc và nhân loại.<br>
     • <b>4 kiểu nhà nước lịch sử</b> (${sLink(3,110)}): <i>Chủ nô → Phong kiến → Tư sản → Vô sản</i> (nhà nước nửa nhà nước, tự tiêu vong).<br>
     • <b>Phương pháp cách mạng</b> (${sLink(3,117)}): <i>bạo lực cách mạng</i> (phổ biến) và <i>hòa bình</i> (quý, hiếm, cần điều kiện thuận lợi).<br>
     • <b>Bỏ qua TBCN ở VN</b>: bỏ qua xác lập vị trí thống trị của <b>QHSX và KTTT TBCN</b>, kế thừa khoa học – công nghệ.</p>
    </div>
    <div class="card">
     <div class="chapter">Ý thức xã hội · Tha hóa · Quần chúng nhân dân</div>
     <p>• <b>5 biểu hiện độc lập tương đối của YTXH</b> (${sLink(3,126)}): (1) Thường <i>lạc hậu</i>; (2) Có thể <i>vượt trước</i>; (3) Có <b>tính kế thừa</b>; (4) <b>Tác động qua lại giữa 7 hình thái YTXH</b>; (5) <b>Tác động trở lại TTXH</b> qua thực tiễn.<br>
     • <b>7 hình thái YTXH</b> (${sLink(3,130)}): <i>chính trị</i> (định hướng trực tiếp nhất), <i>pháp quyền, đạo đức, khoa học, nghệ thuật/thẩm mỹ, tôn giáo, triết học</i>.<br>
     • <b>Tha hóa lao động</b> (${sLink(3,138)}): do <i>tư hữu TLSX &amp; phân công LĐ tự phát</i> khiến lao động và sản phẩm thống trị ngược lại con người, đảo lộn chức năng người – con vật và tha hóa quan hệ người – người.<br>
     • <b>3 bộ phận Quần chúng nhân dân</b> (${sLink(3,141)}): (1) Người lao động SX của cải vật chất – tinh thần (<i>hạt nhân</i>); (2) Bộ phận chống giai cấp thống trị bóc lột; (3) Giai cấp, tầng lớp thúc đẩy tiến bộ xã hội.</p>
    </div>
   </div>
  </section>

  <section class="panel sleep-box">
   <div class="chapter">3 · Chiến thuật 50 phút phòng thi (40 câu · 75 giây/câu)</div>
   <h2>Quy trình 3 vòng 28p – 14p – 8p khóa chặt 40/40</h2>
   <div class="cards">
    <div class="card">
     <div class="chapter">Vòng 1 · 28 phút (~42s/câu)</div>
     <h3>Quét chắc 30–34 câu nền</h3>
     <p>Gạch chân ngay từ khóa phủ định (<b>SAI / KHÔNG / NGOẠI TRỪ</b>) và trục tiêu chí (mặt 1 vs phương pháp; sâu xa vs trực tiếp). Che đáp án 3 giây tự gọi khái niệm rồi mới chọn; câu nào lưỡng lự chọn tạm + đánh dấu chuyển tiếp, không sa lầy quá 60 giây.</p>
    </div>
    <div class="card">
     <div class="chapter">Vòng 2 · 14 phút</div>
     <h3>Giải phẫu 6–10 câu chốt 9–10</h3>
     <p>Soi kỹ các cặp chữ hay tráo: <i>phương thức vs quá trình liên kết</i>, <i>tư duy với tồn tại</i>, <i>CCLĐ (thời đại KT) vs QHSX (bản chất chế độ)</i>, <i>của dư (sâu xa) vs tư hữu (trực tiếp)</i>, và kiểm tra 4 mệnh đề <i>tuyệt đối / duy nhất</i> ĐÚNG.</p>
    </div>
    <div class="card">
     <div class="chapter">Vòng 3 · 8 phút cuối</div>
     <h3>Khóa phiếu 40/40 &amp; chống sửa sai</h3>
     <p>Kiểm tra đủ 40/40 ô đã tô, 0 câu bỏ trống. <b>Nguyên tắc sắt:</b> tuyệt đối không đổi đáp án theo cảm tính ở phút chót trừ khi chỉ ra được chính xác từ khóa khiến lựa chọn cũ sai về học thuật.</p>
    </div>
   </div>
   <div class="actions">
    <button type="button" class="btn dark" data-killer>Luyện 20 câu chốt chặn điểm 10 →</button>
    ${navLink("exam","Vào làm đề thi thử 40 câu →","btn")}
    ${navLink("syllabus","Xem 7 câu định hướng","textlink")}
   </div>
  </section>
 </div>`;
}
