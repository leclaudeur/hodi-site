import type { Lang } from '../routes.ts'

// The « Rejoindre » section's words, French first. {email} is the visitor's address, in bold; {n} a number.
const FR = {
  kicker: 'Rejoindre',
  steps: {
    open: [
      'Créer un compte',
      'Commence avec ton e-mail : un code y arrive, et son lien ouvre Hodi pour créer ton compte.'
    ],
    wait: ['Liste d’attente', 'Laisse un e-mail : on te prévient dès qu’une place se libère.'],
    invite: [
      'Sur invitation',
      'On y entre sur invitation de la personne qui l’héberge. Tu peux aussi installer Hodi chez toi, c’est gratuit.'
    ],
    closed: [
      'Serveur complet',
      'Des places se libèrent parfois : reviens dans quelque temps. Tu peux aussi installer Hodi chez toi, c’est gratuit.'
    ],
    expired: ['Invitation expirée', 'Le lien a plus de 7 jours ou a déjà servi. Demande une nouvelle invitation.']
  },
  code: ['Regarde tes e-mails', 'Code envoyé à {email}, valable 24 heures. Pense aussi aux indésirables.'],
  sent: ['Confirme l’adresse e-mail', 'Lien envoyé à {email}, valable 48 heures.'],
  confirmed: ['Adresse confirmée', 'Un e-mail arrive dès qu’une place se libère.'],
  errors: {
    invalid_email: 'Cette adresse e-mail ne semble pas valide.',
    invalid_altcha: 'La vérification n’a pas abouti. Réessaie.',
    signup_closed: 'Ce serveur ne prend plus d’inscription pour l’instant.',
    waitlist_closed: 'Ce serveur ne prend plus d’inscription pour l’instant.',
    account_limit: 'Le serveur vient d’atteindre son nombre de comptes.',
    mail_unavailable: 'Ce serveur ne peut pas envoyer d’e-mail pour l’instant. Réessaie plus tard.',
    email_taken: 'Cette adresse a déjà un compte : connecte-toi avec elle.',
    rate: 'Trop d’essais d’un coup. Réessaie dans une minute.',
    network: 'Le serveur ne répond pas. Réessaie dans un instant.',
    consent: 'Coche d’abord la case sur l’usage de l’e-mail.',
    confirm_expired: 'Ce lien de confirmation a expiré. Inscris-toi à nouveau.',
    failed: 'Le compte n’a pas pu être créé. Réessaie dans un instant.'
  }
}

export type JoinTexts = typeof FR

const EN: JoinTexts = {
  kicker: 'Join',
  steps: {
    open: [
      'Create an account',
      'Start with your e-mail: a code arrives there, and its link opens Hodi to create your account.'
    ],
    wait: ['Waiting list', 'Leave an e-mail: we’ll let you know as soon as a spot opens up.'],
    invite: [
      'Invitation only',
      'People join when the person who runs it invites them. You can also install Hodi at home, it’s free.'
    ],
    closed: [
      'Server full',
      'Spots open up now and then: come back later. You can also install Hodi at home, it’s free.'
    ],
    expired: ['Invitation expired', 'The link is over 7 days old or was already used. Ask for a new invitation.']
  },
  code: ['Check your e-mail', 'Code sent to {email}, valid for 24 hours. Check your spam folder too.'],
  sent: ['Confirm the e-mail address', 'Link sent to {email}, valid for 48 hours.'],
  confirmed: ['Address confirmed', 'An e-mail comes as soon as a spot opens up.'],
  errors: {
    invalid_email: 'This e-mail address doesn’t look right.',
    invalid_altcha: 'The check didn’t go through. Try again.',
    signup_closed: 'This server isn’t taking sign-ups right now.',
    waitlist_closed: 'This server isn’t taking sign-ups right now.',
    account_limit: 'The server just reached its number of accounts.',
    mail_unavailable: 'This server can’t send e-mail right now. Try again later.',
    email_taken: 'This address already has an account: sign in with it.',
    rate: 'Too many tries at once. Try again in a minute.',
    network: 'The server isn’t answering. Try again in a moment.',
    consent: 'Tick the box about the e-mail first.',
    confirm_expired: 'This confirmation link has expired. Sign up again.',
    failed: 'The account couldn’t be created. Try again in a moment.'
  }
}

export const textsOf = (lang: Lang): JoinTexts => (lang === 'en' ? EN : FR)

export type ErrorKey = keyof JoinTexts['errors']
