import { useState } from 'react'
import { ChevronDown, LoaderCircle } from 'lucide-react'
import SectionHeader from '../components/SectionHeader'
import { site } from '../data/siteContent'
import { isPreview, submitInquiry, validateInquiry } from '../utils/submitInquiry'

export default function EarlyAccess() {
  const data = site.form
  const [state, setState] = useState(null)
  const busy = state === 'busy'
  const error = ['error', 'storageError', 'nameError', 'emailError'].includes(state)
  async function handleSubmit(event) {
    event.preventDefault()
    if (busy) return
    const form = event.currentTarget
    const values = Object.fromEntries(
      Array.from(new FormData(form), ([key, value]) => [key, value.trim()]),
    )
    const issue = validateInquiry(values)
    if (issue) {
      setState(issue)
      form.elements[issue === 'nameError' ? 'name' : 'email'].focus()
      return
    }
    setState('busy')
    const result = await submitInquiry(values)
    if (result === 'success' || result === 'preview') form.reset()
    setState(result)
  }
  return (
    <section className="section access" id="early-access">
      <div className="wrap grid items-center gap-10 lg:grid-cols-[.84fr_1.16fr] lg:gap-20">
        <SectionHeader content={data} />
        <form
          className="panel hud-brackets p-5 sm:p-8"
          onSubmit={handleSubmit}
          onChange={() => {
            if (!busy) setState(null)
          }}
        >
          <fieldset className="grid min-w-0 gap-5 sm:grid-cols-2" disabled={busy}>
            <label>
              {data.name}
              <input
                name="name"
                autoComplete="name"
                required
                maxLength={120}
                aria-invalid={state === 'nameError'}
                aria-describedby="feedback"
              />
            </label>
            <label>
              {data.email}
              <input
                name="email"
                type="email"
                autoComplete="email"
                required
                maxLength={254}
                aria-invalid={state === 'emailError'}
                aria-describedby="feedback"
              />
            </label>
            <label className="sm:col-span-2">
              {data.company} <span>({data.optional})</span>
              <input name="company" autoComplete="organization" maxLength={180} />
            </label>
            <label className="relative sm:col-span-2">
              {data.type}
              <select name="inquiryType" className="appearance-none pr-12">
                {data.options.map((option) => (
                  <option key={option}>{option}</option>
                ))}
              </select>
              <ChevronDown
                className="pointer-events-none absolute bottom-3.5 right-4 text-muted"
                size={18}
                aria-hidden="true"
              />
            </label>
            <label className="sm:col-span-2">
              {data.message} <span>({data.optional})</span>
              <textarea name="message" rows={3} maxLength={1600} />
            </label>
            <button className="btn primary sm:col-span-2" disabled={busy} type="submit">
              {busy ? (
                <>
                  <LoaderCircle className="animate-spin" />
                  {data.busy}
                </>
              ) : (
                data.submit
              )}
            </button>
          </fieldset>
          <div
            id="feedback"
            role="status"
            aria-live="polite"
            className="text-sm leading-6 [overflow-wrap:anywhere]"
          >
            {state && !busy ? (
              <p className={'mt-4 ' + (error ? 'text-amber-300' : 'text-sky-200')}>{data[state]}</p>
            ) : (
              isPreview && <p className="mt-4 text-muted">{data.previewNotice}</p>
            )}
          </div>
        </form>
      </div>
    </section>
  )
}
