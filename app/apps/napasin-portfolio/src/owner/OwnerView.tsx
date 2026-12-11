import { OwnerFacts } from './Facts'
import { OwnerList } from './List'
import { OwnerPreview } from './Preview'

/**
 * The owner view (C-06): #/owner[?needs=1&open=<slugs>], #/owner/facts, #/owner/preview/<slug>. Loaded on its own (a lazy chunk) and
 * only in the prototype build: `npm run build:public` leaves it out, so the public site has no route, code or copy of it (R4).
 */
export default function OwnerView({ path, params }: { path: string; params: URLSearchParams }) {
  if (path === '/owner/facts') return <OwnerFacts params={params} />
  if (path.startsWith('/owner/preview/')) return <OwnerPreview key={path} slug={decodeURIComponent(path.slice('/owner/preview/'.length))} params={params} />
  return <OwnerList key={params.get('state') ?? ''} params={params} />
}
