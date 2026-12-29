import { useCallback, useEffect } from 'react'

const isAwayEntry = (state) => Boolean(state?.awayFromHome)

// Makes the system/browser back button return to the home screen instead of leaving the app.
// Screens aren't separate URLs, so leaving home adds one history entry for "back" to consume.
// Returns the function in-app back buttons should call, which removes that entry again.
export function useBackToHome(isAway, goHome) {
  useEffect(() => {
    if (!isAway) return
    // The entry can already be there after a reload mid-match or a browser "forward".
    if (!isAwayEntry(window.history.state)) window.history.pushState({ awayFromHome: true }, '')

    function onPopState(event) {
      if (!isAwayEntry(event.state)) goHome()
    }
    window.addEventListener('popstate', onPopState)
    return () => window.removeEventListener('popstate', onPopState)
  }, [isAway, goHome])

  return useCallback(() => {
    goHome()
    if (isAwayEntry(window.history.state)) window.history.back()
  }, [goHome])
}
