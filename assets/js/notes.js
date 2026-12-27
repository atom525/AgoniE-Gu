(() => {
  const root = document.querySelector('#notes-catalogue')
  if (!root) return
  const find = selector => root.querySelector(selector)
  const input = find('#notes-search')
  const clear = find('#notes-clear')
  const all = find('#notes-toggle')
  const total = find('#notes-total')
  const empty = find('#notes-empty')
  const reader = find('#notes-reader')
  const mount = find('#reader-frame')
  const normalize = text => text.normalize('NFKC').toLowerCase().trim()
  const subjects = [...root.querySelectorAll('.notes-subject')].map(el => {
    const name = el.querySelector('.subject-label').textContent
    const groups = [...el.querySelectorAll('.notes-group')].map(group => {
      const heading = group.querySelector('h3').textContent
      const items = [...group.querySelectorAll('li')].map(row => ({
        row,
        text: normalize([name, heading, row.textContent, row.dataset.tags].join(' '))
      }))
      return { group, items }
    })
    return { el, groups, count: el.querySelector('.subject-count') }
  })

  let previous = null
  function syncButton() {
    all.textContent = subjects.every(({ el }) => el.hidden || el.open) ? 'Collapse all' : 'Expand all'
  }
  function filter() {
    const query = normalize(input.value)
    const words = query.split(/\s+/)
    if (query && !previous) previous = subjects.map(s => s.el.open)
    let matches = 0
    subjects.forEach(({ el, groups, count }, index) => {
      let number = 0
      for (const { group, items } of groups) {
        let hits = 0
        for (const { row, text } of items) {
          row.hidden = !words.every(word => text.includes(word))
          if (!row.hidden) hits++
        }
        group.hidden = hits === 0
        number += hits
      }
      count.textContent = number
      el.hidden = number === 0
      if (query) el.open = number > 0
      else if (previous) el.open = previous[index]
      matches += number
    })
    if (!query) previous = null
    clear.hidden = !input.value
    total.textContent = matches + (matches === 1 ? ' file' : ' files')
    all.hidden = matches === 0
    empty.hidden = matches !== 0
    syncButton()
  }

  subjects.forEach(({ el }) => el.addEventListener('toggle', syncButton))
  all.addEventListener('click', () => {
    const open = subjects.some(({ el }) => !el.hidden && !el.open)
    subjects.forEach(({ el }) => { if (!el.hidden) el.open = open })
    syncButton()
  })
  clear.addEventListener('click', () => {
    input.value = ''
    filter()
    input.focus()
  })
  input.addEventListener('input', filter)
  find('.notes-tools').hidden = false
  filter()

  // Standard links remain usable without JavaScript or dialog support.
  if (typeof reader.showModal !== 'function') return
  let release = () => {}
  const scriptBase = new URL('.', document.currentScript.src)
  function showFile(link, title) {
    const direct = Boolean(link.dataset.pdf)
    const original = find('#reader-original')
    const download = find('#reader-download')
    original.href = link.href
    original.textContent = direct ? 'PDF ↗' : 'EasyLink ↗'
    original.setAttribute('aria-label', direct ? 'Open PDF in a new tab' : 'Open EasyLink in a new tab')
    download.hidden = !direct
    if (direct) download.href = link.href + '?download'
    else download.removeAttribute('href')
    find('.reader-help').hidden = direct
    find('#reader-info').textContent = direct ? link.dataset.pdf + ' pages · ' + link.dataset.size : ''
    if (direct && (!navigator.pdfViewerEnabled || matchMedia('(max-width: 760px), (pointer: coarse)').matches)) {
      const host = document.createElement('div')
      host.className = 'pdf-mobile'
      host.textContent = 'Loading PDF…'
      mount.replaceChildren(host)
      const abort = new AbortController()
      release = () => abort.abort()
      import(new URL('pdf-reader.js', scriptBase).href)
        .then(module => module.readPDF(host, link.href, reader.dataset.library, abort.signal))
        .catch(() => {
          if (!abort.signal.aborted) host.textContent = 'Preview unavailable. Use the PDF link above to open the file.'
        })
      return
    }
    const frame = document.createElement('iframe')
    frame.title = title
    // Chromium blocks its PDF viewer in sandboxed frames. Keep the sandbox on share pages.
    if (!direct) frame.setAttribute('sandbox', 'allow-downloads allow-same-origin allow-scripts allow-forms allow-popups')
    frame.referrerPolicy = 'no-referrer'
    frame.allowFullscreen = true
    frame.src = link.href
    mount.replaceChildren(frame)
  }
  root.querySelectorAll('.note-link').forEach(link => link.setAttribute('aria-haspopup', 'dialog'))
  root.addEventListener('click', event => {
    const link = event.target.closest('.note-link')
    if (!link || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return
    event.preventDefault()
    const title = link.querySelector('.note-title').textContent
    find('#reader-title').textContent = title
    reader.showModal()
    showFile(link, title)
    document.documentElement.classList.add('reading-notes')
  })
  reader.addEventListener('close', () => {
    release()
    release = () => {}
    mount.replaceChildren()
    document.documentElement.classList.remove('reading-notes')
  })
  reader.addEventListener('click', event => {
    if (event.target === reader) reader.close()
  })
})()
