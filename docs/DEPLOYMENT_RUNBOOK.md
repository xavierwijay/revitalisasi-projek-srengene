# Production migration runbook

## Phase 8.1 verification

The owner completed migration. Do not repeat the domain moves below. After explicit authorization to publish the hotfix, verify the exact Git SHA and new Production deployment ID on both aliases of revitalisasi-projek-srengene. No DNS or project reassignment is required. Use ordinary GETs without following redirects.

```sh
for host in www.srengengetrip.online revitalisasi-projek-srengene.vercel.app; do
  for resource in / '/?check=81' /index.html /robots.txt /sitemap-index.xml /sw.js; do
    echo "$host$resource"
    curl -fsS -D - -o /dev/null "https://$host$resource"
  done
done
curl -sS -D - -o /dev/null https://srengengetrip.online/
```

Require 200 and all five security headers from vercel.json on both serving hosts, especially /. Repeat with warm caches and check a generated Vercel URL where accessible. Require X-Robots-Tag noindex only on Vercel hosts. Verify www has no HTML or HTTP noindex, a self canonical and crawl access. Require apex 307 to www, /sw.js JavaScript with no-store, working live Maps and a WhatsApp draft without sending. If www becomes blocked or functionality breaks, stop promotion and seek authorization to restore the preceding deployment **within the same project**. That restores the known homepage gap. Preserve both projects and domain assignments.

## Historical migration procedure

