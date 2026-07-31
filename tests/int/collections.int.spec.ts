import type { CollectionConfig } from 'payload'
import { describe, expect, it } from 'vitest'

import { Media } from '@/collections/Media'
import { Users } from '@/collections/Users'

const fieldByName = (collection: CollectionConfig, name: string) =>
  collection.fields.find((field) => 'name' in field && field.name === name)

describe('Users collection', () => {
  it('is an auth-enabled collection titled by email', () => {
    expect(Users.slug).toBe('users')
    expect(Users.auth).toBe(true)
    expect(Users.admin?.useAsTitle).toBe('email')
  })

  it('exposes a richText Desc1 field', () => {
    expect(fieldByName(Users, 'Desc1')).toMatchObject({ name: 'Desc1', type: 'richText' })
  })
})

describe('Media collection', () => {
  it('is an upload collection that is publicly readable', () => {
    expect(Media.slug).toBe('media')
    expect(Media.upload).toBe(true)
    expect(Media.access?.read?.({} as Parameters<NonNullable<typeof Media.access.read>>[0])).toBe(
      true,
    )
  })

  it('requires alt text', () => {
    expect(fieldByName(Media, 'alt')).toMatchObject({ name: 'alt', type: 'text', required: true })
  })
})
