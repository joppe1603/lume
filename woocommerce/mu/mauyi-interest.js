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
    wastafel: ['wastafel', '/#jouw-routine', 'Wat staat er al bij je wastafel? Kies wat je al hebt en zie in één tik welke stap je nog kunt toevoegen.'],
    milk: ['reinigen', '/products/reinigingsmelk', 'Reinigingsmelk laten zitten of afspoelen? Kijk mee hoe je deze melk vóór je serum gebruikt.'],
    cream: ['dagcreme', '/products/dagcreme', 'Eerst dagcrème of eerst serum? Dit is de volgorde voor je ochtend, tot en met zonbescherming.'],
    kaart: ['routinekaart', '/serumtest', 'Crème of serum eerst? Na vier vragen heb je de volgorde voor jouw ochtend en avond op je telefoon. Zonder e-mailadres.'],
    makeup: ['onder-makeup', '/hyaluronzuur-serum/onder-make-up', 'Gaat je foundation rollen? Kijk wat je vóór je make-up aanbrengt en in welke volgorde.'],
    prijs: ['prijscheck', '/hyaluronzuur-serum#prijs', 'Wat kost jouw serum per ml als je de bezorgkosten meetelt? Vul prijs, inhoud en bezorgkosten in en vergelijk één, twee of drie flacons.'],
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
