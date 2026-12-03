import type { AdminSite } from '@/modules/shared/interfaces'

/**
 * Keeps the sites the admin may act on: the token's adminSites, which the backend fills with every
 * site for a super admin and with the admin's linked sites otherwise.
 */
export function filterToAdminSites<T extends { code: string }>(
  sites: readonly T[],
  adminSites: readonly AdminSite[]
): T[] {
  const allowed = new Set(adminSites.map((site) => site.serviceKey))

  return sites.filter((site) => allowed.has(site.code))
}

/** Whether a page for `siteCode` (a route's :site param) is one of the admin's sites. */
export function canOpenSite(siteCode: string, adminSites: readonly AdminSite[]): boolean {
  return adminSites.some((site) => site.serviceKey === siteCode)
}
