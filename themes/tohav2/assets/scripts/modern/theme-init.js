// Run before CSS loads to avoid a flash; blocked storage still allows system mode.
try {
  const preference = window.localStorage.getItem('toha-modern-theme')
  document.documentElement.classList.toggle('dark', preference !== 'light')
} catch {
  document.documentElement.classList.toggle('dark', true)
}
