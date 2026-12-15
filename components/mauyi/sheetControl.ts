// Modern browsers can open the sheet from the server-rendered HTML before
// React is ready. The click handlers still support browsers without invokers.
export function sheetControl(id: string, command: 'show-modal' | 'close' = 'show-modal') {
  return { 'aria-controls': id, commandfor: id, command }
}
