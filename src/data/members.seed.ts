import { MemberSchema, type Member } from "@/lib/schemas/member";

export const TEAM_CONFIG = {
  teamName: "AI Thực Chiến 2026",
  slogan: "Build Smart. Ship Clean. Deliver Real Value.",
  description:
    "Đội ngũ 4 thành viên chuyên môn hóa (PM, BA, FE, BE) phối hợp theo quy trình SDLC chuẩn mực — biến ý tưởng thành sản phẩm web ổn định, trực quan và sẵn sàng mở rộng.",
  contactEmail: "thanhhqse183846@fpt.edu.vn",
  repoUrl: "https://github.com/thanhhqse183846-eng/AI_thuc_chien_2026",
} as const;

const RAW_MEMBERS: Member[] = [
  {
    id: "pm-thanh",
    name: "Hoàng Quốc Thành",
    role: "PM",
    title: "Product & Project Manager",
    avatarUrl: "/avatars/pm.svg",
    shortBio:
      "Điều phối lộ trình sản phẩm, chốt phạm vi MVP và giữ nhịp giao hàng đúng hạn giữa BA, FE và BE.",
    skills: ["Product Strategy", "Scrum / Agile", "GitHub Projects", "Risk Management", "MVP Scoping"],
    experience:
      "3+ năm dẫn dắt các dự án web sản phẩm từ giai đoạn khám phá bài toán đến vận hành thực tế. Chuyên chuẩn hóa quy trình sprint delivery và tối ưu luồng phối hợp liên phòng ban.",
    featuredProjects: [
      {
        name: "Profile Website giới thiệu Team (AI_thuc_chien_2026)",
        description:
          "Chủ trì định nghĩa phạm vi MVP, quản lý backlog trên GitHub Project #2 và điều phối phát hành theo chuẩn open-sdlc-skills.",
        role: "Product Manager & Sprint Coordinator",
        techStack: ["GitHub Projects", "Open SDLC", "Agile Planning"],
        url: "https://github.com/thanhhqse183846-eng/AI_thuc_chien_2026",
      },
    ],
    contactLinks: {
      email: "thanhhqse183846@fpt.edu.vn",
      github: "https://github.com/thanhhqse183846-eng",
      linkedin: "https://www.linkedin.com",
    },
  },
  {
    id: "ba-minh-anh",
    name: "Nguyễn Minh Anh",
    role: "BA",
    title: "Business Analyst",
    avatarUrl: "/avatars/ba.svg",
    shortBio:
      "Phân tích nghiệp vụ, chuẩn hóa SRS/PRD và chuyển hóa kỳ vọng Stakeholder thành Acceptance Criteria kiểm thử được.",
    skills: ["Requirements Analysis", "SRS / PRD", "User Story", "Acceptance Criteria", "Wireframing"],
    experience:
      "2.5+ năm làm việc trực tiếp với khách hàng và đội kỹ thuật trong các dự án Web Portal & SaaS. Thế mạnh về làm rõ yêu cầu mơ hồ và viết tiêu chí nghiệm thu sát thực tế.",
    featuredProjects: [
      {
        name: "Profile Website giới thiệu Team (AI_thuc_chien_2026)",
        description:
          "Phân tích User Story gốc, chuẩn hóa tài liệu SRS và tách ranh giới P0/P1/P2 rõ ràng cho đội phát triển.",
        role: "Lead Business Analyst",
        techStack: ["PRD / SRS", "User Story Mapping", "Acceptance Testing"],
        url: "https://github.com/thanhhqse183846-eng/AI_thuc_chien_2026",
      },
    ],
    contactLinks: {
      email: "thanhhqse183846@fpt.edu.vn",
      linkedin: "https://www.linkedin.com",
      github: "https://github.com/thanhhqse183846-eng",
    },
  },
  {
    id: "fe-gia-huy",
    name: "Trần Gia Huy",
    role: "FE",
    title: "Frontend Developer",
    avatarUrl: "/avatars/fe.svg",
    shortBio:
      "Thiết kế giao diện Next.js & Tailwind CSS hiện đại, tối ưu trải nghiệm responsive trên cả Desktop và Mobile.",
    skills: ["TypeScript", "React", "Next.js", "Tailwind CSS", "Testing Library", "Accessibility"],
    experience:
      "3+ năm xây dựng giao diện web hiệu năng cao với React/Next.js và TypeScript strict mode. Chú trọng vào micro-interactions, trạng thái loading/error mượt mà và khả năng tiếp cận (a11y).",
    featuredProjects: [
      {
        name: "Profile Website giới thiệu Team (AI_thuc_chien_2026)",
        description:
          "Phát triển giao diện Hero, lưới 4 thành viên responsive, bộ lọc theo vai trò và modal hồ sơ chi tiết kết nối API động.",
        role: "Lead Frontend Engineer",
        techStack: ["Next.js", "React 19", "TypeScript", "Tailwind CSS"],
        url: "https://github.com/thanhhqse183846-eng/AI_thuc_chien_2026",
      },
    ],
    contactLinks: {
      email: "thanhhqse183846@fpt.edu.vn",
      github: "https://github.com/thanhhqse183846-eng",
      linkedin: "https://www.linkedin.com",
    },
  },
  {
    id: "be-duc-manh",
    name: "Lê Đức Mạnh",
    role: "BE",
    title: "Backend Developer",
    avatarUrl: "/avatars/be.svg",
    shortBio:
      "Thiết kế mô hình dữ liệu chuẩn xác, xây dựng REST API ổn định với Zod contract và kiểm thử tự động.",
    skills: ["Node.js", "TypeScript", "REST API", "Zod Validation", "Vitest", "CI/CD"],
    experience:
      "3+ năm phát triển hệ thống API và dịch vụ backend có kiểm soát kiểu dữ liệu chặt chẽ ở mọi ranh giới. Tập trung vào tính ổn định, contract-first và khả năng mở rộng.",
    featuredProjects: [
      {
        name: "Profile Website giới thiệu Team (AI_thuc_chien_2026)",
        description:
          "Thiết kế schema thành viên, cung cấp API GET /api/members & GET /api/members/:id kèm seed data và bộ test hợp đồng API.",
        role: "Lead Backend Engineer",
        techStack: ["Next.js Route Handlers", "Zod", "TypeScript", "Vitest"],
        url: "https://github.com/thanhhqse183846-eng/AI_thuc_chien_2026",
      },
    ],
    contactLinks: {
      email: "thanhhqse183846@fpt.edu.vn",
      github: "https://github.com/thanhhqse183846-eng",
      linkedin: "https://www.linkedin.com",
    },
  },
];

export const SEED_MEMBERS: readonly Member[] = RAW_MEMBERS.map((member) =>
  MemberSchema.parse(member),
);
