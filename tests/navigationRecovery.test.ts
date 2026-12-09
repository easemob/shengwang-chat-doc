import assert from 'node:assert/strict'
import { test } from 'node:test'
import { installNavigationRecovery, isChunkLoadError } from '../docs/.vuepress/navigationRecovery.ts'

function harness({ current = '/', storageDisabled = false, base = '' } = {}) {
  const values = new Map<string, string>()
  const destinations: string[] = []
  let reloads = 0
  let onError: any
  let afterEach: any
  const router = {
    onError: (handler: any) => { onError = handler },
    afterEach: (handler: any) => { afterEach = handler },
    resolve: (path: string) => ({ href: base + path }),
  }
  const browser = {
    location: {
      pathname: current, search: '', hash: '',
      assign: (target: string) => destinations.push(target),
      reload: () => reloads++,
    },
    sessionStorage: {
      getItem: (key: string) => {
        if (storageDisabled) throw new Error('SecurityError')
        return values.get(key) ?? null
      },
      setItem: (key: string, value: string) => values.set(key, value),
      removeItem: (key: string) => values.delete(key),
    },
  }
  installNavigationRecovery(router as any, browser as any)
  return { values, destinations, get reloads() { return reloads },
    fail: (message: string, fullPath = '/docs/product/introduction.html') => onError(new Error(message), { fullPath }),
    finish: (fullPath: string, failure?: object) => afterEach({ fullPath }, {}, failure),
  }
}

const chunkError = 'Failed to fetch dynamically imported module: /assets/page.js'
test('recognizes browser JS and CSS chunk failures, leaves application errors alone', () => {
  for (const message of [chunkError, 'Importing a module script failed.', 'Loading chunk 4 failed.',
    'Loading CSS chunk 4 failed.', 'Unable to preload CSS for /assets/page.css',
    'error loading dynamically imported module: /assets/page.js']) {
    assert.equal(isChunkLoadError(new Error(message)), true, message)
  }
  assert.equal(isChunkLoadError(new Error('Cannot read properties of undefined')), false)
})
test('recovers to the intended URL including base, query and hash, once per target', () => {
  const h = harness({ base: '/im' })
  const target = '/docs/product/introduction.html?q=test#intro'
  h.fail(chunkError, target)
  h.fail(chunkError, target)
  assert.deepEqual(h.destinations, ['/im' + target])
  h.finish(target, { type: 8 })
  h.fail(chunkError, target)
  assert.equal(h.destinations.length, 1)
  h.finish(target)
  h.fail(chunkError, target)
  assert.equal(h.destinations.length, 2)
})
test('reloads the current URL once and retains the guard for repeated failures', () => {
  const target = '/docs/product/introduction.html'
  const h = harness({ current: target })
  h.fail(chunkError, target)
  h.fail(chunkError, target)
  assert.equal(h.reloads, 1)
})
test('disabled storage does not break navigation or cause a reload loop', () => {
  const h = harness({ storageDisabled: true })
  assert.doesNotThrow(() => h.fail(chunkError))
  assert.equal(h.destinations.length, 1)
  assert.doesNotThrow(() => h.finish('/docs/product/introduction.html'))
  const initial = harness({ storageDisabled: true, current: '/docs/product/introduction.html' })
  initial.fail(chunkError)
  assert.equal(initial.reloads, 0)
})
test('unrelated errors do not trigger a page navigation', () => {
  const h = harness()
  h.fail('Application error')
  assert.equal(h.destinations.length, 0)
  assert.equal(h.values.size, 0)
})
