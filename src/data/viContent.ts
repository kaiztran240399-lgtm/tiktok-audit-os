// ============================================================
// VI CONTENT — Vietnamese translations for demo data strings
// Used as overrides when lang === 'vi'
// ============================================================

export const viExecutiveKPIs = {
  topRisks: [
    'Phụ thuộc quá mức vào Paid Ads (52.6% GMV) — rủi ro biên lợi nhuận khi mở rộng quy mô',
    'Night Cream & Eye Cream có ROAS dưới 4x — tiêu ngân sách mà không mang lại lợi nhuận',
    'Kho nội dung video quá tập trung — 3 video chiếm 68% doanh thu từ paid ads',
    'CPA của Sunscreen ở mức 68k so với tối đa 82k — biên độ an toàn chỉ còn 14k/đơn',
    'CPA trung bình 56.7k đang tăng (+8% so với T10) — dấu hiệu nội dung bão hòa đang đến gần',
  ],
  topOpportunities: [
    'Lip Gloss duy trì ROAS 11x+ ổn định — sẵn sàng tăng ngân sách gấp 2 ngay tuần này',
    'Retargeting Glow Serum đạt ROAS 19.9x — đang bị cấp ngân sách thiếu 3x so với mức tối ưu',
    'Kênh Affiliate tăng trưởng +51% MoM — recruit thêm 30 KOC có thể thêm 40M GMV/tháng',
    'Starter Kit Bundle đạt ROAS 4.7x chưa cần tối ưu — đòn bẩy AOV chưa được khai thác đúng mức',
    'GMV từ khách hàng quay lại chỉ 6.3% — nâng lên 12% là tương đương thêm 50M VND GMV/tháng',
  ],
};

