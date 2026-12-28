import 'dotenv/config'
import { loadEnv } from '../config'
import { app } from './config/app'
import { logger } from '../infra/logger/logger'

const env = loadEnv()
const port = env.PORT

app.listen({ port, host: '0.0.0.0' }, (err, address) => {
  if (err != null) {
    logger.error(err)
    process.exit(1)
  }
  logger.info(`[VoiceAgent] Server listening at ${address}`)
})
