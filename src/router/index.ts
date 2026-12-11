import { createRouter, createWebHistory } from 'vue-router'

import { authService } from '@/services/authService'
import UnauthorizedView from '@/modules/auth/views/UnauthorizedView.vue'
import { Role } from '@/utils/userRoles'
import { AdminFeature, isFeatureAvailable } from '@/config/backendProfile'
import { hasRequiredRoles, isSiteAllowed } from '@/router/roleGuard'
import { holdsRole, PAGE_ROLES } from '@/config/pageAccess'

declare module 'vue-router' {
  interface RouteMeta {
    requiresAuth?: boolean
    /** Admins without this role are sent to the unauthorized page. */
    role?: Role
    /**
     * Admins without this role do not see the page at all: they are sent to the dashboard, the
     * same as an unavailable feature, and the sidebar hides its entry.
     */
    requiresRole?: Role
    title?: string
    /** Routes whose feature is not available on the current backend profile are not reachable. */
    feature?: AdminFeature
  }
}

const router = createRouter({
  history: createWebHistory(),
  routes: [
    // --- Public routes (no layout) ---
    // The admin is the whole app: a signed-out visitor ends on the admin login through the guard.
    {
      path: '/',
      name: 'home',
      redirect: { name: 'admin_dashboard' }
    },
    {
      path: '/login',
      name: 'login',
      meta: { requiresAuth: false },
      component: () => import('@/modules/auth/views/LoginView.vue')
    },
    {
      path: '/admin/login',
      name: 'admin_login',
      meta: { requiresAuth: false },
      component: () => import('@/modules/auth/views/AdminLoginView.vue')
    },
    {
      path: '/unauthorized',
      name: 'unauthorized',
      component: UnauthorizedView
    },

    // --- Admin routes (with AdminLayout sidebar) ---
    {
      path: '/admin',
      component: () => import('@/layouts/AdminLayout.vue'),
      meta: { requiresAuth: true },
      children: [
        {
          path: '',
          name: 'admin_dashboard',
          component: () => import('@/views/AdminDashboardView.vue')
        },

        // --- Already migrated pages ---
        {
          path: 'gift-cards',
          name: 'admin_gift_cards',
          meta: { feature: AdminFeature.GiftCards, role: PAGE_ROLES.admin_gift_cards },
          component: () => import('@/modules/gift-card/views/GiftCardListView.vue')
        },
        {
          path: 'payment-links',
          name: 'admin_payment_links',
          meta: { feature: AdminFeature.PaymentLinks, role: PAGE_ROLES.admin_payment_links },
          component: () => import('@/modules/payment-links/views/PaymentLinkListView.vue')
        },
        {
          path: 'users',
          name: 'admin_users',
          meta: { feature: AdminFeature.AdminUsers, role: PAGE_ROLES.admin_users },
          component: () => import('@/modules/admin-user/views/AdminUserListView.vue')
        },
        {
          path: 'my-settings',
          name: 'admin_my_settings',
          meta: { feature: AdminFeature.MySettings },
          component: () => import('@/modules/my-admin-settings/views/MyAdminSettingsView.vue')
        },
        {
          path: 'webhook-events',
          name: 'admin_webhook_events',
          meta: { feature: AdminFeature.WebhookEvents, role: PAGE_ROLES.admin_webhook_events },
          component: () => import('@/modules/webhook-events/views/WebhookEventsView.vue')
        },
        {
          path: 'instructor-profiles',
          name: 'admin_instructor_profiles',
          meta: {
            feature: AdminFeature.InstructorProfiles,
            role: PAGE_ROLES.admin_instructor_profiles
          },
          component: () => import('@/modules/instructor-profile/views/InstructorProfilesView.vue')
        },
        {
          path: 'session-types',
          name: 'admin_session_types',
          meta: { feature: AdminFeature.SessionTypes, role: PAGE_ROLES.admin_session_types },
          component: () => import('@/modules/session-type/views/SessionTypesView.vue')
        },
        {
          path: 'class-packages/:site',
          name: 'admin_class_packages',
          meta: { feature: AdminFeature.ClassPackages, role: PAGE_ROLES.admin_class_packages },
          component: () => import('@/modules/products/views/ClassPackageListView.vue')
        },
        {
          // Packages on crank-payments main's local Product entity; class-packages is KAN-231's.
          path: 'products/:site',
          name: 'admin_products',
          meta: { feature: AdminFeature.AdminProducts, role: PAGE_ROLES.admin_products },
          component: () => import('@/modules/admin-products/views/AdminProductListView.vue')
        },
        {
          path: 'class-schedule-config/:site',
          name: 'admin_class_schedule_config',
          meta: {
            feature: AdminFeature.ClassScheduleConfig,
            role: PAGE_ROLES.admin_class_schedule_config
          },
          component: () =>
            import('@/modules/class-schedule-config/views/ClassScheduleConfigView.vue')
        },
        {
          path: 'classes-calendar',
          name: 'admin_classes_calendar',
          meta: { feature: AdminFeature.ClassesCalendar },
          component: () => import('@/modules/class-schedule/views/ClassScheduleView.vue')
        },
        {
          path: 'room-layout/:site',
          name: 'admin_room_layout_list',
          meta: { feature: AdminFeature.RoomLayouts, role: PAGE_ROLES.admin_room_layout_list },
          component: () => import('@/modules/room-layout/views/RoomLayoutListView.vue')
        },
        {
          path: 'room-layout/create',
          name: 'admin_room_layout_create',
          meta: { feature: AdminFeature.RoomLayouts, role: PAGE_ROLES.admin_room_layout_create },
          component: () => import('@/modules/room-layout/views/RoomLayoutView.vue')
        },
        {
          path: 'room-layout/edit/:id',
          name: 'admin_room_layout_edit',
          meta: { feature: AdminFeature.RoomLayouts, role: PAGE_ROLES.admin_room_layout_edit },
          component: () => import('@/modules/room-layout/views/RoomLayoutView.vue')
        },
        {
          path: 'customer/create',
          name: 'admin_customer_create',
          meta: { feature: AdminFeature.Customer },
          component: () => import('@/modules/customer/views/CustomerCreateView.vue')
        },
        {
          path: 'customer/edit/:id',
          name: 'admin_customer_edit',
          meta: { feature: AdminFeature.Customer },
          component: () => import('@/modules/customer/views/CustomerEditView.vue')
        },
        {
          path: 'customer/:id',
          name: 'admin_customer_profile',
          meta: { feature: AdminFeature.Customer },
          component: () => import('@/modules/customer/views/CustomerProfileView.vue')
        },

        // --- Placeholder routes for pages to be migrated ---
        {
          path: 'transactions',
          name: 'admin_transactions',
          meta: { feature: AdminFeature.Transactions, role: PAGE_ROLES.admin_transactions },
          component: () => import('@/modules/transaction-records/views/TransactionListView.vue')
        },
        {
          path: 'transactions/:id',
          name: 'admin_transaction_detail',
          meta: { feature: AdminFeature.Transactions, role: PAGE_ROLES.admin_transaction_detail },
          component: () => import('@/modules/transaction-records/views/TransactionDetailView.vue')
        },
        {
          path: 'incomplete-feedbacks',
          name: 'admin_incomplete_feedbacks',
          meta: { feature: AdminFeature.IncompleteFeedbacks, requiresRole: Role.ROLE_DEVELOPER },
          component: () =>
            import(
              '@/modules/incomplete-transaction-feedbacks/views/IncompleteTransactionFeedbackListView.vue'
            )
        },
        {
          path: 'failed-messages',
          name: 'admin_failed_messages',
          meta: { feature: AdminFeature.FailedMessages, requiresRole: Role.ROLE_DEVELOPER },
          component: () => import('@/modules/failed-messages/views/FailedMessagesView.vue')
        },
        {
          path: 'subscriptions/:id',
          name: 'admin_subscription_detail',
          meta: { feature: AdminFeature.Subscriptions },
          component: () => import('@/modules/subscription/views/SubscriptionDetailView.vue')
        },
        {
          path: 'customers',
          name: 'admin_customers',
          meta: { feature: AdminFeature.CustomersList },
          component: () => import('@/modules/customer-list/views/CustomerListView.vue')
        },
        {
          path: 'bulk-vod-activator',
          name: 'admin_bulk_vod_activator',
          meta: { feature: AdminFeature.BulkVod },
          component: () => import('@/modules/bulk-vod-activator/views/BulkVodActivatorView.vue')
        },
        {
          path: 'customer-gift-cards',
          name: 'admin_customer_gift_cards',
          meta: {
            feature: AdminFeature.CustomerGiftCards,
            role: PAGE_ROLES.admin_customer_gift_cards,
            title: 'Pending Gift Cards'
          },
          component: () =>
            isFeatureAvailable(AdminFeature.PendingGiftCardsPage)
              ? import('@/modules/customer-gift-cards/views/CustomerGiftCardListView.vue')
              : import('@/views/PlaceholderView.vue')
        },
        {
          path: 'mindbody-clients',
          name: 'admin_mindbody_clients',
          meta: { feature: AdminFeature.MindbodyClients, role: PAGE_ROLES.admin_mindbody_clients },
          component: () => import('@/modules/mindbody-clients/views/MindbodyClientListView.vue')
        },
        {
          path: 'mindbody-staff',
          name: 'admin_mindbody_staff',
          meta: { feature: AdminFeature.MindbodyStaff, role: PAGE_ROLES.admin_mindbody_staff },
          component: () => import('@/modules/mindbody-staff/views/MindbodyStaffView.vue')
        },
        {
          path: 'settings',
          name: 'admin_settings',
          meta: { feature: AdminFeature.SystemSettings, role: PAGE_ROLES.admin_settings },
          component: () => import('@/modules/system-settings/views/SystemSettingsView.vue')
        },
        {
          path: 'blacklisted-phones',
          name: 'admin_blacklisted_phones',
          meta: { feature: AdminFeature.Blacklist, role: PAGE_ROLES.admin_blacklisted_phones },
          component: () => import('@/modules/mobile-number-blacklist/views/BlacklistView.vue')
        },
        {
          path: 'send-notification',
          name: 'admin_send_notification',
          meta: {
            feature: AdminFeature.PushNotifications,
            role: PAGE_ROLES.admin_send_notification
          },
          component: () => import('@/modules/push-notifications/views/SendPushNotificationView.vue')
        }
      ]
    },

    // --- Legacy standalone routes (for backward compatibility with start-app-functions) ---
    {
      path: '/user/create',
      name: 'user_create',
      meta: { feature: AdminFeature.Customer, requiresAuth: true },
      component: () => import('@/modules/customer/views/CustomerCreateView.vue')
    },
    {
      path: '/user/edit/:id',
      name: 'user_edit',
      meta: { feature: AdminFeature.Customer, requiresAuth: true },
      component: () => import('@/modules/customer/views/CustomerEditView.vue')
    },
    {
      path: '/admin/calendar-class',
      name: 'admin_calendar_class',
      meta: { feature: AdminFeature.ClassesCalendar, requiresAuth: true },
      component: () => import('@/modules/class-schedule/views/ClassScheduleView.vue')
    },
    {
      path: '/admin/room-layout/list',
      name: 'legacy_admin_room_layout_list',
      meta: { feature: AdminFeature.RoomLayouts, requiresAuth: true },
      component: () => import('@/modules/room-layout/views/RoomLayoutListView.vue')
    },
    {
      path: '/admin/room-layout/create',
      name: 'legacy_admin_room_layout_create',
      meta: { feature: AdminFeature.RoomLayouts, requiresAuth: true },
      component: () => import('@/modules/room-layout/views/RoomLayoutView.vue')
    },
    {
      path: '/admin/room-layout/edit/:id',
      name: 'legacy_admin_room_layout_edit',
      meta: { feature: AdminFeature.RoomLayouts, requiresAuth: true },
      component: () => import('@/modules/room-layout/views/RoomLayoutView.vue')
    },
    {
      path: '/class-schedules',
      name: 'class_schedules',
      meta: { feature: AdminFeature.ClassScheduleConfig, requiresAuth: true },
      component: () => import('@/modules/class-schedule-config/views/ClassScheduleConfigView.vue')
    },
    {
      path: '/customer-profile/:id',
      name: 'customer_profile',
      meta: { feature: AdminFeature.Customer, requiresAuth: true },
      component: () => import('@/modules/customer/views/CustomerProfileView.vue')
    },
    {
      path: '/gift-cards',
      name: 'gift_cards',
      meta: { feature: AdminFeature.GiftCards, requiresAuth: true },
      component: () => import('@/modules/gift-card/views/GiftCardListView.vue')
    },
    {
      path: '/admin-users',
      name: 'admin_users_legacy',
      meta: { feature: AdminFeature.AdminUsers, requiresAuth: true, role: Role.ROLE_SUPER_ADMIN },
      component: () => import('@/modules/admin-user/views/AdminUserListView.vue')
    },
    {
      path: '/my-admin-settings',
      name: 'my_admin_settings',
      meta: { feature: AdminFeature.MySettings, requiresAuth: true },
      component: () => import('@/modules/my-admin-settings/views/MyAdminSettingsView.vue')
    },
    {
      path: '/payment-links',
      name: 'payment_links',
      meta: { feature: AdminFeature.PaymentLinks, requiresAuth: true },
      component: () => import('@/modules/payment-links/views/PaymentLinkListView.vue')
    },
    {
      path: '/instructor-profiles',
      name: 'instructor_profiles',
      meta: { feature: AdminFeature.InstructorProfiles, requiresAuth: true },
      component: () => import('@/modules/instructor-profile/views/InstructorProfilesView.vue')
    },
    {
      path: '/session-types',
      name: 'session_types',
      meta: { feature: AdminFeature.SessionTypes, requiresAuth: true },
      component: () => import('@/modules/session-type/views/SessionTypesView.vue')
    },
    {
      path: '/webhook-events',
      name: 'webhook_events',
      meta: {
        feature: AdminFeature.WebhookEvents,
        requiresAuth: true,
        role: Role.ROLE_SUPER_ADMIN
      },
      component: () => import('@/modules/webhook-events/views/WebhookEventsView.vue')
    },
    {
      path: '/class-packages',
      name: 'class_packages',
      meta: { feature: AdminFeature.ClassPackages, requiresAuth: true },
      component: () => import('@/modules/products/views/ClassPackageListView.vue')
    },
    // An unknown path lands on the dashboard (or the admin login when signed out) instead of a blank page
    {
      path: '/:pathMatch(.*)*',
      redirect: { name: 'admin_dashboard' }
    }
  ]
})

