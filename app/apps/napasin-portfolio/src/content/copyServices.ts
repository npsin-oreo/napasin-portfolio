// Copy of C-05 (design/cases/C-05-services-and-contact.md, ## Copy), bound by key, uwd's text as written. Kept in its own file so the
// Services page and the "How I work" block (also read by About, C-04) do not touch the shared copy table. A row marked [confirm] in the
// case waits for the owner's word.

export const servicesCopy = {
  'C05.page.title': 'Services · Napasin Intarayotha',
  'C05.page.description': 'Product and service design for healthcare and AI: what I offer, how I work, and how to start a conversation.',
  'C05.hero.label': '(services)',
  'C05.hero.title': 'Product and service design for healthcare and AI',
  'C05.hero.line': 'Four ways I can help, each with a case study to show for it.',
  'C05.hero.start': 'start a conversation ↓', // [draft]
  'C05.offers.label': '(what I do)',
  'C05.offers.1.title': 'AI product design',
  'C05.offers.1.line': 'Where the AI drafts and a person decides.',
  'C05.offers.1.get': 'You get the flows where people check and correct what the AI wrote, and what happens when it is wrong.',
  'C05.offers.2.title': 'Service design and blueprinting',
  'C05.offers.2.line': 'The whole journey, and the backstage that runs it.',
  'C05.offers.2.get': 'You get a service blueprint, the tools for your staff, and a way to see where the time goes.',
  'C05.offers.3.title': 'Product design, 0→1 and 1→n',
  'C05.offers.3.line': 'From a first idea to a product in daily use.',
  'C05.offers.3.get': 'You get flows, screens and a prototype, with the decisions written down for your team.',
  'C05.offers.4.title': 'Design ops with AI agents',
  'C05.offers.4.line': 'A team of AI agents that plans, builds and reviews design work.',
  'C05.offers.4.get': 'You get a setup your team can run, with a person checking every step.',
  'C05.offers.proof.label': '(proof)',
  'C05.offers.proof.aria': 'Case study: {title}',
  'C05.how.label': '(how I work)',
  'C05.how.title': 'How I work',
  'C05.how.1.title': 'AI augments. It doesn’t replace.',
  'C05.how.1.text': 'Every AI product I design starts from one question: what should the human own? AI drafts the clinical note, the doctor signs it. AI answers the routine call, the human takes the one that matters.',
  'C05.how.2.title': 'Don’t trust. Verify.',
  'C05.how.2.text': '“Looks right” isn’t a quality bar. I measure: clinic visits timed at every station, design output audited by checks that recalculate everything themselves. If it can’t be checked, it isn’t done.',
  'C05.how.3.title': 'Design the backstage first.',
  // [confirm] F-09: the owner's text reads "The 20-minute clinic visit"; the number is unsettled, so the point is shown without it.
  'C05.how.3.text': 'The clinic visit wasn’t won in the exam room; it was won in the workflows around it. The best experience improvements are usually invisible to the person receiving them.',
  'C05.together.label': '(working together)',
  'C05.together.title': 'Ways to work together',
  'C05.together.project.title': 'Project',
  'C05.together.project.text': 'A defined scope, with an end.',
  'C05.together.embedded.title': 'Embedded',
  'C05.together.embedded.text': 'Part of your team, working beside it.',
  'C05.together.advisory.title': 'Advisory',
  'C05.together.advisory.text': 'Reviews and direction while your team builds.',
  'C05.start.label': '(start)',
  'C05.start.title': 'Start a conversation',
  'C05.start.line': 'Send the problem, the timing and who is on the team. I write back by email.',
  'C05.start.email': 'Email me',
  'C05.start.email.subject': 'Project enquiry',
  'C05.start.email.aria': 'Email me at {email}',
  'C05.start.address': '{email}',
  'C05.start.copy.aria': 'Copy the email address',
  'C05.start.copy.done.aria': 'Email address copied',
  'C05.start.linkedin.aria': 'LinkedIn, opens in a new tab',
  'C05.state.copyfailed': 'Copy it by hand',
} as const

export type ServicesKey = keyof typeof servicesCopy

export function ts(key: ServicesKey, vars: Record<string, string | number> = {}) {
  return servicesCopy[key].replace(/\{(\w+)\}/g, (m, k: string) => (k in vars ? String(vars[k]) : m))
}
