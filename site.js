const form = document.querySelector('form')
const draft = document.querySelector('#draft')
const body = () => form.elements.type.value + '\n\n' + form.elements.brief.value.trim()
function updateDraft() {
  draft.href = 'mailto:lmkirkiii@gmail.com?subject=' + encodeURIComponent('Project inquiry — ' + form.elements.type.value) + '&body=' + encodeURIComponent(body())
  form.querySelector('output').textContent = ''
}
form.addEventListener('input', updateDraft)
window.addEventListener('pageshow', updateDraft)
updateDraft()
form.hidden = false
document.querySelector('#copy').onclick = async () => {
  const status = form.querySelector('output')
  try {
    await navigator.clipboard.writeText(body())
    status.textContent = 'Details copied.'
  } catch {
    status.textContent = body()
    status.style.whiteSpace = 'pre-wrap'
    const range = document.createRange()
    range.selectNodeContents(status)
    const selection = window.getSelection()
    selection.removeAllRanges()
    selection.addRange(range)
  }
}
const caption = document.querySelector('figcaption')
caption.hidden = false
let figure = 0
caption.querySelector('button').onclick = () => {
  figure = (figure + 1) % 3
  document.querySelector('.plot img').src = 'form' + (figure + 1) + '.svg'
  caption.querySelector('small').textContent = 'Fig. 0' + (figure + 1) + ' / ' + ['Continuum','Orbit','Phase'][figure]
}