router.beforeEach(async (to, from, next) => {
  const unavailable = to.matched.some(
    (record) => record.meta.feature !== undefined && !isFeatureAvailable(record.meta.feature)
  )
  if (unavailable) {
    next({ name: 'admin_dashboard' })
    return
  }

  const authRequired = to.matched.some((record) => record.meta.requiresAuth) as boolean
  const user = authService.getUser()

  if (authRequired && !user) {
    // The admin login brings the visitor back to the page they asked for
    next({ name: 'admin_login', query: { redirect: to.fullPath } })
  } else if (!hasRequiredRoles(to.matched, user?.roles ?? [])) {
    next({ name: 'admin_dashboard' })
  } else if (user && !isSiteAllowed(to.params, user.adminSites ?? [])) {
    // A per-site page (e.g. /admin/room-layout/dubai) for a site the admin is not linked to
    next({ name: 'unauthorized' })
  } else if (authRequired && user) {
    const requiredRole = (to.meta.role || null) as Role | null

    if (requiredRole) {
      // A super admin holds the Admin and Staff roles too, and an Admin the Staff one.
      if (!holdsRole(user.roles, requiredRole)) {
        next({ name: 'unauthorized' })
      } else {
        next()
      }
    } else {
      next()
    }
  } else {
    next()
  }
})

export default router
