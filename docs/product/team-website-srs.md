# PRD / SRS: Website giới thiệu Team (PM, BA, FE, BE)

**Date:** 2026-11-30  
**Status:** accepted  
**Owner:** Stakeholder / PM  
**Source:** [user-story-team-website.md](../../user-story-team-website.md)

---

## 1. Problem

Đối tác, nhà tuyển dụng và khách hàng tiềm năng hiện chưa có một kênh tập trung, chuyên nghiệp để xem nhanh thông tin tổng quan về đội ngũ (4 vai trò: `PM`, `BA`, `FE`, `BE`), năng lực chuyên môn của từng thành viên và cách liên hệ hợp tác. Việc gửi CV/hồ sơ rời rạc hoặc cập nhật thủ công gây mất thời gian và thiếu nhất quán.

## 2. Target User

- **Khách truy cập bên ngoài** (Đối tác / Nhà tuyển dụng / Khách hàng tiềm năng): cần nắm nhanh định hướng team, xem hồ sơ năng lực từng thành viên theo vai trò và tìm đường dẫn liên hệ hợp tác.

## 3. Success Metrics

| Metric | Baseline | Target |
|--------|----------|--------|
| Thời gian tìm thông tin thành viên & liên hệ | Unknown — instrument first | < 30 giây từ lúc vào trang |
| Tỷ lệ tải thành công danh sách thành viên từ API | N/A (chưa có hệ thống) | ≥ 99% (kèm fallback UI khi lỗi) |
| Điểm Lighthouse Performance & Responsive (Mobile/Desktop) | N/A | ≥ 90 trên Mobile & Desktop |

---

## 4. P0 — MVP Scope (Core Journey)

**Core User Journey:**  
Khách truy cập mở website → xem tổng quan Team (Hero/About) và nhấn CTA → duyệt danh sách 4 thành viên (`PM`, `BA`, `FE`, `BE`) → lọc theo vai trò nếu cần → nhấn **Xem chi tiết** một thành viên để xem kinh nghiệm, dự án tiêu biểu và liên hệ qua Gmail `thanhhqse183846@fpt.edu.vn` / LinkedIn / GitHub.

#### [US-01] [BE] API quản lý & cung cấp danh sách và chi tiết thành viên
- **Type:** `enhancement` (`feature-request`) · **Size:** `size:M` · **Priority:** `P0` · **Phase:** `phase-1-flow`
- **Story:** As a Frontend / hệ thống, I want lấy danh sách 4 thành viên (`PM`, `BA`, `FE`, `BE`) và hồ sơ chi tiết từ Backend API so that dữ liệu không bị hardcode trên giao diện và dễ cập nhật về sau.
- **Acceptance criteria:**
  - [ ] Có schema dữ liệu thành viên gồm: `id`, `name`, `role` (`PM` | `BA` | `FE` | `BE`), `avatarUrl`, `shortBio`, `skills[]`, `experience`, `featuredProjects[]`, `contactLinks` (`email`, `linkedin`, `github`).
  - [ ] Endpoint `GET /api/members` trả về đầy đủ 4 thành viên với HTTP 200 (hỗ trợ filter theo `role` hoặc trả toàn bộ để FE lọc).
  - [ ] Endpoint `GET /api/members/:id` trả về thông tin chi tiết thành viên; trả HTTP 404 có cấu trúc rõ ràng nếu không tìm thấy.
  - [ ] Có seed data chuẩn cho 4 thành viên (`PM`, `BA`, `FE`, `BE`) bám sát project `AI_thuc_chien_2026` (email mặc định `thanhhqse183846@fpt.edu.vn`, dự án mẫu `Profile Website giới thiệu Team`).
- **Blocked by:** none

#### [US-02] [FE] Hero / About Section & Điều hướng tổng quan Team
- **Type:** `enhancement` (`feature-request`) · **Size:** `size:S` · **Priority:** `P0` · **Phase:** `phase-1-flow`
- **Story:** As a khách truy cập, I want xem tên team, slogan, mô tả ngắn, thông tin liên hệ nhanh và nút CTA ngay phần đầu trang so that tôi hiểu nhanh định vị của nhóm và đi thẳng tới danh sách thành viên hoặc khu vực liên hệ.
- **Acceptance criteria:**
  - [ ] Hiển thị tên team (`AI Thực Chiến 2026`), slogan và đoạn giới thiệu ngắn gọn về định hướng làm việc.
  - [ ] Có nút CTA (Call-to-Action) cuộn/điều hướng mượt xuống khu vực danh sách thành viên hoặc khu vực liên hệ (`thanhhqse183846@fpt.edu.vn`).
  - [ ] Hiển thị rõ ràng trên cả Desktop (`>= 1024px`) và Mobile (`< 768px`) mà không bị tràn/cắt chữ.
