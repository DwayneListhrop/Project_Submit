# D_Builds commercial release validation — November 25, 2026

Status: engineering candidates; NOT cleared for sales or live payments.

## Implemented

Factor Forge V35 preserves V32 instruction and offline originals, with isolated local profiles, backup validation, question recovery and targeted mathematics fixes. GED Learning Hub V13 remains the canonical platform. Its connected V78 file retains all 48 original instructional script bodies and has no separate checkout. One GED SKU grants the shared ged-learning entitlement. Hub evidence distinguishes games, guided work, independent checks and imported V78 evidence. V78 continuity currently uses its existing local persistence and reviewed portable evidence bridge; automatic two-way V78 cloud progress is not implemented.

Reusable commerce core 0.1.2 includes optional adult passwordless accounts, encrypted HttpOnly session cookies, provider-session revocation checks, server-side licensing, compare-and-swap cloud updates, revocable report invitations, runtime prices, Stripe Checkout preparation, official signature verification, purchase idempotency and refund/dispute revocation. Learners need no email address. Cloud attachments stay local and require full private backups.

GED price: $19.99 introductory / $24.99 regular, one time, including V78. Factor Forge: $14.99 introductory / $19.99 regular. Bundle and educator purchasing remain disabled. Prices are configuration, not proof of an operational payment flow.

Original white-backed D_Builds logo appears in a small footer with reserved dimensions and a proportional white card. Product titles and existing colors remain intact.

## Verified locally

- Shared core: 14/14 tests passed, including real embedded PostgreSQL RLS/RPC tests, revoked-session denial, shared GED grants and immutable purchase-grant refund behavior.
- Factor Forge: 46/46 tests passed, including generated mathematics, recovery, backup failure handling and the self-contained offline edition.
- GED Learning Hub: 31/31 tests passed; application JavaScript parses; production build succeeds. Private historical seed checks pass.
- GED offline ZIP passes CRC/integrity validation and contains connected V78.
- npm installation reports zero known vulnerabilities for both app dependency trees at this run.
- GED in-app browser preview loads; logo width 160px, height 106.664px, natural width 1536 at viewport widths 320, 768 and 1440. It stays within the viewport and reserves 1536x1024 dimensions. This is responsive browser evidence, not physical Apple acceptance or an instrumented layout-shift measurement.

## CI findings and blockers

Existing GED CI had two concrete causes: a backup-download guard incorrectly remained busy, and ubuntu-latest moved to an unsupported runner version for the older Studio QA browser package. The isolated branch contains the backup fix and pins Ubuntu 24.04. Local tests pass. Branch codex/ged-learning-hub-v13-commerce is committed locally; Git push failed because this shell has no GitHub username/token credential. Therefore hosted Chromium/WebKit CI has NOT been rerun or cleared. Local shell browser launching is blocked by macOS process permissions; an in-app browser was used only for observed preview checks.

## Hosted backend state

Default Supabase project qcmmclphamklxdycpcbr received the identity, cloud/family/commerce, session-verification and shared-catalog migrations earlier in this task. The final 20261126010746_v35_license_enforcement.sql migration is validated locally but NOT yet applied to the hosted database. It tightens paid writes, revoked-session access and immutable purchased grants. Do not enable commercial access before applying and validating it. Do not modify unrelated tables or shared Auth users. No private learner records are included in these source packages.

## Required before launch

1. Restore GitHub push access, push the isolated feature branch and obtain green hosted Chromium/WebKit release checks and Studio QA. Do not merge until owner approval.
2. Apply final license-enforcement migration to the selected project; inspect advisors and exercise real authenticated RLS through the deployed application.
3. Verify Supabase OTP email templates actually deliver the code expected by the UI, production SMTP, redirect origins, sign-in/refresh/revocation and recipient invitation flows. No real email delivery has been validated.
4. Configure Stripe TEST keys, signed webhook endpoint and catalog test Price IDs. Exercise successful, cancelled, failed, duplicate, concurrent, refunded and disputed purchases and restored access. No real Stripe purchase has been tested. No live payments are enabled.
5. Supply approved support contact, privacy policy, terms, refund policy, tax decisions and account-deletion fulfillment process. Deletion currently records a request; it does not silently delete a shared Supabase identity.
6. Restore Cloudflare authentication, review environment secrets and deploy a private preview only after owner approval. Verify Functions middleware protects connected/offline routes, including encoded paths, and never cache private responses. Cloudflare login was expired; no deployment performed.
7. Physical Mac Safari, iPhone and iPad: complete touch, safe-area, light/dark, PWA/offline recovery, storage-pressure, attachment and upgrade-preservation acceptance. Verify full backup restoration before upgrading existing customer data.
8. Approve release and separately authorize live-payment activation after all critical gates pass.

## Operator onboarding and recovery

Guests start locally without email. Adults may attach an account through D_Builds ID. Back up local data before linking, cloud replacement or upgrades. Resolve cloud conflicts explicitly; preserve both snapshots before choosing a version. Keep GED full exports for attachments. Sharing grants access to reports and can be revoked; teacher presentation tools alone are not authorization. Retain the original V32 offline edition and test restored backups in a separate learner profile.

Install locked dependencies with npm ci --ignore-scripts; build and run tests. Use the .env.example files as a server-only configuration contract; never put SESSION_SECRET, Supabase secret keys, Stripe keys or webhook secrets in public assets. Runtime catalog controls prices. Deploy the app's functions alongside its build output. Roll back an app build with purchasing disabled; do not revert schema or delete progress blindly. Preserve backups, migration history and purchase ledger. Secrets are excluded from every supplied archive.
