import { flushPromises, mount } from '@vue/test-utils'
import { createPinia, setActivePinia } from 'pinia'
import { beforeEach, describe, expect, it, vi } from 'vitest'

import SyncAllClassesButton from '@/modules/class-schedule/components/SyncAllClassesButton.vue'
import { SiteEnum } from '@/modules/shared/interfaces'
import { useAuthenticationStore } from '@/stores/authToken'

import { adminToken } from '../support/adminToken'
import { useMemoryLocalStorage } from '../support/memoryLocalStorage'

vi.mock('@/router', () => ({ default: {} }))

async function mountButtonFor(roles: string[]) {
  useAuthenticationStore().setSession(adminToken(roles, ['dubai']))
  const syncAllClasses = vi.fn().mockResolvedValue(true)
  const button = mount(SyncAllClassesButton, {
    props: { site: SiteEnum.Dubai, disabled: false },
    global: { provide: { gqlApiService: { syncAllClasses } } }
  })
  await flushPromises()

  return { button, syncAllClasses }
}

describe('SyncAllClassesButton', () => {
  beforeEach(() => {
    useMemoryLocalStorage()
    setActivePinia(createPinia())
  })

  it.each([
    ['a super admin', ['ROLE_SUPER_ADMIN', 'ROLE_USER']],
    ['an admin manager', ['ROLE_ADMIN_MANAGER', 'ROLE_STAFF', 'ROLE_USER']]
  ])('lets %s sync the classes of the site', async (_, roles) => {
    const { button, syncAllClasses } = await mountButtonFor(roles)

    await button.find('button').trigger('click')

    expect(syncAllClasses).toHaveBeenCalledWith(SiteEnum.Dubai)
  })

  it.each([
    ['staff', ['ROLE_STAFF', 'ROLE_INSTRUCTOR', 'ROLE_USER']],
    ['an instructor', ['ROLE_INSTRUCTOR', 'ROLE_USER']]
  ])('is hidden from %s', async (_, roles) => {
    const { button } = await mountButtonFor(roles)

    expect(button.find('button').exists()).toBe(false)
  })
})
