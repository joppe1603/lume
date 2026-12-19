(() => {
  document.querySelectorAll('.ma-draft').forEach((draft) => {
    const show = () => {
      if (!draft.open) return
      draft.querySelectorAll('.ma-design iframe').forEach((frame) => {
        if (frame.hasAttribute('srcdoc')) return
        const src = frame.parentElement.querySelector('textarea[id^="ma-html-"]')
        // Render the catalogue preview without scripts, forms, popups or navigable links.
        frame.srcdoc = src.value.replace(/<a (.*?)href="[^"]*"/g, '<a $1aria-disabled="true"')
      })
    }
    draft.addEventListener('toggle', show)
    show()
  })
  document.querySelectorAll('.ma-draft-copy').forEach((copy) => {
    copy.addEventListener('click', async () => {
      const area = document.getElementById(copy.getAttribute('aria-controls'))
      if (!area || !copy.parentElement.contains(area)) return
      copy.parentElement.querySelectorAll('textarea').forEach((field) => { field.hidden = true })
      const status = copy.parentElement.querySelector('[role=status]')
      try {
        await navigator.clipboard.writeText(area.value)
        status.textContent = area.id.startsWith('ma-html') ? 'HTML gekopieerd.' : 'Tekst met onderwerp gekopieerd.'
      } catch {
        area.hidden = false
        area.focus()
        area.select()
        status.textContent = 'Tekst geselecteerd. Kopieer met je toetsenbord.'
      }
    })
  })
  const panel = document.querySelector('.ma-report .ma-builder')
  if (!panel) return
  const channel = panel.querySelector('#ma-channel')
  const name = panel.querySelector('#ma-name')
  const path = panel.querySelector('#ma-path')
  const output = panel.querySelector('#ma-url')
  const button = panel.querySelector('.ma-copy')
  const status = panel.querySelector('#ma-copy-state')

  const example = panel.querySelector('.ma-example')
  const labels = new Map(Array.from(channel.options, (option) => [
    option.value, new Set((option.dataset.names || '').split(',').filter(Boolean)),
  ]))
  const paths = new Set(Array.from(path.options, (option) => option.value))
  const presets = new Map(Array.from(panel.querySelectorAll('[data-route]'), (el) => [el.dataset.route, el]))

  function update() {
    const key = name.value
    const route = presets.get(key)
    output.value = ''
    button.disabled = true
    if (example) {
      example.textContent = ''
      example.hidden = true
    }
    const dest = path.value
    const valid = route && labels.get(channel.value)?.has(key) && paths.has(dest) && /^\/(?!\/)/.test(dest)
    const url = valid ? new URL(dest, 'https://mauyi.nl') : null
    if (!url || url.origin !== 'https://mauyi.nl') {
      status.textContent = 'Kies een kanaal, invalshoek en bestemming uit de lijst.'
      return
    }
    status.textContent = ''
    url.searchParams.set('via', channel.value + '-' + key)
    if (channel.value === 'google' || channel.value === 'meta') {
      url.searchParams.set('utm_source', channel.value)
      url.searchParams.set('utm_medium', channel.value === 'google' ? 'cpc' : 'paid_social')
      url.searchParams.set('utm_campaign', 'mauyi_' + key.replace(/-/g, '_') + '_nl')
      url.searchParams.set('utm_content', url.pathname.split('/').pop() || 'home')
    }
    output.value = url.href
    button.disabled = false
    const selected = route.dataset.destination === dest ? route : null
    for (const el of presets.values()) el.setAttribute('aria-pressed', String(el === selected))
    if (example && selected) {
      example.textContent = selected.dataset.example || ''
      example.hidden = !example.textContent
    }
  }

  for (const [key, el] of presets) {
    el.addEventListener('click', () => {
      name.value = key
      path.value = el.dataset.destination
      update()
    })
  }
  channel.addEventListener('change', update)
  name.addEventListener('change', update)
  path.addEventListener('change', update)
  button.addEventListener('click', async () => {
    update()
    const link = output.value
    if (!link) return
    try {
      await navigator.clipboard.writeText(link)
      if (output.value === link) status.textContent = 'Link gekopieerd.'
    } catch {
      output.focus()
      output.select()
      status.textContent = 'De link is geselecteerd. Kopieer hem met je toetsenbord.'
    }
  })
  update()
})()
