export const addWindowResizeHandler = function(handler) {
  const oldHandler = window.onresize
  if (typeof window.onresize !== 'function') {
    window.onresize = handler
  } else {
    window.onresize = function() {
      oldHandler()
      handler()
    }
  }
}
