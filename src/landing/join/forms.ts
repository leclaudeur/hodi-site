import type { Page } from '../page.ts'
import { type Info, Refused, altcha } from './api.ts'
import { type JoinState, type JoinView, sayUnder } from './view.ts'

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

// What the server offers when the page opens: a full server without a waiting list, or one that cannot send e-mail,
// shows « Serveur complet » rather than a form that cannot answer.
export const stateOfInfo = (info: Info): JoinState => {
  if (info.signup === 'invite') return 'invite'
  if (!info.mail || info.signup === 'full') return 'closed'
  return info.signup === 'waitlist' ? 'wait' : 'open'
}

// A form waits for its answer with its button off, so a second click never sends a second request.
export const whileBusy = async (form: HTMLFormElement, run: () => Promise<void>) => {
  const button = form.querySelector<HTMLButtonElement>('button[type="submit"]')
  if (button?.disabled) return
  if (button) button.disabled = true
  try {
    await run()
  } finally {
    if (button) button.disabled = false
  }
}

const codeOf = (failure: unknown) => (failure instanceof Refused ? failure.code : 'network')

// A form's submit, with its button off until the answer.
export const onSubmit = (page: Page, selector: string, run: () => Promise<void>) =>
  page.$<HTMLFormElement>(selector).addEventListener(
    'submit',
    e => {
      e.preventDefault()
      void whileBusy(e.currentTarget as HTMLFormElement, run)
    },
    { signal: page.signal }
  )

// The address of a form, checked before anything leaves: an error under its field otherwise.
export const emailIn = (form: HTMLElement, view: JoinView) => {
  const input = form.querySelector('input[type="email"]') as HTMLInputElement
  const email = input.value.trim()
  const message = form.querySelector<HTMLElement>('.join-msg.err')
  const valid = EMAIL.test(email)
  if (message) sayUnder(message, valid ? null : view.errorText('invalid_email'), input.closest('.field'))
  return valid ? email : null
}

export const sayRefusal = (message: HTMLElement, view: JoinView, failure: unknown, field?: Element | null) =>
  sayUnder(message, view.errorText(codeOf(failure)), field)

export { altcha, codeOf }
