import * as Sentry from '@sentry/react'

const DSN = import.meta.env.VITE_SENTRY_DSN

// Ініціалізація Sentry: відстеження помилок, продуктивності та записів сесій
export function initMonitoring() {
  if (!DSN) return
  Sentry.init({
    dsn: DSN,
    integrations: [Sentry.browserTracingIntegration(), Sentry.replayIntegration()],
    tracesSampleRate: 1.0,
    replaysSessionSampleRate: 0.1,
    replaysOnErrorSampleRate: 1.0,
    environment: import.meta.env.MODE,
  })
}

// Контекст користувача (null — очищення при виході)
export function setMonitoringUser(user) {
  Sentry.setUser(user)
}
