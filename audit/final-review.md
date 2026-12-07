# Final release review

Credential PDFs, offer letters and ZIP archives exist in repository history. The distribution allowlist removes unreferenced root files, but does not inspect nested credentials/images/projects directories. Review document contents for personal information before publishing; do not rewrite history or delete intended credentials without approval.

Release gates: run Playwright on Chromium, check WebGPU-disabled assistant fallback, inspect mobile and desktop visuals, verify response headers and social image, and run Lighthouse. Record actual results before merging. No paid infrastructure.
