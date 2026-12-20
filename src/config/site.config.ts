/**
 * ============================================================================
 *  SITE CONFIG — Single Source of Truth for Branding & Application Mode
 * ============================================================================
 *  Rebrand a client project or switch between Public SaaS mode and Private
 *  CRM/ERP/POS mode by editing ONLY this file. Never edit `core/` code per client.
 *
 *  ⚠️ This file is imported by both server code (proxy, layouts) and client
 *  components. Do NOT put secrets here — use environment variables instead.
 * ============================================================================
 */

export type ThemeMode = "light" | "dark" | "system";

export interface ISiteTheme {
  /** Any valid CSS color (hex, rgb, hsl, oklch). Injected as `--color-primary`. */
  primaryColor: string;
  /** Injected as `--color-secondary`. */
  secondaryColor: string;
  /** Injected as `--color-accent`. */
  accentColor: string;
  /** Initial color mode when no user preference is saved (or when locked). */
  defaultMode: ThemeMode;
  /** When `false`, locks the entire app to `defaultMode` and hides theme switchers. */
  allowModeToggle: boolean;
}

export interface ISiteFeatures {
  /** `false` → `/signup` redirects to `/signin` and signup links are hidden. */
  allowPublicSignup: boolean;
  /** `false` → `/user/*` routes are blocked and redirect to `/admin/dashboard`. */
  enableUserPortal: boolean;
  /** `false` → `/` redirects to `/signin` and the whole site is `noindex`. */
  enablePublicLanding: boolean;
  /** `true` → users with `mustChangePassword: true` are forced to `/change-password`. */
  requirePasswordChangeOnFirstLogin: boolean;
}

export interface ISiteConfig {
  /** Human-readable product name (page titles, emails, sidebar header). */
  appName: string;
  /**
   * Machine-safe namespace used to prefix cookies & storage keys.
   * Use lowercase letters, digits and underscores only (e.g. "acme_crm").
   * MUST be unique per client project to avoid session collisions on
   * `localhost` or shared parent domains.
   */
  appSlug: string;
  description: string;
  /** Public URL of the deployed frontend (used for metadata/robots/sitemap). */
  siteUrl: string;
  logoUrl: string;
  faviconUrl: string;
  supportEmail: string;
  theme: ISiteTheme;
  features: ISiteFeatures;
}

export const siteConfig: ISiteConfig = {
  // ── Identity & Branding ───────────────────────────────────────────────────
  appName: "BTS Developer's LTD",
  appSlug: "bts_developers_ltd",
  description:
    "BTS Developer's LTD — Premier Real Estate, Commercial Towers & Residential Property Development.",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  logoUrl: "/logo.png",
  faviconUrl: "/favicon.ico",
  supportEmail: "info@btsdevelopersltd.com",

  // ── Theme (injected as CSS variables in the root layout) ─────────────────
  theme: {
    // Brand Palette (Royal Blue, Midnight Navy & Crimson Red from BTS Developer's LTD logo)
    primaryColor: "#1D4ED8",
    secondaryColor: "#0B1648",
    accentColor: "#B91C1C",

    // Color Mode Governance (locked to white/light mode)
    defaultMode: "light",
    allowModeToggle: false,
  },

  // ── Feature Flags (application mode switch) ───────────────────────────────
  // Public SaaS preset : allowPublicSignup=true,  enableUserPortal=true,  enablePublicLanding=true
  // Private CRM preset : allowPublicSignup=false, enableUserPortal=false, enablePublicLanding=false
  features: {
    allowPublicSignup: true,
    enableUserPortal: true,
    enablePublicLanding: true,
    requirePasswordChangeOnFirstLogin: true,
  },
};

export default siteConfig;
