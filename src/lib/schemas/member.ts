import { z } from "zod";

export const RoleEnum = z.enum(["PM", "BA", "FE", "BE"]);
export type Role = z.infer<typeof RoleEnum>;

export const RoleFilterEnum = z.enum(["All", "PM", "BA", "FE", "BE"]);
export type RoleFilter = z.infer<typeof RoleFilterEnum>;

export const FeaturedProjectSchema = z.object({
  name: z.string().min(1),
  description: z.string().min(1),
  role: z.string().min(1),
  techStack: z.array(z.string().min(1)).min(1),
  url: z.string().url().optional(),
});
export type FeaturedProject = z.infer<typeof FeaturedProjectSchema>;

export const ContactLinksSchema = z.object({
  email: z.string().email(),
  linkedin: z.string().url().optional(),
  github: z.string().url().optional(),
});
export type ContactLinks = z.infer<typeof ContactLinksSchema>;

export const MemberSchema = z.object({
  id: z.string().min(1),
  name: z.string().min(1),
  role: RoleEnum,
  title: z.string().min(1),
  avatarUrl: z.string().min(1),
  shortBio: z.string().min(1),
  skills: z.array(z.string().min(1)).min(1),
  experience: z.string().min(1),
  featuredProjects: z.array(FeaturedProjectSchema).min(1),
  contactLinks: ContactLinksSchema,
});
export type Member = z.infer<typeof MemberSchema>;

export const MembersListResponseSchema = z.object({
  members: z.array(MemberSchema),
  total: z.number().int().nonnegative(),
});
export type MembersListResponse = z.infer<typeof MembersListResponseSchema>;

export const MemberDetailResponseSchema = z.object({
  member: MemberSchema,
});
export type MemberDetailResponse = z.infer<typeof MemberDetailResponseSchema>;

export const ApiErrorResponseSchema = z.object({
  error: z.object({
    code: z.string().min(1),
    message: z.string().min(1),
  }),
});
export type ApiErrorResponse = z.infer<typeof ApiErrorResponseSchema>;
