import { z } from 'zod';

/**
 * Server-side environment variables schema.
 * These are ONLY available in server components, API routes, and server actions.
 * Never import this in client components.
 */
const serverEnvSchema = z.object({
  // Supabase (server-side, only needed for admin operations)
  SUPABASE_SERVICE_ROLE_KEY: z.string().optional().default(''),

  // AI Providers
  GEMINI_API_KEY: z.string().optional().default(''),
  OPENAI_API_KEY: z.string().optional().default(''),
  AI_PROVIDER: z.enum(['gemini', 'openai']).default('gemini'),

  // Image Search
  PEXELS_API_KEY: z.string().optional().default(''),

  // AI Image Generation
  IMAGE_GEN_PROVIDER: z.enum(['openai', 'stability', 'higgsfield']).default('openai'),
  HIGGSFIELD_API_KEY: z.string().optional().default(''),

  // Cloudinary (optional)
  CLOUDINARY_CLOUD_NAME: z.string().optional().default(''),
  CLOUDINARY_API_KEY: z.string().optional().default(''),
  CLOUDINARY_API_SECRET: z.string().optional().default(''),

  // n8n
  N8N_WEBHOOK_URL: z.string().optional().default(''),
  N8N_WEBHOOK_SECRET: z.string().optional().default(''),
  N8N_CALLBACK_URL: z.string().optional().default(''),

  // Node
  NODE_ENV: z.enum(['development', 'production', 'test']).default('development'),
});

/**
 * Client-side environment variables schema.
 * These are available in both client and server components.
 * All must be prefixed with NEXT_PUBLIC_.
 */
const clientEnvSchema = z.object({
  NEXT_PUBLIC_SUPABASE_URL: z.string().min(1, 'NEXT_PUBLIC_SUPABASE_URL is required'),
  NEXT_PUBLIC_SUPABASE_ANON_KEY: z.string().min(1, 'NEXT_PUBLIC_SUPABASE_ANON_KEY is required'),
  NEXT_PUBLIC_APP_URL: z.string().default('http://localhost:3000'),
});

/**
 * Validate and export server environment variables.
 * Call this only in server-side code.
 */
export function getServerEnv() {
  const parsed = serverEnvSchema.safeParse({
    SUPABASE_SERVICE_ROLE_KEY: process.env.SUPABASE_SERVICE_ROLE_KEY,
    GEMINI_API_KEY: process.env.GEMINI_API_KEY,
    OPENAI_API_KEY: process.env.OPENAI_API_KEY,
    AI_PROVIDER: process.env.AI_PROVIDER,
    PEXELS_API_KEY: process.env.PEXELS_API_KEY,
    IMAGE_GEN_PROVIDER: process.env.IMAGE_GEN_PROVIDER,
    HIGGSFIELD_API_KEY: process.env.HIGGSFIELD_API_KEY,
    CLOUDINARY_CLOUD_NAME: process.env.CLOUDINARY_CLOUD_NAME,
    CLOUDINARY_API_KEY: process.env.CLOUDINARY_API_KEY,
    CLOUDINARY_API_SECRET: process.env.CLOUDINARY_API_SECRET,
    N8N_WEBHOOK_URL: process.env.N8N_WEBHOOK_URL,
    N8N_WEBHOOK_SECRET: process.env.N8N_WEBHOOK_SECRET,
    N8N_CALLBACK_URL: process.env.N8N_CALLBACK_URL,
    NODE_ENV: process.env.NODE_ENV,
  });
  if (!parsed.success) {
    console.error('❌ Invalid server environment variables:', parsed.error.flatten().fieldErrors);
    throw new Error('Invalid server environment variables. Check your .env.local file.');
  }
  return parsed.data;
}

/**
 * Validate and export client environment variables.
 * Safe to call anywhere.
 */
export function getClientEnv() {
  const parsed = clientEnvSchema.safeParse({
    NEXT_PUBLIC_SUPABASE_URL: process.env.NEXT_PUBLIC_SUPABASE_URL,
    NEXT_PUBLIC_SUPABASE_ANON_KEY: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
    NEXT_PUBLIC_APP_URL: process.env.NEXT_PUBLIC_APP_URL,
  });
  if (!parsed.success) {
    console.error('❌ Invalid client environment variables:', parsed.error.flatten().fieldErrors);
    throw new Error('Invalid client environment variables. Check your .env.local file.');
  }
  return parsed.data;
}

export type ServerEnv = ReturnType<typeof getServerEnv>;
export type ClientEnv = ReturnType<typeof getClientEnv>;
