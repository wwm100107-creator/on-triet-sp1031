const topicArt = [
  [
    "boi",
    "Người mới tập bơi bên người hướng dẫn ở bể bơi.",
    "Tin rằng mình có thể học bơi là một cách nhìn. Theo dõi tiến bộ qua nhiều buổi là cách biến niềm tin ấy thành việc có thể kiểm tra."
  ],
  [
    "nui",
    "Một người đứng trước dãy núi đang lộ ra sau màn sương.",
    "Ngọn núi đã ở đó từ trước. Sương tan thay đổi điều người quan sát có thể thấy."
  ],
  [
    "cong-nhan",
    "Những người thợ trò chuyện bên ngoài một xưởng dệt châu Âu thế kỷ XIX.",
    "Muốn hiểu vì sao người ta đặt câu hỏi về lao động thời ấy, hãy nhìn vào cuộc sống của những người vừa tan ca."
  ],
  [
    "dinh-sat",
    "Chiếc đinh sáng và chiếc đinh phủ gỉ nằm bên một hộp đồ nghề.",
    "Nhấc đinh lên chỉ làm đổi chỗ. Để đinh bị gỉ thì ngay cả khi nó nằm yên, lớp bề mặt vẫn biến đổi."
  ],
  [
    "khan",
    "Hai chiếc khăn được phơi trên cùng một dây, một chiếc trải rộng và một chiếc gấp lại.",
    "Cùng ướt, cùng nắng gió. Giữ các điều kiện ấy giống nhau mới giúp bạn thử xem cách phơi có ảnh hưởng đến thời gian khô."
  ],
  [
    "cam-bien",
    "Một bàn thực nghiệm với đèn, cảm biến ánh sáng, tấm chắn và chuông.",
    "Hãy thử che rồi bỏ tấm chắn. Việc chủ động thay đổi một điều kiện giúp kiểm tra vì sao chuông reo."
  ],
  [
    "han-nop",
    "Một nhóm sinh viên cân nhắc thay đổi mô hình khi thời hạn nộp đang tới.",
    "Thêm một tính năng cần thêm thời gian. Gần giờ nộp, quyết định của nhóm phụ thuộc vào việc dung hòa hai yêu cầu ấy."
  ],
  [
    "noi-nuoc",
    "Bọt nước sôi và hơi nước bốc lên từ nồi trên bếp.",
    "Tăng từ 25 lên 60 độ C, nước vẫn lỏng. Khi nước sôi, hãy nhìn phần nước đang chuyển thành hơi."
  ],
  [
    "xuong-may",
    "Một người thợ làm việc bên máy may và vải. Một người khác ở phía đối diện cầm khoản thanh toán.",
    ""
  ],
  [
    "ruong",
    "Hai gia đình bàn bạc cạnh thửa ruộng lúa.",
    "Việc ai cho ai thuê đất là một quan hệ kinh tế. Khi có tranh chấp, luật giải quyết việc thuê đất thuộc một phần khác của xã hội."
  ],
  [
    "de-dieu",
    "Người dân và người phụ trách địa phương cùng gia cố bờ sông.",
    "Tổ chức chống ngập cho thấy một công việc của nhà nước. Muốn tìm nguồn gốc của nhà nước, phải quay lại hỏi vì sao nó xuất hiện."
  ],
  [
    "gat-lua",
    "Nhiều thế hệ trong làng cùng gặt lúa và trao tay những bó lúa.",
    "Giúp nhau hết vụ này sang vụ khác có thể thành một nếp nghĩ chung. Nếp nghĩ ấy có thể kéo dài khi cuộc sống trong làng đã thay đổi."
  ],
  [
    "ba-nguoi",
    "Ba sinh viên quan sát máy may, sổ sách và những người thợ trong cùng một xưởng.",
    "Cùng một xưởng, bạn có thể hỏi vì sao cách làm việc thay đổi, giá trị mới từ đâu ra, hoặc người lao động có vai trò gì khi cùng hành động."
  ],
  [
    "qua-cam",
    "Hai bạn quan sát một quả cam trong chiếc hộp có nắp.",
    "Hộp có gì? Làm sao biết? Nên chia quả cam cho ai? Cùng một vật mà ba câu hỏi cần ba cách trả lời."
  ]
];

const workshopViews = [
  {label:"Thợ làm ra áo bằng gì?", caption:"Nhìn tay nghề của người thợ, chiếc máy và tấm vải. Những yếu tố giúp làm ra áo ấy hợp thành lực lượng sản xuất."},
  {label:"Ai sở hữu máy? Ai chia tiền bán áo?", caption:"Bây giờ nhìn người thợ và chủ xưởng. Ai nắm máy, ai giao việc và tiền bán áo chia thế nào? Đó là quan hệ sản xuất."}
];

function topicPicture(id) {
  const [file,alt,caption] = topicArt[id];
  const image = `<img src="tranh/${file}.webp" alt="${esc(alt)}" width="990" height="660" loading="lazy" decoding="async">`;
  if (id !== 8) return `<figure class="story-art">${image}<figcaption>${esc(caption)}</figcaption></figure>`;
  return `<figure class="story-art workshop" data-view="0"><div class="workshop-frame">${image}<span aria-hidden="true" class="spot spot-worker"></span><span aria-hidden="true" class="spot spot-owner"></span></div><figcaption><div class="view-switch" role="group" aria-label="Chọn cách nhìn xưởng may">${workshopViews.map((v,i)=>`<button type="button" class="btn" data-workshop="${i}" aria-pressed="${i===0}">${esc(v.label)}</button>`).join("")}</div><p aria-live="polite">${esc(workshopViews[0].caption)}</p></figcaption></figure>`;
}

function switchWorkshop(button) {
  const fig=button.closest(".workshop");
  const view=Number(button.dataset.workshop);
  fig.dataset.view=view;
  for(const b of fig.querySelectorAll("[data-workshop]")) b.setAttribute("aria-pressed",String(b===button));
  fig.querySelector("[aria-live]").textContent=workshopViews[view].caption;
}

function chapterMap() {
  const signs=["Ta đặt câu hỏi gì về thế giới?","Sự vật thay đổi và ta hiểu chúng ra sao?","Con người sống và làm việc cùng nhau thế nào?"];
  return `<figure class="chapter-map"><img src="tranh/ba-chuong.webp" alt="Con đường nối bàn học với quả cam, cây đang lớn và một xưởng may." width="990" height="660" decoding="async"><figcaption>${signs.map((s,i)=>link("lesson/"+[13,3,8][i],`<b>Chương ${i+1}</b><span>${s}</span>`,"map-stop")).join("")}</figcaption></figure>`;
}
