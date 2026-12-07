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

## Stage 1 — evidence register
- cf8b052 PortfolioTools.tsx: Explorer repeatedly closes audio contexts without application errors; instrumented browser test, not physical audio or heap leak proof.
- 4a4331e PortfolioAssistant.tsx: JARVIS ignores stale video reply after close/reopen; mocked lifecycle.
- f8ed233 PortfolioAssistant.tsx: speech cancellation lifecycle; mocked speech.
- 1bf89a2 PortfolioTools.tsx: Explorer immediately reopens real Search, preserves same-tick reopen, rapid Ctrl+K; browser tests and 20/20 stress in run 47761282948.
- a7ef1cb App.tsx: first available header click, portfolio-tool event after readiness; pre-readiness synthetic event not verified.
- 2cdcceb PortfolioTools.tsx: Escape focus restoration browser test.
- 9685824 RecognitionMuseum.tsx, 505ee12 ContinuousBlueprint.tsx: rel attributes source inspected; exhaustive runtime link check pending.
- 504f220 Contact.tsx: mocked required fields/email/honeypot/duplicate POST count 1, jobs 146436078247/146436078047.
- Earlier portrait dimensions/opacity and component extraction are implemented, benefit unproven. No Phase 2/3 application changes. d9201c8 workflow CLS reporting measured, not app performance improvement.
- Stage 0 additional evidence: 320px Firefox/WebKit expertise-section overflow 10px, section-shell and universe-intro 29px; root cause not determined. Portrait files reported by ls -lh: 102K (1280), 38K (640), rounded.
- Next Stage 2. Exact independent workflow headSha and all individual Lighthouse samples remain BLOCKED by available evidence.

## Stage 2 — partial; remaining checks BLOCKED/PENDING
- READ FROM CODE vercel.json:5–20: nosniff, strict-origin-when-cross-origin, DENY, camera=(), geolocation=(), microphone=(self). CSP absent from config; no enforcement change. Live preview headers not determined; do not infer from config.
- READ FROM CODE src/components/Globe.tsx:3 canvas.getContext('2d'); Globe is not WebGPU. Mocked JARVIS GPU fallback passed in both security jobs.
- READ FROM CODE security-audit.yml:18 audit low; main audit high. No explicit dev omission; effective npm configuration not determined. Patterns line 23: private key headers, GitHub tokens, AWS AKIA, sk-prefixed tokens, quoted API key/secret/token assignments. Scope line 24 onward: src TS/TSX/JS/JSX/CSS plus index.html, vercel.json, package.json, public/jarvis-worker.js. No git history/dist/non-source sweep.
- Previously measured attempted hosts: fonts.googleapis.com (fonts), esm.run (local AI module CDN), formspree.io (mock contact), i.ytimg.com (video image), www.youtube-nocookie.com and www.youtube.com (video). Not exhaustive; initiator-level inventory and all-anchor runtime check pending.
- Next: finish Stage 2 live headers if accessible, then Stage 3/4 test-only diagnostics. No application changes made. Docs commits may trigger CI; run IDs not yet determined.

## Stages 2–4 — diagnostic checkpoint
- Test-only commit c49d8dd69ed8a544af9cb254aa69580185f22606: tests/phase4.spec.ts adds three tests per browser (123 expected total), original assertions unchanged. Menu focus timing waits for expanded state and body overflow hidden; logs active element and inert state. Expertise geometry logs bounding boxes, scroll/client widths and computed CSS at 320px. Rendered external blank anchors checked for noopener/noreferrer; no URLs printed. Images/documents/external requests blocked; no traces/screenshots.
- READ FROM CODE Navbar.tsx: open-dependent effect installs keydown listener and sets body overflow hidden. Original test only waits for menu visibility; readiness race is hypothesis, not established.
- CI lookup: [{"id":47762587260,"status":"queued","conclusion":null},{"id":47762587142,"status":"in_progress","conclusion":null}]. If empty, run ID not yet determined; retrieve by commit on resume.
- Stage 2 deployed headers and exhaustive network inventory remain pending. Stage 3/4 broader accessibility, orientation, zoom and contrast pending. No application fix authorized by this diagnostic result yet.
- Next: retrieve diagnostic CI, inspect geometry and focus logs, finish independent security/accessibility tests. Do not reopen Phase 2/3.

