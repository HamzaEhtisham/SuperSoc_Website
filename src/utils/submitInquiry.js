const endpoint = import.meta.env?.VITE_FORM_ENDPOINT?.trim() ?? 'https://formspree.io/f/xdezjepl'
export const isPreview = !endpoint

export function validateInquiry({ name, email }) {
  if (!name.trim()) return 'nameError'
  if (!/^[^\s@]+@[^\s@.]+(?:\.[^\s@.]+)+$/.test(email.trim())) return 'emailError'
  return null
}

export async function submitInquiry(data, url = endpoint) {
  if (!url) {
    try {
      const key = 'lab-inquiry:' + Date.now()
      sessionStorage.setItem(key, JSON.stringify(data))
      return 'preview'
    } catch {
      return 'storageError'
    }
  }
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), 15000)
  try {
    const response = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(data),
      signal: controller.signal,
    })
    return response.ok ? 'success' : 'error'
  } catch {
    return 'error'
  } finally {
    clearTimeout(timer)
  }
}
