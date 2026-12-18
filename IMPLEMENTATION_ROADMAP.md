# Telix Meetbrief Implementation Roadmap

## Phase 0 audit

### Existing architecture

- The repository contains supplied design artifacts plus an existing React/Vite frontend and Django backend scaffold.
- The application-relevant baseline includes frontend and backend package manifests, modular Django app directories, environment templates, PostgreSQL-oriented settings, and a Docker Compose PostgreSQL service.
- Application implementation and tests may be incomplete even though the foundation is present; the audit must validate each feature rather than assuming the scaffold is complete.
- Git has a clean application-relevant baseline except for an existing modification to `.gitignore` that ignores `design/` and `design.zip`.
- The current branch is `main`; no additional local branches are present.
- PostgreSQL, Docker, and Django are not available in the inspected environment. Node.js 24.8.0 and npm 11.6.0 are available; Python 3.13.5 is available.

### Design-to-implementation mapping

| Design | Intended application surface |
|---|---|
| `authentication_sign_in.html` | Sign-in, registration, and password-recovery flows |
| `authentication_sign_up.html` | Registration and account-created states |
| `main_dashboard.html` | Workspace dashboard, statistics, and meeting history |
| `new_meeting_transcript_submission.html` | Pasted transcript and document-upload submission |
| `ai_processing.html` | Processing progress, states, retry, and failure |
| `meeting_summary_translation.html` | Meeting brief, decisions, action items, translation, and export |
| `telix_meetbrief_design_system.md` | Shared colour, typography, spacing, component, and motion rules |

The supplied HTML references Tailwind-oriented utility and custom classes, but the approved implementation stack requires Bootstrap 5. It should be used as visual and interaction source of truth and reproduced with Bootstrap components and project styling rather than copied as the framework implementation.

### Missing functionality

- Complete frontend routing and design implementation
- Complete backend domain/API implementation
- Authentication and private workspaces
- Meeting/transcript persistence
- File parsing and normalization
- AI processing integration
- Translation and original-result preservation
- PDF export
- Processing events/status
- Tests, CI, production configuration, and operational documentation

### Technical debt and risks

- The design directory is ignored in the working `.gitignore` change even though it is the visual source of truth.
- The repository has no dependency lockfiles or application test baseline.
- There is no AI-provider, storage, or document-processing decision in the repository.
- Full document support is broader than plain text; extraction libraries and background processing require implementation choices.
- AI output requires strict schema validation and user-visible fallback text because the prompt forbids fabricated values.
- PostgreSQL support will require an external server or container; neither is currently installed or available in the inspected environment.

### Proposed architecture

Keep a single deployable Django application with modular Django apps and a separate React/Vite application:

```text
backend/
  config/
  apps/
    accounts/
    workspaces/
    meetings/
    transcripts/
    ai_processing/
    translations/
    exports/
    notifications/
frontend/
  src/
    app/
    components/
    features/
    pages/
    services/
  public/
```

Use Django REST Framework for `/api/v1/`, token or session authentication, PostgreSQL, and server-side object storage for uploaded originals and generated files. Use an asynchronous task queue for document extraction and AI processing if processing is deployed beyond a single development process. Avoid microservices.

### Database proposal

- `accounts.User`: Django user/account identity
- `workspaces.Workspace` and workspace membership
- `meetings.Meeting`: title, owner/workspace, status, timestamps
- `transcripts.Transcript`: source text/file reference, format, normalized text, metadata
- `ai_processing.ProcessingRun`: provider/model metadata, status, progress, error, timestamps
- `ai_processing.MeetingBrief`: structured original-language result
- `translations.Translation`: source brief, target language, generated result
- `exports.Export`: report type/file reference/status
- `notifications.ProcessingEvent`: event type/status payload

Every meeting/transcript/result record requires workspace ownership and explicit authorization checks.

### API proposal

- `POST /api/v1/auth/register/`, `login/`, `logout/`, password reset endpoints
- Workspace CRUD/list endpoints
- Meeting CRUD/list/history endpoints
- Transcript paste/upload and extraction endpoints
- Processing create/retry/status/result endpoints
- Brief detail and translation endpoints
- PDF export create/download endpoints
- Processing-event/status endpoints

Exact routes should be finalized in backend OpenAPI definitions.

### Security plan

- Environment-only secrets and `.env.example` templates
- Django production settings, HTTPS, secure cookies, CSRF/CORS restrictions
- Object-level permissions for every workspace/meeting resource
- Upload allowlists, magic-byte validation, decompression/file-size limits, and malware-policy integration for production
- Server-side AI calls only
- Rate limiting, audit logging, and bounded log payloads
- PDF and transcript storage outside public static paths
- Dependency and secret scanning in CI

### Testing strategy

- Frontend: Vitest/Testing Library for components, routing, validation, and API hooks
- Backend: Django test cases/API tests for authorization, models, validation, processing state transitions, and endpoints
- Integration: test paste/upload, extract, process/retry, translate, and export flows
- Contract: OpenAPI/DRF schema and frontend API type checks
- Security: object-authorization regression tests and upload boundary tests
- End-to-end: authentication, new meeting, processing, history, translation, and download

## Dependency-ordered implementation

1. Phase 1: foundation and environment
2. Phase 2: design system and frontend foundation
3. Phase 3: authentication and workspaces
4. Phase 4: database and meeting management
5. Phase 5: transcript submission and validation
6. Phase 6: extraction and normalization
7. Phase 7: AI meeting intelligence
8. Phase 8: processing workflow/live progress
9. Phase 9: dashboard/history
10. Phase 10: results and translation
11. Phase 11: PDF export
12. Phase 12: security, testing, and QA
13. Phase 13: production readiness/documentation

Phases 3-5 require the foundation, 6-8 require meeting/transcript persistence, 9-11 depend on stored results and processing, and 12-13 gate release. Phase 0 is complete. Provider credentials and a PostgreSQL service are external prerequisites for end-to-end processing.