## Targeted fixes — latest owner authorization
- 0a6d332f195168639da58f7b076e67c9c046980c: SkillUniverse.css mobile grid minmax(0,1fr), child min-width 0 and overflow-wrap anywhere. Based on measured 320px overflow in expertise intro; causal fix not yet verified.
- 1501513c790c8d3df9cfeaa90dd21ca143411203: Navbar.tsx menu listener useLayoutEffect instead of useEffect, to remove possible readiness gap. Based on existing cross-browser failures; exact root cause not established. Verification pending.
- Owner requested immediate implementation without further approval prompts. Both fixes are separate commits; intermediate CI not awaited, diagnostic run still in progress when changes made. No production edits, dependencies or CSP changes.
- CI lookup for second fix: [{"id":47763159651,"status":"in_progress"},{"id":47763159698,"status":"in_progress"}]. Next verify full suite and preview; revert any demonstrated regression. Remaining accessibility/security checks incomplete.

## Screenshot follow-up / Stage 5
- Run 47763159698: security passed, browser 121/123, stress 20/20. Firefox and WebKit original menu wrap failed; readiness diagnostic passed. Mobile overflow passed. Production screenshot showed old timeline and header overlap; review src/theme.css already stacks timeline and hides header clock at <=767px. Existing hero clock retained.
- 7b09c69503044139faff81661199cf83e495a086 Navbar synchronous menu toggle via existing flushSync; timing hypothesis, not verified.
- 5acb2c144c117e879cdc275232002d271c02c9f2 adds mobile screenshot regression assertions at 320/390/767 (clock hidden, theme visible, timeline year/body separation), original tests unchanged. Expected 132 tests. CI [{"id":47769178581,"status":"in_progress"},{"id":47769178632,"status":"in_progress"}].
- Next verify CI and Vercel preview then publish only after approved verification gate. No production change yet. Broader Stage 2–4 and Stage 6 checks remain incomplete.

## Stage 5 follow-up
- 47769178632 audit job 146461278631: 130/132 passed, stress 20/20, security passed. Firefox anchor 390 failed because #projects was null; WebKit original keyboard wrap failed. All nine screenshot regression assertions passed.
- f94a971878e19e2b480c5ff015f2397088b2308d Navbar hash navigation waits up to 10s for lazy target, then scrolls; verified by code only, pending CI.
- d9f3c4288191bf07e49e37f2f7f64c3af8fd96ed tests wait for target attachment and menu expanded/aria-hidden/body lock readiness. Existing focus and geometry assertions retained. This is a test synchronization correction, not proof of keyboard defect resolution. CI [{"id":47770310387,"status":"in_progress"},{"id":47770310274,"status":"in_progress"}].
- Next verify new suite, then production per approval; broader checks remain incomplete.

## Keyboard follow-up
- 47770335736: 128/132, stress 20/20, security pass. Three failures were test locator error (MENU renamed CLOSE); fourth WebKit diagnostic focus failure. Anchor tests passed.
- 5ea8a67f8517be55652029c74300fc0f32a7e975 stable trigger locator with accessible name assertion; no assertion removed.
- 97de8263b52872850c7cd8df99cbc775bd051f7f explicit capture-phase Tab cycle; fcd60df2dfd33cb13ddfb5333571b9f328a596c0 keyboard focus clip prevention and reduced-motion menu transition suppression. Focus clipping hypothesis pending verification. Normal pointer animation preserved. CI [{"id":47776077708,"status":"queued"},{"id":47776077704,"status":"in_progress"}]. Production unchanged.

- 47776100720: 131/132, WebKit original menu focus wrap only failure; diagnostic passed in all browsers, stress 20/20, security pass. 0a0b777b8995c5cda0eb79fcd55b116f8eb17e8a explicitly focuses menu trigger on open and sets link tabIndex; c5b6600157d15d67362af26427be0f9849cdf48c synchronizes initial mount with diagnostic and adds focus assertion without removing original checks. Startup focus race remains a hypothesis pending CI. Production unchanged. CI [{"id":47777060331,"status":"in_progress"},{"id":47777060254,"status":"in_progress"}]
