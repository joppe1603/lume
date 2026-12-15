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

  const routes = {
    etiket: ['etiket','/ingredients#etiketcheck','Zit er al hyaluronzuur in je dagcrème? Plak de ingrediëntenlijst in onze etiketcheck. De tekst blijft op je eigen apparaat.'],
    jelly: ['eerste-flacon','/products/jelly-serum','Zo ziet de gel eruit. Bekijk het Jelly Serum, de ingrediënten en de prijs van een flacon van 30 ml.'],
    samen: ['samen', '/products/jelly-serum?set=duo', 'Met wie deel jij je badkamerplank? Twee flacons Jelly Serum voor €94, ieder €47. Eén pakket op één adres. Bekijk het duo.'],
    trio: ['trio', '/products/jelly-serum?set=trio', 'Wie zijn de twee mensen met wie je dit serum zou delen? Drie flacons voor €132, één pakket. Ieder €44 per stuk.'],
    set: ['ochtend', '/products/jelly-serum?extra=both', 'Eerst reinigingsmelk, dan serum en daarna dagcrème. Alle drie voor €110 op één adres. Bekijk de volgorde en wat erin zit.'],
    wastafel: ['wastafel', '/keuzehulp', 'Op zoek naar een crème, iets voor je krullen of een cadeau? Met drie keuzes kom je bij het product dat je wilt bekijken.'],
    milk: ['reinigen', '/products/reinigingsmelk', 'Reinigingsmelk laten zitten of afspoelen? Kijk mee hoe je deze melk vóór je serum gebruikt.'],
    cream: ['dagcreme', '/products/dagcreme', 'Eerst dagcrème of eerst serum? Dit is de volgorde voor je ochtend, tot en met zonbescherming.'],
    kaart: ['routinekaart', '/serumtest', 'Crème of serum eerst? Na vier vragen heb je de volgorde voor jouw ochtend en avond op je telefoon. Zonder e-mailadres.'],
    makeup: ['onder-makeup', '/hyaluronzuur-serum/onder-make-up', 'Gaat je foundation rollen? Kijk wat je vóór je make-up aanbrengt en in welke volgorde.'],
    prijs: ['prijscheck', '/hyaluronzuur-serum#prijs', 'Wat kost jouw serum per ml als je de bezorgkosten meetelt? Vul prijs, inhoud en bezorgkosten in en vergelijk één, twee of drie flacons.'],
  }
  // The six ad concepts each have a fixed destination and public campaign parameters.
  const adPaths = new Map([
    ['google-koop-gel', '/products/jelly-serum'],
    ['google-koop-ochtend', '/products/jelly-serum?extra=both'],
    ['meta-plek-gel', '/products/jelly-serum'],
    ['meta-etiket', '/products/jelly-serum'],
    ['meta-drie-stappen', '/products/jelly-serum?extra=both'],
    ['meta-duo', '/products/jelly-serum?set=duo'],
  ])
  const example = panel.querySelector('.ma-example')
  const labels = new Map(Array.from(channel.options, (option) => [
    option.value, (option.dataset.names || '').split(',').filter(Boolean),
  ]))
  const paths = new Set(Array.from(path.options, (option) => option.value))
  const presets = panel.querySelectorAll('[data-route]')
  const ads = panel.querySelectorAll('[data-ad]')

  // Video B already uses meta-etiket. Keep the ingredient check separate.
  function presetName(tag) {
    return channel.value === 'meta' && tag === 'etiket' ? 'etiketcheck' : tag
  }

  function options(preferred) {
    const choices = labels.get(channel.value) || []
    name.replaceChildren(...choices.map((tag) => new Option(tag, tag)))
    name.value = choices.includes(preferred) ? preferred : 'ochtend'
  }

  presets.forEach((el) => {
    el.addEventListener('click', () => {
      const [tag, target] = routes[el.dataset.route]
      name.value = presetName(tag)
      path.value = target
      update()
    })
  })
  ads.forEach((el) => {
    el.addEventListener('click', () => {
      const tag = el.dataset.ad
      channel.value = tag.split('-')[0]
      options(tag.slice(channel.value.length + 1))
      update()
    })
  })

  function update() {
    const slug = name.value
    const tag = channel.value + '-' + slug
    const ad = adPaths.get(tag)
    path.disabled = Boolean(ad)
    if (ad) path.value = ad
    const valid = labels.get(channel.value)?.includes(slug) && paths.has(path.value)
    button.disabled = !valid
    status.textContent = valid ? '' : 'Kies een campagnenaam en een landingspagina uit de lijst.'
    output.value = ''
    const idea = Object.values(routes).find(([key, target]) => presetName(key) === slug && path.value === target)
    if (example) {
      example.hidden = !valid || (!ad && !idea)
      example.textContent = ad ? 'Deze advertentielink heeft een vaste bestemming. Controleer prijs, beschikbaarheid en kassa voor gebruik.' : (idea?.[2] || '')
    }
    presets.forEach((el) => el.setAttribute('aria-pressed', String(routes[el.dataset.route] === idea)))
    ads.forEach((el) => el.setAttribute('aria-pressed', String(el.dataset.ad === tag)))
    if (!valid) return
    const url = new URL(path.value, 'https://mauyi.nl')
    url.searchParams.set('via', tag)
    if (ad) {
      url.searchParams.set('utm_source', channel.value)
      url.searchParams.set('utm_medium', channel.value === 'google' ? 'cpc' : 'paid_social')
      url.searchParams.set('utm_campaign', 'mauyi_ochtend_nl')
      url.searchParams.set('utm_content', slug.replace(/-/g, '_'))
    }
    output.value = url.href
  }

  options(name.value)
  channel.addEventListener('change', () => {
    const preferred = name.value === 'etiketcheck' ? 'etiket' : presetName(name.value)
    options(preferred)
    update()
  })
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
