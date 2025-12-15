1) Core loop (30s hiểu là chơi được)

Livestream chạy → follower vào → chat/quà/donate → income tăng → mua đồ/upgrade → stream mạnh hơn → unlock content mới → fame tăng nhưng stamina tụt → phải quản lý sức khoẻ/đời sống

Loop ngắn:

Chọn content (topic/format) cho buổi live

Live auto chạy (idle) → event xảy ra (chat spam, gift, donate, drama)

Kết thúc live → nhận tiền + fame + fatigue

Dùng tiền mua gear/cosmetic/skill

Nghỉ ngơi / ăn uống / PR / collab → quay lại live

2) 4 chỉ số chính để balance

Đề xuất giữ ít thôi để MVP “đã”:

Fame (độ nổi): mở khóa content, brand deal, collab, fanbase chất lượng

Cash (tiền): mua gear + chi phí vận hành

Stamina (sức khoẻ): ảnh hưởng performance, rủi ro “burnout”

Reputation (hình ảnh): ảnh hưởng donate/brand, rủi ro drama

Mỗi live là một “run” tiêu hao stamina và biến động rep/fame/cash.

3) Nguồn thu và feedback “gây nghiện”

Trong live room, cho 3 dòng tiền riêng để người chơi “thấy mình đang scale”:

Ads / View-based: ổn định theo viewers

Gifts (hoa/heart/rocket): spike theo event và fan mood

Donate / Membership: phụ thuộc Fame + Reputation + “fan loyalty”

UI cực quan trọng:

Gift animation bay lên, tổng tiền nhảy

Chat cuộn nhanh theo viewers

Mốc milestone “10k viewers”, “trend #1”, “brand gọi”

4) Gear system kiểu RPG (rất hợp incremental)

Chia slot gear:

Mic (tăng donation conversion + giảm “audio fail”)

Camera (tăng viewers + retention)

Lighting (tăng gift rate)

Outfit (tăng reputation/fame, unlock style-tag)

PC/Encoder (giảm lag, tăng event frequency)

Room Decor (buff passive theo chủ đề)

Mỗi item có:

Rarity (Common → Legendary)

Stats (view gain %, gift rate, stamina cost…)

Set bonus theo theme (Cute / Cool / Sexy / Gamer / Luxury)

5) Content system (đây là nơi “tính người” của idol)

Mỗi content = một card có stat trade-off:

Gameplay stream: viewers ổn định, stamina tốn vừa

ASMR: rep tốt, donate cao, viewers không quá lớn

Dance trend: fame spike, stamina tốn nhiều, dễ drama

Hot take / reaction: viewers spike, rep rủi ro

Just chatting: bền, growth tốt nếu có “personality”

Mỗi content có:

viewRate

giftRate

donateRate

repDelta

staminaCost

risk (xác suất drama)

Người chơi sẽ “build” theo phong cách idol (safe & stable vs risky & explosive).

6) USP “AI idol có cá tính riêng” (nhưng build MVP kiểu chắc thắng)

Đừng làm AI quá nặng ngay từ đầu. MVP nên làm AI tạo “nội dung + ảnh + chat flavor” theo seed personality.

Personality seed (tạo 1 lần)

Name, vibe, catchphrase

Archetype: “Tsundere gamer”, “Soft healer”, “Luxury queen”, “Chaos gremlin”

3 trait: wholesome / savage / flirty / nerdy / anxious…

2 taboo: (không nói về chính trị, không chửi thề…)

AI dùng vào 3 chỗ:

Generate avatar / outfit images (khi unlock outfit/era mới)

Generate “daily events” + headlines (tin đồn, collab, anti-fan, brand deal)

Generate chat snippets theo viewers hiện tại (tạo cảm giác live thật)

Tip: AI chỉ cần output text + image theo template, còn logic stat vẫn deterministic để dễ balance.

7) MVP scope cho web (cực hợp Cursor)

MVP 1 màn hình:

Idol sprite/ảnh ở giữa

Chat panel bên phải (fake chat chạy)

Top bar: Fame / Cash / Stamina / Rep

Dưới: 3 nút Start Live, Choose Content, Shop

Live chạy 60–120s realtime (hoặc tick mỗi 0.5s)

Game loop MVP:

Tick engine: mỗi tick tăng viewers, roll event, cộng tiền

Shop: mua 6–10 item cơ bản

Content: 6 content card

Rest: hồi stamina theo thời gian

8) Tech plan (web nhanh gọn)

Next.js + React (UI)

State: Zustand hoặc Redux Toolkit

Tick: setInterval + “offline progress” (lưu timestamp)

Data: localStorage trước, sau đó Firebase/Supabase nếu cần

AI: gắn sau bằng API (text + image). MVP có thể mock bằng JSON/placeholder ảnh.

Offline progress công thức đơn giản:

Lưu lastTime

Khi mở lại: tính deltaSeconds → mô phỏng N tick nhanh → cộng tiền + stamina drain/hồi.

9) “One-page spec” bro có thể quăng thẳng vào Cursor

Nếu bro muốn, đây là prompt dạng spec để Cursor code ra skeleton:

Goal: Build a web-based idle incremental game “Idol Livestream Tycoon”. Single page UI with a live room simulation.
Core stats: Fame, Cash, Stamina, Reputation.
Loop: Choose content → Start live (ticks) → Earn (ads/gifts/donations) → Buy gear upgrades → Manage stamina (rest) → Repeat.
Systems:

Tick engine runs every 500ms when live is active.

Viewers grow based on content + gear bonuses; random events modify viewers and gift spikes.

Earnings per tick = viewers * adsRate + gifts + donations; gifts/donations depend on content + reputation + gear.

Stamina decreases each tick; if stamina low, viewers and reputation suffer; chance of “burnout” event.
UI: Center idol image, chat feed, stat bar, controls (Start Live, Choose Content modal, Shop modal, Rest).
Data model: gear items with rarity and stats; content cards with tradeoffs; persistent save (localStorage) with offline progress.
Nice-to-have: basic “AI flavor generator” stub that outputs random chat lines from a personality seed.