export const viBottlenecks: Record<string, {
  title: string;
  problem: string;
  whyItMatters: string;
  evidence: string;
  businessRisk: string;
  recommendedFix: string;
  timeToFix?: string;
}> = {
  BN001: {
    title: 'Eye Cream & Night Cream: Đang Đốt Tiền — CPA Vượt Ngưỡng Tối Đa 2.4x',
    problem: 'Eye Cream (SKU009) và Night Cream (SKU010) đang chạy paid ads với CPA lần lượt là 350,000 VND và 210,000 VND — trong khi mức CPA tối đa cho phép dựa trên biên lợi nhuận chỉ là 148,000 VND và 162,000 VND. Mỗi đơn hàng từ paid đang tạo ra lỗ thực tế.',
    whyItMatters: 'Bài toán rất đơn giản: CPA Eye Cream 350k – mức tối đa 148k = lỗ 202,000 VND mỗi đơn. Với ~7 đơn/tuần, doanh nghiệp đang mất 1.4M VND/tuần chỉ từ SKU này — trước khi tính Night Cream. Đây không phải vấn đề tối ưu, đây là vấn đề cấu trúc lợi nhuận.',
    evidence: 'SKU009 Eye Cream: CPA thực tế 350k vs tối đa 148k → lỗ 202k/đơn × 7 đơn/tuần = 1.4M VND/tuần bị đốt. SKU010 Night Cream: ROAS 3.37x vs tối thiểu 4.2x cần thiết. Tổng chi phí paid T12 cho 2 SKU này: ~16.2M VND. Thiệt hại ước tính: ~9.8M VND trong tháng này.',
    businessRisk: 'Nếu tăng ngân sách, tổn thất tăng theo tỷ lệ thuận. Nguy hiểm hơn: các SKU này tạo ra ảo giác tăng trưởng GMV mà không có lợi nhuận thực. Báo cáo doanh thu đẹp — nhưng dòng tiền thực đang âm ở mỗi đơn hàng từ paid.',
    recommendedFix: 'Tắt ngay paid ads cho Eye Cream — không cần phân tích thêm. Hạ Night Cream xuống affiliate-only với mức commission tối đa 12%. Chuyển toàn bộ 16M VND ngân sách giải phóng sang: 60% → retargeting Glow Serum (C002), 40% → scale Lip Gloss (C001).',
    timeToFix: '1–2 ngày',
  },
  BN002: {
    title: 'Rủi Ro Tập Trung Nội Dung — 3 Video Đang Gánh Toàn Bộ Paid Revenue',
    problem: 'Ba video (CR001, CR005, CR010) chiếm 68% hiệu suất paid ads. CR001 đã chạy 6+ tuần liên tục — vượt quá vòng đời điển hình của nội dung TikTok (3–4 tuần). Phần còn lại của kho nội dung video đang testing hoặc thua lỗ, không có video thắng mới trong 14 ngày qua.',
    whyItMatters: 'Nội dung TikTok bão hòa theo đường cong S — không phải tuyến tính. Tuần 1–2: hiệu suất ổn định. Tuần 3–4: CTR giảm nhẹ, CPA tăng 8–15%. Tuần 5–6: engagement sụp, CPA tăng 30–50%. Tuần 7+: collapse hoàn toàn. CR001 đang ở cuối vòng đời này ngay bây giờ.',
    evidence: 'Tốc độ sản xuất hiện tại: 2.1 video mới/tuần (chuẩn ngành để tăng trưởng bền vững: 6–8/tuần). Tỷ lệ thắng của video đã test: 30% (mục tiêu lành mạnh: 40%+). CR001 tuần 6: thumb-stop rate giảm từ 32% → 24%, CPA tăng từ 41k → 53k trong 3 tuần gần nhất.',
    businessRisk: 'Kịch bản thực tế nhất trong 2–4 tuần tới: CR001 + CR005 collapse → không có video thắng thay thế → CPA tăng 35–50% → buộc phải cắt ngân sách hoặc chấp nhận lỗ. Trần tăng trưởng đang đến gần nhanh hơn tốc độ team xây dựng nguồn nội dung mới.',
    recommendedFix: 'Tuần này: Brief ngay 5 KOC mới với 3 hook angle khác biệt cho Glow Serum và Lip Gloss. Tháng này: Xây dựng lịch sản xuất 6 concept/tuần với template hook đã được kiểm chứng. Thiết lập ngưỡng tự động: khi CPA tăng >20% so với baseline → tự động test creative mới.',
    timeToFix: '2–4 tuần',
  },
  BN003: {
    title: 'Paid Ads Chiếm 52.6% GMV — Mô Hình Kinh Doanh Mong Manh',
    problem: 'Hơn một nửa tổng GMV đến từ paid ads, trong khi organic (6.9%) và khách hàng quay lại (6.3%) gần như không đáng kể. Doanh nghiệp đang vận hành như một "paid media machine" — tắt quảng cáo là tắt doanh thu.',
    whyItMatters: 'Mỗi 1% tăng CPM (chi phí hiển thị) hoặc mỗi lần TikTok điều chỉnh thuật toán đều ảnh hưởng trực tiếp đến 52.6% tổng doanh thu. Không có kênh nào đóng vai trò bộ đệm. Mô hình này không thể scale hiệu quả — khi tăng paid spend, biên lợi nhuận sẽ co lại, không mở rộng.',
    evidence: 'Paid ads: 52.6% GMV. Khách quay lại: 6.3% GMV. Organic: 6.9% GMV. Chuẩn ngành cho TikTok beauty brand bền vững: paid <40%, organic + quay lại >25%. Khoảng cách: cần dịch chuyển 20–25% GMV sang kênh không phụ thuộc paid trong 60–90 ngày.',
    businessRisk: 'Ba rủi ro cụ thể trong 90 ngày tới: (1) TikTok tăng CPM mùa Q1 → CPA tăng tự động; (2) bão hòa nội dung → performance sụp; (3) đối thủ tăng bid → auction price tăng. Không có kênh bù đắp nào.',
    recommendedFix: 'Ba đòn bẩy song song: (1) Affiliate từ 19.6% → 28% GMV qua recruit 30 KOC mới; (2) Livestream từ 12% → 18% GMV với lịch 2x/tuần có cấu trúc; (3) CRM từ 6.3% → 12% GMV qua chuỗi Zalo OA sau mua. Mục tiêu tổng: paid share xuống 42% cuối Q1.',
    timeToFix: '6–8 tuần',
  },
  BN004: {
    title: 'CVR Dưới 1% Cho 4 SKU — Đang Lãng Phí 40–60% Giá Trị Traffic Đang Trả',
    problem: 'Sunscreen (0.73%), Night Cream (0.56%), Vitamin C Mask (0.64%) và Eye Cream (0.36%) đều có tỷ lệ chuyển đổi dưới 1%. So sánh với Lip Gloss 1.69% và Glow Serum 1.46% — khoảng cách này là vấn đề trang sản phẩm và định vị giá, không phải vấn đề quảng cáo.',
    whyItMatters: 'Khi Lip Gloss convert 1.69% và Eye Cream chỉ convert 0.36%, điều đó có nghĩa là với cùng 1,000 lượt click, Lip Gloss tạo ra 17 đơn trong khi Eye Cream chỉ tạo ra 4 đơn. Mỗi VND chi cho traffic đến Eye Cream chỉ hiệu quả bằng 21% so với Lip Gloss.',
    evidence: 'CVR so sánh: Eye Cream 0.36% vs Lip Gloss 1.69% = kém hiệu quả 4.7x. Night Cream 0.56% vs Glow Serum 1.46% = kém 2.6x. Nếu nâng CVR Eye Cream lên 1%: +17 đơn/1,000 click, tương đương giảm CPA từ 350k xuống 127k — dưới ngưỡng tối đa 148k.',
    businessRisk: 'Với mỗi VND chi cho traffic đến các SKU này, 40–60% giá trị đang bị mất ngay tại trang sản phẩm. Tăng ngân sách quảng cáo mà không sửa CVR là bơm nước vào xô thủng.',
    recommendedFix: 'Audit trang sản phẩm 4 SKU theo checklist: (1) Ảnh hero và video demo; (2) Số lượng và chất lượng review; (3) Cấu trúc giá neo và hiển thị giảm giá; (4) Bullet benefits theo pain point; (5) Flash offer và urgency trigger. A/B test giá: thử tăng 5–10% với better social proof. Mục tiêu CVR 1.0%+ trước khi tăng ngân sách bất kỳ SKU nào.',
    timeToFix: '1–2 tuần',
  },
  BN005: {
    title: 'Retargeting ROAS 19.9x Đang Bị Cấp Ngân Sách Thiếu 3x So Với Mức Tối Ưu',
    problem: 'Chiến dịch retargeting (C002) đang đạt ROAS 19.9x — gấp 4.2x so với ROAS trung bình danh mục — nhưng chỉ nhận 8.4M VND/tháng (5.2% tổng ngân sách). Đây là hoạt động ROI cao nhất trong toàn bộ danh mục đang bị bỏ đói.',
    whyItMatters: 'Bài toán thực tế: 8.4M VND đang tạo ra 167M VND GMV (19.9x). Nếu tăng lên 18M VND (chỉ tăng 9.6M VND từ ngân sách giải phóng của BN001): dự kiến tạo ra 358M VND GMV — tăng thêm 191M VND. Đây không phải ước tính lạc quan — đây là ngoại suy tuyến tính bảo thủ từ ROAS đã xác nhận.',
    evidence: 'Chi tiêu retargeting hiện tại: 8.4M VND/tháng = 5.2% tổng. ROAS retargeting: 19.9x vs danh mục 4.7x. Ngưỡng tối ưu ước tính: 15–18% tổng ngân sách (24–29M VND/tháng). Khoảng cách ngân sách: đang thiếu cấp ít nhất 15.6–20.6M VND/tháng so với mức tối ưu.',
    businessRisk: 'Mỗi ngày không tăng ngân sách retargeting = tiếp tục để người mua có intent cao tự rời đi mà không convert. Warm audience có thời hạn — sau 7–14 ngày, họ nguội lạnh và chi phí retarget tăng lên. Chi phí cơ hội đang chạy theo thời gian thực.',
    recommendedFix: 'Ngay hôm nay: Tăng ngân sách C002 từ 8.4M → 18M VND/tháng. Nguồn ngân sách: từ 16.2M VND giải phóng của BN001 (Eye Cream + Vitamin C Mask). Tuần tới: Mở rộng audience window lên 14D và 30D. Tạo bộ 3 video retargeting chuyên biệt với thông điệp urgency mạnh hơn: "Bạn đã xem — đây là lý do nên mua ngay hôm nay."',
    timeToFix: '1–3 ngày',
  },
  BN006: {
    title: 'Vitamin C Mask: Mỗi Đơn Hàng Từ Paid Đang Lỗ 32,000 VND',
    problem: 'Vitamin C Mask có biên đóng góp trước quảng cáo chỉ 68,000 VND/đơn (sau COGS, packaging, shipping, affiliate, gift). CPA thực tế từ paid ads: 100,000 VND. Mỗi đơn hàng có paid touch: lỗ ròng 32,000 VND — chưa tính chi phí overhead.',
    whyItMatters: 'Không phải vấn đề tối ưu — đây là vấn đề số học. Dù tối ưu quảng cáo giỏi đến đâu, biên 68k không thể hỗ trợ CPA paid bền vững. SKU này cần tái định vị giá hoặc cấu trúc chi phí trước khi chạy paid ads.',
    evidence: 'CPA tối đa cho phép tính từ biên: 68,000 VND. CPA thực tế: 100,000 VND. Lỗ mỗi đơn paid: 32,000 VND × ~62 đơn paid T12 = 1.98M VND bị mất trong tháng này. Chi tiêu paid cho SKU này: 6.2M VND/tháng. Mỗi tuần chậm trễ: ~495,000 VND bị đốt thêm.',
    businessRisk: 'Số tiền nhỏ nhưng tư duy nguy hiểm: cho phép tồn tại SKU lỗ paid trong danh mục là thiết lập tiền lệ xấu cho quy trình cấp ngân sách. SKU này cũng đang chiếm ngân sách mà đáng ra phải chảy sang SKU001 hoặc SKU003.',
    recommendedFix: 'Vài giờ hôm nay: Tắt paid ads cho Vitamin C Mask trong TikTok Ads Manager. Bán hàng tồn kho qua affiliate (commission 8–10%) hoặc bundle với Glow Serum. Nếu muốn giữ SKU: tăng giá bán lên 149,000 VND (hiện 129,000 VND) → biên tăng lên ~95,000 VND → CPA paid khả thi trở lại.',
    timeToFix: 'Vài giờ',
  },
};

