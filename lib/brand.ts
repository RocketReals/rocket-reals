/**
 * lib/brand.ts
 *
 * Single source of truth cho brand name — đọc từ .env.local.
 * Màu sắc, logo, social, địa chỉ quản lý trực tiếp trong globals.css và từng component.
 *
 * Usage:
 *   import { brand } from "@/lib/brand";
 *   <title>{brand.name}</title>
 *   <p>© {brand.year} {brand.legal}</p>
 */

export const brand = {
  name:        process.env.NEXT_PUBLIC_BRAND_NAME         ?? "Rocket Reals",
  nameCompact: process.env.NEXT_PUBLIC_BRAND_NAME_COMPACT ?? "RocketReals",
  legal:       process.env.NEXT_PUBLIC_BRAND_LEGAL        ?? "Rocket Reals LLC",
  tagline:     process.env.NEXT_PUBLIC_BRAND_TAGLINE      ?? "Conversation ads that convert.",
  year:        process.env.NEXT_PUBLIC_BRAND_YEAR         ?? "2026",
} as const;
