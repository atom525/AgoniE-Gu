// Render a single page on demand without relying on the browser's PDF plug-in.
export async function readPDF(host, url, library, signal) {
  if (signal.aborted) return
  const assets = new URL(library, document.baseURI).href
  const pdfjs = await import(assets + 'pdf.js')
  if (signal.aborted) return
  pdfjs.GlobalWorkerOptions.workerSrc = assets + 'pdf.worker.js'
  const loading = pdfjs.getDocument({
    url, rangeChunkSize: 256 * 1024, disableStream: true, disableAutoFetch: true,
    cMapUrl: assets + 'cmaps/', cMapPacked: true, standardFontDataUrl: assets + 'standard_fonts/',
    wasmUrl: assets + 'wasm/', isEvalSupported: false
  })
  let current = 1
  let zoom = 1
  let generation = 0
  let render, observer, page
  signal.addEventListener('abort', () => {
    generation++
    observer?.disconnect()
    render?.cancel()
    loading.destroy().catch(() => {})
  }, { once: true })
  const doc = await loading.promise
  if (signal.aborted) return
  host.innerHTML = `
    <div class="pdf-bar" role="group" aria-label="PDF controls">
      <button type="button" aria-label="Previous page">‹</button>
      <form><input aria-label="Page number" type="number" inputmode="numeric" min="1" value="1"> / <span></span></form>
      <button type="button" aria-label="Next page">›</button>
      <button type="button" aria-label="Zoom out">−</button>
      <button type="button" aria-label="Zoom in">+</button>
    </div>
    <div class="pdf-scroll"><p role="status"></p></div>`
  const [prev, next, minus, plus] = host.querySelectorAll('button')
  const input = host.querySelector('input')
  const scroll = host.querySelector('.pdf-scroll')
  const message = host.querySelector('[role=status]')
  input.max = doc.numPages
  host.querySelector('span').textContent = doc.numPages
  async function show(number, scale = zoom) {
    if (signal.aborted) return
    const version = ++generation
    render?.cancel()
    current = Math.min(doc.numPages, Math.max(1, Math.round(number) || current))
    zoom = Math.max(1, Math.min(3, scale))
    input.value = current
    prev.disabled = current === 1
    next.disabled = current === doc.numPages
    minus.disabled = zoom === 1
    plus.disabled = zoom === 3
    message.textContent = 'Loading page ' + current + '…'
    scroll.replaceChildren(message)
    try {
      const p = await doc.getPage(current)
      if (version !== generation) return
      if (page && page !== p) page.cleanup()
      page = p
      const dims = p.getViewport({ scale: 1 })
      const width = Math.min(840, Math.max(1, host.clientWidth - (host.clientWidth > 640 ? 32 : 12))) * zoom
      const scaleLimit = Math.sqrt(6500000 / (dims.width * dims.height))
      const viewport = p.getViewport({ scale: Math.min(scaleLimit, width / dims.width * 2) })
      const canvas = document.createElement('canvas')
      canvas.width = Math.ceil(viewport.width)
      canvas.height = Math.ceil(viewport.height)
      canvas.style.width = width + 'px'
      canvas.setAttribute('aria-label', 'Page ' + current + ' of ' + doc.numPages)
      render = p.render({ canvasContext: canvas.getContext('2d'), viewport })
      await render.promise
      if (version === generation) {
        scroll.replaceChildren(canvas)
        scroll.scrollTo(0, 0)
      }
    } catch (error) {
      if (version === generation) message.textContent = 'This page could not load. Open the PDF using the link above.'
    }
  }
  prev.onclick = () => show(current - 1)
  next.onclick = () => show(current + 1)
  minus.onclick = () => show(current, zoom - 0.5)
  plus.onclick = () => show(current, zoom + 0.5)
  input.onchange = () => show(Number(input.value))
  input.form.onsubmit = event => {
    event.preventDefault()
    input.blur()
    if (Number(input.value) !== current) show(Number(input.value))
  }
  document.addEventListener('keydown', event => {
    if (event.target === input || event.altKey || event.metaKey || event.ctrlKey || event.shiftKey) return
    if (event.key === 'ArrowRight' && current < doc.numPages) {
      event.preventDefault()
      show(current + 1)
    } else if (event.key === 'ArrowLeft' && current > 1) {
      event.preventDefault()
      show(current - 1)
    }
  }, { signal })
  let lastWidth = host.clientWidth
  observer = new ResizeObserver(() => {
    if (host.clientWidth && host.clientWidth !== lastWidth) {
      lastWidth = host.clientWidth
      show(current)
    }
  })
  observer.observe(host)
  await show(1)
}
