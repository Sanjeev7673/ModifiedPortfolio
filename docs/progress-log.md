# Rectification progress log

Scope: review/rectify-final only. Phase 2 and 3 closed; do not reopen. No production changes or credential inspection.

## Stage 0 — reconciled; diagnostic follow-up required
- Tested commit: 91481001dba8f957b63a7f07af97c646b7ffcfaa. Branch head verified at same SHA before this docs commit. Run lookup by SHA returned 47761282948; independent workflow headSha field not exposed by connector (BLOCKED).
- Compare f394af1..9148100: tests/phase4.spec.ts only, +59/-0. Seven geometry, four anchor and one keyboard test per browser. No application/config/workflow/dependency changes.
- MEASURED CI job 146436077784: Chromium 38/0, Firefox 36/2, WebKit 36/2 passed/failed; total 110/114, no skips/flakes reported. Stress 20/20. TypeScript, build, audit high, Lighthouse successful; no skipped steps reported.
- Firefox and WebKit geometry 320: expected <=321, received 330, tests/phase4.spec.ts:21:29. Firefox and WebKit keyboard wrap: expected last #site-menu link focused, received inactive, 5000ms, line 53:52. Traces disabled; no artifacts uploaded. Root causes not determined.
- MEASURED anchor tests 12/12; top approximately 80/100px, header bottom 70/88px. Section top only, not heading.
- MEASURED Lighthouse job 146436077784 medians mobile score 88, LCP 3172.3052ms, FCP 2763.074625ms, TBT 73.5ms, CLS 0.001587790144345822; desktop 100, 697.74755ms, 642.67505ms, 0ms, 0.001294962697536518. Individual samples not determined. Main JS 402.84/128.00 kB raw/gzip, CSS 94.79/21.44, GSAP 71.28/28.10, ScrollTrigger 44.09/18.29. No app changes; do not reopen performance.
- Security jobs 146436078247 and 146436078047 passed; audit low, zero vulnerabilities reported; 37 source files zero pattern matches; mocked contact and GPU fallback passed. Deployed headers not tested.
- Next: Stage 1 evidence register, then Stage 2 static security, Stage 3/4 diagnostics. Stage 5 application fixes only after demonstrated root cause and full suite. Stage 6 pending.
