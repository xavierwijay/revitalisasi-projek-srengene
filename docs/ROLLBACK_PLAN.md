# Production rollback

Keep the original repository, project, deployment history and domain ownership intact. Use the [verified starting IDs](DEPLOYMENT_RUNBOOK.md) only after matching them to a fresh pre-cutover snapshot. No rollback has been executed.

## Decision

Obtain standing rollback authority and designate an operator before launch. Stop before moving domains if the candidate, commercial eligibility, old build, access, TLS or DNS evidence cannot be verified. After a move, invoke the agreed rollback for a certificate failure, wrong alias, loop, persistent 4xx/5xx, significant missing assets, www noindex or authentication, incorrect price/recipient, unusable navigation, broken worker updates or a security incident. Preserve timestamps, status, headers, deployment IDs and affected paths without customer data.

## Restore service

1. Stop further promotions and domain moves. Identify which aliases actually changed. A rollback within the new project alone cannot restore an old project's domain assignment. If no production name moved, retain production untouched and isolate the failed candidate. Restoring earlier public staging may remove noindex, so verify protection first.
2. Verify the known-good deployment remains available under the original project. If its production target drifted, obtain authorization to restore the recorded deployment there before moving aliases. Prefer the retained artifact to rebuilding from a moving branch. Confirm the fallback host is eligible and authorized.
3. Reassign www to the old project's restored Production target in the same team. Keep a working apex redirect during this step. Verify correct old content and HTTPS on www. If apex moved, reassign it to the old project and restore the captured 307 to www. If it never moved, check its existing rule. Do not reverse the canonical direction. A previously cached 308 may persist.
4. If DNS was unchanged, leave it alone. Otherwise, with DNS authorization restore only the changed records and original TTLs from the snapshot. Compare authoritative and recursive answers. Check CAA, certificate chain and hostname coverage. Expect split traffic until caches expire. If access or certificates fail, retain working assignments and escalate to the owner and Vercel support.
5. Confirm both HTTP/HTTPS chains, paths and queries, no auth on www, old assets, old canonical/robots expectations, contact and booking behavior against the original snapshot. Test clean and returning profiles on two networks. Check the new project remains protected against indexing. Do not remove the failed deployment or submit search changes during recovery.

## Worker and follow-up

The original live /sw.js names `srengenge-v1.1.0`, `srengenge-static-v1.1.0` and `srengenge-dynamic-v1.1.0`. The candidate skips waiting, removes these caches at root scope and unregisters. The page also checks worker identity and clears orphaned named caches. Rollback cannot recover deleted caches. The old site can register its worker and repopulate data on a subsequent online visit. Open tabs can retain a controller until closed. Check first load, all-tabs-closed return and another online reload. Inspect registration, cache names, response source and asset consistency in a test profile. Avoid blanket storage deletion.

Monitor through propagation and the next day. Record restored IDs, timings, observed impact, residual client caching and owner sign-off. Preserve both projects. Require a new validated candidate and fresh authorization before retrying.
