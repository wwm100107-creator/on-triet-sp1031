const WORDS = [
 {
  "names": [
   "Tồn tại"
  ],
  "meaning": "Có thật, hiện hữu theo một cách nào đó. Khi đề đặt cạnh “tư duy”, hãy hỏi sự vật có phụ thuộc vào việc ta nghĩ về nó hay không.",
  "example": "Ngọn núi đã có trước khi bạn biết tên nó.",
  "distinction": "“Chưa biết nó có ở đó” và “nó chưa tồn tại” là hai kết luận khác nhau."
 },
 {
  "names": [
   "Tư duy"
  ],
  "meaning": "Hoạt động suy nghĩ giúp mình nối các dữ kiện, tìm quy luật hoặc rút ra kết luận.",
  "example": "Thấy ba lần xe trượt trên nền ướt, bạn suy nghĩ xem nước ảnh hưởng đến độ bám ra sao.",
  "distinction": "Nhìn thấy một lần trượt mới chỉ cho bạn một dữ kiện."
 },
 {
  "names": [
   "Trừu tượng",
   "trừu tượng hóa"
  ],
  "meaning": "Tạm gác chi tiết riêng để tập trung vào một đặc điểm hay quan hệ cần hiểu.",
  "example": "Bỏ qua màu sắc, kích thước của nhiều chiếc bàn để nghĩ về điều khiến chúng đều là bàn.",
  "distinction": "Một ý trừu tượng vẫn có thể xuất phát từ những vật rất thật."
 },
 {
  "names": [
   "Khái quát",
   "khái quát hóa"
  ],
  "meaning": "Từ nhiều trường hợp, rút ra điểm chung có ý nghĩa.",
  "example": "Quan sát nhiều kim loại trong điều kiện thích hợp rồi rút ra một nhận xét chung về sự nở vì nhiệt.",
  "distinction": "Một ví dụ riêng lẻ thường chưa đủ để kết luận cho mọi trường hợp."
 },
 {
  "names": [
   "Khái niệm"
  ],
  "meaning": "Một ý giúp ta nhận ra và gọi tên một loại sự vật hoặc một mối quan hệ.",
  "example": "Biết thế nào là “tam giác” giúp bạn nhận ra cả tam giác nhỏ, lớn hay bị xoay nghiêng.",
  "distinction": "Ví dụ “hình vẽ này” chỉ một trường hợp. Khái niệm dùng được ở nhiều trường hợp."
 },
 {
  "names": [
   "Phạm trù"
  ],
  "meaning": "Một khái niệm rất rộng giúp ta xét nhiều chuyện khác nhau bằng cùng một câu hỏi.",
  "example": "“Nguyên nhân” dùng được khi tìm hiểu cây héo, máy hỏng hoặc một vụ kẹt xe.",
  "distinction": "Khi đề nói “phạm trù”, hãy tìm xem từ ấy giúp gọi tên loại quan hệ nào."
 },
 {
  "names": [
   "Nguyên lý"
  ],
  "meaning": "Một ý nền tảng có phạm vi rộng, làm điểm xuất phát cho cách nghiên cứu.",
  "example": "Từ ý “sự vật có liên hệ với nhau”, bạn xem cây héo trong quan hệ với nước, đất và ánh sáng.",
  "distinction": "Ý rộng này còn cần được cụ thể hóa để giải thích cái cây trước mặt."
 },
 {
  "names": [
   "Quy luật"
  ],
  "meaning": "Một mối liên hệ quan trọng, có tính lặp lại và phát huy tác dụng khi có những điều kiện nhất định.",
  "example": "Khi năng lực sản xuất thay đổi sâu sắc, cách con người tổ chức sản xuất chịu sức ép phải thay đổi theo.",
  "distinction": "Một lần hai việc tình cờ xảy ra cùng nhau chưa đủ chứng minh quy luật."
 },
 {
  "names": [
   "Sự vật"
  ],
  "meaning": "Cái mà ta đang xét như một đối tượng xác định.",
  "example": "Nếu đang phân tích chiếc xe đạp, chiếc xe là sự vật đang xét.",
  "distinction": "Đối tượng cũng có thể là một tổ chức hay một quá trình, tùy câu hỏi."
 },
 {
  "names": [
   "Thuộc tính"
  ],
  "meaning": "Một đặc điểm của sự vật, thể hiện khi sự vật tương tác với cái khác.",
  "example": "Tính dẫn điện của đồng bộc lộ khi đặt dây đồng vào mạch.",
  "distinction": "Một vật có nhiều thuộc tính. Hãy xem đề đang hỏi đúng đặc điểm nào."
 },
 {
  "names": [
   "Quan hệ",
   "mối quan hệ"
  ],
  "meaning": "Cách hai hay nhiều bên gắn với nhau, phụ thuộc hoặc tác động đến nhau.",
  "example": "Một người cho thuê ruộng, một người đi thuê. Đề đang xét hai người liên hệ với nhau thế nào.",
  "distinction": "Cùng thửa ruộng ấy, câu hỏi về độ màu mỡ của đất lại xét một đặc điểm khác."
 },
 {
  "names": [
   "Quy định"
  ],
  "meaning": "Trong nhiều câu Triết, từ này có nghĩa là chi phối, khiến sự vật mang một đặc điểm hoặc đi theo một hướng.",
  "example": "“Vật liệu quy định khả năng chịu nhiệt” nghĩa là dùng loại vật liệu nào sẽ ảnh hưởng đến giới hạn chịu nhiệt.",
  "distinction": "Trong cụm “quy định của nhà trường”, từ này mang nghĩa quy tắc phải tuân theo."
 },
 {
  "names": [
   "Tác động trở lại"
  ],
  "meaning": "Sau khi A ảnh hưởng đến B, chính B cũng gây ảnh hưởng ngược về A.",
  "example": "Cách chia thưởng ảnh hưởng đến động lực của thợ, từ đó làm thay đổi năng suất xưởng.",
  "distinction": "Khi đọc, thử vẽ hai mũi tên và chỉ ra đề đang hỏi chiều nào."
 },
 {
  "names": [
   "Khách quan",
   "tính khách quan"
  ],
  "meaning": "Điều tồn tại hoặc diễn ra độc lập với việc mình nghĩ gì, muốn gì về nó.",
  "example": "Bạn rất muốn kịp xe nhưng khoảng cách từ nhà đến bến vẫn là hai kilômét.",
  "distinction": "Trong môn này, từ ấy thường nói đến tính độc lập với ý muốn, rộng hơn nghĩa “công bằng khi nhận xét”."
 },
 {
  "names": [
   "Chủ quan"
  ],
  "meaning": "Thuộc về phía người đang nghĩ và hành động, như mục đích, năng lực, cách nhìn hoặc ý muốn.",
  "example": "Cùng quãng đường, bạn quyết định đi sớm và chọn cách di chuyển.",
  "distinction": "“Nhân tố chủ quan” có thể có ích. Từ này tự nó chưa có nghĩa là cẩu thả hay sai."
 },
 {
  "names": [
   "Chủ thể"
  ],
  "meaning": "Bên đang thực hiện hoạt động mà đề nói tới.",
  "example": "Trong việc nghiên cứu dòng sông, nhóm lấy mẫu là chủ thể nghiên cứu.",
  "distinction": "Đây là một vai trò. Khi chính nhóm được người khác nghiên cứu, vai trò có thể đổi."
 },
 {
  "names": [
   "Khách thể"
  ],
  "meaning": "Cái mà hoạt động của chủ thể hướng tới.",
  "example": "Nhóm nghiên cứu chất lượng nước. Dòng nước được khảo sát là khách thể của hoạt động ấy.",
  "distinction": "Hai từ “chủ thể” và “khách thể” cần được đặt trong một hoạt động cụ thể."
 },
 {
  "names": [
   "Bản thể luận"
  ],
  "meaning": "Nhánh triết học hỏi cái gì tồn tại, tồn tại như thế nào và nền tảng của sự tồn tại là gì.",
  "example": "“Dòng sông có tồn tại trước khi có người biết đến nó không?”",
  "distinction": "Nếu hỏi làm sao kiểm tra số liệu về dòng sông, trọng tâm đã chuyển sang cách biết."
 },
 {
  "names": [
   "Nhận thức luận"
  ],
  "meaning": "Nhánh triết học tìm hiểu con người biết thế giới bằng cách nào và tri thức đáng tin đến đâu.",
  "example": "“Lấy một mẫu nước có đủ để kết luận cả con sông sạch không?”",
  "distinction": "Hãy tìm điều câu hỏi muốn kiểm tra về bằng chứng hoặc cách biết."
 },
 {
  "names": [
   "Giá trị luận"
  ],
  "meaning": "Nhánh triết học hỏi điều gì có giá trị và dùng tiêu chuẩn nào để đánh giá, lựa chọn.",
  "example": "Khu đất trống có thể làm sân chơi hoặc bãi xe. Khi hỏi nên ưu tiên lợi ích nào, ta đang xét giá trị.",
  "distinction": "“Giá trị” ở đây có thể là công bằng, sức khỏe, cái đẹp, ngoài ý nghĩa tiền bạc."
 },
 {
  "names": [
   "Thế giới quan"
  ],
  "meaning": "Hệ thống những quan điểm, quan niệm tổng quát của con người về thế giới, về bản thân con người và vị trí, vai trò của con người trong thế giới đó, từ đó định hướng nhận thức và hành động.",
  "example": "Người tin năng lực có thể rèn luyện thường nhìn một lần thi trượt như cơ hội sửa cách học.",
  "distinction": "Thế giới quan rộng hơn triết học vì ngoài hạt nhân lý luận là triết học, nó còn bao gồm tri thức, niềm tin, lý tưởng và kinh nghiệm sống."
 },
 {
  "names": [
   "Phương pháp luận"
  ],
  "meaning": "Hệ thống các quan điểm, nguyên tắc xuất phát chỉ đạo chủ thể trong việc xác định phạm vi, lựa chọn và vận dụng các phương pháp nhận thức cũng như hoạt động thực tiễn.",
  "example": "Muốn hiểu vì sao một lớp học chậm, hãy xét kiến thức nền, cách dạy và điều kiện học trong mối liên hệ.",
  "distinction": "Cần phân biệt phương pháp cụ thể (như bấm giờ, phát phiếu khảo sát) với phương pháp luận là nguyên tắc lý luận giải thích vì sao phải khảo sát toàn diện qua nhiều thời điểm."
 },
 {
  "names": [
   "Triết học"
  ],
  "meaning": "Hệ thống lý luận chung nhất của con người về thế giới (tự nhiên, xã hội, tư duy) và về vị trí, khả năng nhận thức, cải tạo thế giới của con người, giữ vai trò hạt nhân lý luận của thế giới quan.",
  "example": "Hỏi “bằng cách nào ta biết một kết luận là đúng?” là hỏi một vấn đề có thể gặp trong nhiều ngành.",
  "distinction": "Trong khi mỗi khoa học chuyên ngành nghiên cứu quy luật riêng của một lĩnh vực cụ thể, thì triết học khái quát những quy luật chung nhất tác động ở cả ba lĩnh vực tự nhiên, xã hội và tư duy."
 },
 {
  "names": [
   "Lý luận"
  ],
  "meaning": "Những ý được sắp xếp thành hệ thống để giải thích vì sao sự vật diễn ra như vậy.",
  "example": "Từ nhiều trường hợp học tập, người nghiên cứu xây dựng một cách giải thích về vai trò của việc ôn lại.",
  "distinction": "Một lần bạn nhớ bài chỉ là một trường hợp để đối chiếu với lời giải thích ấy."
 },
 {
  "names": [
   "Tiền đề"
  ],
  "meaning": "Cái có trước, tạo cơ sở cho một điều khác hình thành hoặc cho một kết luận được rút ra.",
  "example": "Một học thuyết đi trước có thể cung cấp ý tưởng cho người sau tiếp tục phát triển.",
  "distinction": "Tên cụ thể đi sau từ này cho biết đó là tiền đề lý luận, khoa học hay một giả thiết trong lập luận."
 },
 {
  "names": [
   "Chủ nghĩa duy vật",
   "duy vật"
  ],
  "meaning": "Trường phái triết học giải quyết mặt thứ nhất vấn đề cơ bản của triết học theo hướng khẳng định vật chất, giới tự nhiên có trước và quyết định ý thức, còn ý thức là sự phản ánh thế giới vật chất.",
  "example": "Ngọn núi có trước ý nghĩ của bạn về ngọn núi.",
  "distinction": "Trong lịch sử, chủ nghĩa duy vật phát triển qua ba hình thức cơ bản là duy vật chất phác cổ đại, duy vật siêu hình thế kỷ XVII–XVIII và đỉnh cao là chủ nghĩa duy vật biện chứng."
 },
 {
  "names": [
   "Chủ nghĩa duy tâm",
   "duy tâm"
  ],
  "meaning": "Trường phái triết học khẳng định ý thức, tinh thần có trước giới tự nhiên và giữ vai trò sản sinh, quyết định sự tồn tại của thế giới vật chất.",
  "example": "Một học thuyết cho rằng thế giới tự nhiên sinh ra từ một ý niệm có trước nó.",
  "distinction": "Tuy đối lập với chủ nghĩa duy vật ở câu hỏi cái gì có trước, cả chủ nghĩa duy tâm lẫn chủ nghĩa duy vật triệt để đều thuộc nhóm nhất nguyên luận vì cùng thừa nhận một bản nguyên đầu tiên."
 },
 {
  "names": [
   "Duy tâm chủ quan",
   "chủ nghĩa duy tâm chủ quan"
  ],
  "meaning": "Cách giải thích lấy cảm giác hoặc ý thức của cá nhân làm nền tảng của sự vật.",
  "example": "Quan niệm “cái bàn chỉ là tập hợp cảm giác của tôi” đặt cảm giác cá nhân lên trước.",
  "distinction": "Hãy xác định tinh thần được nói tới là của cá nhân hay tồn tại độc lập với cá nhân."
 },
 {
  "names": [
   "Duy tâm khách quan",
   "chủ nghĩa duy tâm khách quan"
  ],
  "meaning": "Cách giải thích cho rằng một tinh thần có trước và độc lập với từng người tạo nên thế giới.",
  "example": "Học thuyết lấy “ý niệm tuyệt đối” làm nguồn gốc của tự nhiên.",
  "distinction": "“Khách quan” ở tên gọi này nói về sự độc lập với cá nhân. Nền tảng được chọn vẫn là tinh thần."
 },
 {
  "names": [
   "Nhất nguyên luận",
   "nhất nguyên"
  ],
  "meaning": "Quan điểm cho rằng thế giới có một nền tảng đầu tiên.",
  "example": "Lấy vật chất làm nền tảng duy nhất là một cách nhất nguyên. Lấy tinh thần làm nền tảng duy nhất cũng là một cách nhất nguyên.",
  "distinction": "“Nhất” trả lời có bao nhiêu nền tảng. “Duy vật” hay “duy tâm” mới cho biết nền tảng ấy là gì."
 },
 {
  "names": [
   "Nhị nguyên luận",
   "nhị nguyên"
  ],
  "meaning": "Quan điểm lấy vật chất và tinh thần làm hai nền tảng đầu tiên độc lập với nhau.",
  "example": "Một học thuyết cho rằng cả vật chất lẫn tinh thần đều có từ đầu, không bên nào sinh ra bên kia.",
  "distinction": "Chỉ nhắc tới cả cơ thể và suy nghĩ của con người chưa đủ để gọi là nhị nguyên."
 },
 {
  "names": [
   "Khả tri",
   "thuyết khả tri"
  ],
  "meaning": "Quan điểm cho rằng con người có thể nhận thức được thế giới và bản chất của sự vật.",
  "example": "Hôm nay chưa biết cấu tạo một hạt, ta vẫn có thể nghiên cứu để hiểu thêm.",
  "distinction": "Khả năng biết không có nghĩa hôm nay con người đã biết hết."
 },
 {
  "names": [
   "Bất khả tri",
   "thuyết bất khả tri"
  ],
  "meaning": "Quan điểm phủ nhận hoặc hoài nghi về nguyên tắc khả năng con người biết được bản chất thế giới.",
  "example": "“Dù nghiên cứu thế nào, con người cũng không thể biết bản chất của sự vật.”",
  "distinction": "“Tôi chưa đủ dữ liệu để trả lời” chỉ nói về khó khăn hiện tại."
 },
 {
  "names": [
   "Biện chứng",
   "phép biện chứng"
  ],
  "meaning": "Phương pháp tư duy xem xét các sự vật, hiện tượng trong mối liên hệ ràng buộc, tác động qua lại lẫn nhau và trong quá trình vận động, chuyển hóa, phát triển không ngừng do mâu thuẫn bên trong.",
  "example": "Để hiểu lớp học thay đổi, xem cả quan hệ giữa thầy, trò, cách tổ chức và sự biến đổi qua thời gian.",
  "distinction": "Tấm ảnh chụp tại một thời điểm vẫn hữu ích khi quan sát bước đầu, nhưng tư duy biện chứng đòi hỏi phải đặt lát cắt ấy trở lại dòng vận động và các mối liên hệ của nó."
 },
 {
  "names": [
   "Siêu hình",
   "phương pháp siêu hình"
  ],
  "meaning": "Phương pháp tư duy xem xét sự vật trong trạng thái cô lập, tách rời khỏi các mối liên hệ, đứng im bất biến hoặc chỉ thừa nhận sự tăng giảm thuần túy về lượng do tác động từ bên ngoài.",
  "example": "Thấy một người từng học chậm rồi cho rằng năng lực ấy sẽ cố định trong mọi hoàn cảnh.",
  "distinction": "Trong triết học Mác – Lênin, “siêu hình” là tên một phương pháp tư duy đối lập với phương pháp biện chứng, hoàn toàn không mang nghĩa tâm linh hay ma quỷ như cách nói đời thường."
 },
 {
  "names": [
   "Duy vật chất phác",
   "chủ nghĩa duy vật chất phác"
  ],
  "meaning": "Hình thức duy vật cổ đại dựa nhiều vào quan sát trực tiếp, thường lấy một hoặc vài chất cụ thể làm gốc của thế giới.",
  "example": "Có nhà tư tưởng cổ đại coi nước là khởi nguồn của vạn vật.",
  "distinction": "Hạn chế là lấy một dạng vật chất cụ thể đại diện cho mọi dạng."
 },
 {
  "names": [
   "Duy vật biện chứng",
   "chủ nghĩa duy vật biện chứng"
  ],
  "meaning": "Hình thức phát triển cao nhất của chủ nghĩa duy vật do C. Mác và Ph. Ăngghen sáng lập, V.I. Lênin phát triển; khắc phục tính tách rời giữa duy vật và biện chứng trước đó bằng cách giải thích thế giới vật chất trong sự vận động và liên hệ phổ biến.",
  "example": "Giải thích sự biến đổi của một hệ thống từ các điều kiện và quan hệ có thật trong hệ thống đó.",
  "distinction": "Chủ nghĩa duy vật biện chứng không chỉ giải thích thế giới một cách khoa học mà còn là công cụ phương pháp luận để nhận thức và cải tạo hiện thực thông qua thực tiễn."
 },
 {
  "names": [
   "Duy vật lịch sử",
   "chủ nghĩa duy vật lịch sử"
  ],
  "meaning": "Cách giải thích xã hội và lịch sử xuất phát từ đời sống vật chất, đặc biệt là cách con người sản xuất ra những thứ cần để sống.",
  "example": "Để hiểu vì sao một cách quản lý thay đổi, hãy xem con người đang lao động bằng công cụ và trong quan hệ nào.",
  "distinction": "Tư tưởng, pháp luật và hoạt động của con người vẫn có thể tác động trở lại đời sống xã hội."
 },
 {
  "names": [
   "Kinh tế chính trị học",
   "kinh tế chính trị"
  ],
  "meaning": "Ngành xét quan hệ xã hội giữa người với người trong sản xuất và trao đổi, cùng các quy luật liên quan.",
  "example": "Hỏi phần giá trị mới do người làm thuê tạo ra được hình thành và phân chia thế nào.",
  "distinction": "Một câu về nhà máy cũng có thể hỏi kỹ thuật. Xem quan hệ mà đề yêu cầu giải thích."
 },
 {
  "names": [
   "Chủ nghĩa xã hội khoa học"
  ],
  "meaning": "Bộ phận của chủ nghĩa Mác – Lênin nghiên cứu các điều kiện, lực lượng và quá trình chuyển biến xã hội theo hướng xã hội chủ nghĩa.",
  "example": "Câu hỏi về sứ mệnh lịch sử của giai cấp công nhân thường thuộc bộ phận này.",
  "distinction": "Ba bộ phận lý luận còn có triết học và kinh tế chính trị học."
 },
 {
  "names": [
   "Vật chất"
  ],
  "meaning": "Theo định nghĩa kinh điển của V.I. Lênin, vật chất là một phạm trù triết học dùng để chỉ thực tại khách quan được đem lại cho con người trong cảm giác, được cảm giác của chúng ta chép lại, chụp lại, phản ánh, và tồn tại không lệ thuộc vào cảm giác.",
  "example": "Sóng vô tuyến vẫn truyền khi bạn chưa bật máy thu.",
  "distinction": "Định nghĩa của Lênin giải quyết triệt để cả hai mặt vấn đề cơ bản của triết học: vừa khẳng định tính thứ nhất của vật chất (chống duy tâm, nhị nguyên), vừa khẳng định khả năng nhận thức thế giới của con người (chống bất khả tri), đồng thời bác bỏ việc đồng nhất vật chất với nguyên tử hay khối lượng."
 },
 {
  "names": [
   "Ý thức"
  ],
  "meaning": "Hình ảnh chủ quan của thế giới khách quan trong bộ óc con người, có nguồn gốc tự nhiên (bộ óc người và thế giới khách quan) cùng nguồn gốc xã hội quyết định trực tiếp (lao động và ngôn ngữ), mang bản chất là sự phản ánh tích cực, năng động, sáng tạo trên cơ sở thực tiễn.",
  "example": "Cây cầu được kỹ sư hình dung trước trong đầu rồi mới tổ chức xây.",
  "distinction": "Ý thức không phải là bản thân sự vật vật chất, nhưng thông qua hoạt động thực tiễn của con người, ý thức có thể tác động trở lại thúc đẩy hoặc kìm hãm sự biến đổi của thế giới vật chất."
 },
 {
  "names": [
   "Phản ánh"
  ],
  "meaning": "Thuộc tính phổ biến của mọi dạng vật chất, biểu hiện ở năng lực tái hiện những đặc điểm của hệ thống vật chất này ở hệ thống vật chất khác khi chúng tác động qua lại; phát triển qua 4 trình độ từ phản ánh vật lý – hóa học, phản ánh sinh học, phản ánh tâm lý động vật đến phản ánh ý thức ở con người.",
  "example": "Dấu giày trên cát giữ lại hình đế giày. Bạn nhìn dấu ấy và suy ra có người vừa đi qua.",
  "distinction": "Dấu giày in trên cát chỉ là phản ánh vật lý thụ động, trong khi phản ánh ý thức của con người luôn gắn liền với quá trình trao đổi thông tin có chọn lọc, mô hình hóa trong tư duy và hiện thực hóa qua thực tiễn."
 },
 {
  "names": [
   "Vận động"
  ],
  "meaning": "Theo Ph. Ăngghen, vận động hiểu theo nghĩa chung nhất là phương thức tồn tại và là thuộc tính cố hữu của vật chất, bao gồm tất cả mọi sự thay đổi và mọi quá trình diễn ra trong vũ trụ, kể từ sự thay đổi vị trí đơn giản cho đến tư duy.",
  "example": "Sắt để yên một chỗ vẫn gỉ. Thành phần chất ở bề mặt đã đổi.",
  "distinction": "Vận động mang tính tuyệt đối, vĩnh viễn và được chia thành 5 hình thức cơ bản từ thấp đến cao (cơ học, vật lý, hóa học, sinh học, xã hội), trong đó dịch chuyển vị trí chỉ là hình thức cơ học thấp nhất."
 },
 {
  "names": [
   "Đứng im"
  ],
  "meaning": "Trạng thái ổn định về chất của sự vật, hiện tượng trong một mối quan hệ (hệ quy chiếu) xác định và chỉ xét đối với một hình thức vận động nhất định tại một khoảng thời gian cụ thể.",
  "example": "Chiếc ghế đứng im so với sàn tàu đang chạy.",
  "distinction": "Trong khi vận động là tuyệt đối và vĩnh viễn, thì đứng im chỉ là một trạng thái vận động trong thăng bằng nên luôn mang tính tương đối và tạm thời."
 },
 {
  "names": [
   "Tương đối",
   "tính tương đối"
  ],
  "meaning": "Có ý nghĩa trong một quan hệ, điều kiện hay giới hạn xác định.",
  "example": "Ghế đứng im so với sàn tàu nhưng chuyển động so với nhà ga.",
  "distinction": "“Tương đối” không làm cho mọi ý kiến đều đúng. Ta cần nêu rõ điều kiện."
 },
 {
  "names": [
   "Tuyệt đối",
   "tính tuyệt đối"
  ],
  "meaning": "Ở mặt đang xét, điều ấy có tính vô điều kiện. Phải xem từ này đang bổ nghĩa cho cái gì.",
  "example": "“Vận động là tuyệt đối” nghĩa là vật chất luôn có biến đổi ở dạng nào đó.",
  "distinction": "Điều ấy không đòi hỏi mọi vật lúc nào cũng phải đổi chỗ."
 },
 {
  "names": [
   "Phát triển"
  ],
  "meaning": "Quá trình biến đổi theo hướng từ thấp đến cao, từ kém hoàn thiện đến hoàn thiện hơn.",
  "example": "Người học chuyển từ chép cách giải sang tự giải được tình huống mới.",
  "distinction": "Tăng số vở chỉ cho thấy tăng số lượng. Muốn kết luận về phát triển phải nhìn sự đổi khác trong năng lực."
 },
 {
  "names": [
   "Mối liên hệ phổ biến",
   "liên hệ phổ biến"
  ],
  "meaning": "Các sự vật và các mặt trong một sự vật có quan hệ, tác động và ràng buộc nhau.",
  "example": "Kết quả một mùa lúa chịu ảnh hưởng của giống, nước, đất, thời tiết và cách chăm sóc.",
  "distinction": "Liên hệ có nhiều loại và mức độ. Không phải yếu tố nào cũng ảnh hưởng mạnh như nhau."
 },
 {
  "names": [
   "Toàn diện",
   "quan điểm toàn diện"
  ],
  "meaning": "Nguyên tắc phương pháp luận rút ra từ nguyên lý về mối liên hệ phổ biến, đòi hỏi khi nhận thức sự vật phải xem xét tất cả các mặt, các mối liên hệ của nó, đồng thời biết phân loại để nắm bắt đúng mối liên hệ cơ bản, chủ yếu.",
  "example": "Tìm nguyên nhân xe chạy yếu, bạn xét nhiên liệu, tải và động cơ rồi kiểm tra yếu tố chính.",
  "distinction": "Quan điểm toàn diện có trọng tâm, trọng điểm nên đối lập trực tiếp với cả lối nhìn phiến diện một chiều, chủ nghĩa chiết trung (cào bằng mọi mặt không phân chính – phụ) và thuật ngụy biện (đánh tráo cái thứ yếu thành cái cơ bản)."
 },
 {
  "names": [
   "Lịch sử – cụ thể",
   "lịch sử cụ thể",
   "lịch sử - cụ thể"
  ],
  "meaning": "Xét sự việc trong đúng thời gian, địa điểm và điều kiện của nó.",
  "example": "Một cách phân công hiệu quả ở xưởng 5 người có thể phải sửa khi xưởng có 500 người.",
  "distinction": "Muốn mang kết luận sang trường hợp mới, hãy kiểm tra điều kiện đã thay đổi ra sao."
 },
 {
  "names": [
   "Cảm giác"
  ],
  "meaning": "Nhận biết một đặc điểm riêng khi vật đang tác động trực tiếp vào giác quan.",
  "example": "Chạm cốc nước và thấy nóng.",
  "distinction": "Chỉ một cảm giác nóng chưa cho ta toàn bộ hình ảnh chiếc cốc."
 },
 {
  "names": [
   "Tri giác"
  ],
  "meaning": "Nhận biết vật như một chỉnh thể khi đang trực tiếp tiếp xúc với nó.",
  "example": "Đang cầm và nhìn, bạn nhận ra đây là một quả cam tròn màu vàng.",
  "distinction": "Nếu quả cam đã cất đi và bạn nhớ lại hình ảnh ấy, đó là biểu tượng."
 },
 {
  "names": [
   "Biểu tượng"
  ],
  "meaning": "Hình ảnh về vật được tái hiện trong đầu khi vật không còn trực tiếp tác động vào giác quan.",
  "example": "Nhắm mắt, bạn vẫn hình dung ra trái cam vừa thấy.",
  "distinction": "Trong chương nhận thức, từ này chỉ hình ảnh được tái hiện trong đầu, khác cách dùng như “biểu tượng ứng dụng”."
 },
 {
  "names": [
   "Nhận thức"
  ],
  "meaning": "Quá trình con người tìm hiểu, hình thành và sửa đổi tri thức về thế giới.",
  "example": "Thấy lá cây héo, tìm hiểu cơ chế và thí nghiệm để biết cây thiếu gì.",
  "distinction": "Nhận thức là cả quá trình. Tri thức là điều ta đã biết qua quá trình đó."
 },
 {
  "names": [
   "Nhận thức cảm tính",
   "cảm tính"
  ],
  "meaning": "Giai đoạn nhận biết bằng hình ảnh cụ thể qua cảm giác, tri giác và biểu tượng.",
  "example": "Nhìn lá cây đổi màu và nhớ được hình dạng chiếc lá ấy.",
  "distinction": "“Cảm tính” ở đây liên quan đến giác quan. Nó không đồng nghĩa với chọn theo cảm xúc."
 },
 {
  "names": [
   "Nhận thức lý tính",
   "lý tính"
  ],
  "meaning": "Giai đoạn dùng khái niệm, phán đoán và suy lý để tìm các quan hệ chung, sâu hơn.",
  "example": "Từ nhiều quan sát, bạn lập luận vì sao cây thiếu nước làm lá héo.",
  "distinction": "Một lập luận vẫn cần được kiểm tra bằng thực tế."
 },
 {
  "names": [
   "Phán đoán"
  ],
  "meaning": "Một ý khẳng định hoặc phủ định điều gì đó về một đối tượng.",
  "example": "“Đồng dẫn điện” là một phán đoán. “Đồng” riêng lẻ mới là tên một đối tượng hoặc khái niệm.",
  "distinction": "Trong lôgic, phán đoán không nhất thiết là đoán mò."
 },
 {
  "names": [
   "Suy lý",
   "suy luận"
  ],
  "meaning": "Dùng một hay nhiều điều đã thừa nhận làm căn cứ để rút ra kết luận khác.",
  "example": "Biết mọi tam giác có ba cạnh và hình A là tam giác, bạn kết luận A có ba cạnh.",
  "distinction": "Hãy chỉ ra đâu là dữ kiện ban đầu và đâu là điều được suy ra."
 },
 {
  "names": [
   "Thực tiễn"
  ],
  "meaning": "Toàn bộ những hoạt động vật chất – cảm tính, có tính lịch sử – xã hội của con người nhằm cải tạo tự nhiên và xã hội phục vụ nhân loại tiến bộ; gồm 3 hình thức cơ bản là sản xuất vật chất (cơ bản, quyết định nhất), hoạt động chính trị – xã hội (cao nhất) và thực nghiệm khoa học (đặc biệt).",
  "example": "Gieo hai luống cây và thử hai cách tưới để kiểm tra cách nào hiệu quả.",
  "distinction": "Đối với nhận thức, thực tiễn giữ 4 vai trò cốt lõi là cơ sở, động lực, mục đích của nhận thức và là tiêu chuẩn khách quan duy nhất để kiểm tra chân lý, khác hẳn hoạt động tư duy thuần túy trong đầu."
 },
 {
  "names": [
   "Chân lý"
  ],
  "meaning": "Những tri thức của con người có nội dung phù hợp với hiện thực khách quan mà nó phản ánh và đã được thực tiễn kiểm nghiệm.",
  "example": "Dự đoán một cách lọc có thể loại cặn được kiểm tra bằng kết quả lọc trong điều kiện xác định.",
  "distinction": "Mọi chân lý đều mang tính khách quan (nội dung không phụ thuộc ý muốn chủ quan hay số đông biểu quyết), tính cụ thể (gắn với điều kiện xác định) và sự thống nhất biện chứng giữa tính tương đối với tính tuyệt đối."
 },
 {
  "names": [
   "Thực tại khách quan",
   "hiện thực khách quan"
  ],
  "meaning": "Cái có thật, tồn tại độc lập với việc ta đã nhận biết hoặc tin vào nó hay chưa.",
  "example": "Cặn trong nước vẫn có thể có mặt trước khi ta lấy mẫu kiểm tra.",
  "distinction": "Kết quả đo là bằng chứng giúp nhận biết thực tại và có thể cần được kiểm tra lại."
 },
 {
  "names": [
   "Tự ý thức"
  ],
  "meaning": "Con người hướng sự chú ý vào chính mình để nhận biết, đánh giá và điều chỉnh bản thân.",
  "example": "Sau một bài thi, bạn nhận ra mình thường đọc lướt chữ “sai” trong đề.",
  "distinction": "Đơn thuần nhìn thấy một chiếc bàn là ý thức về vật bên ngoài."
 },
 {
  "names": [
   "Tiềm thức"
  ],
  "meaning": "Những tri thức, kỹ năng đã có có thể hoạt động mà ta không phải chú tâm điều khiển từng bước.",
  "example": "Khi đã gõ phím thành thạo, tay bạn tìm đúng phím dù đang chú ý vào câu muốn viết.",
  "distinction": "Slide dùng ví dụ kỹ năng đã rèn luyện. Hãy chú ý nguồn gốc từ kinh nghiệm trước đó."
 },
 {
  "names": [
   "Vô thức"
  ],
  "meaning": "Những hiện tượng tâm lý diễn ra ngoài sự kiểm soát có ý thức tại thời điểm ấy.",
  "example": "Một hình ảnh bất chợt xuất hiện trong mơ.",
  "distinction": "Đây là một cách xét theo chiều sâu của đời sống tinh thần."
 },
 {
  "names": [
   "Cái riêng"
  ],
  "meaning": "Phạm trù triết học dùng để chỉ một sự vật, một hiện tượng hay một quá trình nhất định tồn tại như một chỉnh thể tương đối độc lập.",
  "example": "Chiếc xe đạp bạn đang dắt là một cái riêng.",
  "distinction": "Vì cái riêng bao chứa cả cái chung lẫn cái đơn nhất nên cái riêng là cái toàn bộ, phong phú và đa dạng hơn cái chung; song cái riêng chỉ tồn tại trong mối liên hệ đưa tới cái chung."
 },
 {
  "names": [
   "Cái chung"
  ],
  "meaning": "Phạm trù triết học dùng để chỉ những mặt, những thuộc tính, những mối liên hệ không chỉ có ở một cái riêng mà còn lặp lại trong nhiều sự vật, hiện tượng riêng lẻ khác.",
  "example": "Nhiều chiếc xe đạp đều có cơ cấu giúp người đạp truyền lực đến bánh.",
  "distinction": "Cái chung chỉ tồn tại trong cái riêng và thông qua cái riêng để biểu hiện, nhưng vì phản ánh những thuộc tính bản chất, quy luật lặp lại nên cái chung là cái bộ phận song sâu sắc hơn cái riêng."
 },
 {
  "names": [
   "Cái đơn nhất"
  ],
  "meaning": "Phạm trù triết học dùng để chỉ những mặt, những đặc điểm, thuộc tính chỉ vốn có ở một sự vật, hiện tượng nhất định mà không lặp lại ở bất kỳ sự vật nào khác trong phạm vi đang xét.",
  "example": "Trong dãy xe trước lớp chỉ chiếc của bạn có vết xước hình chữ S trên khung.",
  "distinction": "Trong điều kiện nhất định, cái đơn nhất và cái chung có thể chuyển hóa cho nhau: cái mới xuất hiện dưới dạng cái đơn nhất rồi phát triển thành cái chung, ngược lại cái cũ lỗi thời từ cái chung thu hẹp dần thành cái đơn nhất rồi mất đi."
 },
 {
  "names": [
   "Nguyên nhân"
  ],
  "meaning": "Sự tác động giữa các mặt hoặc các sự vật làm nảy sinh một biến đổi nhất định.",
  "example": "Cảm biến nhận ánh sáng, đóng mạch và khiến máy bơm chạy.",
  "distinction": "Việc A xảy ra trước B chưa tự chứng minh A gây ra B."
 },
 {
  "names": [
   "Kết quả"
  ],
  "meaning": "Biến đổi nảy sinh từ một tác động nào đó.",
  "example": "Bơm chạy làm nước vào bể, mực nước dâng là kết quả đang xét.",
  "distinction": "Kết quả hôm nay có thể tham gia gây một biến đổi khác về sau."
 },
 {
  "names": [
   "Tất nhiên",
   "tất yếu"
  ],
  "meaning": "Phạm trù chỉ mối liên hệ bản chất, do nguyên nhân cơ bản bên trong sự vật quyết định và trong những điều kiện nhất định phải xảy ra đúng như thế chứ không thể khác.",
  "example": "Một tam giác phẳng trong hình học Euclid tất yếu có tổng ba góc trong bằng 180 độ.",
  "distinction": "Cái tất nhiên bao giờ cũng vạch đường đi cho mình xuyên qua vô số cái ngẫu nhiên, do đó trong nhận thức và hành động phải dựa vào cái tất nhiên chứ không dựa vào cái ngẫu nhiên."
 },
 {
  "names": [
   "Ngẫu nhiên"
  ],
  "meaning": "Phạm trù chỉ mối liên hệ không bản chất, do nguyên nhân bên ngoài hoặc sự giao cắt hoàn cảnh quy định, nên có thể xảy ra hoặc không xảy ra, có thể xảy ra thế này hoặc thế khác.",
  "example": "Hai người tình cờ gặp nhau vì lịch đi lại riêng của mỗi người giao nhau.",
  "distinction": "Ngẫu nhiên không phải là cái vô nguyên nhân mà là hình thức biểu hiện, đồng thời bổ sung cho cái tất nhiên; ranh giới giữa tất nhiên và ngẫu nhiên chỉ mang tính tương đối và chúng có thể chuyển hóa cho nhau khi điều kiện thay đổi."
 },
 {
  "names": [
   "Nội dung"
  ],
  "meaning": "Phạm trù chỉ tổng thể tất cả các mặt, các yếu tố, các quá trình tạo nên sự vật, hiện tượng.",
  "example": "Trong một buổi thực hành, đó là các nhiệm vụ và hoạt động học sinh thực hiện.",
  "distinction": "Trong quan hệ biện chứng, nội dung giữ vai trò quyết định đối với hình thức vì khuynh hướng chủ đạo của nội dung là biến đổi, nên muốn cải biến sự vật trước hết phải căn cứ vào nội dung."
 },
 {
  "names": [
   "Hình thức"
  ],
  "meaning": "Phạm trù chỉ phương thức tồn tại và phát triển của sự vật, tức hệ thống các mối liên hệ tương đối bền vững giữa các yếu tố cấu thành nội dung (hình thức bên trong) cùng vẻ biểu hiện ra ngoài.",
  "example": "Cùng nhiệm vụ thực hành, lớp có thể làm theo nhóm hoặc luân phiên qua các trạm.",
  "distinction": "Một nội dung có thể biểu hiện qua nhiều hình thức và một hình thức có thể chứa đựng những nội dung khác nhau; hình thức có tính độc lập tương đối nên khi phù hợp sẽ thúc đẩy, còn khi lỗi thời sẽ kìm hãm nội dung phát triển."
 },
 {
  "names": [
   "Bản chất"
  ],
  "meaning": "Tổng thể các mối liên hệ khách quan, tất nhiên, tương đối ổn định bên trong, quy định sự vận động và phát triển của đối tượng.",
  "example": "Muốn hiểu vì sao bóng đèn lúc sáng lúc tắt, phải kiểm tra cơ chế tiếp xúc trong mạch.",
  "distinction": "Bản chất bao giờ cũng bộc lộ ra qua các hiện tượng tương ứng, nhưng sâu sắc và ổn định hơn hiện tượng nên không thể lấy một biểu hiện bề ngoài nhất thời để kết luận vội về bản chất."
 },
 {
  "names": [
   "Hiện tượng"
  ],
  "meaning": "Những biểu hiện ra bên ngoài của các mặt, các mối liên hệ thuộc bản chất trong những điều kiện xác định.",
  "example": "Cùng một tiếp điểm bị lỏng có thể làm đèn chập chờn hoặc tắt hẳn.",
  "distinction": "Hiện tượng phong phú và biến đổi nhanh hơn bản chất; thậm chí trong điều kiện nhất định, hiện tượng có thể phản ánh xuyên tạc bản chất dưới dạng giả tượng (như nhìn mặt trời tưởng quay quanh Trái Đất)."
 },
 {
  "names": [
   "Khả năng"
  ],
  "meaning": "Xu hướng có cơ sở thực tế nhưng còn cần điều kiện để thành cái có thật.",
  "example": "Đã xây được đường liên thôn thì có khả năng mở tuyến xe buýt, nếu có xe và tổ chức vận hành.",
  "distinction": "Một điều chỉ được mong muốn chưa chắc đã có khả năng thực tế."
 },
 {
  "names": [
   "Hiện thực"
  ],
  "meaning": "Điều thực sự đang có hoặc đã xảy ra trong trường hợp đang xét.",
  "example": "Đường đã xây là hiện thực. Tuyến xe còn trên kế hoạch mới là khả năng.",
  "distinction": "Một hiện thực mới có thể tạo ra các khả năng mới."
 },
 {
  "names": [
   "Mâu thuẫn biện chứng",
   "mâu thuẫn"
  ],
  "meaning": "Hai mặt trong cùng một quá trình có xu hướng trái nhau nhưng vẫn ràng buộc, tác động lẫn nhau.",
  "example": "Trong cơ thể, quá trình tổng hợp và phân giải hoạt động theo hai hướng nhưng cùng tham gia duy trì trao đổi chất.",
  "distinction": "Hai người khác gu âm nhạc chưa tự tạo thành mâu thuẫn biện chứng."
 },
 {
  "names": [
   "Mặt đối lập",
   "các mặt đối lập"
  ],
  "meaning": "Mặt hoặc xu hướng vận động ngược chiều với mặt kia trong một quan hệ xác định.",
  "example": "Khi cơ thể trao đổi chất, tổng hợp tạo nên chất mới còn phân giải phá vỡ các chất.",
  "distinction": "Muốn gọi là hai mặt của một mâu thuẫn, cần thấy chúng cùng liên hệ trong một chỉnh thể."
 },
 {
  "names": [
   "Mâu thuẫn cơ bản"
  ],
  "meaning": "Mâu thuẫn gắn với bản chất và chi phối sự phát triển trong suốt quá trình tồn tại của sự vật.",
  "example": "Đề nói một xung đột quy định bản chất của mô hình sản xuất từ lúc hình thành đến khi mô hình kết thúc.",
  "distinction": "“Cơ bản” xét vai trò xuyên suốt chứ không chỉ độ cấp bách hôm nay."
 },
 {
  "names": [
   "Mâu thuẫn chủ yếu"
  ],
  "meaning": "Mâu thuẫn nổi lên hàng đầu ở một giai đoạn phát triển nhất định của sự vật, có tác dụng chi phối các mâu thuẫn khác trong chính giai đoạn đó.",
  "example": "Trong đợt giao hàng, xung đột giữa thời hạn và khối lượng việc chi phối các lựa chọn còn lại.",
  "distinction": "Cần tìm dấu hiệu giới hạn “ở giai đoạn này”, bởi khi mâu thuẫn chủ yếu được giải quyết thì vai trò chủ yếu sẽ chuyển sang một mâu thuẫn khác, khác với mâu thuẫn cơ bản vốn xuyên suốt từ đầu đến cuối."
 },
 {
  "names": [
   "Đối kháng",
   "mâu thuẫn đối kháng"
  ],
  "meaning": "Nói về mâu thuẫn giữa các lực lượng xã hội có lợi ích cơ bản đối lập nhau.",
  "example": "Trong ví dụ chủ nô và nô lệ, địa vị hai bên gắn với lợi ích cơ bản đối lập.",
  "distinction": "Cãi nhau gay gắt chưa đủ để kết luận mâu thuẫn là đối kháng."
 },
 {
  "names": [
   "Chất"
  ],
  "meaning": "Phạm trù chỉ tính quy định khách quan vốn có của sự vật, là sự thống nhất hữu cơ của các thuộc tính cơ bản làm cho sự vật là nó chứ không phải là cái khác.",
  "example": "Khi xét trạng thái của nước, thể lỏng hay thể hơi là khác biệt về chất đang quan tâm.",
  "distinction": "Chất của sự vật không chỉ do chất của các yếu tố cấu thành quy định mà còn phụ thuộc vào phương thức liên kết giữa các yếu tố đó (như than chì và kim cương đều cấu tạo từ cacbon)."
 },
 {
  "names": [
   "Lượng"
  ],
  "meaning": "Phạm trù chỉ tính quy định khách quan vốn có của sự vật về mặt số lượng các yếu tố, quy mô, trình độ, tốc độ và nhịp điệu của quá trình vận động, phát triển.",
  "example": "Khi đun nước, nhiệt độ tăng là thay đổi về lượng đang được theo dõi.",
  "distinction": "Không chỉ lượng đổi dẫn đến chất đổi, mà theo chiều ngược lại của quy luật, khi chất mới ra đời nó sẽ tác động trở lại quy định một lượng mới với quy mô, tốc độ và nhịp điệu phát triển mới."
 },
 {
  "names": [
   "Độ"
  ],
  "meaning": "Khoảng giới hạn mà trong đó sự thay đổi về lượng chưa dẫn tới sự thay đổi căn bản về chất của sự vật, nhờ đó sự vật vẫn còn là nó.",
  "example": "Trong khoảng nhiệt độ phù hợp ở áp suất chuẩn, nước có thể nóng dần mà vẫn ở thể lỏng.",
  "distinction": "Trong khi độ biểu thị toàn bộ khoảng biến đổi mà chất cũ còn được giữ vững, thì điểm nút lại là mốc giới hạn tận cùng của khoảng đó để mở ra bước nhảy."
 },
 {
  "names": [
   "Điểm nút"
  ],
  "meaning": "Điểm giới hạn mà tại đó sự tích lũy về lượng đã đạt tới mức đủ để phá vỡ độ cũ, làm cho chất của sự vật thay đổi thông qua bước nhảy.",
  "example": "Ở áp suất khí quyển chuẩn, nhiệt độ sôi của nước tinh khiết là một mốc khi xét sự sôi.",
  "distinction": "Cần phân biệt rạch ròi điểm nút là giá trị ngưỡng giới hạn (như mốc 100°C ở áp suất chuẩn) với bước nhảy là chính quá trình chuyển hóa từ chất cũ sang chất mới."
 },
 {
  "names": [
   "Bước nhảy"
  ],
  "meaning": "Giai đoạn chuyển hóa cơ bản về chất của sự vật do những sự thay đổi về lượng trước đó gây ra khi đã đạt tới điểm nút và hội đủ điều kiện.",
  "example": "Nước chuyển từ thể lỏng sang hơi khi sôi là sự chuyển chất trong ví dụ đun nước.",
  "distinction": "Bước nhảy không nhất thiết phải diễn ra trong chớp mắt, mà tùy theo thời gian và phạm vi biến đổi có thể phân thành bước nhảy tức thời hay dần dần, bước nhảy toàn bộ hay cục bộ."
 },
 {
  "names": [
   "Phủ định biện chứng"
  ],
  "meaning": "Sự phủ định tự thân do giải quyết mâu thuẫn bên trong của bản thân sự vật tạo ra, mở đường cho sự phát triển lên chất mới cao hơn; mang hai đặc trưng cơ bản là tính khách quan và tính kế thừa.",
  "example": "Hạt lúa nảy thành cây trong điều kiện phù hợp. Cây hình thành từ chính quá trình phát triển của hạt.",
  "distinction": "Khác với phủ định siêu hình (xóa bỏ sạch trơn do tác động cơ học bên ngoài), phủ định biện chứng vừa lọc bỏ những yếu tố lỗi thời vừa giữ lại và cải biến các yếu tố tích cực của cái cũ."
 },
 {
  "names": [
   "Phủ định của phủ định"
  ],
  "meaning": "Quy luật cơ bản của phép biện chứng duy vật chỉ ra khuynh hướng phát triển theo đường xoáy ốc đi lên: trải qua ít nhất hai lần phủ định biện chứng, sự vật hoàn thành một chu kỳ phát triển, dường như quay trở lại điểm xuất phát ban đầu nhưng trên cơ sở cao hơn.",
  "example": "Từ hạt sinh ra cây, từ cây lại có những hạt ở một chu kỳ mới.",
  "distinction": "Mỗi chu kỳ phủ định của phủ định thường gồm ít nhất hai lần phủ định (ba khâu: khẳng định – phủ định – phủ định của phủ định), nhưng số lần phủ định cụ thể trong từng chu kỳ hiện thực có thể nhiều hơn tùy bản chất sự vật."
 },
 {
  "names": [
   "Kế thừa",
   "tính kế thừa"
  ],
  "meaning": "Cái mới giữ lại và cải biến những yếu tố còn phù hợp của cái cũ.",
  "example": "Cách học mới giữ thói quen tự làm bài nhưng bổ sung việc tự giải thích từng lỗi.",
  "distinction": "Giữ lại có chọn lọc khác với lặp lại toàn bộ nguyên vẹn."
 },
 {
  "names": [
   "Lao động"
  ],
  "meaning": "Hoạt động có mục đích của con người dùng sức và phương tiện để biến đổi đối tượng, tạo ra thứ đáp ứng nhu cầu.",
  "example": "Thợ mộc dùng cưa, kỹ năng và sức lực biến gỗ thành ván.",
  "distinction": "Trong mỗi câu, xem đề đang hỏi ai làm, làm bằng gì, hay tác động lên cái gì."
 },
 {
  "names": [
   "Sản xuất vật chất"
  ],
  "meaning": "Hoạt động con người làm ra những thứ cần cho đời sống bằng cách tác động vào tự nhiên.",
  "example": "Trồng lúa, dệt vải, làm ra máy bơm.",
  "distinction": "Lý thuyết về máy bơm và việc chế tạo máy là hai hoạt động liên quan nhưng khác nhau."
 },
 {
  "names": [
   "Phương thức sản xuất",
   "phương thức sản xuất vật chất",
   "PTSX"
  ],
  "meaning": "Cách một xã hội làm ra của cải ở một giai đoạn, xét cả năng lực sản xuất và quan hệ giữa những người tham gia.",
  "example": "Muốn hiểu một xưởng, cần xét người thợ, máy móc và cả ai sở hữu, quản lý, hưởng sản phẩm.",
  "distinction": "Chỉ kể tên một loại máy mới mô tả được một phần."
 },
 {
  "names": [
   "Lực lượng sản xuất",
   "LLSX"
  ],
  "meaning": "Sự kết hợp giữa người lao động (với sức khỏe, tri thức, kỹ năng) và tư liệu sản xuất, biểu hiện mối quan hệ giữa con người với giới tự nhiên và trình độ chinh phục tự nhiên của con người trong sản xuất vật chất.",
  "example": "Một người thợ học kỹ thuật cắt vải giúp giảm hao hụt dù chưa đổi máy.",
  "distinction": "Trong kết cấu lực lượng sản xuất, người lao động là nhân tố hàng đầu giữ vai trò quyết định, công cụ lao động là yếu tố động nhất và cách mạng nhất, còn khoa học ngày càng trở thành lực lượng sản xuất trực tiếp."
 },
 {
  "names": [
   "Quan hệ sản xuất",
   "QHSX"
  ],
  "meaning": "Tổng hợp các quan hệ kinh tế – vật chất giữa người với người trong quá trình sản xuất, gồm ba mặt thống nhất: quan hệ sở hữu đối với tư liệu sản xuất (giữ vai trò quyết định), quan hệ trong tổ chức quản lý và quan hệ trong phân phối sản phẩm.",
  "example": "Hai thợ vẫn dùng máy cũ nhưng đổi thỏa thuận chia tiền bán áo.",
  "distinction": "Quan hệ sản xuất do trình độ phát triển của lực lượng sản xuất quyết định, song có tính độc lập tương đối nên sẽ thúc đẩy lực lượng sản xuất khi phù hợp, hoặc kìm hãm khi lạc hậu hay vượt trước giả tạo."
 },
 {
  "names": [
   "Tư liệu sản xuất",
   "TLSX"
  ],
  "meaning": "Những thứ về mặt vật chất con người sử dụng để sản xuất, gồm thứ bị tác động và thứ dùng để tác động.",
  "example": "Trong xưởng mộc, gỗ và cưa đều thuộc tư liệu sản xuất.",
  "distinction": "Người thợ cùng kỹ năng là thành phần của lực lượng sản xuất, được phân biệt với tư liệu sản xuất."
 },
 {
  "names": [
   "Đối tượng lao động"
  ],
  "meaning": "Thứ mà con người tác động vào để biến đổi trong công đoạn đang xét.",
  "example": "Khi cưa xẻ, gỗ là thứ được cưa nên là đối tượng lao động.",
  "distinction": "Phải xét đúng công đoạn. Khi sửa cưa, chính chiếc cưa có thể trở thành đối tượng lao động."
 },
 {
  "names": [
   "Tư liệu lao động"
  ],
  "meaning": "Những thứ con người dựa vào để tác động lên đối tượng và tiến hành công việc.",
  "example": "Cưa, bàn thao tác và nhà xưởng đều phục vụ việc gia công gỗ.",
  "distinction": "Công cụ trực tiếp như cưa là một bộ phận trong tư liệu lao động."
 },
 {
  "names": [
   "Công cụ lao động"
  ],
  "meaning": "Những phương tiện vật chất mà con người đặt giữa mình với đối tượng lao động để truyền dẫn tác động trực tiếp nhằm cải biến đối tượng; giữ vai trò là yếu tố động nhất, cách mạng nhất trong lực lượng sản xuất và là thước đo trình độ chinh phục tự nhiên.",
  "example": "Lưỡi cưa tác động lên khúc gỗ.",
  "distinction": "Đề hỏi yếu tố nào “động nhất, cách mạng nhất” thì chọn công cụ lao động, nhưng nếu hỏi nhân tố nào “giữ vai trò quyết định” trong lực lượng sản xuất thì phải chọn người lao động."
 },
 {
  "names": [
   "Tư hữu",
   "tư hữu tư liệu sản xuất",
   "chiếm hữu tư nhân"
  ],
  "meaning": "Việc tư liệu sản xuất thuộc quyền sở hữu tư nhân.",
  "example": "Một chủ xưởng nắm quyền sở hữu nhà xưởng và máy móc dùng để thuê lao động sản xuất.",
  "distinction": "Khi nói nguồn gốc giai cấp, hãy chú ý sở hữu tư liệu dùng để sản xuất chứ không chỉ tài sản dùng hằng ngày."
 },
 {
  "names": [
   "Phân phối",
   "quan hệ phân phối"
  ],
  "meaning": "Cách kết quả sản xuất được chia cho những người hoặc bên tham gia.",
  "example": "Hai thành viên hợp tác xã thỏa thuận cách chia thu nhập sau vụ thu hoạch.",
  "distinction": "Phân công ai làm khâu nào lại thuộc mặt tổ chức, quản lý."
 },
 {
  "names": [
   "Năng suất lao động"
  ],
  "meaning": "Lượng sản phẩm làm ra trong một thời gian lao động, hoặc thời gian cần để làm một đơn vị sản phẩm.",
  "example": "Cùng một giờ, cùng chất lượng, người thợ làm được 12 áo thay vì 10 áo.",
  "distinction": "Tổng sản lượng tăng do có thêm người chưa chắc năng suất mỗi người đã tăng."
 },
 {
  "names": [
   "Cơ sở hạ tầng",
   "cơ sở kinh tế",
   "CSHT"
  ],
  "meaning": "Toàn bộ những quan hệ sản xuất của một xã hội trong sự vận động hiện thực của chúng hợp thành cơ cấu kinh tế của xã hội đó, bao gồm quan hệ sản xuất thống trị (giữ vai trò chủ đạo), quan hệ sản xuất tàn dư và quan hệ sản xuất mầm mống.",
  "example": "Quan hệ giữa chủ ruộng, người thuê đất và người làm thuê là một phần cơ cấu kinh tế.",
  "distinction": "Trong duy vật lịch sử, “cơ sở hạ tầng” chỉ hệ thống quan hệ kinh tế – sản xuất, hoàn toàn khác với “kết cấu hạ tầng kỹ thuật” như cầu đường, bến cảng, lưới điện thuộc tư liệu lao động."
 },
 {
  "names": [
   "Kiến trúc thượng tầng",
   "KTTT"
  ],
  "meaning": "Toàn bộ những quan điểm, tư tưởng xã hội (chính trị, pháp quyền, đạo đức, tôn giáo, nghệ thuật, triết học...) cùng những thiết chế xã hội tương ứng (nhà nước, đảng phái, giáo hội, đoàn thể...) được hình thành trên một cơ sở hạ tầng nhất định.",
  "example": "Quy định pháp luật và tòa án giải quyết tranh chấp thuê ruộng thuộc kiến trúc thượng tầng.",
  "distinction": "Cơ sở hạ tầng quyết định nguồn gốc, cơ cấu và sự biến đổi của kiến trúc thượng tầng; ngược lại, kiến trúc thượng tầng (mà mạnh mẽ và trực tiếp nhất là nhà nước) tác động trở lại bảo vệ, thúc đẩy hoặc kìm hãm cơ sở kinh tế."
 },
 {
  "names": [
   "Quan hệ sản xuất thống trị"
  ],
  "meaning": "Kiểu quan hệ sản xuất giữ vai trò chủ đạo, định hình tính chất của cơ cấu kinh tế hiện tại.",
  "example": "Đề mô tả nhiều kiểu quan hệ cùng tồn tại nhưng có một kiểu chi phối phần chính của nền sản xuất.",
  "distinction": "Mới xuất hiện hoặc tồn tại lâu chưa đủ để khẳng định giữ vai trò thống trị."
 },
 {
  "names": [
   "Quan hệ sản xuất tàn dư"
  ],
  "meaning": "Quan hệ sản xuất của thời trước còn tồn tại trong xã hội hiện tại.",
  "example": "Một kiểu tổ chức lao động cũ còn lại trong vài cơ sở khi kiểu tổ chức mới đã giữ vai trò chính.",
  "distinction": "Hãy phân biệt cái còn sót lại từ trước với cái đang manh nha cho tương lai."
 },
 {
  "names": [
   "Quan hệ sản xuất mầm mống"
  ],
  "meaning": "Kiểu quan hệ sản xuất mới đang hình thành trong cơ cấu kinh tế hiện tại.",
  "example": "Một cách liên kết sản xuất mới bắt đầu xuất hiện ở một số nơi.",
  "distinction": "Việc nó mới xuất hiện chưa cho biết nó đã giữ vai trò chủ đạo."
 },
 {
  "names": [
   "Hình thái kinh tế – xã hội",
   "hình thái kinh tế - xã hội",
   "hình thái kinh tế xã hội",
   "HTKT-XH"
  ],
  "meaning": "Phạm trù cơ bản của chủ nghĩa duy vật lịch sử dùng để chỉ xã hội ở từng nấc thang lịch sử nhất định với một kiểu quan hệ sản xuất đặc trưng, phù hợp với một trình độ nhất định của lực lượng sản xuất và một kiến trúc thượng tầng tương ứng được xây dựng trên những quan hệ sản xuất ấy.",
  "example": "Khi tìm hiểu xã hội phong kiến, ta xét cách sản xuất, quan hệ giữa các giai cấp và bộ máy nhà nước tương ứng.",
  "distinction": "Đối với Việt Nam, quá độ lên chủ nghĩa xã hội bỏ qua chế độ tư bản chủ nghĩa là bỏ qua việc xác lập vị trí thống trị của quan hệ sản xuất và kiến trúc thượng tầng tư bản chủ nghĩa, nhưng tiếp thu, kế thừa thành tựu khoa học – công nghệ để phát triển nhanh lực lượng sản xuất."
 },
 {
  "names": [
   "Giai cấp"
  ],
  "meaning": "Theo định nghĩa của V.I. Lênin trong “Sáng kiến vĩ đại”, giai cấp là những tập đoàn người to lớn khác nhau về địa vị của họ trong một hệ thống sản xuất xã hội nhất định trong lịch sử: khác nhau về quan hệ đối với tư liệu sản xuất (quyết định nhất), về vai trò trong tổ chức lao động xã hội, và về phương thức cùng quy mô hưởng thụ phần của cải xã hội — khiến tập đoàn này có thể chiếm đoạt lao động của tập đoàn khác.",
  "example": "Một người sở hữu nhà xưởng, một người phải bán sức lao động để kiếm sống.",
  "distinction": "Nguồn gốc sâu xa của giai cấp là sự phát triển của lực lượng sản xuất tạo ra “của dư” tương đối, còn nguyên nhân trực tiếp làm xuất hiện giai cấp là sự ra đời chế độ tư hữu về tư liệu sản xuất."
 },
 {
  "names": [
   "Giai cấp vô sản",
   "giai cấp công nhân",
   "vô sản"
  ],
  "meaning": "Trong phân tích xã hội tư bản, giai cấp người lao động làm thuê, về cơ bản không sở hữu tư liệu sản xuất chủ yếu nên phải bán sức lao động.",
  "example": "Người thợ làm thuê trong xưởng thuộc sở hữu của chủ tư bản.",
  "distinction": "“Vô sản” ở đây không có nghĩa là cá nhân ấy không có bất kỳ đồ dùng riêng nào."
 },
 {
  "names": [
   "Giai cấp tư sản",
   "tư sản"
  ],
  "meaning": "Trong phương thức sản xuất tư bản chủ nghĩa, giai cấp nắm quyền sở hữu tư liệu sản xuất chủ yếu của xã hội, thuê mướn sức lao động của giai cấp công nhân làm thuê và chiếm đoạt giá trị thặng dư.",
  "example": "Chủ tư bản sở hữu nhà máy và thuê công nhân vận hành nó.",
  "distinction": "Để xác định giai cấp tư sản phải căn cứ vào địa vị sở hữu tư liệu sản xuất và quan hệ chiếm đoạt giá trị thặng dư trong hệ thống sản xuất, chứ không đơn thuần nhìn vào mức tiêu dùng cá nhân."
 },
 {
  "names": [
   "Đấu tranh giai cấp"
  ],
  "meaning": "Sự đấu tranh giữa các giai cấp có lợi ích cơ bản đối lập trong những điều kiện lịch sử nhất định.",
  "example": "Công nhân cùng yêu cầu tăng lương và giảm giờ làm là ví dụ về đấu tranh kinh tế.",
  "distinction": "Một cuộc cãi vã cá nhân chưa đủ để gọi là đấu tranh giai cấp."
 },
 {
  "names": [
   "Dân tộc"
  ],
  "meaning": "Hình thức cộng đồng người ổn định, bền vững hợp thành nhân dân một quốc gia, có lãnh thổ chung ổn định, nền kinh tế thống nhất, ngôn ngữ chung và nền văn hóa, tâm lý chung hình thành trong lịch sử.",
  "example": "Khi đề nói về dân tộc Việt Nam trong lịch sử dựng nước, hãy xét nghĩa cộng đồng quốc gia.",
  "distinction": "Ở Tây Âu dân tộc hình thành gắn với sự ra đời của chủ nghĩa tư bản, trong khi ở phương Đông và đặc biệt tại Việt Nam, dân tộc hình thành rất sớm gắn liền với nhu cầu trị thủy và chống ngoại xâm bảo vệ Tổ quốc."
 },
 {
  "names": [
   "Bộ tộc"
  ],
  "meaning": "Hình thức cộng đồng người trong lịch sử hình thành trên cơ sở liên kết nhiều bộ lạc.",
  "example": "Trong sơ đồ các cộng đồng lịch sử ở bài giảng, bộ tộc được xét sau bộ lạc và trước dân tộc.",
  "distinction": "Bộ lạc và bộ tộc là hai tên cho hai hình thức cộng đồng khác nhau trong học phần."
 },
 {
  "names": [
   "Nhà nước"
  ],
  "meaning": "Tổ chức chính trị quyền lực công cộng đặc biệt của giai cấp thống trị về kinh tế nhằm bảo vệ trật tự hiện hành và trấn áp sự phản kháng của các giai cấp khác; ra đời trực tiếp khi mâu thuẫn giai cấp phát triển đến mức không thể điều hòa được.",
  "example": "Khi nói nhà nước tổ chức chống ngập, đề đang xét một hoạt động phục vụ nhu cầu chung.",
  "distinction": "Nhà nước phân biệt với tổ chức thị tộc – bộ lạc qua 3 đặc trưng cơ bản: quản lý cư dân trên một vùng lãnh thổ nhất định, có hệ thống cơ quan quyền lực chuyên nghiệp mang tính cưỡng chế (quân đội, cảnh sát, tòa án...) và thiết lập hệ thống thuế khóa để nuôi bộ máy."
 },
 {
  "names": [
   "Cách mạng xã hội"
  ],
  "meaning": "Sự thay đổi căn bản về chất trong đời sống xã hội, theo nghĩa rộng dẫn đến sự thay thế hình thái xã hội cũ bằng hình thái mới.",
  "example": "So với việc thay mẫu giấy tờ, một biến đổi làm thay đổi nền tảng của cả chế độ có phạm vi khác hẳn.",
  "distinction": "Đổi người đứng đầu hoặc sửa một thủ tục chưa tự chứng minh có cách mạng xã hội."
 },
 {
  "names": [
   "Cải cách"
  ],
  "meaning": "Thay đổi một hoặc nhiều mặt để cải thiện hoạt động trong khuôn khổ xã hội đang có.",
  "example": "Đổi thủ tục đăng ký để người dân làm hồ sơ nhanh hơn.",
  "distinction": "Phân biệt theo nội dung và phạm vi thay đổi, đừng chỉ dựa vào tốc độ."
 },
 {
  "names": [
   "Tồn tại xã hội",
   "TTXH"
  ],
  "meaning": "Phương diện vật chất của đời sống xã hội, gồm phương thức sản xuất, điều kiện tự nhiên và dân số.",
  "example": "Đất canh tác, nguồn nước, dân cư và cách tổ chức sản xuất của một vùng thuộc phía này.",
  "distinction": "Niềm tin và tập quán của người dân về các điều kiện ấy thuộc phía ý thức xã hội."
 },
 {
  "names": [
   "Ý thức xã hội",
   "YTXH"
  ],
  "meaning": "Phương diện sinh hoạt tinh thần của đời sống xã hội, bao gồm toàn bộ các quan điểm, tư tưởng, tình cảm, tâm trạng, truyền thống, tập quán... nảy sinh từ tồn tại xã hội và phản ánh tồn tại xã hội ở những giai đoạn lịch sử nhất định.",
  "example": "Thói quen tương trợ lúc gặt lúa và các quan niệm về công bằng đều là ví dụ.",
  "distinction": "Cần phân biệt tiêu chí phân loại: xét theo trình độ phản ánh thì chia thành ý thức xã hội thông thường và ý thức lý luận (hoặc tâm lý xã hội và hệ tư tưởng); xét theo lĩnh vực phản ánh thì chia thành 7 hình thái ý thức xã hội."
 },
 {
  "names": [
   "Tâm lý xã hội"
  ],
  "meaning": "Tình cảm, tâm trạng, thói quen, phong tục hình thành trực tiếp trong đời sống hằng ngày của một cộng đồng.",
  "example": "Thói quen giúp nhau gặt lúa hình thành qua nhiều năm sống và làm việc cùng nhau.",
  "distinction": "Để gọi là hệ tư tưởng, cần có các quan điểm được khái quát và hệ thống hóa."
 },
 {
  "names": [
   "Hệ tư tưởng",
   "hệ tư tưởng xã hội"
  ],
  "meaning": "Hệ thống những quan điểm được xây dựng thành lý luận, phản ánh đời sống và lợi ích xã hội.",
  "example": "Một học thuyết trình bày có hệ thống các quan điểm về công bằng và tổ chức xã hội.",
  "distinction": "Một thói quen tự phát trong làng thường được xếp vào tâm lý xã hội."
 },
 {
  "names": [
   "Ý thức xã hội thông thường",
   "ý thức thông thường"
  ],
  "meaning": "Những tri thức, những quan niệm của con người hình thành một cách trực tiếp trong các hoạt động sinh hoạt hằng ngày, chưa được hệ thống hóa, khái quát hóa thành lý luận.",
  "example": "Một người rút ra cách đối nhân xử thế sau nhiều năm buôn bán.",
  "distinction": "Từ “thông thường” chỉ trình độ phản ánh trực tiếp từ kinh nghiệm sống chứ không có nghĩa là sai lầm, bởi nhiều tri thức thông thường rất phong phú và làm chất liệu tiền đề cho ý thức lý luận."
 },
 {
  "names": [
   "Tính độc lập tương đối",
   "độc lập tương đối",
   "tính độc lập tương đối của ý thức xã hội"
  ],
  "meaning": "Đặc tính của một mặt tuy bị cái khác quy định về nguồn gốc và khuynh hướng chung nhưng vẫn có quy luật vận động nội tại riêng; riêng tính độc lập tương đối của ý thức xã hội thể hiện qua 5 biểu hiện: thường lạc hậu hơn tồn tại xã hội, có thể vượt trước, có tính kế thừa, có sự tác động qua lại giữa các hình thái ý thức xã hội, và tác động trở lại tồn tại xã hội.",
  "example": "Điều kiện sống đã thay đổi mà một tập quán cũ vẫn tồn tại trong làng.",
  "distinction": "“Độc lập tương đối” bác bỏ cả duy vật tầm thường (coi ý thức chỉ là cái bóng thụ động của kinh tế) lẫn chủ nghĩa duy tâm (tách rời tuyệt đối tinh thần khỏi cơ sở vật chất)."
 },
 {
  "names": [
   "Quần chúng nhân dân"
  ],
  "meaning": "Những lực lượng đông đảo tham gia sản xuất, sáng tạo văn hóa và thúc đẩy tiến bộ xã hội trong điều kiện lịch sử cụ thể.",
  "example": "Một sáng kiến được biến thành thay đổi thực tế nhờ hoạt động phối hợp của đông đảo người lao động.",
  "distinction": "Trong bài về lịch sử, cần phân biệt lực lượng quyết định với vai trò tổ chức, định hướng của cá nhân."
 },
 {
  "names": [
   "Lãnh tụ"
  ],
  "meaning": "Cá nhân tiêu biểu gắn với một phong trào, có khả năng định hướng, tập hợp và tổ chức hoạt động chung.",
  "example": "Một người đề ra phương hướng và cùng quần chúng tổ chức thực hiện phương hướng ấy.",
  "distinction": "Thừa nhận vai trò của cá nhân vẫn cần xét điều kiện lịch sử và hoạt động của đông đảo người tham gia."
 },
 {
  "names": [
   "Tha hóa",
   "tha hóa lao động",
   "tha hóa con người"
  ],
  "meaning": "Hiện tượng lịch sử đặc thù bắt nguồn từ chế độ tư hữu về tư liệu sản xuất và phân công lao động tự phát, trong đó sản phẩm do con người làm ra và chính hoạt động lao động trở thành lực lượng khách quan xa lạ, đối lập và quay lại nô dịch, thống trị chính người lao động.",
  "example": "Người lao động làm ra sản phẩm nhưng không làm chủ sản phẩm và quá trình lao động của mình.",
  "distinction": "Theo C. Mác, tha hóa lao động biểu hiện ở 3 phương diện: tha hóa đối với sản phẩm lao động, tha hóa ngay trong hành vi lao động (khiến người công nhân cảm thấy như con vật lúc lao động nhưng lại thấy mình là người khi ăn, ngủ) và tha hóa quan hệ giữa người với người."
 },
 {
  "names": [
   "Giá trị thặng dư"
  ],
  "meaning": "Theo kinh tế chính trị Mác, phần giá trị mới do người lao động làm thuê tạo ra vượt quá giá trị sức lao động của họ và bị nhà tư bản chiếm hữu.",
  "example": "Trong ví dụ giản lược, lao động tạo 100 đơn vị giá trị mới, giá trị sức lao động là 60, phần dôi ra là 40.",
  "distinction": "Lấy doanh thu trừ lương chưa tính đúng phần này vì doanh thu còn bao gồm giá trị nguyên liệu và máy móc chuyển vào sản phẩm."
 },
 {
  "names": [
   "Thiết chế"
  ],
  "meaning": "Hệ thống quy tắc, tổ chức và cách thực hiện giúp duy trì một hoạt động hay trật tự trong xã hội.",
  "example": "Tòa án và các quy tắc xét xử là ví dụ trong lĩnh vực pháp luật.",
  "distinction": "Không nên hiểu từ này chỉ là tòa nhà nơi cơ quan làm việc."
 },
 {
  "names": [
   "Cơ cấu",
   "kết cấu"
  ],
  "meaning": "Cách các bộ phận hợp thành một chỉnh thể và liên hệ với nhau.",
  "example": "Nói về kết cấu ý thức, bài học xét các yếu tố như tri thức, tình cảm, ý chí và quan hệ giữa chúng.",
  "distinction": "Kể tên các bộ phận mới là bước đầu. Hãy hỏi chúng gắn với nhau thế nào."
 },
 {
  "names": [
   "Chỉnh thể"
  ],
  "meaning": "Một cái toàn vẹn gồm những phần liên hệ với nhau và cùng hoạt động.",
  "example": "Xét cả xưởng như một chỉnh thể thì thiết kế và sản xuất là hai bộ phận bên trong.",
  "distinction": "Thay ranh giới của cái đang xét có thể làm cách gọi “trong” và “ngoài” thay đổi."
 },
 {
  "names": [
   "Tri thức"
  ],
  "meaning": "Điều con người biết được khi tìm hiểu thế giới.",
  "example": "Bạn biết vì sao mở rộng diện tích phơi có thể giúp khăn khô nhanh hơn.",
  "distinction": "Tri thức là cái thu được. Nhận thức là quá trình tìm hiểu để có nó."
 },
 {
  "names": [
   "Phân công lao động"
  ],
  "meaning": "Việc chia các công việc trong sản xuất hoặc trong xã hội cho những người, nhóm hay ngành khác nhau.",
  "example": "Trong xưởng, có người cắt vải, người may và người kiểm tra.",
  "distinction": "Câu hỏi ai làm việc gì khác với câu hỏi sản phẩm được chia cho ai."
 },
 {
  "names": [
   "Thực thể sinh học – xã hội",
   "thực thể sinh học - xã hội"
  ],
  "meaning": "Cách nói con người vừa có cơ thể sống với nhu cầu tự nhiên, vừa hình thành và phát triển qua đời sống cùng người khác.",
  "example": "Em bé cần dinh dưỡng để lớn và cần giao tiếp, học tập để phát triển ngôn ngữ.",
  "distinction": "Khi giải thích con người, cần xét cả hai phương diện trong liên hệ với nhau."
 },
 {
  "names": [
   "Tổng hòa những quan hệ xã hội",
   "tổng hòa các quan hệ xã hội"
  ],
  "meaning": "Trong luận điểm của Mác về con người, muốn hiểu một người cụ thể phải xét cả mạng lưới quan hệ thực tế và lịch sử của họ.",
  "example": "Vai trò trong gia đình, trong xưởng, trong trường và cách các vai trò ấy gắn nhau góp phần hình thành một người.",
  "distinction": "“Tổng hòa” nhấn mạnh các mối liên hệ với nhau. Đếm số người quen chưa cho ta câu trả lời."
 },
 {
  "names": [
   "Vật chất quyết định ý thức",
   "mối quan hệ giữa vật chất và ý thức",
   "quan hệ giữa vật chất và ý thức"
  ],
  "meaning": "Nguyên tắc thế giới quan duy vật biện chứng khẳng định vật chất quyết định nguồn gốc, nội dung, bản chất và sự vận động, phát triển của ý thức; đồng thời ý thức có tính độc lập tương đối và tác động trở lại vật chất thông qua hoạt động thực tiễn.",
  "example": "Sống gần sông hay ngập, người dân có kinh nghiệm và kế hoạch ứng phó bắt đầu từ chính điều kiện ấy.",
  "distinction": "Từ mối quan hệ này rút ra nguyên tắc phương pháp luận cốt lõi: trong mọi hoạt động nhận thức và thực tiễn phải tôn trọng tính khách quan kết hợp với phát huy tính năng động chủ quan."
 },
 {
  "names": [
   "Lực lượng sản xuất quyết định quan hệ sản xuất",
   "quan hệ sản xuất phù hợp với trình độ phát triển của lực lượng sản xuất",
   "quan hệ sản xuất phù hợp với trình độ lực lượng sản xuất",
   "quan hệ sản xuất phù hợp với lực lượng sản xuất"
  ],
  "meaning": "Quy luật cơ bản nhất của sự vận động và phát triển xã hội: trình độ, tính chất của lực lượng sản xuất quyết định sự hình thành, biến đổi của quan hệ sản xuất; ngược lại, quan hệ sản xuất tác động trở lại thúc đẩy (khi phù hợp) hoặc kìm hãm (khi không phù hợp) sự phát triển của lực lượng sản xuất.",
  "example": "Một xưởng chuyển sang dây chuyền phức tạp sẽ cần cách phối hợp khác trước.",
  "distinction": "Sự “không phù hợp” dẫn tới kìm hãm lực lượng sản xuất có thể xảy ra ở cả hai thái cực: hoặc quan hệ sản xuất bảo thủ, lạc hậu, hoặc chủ quan áp đặt quan hệ sản xuất “vượt trước” giả tạo khi lực lượng sản xuất chưa đủ trình độ."
 },
 {
  "names": [
   "Tồn tại xã hội quyết định ý thức xã hội",
   "mối quan hệ giữa tồn tại xã hội và ý thức xã hội",
   "quan hệ giữa tồn tại xã hội và ý thức xã hội",
   "tồn tại xã hội quyết định"
  ],
  "meaning": "Nguyên lý cốt lõi của duy vật lịch sử khẳng định tồn tại xã hội sinh ra và quyết định nội dung, tính chất cũng như sự biến đổi của ý thức xã hội; khi tồn tại xã hội (nhất là phương thức sản xuất) thay đổi thì sớm hay muộn ý thức xã hội cũng biến đổi theo.",
  "example": "Sản xuất phụ thuộc nguồn nước góp phần hình thành tập quán cùng nhau giữ, chia nước.",
  "distinction": "Mối quan hệ này không diễn ra một chiều cơ học mà luôn đi kèm tính độc lập tương đối của ý thức xã hội, nên muốn giải thích tận gốc một hiện tượng tư tưởng phải truy về điều kiện sinh hoạt vật chất nhưng đồng thời xét cả truyền thống kế thừa."
 },
 {
  "names": [
   "Thống nhất của các mặt đối lập",
   "thống nhất các mặt đối lập"
  ],
  "meaning": "Hai mặt có xu hướng trái nhau nhưng cùng tồn tại, ràng buộc và làm điều kiện cho nhau trong một chỉnh thể.",
  "example": "Đồng hóa và dị hóa cùng tham gia vào hoạt động trao đổi chất của cơ thể.",
  "distinction": "“Thống nhất” ở đây không đòi hai mặt trở nên giống hệt nhau."
 },
 {
  "names": [
   "Đấu tranh của các mặt đối lập",
   "đấu tranh giữa các mặt đối lập"
  ],
  "meaning": "Sự tác động theo những chiều hướng trái ngược, bài trừ hoặc phủ định nhau của các mặt đối lập.",
  "example": "Trong trao đổi chất, một quá trình tổng hợp chất, quá trình kia phân giải chất.",
  "distinction": "Từ “đấu tranh” ở đây diễn tả chiều tác động. Không cần có con người tranh cãi."
 },
 {
  "names": [
   "Biện chứng khách quan"
  ],
  "meaning": "Sự liên hệ và biến đổi vốn có của bản thân thế giới, diễn ra độc lập với việc ta mô tả nó.",
  "example": "Nước, đất và cây trong rừng ảnh hưởng lẫn nhau trước khi có nhà nghiên cứu.",
  "distinction": "Nếu đề hỏi sự phản ánh những liên hệ ấy trong tư duy, đó là biện chứng chủ quan."
 },
 {
  "names": [
   "Biện chứng chủ quan"
  ],
  "meaning": "Sự phản ánh các mối liên hệ và phát triển của hiện thực trong tư duy con người.",
  "example": "Người nghiên cứu suy nghĩ về quan hệ qua lại giữa nước, đất và cây trong rừng.",
  "distinction": "“Chủ quan” ở đây chỉ bình diện tư duy. Mô tả trong tư duy vẫn có thể đúng."
 },
 {
  "names": [
   "Tính lịch sử – tự nhiên",
   "lịch sử - tự nhiên",
   "lịch sử – tự nhiên"
  ],
  "meaning": "Cách nói xã hội phát triển theo những quy luật khách quan thông qua chính hoạt động của con người trong lịch sử.",
  "example": "Hai nước có thể đi theo con đường cụ thể khác nhau, dù đều phải đáp ứng yêu cầu sản xuất của cải để tồn tại.",
  "distinction": "Từ “tự nhiên” trong cụm này không có nghĩa xã hội tự đổi dù con người hoàn toàn không hoạt động."
 },
 {
  "names": [
   "Quá độ",
   "thời kỳ quá độ"
  ],
  "meaning": "Giai đoạn chuyển tiếp giữa cái cũ và cái mới, khi nhiều yếu tố của cả hai cùng tồn tại và biến đổi.",
  "example": "Trong một nền kinh tế chuyển đổi, những cách tổ chức sản xuất cũ và mới có thể cùng xuất hiện.",
  "distinction": "Quá độ là cả một giai đoạn, không chỉ một ngày hay một sự kiện."
 },
 {
  "names": [
   "Giác quan"
  ],
  "meaning": "Những cơ quan và khả năng giúp ta tiếp nhận tác động từ thế giới quanh mình.",
  "example": "Mắt tiếp nhận ánh sáng, tai tiếp nhận âm thanh, da cảm nhận nóng lạnh.",
  "distinction": "Từ những dữ kiện ấy, con người còn có thể suy nghĩ để tìm quan hệ khó thấy trực tiếp."
 },
 {
  "names": [
   "Chức năng"
  ],
  "meaning": "Vai trò hoặc việc mà một bộ phận, tổ chức hay hoạt động thực hiện.",
  "example": "Khi nhà nước điều phối chống ngập, câu hỏi về việc đang làm là câu hỏi về chức năng.",
  "distinction": "“Vì sao nó ra đời?” lại là câu hỏi về nguồn gốc."
 },
 {
  "names": [
   "Nguồn gốc"
  ],
  "meaning": "Những điều kiện hoặc quá trình làm cho một sự vật hình thành.",
  "example": "Khi hỏi vì sao nhà nước xuất hiện, ta đi tìm nguồn gốc của nhà nước.",
  "distinction": "Hỏi nó đã xuất hiện để rồi vận hành thế nào là câu hỏi ở bước sau."
 },
 {
  "names": [
   "Hình thái"
  ],
  "meaning": "Dạng tồn tại hoặc kiểu tổ chức của cái đang nói đến.",
  "example": "“Hình thái ý thức xã hội” có thể chỉ những dạng như đạo đức, pháp quyền, nghệ thuật.",
  "distinction": "Đọc tiếp phần sau chữ “hình thái” để biết đang phân loại đối tượng nào."
 },
 {
  "names": [
   "Ý thức pháp quyền"
  ],
  "meaning": "Quan niệm, tư tưởng và thái độ của con người về pháp luật, quyền và nghĩa vụ pháp lý.",
  "example": "Khi thấy của rơi, một người hỏi mình có nghĩa vụ pháp lý gì đối với tài sản đó.",
  "distinction": "Nếu họ hỏi cách nào là trung thực thì đang đánh giá trên bình diện đạo đức."
 },
 {
  "names": [
   "Ý thức đạo đức"
  ],
  "meaning": "Cách con người nhìn nhận và đánh giá hành vi theo những chuẩn mực như tốt, xấu, công bằng hay trách nhiệm.",
  "example": "Bạn giúp người bị ngã vì nghĩ đó là điều nên làm.",
  "distinction": "Cùng hành vi ấy còn có thể được phân tích bằng quy định pháp luật, nếu đổi tiêu chí."
 },
 {
  "names": [
   "Ý thức thẩm mỹ"
  ],
  "meaning": "Cách con người cảm nhận và đánh giá cái đẹp trong quan hệ với đời sống.",
  "example": "Nhìn cây cầu, Lan chú ý sự hài hòa của hình dáng và không gian xung quanh.",
  "distinction": "Khi đo khả năng chịu tải của cầu, ta đang xét mặt khác."
 },
 {
  "names": [
   "Ý thức khoa học"
  ],
  "meaning": "Cách con người tìm hiểu và giải thích hiện thực bằng tri thức có hệ thống, có căn cứ và có thể kiểm tra.",
  "example": "Nam đặt giả thuyết về độ võng của cầu rồi đo để kiểm tra.",
  "distinction": "Cùng một cây cầu có thể được nhìn từ góc độ khoa học hoặc thẩm mỹ."
 },
 {
  "names": [
   "Lý luận nhận thức"
  ],
  "meaning": "Phần triết học nghiên cứu nguồn gốc, quá trình, các mức độ của việc biết và cách kiểm tra tri thức.",
  "example": "Từ cảm nhận khăn còn ướt đến việc giải thích cách phơi và thử nghiệm là một quá trình nhận thức.",
  "distinction": "Cụm này cùng lĩnh vực với thuật ngữ “nhận thức luận”."
 },
 {
  "names": [
   "Không gian"
  ],
  "meaning": "Hình thức tồn tại của vật chất xét theo vị trí, kích thước, khoảng cách và sự cùng tồn tại của các vật.",
  "example": "Nói ghế cách bàn hai mét là nói về một quan hệ không gian.",
  "distinction": "Khi hỏi việc nào trước, việc nào sau, ta đang xét thời gian."
 },
 {
  "names": [
   "Thời gian"
  ],
  "meaning": "Hình thức tồn tại của vật chất vận động xét theo độ dài diễn biến và trình tự trước, sau.",
  "example": "Việc hạt nảy mầm mất vài ngày thể hiện một quan hệ thời gian.",
  "distinction": "Chỉ biết A xảy ra trước B chưa kết luận A là nguyên nhân của B."
 },
 {
  "names": [
   "Thiết chế chính trị"
  ],
  "meaning": "Các tổ chức và quy tắc qua đó quyền lực chính trị được tổ chức và thực hiện.",
  "example": "Nhà nước cùng những cơ quan thực hiện quyền lực công là ví dụ điển hình.",
  "distinction": "Hãy xem đề đang nói về bộ máy quyền lực hay quan hệ kinh tế mà bộ máy tác động tới."
 },
 {
  "names": [
   "Động lực"
  ],
  "meaning": "Điều thúc đẩy một quá trình vận động hoặc phát triển.",
  "example": "Khăn mãi không khô khiến bạn đi tìm và thử cách phơi mới. Nhu cầu ấy thúc đẩy việc tìm hiểu.",
  "distinction": "Khi hỏi điều gì xác nhận dự đoán đúng, đề đang hỏi tiêu chuẩn kiểm tra, không còn hỏi điều đã thúc đẩy bạn."
 },
 {
  "names": [
   "Thống nhất giữa lý luận và thực tiễn",
   "thống nhất lý luận với thực tiễn"
  ],
  "meaning": "Học cách giải thích từ hoạt động thực tế, dùng cách giải thích ấy hướng dẫn hành động rồi kiểm tra, điều chỉnh nó qua kết quả.",
  "example": "Bạn rút ra cách tưới, áp dụng cho một luống rồi sửa lại nếu kết quả chưa phù hợp.",
  "distinction": "Học thuộc công thức mà bỏ qua điều kiện áp dụng là một kiểu tách lý luận khỏi thực tiễn."
 },
 {
  "names": [
   "Vấn đề cơ bản của triết học",
   "vấn đề cơ bản lớn của mọi triết học"
  ],
  "meaning": "Theo Ph. Ăngghen, vấn đề cơ bản lớn của mọi triết học, đặc biệt là của triết học hiện đại, là vấn đề quan hệ giữa tư duy và tồn tại (giữa ý thức và vật chất), gồm hai mặt: cái nào có trước, quyết định cái nào (bản thể luận) và con người có khả năng nhận thức được thế giới hay không (nhận thức luận).",
  "example": "Cách trả lời mặt thứ nhất phân định chủ nghĩa duy vật và chủ nghĩa duy tâm, còn cách trả lời mặt thứ hai phân định thuyết khả tri và thuyết bất khả tri.",
  "distinction": "Lưu ý quy ước trích dẫn kinh điển trên BK-LMS: Ph. Ăngghen viết theo đúng trật tự “mối quan hệ giữa tư duy với tồn tại”."
 },
 {
  "names": [
   "Thế giới quan huyền thoại",
   "huyền thoại"
  ],
  "meaning": "Hình thức thế giới quan cổ sơ nhất của nhân loại thời nguyên thủy, trong đó các yếu tố tri thức, cảm xúc, tín ngưỡng và trí tưởng tượng hòa quyện vào nhau qua các truyện thần thoại để giải thích nguồn gốc vũ trụ và vạn vật.",
  "example": "Truyện Thần Trụ Trời hay Nữ Oa vá trời dùng hình tượng nhân cách hóa các lực lượng tự nhiên để lý giải trời đất.",
  "distinction": "Trong lịch sử phát triển tư duy, ba hình thức thế giới quan tiêu biểu lần lượt là thế giới quan huyền thoại (dựa vào hư cấu cảm tính), thế giới quan tôn giáo (dựa chủ yếu vào đức tin siêu nhiên) và thế giới quan triết học (dựa vào hệ thống khái niệm, phạm trù lý luận)."
 },
 {
  "names": [
   "Thế giới quan tôn giáo"
  ],
  "meaning": "Hình thức thế giới quan lấy niềm tin tôn giáo vào các lực lượng siêu nhiên, thần thánh làm nền tảng chủ yếu để giải thích nguồn gốc thế giới và định hướng đời sống tinh thần của tín đồ.",
  "example": "Quan niệm cho rằng Chúa Trời sáng tạo ra muôn loài trong sáu ngày đặt đức tin cao hơn sự kiểm chứng thực nghiệm.",
  "distinction": "Khác với thế giới quan triết học diễn đạt bằng hệ thống khái niệm và lập luận lôgic có thể tranh biện, thế giới quan tôn giáo đặt niềm tin lên trên lý tính khoa học."
 },
 {
  "names": [
   "Phép biện chứng duy vật"
  ],
  "meaning": "Học thuyết khoa học về mối liên hệ phổ biến và về sự phát triển dưới hình thức hoàn bị nhất do C. Mác và Ph. Ăngghen sáng lập, V.I. Lênin phát triển trên nền tảng thế giới quan duy vật; cấu trúc gồm 2 nguyên lý cơ bản, 3 quy luật cơ bản và 6 cặp phạm trù.",
  "example": "Khi phân tích sự phát triển của một nền kinh tế từ các mâu thuẫn khách quan trong sản xuất, ta đang vận dụng phép biện chứng duy vật.",
  "distinction": "Trong ba quy luật cơ bản của phép biện chứng duy vật, quy luật thống nhất và đấu tranh của các mặt đối lập (quy luật mâu thuẫn) giữ vị trí là “hạt nhân” của phép biện chứng."
 },
 {
  "names": [
   "Phép biện chứng duy tâm",
   "biện chứng duy tâm",
   "duy tâm biện chứng",
   "chủ nghĩa duy tâm biện chứng"
  ],
  "meaning": "Hình thức thứ hai trong lịch sử phép biện chứng (đỉnh cao là triết học cổ điển Đức từ Cantơ đến Hêghen), đã trình bày hệ thống các quy luật và phạm trù của sự phát triển nhưng lại đặt trên nền tảng duy tâm khi coi biện chứng của “ý niệm tuyệt đối” sinh ra biện chứng của giới tự nhiên.",
  "example": "Hêghen phát hiện quy luật lượng – chất và mâu thuẫn rất sâu sắc, nhưng ông lại cho rằng đó là sự tự tha hóa của tinh thần tuyệt đối.",
  "distinction": "C. Mác và Ph. Ăngghen đã cải tạo có phê phán triết học Hêghen bằng cách gạt bỏ cái vỏ thần bí duy tâm để giữ lại “hạt nhân hợp lý” là phép biện chứng."
 },
 {
  "names": [
   "Phép biện chứng tự phát",
   "biện chứng tự phát",
   "biện chứng chất phác"
  ],
  "meaning": "Hình thức đầu tiên của phép biện chứng thời cổ đại ở cả phương Đông (thuyết Âm dương – Ngũ hành, Phật giáo) và phương Tây (Hêraclít), nhìn thấy vạn vật trong sự biến hóa và liên hệ nhưng mới dựa vào trực quan cảm tính chứ chưa được chứng minh bằng khoa học thực nghiệm hiện đại.",
  "example": "Hêraclít dùng hình ảnh “không ai tắm hai lần trên một dòng sông” để diễn tả trực quan rằng vạn vật luôn trôi chảy, biến đổi.",
  "distinction": "Phép biện chứng cổ đại đúng về bức tranh tổng thể nhưng thiếu sự phân tích chi tiết từng bộ phận của khoa học tự nhiên cận – hiện đại."
 },
 {
  "names": [
   "Chủ nghĩa duy vật siêu hình",
   "duy vật siêu hình",
   "chủ nghĩa duy vật máy móc",
   "duy vật máy móc"
  ],
  "meaning": "Hình thức thứ hai của chủ nghĩa duy vật phát triển mạnh ở Tây Âu thế kỷ XVII–XVIII dưới ảnh hưởng của cơ học cổ điển Newton; khẳng định thế giới vật chất tồn tại khách quan nhưng lại nhìn thế giới như một cỗ máy khổng lồ mà các bộ phận tách rời, tĩnh tại, đồng nhất vật chất với khối lượng và quy mọi vận động về dịch chuyển cơ học.",
  "example": "Quan niệm coi con người và sinh vật chỉ là những cỗ máy phức tạp hoạt động thuần túy theo quy luật đòn bẩy cơ học.",
  "distinction": "Tuy góp phần lớn chống thần học trung cổ, chủ nghĩa duy vật siêu hình tỏ ra bất lực trước các phát minh khoa học cuối thế kỷ XIX – đầu thế kỷ XX và thường rơi vào duy tâm khi giải thích lịch sử xã hội."
 },
 {
  "names": [
   "Chủ nghĩa duy vật tầm thường",
   "duy vật tầm thường"
  ],
  "meaning": "Trào lưu xuyên tạc chủ nghĩa duy vật theo lối thô thiển ở giữa thế kỷ XIX (như Moleschott, Büchner, Vogt), đồng nhất hoàn toàn ý thức với vật chất khi cho rằng “óc tiết ra tư tưởng giống như gan tiết ra mật”, hoặc trong lĩnh vực xã hội thì quy giản mọi hiện tượng lịch sử duy nhất vào nhân tố kinh tế.",
  "example": "Cho rằng suy nghĩ chỉ là một chất dịch vật lý do não bộ bài tiết ra là sai lầm của chủ nghĩa duy vật tầm thường về ý thức.",
  "distinction": "Chủ nghĩa duy vật biện chứng khẳng định ý thức là hình ảnh chủ quan phản ánh thế giới khách quan chứ tuyệt nhiên không phải là một dạng vật chất cụ thể."
 },
 {
  "names": [
   "Chủ nghĩa chiết trung",
   "chiết trung",
   "thuyết chiết trung"
  ],
  "meaning": "Sai lầm về phương pháp luận khi lắp ghép một cách vô nguyên tắc, cơ học các mặt, các quan điểm trái ngược nhau hoặc cào bằng mọi mối liên hệ như nhau mà không chỉ ra được đâu là mặt bản chất, mối liên hệ cơ bản và chủ yếu.",
  "example": "Khi phân tích nguyên nhân doanh nghiệp thua lỗ, người viết liệt kê mười yếu tố ngang hàng nhau mà không xác định khâu nào quyết định để xử lý trước.",
  "distinction": "Cần phân biệt rạch ròi: chiết trung là bình quân chủ nghĩa, cào bằng các mặt không có trọng tâm; còn ngụy biện là cố ý đánh tráo mặt thứ yếu, ngẫu nhiên thành mặt cơ bản, bản chất."
 },
 {
  "names": [
   "Thuật ngụy biện",
   "ngụy biện",
   "chủ nghĩa ngụy biện"
  ],
  "meaning": "Sai lầm (thường mang tính cố ý) về phương pháp luận khi lợi dụng tính linh hoạt của khái niệm hoặc lấy mối liên hệ thứ yếu, bề ngoài, ngẫu nhiên đánh tráo thành mối liên hệ cơ bản, bản chất nhằm biến sai thành đúng.",
  "example": "Lấy một sự cố cá biệt nhất thời của một thử nghiệm mới để quy kết rằng bản chất toàn bộ công nghệ mới là sai lầm.",
  "distinction": "Cả chiết trung lẫn ngụy biện đều vi phạm nguyên tắc toàn diện và nguyên tắc lịch sử – cụ thể, nhưng ngụy biện nguy hiểm ở thủ thuật đánh tráo vị trí giữa cái cơ bản và cái không cơ bản."
 },
 {
  "names": [
   "Giả tượng",
   "hiện tượng giả"
  ],
  "meaning": "Một dạng hiện tượng đặc biệt phản ánh xuyên tạc, thậm chí ngược chiều với bản chất thực sự của sự vật do sự khúc xạ của các điều kiện khách quan trung gian.",
  "example": "Nhìn từ mặt đất thấy Mặt Trời mọc ở đằng Đông và lặn ở đằng Tây khiến trực quan cảm tính tưởng Mặt Trời quay quanh Trái Đất, hoặc chiếc đũa thẳng nhúng vào cốc nước trông như bị gãy khúc.",
  "distinction": "Dù biểu hiện ngược chiều, giả tượng vẫn là một hiện tượng khách quan do bản chất kết hợp với điều kiện cụ thể sinh ra chứ không phải ảo giác chủ quan bịa đặt, vì vậy khoa học mới cần đi từ hiện tượng vào bản chất."
 },
 {
  "names": [
   "Tả khuynh",
   "bệnh tả khuynh",
   "chủ quan duy ý chí",
   "nôn nóng đốt cháy giai đoạn"
  ],
  "meaning": "Khuynh hướng sai lầm nôn nóng, chủ quan duy ý chí, bất chấp quy luật khách quan khi muốn thực hiện ngay bước nhảy thay đổi về chất trong khi chưa tích lũy đủ về lượng và điều kiện chưa chín muồi.",
  "example": "Khi lực lượng sản xuất còn nhỏ lẻ, thủ công mà vội vã xóa bỏ ngay các thành phần kinh tế để áp đặt quy mô công hữu hóa ồ ạt là biểu hiện tả khuynh.",
  "distinction": "Trong quy luật lượng – chất, tả khuynh tuyệt đối hóa bước nhảy và coi nhẹ tích lũy lượng, đối lập trực tiếp với hữu khuynh là bảo thủ, trì trệ không dám thực hiện bước nhảy."
 },
 {
  "names": [
   "Hữu khuynh",
   "bệnh hữu khuynh",
   "bảo thủ trì trệ"
  ],
  "meaning": "Khuynh hướng sai lầm bảo thủ, trì trệ, ngại đổi mới, chỉ co cụm trong sự biến đổi tuần tự về lượng mà không dám thực hiện bước nhảy căn bản về chất ngay cả khi lượng đã tích lũy đạt tới điểm nút và điều kiện khách quan đã chín muồi.",
  "example": "Quy trình quản lý cũ đã bộc lộ khủng hoảng toàn diện và điều kiện chuyển đổi số đã sẵn sàng, nhưng lãnh đạo vẫn chần chừ chỉ sửa vặt từng giấy tờ lẻ tẻ.",
  "distinction": "Vận dụng đúng quy luật lượng – chất đòi hỏi phải chống đồng thời cả bệnh tả khuynh (nôn nóng) lẫn bệnh hữu khuynh (bảo thủ, trì trệ)."
 },
 {
  "names": [
   "Bệnh kinh nghiệm",
   "chủ nghĩa kinh nghiệm"
  ],
  "meaning": "Khuynh hướng sai lầm tuyệt đối hóa kinh nghiệm thực tiễn trực tiếp, cục bộ, coi thường hoặc hạ thấp vai trò chỉ đạo của lý luận khoa học khái quát, dẫn tới hành động vụn vặt, thiếu tầm nhìn xa.",
  "example": "Người quản lý chỉ dựa vào thói quen làm ăn cũ ở quy mô gia đình để điều hành một tập đoàn công nghiệp hiện đại mà từ chối học lý luận quản trị.",
  "distinction": "Cả bệnh kinh nghiệm lẫn bệnh giáo điều đều vi phạm nguyên tắc thống nhất giữa lý luận và thực tiễn từ hai phía ngược nhau."
 },
 {
  "names": [
   "Bệnh giáo điều",
   "chủ nghĩa giáo điều",
   "giáo điều"
  ],
  "meaning": "Khuynh hướng sai lầm tuyệt đối hóa lý luận sách vở, áp dụng rập khuôn, máy móc các công thức, nguyên lý chung hoặc mô hình nước ngoài mà không tính đến điều kiện lịch sử – cụ thể của thực tiễn.",
  "example": "Sao chép nguyên xi mô hình công nghiệp hóa của một quốc gia khác vào địa phương mình mà bỏ qua đặc điểm tài nguyên, trình độ lao động thực tế.",
  "distinction": "Nếu bệnh kinh nghiệm là coi thường lý luận, thì bệnh giáo điều là tách rời lý luận khỏi thực tiễn sinh động và vi phạm nguyên tắc lịch sử – cụ thể."
 },
 {
  "names": [
   "Ngôn ngữ"
  ],
  "meaning": "Hệ thống tín hiệu vật chất mang nội dung ý thức (được C. Mác gọi là “cái vỏ vật chất của tư duy”, là hiện thực trực tiếp của tư tưởng); ra đời cùng với lao động và hợp thành hai nhân tố của nguồn gốc xã hội quyết định trực tiếp sự hình thành ý thức con người.",
  "example": "Nhờ ngôn ngữ, con người khái quát hóa thành khái niệm, trao đổi tư tưởng trong lao động tập thể và lưu truyền tri thức từ thế hệ này sang thế hệ khác.",
  "distinction": "Nếu đề hỏi cả hai yếu tố thuộc nguồn gốc xã hội của ý thức thì chọn “lao động và ngôn ngữ”; còn nếu hỏi yếu tố quan trọng nhất, quyết định nhất giữa chúng thì chọn “lao động”."
 },
 {
  "names": [
   "Chân lý tuyệt đối",
   "tính tuyệt đối của chân lý"
  ],
  "meaning": "Tri thức phản ánh đúng đắn, đầy đủ và toàn diện hiện thực khách quan ở một khía cạnh xác định hoặc trên tiến trình phát triển vô tận của nhận thức nhân loại.",
  "example": "Nhận định “C. Mác sinh ngày 5 tháng 5 năm 1818” hoặc sự tổng hợp vô hạn các tri thức đúng đắn ngày càng tiến sát toàn bộ thế giới khách quan.",
  "distinction": "Theo V.I. Lênin, chân lý tuyệt đối không tách rời mà chính là tổng số vô hạn của các chân lý tương đối; mỗi chân lý tương đối đều chứa đựng những hạt nhân của chân lý tuyệt đối."
 },
 {
  "names": [
   "Chân lý tương đối",
   "tính tương đối của chân lý",
   "tính cụ thể của chân lý"
  ],
  "meaning": "Tri thức phản ánh đúng hiện thực khách quan nhưng chưa hoàn toàn đầy đủ, còn bị giới hạn bởi trình độ, phương tiện nhận thức và điều kiện lịch sử nhất định nên cần tiếp tục được bổ sung, chính xác hóa.",
  "example": "Cơ học cổ điển Newton phản ánh đúng chuyển động vĩ mô ở vận tốc nhỏ, nhưng khi tiến vào vận tốc gần ánh sáng thì được bổ sung bởi cơ học tương đối tính.",
  "distinction": "Tính tương đối của chân lý nói về giới hạn mức độ đầy đủ của tri thức chứ tuyệt đối không có nghĩa là “ai nghĩ sao cũng đúng”; còn tính cụ thể khẳng định không có chân lý trừu tượng tách rời điều kiện không gian, thời gian xác định."
 },
 {
  "names": [
   "Quan điểm phát triển",
   "nguyên lý về sự phát triển"
  ],
  "meaning": "Nguyên tắc phương pháp luận rút ra từ nguyên lý về sự phát triển, yêu cầu khi xem xét sự vật phải đặt nó trong khuynh hướng vận động đi lên từ thấp đến cao, phát hiện và ủng hộ cái mới hợp quy luật, biết tính đến tính quanh co phức tạp của quá trình và kế thừa có chọn lọc cái cũ.",
  "example": "Đánh giá một công nghệ xanh mới ra đời không chỉ nhìn chi phí ban đầu còn cao mà phải thấy xu hướng tất yếu thay thế công nghệ gây ô nhiễm.",
  "distinction": "Quan điểm phát triển đòi hỏi phải khắc phục tư tưởng bảo thủ, định kiến, trì trệ cũng như lối nhìn giản đơn coi phát triển là đường thẳng tắp không có bước thụt lùi tạm thời."
 },
 {
  "names": [
   "Mâu thuẫn bên trong",
   "mâu thuẫn nội tại"
  ],
  "meaning": "Sự tác động qua lại giữa các mặt, các khuynh hướng đối lập nằm ngay trong bản thân sự vật, hiện tượng đang xét; giữ vai trò là nguồn gốc trực tiếp và quyết định sự tự vận động, phát triển của sự vật.",
  "example": "Trong một nền kinh tế quốc dân, mâu thuẫn giữa lực lượng sản xuất và quan hệ sản xuất của chính nền kinh tế đó là mâu thuẫn bên trong.",
  "distinction": "Việc phân định bên trong hay bên ngoài phụ thuộc vào phạm vi chỉnh thể đang xét: mâu thuẫn giữa hai phòng ban là bên trong công ty nhưng lại là bên ngoài nếu chỉ xét riêng một phòng ban."
 },
 {
  "names": [
   "Mâu thuẫn bên ngoài"
  ],
  "meaning": "Mâu thuẫn diễn ra trong mối liên hệ giữa sự vật đang xét với các sự vật, hiện tượng khác ở ngoài ranh giới của chỉnh thể đó.",
  "example": "Cạnh tranh giữa doanh nghiệp A với doanh nghiệp B trên thị trường là mâu thuẫn bên ngoài khi đối tượng đang phân tích là nội bộ doanh nghiệp A.",
  "distinction": "Mâu thuẫn bên ngoài có ảnh hưởng quan trọng đến tốc độ và hình thức phát triển, song nó luôn phải thông qua việc tác động vào mâu thuẫn bên trong mới phát huy được vai trò."
 },
 {
  "names": [
   "Mâu thuẫn thứ yếu"
  ],
  "meaning": "Những mâu thuẫn không đóng vai trò chi phối ở giai đoạn hiện tại mà chịu sự quy định, chi phối bởi mâu thuẫn chủ yếu trong giai đoạn đó.",
  "example": "Khi mặt trận chống dịch khẩn cấp là mâu thuẫn chủ yếu, các bất đồng nhỏ về hình thức trang trí công sở chỉ là mâu thuẫn thứ yếu.",
  "distinction": "Ranh giới giữa mâu thuẫn chủ yếu và thứ yếu mang tính tương đối theo từng giai đoạn lịch sử cụ thể."
 },
 {
  "names": [
   "Mâu thuẫn không đối kháng",
   "không đối kháng"
  ],
  "meaning": "Loại mâu thuẫn đặc thù của đời sống xã hội diễn ra giữa các giai cấp, tầng lớp, tập đoàn người mà lợi ích căn bản, lâu dài thống nhất với nhau, chỉ khác biệt về lợi ích cục bộ, tạm thời.",
  "example": "Sự khác biệt lợi ích trước mắt giữa công nhân, nông dân và đội ngũ trí thức trong khối liên minh xây dựng đất nước là mâu thuẫn không đối kháng.",
  "distinction": "Nếu mâu thuẫn đối kháng (như giữa vô sản và tư sản) phải giải quyết bằng đấu tranh giai cấp và cách mạng xã hội, thì mâu thuẫn không đối kháng được giải quyết bằng giáo dục, thuyết phục và điều hòa lợi ích."
 },
 {
  "names": [
   "Bước nhảy toàn bộ"
  ],
  "meaning": "Hình thức bước nhảy xét theo quy mô (phạm vi), làm thay đổi về chất của tất cả các mặt, các bộ phận, các yếu tố cấu thành nên toàn bộ sự vật, hiện tượng.",
  "example": "Một cuộc cách mạng xã hội triệt để làm thay đổi căn bản chế độ chính trị, kinh tế, văn hóa của cả quốc gia để chuyển sang hình thái kinh tế – xã hội mới.",
  "distinction": "Khi làm bài, cần tách hai tiêu chí độc lập: toàn bộ hay cục bộ là xét theo phạm vi biến đổi; còn tức thời hay dần dần là xét theo nhịp độ thời gian."
 },
 {
  "names": [
   "Bước nhảy cục bộ"
  ],
  "meaning": "Hình thức bước nhảy xét theo quy mô (phạm vi), chỉ làm thay đổi về chất của từng mặt, từng yếu tố hoặc từng bộ phận riêng lẻ trong khi bản chất toàn thể sự vật chưa đổi hoàn toàn.",
  "example": "Nhà máy tự động hóa hoàn toàn khâu đóng gói trong khi các phân xưởng sản xuất khác vẫn vận hành theo công nghệ cũ.",
  "distinction": "Nhiều bước nhảy cục bộ tích lũy dần ở các bộ phận sẽ chuẩn bị tiền đề dẫn tới bước nhảy toàn bộ của cả chỉnh thể."
 },
 {
  "names": [
   "Bước nhảy tức thời",
   "bước nhảy đột biến"
  ],
  "meaning": "Hình thức bước nhảy xét theo thời gian, làm thay đổi căn bản chất của sự vật diễn ra rất nhanh chóng tại một thời điểm xác định khi điều kiện hội tụ.",
  "example": "Phản ứng nổ hóa học hoặc sự bùng nổ giành chính quyền nhanh gọn trong Cách mạng Tháng Tám năm 1945.",
  "distinction": "Dù quá trình chuyển chất diễn ra nhanh (tức thời), nó vẫn là kết quả tất yếu của cả một quá trình tích lũy lượng lâu dài trước đó."
 },
 {
  "names": [
   "Bước nhảy dần dần"
  ],
  "meaning": "Hình thức bước nhảy xét theo thời gian, trong đó quá trình chuyển hóa từ chất cũ sang chất mới diễn ra trong thời gian dài thông qua hàng loạt mắt khâu chuyển tiếp, loại bỏ dần yếu tố chất cũ và tích lũy dần yếu tố chất mới.",
  "example": "Quá trình tiến hóa từ vượn cổ thành người hoặc thời kỳ quá độ lâu dài xây dựng chủ nghĩa xã hội.",
  "distinction": "Cần tránh nhầm lẫn bước nhảy dần dần (đã là quá trình đổi chất qua nhiều khâu trung gian) với sự tích lũy dần về lượng khi còn nằm nguyên trong độ cũ."
 },
 {
  "names": [
   "Phủ định sạch trơn",
   "phủ định siêu hình"
  ],
  "meaning": "Cách phủ định cực đoan theo lối siêu hình hoặc hư vô chủ nghĩa: xóa bỏ hoàn toàn cái cũ từ bên ngoài, bác bỏ mọi thành tựu và yếu tố tích cực của giai đoạn trước nên triệt tiêu tiền đề phát triển tiếp theo.",
  "example": "Đập bỏ toàn bộ di sản văn hóa truyền thống thay vì gạt bỏ hủ tục lạc hậu và giữ gìn các giá trị nhân văn tốt đẹp.",
  "distinction": "Phủ định biện chứng bác bỏ cả thái độ phủ định sạch trơn lẫn thái độ kế thừa nguyên xi không phê phán."
 },
 {
  "names": [
   "Thị tộc"
  ],
  "meaning": "Hình thức cộng đồng người sớm nhất trong lịch sử xã hội loài người thời công xã nguyên thủy, gắn kết với nhau trên cơ sở quan hệ huyết thống, cùng lao động chung và hưởng thụ bình đẳng.",
  "example": "Các thành viên trong cùng thị tộc có chung tổ tiên, tiếng nói và tập quán sinh hoạt sơ khai trước khi xã hội phân chia giai cấp.",
  "distinction": "Trình tự phát triển lịch sử của bốn hình thức cộng đồng người từ thấp đến cao là: thị tộc → bộ lạc → bộ tộc → dân tộc."
 },
 {
  "names": [
   "Bộ lạc"
  ],
  "meaning": "Hình thức cộng đồng người thời nguyên thủy được hình thành từ sự liên kết của nhiều thị tộc có quan hệ huyết thống hoặc hôn nhân gần gũi, cùng cư trú trên một vùng lãnh thổ nhất định.",
  "example": "Nhiều thị tộc sống ven lưu vực sông liên kết thành một bộ lạc có hội đồng tù trưởng nhưng chưa có bộ máy nhà nước cưỡng chế.",
  "distinction": "Đừng nhầm bộ lạc (liên minh các thị tộc trong xã hội nguyên thủy chưa có giai cấp) với bộ tộc (hình thành khi xã hội đã phân chia giai cấp và có nhà nước)."
 },
 {
  "names": [
   "Giai cấp cơ bản",
   "giai cấp không cơ bản",
   "tầng lớp trung gian"
  ],
  "meaning": "Những giai cấp gắn liền trực tiếp với phương thức sản xuất thống trị của một hình thái kinh tế – xã hội nhất định (như chủ nô – nô lệ, địa chủ – nông dân, tư sản – vô sản); khác với giai cấp không cơ bản (gắn với phương thức sản xuất tàn dư hoặc mầm mống) và các tầng lớp xã hội trung gian (như đội ngũ trí thức).",
  "example": "Trong xã hội tư bản chủ nghĩa, tư sản và vô sản là hai giai cấp cơ bản vì họ gắn trực tiếp với phương thức sản xuất tư bản chủ nghĩa thống trị.",
  "distinction": "Tiêu chí xác định giai cấp cơ bản không phải là số lượng dân số đông hay ít, mà là sự gắn bó trực tiếp với phương thức sản xuất đang giữ vai trò thống trị."
 },
 {
  "names": [
   "Đấu tranh kinh tế"
  ],
  "meaning": "Một trong ba hình thức cơ bản của đấu tranh giai cấp của giai cấp vô sản (thường xuất hiện đầu tiên), hướng trực tiếp vào việc bảo vệ lợi ích kinh tế hằng ngày của công nhân như tăng lương, rút ngắn ngày làm và cải thiện điều kiện lao động.",
  "example": "Công nhân một nhà máy đình công yêu cầu chủ xưởng thanh toán đủ phụ cấp độc hại và giảm giờ tăng ca.",
  "distinction": "Đấu tranh kinh tế giúp tập hợp lực lượng công nhân nhưng chỉ hạn chế sự bóc lột chứ tự nó chưa thể xóa bỏ chế độ áp bức tư bản chủ nghĩa."
 },
 {
  "names": [
   "Đấu tranh chính trị"
  ],
  "meaning": "Hình thức đấu tranh cao nhất và có ý nghĩa quyết định nhất trong ba hình thức đấu tranh giai cấp của giai cấp vô sản, hướng trực tiếp vào mục tiêu đập tan bộ máy nhà nước của giai cấp bóc lột, giành chính quyền và thiết lập nền chuyên chính mới.",
  "example": "Dưới sự lãnh đạo của chính đảng cách mạng, giai cấp công nhân cùng nhân dân lao động tổng khởi nghĩa giành chính quyền nhà nước.",
  "distinction": "Sở dĩ đấu tranh chính trị là hình thức cao nhất vì vấn đề cơ bản của mọi cuộc cách mạng xã hội là vấn đề chính quyền nhà nước."
 },
 {
  "names": [
   "Đấu tranh tư tưởng",
   "đấu tranh lý luận"
  ],
  "meaning": "Một trong ba hình thức cơ bản của đấu tranh giai cấp của giai cấp vô sản nhằm đập tan hệ tư tưởng của giai cấp thống trị bóc lột, khắc phục ảnh hưởng tư tưởng sai lầm, đồng thời vũ trang lý luận khoa học cách mạng (chủ nghĩa Mác – Lênin) cho phong trào công nhân.",
  "example": "Truyền bá lý luận Mác – Lênin vào phong trào công nhân để chuyển phong trào từ “tự phát” sang trình độ giác ngộ “tự giác”.",
  "distinction": "Ba hình thức đấu tranh kinh tế, chính trị và tư tưởng có quan hệ mật thiết, hỗ trợ lẫn nhau nhưng giữ vị trí khác nhau đối với mục tiêu giải phóng giai cấp."
 },
 {
  "names": [
   "Chuyên chính vô sản",
   "nhà nước vô sản",
   "nhà nước xã hội chủ nghĩa"
  ],
  "meaning": "Kiểu nhà nước mới trong thời kỳ quá độ lên chủ nghĩa xã hội mang bản chất của giai cấp công nhân, đại biểu cho lợi ích của nhân dân lao động; được V.I. Lênin gọi là “nửa nhà nước” vì chức năng tổ chức xây dựng xã hội mới chiếm ưu thế và nhà nước sẽ tự tiêu vong khi cơ sở giai cấp đối kháng hoàn toàn mất đi.",
  "example": "Nhà nước pháp quyền xã hội chủ nghĩa bảo đảm quyền làm chủ của nhân dân và tổ chức phát triển kinh tế, văn hóa, an sinh xã hội.",
  "distinction": "Trong lịch sử từng tồn tại bốn kiểu nhà nước kế tiếp nhau là: nhà nước chủ nô quý tộc, nhà nước phong kiến, nhà nước tư sản và nhà nước vô sản (nhà nước kiểu mới không còn là công cụ của thiểu số bóc lột đa số)."
 },
 {
  "names": [
   "Chức năng thống trị chính trị",
   "chức năng giai cấp"
  ],
  "meaning": "Chức năng thể hiện trực tiếp bản chất giai cấp của nhà nước (xét theo tính chất quyền lực), trong đó nhà nước sử dụng sức mạnh cưỡng chế và pháp luật để duy trì địa vị thống trị, bảo vệ lợi ích của giai cấp cầm quyền và trấn áp các lực lượng chống đối.",
  "example": "Nhà nước tư sản dùng bộ máy pháp luật và cảnh sát để bảo vệ chế độ sở hữu tư nhân tư bản chủ nghĩa.",
  "distinction": "Trong các nhà nước bóc lột, chức năng thống trị chính trị giữ vai trò quyết định và chi phối chức năng xã hội; còn chức năng xã hội là điều kiện để duy trì sự thống trị ấy."
 },
 {
  "names": [
   "Chức năng xã hội",
   "chức năng xã hội của nhà nước"
  ],
  "meaning": "Chức năng của nhà nước (xét theo tính chất quyền lực) nhằm quản lý những công việc chung vì sự tồn tại và vận hành bình thường của cộng đồng xã hội như trị thủy, giao thông, y tế, giáo dục, bảo vệ môi trường.",
  "example": "Nhà nước tổ chức hệ thống đê điều chống lũ lụt và tiêm chủng phòng dịch cho cư dân trên toàn lãnh thổ.",
  "distinction": "Khi phân loại chức năng nhà nước, hãy nhìn tiêu chí: thống trị chính trị và chức năng xã hội là phân theo tính chất quyền lực; còn đối nội và đối ngoại là phân theo phạm vi tác động."
 },
 {
  "names": [
   "Chức năng đối nội",
   "chức năng đối ngoại"
  ],
  "meaning": "Hai chức năng của nhà nước phân loại theo phạm vi tác động của quyền lực: đối nội là quản lý kinh tế, chính trị, văn hóa, trật tự xã hội trong phạm vi lãnh thổ quốc gia (giữ vai trò quyết định); còn đối ngoại là bảo vệ chủ quyền lãnh thổ và thiết lập quan hệ ngoại giao, hợp tác quốc tế.",
  "example": "Ban hành chính sách an sinh trong nước thuộc chức năng đối nội, trong khi ký kết hiệp định thương mại và hợp tác văn hóa với nước láng giềng thuộc chức năng đối ngoại.",
  "distinction": "Chức năng đối nội quy định tính chất và phương hướng của chức năng đối ngoại, ngược lại kết quả đối ngoại tác động mạnh trở lại việc thực hiện chức năng đối nội."
 },
 {
  "names": [
   "Tình thế cách mạng",
   "thời cơ cách mạng",
   "đảo chính",
   "tiến hóa xã hội",
   "tiến bộ xã hội"
  ],
  "meaning": "Tình thế cách mạng là sự chín muồi của mâu thuẫn xã hội khách quan (giai cấp thống trị không thể cai trị như cũ, quần chúng bị đẩy vào cảnh khốn cùng và tính tích cực quần chúng dâng cao); khi tình thế khách quan ấy kết hợp với sự chín muồi của nhân tố chủ quan (đảng lãnh đạo, tổ chức lực lượng) thì tạo thành thời cơ cách mạng để nổ ra cách mạng xã hội.",
  "example": "Tháng 8/1945 tại Việt Nam, phát xít Nhật đầu hàng Đồng minh tạo tình thế khách quan thuận lợi kết hợp với sự chuẩn bị chu đáo của Đảng tạo thành thời cơ ngàn năm có một.",
  "distinction": "Cần phân biệt cách mạng xã hội (thay thế cả hình thái kinh tế – xã hội có quần chúng tham gia) với tiến hóa xã hội (biến đổi tuần tự), cải cách (đổi mới từng bộ phận) và đảo chính (thủ đoạn tranh giành quyền lực của một nhóm nhỏ không làm thay đổi bản chất chế độ)."
 },
 {
  "names": [
   "Ý thức lý luận",
   "ý thức xã hội lý luận"
  ],
  "meaning": "Những tư tưởng, quan điểm đã được tổng kết, hệ thống hóa và khái quát hóa thành các học thuyết xã hội dưới dạng khái niệm, phạm trù, quy luật; có khả năng phản ánh hiện thực khách quan một cách bản chất, sâu sắc và toàn diện hơn ý thức thông thường.",
  "example": "Học thuyết kinh tế và triết học của C. Mác khái quát bản chất phương thức sản xuất tư bản chủ nghĩa thuộc trình độ ý thức lý luận khoa học.",
  "distinction": "Xét theo trình độ phản ánh thì ý thức xã hội chia thành ý thức thông thường và ý thức lý luận; trong đó hạt nhân cao nhất của ý thức lý luận gắn với lợi ích giai cấp là hệ tư tưởng."
 },
 {
  "names": [
   "Ý thức chính trị"
  ],
  "meaning": "Hình thái ý thức xã hội phản ánh các mối quan hệ kinh tế và lợi ích giữa các giai cấp, các dân tộc, các quốc gia cũng như thái độ của các giai cấp đối với quyền lực nhà nước; biểu hiện trực tiếp và tập trung nhất lợi ích kinh tế của giai cấp.",
  "example": "Cương lĩnh chính trị, đường lối đối nội – đối ngoại và hệ tư tưởng chính trị của giai cấp cầm quyền.",
  "distinction": "Trong bảy hình thái ý thức xã hội (chính trị, pháp quyền, đạo đức, khoa học, nghệ thuật/thẩm mỹ, tôn giáo, triết học), ý thức chính trị và ý thức pháp quyền phản ánh gần gũi, trực tiếp nhất cơ sở kinh tế và thường giữ vai trò chi phối các hình thái ý thức khác."
 },
 {
  "names": [
   "Ý thức tôn giáo",
   "ý thức nghệ thuật",
   "ý thức cá nhân"
  ],
  "meaning": "Ý thức tôn giáo phản ánh hư ảo sức mạnh của tự nhiên và xã hội thành các lực lượng siêu nhiên (gồm tâm lý tôn giáo và hệ tư tưởng tôn giáo); ý thức nghệ thuật (thẩm mỹ) phản ánh thế giới bằng hình tượng nghệ thuật sinh động; còn ý thức cá nhân là thế giới tinh thần riêng của từng con người cụ thể, vừa mang dấu ấn ý thức xã hội vừa có sắc thái tiểu sử độc đáo.",
  "example": "Một tác phẩm văn học phản ánh khát vọng công lý qua nhân vật điển hình thể hiện ý thức nghệ thuật của thời đại thông qua lăng kính sáng tạo cá nhân của nhà văn.",
  "distinction": "Ý thức xã hội và ý thức cá nhân tồn tại trong mối liên hệ hữu cơ như cái chung với cái riêng, tác động và thâm nhập vào nhau chứ không bao giờ đồng nhất hoàn toàn."
 }
];

