"use strict";
const $=s=>document.querySelector(s), main=$("#main"), byId=new Map(BANK.map(q=>[q.id,q])), key="minh-triet-sp1031.v1";
const examMinutes=50;
const examCount=40;
const topicOrder=[12,13,0,1,2,3,4,5,6,7,8,9,10,11];
const applied=q=>q.s==="case"||q.applied===true;
const chapters=["Khái luận về triết học","Chủ nghĩa duy vật biện chứng","Chủ nghĩa duy vật lịch sử"];
const sources={bk:"BK-LMS",pdf:"Biên soạn từ PDF",case:"Tình huống vận dụng",guide:"Tự soạn theo đề cương",slides:"Tự soạn từ slide bài giảng"};
for(const q of BANK){if(q.s&&!(q.s in sources))sources[q.s]="Câu hỏi trọng tâm bổ sung"}
const docs=["tai-lieu/on-triet-242.pdf","tai-lieu/so-do-triet.pdf","tai-lieu/de-cuong.pdf","tai-lieu/CHUONG 1 _TS. ĐỖ THỊ CƯỜNG _261.pdf","tai-lieu/CHUONG 2_ TS. ĐỖ THỊ CƯỜNG_261.pdf","tai-lieu/CHUONG 3 - TS. ĐỖ THỊ CƯỜNG_261.pdf"];
const pages={home:["Tổng quan","⌂"],pictures:["Học bằng tranh","◉"],understand:["Học từ số 0","◎"],lessons:["Chủ đề","▤"],practice:["Luyện tập","✎"],exam:["Thi thử","◷"],cheat:["Chốt điểm 10","★"],syllabus:["Đề cương","◇"],docs:["Tài liệu","▥"]};
let data={stats:{},history:[],active:null,last:null,weak:{},read:{},previousExams:[]};
try{Object.assign(data,JSON.parse(localStorage.getItem(key)||"{}"))}catch{warn()}
function warn(){$("#warn").textContent="Trình duyệt chưa lưu được tiến độ. Hãy cho phép lưu dữ liệu trang trong Chrome."}
function save(){try{localStorage.setItem(key,JSON.stringify(data))}catch{warn()}}
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const st=q=>data.stats[q.id]||{seen:0,right:0,run:0,review:false,due:0};
const count=(arr,p)=>arr.filter(p).length;
const recallInterval=8*60*60*1000;
const assessed=BANK.filter(q=>!q.practiceOnly);
const mastered=q=>!q.practiceOnly&&st(q).retained===true;
const due=q=>!q.practiceOnly&&st(q).due>0&&st(q).due<=Date.now();
const uniq=a=>[...new Set(a)];
function shuffle(a){a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function link(r,label,cls="btn"){return `<a class="${cls}" href="#${r}">${label}</a>`}
function docLink(doc,pg,label){return `<a target="_blank" rel="noopener" class="doclink" href="${encodeURI(docs[doc])}#page=${pg}">${label} · tr. ${pg} ↗</a>`}
function go(r){if(location.hash==="#"+r)render();else location.hash=r}
function badge(label){return `<span class="tag">${esc(label)}</span>`}
function header(k,t,p=""){return `<div class="pagehead"><div class="eyebrow">${k}</div><h1>${t}</h1>${p?`<p class="lede">${p}</p>`:""}</div>`}
function progress(n,tot){return `<div class="bar" aria-label="${n} trên ${tot}"><i style="width:${100*n/Math.max(tot,1)}%"></i></div>`}
function streak(){let n=0;for(const h of [...data.history].reverse()){if(h.total!==examCount||h.score!==h.total)break;n++}return n}
function resume(){return data.active?`<div class="notice splitline"><span><b>${data.active.mode==="exam"?"Đề thi thử":"Bộ câu luyện"} đang làm</b> · Câu ${data.active.i+1}/${data.active.items.length}</span>${link("quiz","Tiếp tục →","textlink")}</div>`:""}
const planNames=["Xây khung tư duy & quét 100% ngân hàng Lượt 1","Thu hoạch trí nhớ sau ngủ, nạp Tờ A4 & 3 đề chuẩn"];
const planShort=[
 "Khoảng 8 giờ 15 phút học chia 3 buổi Sáng – Chiều – Tối (nhịp Pomodoro 50/10), hoàn tất Lượt 1 toàn bộ 3 chương trước giấc ngủ 8 giờ để củng cố trí nhớ dài hạn.",
 "Khoảng 8 giờ 15 phút học chia 3 buổi: thu hoạch câu đến hạn sau giấc ngủ (>= 8 giờ), thuộc lòng Tờ A4 Cấm Sai, diệt câu chốt chặn 9–10 và làm 3 đề 40 câu."
];
function home(){
 const total=count(BANK,mastered),review=count(assessed,q=>st(q).review),dueNow=count(BANK,due),seenAssessed=count(assessed,q=>st(q).seen>0),weak=Object.keys(data.weak).length;
 return `<section class="hero"><div><div class="eyebrow">Chiến dịch 48 giờ chốt 10/10 &nbsp; / &nbsp; SP1031 HCMUT</div><h1>Triết học<br>Mác – Lênin</h1><p>Đi từ tình huống đời thường đến mệnh đề học thuật chuẩn xác, quét sạch 100% ngân hàng 4 đáp án qua hai chu kỳ ngủ củng cố trí nhớ.</p><div class="actions">${link("day/0","Lịch chiến thuật 48h →","btn gold")}${link(data.active?"quiz":"cheat",data.active?"Tiếp tục bài đang làm →":"Tờ A4 Cấm Sai ★","btn glass")}${link("pictures",data.pictures?"Học tiếp bằng tranh →":"Học bằng tranh","btn glass")}</div></div><img class="hero-art" src="tranh/cover.webp" alt="Sinh viên quan sát quả cam bên cửa sổ nhìn ra phố." width="990" height="660" fetchpriority="high"></section>
 <details class="home-more" open><summary>Lộ trình chiến thuật 48 giờ và bảng điều khiển điểm 10</summary><div class="sectionhead"><h2>Lộ trình chiến thuật 48 giờ</h2><span class="sub">Mục tiêu cứng: 40/40 câu trong 50 phút</span></div><div class="topicgrid">${planNames.map((n,i)=>`<button class="card day" data-day="${i}"><span class="chapter">Ngày 0${i+1} · 8h15p học + 8h ngủ</span><span class="arrow">↗</span><h3>${n}</h3><p>${planShort[i]}</p></button>`).join("")}</div>
 <div class="sectionhead"><h2>Tiến độ chinh phục 10/10</h2><span class="sub">${seenAssessed}/${assessed.length} câu chấm điểm đã quét Lượt 1</span></div><div class="twocol"><section class="panel"><div class="splitline"><b>Mức độ thành thạo bền vững</b><span class="big">${Math.floor(100*total/Math.max(assessed.length,1))}%</span></div><p class="sub">Một câu chỉ tính thành thạo khi bạn trả lời đúng chắc chắn (không cắm cờ, không tra từ) ít nhất 2 lần cách nhau tối thiểu 8 giờ (qua một giấc ngủ đêm hoặc hai buổi học). Nếu sai hoặc phân vân, chu kỳ kiểm chứng bắt đầu lại.</p>${chapters.map((c,i)=>{const a=assessed.filter(q=>q.ch===i+1);const n=count(a,mastered),sn=count(a,q=>st(q).seen>0);return `<div class="splitline mini"><span>Ch. ${i+1} · ${c} (${sn}/${a.length} đã gặp)</span><b>${n}/${a.length} thành thạo</b></div>${progress(n,a.length)}`}).join("")}</section><section class="panel"><h3>Chỉ tiêu khóa sổ Điểm 10</h3><div class="goalrow"><b>◎</b> ${seenAssessed}/${assessed.length} câu chấm điểm đã quét Lượt 1</div><div class="goalrow"><b>◎</b> ${total}/${assessed.length} câu nhớ lại chắc chắn sau &gt;= 8 giờ</div><div class="goalrow"><b>◎</b> ${Math.min(streak(),2)}/2 đề liên tiếp đạt 40/40 (khuyến nghị làm đủ 3 đề)</div><div class="goalrow"><b>◎</b> ${weak?`${weak} chủ đề cần làm đúng 2 câu liên tiếp để xóa cờ yếu`:"0 chủ đề yếu tồn đọng"}</div><hr class="hr"><div class="actions">${link("practice/due",`Thu hoạch đến hạn (${dueNow})`,"btn dark")}${link("practice/review",`Sổ ôn lại (${review})`,"btn")}<button class="btn" data-killer>20 câu chốt chặn 10đ →</button></div></section></div></details>`;
}
const studyGroups=[
 {title:"Bắt đầu với quả cam (Chương 1)",minutes:20,ids:[13,0,1,12,2],task:"Đặt ba câu hỏi về tồn tại, cách nhận biết và giá trị trên cùng một quả cam; phân biệt duy vật – duy tâm, khả tri – bất khả tri và vai trò sáng lập – kế tục của Mác, Ăngghen, Lênin."},
 {title:"Chiếc đinh gỉ & mối liên hệ nhân quả (Chương 2A)",minutes:15,ids:[3,4,5],task:"Tách rõ biến đổi vị trí cơ học với biến đổi hóa học; dùng phép thử thực tiễn để kiểm nghiệm nhận định và phân biệt kế tiếp thời gian với quan hệ nhân quả."},
 {title:"Ba quy luật của sự phát triển (Chương 2B)",minutes:15,ids:[6,7],task:"Lần lượt trả lời nguồn gốc (mâu thuẫn), cách thức (lượng – chất, điểm nút, bước nhảy và tác động ngược của chất mới) cùng khuynh hướng xoáy ốc (phủ định của phủ định)."},
 {title:"Đi một vòng quanh xưởng may (Chương 3)",minutes:15,ids:[8,9,10,11],task:"Nối năng lực sản xuất (LLSX) với quan hệ kinh tế (QHSX/CSHT), thiết chế pháp luật – nhà nước (KTTT) và tính độc lập tương đối của ý thức xã hội."}
];
function chapterSweepStats(ch){
 const all=assessed.filter(q=>q.ch===ch),unseen=count(all,q=>!st(q).seen),mast=count(all,mastered);
 return {total:all.length,seen:all.length-unseen,unseen,mast};
}
function day(i){
 const heading=header("Phác đồ chiến thuật 48 giờ · Ngày "+(i+1),planNames[i],planShort[i]);
 const nav=`<div class="actions">${link("day/"+(1-i),i?"← Quay lại Ngày 1":"Xem tiếp Ngày 2 →","btn")}${link("cheat","Tờ A4 Cấm Sai ★","btn")}${link("exam","Phòng thi thử 50p →","textlink")}</div>`;
 const panel=(title,body,action)=>`<section class="panel"><h3>${title}</h3><p>${body}</p><div class="actions">${action}</div></section>`;
 const dueNow=count(BANK,due),reviewNow=count(assessed,q=>st(q).review),mastNow=count(BANK,mastered),seenNow=count(assessed,q=>st(q).seen>0);
 if(!i){
  const c1=chapterSweepStats(1),c2=chapterSweepStats(2),c3=chapterSweepStats(3);
  const groupDetails=studyGroups.map(g=>{
   const topics=g.ids.map(t=>link("drill/"+t,esc(INTRO[t].title)+(data.drills?.[t]?.finished?" ✓":""),"textlink")).join(" · ");
   return `<p><b>${esc(g.title)} (${g.minutes}p):</b> ${esc(g.task)}<br>${topics}</p>`;
  }).join("");
  return heading+`<div class="reading">
   <div class="kpi-strip">
    <div class="kpi-item"><span class="tiny">Tổng thời lượng Ngày 1</span><b>8 giờ 15 phút</b><small class="sub">Chia 3 buổi · Pomodoro 50/10</small></div>
    <div class="kpi-item"><span class="tiny">Đã quét Lượt 1</span><b>${seenNow}/${assessed.length} câu</b><small class="sub">Mục tiêu cuối ngày: 100%</small></div>
    <div class="kpi-item"><span class="tiny">Câu chờ ôn (&lt;10p/8h)</span><b>${dueNow} đến hạn</b><small class="sub">Dọn câu sai trước 22:30</small></div>
   </div>
   <div class="warn-box"><b>Nguyên tắc chống ảo giác thành thạo:</b> Khi làm câu trắc nghiệm, hãy <b>che 4 lựa chọn A–B–C–D trong 5 giây đầu</b> để tự gọi tên khái niệm trong đầu trước khi nhìn đáp án. Hễ phải đoán theo độ dài hoặc loại trừ chữ cái đầu, bắt buộc tích ô <b>“Chưa chắc”</b> để hệ thống hẹn kiểm tra lại!</div>
   <div class="session-band"><span>BUỔI SÁNG · 3 giờ 00 phút (07:30 – 11:00, nghỉ giữa ca 30p)</span><span>Trực quan &amp; Chương 1</span></div>
   ${panel("Ca Sáng 1 · 65 phút — Mở khóa tư duy bằng tranh & ví dụ gốc","Đi qua 4 bộ Học bằng tranh (14 cặp đối chiếu) rồi lướt 4 cụm tình huống từ số 0 (quả cam, chiếc đinh, nồi nước, xưởng may) để nắm chắc tiêu chí phân loại trước khi gặp thuật ngữ.",link("pictures",data.pictures?"Học tiếp bằng tranh →":"Bắt đầu Học bằng tranh →","btn dark")+link("drill/"+nextDrill(),"Tình huống từ số 0 →","btn")+`<details style="width:100%"><summary>Mở nhanh 4 cụm tình huống nền tảng</summary>${groupDetails}</details>`)}
   ${panel("Ca Sáng 2 · 50 phút — Đọc hiểu Chương 1 & đối chiếu 77 trang Slide","Đọc 5 bài Chương 1 kết hợp lướt trọn Slide Chương 1 của TS. Đỗ Thị Cường: ghi chú kỹ các mốc 1841–1844, 1848, 3 giai đoạn Lênin, các tác phẩm kinh điển và trường phái triết học Đông – Tây.",link("lessons","Đọc bài Chương 1 →","btn dark")+slideLink(1,1)+link("cheat","Bảng tác phẩm & mốc năm ★","textlink"))}
   ${panel(`Ca Sáng 3 · 65 phút — Quét sạch 100% câu Chương 1 (${c1.seen}/${c1.total} đã gặp)`,"Làm hết toàn bộ câu hỏi Chương 1 theo từng chặng 30 câu để mọi câu đúng chắc chắn bắt đầu đếm chu kỳ 8 giờ ngay từ trưa Ngày 1."+progress(c1.seen,c1.total),`<button class="btn dark" data-unseen-ch="1">${c1.unseen?`Quét tiếp ${Math.min(30,c1.unseen)}/${c1.unseen} câu Ch.1 chưa gặp →`:"Ôn củng cố Chương 1 →"}</button>`+link("practice/ch-1","Bộ lọc Chương 1","textlink"))}
   <div class="session-band"><span>BUỔI CHIỀU · 3 giờ 00 phút (13:30 – 17:00, sau giấc ngủ trưa 30p)</span><span>Trọng tâm Chương 2 (45% đề thi)</span></div>
   ${panel("Ca Chiều 1 · 80 phút — Giải phẫu Chương 2 & 198 trang Slide Duy vật biện chứng","Đọc kỹ 5 chủ đề Chương 2 đối chiếu Slide: định nghĩa Vật chất của Lênin (đủ vế nhận thức luận), kết cấu Ý thức 2 chiều, 2 nguyên lý, đủ 6 cặp phạm trù (kể cả Tất nhiên – Ngẫu nhiên, Nội dung – Hình thức), 4 loại bước nhảy, Phủ định của phủ định và 3 hình thức Thực tiễn.",slideLink(2,1)+link("lesson/3","Mở chuỗi bài Chương 2 →","btn"))}
   ${panel(`Ca Chiều 2 · 100 phút — Quét sạch 100% câu Chương 2 (${c2.seen}/${c2.total} đã gặp)`,"Chương 2 chiếm 18/40 câu trong đề thi chuẩn. Hãy chia thành các chặng 30 câu, đọc kỹ phần giải thích để hiểu rõ lý do loại trừ cả 3 phương án nhiễu."+progress(c2.seen,c2.total),`<button class="btn dark" data-unseen-ch="2">${c2.unseen?`Quét tiếp ${Math.min(30,c2.unseen)}/${c2.unseen} câu Ch.2 chưa gặp →`:"Ôn củng cố Chương 2 →"}</button>`+link("practice/ch-2","Bộ lọc Chương 2","textlink"))}
   <div class="session-band"><span>BUỔI TỐI · 2 giờ 15 phút (19:30 – 22:00)</span><span>Chương 3 &amp; Khóa sổ Ngày 1</span></div>
   ${panel("Ca Tối 1 · 50 phút — Giải phẫu Chương 3 & 149 trang Slide Duy vật lịch sử","Đối chiếu LLSX – QHSX, CSHT – KTTT (tàn dư/thống trị/mầm mống), nguồn gốc – đặc trưng – 4 kiểu Nhà nước, đặc thù Dân tộc Việt Nam, 5 biểu hiện độc lập tương đối & 7 hình thái Ý thức xã hội, Tha hóa lao động và vai trò Quần chúng nhân dân.",slideLink(3,1)+link("lesson/8","Mở chuỗi bài Chương 3 →","btn"))}
   ${panel(`Ca Tối 2 · 85 phút — Quét sạch 100% câu Chương 3 (${c3.seen}/${c3.total} đã gặp) & Dọn câu sai`,"Hoàn tất toàn bộ câu chưa gặp của Chương 3 để chạm mốc 100% ngân hàng Lượt 1, sau đó dọn nhanh các câu sai đã quá hạn 10 phút trước khi nghỉ ngơi."+progress(c3.seen,c3.total),`<button class="btn dark" data-unseen-ch="3">${c3.unseen?`Quét tiếp ${Math.min(30,c3.unseen)}/${c3.unseen} câu Ch.3 chưa gặp →`:"Ôn củng cố Chương 3 →"}</button>`+link("practice/due",`Dọn câu đến hạn (${dueNow})`,"btn")+'<button class="textlink" data-checkpoint>Kiểm tra nhanh 14 chủ đề</button>')}
   <div class="sleep-box"><b>22:30 – 06:30 · Giấc ngủ củng cố trí nhớ Đêm 1 (Đủ 8 giờ / 5 chu kỳ NREM–REM):</b> Đóng máy đúng giờ! Trong pha ngủ sóng chậm (SWS) và REM, hồi hải mã chuyển hóa toàn bộ mốc năm, tên tác phẩm và cấu trúc khái niệm sang vỏ não dài hạn, đồng thời đưa 100% câu đúng chắc chắn hôm nay vượt ngưỡng 8 giờ vào sáng mai.</div>
  </div>`+nav;
 }
 const weak=Object.keys(data.weak).map(Number).filter(t=>LESSONS[t]);
 const repair=weak.length?weak.map(t=>link("lesson/"+t,esc(LESSONS[t].name),"btn")).join(" "):`<span class="sub">Tuyệt vời — hiện không có chủ đề nào bị gắn cờ yếu!</span>`;
 return heading+`<div class="reading">
  <div class="kpi-strip">
   <div class="kpi-item"><span class="tiny">Tổng thời lượng Ngày 2</span><b>8 giờ 15 phút</b><small class="sub">Thu hoạch 8h + 3 đề 50 phút</small></div>
   <div class="kpi-item"><span class="tiny">Câu đến hạn thu hoạch</span><b>${dueNow} câu</b><small class="sub">Đã thành thạo: ${mastNow}/${assessed.length}</small></div>
   <div class="kpi-item"><span class="tiny">Chuỗi đề 40/40 liên tiếp</span><b>${Math.min(streak(),2)}/2 đề</b><small class="sub">Khuyến nghị chốt đủ 3 đề</small></div>
  </div>
  <div class="session-band"><span>BUỔI SÁNG · 3 giờ 00 phút (07:00 – 10:20, nghỉ giữa ca 20p)</span><span>Thu hoạch trí nhớ &gt;= 8h &amp; Tờ A4 Cấm Sai</span></div>
  ${panel(`Ca Sáng 1 · 120 phút — Thu hoạch câu đến hạn sau giấc ngủ (${dueNow} câu đang chờ)`,"Chưa mở lại bài giảng! Vào thẳng bộ Câu đến hạn (cỡ bộ tự động đặt 30–50 câu) để truy xuất chủ động toàn bộ kiến thức hôm qua và đẩy chỉ số thành thạo vọt lên trên 80%.",link("practice/due",`Thu hoạch ngay (${dueNow} câu) →`,"btn dark")+link("practice/review",`Sổ ôn lại (${reviewNow} câu)`,"btn"))}
  ${panel("Ca Sáng 2 · 60 phút — Thuộc lòng “Tờ A4 Cấm Sai” & Kiểm tra điều kiện dự thi","Đọc kỹ trang Chốt điểm 10: kiểm tra đã nộp đủ 4/4 bài Quiz trên BK-LMS (tránh bị cấm thi), xem bảng đính chính 4 câu tô sai trong tài liệu 242, 6 quy ước chấm LMS và 18 vùng kiến thức phân loại 9–10.",link("cheat","Mở Tờ A4 Cấm Sai ★","btn dark")+'<button class="btn" data-gaps>Luyện 18 câu đổi dữ kiện</button>')}
  <div class="session-band"><span>BUỔI CHIỀU · 2 giờ 55 phút (13:30 – 16:45, sau giấc ngủ trưa 30p)</span><span>Câu bẫy 9–10 &amp; Hai đề thi thử chuẩn</span></div>
  ${panel("Ca Chiều 1 · 45 phút — Đột kích nhóm câu chốt chặn Điểm 10","Tập dượt các câu hỏi phân loại cao: chiều tác động ngược (Chất mới → Lượng mới, Cái chung ↔ Cái đơn nhất), phân biệt Chiết trung – Ngụy biện, Tả khuynh – Hữu khuynh, và dạng đề hỏi “Nhận định nào SAI?”.",'<button class="btn dark" data-killer>Luyện 20 câu chốt chặn điểm 10 →</button>'+link("practice/bk","Rà lại nguồn BK-LMS","btn"))}
  ${panel("Ca Chiều 2 · 65 phút — Đề thi thử chuẩn số 1 (50 phút) + Mổ xẻ lỗi (15 phút)","Cấu trúc chuẩn 40 câu (8 Ch.1 – 18 Ch.2 – 14 Ch.3, phủ đủ 14/14 chủ đề). Áp dụng chiến thuật 3 vòng: 28 phút giải câu chắc chắn – 14 phút xử lý câu cắm cờ – 8 phút rà từ phủ định & điều kiện biên.",'<button class="btn dark" data-start="exam">Bắt đầu Đề thi thử số 1 →</button>')}
  ${panel("Ca Chiều 3 · 65 phút — Đề thi thử chuẩn số 2 (50 phút) + Xóa cờ chủ đề yếu (15 phút)","Hệ thống tự chọn 40 câu mới không trùng đề trước và ưu tiên câu ít gặp nhất. Nộp bài xong, sửa ngay các chủ đề còn báo yếu bên dưới.",'<button class="btn dark" data-start="exam">Bắt đầu Đề thi thử số 2 →</button>'+link("practice/weak","Luyện chủ đề yếu","btn")+`<div style="width:100%;margin-top:8px">${repair}</div>`)}
  <div class="session-band"><span>BUỔI TỐI · 2 giờ 20 phút (19:15 – 21:45)</span><span>Đề khóa sổ số 3 &amp; Tổng duyệt tâm thế 10/10</span></div>
  ${panel("Ca Tối 1 · 65 phút — Đề thi thử chuẩn số 3 (Xác lập chuỗi 40/40 liên tiếp)","Thử thách 40 câu hoàn toàn khác hai đề chiều nay để khóa chặt phản xạ phân biệt 4 đáp án dưới áp lực thời gian thực.",'<button class="btn dark" data-start="exam">Bắt đầu Đề thi thử số 3 →</button>')}
  ${panel(`Ca Tối 2 · 45 phút — Quét sạch lượt cuối Câu đến hạn (${dueNow}) & Sổ ôn lại (${reviewNow})`,"Các câu sửa lại hồi sáng nay đã đủ chu kỳ 8 giờ vào buổi tối. Hãy trả bài nốt để làm sạch hoàn toàn Sổ ôn lại.",link("practice/due",`Chốt câu đến hạn (${dueNow}) →`,"btn dark")+link("practice/review",`Dọn sổ ôn lại (${reviewNow})`,"btn"))}
  ${panel("Ca Tối 3 · 30 phút — Nhẩm 7 câu định hướng của giảng viên & Ngủ đủ 8 giờ","Tự diễn đạt trôi chảy 7 câu hỏi tổng kết ở trang 13 đề cương và lướt lại Tờ A4 Cấm Sai lần cuối.",link("syllabus","7 câu định hướng đề cương →","btn")+link("cheat","Xem lướt Tờ A4 lần cuối ★","textlink"))}
  <div class="sleep-box"><b>22:00 – 06:00 · Giấc ngủ củng cố Đêm 2 trước giờ thi (Tuyệt đối không thức trắng!):</b> Thức khuya làm suy giảm thùy trán, tăng mạnh lỗi đọc sót chữ “KHÔNG” và nhầm vế quyết định – tác động trở lại. Ngủ đủ 8 giờ là vũ khí sinh học cuối cùng để giữ độ chính xác 40/40 trong phòng thi!</div>
 </div>`+nav;
}
function checkpoint(){
 const questions=topicOrder.map(t=>{
  const candidates=assessed.filter(q=>q.t===t);
  return shuffle(candidates).sort((a,b)=>Number(st(a).seen>0)-Number(st(b).seen>0)||Number(applied(b))-Number(applied(a)))[0];
 });
 start("practice",shuffle(questions),"Tự kiểm tra 14 chủ đề");
}
function lessons(){return header("Bài học","Học theo chủ đề","Đọc khái niệm đầy đủ điều kiện biên, tự giải thích ví dụ bằng lời của bạn rồi luyện ngay bộ câu của chủ đề đó.")+chapterMap()+chapters.map((name,c)=>`<div class="sectionhead"><h2>Chương ${c+1} · ${name}</h2></div><div class="topicgrid">${topicOrder.map(i=>LESSONS[i].ch!==c+1?"":`<a href="#lesson/${i}" class="tile"><span><b>${LESSONS[i].name}</b><small>${count(BANK,q=>q.t===i)} câu luyện · ${data.read[i]?"Đã đọc":"Chưa đọc"}</small></span>→</a>`).join("")}</div>`).join("")}
function lesson(i){let l=LESSONS[i],next=topicOrder[topicOrder.indexOf(i)+1];return link("lessons","← Tất cả chủ đề","textlink back")+header("Chương "+l.ch,l.name)+`<div class="reading panel">${topicPicture(i)}${plainBridge(i)}<h3>Ý chính</h3><p>${l.idea}</p><h3>Ví dụ</h3><p>${l.example}</p><h3>Điểm dễ nhầm</h3><p>${l.trap}</p><hr class="hr"><h2>Đọc theo slide bài giảng</h2>${notesFor(l)}<hr class="hr"><h3>Tự nhớ lại</h3><p>${l.recall}</p><details><summary>Đối chiếu câu trả lời</summary><p>${l.sol}</p></details><p class="sub">${docLink(l.doc??1,l.page,l.doc===2?"Định hướng của giảng viên":"Xem sơ đồ lý thuyết")}</p><div class="actions">${link("drill/"+i,"Thử đổi dữ kiện")}<button class="btn dark" data-topic="${i}">Luyện chủ đề này →</button><button class="btn" data-read="${i}">${data.read[i]?"Đã đọc ✓":"Đánh dấu đã đọc"}</button>${next!==undefined?link("lesson/"+next,"Chủ đề kế →","textlink"):""}</div></div>`}
function syllabus(){
 const prompts=[
 ["Chủ nghĩa Mác – Lênin là gì?","Nêu hệ thống lý luận khoa học thống nhất và gọi tên ba bộ phận cấu thành.",12],
 ["Ai là người sáng lập?","Giải thích vai trò của C. Mác và Ph. Ăngghen khi xây dựng học thuyết.",2],
 ["Ai là người kế tục phát triển?","Gắn V.I. Lênin với giai đoạn chủ nghĩa tư bản chuyển sang độc quyền và thực tiễn mới sau Mác, Ăngghen.",12],
 ["Quá trình hình thành và phát triển diễn ra thế nào?","Kể theo trình tự từ bối cảnh Tây Âu những năm 1840, ba tiền đề lý luận, ba phát minh KHTN đến sự bảo vệ và phát triển của Lênin.",2],
 ["Môn học có những nội dung chính nào?","Phác sơ đồ từ khái luận đến duy vật biện chứng và duy vật lịch sử. Lấy một quy luật hoặc cặp phạm trù tiêu biểu cho mỗi phần.",null],
 ["Học môn này là học cái gì?","Dùng một sự việc cụ thể để đặt ba câu hỏi về bản thể luận (tồn tại), nhận thức luận (cách biết) và giá trị luận (điều đáng ưu tiên).",13],
 ["Học xong có thể làm được gì?","Chọn một vấn đề thực tế, chỉ ra điều kiện khách quan, mối liên hệ phổ biến, sự phát triển và cách dùng thực tiễn kiểm tra nhận định.",4]
 ];
 return header("SP1031 · Theo đề cương giảng viên","Đề cương và phạm vi ôn","Đề cương mở toàn bộ phạm vi học phần (không giới hạn nội dung ôn tập). Bảy câu hỏi ở cuối tài liệu giúp bạn kiểm tra bức tranh tổng thể toàn môn.")+
 `<div class="twocol"><section class="panel"><div class="chapter">Thi cuối kỳ</div><h2>40 câu · 50 phút</h2><p class="lede">Thi trắc nghiệm 4 phương án, không sử dụng tài liệu, không giới hạn nội dung ôn tập. Trung bình mỗi câu có 75 giây.</p>${docLink(2,8,"Quy cách thi")} · ${link("cheat","Chiến thuật 50 phút ★","textlink")}</section><section class="panel"><div class="chapter">Điểm toàn môn &amp; Điều kiện dự thi</div><h2>Cuối kỳ chiếm 50%</h2><p class="lede">30% bài tập lớn nhóm, 10% chuyên cần, 5% thảo luận và 5% bài viết trên lớp. Lưu ý bắt buộc hoàn thành đủ 4 bài Quiz trên BK-LMS đúng hạn để không bị cấm thi.</p>${docLink(2,5,"Cách tính điểm")} · ${docLink(2,9,"Điều kiện dự thi")}</section></div>
 <div class="sectionhead"><h2>Ba góc tiếp cận</h2>${docLink(2,12,"Sơ đồ")}</div><div class="cards">${[["Bản thể luận","Cái gì tồn tại?","Chất ô nhiễm trong nước có tồn tại độc lập với phép đo?"],["Nhận thức luận","Làm thế nào biết?","Phép đo nào đủ tin cậy để kết luận nước bị ô nhiễm?"],["Giá trị luận","Điều gì đáng ưu tiên?","Chọn phương án xử lý nước theo tiêu chuẩn sức khỏe, chi phí hay công bằng?"]].map(([n,h,p])=>`<section class="card"><div class="chapter">${n}</div><h3>${h}</h3><p class="sub">${p}</p></section>`).join("")}</div><div class="actions">${link("lesson/13","Luyện phân biệt ba góc →","textlink")}</div>
 <div class="sectionhead"><h2>7 câu định hướng</h2>${docLink(2,13,"Câu hỏi gốc")}</div><div class="panel"><p class="sub">Thử nói thành lời trước khi mở gợi ý. Các gợi ý dưới đây do trang ôn tập biên soạn.</p>${prompts.map(([q,h,t])=>`<details class="resultrow"><summary>${q}</summary><p>${h}</p>${link(t===null?"lessons":"lesson/"+t,t===null?"Xem ba chương →":"Ôn chủ đề liên quan →","textlink")}</details>`).join("")}</div>
 <div class="sectionhead"><h2>Tài liệu và yêu cầu học phần</h2></div><div class="panel"><p>Giáo trình chính là <i>Giáo trình Triết học Mác – Lênin</i> dành cho bậc đại học hệ không chuyên lý luận chính trị (Bộ GD&amp;ĐT, Nxb. Chính trị quốc gia Sự thật). ${docLink(2,3,"Xem bìa giáo trình")}</p><p>Bốn bài Quiz bắt buộc trên BK-LMS gồm <a href="https://lms.hcmut.edu.vn/mod/quiz/view.php?id=617568" target="_blank" rel="noopener">bài Giới thiệu học phần – 261</a> (Quiz 1) và ba bài theo chương (Quiz 2–4). Ngân hàng trang web tích hợp đầy đủ 90 câu BK-LMS theo ba chương kèm hệ thống câu hỏi phủ kín slide và giáo trình. ${docLink(2,9,"Quy định cấm thi")}</p></div>`;
}
function slideLink(ch,pg){return docLink(ch+2,pg,"Slide chương "+ch)}
function notesFor(lesson){
 return lesson.slideNotes.map(n=>`<section><h3>${esc(n.title)}</h3><p>${esc(n.body)}</p><p class="sub">${[n.pg,...(n.more||[])].map(p=>slideLink(n.ch,p)).join(" · ")}</p></section>`).join("");
}
function slideLibrary(){
 return `<section><div class="sectionhead"><h2>Slide bài giảng TS. Đỗ Thị Cường (424 trang)</h2></div><div class="cards">${chapters.map((title,i)=>`<article class="panel"><div class="chapter">Chương ${i+1} · ${[77,198,149][i]} trang</div><h3>${title}</h3><p class="sub">${["Từ hai mặt vấn đề cơ bản, lịch sử triết học Đông – Tây đến sự ra đời và các giai đoạn phát triển triết học Mác – Lênin.","Từ vật chất, ý thức, hai nguyên lý, sáu cặp phạm trù, ba quy luật cơ bản đến thực tiễn và chân lý.","Từ sản xuất vật chất, LLSX – QHSX, CSHT – KTTT, giai cấp – dân tộc – nhà nước đến ý thức xã hội và con người."][i]}</p><div class="actions">${slideLink(i+1,1)}${link("practice/ch-"+(i+1),`Luyện Chương ${i+1} (${count(assessed,q=>q.ch===i+1)} câu) →`,"textlink")}</div></article>`).join("")}</div></section>`;
}
function documents(){
 const nBk=count(BANK,q=>q.s==="bk"),nPdf=count(BANK,q=>q.s==="pdf"),nCase=count(BANK,q=>q.s==="case"),nGuide=count(BANK,q=>q.s==="guide"),nSlides=count(BANK,q=>q.s==="slides"),nPrac=BANK.length-assessed.length;
 const nExtra=BANK.length-(nBk+nPdf+nCase+nGuide+nSlides);
 return header("Thư viện","Tài liệu học & Ngân hàng "+BANK.length+" câu","Ba bộ slide bài giảng của TS. Đỗ Thị Cường (424 trang), đề cương và hai tài liệu tham khảo đều mở được ngoại tuyến kèm trang đối chiếu trực tiếp.")+slideLibrary()+`<div class="twocol"><section class="panel"><div class="tiny">Bộ câu hỏi tham khảo · 45 trang</div><h2>Ôn Triết 242</h2><p class="lede">Tài liệu tổng hợp câu hỏi trắc nghiệm và ảnh chụp đề thi. Lưu ý xem bảng đính chính 4 câu khoanh sai trong tài liệu gốc tại mục Chốt điểm 10.</p>${docLink(0,1,"Mở tài liệu")} · ${link("cheat","Xem đính chính đáp án sai ★","textlink")}</section><section class="panel"><div class="tiny">Sơ đồ tóm tắt · 25 trang</div><h2>Sơ đồ Triết học</h2><p class="lede">Tài liệu tóm tắt sơ đồ khái niệm (lưu ý kết hợp đọc đủ Slide 261 để không thiếu các phần mới cập nhật).</p>${docLink(1,1,"Mở tài liệu")}</section></div><div class="sectionhead"><h2>Đề cương của giảng viên</h2></div><section class="panel"><p>Quy cách thi (40 câu / 50 phút), cách tính điểm, điều kiện cấm thi và 7 câu hỏi định hướng toàn môn.</p>${docLink(2,1,"Mở bản PDF")} · ${link("syllabus","Xem đối chiếu nội dung →","textlink")}</section><div class="sectionhead"><h2>Cấu trúc ngân hàng câu hỏi (${BANK.length} câu · 100% chuẩn 4 đáp án)</h2></div><div class="panel"><p><b>Tổng quy mô: ${assessed.length} câu chấm điểm thành thạo + ${nPrac} câu đối chiếu quy ước BK-LMS.</b></p><p><b>BK-LMS · ${nBk} câu.</b> Đối chiếu trực tiếp từ <a href="tracnghiem.txt" target="_blank" rel="noopener">tracnghiem.txt</a>. Riêng ${nPrac} câu có quy ước chấm đặc thù được tách nhãn <i>Chỉ đối chiếu đáp án LMS</i> (loại khỏi đề thi thử và mẫu số thành thạo) và tổng hợp tại ${link("cheat","Tờ A4 Cấm Sai","textlink")}.</p><p><b>Biên soạn &amp; chuẩn hóa từ tài liệu PDF · ${nPdf} câu.</b> Đầy đủ 4 lựa chọn phân hóa kèm trang tham chiếu.</p><p><b>Tình huống vận dụng · ${nCase} câu.</b> Kiểm tra khả năng nhận diện bản chất khái niệm khi đổi bối cảnh và đảo chiều tác động.</p><p><b>Tự soạn theo đề cương · ${nGuide} câu.</b> Triển khai ba góc tiếp cận và 7 câu hỏi định hướng ở trang 12–13.</p><p><b>Tự soạn từ slide &amp; giáo trình phủ kín vùng trống · ${nSlides+(nExtra>0?nExtra:0)} câu.</b> Bao quát toàn bộ 424 trang bài giảng, các tác phẩm kinh điển, mốc năm, 6 cặp phạm trù, 3 quy luật và các câu chốt chặn 9–10 điểm.</p></div>`;
}

let pref={mode:"all",source:"all",chapter:"0",size:20},dialogAction=null;
function parsePractice(sub){
 const chapterSlide=/^slides-([123])$/.exec(sub);
 if(chapterSlide){pref.source="slides";pref.chapter=chapterSlide[1];pref.mode="all";pref.size=30;return}
 const chapterAll=/^ch-([123])$/.exec(sub);
 if(chapterAll){pref.source="all";pref.chapter=chapterAll[1];pref.mode="all";pref.size=30;return}
 if(Object.hasOwn(sources,sub)){pref.source=sub;pref.mode="all";pref.chapter="0";return}
 if(["review","weak","due"].includes(sub)){pref.mode=sub;pref.source="all";pref.chapter="0";pref.size=30;return}
 if(sub)pref.chapter="0";
}
function pool(){
 return BANK.filter(q=>
  (pref.chapter==="0"||q.ch===+pref.chapter)&&
  (pref.source==="all"||q.s===pref.source)&&
  (pref.mode==="all"||(pref.mode==="review"&&!q.practiceOnly&&st(q).review)||(pref.mode==="due"&&due(q))||(pref.mode==="weak"&&!q.practiceOnly&&Boolean(data.weak[q.t])&&(applied(q)||st(q).review||!mastered(q))))
 );
}
function select(id,label,v,opts){return `<label>${label}<select id="${id}">${opts.map(([a,b])=>`<option value="${a}" ${String(v)===String(a)?"selected":""}>${b}</option>`).join("")}</select></label>`}
function practice(){
 let a=pool(),batchSize=Math.min(a.length,pref.size);
 return header("Tự luyện","Luyện tập có kiểm chứng","Che các lựa chọn trong 5 giây đầu để tự nhẩm khái niệm trước khi chọn. Tích “Chưa chắc” nếu bạn còn phân vân giữa hai đáp án.")+resume()+`<section class="panel"><h2>Chọn bộ câu luyện</h2><div class="filters">${select("mode","Mục tiêu",pref.mode,[["all","Luyện toàn bộ (ưu tiên đến hạn & câu mới)"],["due","Câu đến hạn ôn (10 phút / 8 giờ)"],["review","Sổ ôn lại (câu sai & chưa chắc)"],["weak","Củng cố chủ đề đang báo yếu"]])}${select("source","Nguồn",pref.source,[["all","Tất cả nguồn"],...Object.entries(sources)])}${select("chapter","Chương",pref.chapter,[["0","Cả 3 chương"],...chapters.map((n,i)=>[i+1,`Ch. ${i+1} · ${n}`])])}${select("size","Số câu mỗi bộ",pref.size,[[5,"5 câu"],[10,"10 câu"],[20,"20 câu"],[30,"30 câu"],[50,"50 câu"],[999,"Tất cả"]])}</div><p class="sub">${a.length} câu phù hợp · ${count(a,q=>!q.practiceOnly&&!st(q).seen)} câu chấm điểm chưa gặp · ${count(a,due)} câu đang đến hạn.</p><div class="actions"><button class="btn dark" data-start="practice" ${a.length?"":"disabled"}>Luyện ${batchSize} câu →</button><button class="btn" data-killer>20 câu chốt chặn 10đ →</button></div>${!a.length?`<p class="notice">Không còn câu nào trong bộ lọc này! Đổi sang “Luyện toàn bộ” hoặc chọn chương khác để tiếp tục quét ngân hàng.</p>`:""}</section>
 <div class="sectionhead"><h2>Sổ ôn lại &amp; Hàng đợi trí nhớ</h2></div><div class="topicgrid"><a class="tile" href="#practice/due"><span><b>${count(BANK,due)} câu đến hạn cần làm ngay</b><small>Câu sai/phân vân hẹn sau 10 phút · Câu đúng chắc chắn hẹn xác nhận sau 8 giờ</small></span>→</a><a class="tile" href="#practice/review"><span><b>${count(assessed,q=>st(q).review)} câu trong sổ ôn lại</b><small>Tự động rời sổ sau khi bạn nhớ lại đúng chắc chắn cách lần đầu ít nhất 8 giờ</small></span>→</a></div>`;
}
function exam(){
 return header("Kiểm tra chuẩn SP1031","Thi thử 40 câu · 50 phút","Mô phỏng đúng áp lực phòng thi cuối kỳ HCMUT: không dùng tài liệu, tự nộp khi hết giờ, câu bỏ trống tính 0 điểm.")+resume()+`<div class="twocol"><section class="panel"><div class="chapter">Cấu trúc phân tầng chuẩn bài giảng</div><h2>Triết học Mác – Lênin</h2><p class="lede">Mỗi đề lấy đúng <b>40 câu</b> theo tỷ trọng thực tế: <b>8 câu Chương 1 (20%) · 18 câu Chương 2 (45%) · 14 câu Chương 3 (35%)</b>, bắt buộc phủ kín <b>14/14 chủ đề</b>, ưu tiên câu bạn ít gặp nhất và loại trừ câu hỏi của <b>2 đề thi gần nhất</b>.</p><div class="actions"><button class="btn dark" data-start="exam">Bắt đầu thi · 50 phút →</button>${link("cheat","Chiến thuật chia 3 vòng 50p ★","btn")}</div></section><section class="panel"><h3>Lịch sử thi thử gần đây</h3>${data.history.length?data.history.slice(-6).reverse().map(h=>`<div class="splitline"><span>${new Date(h.time).toLocaleString("vi-VN",{day:"2-digit",month:"2-digit",hour:"2-digit",minute:"2-digit"})}</span><b>${h.score}/${h.total} câu (${Number((10*h.score/Math.max(h.total,1)).toFixed(2)).toLocaleString("vi-VN")}đ)</b></div>`).join(""):`<p class="lede">Điểm số và phân tích từng chương sẽ xuất hiện ngay sau khi bạn nộp đề đầu tiên.</p>`}<p class="sub">${Math.min(2,streak())}/2 đề đạt 40/40 liên tiếp (tổng đã đạt ${count(data.history,h=>h.total===examCount&&h.score===h.total)} đề 10 điểm).</p></section></div>`;
}
function priority(q){
 if(q.practiceOnly)return 5;
 const s=st(q);
 if(due(q))return 0;
 if(!s.seen)return 1;
 if(mastered(q))return 4;
 if(s.due>Date.now())return 3;
 return 2;
}
function pick(arr,n){return shuffle(arr).sort((a,b)=>priority(a)-priority(b)||st(a).seen-st(b).seen).slice(0,n)}
function mixedExam(){
 const prevList=Array.isArray(data.previousExams)&&data.previousExams.length?data.previousExams:data.previousExam?[data.previousExam]:data.last?.mode==="exam"?[data.last.items.map(it=>it.id)]:[];
 const recent=new Set(prevList.slice(-2).flat());
 const quotas=[8,18,14];
 const picked=new Set();
 const rank=arr=>shuffle(arr).sort((a,b)=>Number(recent.has(a.id))-Number(recent.has(b.id))||st(a).seen-st(b).seen);
 const items=chapters.flatMap((_,i)=>{
  const ch=i+1,size=quotas[i];
  const chPool=assessed.filter(q=>q.ch===ch);
  const chPicked=[];
  const take=(arr,n)=>{for(const q of rank(arr)){if(chPicked.length>=size||n<=0)break;if(!picked.has(q.id)){picked.add(q.id);chPicked.push(q);n--}}};
  const chTopics=LESSONS.map((l,t)=>l.ch===ch?t:-1).filter(t=>t>=0);
  for(const t of chTopics){
   if(!chPicked.some(q=>q.t===t)){
    const tPool=chPool.filter(q=>q.t===t);
    take(tPool.length?tPool:assessed.filter(q=>q.t===t),1);
   }
  }
  const targetSlides=ch===1?2:ch===2?5:4;
  const targetBk=ch===1?2:ch===2?4:3;
  const targetApp=ch===1?1:2;
  take(chPool.filter(q=>q.s==="slides"),Math.max(0,targetSlides-count(chPicked,q=>q.s==="slides")));
  take(chPool.filter(q=>q.s==="bk"),Math.max(0,targetBk-count(chPicked,q=>q.s==="bk")));
  take(chPool.filter(applied),Math.max(0,targetApp-count(chPicked,applied)));
  if(ch===1)take(chPool.filter(q=>q.s==="guide"),Math.max(0,1-count(chPicked,q=>q.s==="guide")));
  take(chPool,size-chPicked.length);
  if(chPicked.length<size)take(assessed,size-chPicked.length);
  return chPicked;
 });
 return shuffle(items);
}
function ask(title,msg,action,accept){const d=$("#dialog");d.querySelector("h2").textContent=title;$("#dialogMsg").textContent=msg;$("#confirm").textContent=accept;dialogAction=action;d.showModal();$("#cancel").focus()}
$("#cancel").onclick=()=>$("#dialog").close();$("#confirm").onclick=()=>{const fn=dialogAction;$("#dialog").close();if(fn)fn()};$("#dialog").addEventListener("close",()=>dialogAction=null);
function start(mode,items,title,topic){if(!items.length)return;const launch=()=>{if(topic!=null)data.read[topic]=true;data.active={mode,title,i:0,deadline:mode==="exam"?Date.now()+examMinutes*60_000:null,items:items.map(q=>({id:q.id,order:shuffle(q.o.map((_,i)=>i)),pick:null,flag:false,locked:false}))};save();go("quiz")};if(data.active){ask("Mở bộ câu mới?","Bộ đang làm sẽ kết thúc. Các câu luyện đã kiểm tra vẫn được lưu vào tiến độ.",launch,"Mở bộ mới")}else launch()}
function apply(q,it){
 const s=st(q),correct=it.pick===q.k,confident=correct&&!it.flag&&!it.usedWords,now=Date.now();
 const record={...s,seen:s.seen+1,right:s.right+Number(correct),run:confident?s.run+1:0};
 if(q.practiceOnly){
  data.stats[q.id]={...record,review:false,due:0};
  return;
 }
 const first=confident?(s.firstConfident??now):null;
 const retained=confident&&(s.retained===true||now-first>=recallInterval);
 const dueAt=confident?(retained?0:first+recallInterval):now+600000;
 data.stats[q.id]={...record,firstConfident:first,retained,review:!confident||(s.review&&!retained),due:dueAt};
 if(!confident){
  data.weak[q.t]=2;
 }else if(data.weak[q.t]){
  const rem=typeof data.weak[q.t]==="number"?data.weak[q.t]:2;
  if(rem>1){
   data.weak[q.t]=rem-1;
  }else{
   const topicApp=assessed.filter(x=>x.t===q.t&&applied(x));
   const okApp=applied(q)||!topicApp.length||topicApp.some(x=>x.id===q.id||st(x).run>0||mastered(x));
   if(okApp)delete data.weak[q.t];
   else data.weak[q.t]=1;
  }
 }
}
function sourceNote(q){
 if(q.s==="slides"&&q.pg)return "Câu hỏi theo bài giảng · "+slideLink(q.ch,q.pg);
 if(q.s==="guide")return "Câu tự soạn theo định hướng · "+docLink(2,q.pg||12,"Đề cương");
 if(q.s==="pdf")return docLink(q.doc??0,q.pg||1,q.doc===2?"Đề cương":q.doc?"Sơ đồ lý thuyết":"Ôn Triết 242");
 if(q.s==="bk")return "Đối chiếu tệp gốc · "+esc(q.ref||"BK-LMS");
 if(q.doc!=null&&q.pg)return docLink(q.doc,q.pg,q.doc>=3?"Slide chương "+(q.doc-2):q.doc===2?"Đề cương":q.doc===1?"Sơ đồ lý thuyết":"Ôn Triết 242");
 if(q.pg&&q.ch)return "Đối chiếu bài giảng · "+slideLink(q.ch,q.pg);
 return "Tình huống vận dụng · "+docLink(LESSONS[q.t]?.doc??1,LESSONS[q.t]?.page||1,"Ôn khái niệm");
}
function feedback(q,it){
 let ok=it.pick===q.k;
 const extraSlide=q.slideRef&&!(q.s==="slides"&&q.slideRef[0]===q.ch&&q.slideRef[1]===q.pg)?" · Đọc đối chiếu: "+slideLink(...q.slideRef):"";
 return `<div class="feedback ${ok?"":"bad"}" role="status"><b>${q.practiceOnly?"Đáp án LMS đã chấm":ok?"Chính xác":"Đáp án đúng"} · ${esc(q.o[q.k])}</b><p>${esc(q.e)}</p><small>${sourceNote(q)}${extraSlide}</small></div><details class="review-art"><summary>Xem tranh cùng chủ đề</summary>${topicPicture(q.t)}</details>`;
}
function clockText(ms){let s=Math.max(0,Math.ceil(ms/1000));return `${String(Math.floor(s/60)).padStart(2,"0")}:${String(s%60).padStart(2,"0")}`}
function quiz(){const x=data.active;if(!x)return header("Phiên học","Chưa có bài đang làm")+link("practice","Chọn bộ luyện");const it=x.items[x.i],q=byId.get(it.id),ex=x.mode==="exam",locked=it.locked;
 return `<div class="questionbox"><div class="splitline"><span class="chapter">${esc(x.title)}</span>${ex?`<span class="timer">◷ <span id="clock">${clockText(x.deadline-Date.now())}</span></span>`:link("practice","Lưu & rời bài","textlink")}</div><div class="splitline"><b>Câu ${x.i+1} / ${x.items.length}</b><span class="sub">${ex?"Đã chọn":"Đã kiểm tra"} ${count(x.items,a=>ex?a.pick!=null:a.locked)}/${x.items.length}</span></div>${progress(count(x.items,a=>ex?a.pick!=null:a.locked),x.items.length)}<article class="panel"><div class="badges">${badge("Chương "+q.ch)}${badge(sources[q.s]||"Câu hỏi trọng tâm")}${q.killer?badge("Phân loại 9–10"):""}${q.practiceOnly?badge("Chỉ đối chiếu đáp án LMS"):""}</div><h2>${esc(q.q)}</h2>${ex?"":'<button type="button" class="word-help" data-words>Tra từ trong câu và các lựa chọn</button>'}${it.order.map((k,i)=>{let status=locked&&k===q.k?"good":locked&&it.pick===k?"bad":it.pick===k?"pick":"";return `<button class="choice ${status}" data-choice="${k}" aria-pressed="${it.pick===k}" ${locked?"disabled":""}><span>${"ABCD"[i]}</span>${esc(q.o[k])}</button>`}).join("")}
 <label class="flag"><input type="checkbox" id="flag" ${it.flag?"checked":""} ${locked||it.usedWords?"disabled":""}> <span>${it.usedWords?"Đã tra nghĩa · ôn lại câu này":"Chưa chắc · đánh dấu để ôn lại"}</span></label>${locked?feedback(q,it):""}
 <div class="actions">${ex?`${x.i>0?'<button class="btn" data-step="-1">← Câu trước</button>':""}${x.i<x.items.length-1?'<button class="btn dark" data-step="1">Câu tiếp →</button>':""}<button class="btn" data-submit>Nộp bài</button>`:locked?`<button class="btn dark" data-step="1">${x.i===x.items.length-1?"Xem kết quả":"Câu tiếp →"}</button>`:`<button class="btn dark" data-check ${it.pick==null?"disabled":""}>Kiểm tra đáp án</button>`}</div></article>
 ${ex?`<div class="panel"><b>Chọn câu</b><div class="numbers">${x.items.map((v,i)=>`<button class="navq ${v.pick!=null?"done":""} ${i===x.i?"current":""}" data-jump="${i}" aria-label="Câu ${i+1}${v.flag?", chưa chắc":""}${v.pick!=null?", đã chọn":", chưa chọn"}">${i+1}${v.flag?" ⚑":""}</button>`).join("")}</div></div>`:""}</div>`}
function finish(timed=false){
 let x=data.active;if(!x)return;let ex=x.mode==="exam",score=0;
 const missedTopics=new Set();
 for(const it of x.items){
  let q=byId.get(it.id);
  if(it.pick===q.k)score++;
  if(ex){
   if(!q.practiceOnly&&(it.pick!==q.k||it.flag))missedTopics.add(q.t);
   apply(q,it);
  }
 }
 if(ex){
  for(const t of missedTopics)data.weak[t]=2;
  const ids=x.items.map(it=>it.id);
  data.previousExam=ids;
  const prev=Array.isArray(data.previousExams)?data.previousExams:[];
  data.previousExams=[...prev.slice(-1),ids];
  data.history.push({score,total:x.items.length,time:Date.now()});
 }
 data.last={...x,score,timed};data.active=null;save();if($("#dialog").open)$("#dialog").close();go("results");
}
function chapterReview(session){
 const rows=chapters.map((name,i)=>{
  const items=session.items.filter(it=>byId.get(it.id).ch===i+1);
  if(!items.length)return "";
  const right=items.filter(it=>it.pick===byId.get(it.id).k).length;
  const revisit=items.filter(it=>it.flag||it.pick!==byId.get(it.id).k);
  const topics=uniq(revisit.map(it=>byId.get(it.id).t));
  return `<div class="resultrow"><b>Chương ${i+1} · ${right}/${items.length} đúng</b><p>${topics.length?"Chủ đề cần xem lại: "+topics.map(t=>link("lesson/"+t,esc(LESSONS[t].name),"textlink")).join(" · "):"Bạn đã làm đúng và không đánh dấu phân vân ở tất cả câu của chương này."}</p></div>`;
 }).join("");
 return `<section class="panel reading"><h2>Bạn cần ôn lại chương nào?</h2>${rows}<div class="actions">${link("day/"+(session.mode==="exam"?1:0),"Quay lại lịch 48 giờ","btn")}${link("cheat","Tờ A4 Cấm Sai ★","textlink")}</div></section>`;
}
function results(){const r=data.last;if(!r)return header("Kết quả","Chưa có bài đã hoàn thành")+link("practice","Vào luyện tập");
 const missed=r.items.filter(it=>it.pick!==byId.get(it.id).k||it.flag),weak=uniq(missed.map(it=>byId.get(it.id).t));
 return header("Kết quả · "+esc(r.title),r.timed?"Hết giờ làm bài":"Đã hoàn thành")+`<div class="twocol"><div class="panel"><div class="score">${Number((10*r.score/r.items.length).toFixed(2)).toLocaleString("vi-VN")}<small class="big">/10</small></div><b>${r.score}/${r.items.length} câu đúng</b><p class="sub">${count(r.items,it=>it.pick==null)} bỏ trống · ${count(r.items,it=>it.flag)} đánh dấu chưa chắc</p></div><div class="panel"><h3>Bước tiếp theo</h3><p class="sub">${weak.length?weak.map(t=>link("lesson/"+t,esc(LESSONS[t].name),"textlink")).join(" · "):"Bạn đã trả lời đúng và chắc chắn toàn bộ câu trong bộ này."}</p><div class="actions">${missed.length?'<button class="btn dark" data-retry>Làm lại ngay các câu sai & phân vân</button>':r.mode==="exam"?'<button class="btn dark" data-start="exam">Làm tiếp đề chuẩn mới →</button>':link("practice","Mở bộ luyện mới →","btn dark")}${link("home","Tổng quan")}</div></div></div>${chapterReview(r)}<div class="sectionhead"><h2>Xem lại từng câu</h2></div><div class="review">${r.items.map((it,i)=>{let q=byId.get(it.id),ok=it.pick===q.k;return `<details class="resultrow"><summary>${i+1}. ${ok?"Đúng":"Sai"}${it.flag?" · Chưa chắc":""} — ${esc(q.q)}</summary><p>Bạn chọn <b>${it.pick==null?"(bỏ trống)":esc(q.o[it.pick])}</b></p>${feedback(q,it)}</details>`}).join("")}</div>`}
function tick(){let x=data.active;if(!x||x.mode!=="exam")return;if(Date.now()>=x.deadline){finish(true);return}if($("#clock"))$("#clock").textContent=clockText(x.deadline-Date.now())}
let lastView="";
function render(){let [r="home",sub=""]=(location.hash.slice(1)||"home").split("/");const closedBook=data.active?.mode==="exam"&&data.active.items.length===examCount;
 if(closedBook&&r!=="quiz"){r="quiz";history.replaceState(null,"","#quiz")}
 let i=Number(sub),page=r;
 if(r==="intro"||r==="drill")page="understand";if(r==="lesson")page="lessons";if(r==="day")page="home";if(r==="quiz"||r==="results")page=(r==="quiz"?data.active:data.last)?.mode==="exam"?"exam":"practice";
 if(!(page in pages)){r=page="home"}$("#crumb").textContent=pages[page][0];$("#nav").innerHTML=Object.entries(pages).filter(([k])=>!closedBook||k==="exam").map(([k,[n,s]])=>`<a href="#${closedBook?"quiz":k}" ${k===page?'aria-current="page"':""}><span class="symbol" aria-hidden="true">${s}</span>${n}</a>`).join("");
 if(r==="practice"&&lastView!==location.hash)parsePractice(sub);
 main.innerHTML=r==="home"?home():r==="pictures"?visualPage():r==="day"?day(i===1||i===2?1:0):r==="understand"?drillMenu():r==="intro"?introPage(i):r==="drill"?(INTRO[i]&&!data.intro?.[i]?.done?introPage(i):drillView(i)):r==="lessons"?lessons():r==="lesson"?lesson(LESSONS[i]?i:0):r==="practice"?practice():r==="exam"?exam():r==="cheat"?(typeof cheatPage==="function"?cheatPage():header("Chốt điểm 10","Tờ A4 Cấm Sai đang nạp...")):r==="quiz"?quiz():r==="results"?results():r==="syllabus"?syllabus():documents();
 prepareWords(r);
 if(lastView!==location.hash){window.scrollTo(0,0);main.focus({preventScroll:true})}lastView=location.hash}
main.addEventListener("change",e=>{let el=e.target;if(el.matches('input[name="drill-concept"],input[name="drill-reason"]')){drillInput(el);return}if(el.id==="flag"&&data.active){data.active.items[data.active.i].flag=el.checked;save();if(data.active.mode==="exam")render()}else if(Object.hasOwn(pref,el.id)){pref[el.id]=el.id==="size"?Number(el.value):el.value;if(el.id==="mode"&&el.value==="weak")pref.source="all";render()}});
main.addEventListener("click",e=>{const anchor=e.target.closest("a[href^='#practice/']");if(anchor&&anchor.hash===location.hash){parsePractice(anchor.hash.split("/")[1]);render();return}let b=e.target.closest("button");if(!b)return;if(data.active?.mode==="exam"&&Date.now()>=data.active.deadline){finish(true);return}
 if(b.matches("[data-picture-pick],[data-picture-next],[data-picture-block],[data-picture-retry]")){visualClick(b);return}
 if(b.hasAttribute("data-workshop")){switchWorkshop(b);return}
 if(b.matches("[data-intro-option],[data-intro-next],[data-intro-reset]")){introClick(b);return}
 if(b.matches("[data-transfer],[data-drill-check],[data-drill-next],[data-drill-reset]")){drillClick(b);return}
 const a=b.dataset,x=data.active,it=x?.items[x.i];
 if("checkpoint" in a){checkpoint();return}
 if("gaps" in a){start("practice",shuffle(BANK.filter(q=>q.id.startsWith("hai-ngay-"))),"Đổi dữ kiện theo slide");return}
 if("killer" in a){
  const poolK=assessed.filter(q=>q.killer||q.id.startsWith("chot10-")||q.id.startsWith("hai-ngay-")||applied(q));
  const picked=shuffle(poolK).sort((p,q)=>priority(p)-priority(q)||Number(Boolean(q.killer))-Number(Boolean(p.killer))||st(p).seen-st(q).seen).slice(0,20);
  start("practice",picked,"Chốt chặn điểm 10");return;
 }
 if("unseenCh" in a){
  const ch=+a.unseenCh,chAll=assessed.filter(q=>q.ch===ch),unseen=chAll.filter(q=>!st(q).seen);
  start("practice",pick(unseen.length?unseen:chAll,30),`Chương ${ch} · ${unseen.length?"Quét câu chưa gặp":"Ôn củng cố"}`);return;
 }
 if("day" in a)go("day/"+a.day);
 else if("read" in a){data.read[a.read]=true;save();render()}
 else if("topic" in a){
  let t=+a.topic,tPool=assessed.filter(q=>q.t===t),batch=pick(tPool,10);
  if(data.weak[t]&&!batch.some(applied)){
   const appQ=pick(tPool.filter(applied),2);
   batch=[...batch.slice(0,Math.max(0,10-appQ.length)),...appQ];
  }
  start("practice",batch,LESSONS[t].name,t);
 }
 else if(a.start==="exam")start("exam",mixedExam(),"Thi thử tổng hợp");
 else if(a.start==="practice")start("practice",pick(pool(),pref.size),"Luyện tập");
 else if("retry" in a){start("practice",shuffle(data.last.items.filter(it=>it.flag||it.pick!==byId.get(it.id).k).map(it=>byId.get(it.id))),"Làm lại câu cần ôn")}
 else if("choice" in a&&it&&!it.locked){it.pick=+a.choice;save();render();main.querySelector('[data-choice="'+a.choice+'"]')?.focus({preventScroll:true})}
 else if("check" in a&&it&&!it.locked&&it.pick!=null&&x.mode!=="exam"){apply(byId.get(it.id),it);it.locked=true;save();render();main.querySelector("[data-step]")?.focus({preventScroll:true})}
 else if("step" in a&&x){if(x.i+Number(a.step)>=x.items.length){finish();return}x.i=Math.max(0,x.i+Number(a.step));save();render();window.scrollTo(0,0)}
 else if("jump" in a&&x){x.i=+a.jump;save();render();window.scrollTo(0,0)}
 else if("submit" in a&&x){let remaining=count(x.items,it=>it.pick==null);ask("Nộp bài thi thử?",remaining?`Bạn còn ${remaining} câu chưa chọn. Mỗi câu bỏ trống được tính 0 điểm.`:"Bạn đã chọn đáp án cho tất cả câu. Nộp để xem điểm và lời giải.",()=>finish(),"Nộp bài")}});
window.addEventListener("hashchange",render);document.addEventListener("visibilitychange",()=>{if(!document.hidden)tick()});render();tick();setInterval(tick,500);