- **Blocked by:** none

#### [US-03] [FE] Danh sách 4 thành viên (Team Members Grid) & Trạng thái Loading/Error
- **Type:** `enhancement` (`feature-request`) · **Size:** `size:M` · **Priority:** `P0` · **Phase:** `phase-1-flow`
- **Story:** As a khách truy cập, I want xem đầy đủ 4 thẻ thành viên (`PM`, `BA`, `FE`, `BE`) với dữ liệu tải động từ API và bố cục responsive so that tôi nắm được vai trò, giới thiệu ngắn và kỹ năng nổi bật trên mọi thiết bị.
- **Acceptance criteria:**
  - [ ] Hiển thị đúng 4 thẻ thành viên tương ứng 4 vai trò `PM`, `BA`, `FE`, `BE` từ API `GET /api/members`.
  - [ ] Mỗi thẻ hiển thị tối thiểu: Ảnh đại diện, Họ tên, Vai trò (Role), Giới thiệu ngắn (Bio), và danh sách kỹ năng nổi bật (Tags).
  - [ ] Có trạng thái Loading (skeleton/spinner) trong lúc chờ API phản hồi; khi API lỗi hoặc timeout, hiển thị thông báo lỗi thân thiện (kèm nút Thử lại), không làm vỡ layout.
  - [ ] Responsive: Desktop (`>= 1024px`) lưới 2 hoặc 4 cột cân đối; Mobile (`< 768px`) 1 cột, không tràn ngang.
- **Blocked by:** US-01

#### [US-04] [FE] Lọc danh sách thành viên theo vai trò (Role Filter)
- **Type:** `enhancement` (`feature-request`) · **Size:** `size:S` · **Priority:** `P0` · **Phase:** `phase-1-flow`
- **Story:** As a khách truy cập, I want lọc danh sách thành viên theo các vai trò `All`, `PM`, `BA`, `FE`, `BE` so that tôi nhanh chóng tìm đúng người theo nhu cầu hợp tác hoặc tuyển dụng.
- **Acceptance criteria:**
  - [ ] Thanh filter hiển thị rõ 5 lựa chọn: `All`, `PM`, `BA`, `FE`, `BE` (mặc định `All`).
  - [ ] Khi chọn một vai trò, danh sách cập nhật ngay chỉ hiển thị thành viên có vai trò tương ứng; chọn `All` hiển thị đủ 4 thành viên.
  - [ ] Trạng thái filter đang chọn được highlight trực quan và thao tác tốt trên cả Desktop & Mobile.
- **Blocked by:** US-03

#### [US-05] [FE] Xem chi tiết hồ sơ thành viên & Kênh liên hệ
- **Type:** `enhancement` (`feature-request`) · **Size:** `size:M` · **Priority:** `P0` · **Phase:** `phase-1-flow`
- **Story:** As a khách truy cập, I want nhấn vào thẻ thành viên hoặc nút "Xem chi tiết" để xem thông tin đầy đủ so that tôi đánh giá sâu hơn về kinh nghiệm, dự án tiêu biểu và liên hệ trực tiếp với thành viên đó.
- **Acceptance criteria:**
  - [ ] Nhấn vào thẻ hoặc nút **Xem chi tiết** mở view/modal chi tiết lấy dữ liệu từ `GET /api/members/:id`.
  - [ ] Hiển thị đầy đủ: kinh nghiệm làm việc, các dự án tiêu biểu, và kênh liên hệ (Gmail `thanhhqse183846@fpt.edu.vn`, LinkedIn, GitHub — ẩn/xử lý gọn nếu link tùy chọn chưa có).
  - [ ] Có xử lý loading/error khi tải chi tiết và đóng/quay lại danh sách mượt mà (hỗ trợ phím `Esc` / nút đóng).
- **Blocked by:** US-01, US-03

---

## 5. P1 — Enhancement

#### [US-06] [P1] Form gửi tin nhắn liên hệ trực tiếp trên Website
- **Type:** `enhancement` (`feature-request`) · **Size:** `size:M` · **Priority:** `P1` · **Phase:** `phase-2-optimize`
- **Story:** As a khách truy cập, I want gửi tin nhắn liên hệ trực tiếp qua biểu mẫu trên website so that tôi có thể trao đổi hợp tác ngay mà không cần mở ứng dụng email ngoài.
- **Acceptance criteria:**
  - [ ] Form gồm các trường: Họ tên, Email, Nội dung tin nhắn (có validation phía client & server).
  - [ ] Gửi thành công hiển thị thông báo xác nhận; gửi lỗi hiển thị thông báo rõ ràng và giữ nguyên dữ liệu đã nhập.
