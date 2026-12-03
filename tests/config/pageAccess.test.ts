import { createPinia, setActivePinia } from 'pinia'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import type * as BackendProfileModule from '@/config/backendProfile'

import { canOpenPage, PAGE_ROLES, type AdminPageName } from '@/config/pageAccess'
import { canOpenSite, filterToAdminSites } from '@/config/siteAccess'
import router from '@/router'
import { useAuthenticationStore } from '@/stores/authToken'
import { Role } from '@/utils/userRoles'

import { adminToken } from '../support/adminToken'
import { useMemoryLocalStorage } from '../support/memoryLocalStorage'

// Every feature available, so a redirect can only come from the role or site checks.
vi.mock('@/config/backendProfile', async (importOriginal) => ({
  ...(await importOriginal<typeof BackendProfileModule>()),
  isFeatureAvailable: () => true
}))

// The roles each kind of admin carries in its token, expanded by the backend's role hierarchy.
const STAFF = [Role.ROLE_STAFF, Role.ROLE_INSTRUCTOR, 'ROLE_ADMIN', Role.ROLE_USER] as Role[]
const ADMIN = [Role.ROLE_ADMIN_MANAGER, ...STAFF]
const SUPER_ADMIN = [Role.ROLE_SUPER_ADMIN, ...ADMIN]
const INSTRUCTOR = [Role.ROLE_INSTRUCTOR, 'ROLE_ADMIN', Role.ROLE_USER] as Role[]

const STAFF_PAGES: AdminPageName[] = [
  'admin_customers',
  'admin_classes_calendar',
  'admin_class_schedule_config',
  'admin_transactions',
  'admin_transaction_detail',
  'admin_settings'
]
const ADMIN_PAGES: AdminPageName[] = [
  'admin_class_packages',
  'admin_products',
  'admin_gift_cards',
  'admin_customer_gift_cards',
  'admin_mindbody_staff',
  'admin_room_layout_list',
  'admin_room_layout_create',
  'admin_room_layout_edit'
]
const SUPER_ADMIN_PAGES = (Object.keys(PAGE_ROLES) as AdminPageName[]).filter(
  (page) => !STAFF_PAGES.includes(page) && !ADMIN_PAGES.includes(page)
)

describe('canOpenPage, the venue list', () => {
  it.each(STAFF_PAGES)('Staff, Admin and Super Admin open %s', (page) => {
    expect(canOpenPage(page, STAFF)).toBe(true)
    expect(canOpenPage(page, ADMIN)).toBe(true)
    expect(canOpenPage(page, SUPER_ADMIN)).toBe(true)
  })

  it.each(ADMIN_PAGES)('Admin and Super Admin open %s, Staff does not', (page) => {
    expect(canOpenPage(page, STAFF)).toBe(false)
    expect(canOpenPage(page, ADMIN)).toBe(true)
    expect(canOpenPage(page, SUPER_ADMIN)).toBe(true)
  })

  it.each(SUPER_ADMIN_PAGES)('only Super Admin opens %s', (page) => {
    expect(canOpenPage(page, STAFF)).toBe(false)
    expect(canOpenPage(page, ADMIN)).toBe(false)
    expect(canOpenPage(page, SUPER_ADMIN)).toBe(true)
  })

  it('does not depend on the token being expanded', () => {
    // An Admin token issued before ROLE_ADMIN_MANAGER reached ROLE_STAFF, and a bare super admin.
    expect(canOpenPage('admin_transactions', [Role.ROLE_ADMIN_MANAGER])).toBe(true)
    expect(canOpenPage('admin_transactions', [Role.ROLE_SUPER_ADMIN])).toBe(true)
    expect(canOpenPage('admin_room_layout_list', [Role.ROLE_SUPER_ADMIN])).toBe(true)
    expect(canOpenPage('admin_users', [Role.ROLE_ADMIN_MANAGER])).toBe(false)
  })

  it('gives an Instructor none of the mapped pages', () => {
    for (const page of Object.keys(PAGE_ROLES) as AdminPageName[]) {
      expect(canOpenPage(page, INSTRUCTOR)).toBe(false)
    }
  })
})

describe('site access', () => {
  const qatar = { name: 'Qatar', serviceKey: 'qatar' }

  it('keeps only the admin sites', () => {
    const sites = [
      { name: 'Dubai', code: 'dubai' },
      { name: 'Qatar', code: 'qatar' }
    ]

    expect(filterToAdminSites(sites, [qatar])).toEqual([{ name: 'Qatar', code: 'qatar' }])
  })

  it('opens a site of the admin and refuses another', () => {
    expect(canOpenSite('qatar', [qatar])).toBe(true)
    expect(canOpenSite('dubai', [qatar])).toBe(false)
  })
})

describe('router', () => {
  beforeEach(async () => {
    useMemoryLocalStorage()
    setActivePinia(createPinia())
    await router.push('/login')
  })

  it('routes each mapped page with its role from the map', () => {
    for (const [page, role] of Object.entries(PAGE_ROLES)) {
      if (page === 'admin_customers' || page === 'admin_classes_calendar') continue
      expect(router.getRoutes().find((route) => route.name === page)?.meta.role).toBe(role)
    }
  })

  it('leaves the calendar and the customers list open to instructors', async () => {
    useAuthenticationStore().setSession(adminToken(INSTRUCTOR, ['qatar']))

    await router.push('/admin/classes-calendar')

    expect(router.currentRoute.value.name).toBe('admin_classes_calendar')
  })

  it('lets Staff open the transactions', async () => {
    useAuthenticationStore().setSession(adminToken(STAFF, ['qatar']))

    await router.push('/admin/transactions')

    expect(router.currentRoute.value.name).toBe('admin_transactions')
  })

  it('refuses Staff a room layout page', async () => {
    useAuthenticationStore().setSession(adminToken(STAFF, ['qatar']))

    await router.push('/admin/room-layout/qatar')

    expect(router.currentRoute.value.name).toBe('unauthorized')
  })

  it('lets an Admin open the room layouts of its own site', async () => {
    useAuthenticationStore().setSession(adminToken(ADMIN, ['qatar']))

    await router.push('/admin/room-layout/qatar')

    expect(router.currentRoute.value.name).toBe('admin_room_layout_list')
  })

  it("refuses an Admin another site's room layouts", async () => {
    useAuthenticationStore().setSession(adminToken(ADMIN, ['qatar']))

    await router.push('/admin/room-layout/dubai')

    expect(router.currentRoute.value.name).toBe('unauthorized')
  })

  it('refuses Staff the class schedule config of another site', async () => {
    useAuthenticationStore().setSession(adminToken(STAFF, ['qatar']))

    await router.push('/admin/class-schedule-config/dubai')

    expect(router.currentRoute.value.name).toBe('unauthorized')
  })
})
