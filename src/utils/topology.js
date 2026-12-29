// Matches the orthographic camera so SVG and WebGL share keyboard and touch targets.
export function project({ x, z, height }) {
  return [360 + 60 * x, 210 + 27.6 * z - 53.28 * (height + 0.4)]
}

// Positive progress moves from a satellite to the central API.
export function packetAt(flow, time) {
  const phase = (time / (flow === 'response' ? 7 : 3)) % 1
  if (flow === 'cycle') return 0.5 - 0.5 * Math.cos(phase * Math.PI * 2)
  if (flow === 'response') {
    if (phase > 0.65) return null
    return phase < 0.3 ? 1 - phase / 0.3 : Math.min((phase - 0.3) / 0.35, 1)
  }
  return phase
}
