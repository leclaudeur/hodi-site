import type { Page } from '../page.ts'
import { loadInfo, send } from './api.ts'
import { altcha, emailIn, onSubmit, sayRefusal, stateOfInfo } from './forms.ts'
import { type JoinView, joinView, sayUnder } from './view.ts'

// The links e-mails carry: a waiting-list address to confirm, or an old invitation from before Hodi's own join steps.
const CONFIRM_LINK = /^#waitlist-confirm=([A-Za-z0-9_-]{8,100})$/
const OLD_INVITE_LINK = /^#join=([A-Za-z0-9_-]{8,100})$/

const mountForms = (page: Page, view: JoinView) => {
  const { $ } = page
  const lang = page.lang

  // Only the address here: the e-mail brings a code that opens « J'ai un code » in Hodi, which makes the account.
  onSubmit(page, '#join-open', async () => {
    const email = emailIn($('#join-open'), view)
    if (!email) return
    try {
      await send('/signup/start', { email, altcha: await altcha(), lang })
      view.setEmail(email)
      view.notice('code')
    } catch (failure) {
      sayRefusal($('#join-open-error'), view, failure, $('#join-open .field'))
    }
  })

  onSubmit(page, '#join-wait', async () => {
    const email = emailIn($('#join-wait'), view)
    const ticked = $<HTMLInputElement>('#consent').checked
    sayUnder($('#join-wait-consent'), ticked ? null : view.errorText('consent'))
    if (!email || !ticked) return
    try {
      await send('/waitlist', { email, altcha: await altcha(), lang })
      view.setEmail(email)
      view.notice('sent')
    } catch (failure) {
      sayRefusal($('#join-wait-error'), view, failure, $('#join-wait .field'))
    }
  })
}

// A link from an e-mail, read once, then taken off the address so a reload does not use it again.
const followEmailLink = async (view: JoinView) => {
  const confirm = CONFIRM_LINK.exec(location.hash)?.[1]
  const oldInvite = OLD_INVITE_LINK.test(location.hash)
  if (!confirm && !oldInvite) return false
  history.replaceState(history.state, '', location.pathname + location.search)
  if (confirm) {
    view.show('wait')
    await send('/waitlist/confirm', { token: confirm }).then(
      () => view.notice('confirmed'),
      () => view.sayAlone('confirm_expired')
    )
  } else view.show('expired')
  requestAnimationFrame(() => document.getElementById('join')?.scrollIntoView({ block: 'start' }))
  return true
}

// « Rejoindre »: what the server offers, then its answer in place, without leaving the page.
export const mountJoin = (page: Page) => {
  const view = joinView(page)
  mountForms(page, view)
  void loadInfo().then(async info => {
    const state = stateOfInfo(info)
    // The header's button follows what the server offers: « Créer mon compte », « File d'attente », or nothing.
    page.body.dataset.cta = state
    if (await followEmailLink(view)) return
    view.show(state)
  })
  // A link from an e-mail opened while the site already is: the same page, a new hash.
  addEventListener('hashchange', () => void followEmailLink(view), { signal: page.signal })
}