export const viActions: Record<string, {
  title: string;
  description: string;
  expectedImpact: string;
  owner: string;
  reasoning: string;
  successMetric?: string;
  week1Steps?: string[];
}> = {
  A001: {
    title: 'Tắt ngay paid ads — Eye Cream & Vitamin C Mask (Thực hiện Sáng Thứ Hai)',
    description: 'Bước 1: Vào TikTok Ads Manager → Chiến dịch → Lọc theo SKU009 và SKU006. Bước 2: Tạm dừng toàn bộ ad group đang chạy cho 2 SKU này (không xóa — giữ data). Bước 3: Chuyển ngay toàn bộ ngân sách giải phóng (16.2M VND/tháng): 9.7M VND → tăng C002 (retargeting Serum), 6.5M VND → tăng C001 (Lip Gloss scale). Kiểm tra lại dashboard sau 24 giờ để xác nhận CPA danh mục cải thiện.',
    expectedImpact: 'Dừng 1.4M VND/tuần đang bị lỗ. Ngân sách 16.2M VND được phân bổ sang ROAS 11x+ và 19.9x → ước tính tăng 35–50M VND GMV/tháng từ cùng ngân sách tổng.',
    owner: 'Performance Marketer',
    reasoning: 'CPA Eye Cream 350k lỗ 202k/đơn. CPA Vitamin C Mask 100k lỗ 32k/đơn. Không có tối ưu nào sửa được vấn đề biên lợi nhuận cấu trúc. Mỗi ngày chậm = thêm ~200k VND bị đốt.',
    successMetric: 'C007 và C009 dừng hoàn toàn. Zero spend sau ngày 2. 16M VND/tháng giải phóng. CPA portfolio tổng giảm từ 56.7k.',
    week1Steps: [
      'Vào TikTok Ads Manager → tạm dừng Campaign C007 (Vitamin C) và C009 (Eye Cream)',
      'Chụp màn hình kết quả trước khi dừng để baseline comparison',
      'Chuyển toàn bộ ngân sách tiết kiệm được sang Campaign C002 (Glow Serum Retargeting)',
    ],
  },
  A002: {
    title: 'Tăng ngân sách retargeting lên 18% tổng chi tiêu ngay tuần này',
    description: 'Phân bổ cụ thể: Lấy 9.7M VND từ ngân sách giải phóng BN001 → tăng C002 từ 8.4M → 18.1M VND/tháng. Mở rộng audience: thêm segment 14D view + 30D ATC bên cạnh 7D hiện tại. Tạo 2 video retargeting mới với thông điệp "Bạn đã xem — tại sao nên mua ngay": (1) urgency offer ("Chỉ còn hôm nay: combo 2 sản phẩm giảm thêm 15%"), (2) social proof ("1,247 người đã mua tuần này"). Đặt frequency cap: tối đa 3 lần/người/tuần để tránh bão hòa.',
    expectedImpact: 'Tăng từ 8.4M → 18.1M VND chi: ước tính doanh thu retargeting từ 167M → 360M VND/tháng (dựa trên ROAS 19.9x đã xác nhận). Cải thiện ROAS danh mục tổng từ 4.7x → 5.5x+.',
    owner: 'Performance Marketer',
    reasoning: 'ROAS 19.9x = cứ 1 VND bỏ vào tạo ra 19.9 VND doanh thu. Warm audience đang nguội lạnh theo thời gian thực. Mỗi ngày trì hoãn là bỏ lỡ cơ hội chuyển đổi người dùng có intent cao nhất.',
    successMetric: 'C002 nhận ≥15% tổng ngân sách (tối thiểu 24M/tháng). ROAS retargeting duy trì ≥15x. Doanh thu incremental +25M trong tuần đầu.',
    week1Steps: [
      'Kiểm tra audience size hiện tại của C002 — đảm bảo pool ≥50k người xem trong 7 ngày',
      'Tăng daily budget C002 từ 280k/ngày lên 800k/ngày',
      'Tạo thêm 1 audience retargeting mới: 14-day video viewer + 7-day profile visitor',
    ],
  },
  A003: {
    title: 'Kích hoạt 5 KOC mới cho Glow Serum & Lip Gloss trong tuần này',
    description: 'Gửi brief nội dung ngay hôm nay cho 5 micro-KOC (10k–100k followers, beauty/skincare niche). Brief tập trung 2 góc đã chứng minh hiệu quả: (1) Before/after 15 giây: "Da trước và sau 4 tuần dùng Glow Serum" — giọng chân thực, không quá chỉnh sửa; (2) Comparison hook: "Tôi đã dùng 5 serum trong 3 tháng — đây là kết quả thật." Yêu cầu: nộp video thô trong 5 ngày, phê duyệt trong 7 ngày, đăng trong 10 ngày. Commission: 12% GMV cho 30 ngày đầu.',
    expectedImpact: 'Xây dựng nguồn nội dung dự phòng trước khi CR001 bão hòa. Kỳ vọng 1–2 video thắng trong số 5 video trong 14 ngày. Mỗi video thắng từ affiliate: CPA ~0 VND với ROAS tự nhiên.',
    owner: 'Quản Lý Nội Dung / Influencer',
    reasoning: 'CR001 đã 6 tuần — trong vùng bão hòa. Không có video thắng mới trong 14 ngày qua. Khi CR001 collapse, không có backup sẽ buộc phải cắt ngân sách hoặc chấp nhận CPA tăng mạnh.',
    successMetric: '5 KOC đã ký brief và nhận sản phẩm. Video đầu tiên live trong 10 ngày. Ít nhất 1 video đạt CTR ≥3.5% trong tuần đầu.',
    week1Steps: [
      'Chuẩn bị brief template: 3 hook angle, yêu cầu format (45s max), call-to-action cụ thể',
      'Liên hệ và chốt 5 KOC có audience 10k–100k trong ngành beauty (ưu tiên skin transformation content)',
      'Gửi sản phẩm + brief, set deadline video live trong 10 ngày',
    ],
  },
  A004: {
    title: 'Thiết lập báo cáo hiệu suất tuần với ngưỡng cảnh báo tự động',
    description: 'Xây dựng bảng theo dõi tuần đơn giản (Google Sheets hoặc Notion) với 5 chỉ số cốt lõi: (1) CPA thực tế vs CPA tối đa cho phép theo từng SKU; (2) ROAS theo chiến dịch vs ngưỡng tối thiểu; (3) Bảng điểm nội dung video: CTR, thumb-stop rate, CPA theo từng video đang chạy; (4) Tốc độ chi ngân sách; (5) CVR theo SKU. Đặt cảnh báo: CPA tăng >15% → hành động ngay; ROAS giảm <3.5x → review chiến dịch; CTR giảm >20% → test hook mới.',
    expectedImpact: 'Phát hiện sớm hiệu suất xấu đi — thay vì phát hiện sau 2–3 tuần. Ngăn ngừa tình trạng như BN001 (chiến dịch lỗ chạy nhiều tuần không phát hiện). Tiết kiệm ước tính 3–5M VND/tháng từ việc phản ứng nhanh hơn.',
    owner: 'Performance Marketer',
    reasoning: 'Hiện tại có chiến dịch chạy dưới mức hòa vốn nhiều tuần mà không có hành động. Không có hệ thống cảnh báo = không có vòng phản hồi = quyết định luôn đến muộn.',
    successMetric: 'Dashboard live và được review mỗi thứ Hai sáng. Đã set alert khi CPA vượt max allowable 20%. Không có chiến dịch chạy quá 2 tuần dưới break-even.',
    week1Steps: [
      'Tạo Google Sheet hoặc Notion dashboard với 5 chỉ số: CPA, ROAS, CTR, CVR, Spend vs Budget',
      'Set rule trong TikTok Ads: tạm dừng chiến dịch nếu CPA > (Max CPA × 1.3) sau 500k spend',
      'Lên lịch review hàng tuần thứ Hai 9AM với toàn team performance',
    ],
  },
  A005: {
    title: 'Xây dựng hệ thống sản xuất nội dung lặp lại: 6–8 concept/tuần',
    description: 'Thiết lập quy trình sản xuất nội dung 4 bước: (1) Hook bank: Duy trì danh sách 20+ hook đã kiểm chứng, phân loại theo loại (curiosity, problem, social proof, offer). (2) Brief chuẩn hóa: Mỗi brief gồm — 1 hook cố định (test từ hook bank), 1 USP chính, 1 CTA rõ ràng, format thời lượng (15s/30s/60s). (3) Test đơn biến: Mỗi concept chỉ thay đổi 1 yếu tố so với video thắng gần nhất. (4) Bảng điểm hàng tuần: Xếp hạng tất cả video đang chạy theo thumb-stop rate + CPA + ROAS — retire ngay video dưới ngưỡng. Mục tiêu: 40% win rate (hiện tại 30%).',
    expectedImpact: 'Nguồn nội dung bền vững — không bao giờ phụ thuộc vào 1–3 video duy nhất. 1 video thắng mới/tuần duy trì CPA ổn định không tăng. Win rate tăng từ 30% → 40% giảm chi phí test ~25%.',
    owner: 'Trưởng Nhóm Nội Dung',
    reasoning: 'Rủi ro tập trung nội dung (BN002) là rủi ro đơn lẻ lớn nhất cho Q1. Giải pháp không phải là tạo thêm nội dung — mà là xây dựng hệ thống tạo và test nội dung một cách có phương pháp.',
    successMetric: '6+ video mới live mỗi tuần vào cuối tháng 1. Win rate cải thiện từ 30% → 40%. CR001 đã có ít nhất 2 video kế thừa sẵn sàng scale.',
  },
  A006: {
    title: 'Tối ưu trang sản phẩm: Nâng CVR Sunscreen, Night Cream, Starter Kit lên 1%+',
    description: 'Audit theo checklist 6 điểm cho từng SKU: (1) Ảnh hero — ánh sáng, texture sản phẩm rõ nét, lifestyle context; (2) Video demo — 15–30 giây, kết quả thực tế thấy được; (3) Review — tối thiểu 50 review với ảnh, lọc và ghim review 5 sao có câu chuyện cụ thể; (4) Giá neo — hiển thị giá gốc rõ ràng, % tiết kiệm nổi bật; (5) Flash offer — tạo urgency thật (stock đếm ngược, ưu đãi thời hạn); (6) Benefits — viết theo pain point của buyer, không theo tính năng sản phẩm. A/B test giá Sunscreen: thử 169,000 VND thay vì 159,000 VND — nếu CVR không đổi, biên tăng 10k/đơn.',
    expectedImpact: 'CVR Sunscreen từ 0.73% → 1.1%: +57% đơn hàng với cùng traffic. Tác động doanh thu ước tính: +12–18M VND/tháng cho nhóm 3 SKU này mà không tăng ngân sách quảng cáo.',
    owner: 'Quản Lý E-commerce',
    reasoning: 'CVR thấp không phải vấn đề quảng cáo — là vấn đề trang sản phẩm. Mỗi VND bỏ vào tối ưu PDP có ROI cao hơn nhiều so với tăng ngân sách ads vào trang sản phẩm chưa được tối ưu.',
    successMetric: 'CVR Sunscreen ≥1.0%, Night Cream ≥0.8%. Đo lại sau 7 ngày từ khi thay đổi PDP. Revenue impact +15M VND/tháng trong 30 ngày.',
  },
  A007: {
    title: 'Recruit 30 KOC skincare mới — Mở rộng Affiliate lên 25% GMV',
    description: 'Tiêu chí KOC mục tiêu: (1) Follower: ưu tiên 5k–50k (micro), engagement rate >3%; (2) Niche: skincare, beauty review, "da liễu", trước/sau; (3) Audience: nữ 22–35 tuổi, TP.HCM + Hà Nội. Cấu trúc commission theo tầng: 0–10M GMV/tháng: 12%; 10–30M GMV/tháng: 15%; >30M GMV/tháng: 18% + bonus sản phẩm. Bộ kit onboarding: 3 sản phẩm mẫu, brief nội dung 1 trang, 5 hook template đã kiểm chứng, FAQ xử lý phản đối phổ biến. Mục tiêu: recruit 30 KOC trong 4 tuần, kích hoạt tối thiểu 20 KOC đăng bài trong tháng đầu.',
    expectedImpact: 'Affiliate từ 19.6% → 25% GMV = tăng thêm ~40M VND GMV/tháng với biên lợi nhuận cao hơn paid ads (commission cố định vs CPA biến đổi). Đa dạng hóa nguồn GMV giảm rủi ro paid concentration.',
    owner: 'Quản Lý Affiliate / Influencer',
    reasoning: 'Affiliate tăng trưởng 51% MoM — thị trường đang phản ứng tốt. Đây là tín hiệu để đầu tư mạnh hơn, không phải duy trì. Commission cố định dễ kiểm soát biên lợi nhuận hơn CPA paid ads.',
    successMetric: '30 KOC mới đã active và đăng ít nhất 1 video. Affiliate GMV tăng lên 22% trong tháng 1. Commission tier structure được publish.',
  },
  A008: {
    title: 'Ra mắt lịch livestream 2x/tuần có cấu trúc với anchor SKU',
    description: 'Lịch livestream đề xuất: Thứ 4 (19:00–21:00) và Thứ 7 (20:00–22:00). Cấu trúc mỗi phiên: 0–15 phút: Hook mở đầu + giới thiệu offer đặc biệt chỉ trong livestream; 15–45 phút: Demo chi tiết 2 anchor SKU (Lip Gloss + Glow Serum); 45–90 phút: Flash deal 5 phút × 3 lần cho các SKU khác; 90–120 phút: Q&A + offer kết thúc. Flash deal script: "Chỉ trong 5 phút tiếp theo — mua Glow Serum tặng kèm Eye Mask (trị giá 89,000 VND). Giỏ hàng mở rồi — đặt ngay!" Mục tiêu KPI: GMV/phiên ≥15M VND, tỷ lệ chuyển đổi viewer → đơn ≥2%.',
    expectedImpact: 'Livestream từ 12.2% → 18% GMV: tăng thêm ~45M VND GMV/tháng không có chi phí acquisition thêm. Zero CPA — chỉ cần đầu tư thời gian host và quà tặng nhỏ.',
    owner: 'Team Content / Livestream',
    reasoning: 'GMV livestream hiện 12.2% — thấp hơn trung bình ngành beauty TikTok Shop VN (20–30%). Livestream có CPM thấp nhất trong tất cả các kênh và tạo urgency mua tự nhiên nhất.',
    successMetric: '8 livestream hoàn thành trong 4 tuần. GMV livestream đạt ≥14% tổng GMV tháng 1. AOV per session ≥280k.',
  },
  A009: {
    title: 'Phát triển 2–3 hero SKU mới với lợi nhuận sản phẩm xác thực trước khi ra mắt',
    description: 'Quy trình xác thực 3 giai đoạn trước khi đầu tư paid: (1) Research (2 tuần): Phân tích search trend TikTok + dữ liệu affiliate hiện tại — tìm khoảng trống giữa demand và supply. Tiêu chí: biên đóng góp tối thiểu 40%, giá bán 150k–350k VND (sweet spot TikTok beauty VN); (2) Organic test (2 tuần): 5 video organic + 3 KOC seeding. Ngưỡng tiến lên: >500 đơn organic trong 14 ngày; (3) Paid pilot (4 tuần): Ngân sách test 15M VND. Ngưỡng scale: ROAS ≥4.5x, CVR ≥1.2%, CPA ≤ max allowable. Không đầu tư vào giai đoạn tiếp theo nếu chưa vượt ngưỡng.',
    expectedImpact: 'Hero SKU mới mở rộng runway doanh thu. Giảm rủi ro tập trung vào 3 SKU hiện tại. Mỗi hero SKU mới được validate có thể đóng góp 60–100M VND GMV/tháng sau 3–4 tháng.',
    owner: 'Trưởng Nhóm Sản Phẩm + Marketing',
    reasoning: 'Portfolio hiện tại quá phụ thuộc vào Lip Gloss + Glow Serum. Cần ít nhất 2 SKU mới được xác thực để duy trì quỹ đạo tăng trưởng trong H2 2025 khi hero SKU hiện tại tiếp tục trưởng thành.',
    successMetric: '2 SKU mới có CM ≥35% đã xác thực. Organic + seeding test đạt CVR ≥1% trước khi chạy paid. Launch plan đã được approve.',
  },
  A010: {
    title: 'Kích hoạt chương trình CRM: Mua lặp lại từ 6.3% → 12% GMV',
    description: 'Chuỗi tự động hóa sau mua (Zalo OA + SMS): Ngày 1: Cảm ơn + hướng dẫn sử dụng sản phẩm (tăng satisfaction, giảm hoàn hàng). Ngày 7: Check-in kết quả + nội dung giáo dục ("Bí quyết tối ưu hiệu quả Glow Serum"). Ngày 14: Ưu đãi loyalty mua lần 2: giảm thêm 50,000 VND cho đơn ≥200,000 VND (chỉ dành cho khách đã mua). Ngày 30: Giới thiệu sản phẩm bổ sung (cross-sell): "Khách mua Glow Serum cũng thường dùng kèm Lip Gloss." Bundle offer ưu đãi 15%. Ngày 60: Re-engagement offer cho khách chưa mua lần 2. KPI theo dõi: tỷ lệ mở Zalo, tỷ lệ click, tỷ lệ chuyển đổi lần 2 theo cohort.',
    expectedImpact: 'Tỷ lệ mua lặp lại từ 6.3% → 12% GMV = tăng thêm ~50M VND GMV/tháng với chi phí acquisition gần như bằng 0. Customer LTV tăng → cho phép CPA cao hơn ở lần mua đầu tiên → lợi thế cạnh tranh trong auction.',
    owner: 'CRM / Growth',
    reasoning: 'Khách hàng đã mua dễ chuyển đổi hơn 5–7x so với cold audience. Mô hình hiện tại xử lý mỗi giao dịch như sự kiện một lần — đây là điểm mù lớn nhất trong chiến lược tăng trưởng hiện tại.',
    successMetric: 'Tỷ lệ mua lặp lại ≥10% trong tháng 2. Zalo OA sequence active với 3 touchpoints. GMV từ returning customers ≥10% trong Q1.',
  },
};

// Month name overrides for demoMonthlyTrends
export const viMonthNames: Record<string, string> = {
  'Oct 2024': 'T10/2024',
  'Nov 2024': 'T11/2024',
  'Dec 2024': 'T12/2024',
};
