(() => {
  const panel = document.querySelector('.ma-report .ma-builder')
  if (!panel) return
  const channel = panel.querySelector('#ma-channel')
  const name = panel.querySelector('#ma-name')
  const path = panel.querySelector('#ma-path')
  const output = panel.querySelector('#ma-url')
  const button = panel.querySelector('.ma-copy')
  const status = panel.querySelector('#ma-copy-state')

  const routes = {
    samen: ['samen', '/products/jelly-serum?set=duo', 'Met wie deel jij je badkamerplank? Twee flacons Jelly Serum voor €94, ieder €47. Eén pakket op één adres. Bekijk het duo.'],
    kaart: ['routinekaart', '/serumtest', 'Crème of serum eerst? Na vier vragen heb je de volgorde voor jouw ochtend en avond op je telefoon. Zonder e-mailadres.'],
    makeup: ['onder-makeup', '/hyaluronzuur-serum/onder-make-up', 'Gaat je foundation rollen? Kijk wat je vóór je make-up aanbrengt en in welke volgorde.'],
    prijs: ['prijscheck', '/hyaluronzuur-serum#prijs', 'Wat kost jouw serum per ml als je de bezorgkosten meetelt? Vul prijs, inhoud en bezorgkosten in en vergelijk het met een flacon of het duo.'],
  }
  const example = panel.querySelector('.ma-example')
  panel.querySelectorAll('[data-route]').forEach((el) => {
    el.addEventListener('click', () => {
      const [tag, target] = routes[el.dataset.route]
      name.value = tag
      path.value = target
      update()
    })
  })

  function update() {
    const slug = name.value.toLowerCase().normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
    const valid = slug && !name.value.includes('@')
    button.disabled = !valid
    status.textContent = valid ? '' : 'Vul een korte campagnenaam in zonder e-mailadres.'
    const url = new URL(path.value, 'https://mauyi.nl')
    url.searchParams.set('via', channel.value + '-' + slug)
    output.value = valid ? url.href : ''
    const idea = Object.values(routes).find(([tag, target]) => tag === slug && path.value === target)
    if (example) {
      example.hidden = !idea
      example.textContent = idea ? idea[2] : ''
    }
    panel.querySelectorAll('[data-route]').forEach((el) => {
      el.setAttribute('aria-pressed', String(routes[el.dataset.route] === idea))
    })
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
