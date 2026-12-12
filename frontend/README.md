# NoticeProof — Verify Before You Apply

NoticeProof is an intelligent cybersecurity and opportunity risk assessment frontend designed for college students, fresh graduates, and jobseekers who receive internship offers, scholarship announcements, job advertisements, training programmes, and certification opportunities through emails, WhatsApp, Telegram, and social media.

This repository currently contains the **complete frontend application** prepared for seamless integration with a future PHP or Node.js REST API backend, Gemini multimodal AI pipeline, and rule-based cybersecurity engine.

---

## Technology Stack

- **React 19** + **TypeScript**
- **Vite** (build & development server)
- **Tailwind CSS v4** (`@tailwindcss/vite`)
- **React Router DOM** (client-side routing)
- **Lucide React** (icons)
- **HTML5 Canvas + CSS Keyframes** (animated pastel network background)

---

## Installation & Running Locally

1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the development server:
   ```bash
   npm run dev
   ```
3. Type-check and build for production:
   ```bash
   npm run lint
   npm run build
   ```

---

## Folder Structure

```text
public/
  favicon.svg                  # NoticeProof shield + document + checkmark icon
src/
  assets/
    BrandLogo.tsx              # Reusable brand mark and wordmark
  components/
    AnimatedBackground.tsx     # Canvas network particles + pastel blobs (pointer-events: none)
    Breadcrumbs.tsx            # Top bar breadcrumb navigation
    DashboardCard.tsx          # Zero-data statistic summary cards
    EmptyState.tsx             # Honest empty state UI
    ErrorState.tsx             # Validation & service-awaiting-integration banners
    EvidenceCard.tsx           # Structured risk indicator & supporting evidence card
    FileUploader.tsx           # Drag-and-drop screenshot/PDF uploader (10 MB limit)
    Header.tsx                 # Top bar with toggles, help modal, notifications, profile menu
    LoadingState.tsx           # Reusable 5-stage analysis progress indicator
    LoginForm.tsx              # Sign-in form + Enter Demo Workspace button
    Modal.tsx                  # Accessible dialog modal
    RegistrationForm.tsx       # Account creation form + password strength meter
    RiskBadge.tsx              # Low/Medium/High/Insufficient risk status indicator
    RiskScore.tsx              # 0-100 matched indicator score component
    ScannerTabs.tsx            # Paste Text / Upload Screenshot / Upload PDF switcher
    Sidebar.tsx                # Collapsible desktop sidebar + mobile drawer
    ToastNotification.tsx      # Transient accessible toast notifications
    VerificationChecklist.tsx  # Interactive 10-step independent verification module
  hooks/
    useAuthSession.tsx         # Frontend-only demo route guard (NOT real auth security)
    usePreferences.ts          # Non-sensitive local UI appearance preferences
    useReducedMotion.ts        # prefers-reduced-motion media query hook
    useToast.tsx               # Toast notification provider
  layouts/
    AuthenticationLayout.tsx   # Stationary center-aligned auth layout over AnimatedBackground
    MainLayout.tsx             # Workspace shell (Sidebar + Header + Content)
  pages/
    AnalysisHistoryPage.tsx    # Search/filter/table/mobile cards with honest empty dataset
    AnalysisResultsPage.tsx    # Evidence report view + separate illustrative sample preview
    CyberSafetyCenterPage.tsx  # 12 expandable safety topic cards + official public portals
    DashboardPage.tsx          # Overview, zero stats, quick actions, 5-step flow, safety tip
    ForgotPasswordPage.tsx     # Password recovery interface
    LoginPage.tsx              # Default entry page
    RegisterPage.tsx           # Registration page
    ReportFraudPage.tsx        # Evidence preservation, cybercrime.gov.in, copyable 1930 helpline
    ScanOpportunityPage.tsx    # Text, screenshot, and PDF submission workflow
    SettingsPage.tsx           # Local appearance preferences & profile integration status
    VerifyOpportunityPage.tsx  # Standalone 10-step verification checklist + trusted links
  services/
    api.ts                     # Centralized REST API client & multipart payload builder
  types/
    index.ts                   # Shared TypeScript interfaces
  utilities/
    formatters.ts              # File size, date, and initials helpers
    safetyContent.ts           # Checklist items, 12 safety topics, trusted portals, tips
    sampleData.ts              # Clearly labeled illustrative sample report for UI testing
    validation.ts              # Email, URL, password strength, and file upload validators
```

---

## Available Routes

- `/` and `/login` — Animated center-aligned Sign In page (default entry view)
- `/register` — Account Registration page
- `/forgot-password` — Password Recovery page
- `/dashboard` — Demo Workspace Dashboard
- `/scan` — Analyze an Opportunity (`?tab=text|screenshot|pdf`)
- `/results` — Evidence-based Analysis Results (`?sample=true` for illustrative UI preview)
- `/history` — Searchable & filterable Analysis History
- `/verify` — 10-Step Independent Verification Checklist
- `/safety` — Cyber Safety Center (12 topics + official public links)
- `/report-fraud` — Fraud Reporting Guidance & 1930 Helpline
- `/settings` — Local Appearance Preferences & Account Status

---

## Implemented Frontend Features

- Stationary center-aligned authentication pages over a continuously animated pastel Canvas + CSS background (`prefers-reduced-motion` aware).
- Complete form validation, password visibility toggles, password strength meter, and clearly separated **Enter Demo Workspace** button.
- Responsive sidebar (collapsible on desktop, slide-out drawer on mobile) and top navigation bar with breadcrumbs, help modal, empty notifications, and profile dropdown.
- Multi-tab Opportunity Scanner (`Paste Text`, `Upload Screenshot`, `Upload PDF`) with 10 MB prototype limit, local image/PDF previews with `URL.revokeObjectURL` cleanup, and mandatory privacy warning acknowledgment.
- Evidence-based Analysis Results interface (with plain-text URL rendering and a separately labeled illustrative sample report).
- Interactive 10-step verification checklist with progress tracking, 12 expandable Cyber Safety Center guides, and one-click `1930` helpline copy.

---

## Pending Backend Features & Proposed API Structure

This frontend intentionally avoids fabricating authentication, AI risk scores, or historical analyses. The centralized service layer in `src/services/api.ts` prepares interfaces for the following endpoints:

- `POST /api/auth/login` — User authentication
- `POST /api/auth/register` — Account creation
- `POST /api/auth/reset-password` — Password recovery email trigger
- `POST /api/analyze` — Opportunity text / multipart screenshot & PDF analysis
- `GET /api/history` — Retrieve user's past analyses
- `GET /api/history/:id` — Retrieve a specific analysis report
- `DELETE /api/history/:id` — Delete a saved analysis record
- `GET /api/profile` — Fetch authenticated user profile
- `PATCH /api/profile` — Update user profile details
