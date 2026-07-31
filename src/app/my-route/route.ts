import configPromise from '@payload-config'
import { getPayload } from 'payload'

export const GET = async (_request: Request) => {
  try {
    await getPayload({
      config: configPromise,
    })

    return Response.json({
      message: 'This is an example of a custom route.',
    })
  } catch (error) {
    console.error('GET /my-route failed', error)

    return Response.json(
      {
        error: error instanceof Error ? error.message : 'Unknown error',
      },
      { status: 500 },
    )
  }
}
