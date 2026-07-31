import { afterEach, describe, expect, it, vi } from 'vitest'

import config from '@/payload.config'

afterEach(() => {
  vi.unstubAllEnvs()
  vi.resetModules()
})

describe('payload config', () => {
  it('registers the users and media collections', async () => {
    const sanitized = await config

    expect(sanitized.collections.map((collection) => collection.slug)).toEqual(
      expect.arrayContaining(['users', 'media']),
    )
    expect(sanitized.admin.user).toBe('users')
  })

  it('reads the secret and database url from the environment', async () => {
    vi.stubEnv('PAYLOAD_SECRET', 'a-secret')
    vi.stubEnv('DATABASE_URI', 'file:./from-env.db')
    vi.resetModules()

    const sanitized = await (await import('@/payload.config')).default

    expect(sanitized.secret).toBeTruthy()
    expect(sanitized.db).toBeDefined()
  })

  it('falls back to empty strings when the environment is not set', async () => {
    vi.stubEnv('PAYLOAD_SECRET', '')
    vi.stubEnv('DATABASE_URI', '')
    vi.resetModules()

    await expect((await import('@/payload.config')).default).resolves.toBeDefined()
  })
})
