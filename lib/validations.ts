import { z } from 'zod';

export const contactFormSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, 'Name must be at least 2 characters.')
    .max(100, 'Name must be under 100 characters.'),
  email: z
    .string()
    .trim()
    .email('Please enter a valid email address.')
    .max(160, 'Email is too long.'),
  subject: z
    .string()
    .trim()
    .min(3, 'Subject must be at least 3 characters.')
    .max(150, 'Subject must be under 150 characters.'),
  message: z
    .string()
    .trim()
    .min(10, 'Please share a bit more detail (at least 10 characters).')
    .max(4000, 'Message must be under 4000 characters.'),
});

export type ContactFormValues = z.infer<typeof contactFormSchema>;

export const loginFormSchema = z.object({
  email: z.string().trim().email('Please enter a valid admin email.'),
  password: z.string().min(6, 'Password must be at least 6 characters.'),
});

export type LoginFormValues = z.infer<typeof loginFormSchema>;

export const projectSchema = z.object({
  title: z.string().trim().min(2, 'Title is required').max(140),
  slug: z
    .string()
    .trim()
    .min(2, 'Slug is required')
    .max(160)
    .regex(/^[a-z0-9-]+$/, 'Slug must contain only lowercase letters, numbers, and hyphens.'),
  description: z.string().trim().min(10, 'Description must be at least 10 characters.').max(600),
  content: z.string().trim().optional().nullable(),
  cover_image: z.string().trim().optional().nullable(),
  technologies: z.array(z.string().trim().min(1)).min(1, 'Add at least one technology.'),
  category: z.string().trim().min(2, 'Category is required').max(80),
  project_url: z
    .string()
    .trim()
    .refine(
      (val) => !val || val.startsWith('/') || /^https?:\/\//i.test(val),
      'Enter a valid URL (https://...) or internal demo path (/demos/...)'
    )
    .optional()
    .nullable(),
  github_url: z
    .string()
    .trim()
    .url('Enter a valid URL (including https://)')
    .optional()
    .or(z.literal(''))
    .nullable(),
  featured: z.boolean().default(false),
  status: z.enum(['draft', 'published']).default('published'),
  sort_order: z.coerce.number().int().min(0).default(0),
});

export type ProjectFormValues = z.infer<typeof projectSchema>;

export const profileSchema = z.object({
  name: z.string().trim().min(1, 'Name is required').max(80),
  role: z.string().trim().min(2, 'Role is required').max(120),
  hero_heading: z.string().trim().min(5, 'Hero heading is required').max(180),
  hero_subtitle: z.string().trim().min(10, 'Hero subtitle is required').max(400),
  availability_status: z.string().trim().min(2).max(120),
  is_available: z.boolean(),
  about_title: z.string().trim().min(4).max(160),
  about_intro: z.string().trim().min(10).max(1000),
  about_background: z.string().trim().min(10).max(1500),
  about_approach: z.string().trim().min(10).max(1500),
  profile_image: z.string().trim().optional().nullable(),
  contact_email: z.string().trim().email('Valid contact email is required'),
  location: z.string().trim().max(120).optional().nullable(),
});

export type ProfileFormValues = z.infer<typeof profileSchema>;

export const serviceSchema = z.object({
  title: z.string().trim().min(2).max(100),
  slug: z
    .string()
    .trim()
    .min(2)
    .max(120)
    .regex(/^[a-z0-9-]+$/),
  description: z.string().trim().min(10).max(600),
  icon: z.string().trim().min(1).max(60),
  highlights: z.array(z.string().trim().min(1)).default([]),
  sort_order: z.coerce.number().int().min(0).default(0),
});

export type ServiceFormValues = z.infer<typeof serviceSchema>;

export const skillSchema = z.object({
  name: z.string().trim().min(1).max(80),
  category: z.string().trim().min(2).max(60),
  proficiency: z.coerce.number().int().min(0).max(100),
  icon: z.string().trim().optional().nullable(),
  sort_order: z.coerce.number().int().min(0).default(0),
});

export type SkillFormValues = z.infer<typeof skillSchema>;

export const socialLinkSchema = z.object({
  platform: z.string().trim().min(1).max(60),
  url: z.string().trim().url('Enter a valid URL'),
  icon: z.string().trim().min(1).max(60),
  sort_order: z.coerce.number().int().min(0).default(0),
});

export type SocialLinkFormValues = z.infer<typeof socialLinkSchema>;
