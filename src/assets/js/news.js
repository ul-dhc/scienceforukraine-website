(function () {
  var toggleAllBtn = document.getElementById('toggle-all')
  var items = document.querySelectorAll('.update-card')

  function updateToggleAllButton () {
    if (!toggleAllBtn) return

    var allOpen = items.length > 0 && Array.prototype.every.call(items, function (el) {
      return el.open
    })
    toggleAllBtn.setAttribute('aria-expanded', String(allOpen))
    toggleAllBtn.querySelector('span').textContent = allOpen ? 'Collapse all' : 'Expand all'
  }

  if (toggleAllBtn) {
    toggleAllBtn.addEventListener('click', function () {
      var shouldOpen = toggleAllBtn.getAttribute('aria-expanded') !== 'true'
      items.forEach(function (el) { el.open = shouldOpen })
      updateToggleAllButton()
    })

    items.forEach(function (el) {
      el.addEventListener('toggle', updateToggleAllButton)
    })
  }

  document.querySelectorAll('.update-card__copy-link').forEach(function (btn) {
    btn.addEventListener('click', function (e) {
      e.preventDefault()
      e.stopPropagation()

      var slug = btn.getAttribute('data-slug')
      var basePath = document.body.getAttribute('data-base-path') || ''
      var url = window.location.origin + basePath + '/news/#' + slug
      copyLink(btn, url)
    })
  })

  if (window.location.hash) {
    var target = document.querySelector(window.location.hash)
    if (target && target.classList.contains('update-card')) {
      target.open = true
      target.scrollIntoView({ block: 'start' })
    }
  }

  updateToggleAllButton()
})()
