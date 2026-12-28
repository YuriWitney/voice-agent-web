import z from 'zod'
import { logger } from './infra/logger/logger'

const schema = z.object({
  GROQ_API_KEY: z.string().min(1, 'GROQ_API_KEY is required'),
  ELEVENLABS_API_KEY: z.string().min(1, 'ELEVENLABS_API_KEY is required'),
  PORT: z.coerce.number().int().positive().default(3333)
})

export type Env = z.infer<typeof schema>

let cachedEnv: Env | null = null

export const loadEnv = (): Env => {
  if (cachedEnv != null) return cachedEnv

  const parsed = schema.safeParse(process.env)

  if (!parsed.success) {
    logger.error('[VoiceAgent] Variaveis de ambiente inválidas:\n' + z.prettifyError(parsed.error))
    process.exit(1)
  }

  cachedEnv = parsed.data
  logger.info('[VoiceAgent] Variaveis de ambiente carregadas com sucesso')

  return cachedEnv
}

export const getEnv = (): Env => {
  if (cachedEnv == null) {
    throw new Error('Environment not loaded. Call loadEnv() at startup.')
  }
  return cachedEnv
}
