(() => {
  const panel = document.querySelector('.ma-report .ma-builder')
  if (!panel) return
  const channel = panel.querySelector('#ma-channel')
  const name = panel.querySelector('#ma-name')
  const path = panel.querySelector('#ma-path')
  const output = panel.querySelector('#ma-url')
  const button = panel.querySelector('.ma-copy')
  const status = panel.querySelector('#ma-copy-state')

  function update() {
    const slug = name.value.toLowerCase().normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
    const valid = slug && !name.value.includes('@')
    button.disabled = !valid
    status.textContent = valid ? '' : 'Vul een korte campagnenaam in zonder e-mailadres.'
    const url = new URL(path.value, 'https://mauyi.nl')
    url.searchParams.set('via', channel.value + '-' + slug)
    output.value = valid ? url.href : ''
  }

  panel.addEventListener('input', update)
  panel.addEventListener('change', update)
  button.addEventListener('click', async () => {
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
