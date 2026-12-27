window.escapeHtml = function (str) {
  var div = document.createElement('div')
  div.textContent = str == null ? '' : String(str)
  return div.innerHTML
}

// Copy url to the clipboard and briefly show a checkmark on btn
window.copyLink = function (btn, url) {
  if (btn.classList.contains('is-copied')) return
  var originalHtml = btn.innerHTML

  function showCopied () {
    btn.classList.add('is-copied')
    btn.innerHTML = '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>'
    setTimeout(function () {
      btn.classList.remove('is-copied')
      btn.innerHTML = originalHtml
    }, 1500)
  }

  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(url).then(showCopied)
  } else {
    // Fallback for pages loaded over HTTP
    var tmp = document.createElement('textarea')
    tmp.value = url
    tmp.style.position = 'fixed'
    tmp.style.opacity = '0'
    document.body.appendChild(tmp)
    tmp.select()
    document.execCommand('copy')
    document.body.removeChild(tmp)
    showCopied()
  }
}
