(() => {
  const format = new Intl.NumberFormat('nl-NL', { style: 'currency', currency: 'EUR' })
  const cents = (value) => {
    const parts = /^(\d{1,5})(?:[.,](\d{1,2}))?$/.exec(value)
    return parts ? Number(parts[1]) * 100 + Number((parts[2] || '').padEnd(2, '0')) : 0
  }
  document.querySelectorAll('.ma-orders .ma-funds').forEach((panel) => {
    const form = panel.closest('form')
    const net = panel.querySelector('[name="received"]')
    const cost = panel.querySelector('[name="cost"]')
    const reference = form?.querySelector('[name="evidence"]')
    const display = panel.querySelector('output')
    const release = form?.querySelector('button[value="reserve"]')
    const limit = panel.hasAttribute('data-collected') ? Number(panel.dataset.collected) : null

    function update() {
      const received = cents(net.value)
      const required = cents(cost.value)
      const valid = received > 0 && required > 0
      const excess = limit !== null && received > limit
      const changed = release && (received !== cents(net.defaultValue) || required !== cents(cost.defaultValue) ||
        reference.value !== reference.defaultValue)
      const diff = received - required
      const amount = format.format(Math.abs(diff) / 100)
      let message = 'Vul beide bedragen in.'
      let level = 'empty'
      if (excess) {
        message = 'De bijschrijving is hoger dan het betaalde bedrag. Controleer de betaling.'
        level = 'short'
      } else if (valid) {
        message = diff < 0 ? 'Tekort ' + amount : 'Over na inkoop ' + amount
        level = diff < 0 ? 'short' : 'covered'
      } else if ((net.value && !received) || (cost.value && !required)) {
        message = 'Vul een positief bedrag in met maximaal twee decimalen.'
        level = 'short'
      }
      if (release) {
        release.disabled = !valid || changed || excess || diff < 0
        if (changed) message += ' Controleer de dekking opnieuw.'
      }
      display.dataset.level = level
      display.textContent = message
    }
    const root = form || panel
    root.addEventListener('input', update)
    root.addEventListener('change', update)
    update()
  })
})()
