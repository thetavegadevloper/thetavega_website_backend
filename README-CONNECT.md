# Website backend — Thetavega Connect integration

This source is based on the supplied config.zip. Use the root server.js/package.json as the entry point. The duplicate server/package/environment files nested inside routes/ have been excluded. Do not delete your live database or change its connection string. Existing contact, career and cookie-consent POST handlers and mail services remain in place.

## Deploy
1. Back up the deployed source and MongoDB. Confirm this supplied version is the actual deployed version. If newer changes exist, merge the listed changes rather than replacing the entire backend.
2. Keep existing Render environment variables or the local .env file (not included). Generate a new secret in your own terminal:
   `node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"`
3. Add `LEAD_ADMIN_TOKEN` to the website backend environment. Use exactly the same value in the internal portal. Do not put it in public React code, Git or browser storage.
4. From this backend directory run `npm ci` and `npm start` (Node 22+ recommended), or deploy via the existing Render service. The default local port is 5000. Keep existing start command/root directory if different.
5. Check `/api/health`. Test both public website form submissions using authorized test records. Check email notifications and verify MongoDB saves. Then verify anonymous GET `/api/contact`, `/api/careers` and `/api/cookie-consent` return 401 (503 if token is not configured); authenticated GET returns the existing `{success:true,data:[...]}` shape.

## Changed source files
- New `middleware/requirePortalToken.js`: token check, fails closed.
- New `controllers/portalStatus.js`: validates ID and statuses, updates existing record only.
- Modified `routes/contact.routes.js`, `routes/careerRoutes.js`, `routes/cookieConsent.routes.js`: protect GET; add contact/career PATCH.
- Modified `models/contactMessage.model.js`: optional lead_status and lead_status_updated_at fields. Existing records without lead_status display as new; no data migration required.
- Modified `controllers/contact.controller.js`: log record ID instead of full contact details.
- No changes to career schema, DB URI, database collection names or email service.

## Private API contract
All endpoints below require `Authorization: Bearer <LEAD_ADMIN_TOKEN>`.
- GET /api/contact — all contact records, created_at descending.
- GET /api/careers — active career records only, createdAt descending.
- PATCH /api/contact/:id/status — JSON {"lead_status":"qualified"}; accepted new, qualified, quotation, order, closed_lost.
- PATCH /api/careers/:id/status — JSON {"status":"SHORTLISTED"}; accepted NEW, UNDER_REVIEW, SHORTLISTED, REJECTED, HIRED.
- GET /api/cookie-consent — private list, not displayed by Connect.

Public POST /api/contact, /api/careers and /api/cookie-consent remain public. Existing other internal clients using anonymous GET must be migrated to trusted server-side token authentication. The uploaded source did not contain the earlier GA4 CRM attribution changes; do not overwrite any newer deployed features inadvertently. No resume file field or upload exists in this version.

Tests: `node --test test/portal.test.js` covers middleware and status controller using mock models. JavaScript syntax checked. No live database, email, installed Express/Mongoose integration or deployment test performed. The package lock is retained from the uploaded source; dependency installation was not tested. The supplied archive included environment files; they were excluded. Rotate any credentials that were shared and review access logs. Keep actual secrets out of ZIPs.
