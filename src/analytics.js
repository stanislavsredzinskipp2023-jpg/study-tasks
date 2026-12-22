import posthog from 'posthog-js'

const KEY = import.meta.env.VITE_PUBLIC_POSTHOG_KEY
const HOST = import.meta.env.VITE_PUBLIC_POSTHOG_HOST

// Ініціалізація PostHog (лише якщо ключ задано у .env)
export function initAnalytics() {
  if (!KEY) return
  posthog.init(KEY, {
    api_host: HOST,
    person_profiles: 'identified_only',
  })
}

// Відправлення кастомної події з властивостями
export function track(event, properties = {}) {
  if (posthog.__loaded) posthog.capture(event, properties)
}

// Підписка на Feature Flag: колбек отримує true / false
export function onFlag(flag, callback) {
  if (!posthog.__loaded) return
  posthog.onFeatureFlags(() => callback(Boolean(posthog.isFeatureEnabled(flag))))
}
