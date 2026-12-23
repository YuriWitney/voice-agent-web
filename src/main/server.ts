import 'dotenv/config'
import { app } from './config/app'
import { env } from '../config'

const port = Number(env.PORT) ?? 3333

app.listen({ port, host: '0.0.0.0' }, (err, address) => {
  if (err != null) {
    app.log.error(err)
    process.exit(1)
  }
  app.log.info(`[VoiceAgent] Server listening at ${address}`)
})
