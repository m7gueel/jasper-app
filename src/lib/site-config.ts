const DEFAULT_DOMAIN = "jasper.app";
const DEFAULT_NAME = "Jasper App";
const DEFAULT_NAME_LOGO = "jasper";

function readEnv(key: string): string | undefined {
  const value = process.env[key]?.trim();
  return value || undefined;
}

function getDomain(): string {
  return readEnv("NEXT_PUBLIC_SITE_DOMAIN") ?? DEFAULT_DOMAIN;
}

function getSiteName(): string {
  return readEnv("NEXT_PUBLIC_SITE_NAME") ?? DEFAULT_NAME;
}

function getSiteNameLogo(): string {
  return readEnv("NEXT_PUBLIC_SITE_NAME_LOGO") ?? DEFAULT_NAME_LOGO;
}

function getSiteUrl(): string {
  const explicit = readEnv("NEXT_PUBLIC_SITE_URL");
  if (explicit) return explicit.replace(/\/$/, "");
  return `https://${getDomain()}`;
}

function getContactEmail(): string {
  return readEnv("NEXT_PUBLIC_SITE_EMAIL") ?? `contato@${getDomain()}`;
}

function getStorageKeyPrefix(): string {
  const explicit = readEnv("NEXT_PUBLIC_SITE_STORAGE_PREFIX");
  if (explicit) return explicit;
  return getSiteNameLogo().toLowerCase().replace(/\s+/g, "-");
}

export function sitePageTitle(page?: string): string {
  const name = getSiteName();
  if (!page) return name;
  return `${page} | ${name}`;
}

export const siteConfig = {
  name: getSiteName(),
  nameLogo: getSiteNameLogo(),
  domain: getDomain(),
  url: getSiteUrl(),
  email: getContactEmail(),
  description:
    readEnv("NEXT_PUBLIC_SITE_DESCRIPTION") ?? `${getSiteName()} – sua loja online`,
  credits: {
    author: readEnv("NEXT_PUBLIC_CREDITS_AUTHOR") ?? "Miguel (stringw)",
    url: readEnv("NEXT_PUBLIC_CREDITS_URL"),
  },
  storageKeyPrefix: getStorageKeyPrefix(),
  userAgent: `${getSiteName()}App/1.0 (${getSiteUrl()})`,
  copyrightYear: new Date().getFullYear(),
  subdomainUrl: (subdomain: string) => `https://${subdomain}.${getDomain()}`,
} as const;
