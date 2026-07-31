import { render, screen } from '@testing-library/react'
import React from 'react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

const authMock = vi.fn()

vi.mock('next/headers.js', () => ({
  headers: async () => new Headers(),
}))

vi.mock('payload', async (importOriginal) => ({
  ...(await importOriginal<typeof import('payload')>()),
  getPayload: async () => ({ auth: authMock }),
}))

describe('RootLayout', () => {
  it('wraps children in the document shell', async () => {
    const { default: RootLayout, metadata } = await import('@/app/(frontend)/layout')

    expect(metadata.title).toBe('Payload Blank Template')

    const element = await RootLayout({ children: React.createElement('span', null, 'child') })

    expect(element.props.lang).toBe('en')
    expect(JSON.stringify(element)).toContain('child')
  })
})

describe('HomePage', () => {
  beforeEach(() => {
    authMock.mockReset()
  })

  afterEach(() => {
    document.body.innerHTML = ''
  })

  const renderHomePage = async () => {
    const { default: HomePage } = await import('@/app/(frontend)/page')
    render(await HomePage())
  }

  it('greets anonymous visitors', async () => {
    authMock.mockResolvedValue({ user: null })

    await renderHomePage()

    expect(screen.getByRole('heading').textContent).toBe('Welcome to your new project.')
    expect(screen.getByRole('link', { name: 'Go to admin panel' })).toHaveProperty('href')
  })

  it('greets an authenticated user by email', async () => {
    authMock.mockResolvedValue({ user: { email: 'dev@payloadcms.com' } })

    await renderHomePage()

    expect(screen.getByRole('heading').textContent).toBe('Welcome back, dev@payloadcms.com')
  })
})
