import z from 'zod'
import { logger } from './infra/logger/logger'

const schema = z.object({
  GROQ_API_KEY: z.string().min(1, 'GROQ_API_KEY is required'),
  ELEVENLABS_API_KEY: z.string().min(1, 'ELEVENLABS_API_KEY is required'),
  PORT: z.coerce.number().int().positive().default(3333)
})

const parsed = schema.safeParse(process.env)

if (!parsed.success) {
  logger.error('[VoiceAgent] Variaveis de ambiente inválidas:\n' + z.prettifyError(parsed.error))
  process.exit(1)
}

logger.info('[VoiceAgent] Variaveis de ambiente carregadas com sucesso')

export const env = parsed.data
export type Env = z.infer<typeof schema>
