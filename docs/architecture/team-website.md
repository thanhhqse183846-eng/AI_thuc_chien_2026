# Architecture Design: Website giới thiệu Team (PM, BA, FE, BE)

**Date:** 2026-11-30  
**Status:** accepted  
**Owner:** Architect  
**SRS / PRD:** [team-website-srs.md](../product/team-website-srs.md)

---

## 1. Tech Stack & Justification

- **Framework:** **Next.js (App Router) + React + TypeScript** (`strict: true`, `noUncheckedIndexedAccess: true`)
  - *Lý do:* Phù hợp nhất cho website giới thiệu team + BFF/API nhẹ; chia sẻ trực tiếp type và Zod schema giữa Backend API Route Handlers và Frontend UI, giảm 1 ngôn ngữ/build lane không cần thiết.
- **Styling:** **Tailwind CSS** (utility-first, responsive breakpoints `md:` / `lg:`).
- **Validation & Contracts:** **Zod** ở mọi ranh giới API (query params, response payload, seed data validation).
- **Testing:** **Vitest** + **@testing-library/react** + `tsc --noEmit` làm gate kiểm tra kiểu dữ liệu.

## 2. Component Layout

```text
src/
├── app/
│   ├── api/
│   │   └── members/
│   │       ├── route.ts              # GET /api/members?role=PM|BA|FE|BE
│   │       └── [id]/route.ts         # GET /api/members/:id
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx                      # Landing page (Hero + TeamDirectory + Contact Footer)
├── components/
│   ├── HeroSection.tsx               # US-02: Hero/About + CTA + Quick contact
│   ├── RoleFilter.tsx                # US-04: Filter pills (All, PM, BA, FE, BE)
│   ├── MemberCard.tsx                # US-03: Card thành viên
│   ├── MemberDetailModal.tsx         # US-05: Modal chi tiết + contact links
│   ├── TeamDirectory.tsx             # US-03/04/05: Fetch API, Loading/Error, Filter, Modal
│   └── FooterContact.tsx             # Kênh liên hệ trực tiếp (thanhhqse183846@fpt.edu.vn)
├── data/
│   └── members.seed.ts               # Seed data chuẩn 4 vai trò (AI Thực Chiến 2026)
└── lib/
    ├── schemas/member.ts             # Single source of truth Zod schemas + TS types
    └── services/member-service.ts    # Pure business logic (listMembers, getMemberById)
```

## 3. Contracts (API & Data Model)

### `Member` Schema (`src/lib/schemas/member.ts`)
- `id`: `string`
- `name`: `string`
- `role`: `'PM' | 'BA' | 'FE' | 'BE'`
- `title`: `string`
- `avatarUrl`: `string`
- `shortBio`: `string`
- `skills`: `string[]`
- `experience`: `string`
- `featuredProjects`: `{ name: string; description: string; role: string; techStack: string[]; url?: string }[]`
- `contactLinks`: `{ email: string; linkedin?: string; github?: string }`

### Endpoints
1. `GET /api/members` (optional `?role=PM|BA|FE|BE`)
   - `200 OK`: `{ members: Member[], total: number }`
   - `400 Bad Request`: `{ error: { code: 'INVALID_ROLE', message: string } }`
2. `GET /api/members/:id`
   - `200 OK`: `{ member: Member }`
   - `404 Not Found`: `{ error: { code: 'MEMBER_NOT_FOUND', message: string } }`

## 4. TDD Test Strategy

- **Unit & Service Tests (`src/lib/__tests__/member-service.test.ts`):** Kiểm tra seed data đủ 4 vai trò `PM`, `BA`, `FE`, `BE`, filter theo role, và lookup theo `id`.
- **API Route Contract Tests (`src/app/api/__tests__/members-api.test.ts`):** Kiểm tra `GET /api/members`, `GET /api/members?role=FE`, `400` khi role không hợp lệ, `GET /api/members/:id`, và `404` khi không tìm thấy.
- **UI Component Tests (`src/components/__tests__/TeamDirectory.test.tsx`):** Kiểm tra trạng thái Loading, Error + Retry, hiển thị đủ 4 thẻ, Role Filter (`All`, `PM`, `BA`, `FE`, `BE`), và mở/đóng `MemberDetailModal` kèm thông tin liên hệ.

## 5. Delivery Slices (Mapped to Issues)

- `#1` (`US-01`): Schemas, seed data, service, `GET /api/members`, `GET /api/members/:id` + API tests.
- `#2` (`US-02`): `HeroSection` + `FooterContact` + `page.tsx` layout.
- `#3` (`US-03`): `MemberCard` + `TeamDirectory` (Loading/Error/Retry + Responsive Grid).
- `#5` (`US-04`): `RoleFilter` (`All`, `PM`, `BA`, `FE`, `BE`).
- `#4` (`US-05`): `MemberDetailModal` (fetch `/api/members/:id`, `Esc` close, contact links).