The following snapshot and procedure predate the owner’s migration. See [current deployment evidence](PHASE_8_PROGRESS.md#deployment-evidence).

## Identity and snapshot · 23 December 2026

Authenticated Vercel team `xavierwijayas-projects`. Both Astro projects reported verified domains, default install/build/output settings and protection scoped to all except custom domains. Public root responses were independently checked. Re-read aliases before any move.

| Role | Project and source | Verified alias deployment |
|---|---|---|
| Current www | [srengengesurf-2](https://github.com/xavierwijay/srengengesurf-2) · `prj_WyZyds9QvfrI9Ns50sGxgBrv42Gt` · Node 24.x | `dpl_7L6SdsdxLJvhnpKUF6dKtkJ9yhnA` · main `85a43c7d884fd3ee5181c3ec84ebc77b1f868390` |
| Staging | [revitalisasi-projek-srengene](https://github.com/xavierwijay/revitalisasi-projek-srengene) · `prj_SdhODqj5uhZvGek9DlJmASmAAACR` · Node setting 26.x | `dpl_5YU9sxEZwDPVQXmCxFGeaa4z1dDU` · refactor/technical-modernization `1012bf59b7312dd657c066606811384030256f10` |

The candidate is the single child of the staging SHA introducing this runbook on the modernization branch. Resolve its exact immutable SHA with the following command and match against the Phase 8 completion report. Stop on missing, ambiguous or divergent results. Never deploy a moving branch tip by assumption.

```sh
git log --format='%H %P %s' --diff-filter=A refactor/technical-modernization -- docs/DEPLOYMENT_RUNBOOK.md
```

Expected subject `chore: prepare production release and validate launch readiness`. No candidate deployment ID exists yet. Capture the new ID, Git SHA, team and deployment URL in the change record before reassignment.

## Current network state

- HTTP apex returned 308 to HTTPS apex, then 307 to https://www.srengengetrip.online/ and 200. Direct HTTPS www returned 200. The old HTML canonical and robots sitemap still point to apex. Preserve the observed www destination and correct metadata with the candidate.
- Both hosts are on the old project with apex configured as a 307 to www. Its additional alias is `srengengesurf-2.vercel.app`. The new project currently has `revitalisasi-projek-srengene.vercel.app`, public 200 with www canonical, crawl allowed and no observed noindex. Staging uses Vercel Production.
- Vercel DNS NS `ns1.vercel-dns.com` and `ns2.vercel-dns.com`. Target project domain configuration reported A routing, no conflicts, misconfigured false and ipStatus no-change for both. Expect a same-team project reassignment with **no DNS edit**. Do not copy resolver answers into records.
- If reconfiguration is required, stop for DNS authorization. The target lookup's rank-one suggestions were apex A `216.198.79.1` and `64.29.17.1` and CNAME option `5192426685e4bfb7.vercel-dns-017.com.` for www. These are a snapshot only. Use fresh per-host instructions from Project → Domains. Avoid conflicting A/AAAA and CNAME at one name. Use only exact requested TXT challenges. Retain the zone, nameservers, MX, TXT, CAA and unrelated subdomains. Never transfer registration for this operation.

## Prepare and verify

1. Assign operator, owner, rollback authority and monitoring window. Confirm commercial entitlement and access to both projects and authoritative DNS. Freeze auto-promotion during the change by agreement. Verify repository linkage, production branch, root, overrides, protection, routes, environment scopes, project limits and certificate status. Save the full domain/redirect/DNS/TTL snapshot privately. Confirm old deployment still serves.
2. After publication approval, build the exact SHA in the target project. Review logs for npm ci, Node 24.x, npm version, lock compatibility, static dist, no functions or unexpected injected assets. Verify the deployment ID against Git metadata. Test before attaching custom domains. Keep older deployments and Git history.
3. Apply the following matrix to the candidate using GET and a clean browser. [Vercel headers](https://vercel.com/docs/project-configuration/vercel-json) match the request host suffix `.vercel.app` on all paths, independent of VERCEL_ENV. The local rule test models both production names, staging, preview and a deceptive suffix. No HTML noindex. Before cutover test production-host handling in a controlled routing rehearsal, including any project-level overrides. Repeat immediately on actual aliases. A local matcher cannot prove edge behavior.

| Host | Required result |
|---|---|
| Public staging, generated deployment URL, branch alias, preview and other target *.vercel.app | X-Robots-Tag noindex on public content. Keep protected previews private. Check both authenticated content and anonymous protection. |
| www.srengengetrip.online | HTTPS 200, no noindex in any header or HTML, no auth, self canonical, robots Allow and www sitemap |
| srengengetrip.online | Redirect to www preserving path and query, no loop or restrictive header |
| Other custom aliases, previous public deployments | Inventory separately. Protect, redirect or add explicit host rules before exposure. Old immutable deployments do not inherit new headers. |

Do not disallow public staging in robots.txt. Crawlers need to [read noindex](https://developers.google.com/search/docs/crawling-indexing/block-indexing). Authentication is appropriate for private previews. Alternate www and staging requests twice to check cached headers do not cross hosts. Check both HTML and resources including /robots.txt, /sitemap-index.xml, /sitemap-0.xml, /img/hero1.png and /sw.js.

```sh
for host in revitalisasi-projek-srengene.vercel.app srengengetrip.online www.srengengetrip.online; do
  curl -sS -D - -o /dev/null "https://$host/"
  curl -fsSL "https://$host/" | grep -Eio '<(meta|link) [^>]*(robots|canonical|noindex)[^>]*>'
  curl -sSL --max-redirs 4 -D - -o /dev/null "http://$host/robots.txt?probe=1"
done
```

## Authorized window

1. Recheck both live aliases against the snapshot. Confirm TLS trust, expiry and hostname coverage from two networks, including the apex redirect. Hold if certificate provisioning or verification is uncertain. Vercel edge propagation, cached redirects and DNS TTLs can produce mixed versions or a temporary TLS/404 gap. Avoid a detach-first workflow.
2. In the destination project's Domains settings use the same-team move/reassignment flow for www to the verified Production deployment first. Confirm the source and destination IDs before approval. Keep apex redirecting from the old project until www passes HTTPS, indexing, asset and booking checks. If reassignment is unavailable, stop and plan a separately approved interruption.
3. Move apex and explicitly restore 307 to HTTPS www. Verify HTTP and HTTPS, slash, a real nested asset and query preservation. After stable observation and separate approval use permanent 308 for apex. Delay permanent caching while rollback is likely. No www-to-apex rule.
4. Check headers and compression on HTML, CSS, JS, fonts and images, MIME, sitemap XML and social image. Compare expected HTML and asset names to the candidate. Check browser console, mobile drawer, carousels, disclosure motion, lightbox, testimonials, Maps, one fixed quote and Intensive draft without sending. Repeat from clean and returning profiles.
5. On www verify /sw.js returns the retirement JavaScript with no-store. Existing browsers may serve a stale visit before worker update, tab closure and reload. Confirm the root worker unregisters, only the three v1.1.0 caches disappear and unrelated storage survives. Keep the endpoint available. Staging cannot clear www storage. Observe errors, 404s and stale versions immediately, after TTL expiry and the next day. Invoke rollback on failure.

## Search Console after separate authorization

- [ ] Confirm owner access to the existing Domain property for srengengetrip.online or correct www URL-prefix property. If verification is needed, obtain the exact supplied token and approval for its installation. Preserve existing verification records.
- [ ] Check anonymous live URL inspection, robots, canonical, indexability, social previews, Schema.org validation and applicable Google rich results. Confirm the child sitemap lists only the www page.
- [ ] Submit https://www.srengengetrip.online/sitemap-index.xml only after stable launch and authorization. Track processing, redirects, Google's chosen canonical, staging exclusions and crawl errors. No submission or search engine verification performed.
