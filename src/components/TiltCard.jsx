import { useRef } from 'react'

export default function TiltCard({ children, className = '' }) {
  const frame = useRef()
  function move(event) {
    if (
      event.pointerType !== 'mouse' ||
      !matchMedia('(hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference)')
        .matches
    )
      return
    const { currentTarget: el, clientX, clientY } = event
    cancelAnimationFrame(frame.current)
    frame.current = requestAnimationFrame(() => {
      const box = el.getBoundingClientRect()
      const x = (clientX - box.left) / box.width,
        y = (clientY - box.top) / box.height
      el.style.setProperty('--rx', (0.5 - y) * 6 + 'deg')
      el.style.setProperty('--ry', (x - 0.5) * 6 + 'deg')
      el.style.setProperty('--light', x * 100 + '% ' + y * 100 + '%')
    })
  }
  function reset(e) {
    cancelAnimationFrame(frame.current)
    for (const key of ['--rx', '--ry', '--light']) e.currentTarget.style.removeProperty(key)
  }
  return (
    <article
      className={'tilt-shell ' + className}
      onPointerMove={move}
      onPointerLeave={reset}
      onPointerCancel={reset}
    >
      <div className="panel tilt-card preserve-3d">
        <div className="tilt-content">{children}</div>
      </div>
    </article>
  )
}
