import { getPayload, type Payload } from 'payload'

import config from '@/payload.config'

export const getPayloadClient = async (): Promise<Payload> => {
  const payloadConfig = await config
  return getPayload({ config: payloadConfig })
}
