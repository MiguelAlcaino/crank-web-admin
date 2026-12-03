import type { RouteMeta, RouteParamsGeneric } from 'vue-router'

import { canOpenSite } from '@/config/siteAccess'
import type { AdminSite } from '@/modules/shared/interfaces'

import type { Role } from '@/utils/userRoles'

/**
 * Whether an admin holding `roles` may open a route, given its matched records: every record's
 * `meta.requiresRole`, when set, must be among them. The roles are the raw ones of the token, so a
 * standalone role such as ROLE_DEVELOPER is not implied by ROLE_SUPER_ADMIN.
 */
export function hasRequiredRoles(
  matched: readonly { meta: RouteMeta }[],
  roles: readonly Role[]
): boolean {
  return matched.every(
    (record) => record.meta.requiresRole === undefined || roles.includes(record.meta.requiresRole)
  )
}

/**
 * Whether a route's `:site` param, when it has one, is among the admin's sites (the token's
 * adminSites: every site for a super admin, the linked ones otherwise). Routes without a site pass.
 */
export function isSiteAllowed(
  params: RouteParamsGeneric,
  adminSites: readonly AdminSite[]
): boolean {
  const site = params.site

  return typeof site !== 'string' || canOpenSite(site, adminSites)
}
