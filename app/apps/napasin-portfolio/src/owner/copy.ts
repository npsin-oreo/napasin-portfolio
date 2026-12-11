// Copy of C-06 (design/cases/C-06-owner-evidence.md, ## Copy), bound by key. Text is uwd's, as written; rows marked [draft] in the case
// were written by uid and wait for uwd; [confirm] waits for the owner. Its own file, read only by the owner view, so none of it reaches
// the public build (npm run build:public leaves the owner view out).

export const copyC06 = {
  'C06.page.title': "Owner view · Napasin Intarayotha",
  'C06.page.title.facts': "Facts to settle · Owner view",
  'C06.page.title.preview': "Preview: {title} · Owner view",
  'C06.page.robots': "noindex, nofollow",
  'C06.list.label': "(owner view)",
  'C06.list.title': "What each case study still needs",
  'C06.list.intro': "Only you see this page. It is not linked, not in search, and not in the public site.",
  'C06.list.link.facts': "Facts to settle",
  'C06.list.link.home': "Home",
  'C06.counts.label': "(by status)",
  'C06.counts.aria': "Case studies by status",
  'C06.counts.item': "{n} {status}",
  'C06.counts.ready': "{n} ready for you to mark",
  'C06.filter.label': "Show",
  'C06.filter.all': "All",
  'C06.filter.needs': "Needs something",
  'C06.filter.count': "{n} of {total} shown",
  'C06.col.title': "Case study",
  'C06.col.project': "Project",
  'C06.col.status': "Status",
  'C06.col.words': "Words",
  'C06.col.owed': "Owed",
  'C06.row.project.none': "No project yet",
  'C06.row.words': "{words} words",
  'C06.row.words.none': "Not written",
  'C06.row.owed': "{n} owed",
  'C06.row.owed.none': "Nothing owed",
  'C06.row.open': "Show what is owed",
  'C06.row.close': "Hide details",
  'C06.row.wasPublic': "Was public",
  'C06.row.marked': "Marked to publish",
  'C06.row.notMarked': "Not marked to publish",
  'C06.status.published': "Published",
  'C06.status.ready': "Ready",
  'C06.status.draft': "Draft",
  'C06.status.held': "Held",
  'C06.status.published.means': "On the public site.",
  'C06.status.ready.means': "Nothing owed. Not public until you mark it to publish.",
  'C06.status.draft.means': "Something is owed. Not public.",
  'C06.status.held.means': "Marked to publish, but something is still owed. Not public until it is supplied.",
  'C06.legend.label': "(statuses)",
  'C06.owed.label': "(owed by you)",
  'C06.owed.figure': "Figure: {caption}",
  'C06.owed.figure.shows': "Must show: {what}",
  'C06.owed.figure.optional': "Optional. Does not hold this case study back.",
  'C06.owed.figure.required': "Required to publish.",
  'C06.owed.figure.dummy': "Use dummy data.",
  'C06.owed.figure.nofaces': "No faces.",
  'C06.owed.recording': "A live link or a recording",
  'C06.owed.words.under': "Body is {words} words. The range is 500 to 1,400.",
  'C06.owed.words.over': "Body is {words} words. The range is 500 to 1,400. Cut {n}.",
  'C06.owed.words.none': "Body not written yet.",
  'C06.owed.check': "Check {what} for the workspace name, folder paths, the client's brand and real people.",
  'C06.owed.where': "Put it in: {path}",
  'C06.owed.none': "Nothing owed by you.",
  'C06.come.label': "(to come from the team)",
  'C06.come.figma': "{what}: Figma export",
  'C06.come.repo': "{what}: shot from the product repo",
  'C06.come.recording': "{what}: recording from the product repo",
  'C06.come.cover': "Animated cover",
  'C06.come.state.waiting': "Not started",
  'C06.come.state.planned': "Planned for the build",
  'C06.come.state.blocked': "Waiting on the Figma plan",
  'C06.come.none': "Nothing to come.",
  'C06.left.label': "(left out)",
  'C06.left.intro': "These facts are not settled, so this page leaves them out.",
  'C06.left.item': "{fact}. Left out of this page.",
  'C06.left.settle': "Settle it on Facts",
  'C06.left.none': "No facts are left out of this page.",
  'C06.row.preview': "Preview",
  'C06.row.preview.aria': "Preview {title}",
  'C06.row.publish': "To publish, set the publish mark of this case study in the content source, then reload.",
  'C06.row.publish.where': "Field: {path}",
  'C06.row.published': "On the public site. To take it off, unmark it in the content source and reload.",
  'C06.row.held.note': "Was public. It is off the public site until the owed items are supplied.",
  'C06.list.reload': "After you supply an item, reload this page. The count drops and the status moves on its own.",
  'C06.list.after': "After delivery this page is not in the public site. Run the site on your own machine to see it.",
  'C06.list.empty.title': "Nothing is owed",
  'C06.list.empty.line': "Every case study has what it needs.",
  'C06.list.empty.action': "Show all",
  'C06.list.empty.all': "No case studies yet.",
  'C06.preview.bar': "Preview. This is not public.",
  'C06.preview.owed': "{n} items owed by you",
  'C06.preview.owed.none': "Nothing owed by you",
  'C06.preview.status': "Status: {status}",
  'C06.preview.back': "Back to the list",
  'C06.preview.mark.owed': "Owed by you",
  'C06.preview.mark.come': "To come",
  'C06.preview.mark.aria.owed': "Owed by you: {what it shows}",
  'C06.preview.mark.aria.come': "To come from the team: {what it shows}",
  'C06.preview.left': "Left out until settled: {fact}",
  'C06.preview.words': "Words not written yet",
  'C06.preview.notfound.title': "No case study with this address",
  'C06.preview.notfound.line': "Check the address, or go back to the list.",
  'C06.facts.label': "(owner view)",
  'C06.facts.title': "Facts to settle",
  'C06.facts.intro': "Each fact below has more than one value. None is used until you pick one.",
  'C06.facts.back': "Back to the list",
  'C06.facts.home': "Home",
  'C06.facts.open.label': "(to settle)",
  'C06.facts.col.fact': "Fact",
  'C06.facts.col.values': "Values found",
  'C06.facts.col.left': "Left out of",
  'C06.facts.value.source': "Found in: {source}",
  'C06.facts.left.none': "No page",
  'C06.facts.settle.how': "To settle a fact, write the value in the facts list in the content source and reload. It moves to Settled and shows on the pages that use it.",
  'C06.facts.settled.label': "(settled)",
  'C06.facts.settled.col.fact': "Fact",
  'C06.facts.settled.col.value': "Value",
  'C06.facts.settled.col.source': "Source",
  'C06.facts.settled.col.asof': "As of",
  'C06.facts.asof.none': "Not given",
  'C06.facts.asof.na': "n/a",
  'C06.facts.settled.empty': "No facts are settled yet.",
  'C06.facts.allClear.title': "Nothing is left to settle",
  'C06.facts.allClear.line': "Every fact below is settled and shows on the pages that use it.",
  'C06.facts.settled.note': "Settled by you, 2026-12-09: PresScribe's 30,000+ cases and 40+ hospitals, shown without an as-of date.", // [confirm]
  'C06.link.skip': "Skip to the list",
  // Rows uid added; the ones still marked [draft] wait for uwd.
  'C06.preview.owed.one': '1 item owed by you',
  'C06.row.expand': 'Show what is owed: {title}',
  'C06.row.collapse': 'Hide details: {title}',
  'C06.state.sample': 'A sample, to check how this page looks. It is not your content.',
  'C06.state.real': 'Show the real list',
  'C06.preview.left.label': '(left out of this page)',
  'C06.optional.label': '(optional, by you)', // [draft]
  'C06.optional.intro': 'Not counted as owed. They do not hold this case study back.', // [draft]
  'C06.preview.mark.optional': 'Optional', // [draft]
  'C06.preview.mark.aria.optional': 'Optional, by you: {what it shows}', // [draft]
  // f-14: drafts readable in the prototype, and illustrations listed as real pictures still owed.
  'C06.row.read': 'Read draft', // [draft]
  'C06.row.read.aria': 'Read the draft of {title}', // [draft]
  'C06.draft.bar': 'Draft, not public', // [draft]
  'C06.draft.line': 'Only the prototype shows this page. The public site has no link to it, and its address answers Not found there.', // [draft]
  'C06.draft.back': 'Back to the owner view', // [draft]
  'C06.illus.label': '(real picture owed)', // [draft]
  'C06.illus.intro': 'An illustration stands in for each until a real picture exists. Not counted as owed.', // [draft]
  'C06.illus.item': 'Real picture owed: {caption}', // [draft]
  'C06.row.illus': '{n} real pictures owed', // [draft]
  'C06.row.illus.one': '1 real picture owed', // [draft]
} as const

export type C06Key = keyof typeof copyC06
export const t6 = (key: C06Key, vars: Record<string, string | number> = {}) =>
  copyC06[key].replace(/\{([\w ]+)\}/g, (m, k: string) => (k in vars ? String(vars[k]) : m))
/** Plural: the `.one` row when n is 1, else the row itself. */
export const t6n = (key: C06Key, n: number, vars: Record<string, string | number> = {}) =>
  t6(n === 1 && `${key}.one` in copyC06 ? (`${key}.one` as C06Key) : key, { n, ...vars })
