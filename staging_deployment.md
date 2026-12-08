# TranscriptAI — Staging Deployment Checklist

**Product:** TranscriptAI  
**Status:** Planning  
**Purpose:** Prepare a safe staging environment before public production launch.

## 1. Environment Overview

Expected environments:

| Environment | Purpose |
|---|---|
| Local | Development and testing |
| Staging | Integration and acceptance testing |
| Production | Public application |

Frontend: Next.js 16  
Backend: Python + FastAPI  
Database: MySQL 8

## 2. Domain and Infrastructure

- [ ] Decide staging domain or subdomain.
- [ ] Configure DNS.
- [ ] Configure HTTPS and SSL.
- [ ] Configure frontend hosting.
- [ ] Configure FastAPI hosting.
- [ ] Configure backend API base URL.
- [ ] Configure CORS allowed origins.
- [ ] Verify frontend-to-backend connectivity.

## 3. Environment Variables

### Frontend

- [ ] Staging API base URL.
- [ ] Staging analytics measurement ID.
- [ ] Public environment-specific configuration.
- [ ] No private credentials exposed through `NEXT_PUBLIC_` variables.

### Backend

- [ ] Application environment set to staging.
- [ ] Database connection configuration.
- [ ] Secret key configuration.
- [ ] CORS allowed origins.
- [ ] Logging configuration.
- [ ] External service configuration, if required.

### Security

- [ ] Keep `.env` files out of Git.
- [ ] Use environment-specific secrets.
- [ ] Never reuse production secrets in staging.
- [ ] Verify no credentials appear in logs.

## 4. Database

- [ ] Final database design approved.
- [ ] SQLAlchemy models reviewed.
- [ ] TypeORM migrations reviewed.
- [ ] Create isolated staging database.
- [ ] Configure explicit `utf8mb4` connection settings.
- [ ] Run migrations against staging.
- [ ] Verify Burmese text round trips correctly.
- [ ] Verify database health checks.
- [ ] Confirm staging contains no unnecessary production personal data.

## 5. SEO Configuration

### Staging

- [ ] Configure `noindex`.
- [ ] Verify staging robots and indexing behavior.
- [ ] Use staging canonical configuration only if needed.
- [ ] Do not submit staging sitemap to Google Search Console.
- [ ] Consider restricting public access.

### Production Readiness

- [ ] Production canonical URLs configured.
- [ ] Production metadata verified.
- [ ] Production sitemap generated.
- [ ] Production robots configuration verified.
- [ ] Open Graph metadata verified.
- [ ] Structured data validated.

## 6. Analytics Configuration

### Staging

- [ ] Create separate GA4 staging property.
- [ ] Configure staging measurement ID.
- [ ] Test page views.
- [ ] Test processing success and failure events.
- [ ] Test transcript usage events.
- [ ] Verify sensitive data is not sent.

### Production

- [ ] Create production GA4 property.
- [ ] Configure production measurement ID.
- [ ] Connect Google Search Console.
- [ ] Verify production events.
- [ ] Configure key events and conversions.

## 7. Application Verification

### Frontend

- [ ] Homepage renders correctly.
- [ ] Responsive layout verified.
- [ ] Navigation works.
- [ ] URL validation works.
- [ ] API errors are displayed correctly.
- [ ] Loading states work.

### Backend

- [ ] Health endpoint responds.
- [ ] API documentation access is configured appropriately.
- [ ] Error handling works.
- [ ] Logging works.
- [ ] CORS works.
- [ ] Database connection works.
- [ ] Transcript extraction works with approved test cases.

## 8. Security and Reliability

- [ ] HTTPS enforced.
- [ ] Secrets protected.
- [ ] Appropriate request size limits.
- [ ] Rate limiting strategy reviewed.
- [ ] External API timeouts configured.
- [ ] Error responses do not expose sensitive internals.
- [ ] Backups and recovery strategy reviewed.
- [ ] Logs do not contain transcripts or credentials.

## 9. Final Acceptance

- [ ] Product Owner reviews staging.
- [ ] Main user journey tested end-to-end.
- [ ] Transcript extraction success and failure cases tested.
- [ ] Burmese and English transcript cases tested.
- [ ] Analytics events verified.
- [ ] Staging indexing prevention verified.
- [ ] Known limitations documented.
- [ ] Production launch approval obtained.

## 10. Out of Scope

- Production launch.
- Billing integration.
- Marketing automation.
- Advanced analytics dashboards.
- Large-scale SEO campaigns.