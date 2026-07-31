import { describe, expect, it } from 'vitest'

import { GET } from '@/app/my-route/route'

describe('GET /my-route', () => {
  it('responds with the example JSON body', async () => {
    const response = await GET(new Request('http://localhost:3000/my-route'))

    expect(response.status).toBe(200)
    expect(response.headers.get('content-type')).toContain('application/json')
    await expect(response.json()).resolves.toEqual({
      message: 'This is an example of a custom route.',
    })
  })
})
