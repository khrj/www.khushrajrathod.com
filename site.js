const menu = document.querySelector('.menu')
const nav = document.querySelector('#sections')
const header = document.querySelector('.masthead')
const compact = matchMedia('(max-width: 52rem)')

function setMenu(open) {
  menu.setAttribute('aria-expanded', String(open))
  menu.setAttribute('aria-label', open ? 'Close menu' : 'Open menu')
}

menu.hidden = false
menu.addEventListener('click', () => setMenu(menu.getAttribute('aria-expanded') !== 'true'))
nav.addEventListener('click', () => setMenu(false))
compact.addEventListener('change', () => setMenu(false))
document.addEventListener('click', event => {
  if (!header.contains(event.target)) setMenu(false)
})
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    setMenu(false)
    menu.focus()
  }
})

const pass = document.querySelector('.pass')
const strap = document.querySelector('.lanyard')
const holder = document.querySelector('.holder')
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)')
let drag
let dragged = false
let frame
let offset = 0
let velocity = 0
let lastTime

function render() {
  strap.style.setProperty('--angle', `${8 + offset}deg`)
}

// A damped pendulum, active only while the pass is returning to rest.
function swing(time) {
  const dt = Math.min((time - lastTime) / 1000, 0.032)
  lastTime = time
  velocity -= (95 * offset + 8 * velocity) * dt
  offset += velocity * dt
  if (reducedMotion.matches || (Math.abs(offset) < .04 && Math.abs(velocity) < .2)) {
    offset = velocity = 0
    holder.classList.remove('playing')
  } else {
    frame = requestAnimationFrame(swing)
  }
  render()
}

pass.addEventListener('pointerdown', event => {
  if (!event.isPrimary || event.button !== 0) return
  dragged = false
  if (reducedMotion.matches) return
  cancelAnimationFrame(frame)
  pass.setPointerCapture(event.pointerId)
  drag = { id: event.pointerId, x: event.clientX, start: offset, time: event.timeStamp }
  velocity = 0
})

pass.addEventListener('pointermove', event => {
  if (event.pointerId !== drag?.id) return
  const dx = event.clientX - drag.x
  if (!dragged && Math.abs(dx) < 5) return
  dragged = true
  holder.classList.add('playing')
  const angle = drag.start - dx / pass.offsetWidth * 50
  const previous = offset
  offset = Math.max(-33, Math.min(24, angle))
  const speed = 1000 * (offset - previous) / Math.max(8, event.timeStamp - drag.time)
  velocity = Math.max(-110, Math.min(110, speed))
  drag.time = event.timeStamp
  render()
})

pass.addEventListener('lostpointercapture', event => {
  if (event.pointerId !== drag?.id) return
  if (event.timeStamp - drag.time > 70) velocity = 0
  drag = undefined
  lastTime = performance.now()
  frame = requestAnimationFrame(swing)
})

pass.addEventListener('click', event => {
  if (dragged && event.detail) {
    dragged = false
    return
  }
  const flipped = pass.classList.toggle('flipped')
  pass.setAttribute('aria-label', flipped
    ? 'Medal for Excellence, WorldSkills Shanghai 2026. Flip back to the portrait.'
    : 'Flip Khushraj’s badge to see his WorldSkills result')
})
pass.disabled = false
