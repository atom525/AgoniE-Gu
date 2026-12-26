(() => {
  const menu = document.querySelector('.mobile-nav')
  if (!menu) return
  document.addEventListener('click', (event) => {
    if (event.target.closest('a') || !menu.contains(event.target)) menu.open = false
  })
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && menu.open) {
      menu.open = false
      menu.querySelector('summary').focus()
    }
  })
})()
