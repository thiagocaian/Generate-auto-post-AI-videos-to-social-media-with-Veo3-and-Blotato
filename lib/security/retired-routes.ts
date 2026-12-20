// Field-service and other pre-portal modules. They stay in the repo, but a
// signed-in client is sent back to the portal so those screens are not part
// of the weekly service.

export const RETIRED_APP_PREFIXES = [
  '/warehouse',
  '/materials',
  '/quotes',
  '/jobs',
  '/invoices',
  '/calendar',
  '/compliance',
  '/field-commander',
  '/marketing',
  '/platforms',
  '/reports',
  '/operator',
  '/email-preview',
] as const

function normalizePath(pathname: string) {
  if (pathname.length > 1 && pathname.endsWith('/')) return pathname.slice(0, -1)
  return pathname
}

export function isRetiredAppPath(pathname: string) {
  const path = normalizePath(pathname)
  return RETIRED_APP_PREFIXES.some(prefix => path === prefix || path.startsWith(prefix + '/'))
}