- **Blocked by:** US-02

#### [US-07] [P1] Mục Dự án tiêu biểu của Team (Team Portfolio)
- **Type:** `enhancement` (`feature-request`) · **Size:** `size:M` · **Priority:** `P1` · **Phase:** `phase-2-optimize`
- **Story:** As a khách truy cập, I want xem mục các dự án tiêu biểu của cả Team ngay trên trang chính so that tôi đánh giá được năng lực phối hợp thực tế của nhóm.
- **Acceptance criteria:**
  - [ ] Hiển thị danh sách dự án tiêu biểu của Team (dữ liệu mẫu khởi đầu: **Profile Website giới thiệu Team — `AI_thuc_chien_2026`**).
  - [ ] Mỗi dự án hiển thị: tên dự án, mô tả ngắn, công nghệ sử dụng, vai trò tham gia và link demo/repo (nếu có).
- **Blocked by:** US-01

---

## 6. P2 — Advanced

#### [US-08] [P2] Trang quản trị (Admin) cập nhật thông tin thành viên
- **Type:** `enhancement` (`feature-request`) · **Size:** `size:L` · **Priority:** `P2` · **Phase:** `phase-2-optimize`
- **Story:** As a quản trị viên / PM của team, I want đăng nhập vào trang Admin để thêm/sửa/xóa thông tin thành viên so that tôi có thể cập nhật hồ sơ nhanh chóng mà không cần sửa trực tiếp database/seed data.
- **Acceptance criteria:**
  - [ ] Có cơ chế xác thực Admin bảo vệ các API ghi (`POST`, `PUT/PATCH`, `DELETE`).
  - [ ] Giao diện Admin cho phép chỉnh sửa thông tin thành viên (`name`, `role`, `bio`, `skills`, `experience`, `projects`, `contactLinks`) và phản ánh ngay ra trang công khai.
- **Blocked by:** US-01

---

## 7. Out of Scope (MVP)

- Hệ thống đăng nhập/phân quyền người dùng cuối.
- Đa ngôn ngữ động (i18n) hoặc blog/tin tức.

## 8. Decided (Confirmed by Stakeholder)

| ID | Câu hỏi | Quyết định đã chốt |
|----|---------|-------------------|
| **Q1** | Form liên hệ trực tiếp hay hiển thị link Email/LinkedIn? | **Chốt (MVP):** Hiển thị trực tiếp Gmail `thanhhqse183846@fpt.edu.vn` và link liên hệ; Form liên hệ tách sang **US-06 (P1)**. |
| **Q2** | Mục Dự án tiêu biểu của Team? | **Chốt:** Lấy **Profile Website giới thiệu Team (`AI_thuc_chien_2026`)** làm dữ liệu mẫu; mục Team Portfolio riêng là **US-07 (P1)**. |
| **Q3** | Admin UI hay database/seed data ở MVP? | **Chốt (MVP):** Cập nhật qua database/seed data mẫu theo project `AI_thuc_chien_2026`; Admin UI là **US-08 (P2)**. |

## 9. Backlog Summary (Synced to GitHub Project #2)

| Story | Issue | Priority | Size | Estimate (h) | Blocked by |
|---|---|---|---|---|---|
| `[US-01] [BE] API quản lý & cung cấp danh sách và chi tiết thành viên` | #1 | `P0` | `M` | 2 | none |
| `[US-02] [FE] Hero / About Section & Điều hướng tổng quan Team` | #2 | `P0` | `S` | 1 | none |
| `[US-03] [FE] Danh sách 4 thành viên (Team Members Grid) & Trạng thái Loading/Error` | #3 | `P0` | `M` | 2 | #1 |
| `[US-04] [FE] Lọc danh sách thành viên theo vai trò (Role Filter)` | #5 | `P0` | `S` | 1 | #3 |
| `[US-05] [FE] Xem chi tiết hồ sơ thành viên & Kênh liên hệ` | #4 | `P0` | `M` | 2 | #1, #3 |
| `[US-06] [P1] Form gửi tin nhắn liên hệ trực tiếp trên Website` | #6 | `P1` | `M` | 2 | #2 |
| `[US-07] [P1] Mục Dự án tiêu biểu của Team (Team Portfolio)` | #8 | `P1` | `M` | 2 | #1 |
| `[US-08] [P2] Trang quản trị (Admin) cập nhật thông tin thành viên` | #9 | `P2` | `L` | 4 | #1 |

**Critical path (MVP P0):** `#1` (`US-01`) → `#3` (`US-03`) → `#5` (`US-04`) & `#4` (`US-05`).