const wordKey=s=>s.normalize("NFC").toLocaleLowerCase("vi").replace(/[\s–—-]+/g," ").trim();
const searchKey=s=>wordKey(s).normalize("NFD").replace(/\p{M}/gu,"").replace(/đ/g,"d");
const wordNames=new Map();
WORDS.forEach((word,i)=>word.names.forEach(n=>wordNames.set(wordKey(n),i)));
const wordPatterns=[...wordNames.keys()].sort((a,b)=>b.length-a.length).map(n=>n.replace(/[.*+?^${}()|[\]\\]/g,"\\$&").replace(/ /g,"[\\s–—-]+"));
const allTerms=new RegExp("(?<![\\p{L}\\p{N}])(?:"+wordPatterns.join("|")+")(?![\\p{L}\\p{N}])","giu");
const normalizedNames=WORDS.map(w=>w.names.map(searchKey));
const lowPriorityTerms=new Set([
 "Tồn tại","Tư duy","Sự vật","Thuộc tính","Quan hệ","Quy định","Khách quan","Chủ quan",
 "Chủ thể","Khách thể","Triết học","Lý luận","Tiền đề","Phát triển","Nhận thức","Lao động",
 "Kết quả","Khả năng","Nội dung","Hình thức","Cơ cấu","Chỉnh thể","Tri thức","Giác quan",
 "Chức năng","Nguồn gốc","Hình thái","Động lực","Quy luật","Khái niệm","Phạm trù","Nguyên lý"
]);
function wordPriority(i){
 const primary=WORDS[i].names[0];
 if(lowPriorityTerms.has(primary))return 2;
 return wordKey(primary).split(" ").length>=3?0:1;
}
const popup=document.querySelector("#word-dialog");
const lookupButton=document.querySelector("#open-words");
let nearby=[],wordTrail=[],returnFocus=null;
function recognizeWords(raw){
 const s=raw.normalize("NFC");
 return [...s.matchAll(allTerms)].filter(m=>{
  const before=s.slice(0,m.index).toLowerCase(),after=s.slice(m.index+m[0].length).toLowerCase(),k=wordKey(m[0]);
  if(k==="độ"&&(/(?:nhiệt|tốc|chế|mức|thái|trình|cao|góc|cường|phong|biên|toạ|tọa|kinh|tiến|vĩ|nồng|cấp|tuyệt|mật|tần|niên|quá|ấn|\d)\s+$/iu.test(before)||/^\s+(?:tin cậy|tuổi|trễ|bền|ẩm|dài|rộng|sâu|lệch|nhạy|phân giải|võng|bám|màu mỡ|chính xác|ổn định|cấp bách|lớn|cao|dày|mỏng|nóng|lạnh|sáng|tối|cứng|mềm|chín|mặn|chua|dốc|nghiêng|phức tạp|tập trung|phổ biến|đầy đủ|thích hợp|tự do|an toàn)(?![\p{L}\p{N}])/iu.test(after)))return false;
  if(k==="chất"&&(/(?:vật|thực|tính|bản|phẩm|dưỡng|hóa|hoá|thể|tạp|hợp|đơn|tinh|khoáng|hoạt|khí|địa|tư|tố)\s+$/iu.test(before)||/^\s+(?:lượng|ô nhiễm|hóa học|hoá học|béo|đạm|xơ|độc|thải|lỏng|rắn|khí|dinh dưỡng|xám|liệu|đốt|bào|kết dính|xúc tác|bán dẫn)(?![\p{L}\p{N}])/iu.test(after)))return false;
  if(k==="lượng"&&(/(?:khối|chất|năng|trọng|đại|sản|số|khả năng|thời|lực|ước|dung|hàm|lưu|trữ|liều|định|thương|cân)\s+$/iu.test(before)||/^\s+(?:tử|giác|từ|giá|thức|nước|mưa|người|nhiệt|cầu|cung|tiền|vốn|hàng|khí|điện)(?![\p{L}\p{N}])/iu.test(after)))return false;
  if((k==="tương đối"||k==="tính tương đối")&&/thuyết\s+$/iu.test(before))return false;
  if(k==="tư sản"&&/tiểu\s+$/iu.test(before))return false;
  if(k==="hiện thực"&&(/(?:đời sống|chủ nghĩa)\s+$/iu.test(before)||/^\s+(?:hóa|hoá|phê phán)(?![\p{L}\p{N}])/iu.test(after)))return false;
  if(k==="hình thức"&&(/(?:dân chủ|lôgic|logic|đồng nhất)\s+$/iu.test(before)||/^\s+(?:vận động|nhận thức|tư duy|cộng đồng|đấu tranh|nhà nước|sở hữu|phân phối|thế giới quan|tồn tại|sản xuất|phản ánh|quá độ|chính thể)(?![\p{L}\p{N}])/iu.test(after)))return false;
  if(k==="nội dung"&&/^\s+(?:chính|học phần|ôn tập|câu hỏi|bài giảng)(?![\p{L}\p{N}])/iu.test(after))return false;
  if(k==="ngôn ngữ"&&/^\s+(?:lập trình|ký hiệu|hình thể)(?![\p{L}\p{N}])/iu.test(after))return false;
  return true;
 }).map(m=>({i:wordNames.get(wordKey(m[0])),at:m.index,word:m[0]}));
}
function putWordLinks(container,cap){
 const walker=document.createTreeWalker(container,NodeFilter.SHOW_TEXT);
 const rawNodes=[];while(walker.nextNode())rawNodes.push(walker.currentNode);
 const entries=[],firstSeen=new Map();
 for(const node of rawNodes){
  if(node.parentElement.closest("a,button,input,label,select,option,summary,script,style,legend,h1,.badges,.tag,.tiny,.chapter,.eyebrow,details:not([open])"))continue;
  const value=node.nodeValue.normalize("NFC");
  const matches=recognizeWords(value);
  if(!matches.length)continue;
  entries.push({node,value,matches});
  for(const m of matches)if(!firstSeen.has(m.i))firstSeen.set(m.i,firstSeen.size);
 }
 if(!entries.length)return;
 const allowed=new Set([...firstSeen.keys()].sort((a,b)=>wordPriority(a)-wordPriority(b)||firstSeen.get(a)-firstSeen.get(b)).slice(0,cap));
 const used=new Set();
 for(const {node,value,matches} of entries){
  if(used.size>=allowed.size)break;
  const frag=document.createDocumentFragment();let last=0;
  for(const m of matches){
   if(!allowed.has(m.i)||used.has(m.i))continue;
   used.add(m.i);frag.append(value.slice(last,m.at));
   const b=document.createElement("button");b.type="button";b.className="word-link";b.dataset.word=m.i;b.textContent=m.word;b.title="Giải nghĩa “"+m.word+"”";frag.append(b);last=m.at+m.word.length;
  }
  if(last){frag.append(value.slice(last));node.replaceWith(frag)}
 }
}
function prepareWords(route){
 const exam=data.active?.mode==="exam";
 lookupButton.hidden=exam;
 if(popup.open)popup.close();
 if(exam)return;
 if(["lesson","intro","drill","quiz","results","syllabus","cheat"].includes(route)){
  putWordLinks(main,route==="intro"?4:12);
 }
}
function wordList(query=""){
 const k=searchKey(query);
 let indices=nearby;
 if(k){
  indices=normalizedNames.map((names,i)=>({i,rank:Math.min(...names.map(n=>n===k?0:n.startsWith(k)?1:n.includes(k)?2:3))})).filter(it=>it.rank<3).sort((a,b)=>a.rank-b.rank).map(it=>it.i);
 }
 const target=popup.querySelector("#word-results");
 target.replaceChildren();
 if(!indices.length){target.textContent=k?"Chưa thấy cụm này. Thử tìm một phần ngắn hơn, ví dụ “duy vật”.":"Gõ từ bạn đang vướng, ví dụ “khách quan”.";return}
 const head=document.createElement("p");head.className="sub";head.textContent=k?"Kết quả tìm kiếm":"Từ trong đoạn đang học";target.append(head);
 const limit=k?24:16;
 for(const i of indices.slice(0,limit)){
  const b=document.createElement("button");b.type="button";b.className="word-chip";b.dataset.lookup=i;b.textContent=WORDS[i].names[0];target.append(b);
 }
 if(indices.length>limit){const p=document.createElement("p");p.className="sub";p.textContent="Gõ thêm vài chữ để thu hẹp danh sách.";target.append(p)}
}
function showWord(i,remember=true){
 if(!WORDS[i])return;
 if(remember&&wordTrail.at(-1)!==i)wordTrail.push(i);
 const w=WORDS[i];
 popup.querySelector("#word-find").hidden=true;
 const pane=popup.querySelector("#word-detail");
 pane.hidden=false;
 pane.innerHTML=`<h2 tabindex="-1">${esc(w.names[0])}</h2><p>${esc(w.meaning)}</p><h3>Thử hình dung</h3><p>${esc(w.example)}</p><details><summary>Chỗ dễ nhầm trong đề</summary><p>${esc(w.distinction)}</p></details>`;
 putWordLinks(pane,6);
 for(const b of pane.querySelectorAll("[data-word]"))if(Number(b.dataset.word)===i)b.replaceWith(b.textContent);
 popup.querySelector("#word-back").hidden=false;
 pane.querySelector("h2").focus();
 const session=data.active;
 if(location.hash==="#quiz"&&session?.mode==="practice"){
  const item=session.items[session.i];if(!item.locked){item.usedWords=true;item.flag=true;const flag=$("#flag");if(flag){flag.checked=true;flag.disabled=true;flag.nextElementSibling.textContent="Đã tra nghĩa · ôn lại câu này"}save()}
 }
}
function showWordSearch(){
 wordTrail=[];popup.querySelector("#word-back").hidden=true;
 popup.querySelector("#word-detail").hidden=true;popup.querySelector("#word-find").hidden=false;
 const inp=popup.querySelector("input");wordList(inp.value);inp.focus();
}
function openWords(i,trigger){
 if(data.active?.mode==="exam")return;
 returnFocus=trigger;wordTrail=[];
 // Buttons that grade an answer must stay clickable as a whole. Include their vocabulary in the nearby list instead.
 const current=main.querySelector(".questionbox article")||main.querySelector(".reading")||main;
 const contextText=current.matches(".questionbox article")?[...current.querySelectorAll("h2,.choice,.feedback")].map(el=>el.textContent).join(" · "):current.innerText;
 nearby=[...new Set(recognizeWords(contextText).map(m=>m.i))];
 const session=data.active;
 const note=popup.querySelector("#word-note");
 note.hidden=!(location.hash==="#quiz"&&session?.mode==="practice"&&!session.items[session.i].locked);
 popup.querySelector("input").value="";popup.showModal();
 if(i==null)showWordSearch();else showWord(i);
}
lookupButton.addEventListener("click",()=>openWords(null,lookupButton));
document.getElementById("main").addEventListener("click",e=>{
 const inline=e.target.closest("[data-word]"),local=e.target.closest("[data-words]");
 if(inline||local)openWords(inline?Number(inline.dataset.word):null,inline||local);
});
popup.addEventListener("click",e=>{
 const t=e.target.closest("button");if(!t)return;
 if(t.hasAttribute("data-word"))showWord(Number(t.dataset.word));
 else if(t.hasAttribute("data-lookup"))showWord(Number(t.dataset.lookup));
 else if(t.id==="word-close")popup.close();
 else if(t.id==="word-back"){wordTrail.pop();if(wordTrail.length)showWord(wordTrail.at(-1),false);else showWordSearch()}
});
popup.querySelector("input").addEventListener("input",e=>wordList(e.target.value));
popup.addEventListener("close",()=>{if(returnFocus?.isConnected&&!returnFocus.hidden)returnFocus.focus({preventScroll:true});returnFocus=null});

document.getElementById("main").addEventListener("toggle",e=>{if(e.target.tagName==="DETAILS"&&e.target.open&&data.active?.mode!=="exam")putWordLinks(e.target,10)},true);
