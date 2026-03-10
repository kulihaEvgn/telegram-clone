const LEVELS = ['debug', 'info', 'warn', 'error'] as const
type Level = (typeof LEVELS)[number]

const currentLevel = (): Level => {
  const level = (import.meta.env?.VITE_LOG_LEVEL as Level) ?? 'info'
  return LEVELS.includes(level) ? level : 'info'
}

const levelIndex = (l: Level) => LEVELS.indexOf(l)

export const logger = {
  debug: (msg: string, data?: object) => {
    if (levelIndex(currentLevel()) <= levelIndex('debug')) {
      console.log(`[DEBUG] ${msg}`, data ?? '')
    }
  },
  info: (msg: string, data?: object) => {
    if (levelIndex(currentLevel()) <= levelIndex('info')) {
      console.log(`[INFO] ${msg}`, data ?? '')
    }
  },
  warn: (msg: string, data?: object) => {
    if (levelIndex(currentLevel()) <= levelIndex('warn')) {
      console.warn(`[WARN] ${msg}`, data ?? '')
    }
  },
  error: (msg: string, data?: object) => {
    if (levelIndex(currentLevel()) <= levelIndex('error')) {
      console.error(`[ERROR] ${msg}`, data ?? '')
    }
  },
}
