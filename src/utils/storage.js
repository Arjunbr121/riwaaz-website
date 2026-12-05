/**
 * Tiny localStorage helpers. Storage can be unavailable (private mode,
 * blocked cookies, some in-app browsers), so every call is guarded and
 * the site simply behaves as a first visit when it can't remember.
 */
export function loadFlag(key) {
  try {
    return window.localStorage.getItem(key) === '1'
  } catch {
    return false
  }
}

export function saveFlag(key) {
  try {
    window.localStorage.setItem(key, '1')
  } catch {
    /* ignore: nothing to remember on this device */
  }
}
