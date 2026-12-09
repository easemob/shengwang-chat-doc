import type { Router } from 'vue-router'

const RELOAD_KEY = 'vuepress:chunk-reload'

export const isChunkLoadError = (error: unknown): boolean =>
  /dynamically imported module|importing a module script failed|loading (?:css )?chunk .+ failed|unable to preload css|error loading dynamically imported module/i.test(
    String((error as Error)?.message ?? error)
  )

export function installNavigationRecovery(router: Router, browser: Window): void {
  router.onError((error, to) => {
    if (!isChunkLoadError(error)) return

    const target = router.resolve(to.fullPath).href
    const current = `${browser.location.pathname}${browser.location.search}${browser.location.hash}`
    try {
      if (browser.sessionStorage.getItem(RELOAD_KEY) === target) return
      browser.sessionStorage.setItem(RELOAD_KEY, target)
    } catch {
      // Storage can be disabled. A full navigation still works, but never
      // reload the current URL without a persistent loop guard.
      if (current === target) return
    }

    if (current === target) browser.location.reload()
    else browser.location.assign(target)
  })

  router.afterEach((to, _from, failure) => {
    // afterEach also runs for aborted/duplicated navigation. Only a completed
    // navigation proves the target loaded and allows another recovery later.
    if (failure) return
    try {
      if (browser.sessionStorage.getItem(RELOAD_KEY) === router.resolve(to.fullPath).href) {
        browser.sessionStorage.removeItem(RELOAD_KEY)
      }
    } catch {
      // Navigation must remain usable when browser storage is unavailable.
    }
  })
}
