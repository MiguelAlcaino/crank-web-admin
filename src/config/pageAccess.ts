import { Role } from '@/utils/userRoles'

/**
 * The least role that opens each admin page, as the venue asked for it:
 *
 * - Staff: clients, class schedule, class schedule config, transactions, my settings.
 * - Admin (ROLE_ADMIN_MANAGER): everything Staff has, plus packages, gift cards, staff and room
 *   layouts.
 * - Super Admin: everything, including Settings (global to every venue, so super admin only).
 *
 * Roles are compared against the token's roles, which the backend expands through its role
 * hierarchy: a super admin carries ROLE_ADMIN_MANAGER and ROLE_STAFF, an admin carries ROLE_STAFF.
 * Staff and Admin pages that take a site only list the admin's own sites (see siteAccess.ts).
 *
 * The sidebar and the router both read this map, so a page is either shown and reachable or neither.
 * It is the frontend half only: the backend still decides what each operation allows.
 */
export const PAGE_ROLES = {
  // Staff
  admin_customers: Role.ROLE_STAFF,
  admin_classes_calendar: Role.ROLE_STAFF,
  admin_class_schedule_config: Role.ROLE_STAFF,
  admin_transactions: Role.ROLE_STAFF,
  admin_transaction_detail: Role.ROLE_STAFF,

  // Admin
  admin_class_packages: Role.ROLE_ADMIN_MANAGER,
  admin_products: Role.ROLE_ADMIN_MANAGER,
  admin_gift_cards: Role.ROLE_ADMIN_MANAGER,
  admin_customer_gift_cards: Role.ROLE_ADMIN_MANAGER,
  admin_mindbody_staff: Role.ROLE_ADMIN_MANAGER,
  admin_room_layout_list: Role.ROLE_ADMIN_MANAGER,
  admin_room_layout_create: Role.ROLE_ADMIN_MANAGER,
  admin_room_layout_edit: Role.ROLE_ADMIN_MANAGER,

  // Super Admin
  admin_payment_links: Role.ROLE_SUPER_ADMIN,
  admin_session_types: Role.ROLE_SUPER_ADMIN,
  admin_instructor_profiles: Role.ROLE_SUPER_ADMIN,
  admin_webhook_events: Role.ROLE_SUPER_ADMIN,
  admin_users: Role.ROLE_SUPER_ADMIN,
  admin_settings: Role.ROLE_SUPER_ADMIN,
  admin_send_notification: Role.ROLE_SUPER_ADMIN,
  admin_blacklisted_phones: Role.ROLE_SUPER_ADMIN,
  admin_mindbody_clients: Role.ROLE_SUPER_ADMIN
} as const satisfies Record<string, Role>

export type AdminPageName = keyof typeof PAGE_ROLES

/**
 * The roles each role implies here, mirroring the backend's role hierarchy, so the menu does not
 * depend on the token being expanded (an Admin token from before ROLE_ADMIN_MANAGER reached
 * ROLE_STAFF lacks ROLE_STAFF).
 */
const IMPLIED_ROLES: Partial<Record<Role, readonly Role[]>> = {
  [Role.ROLE_SUPER_ADMIN]: [Role.ROLE_ADMIN_MANAGER, Role.ROLE_STAFF],
  [Role.ROLE_ADMIN_MANAGER]: [Role.ROLE_STAFF]
}

/** Whether `roles` hold `required`, directly or through IMPLIED_ROLES. */
export function holdsRole(roles: readonly Role[], required: Role): boolean {
  return roles.some((role) => role === required || IMPLIED_ROLES[role]?.includes(required))
}

export function canOpenPage(page: AdminPageName, roles: readonly Role[]): boolean {
  return holdsRole(roles, PAGE_ROLES[page])
}
