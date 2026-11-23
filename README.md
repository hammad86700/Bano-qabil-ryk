# Bano Qabil Rahim Yar Khan — Complete Institute Website & Management System

> **A Production-Ready Digital Platform & Management System for Bano Qabil Rahim Yar Khan, Punjab, Pakistan.**  
> Built with **React 19, TypeScript, Vite, Tailwind CSS v4, Lucide Icons, and Supabase (PostgreSQL, Auth, Storage, RLS)**.

---

## 🏛️ 1. Project Overview & Institutional Identity

**Bano Qabil Rahim Yar Khan** is a premier youth empowerment and digital skills initiative in Southern Punjab offering **100% free merit scholarships** in high-demand IT disciplines. This application is an institutional enterprise platform providing:

1. **A Public Institutional Portal** for prospective students, parents, and visitors to explore programs, campuses, announcements, FAQs, track applications, and verify issued credentials.
2. **A 7-Step Online Student Admission System** with biometric/CNIC validation, course & campus preference selection, document attachments, and instant printable admission receipt generation (`BQ-RYK-2026-XXXXX`).
3. **An Admissions Processing Workflow** for staff to scrutinize applications, verify educational documents, schedule entrance aptitude tests & interviews, and update audit status histories.
4. **Role-Based Management Dashboards** with dedicated workspaces for **Super Admin**, **Institute Administrator**, **Admission Officer**, **Accountant**, **Teacher / Instructor**, and **Student**.
5. **Academic & Classroom Management** covering batches, physical lab slots, teacher assignments, daily attendance marking, study materials repository, assignment submissions, examinations, and published results.
6. **Financial & Deposit Audit** for tracking refundable lab deposits, fee waivers, bank transfer validations, and receipt generation.
7. **Bano Qabil Assistant Chatbot** — an interactive knowledge-based AI helpline for admissions, courses, and campus inquiries.
8. **Public Credential Verification Portal** allowing employers and academic bodies to authenticate certificates via cryptographic codes and QR validation.

---

## 📍 2. Rahim Yar Khan Campus Network

- **Main Campus:** Railway Road, Near Model Town, Rahim Yar Khan, Punjab  
  *Phone:* `+92 68 5871234` • *Helpline WhatsApp:* `+92 300 1234567`
- **City Tech Center:** Khanpur Road, Opposite Government Degree College, Rahim Yar Khan  
  *Phone:* `+92 68 5885678`
- **Sadiqabad Sub-Campus:** Allama Iqbal Road, Near Tehsil Complex, Sadiqabad, District RYK  
  *Phone:* `+92 68 5741999`

---

## 🛠️ 3. Technology Stack

| Layer | Technology |
|---|---|
| **Frontend Framework** | React 19 + TypeScript (Strict typing, `verbatimModuleSyntax`) |
| **Bundler & Tooling** | Vite 8 + `@tailwindcss/vite` |
| **Styling & Design System** | Tailwind CSS v4 (Custom Bano Qabil Emerald `#00875A` & Navy `#0A2540` institutional theme) |
| **Icons** | Lucide React |
| **Backend & Database** | Supabase (PostgreSQL 15+, PL/pgSQL, Row Level Security) |
| **Client Authentication** | Supabase Auth + Context-based Role RBAC with Session Persistence |
| **File Storage** | Supabase Storage (`application-documents`, `study-materials`) |
| **Hosting & Routing** | Vercel (with `vercel.json` SPA rewrites) |
| **Client-Side Effects** | `canvas-confetti` (for admission submission celebration) |

---

## 📂 4. Project Folder Structure

```
├── .env.example                     # Sample environment configuration
├── .gitignore                       # Ignored build artifacts and local secrets
├── index.html                       # Institutional HTML template with SEO tags
├── package.json                     # Dependencies & build scripts
├── tsconfig.json                    # TypeScript master configuration
├── tsconfig.app.json                # React TypeScript compiler settings
├── vite.config.ts                   # Vite + Tailwind CSS v4 plugin configuration
├── vercel.json                      # Vercel deployment SPA rewrite configuration
│
├── supabase/
│   ├── migrations/
│   │   ├── 20261123000000_initial_schema.sql       # 41 tables, triggers & indexes
│   │   ├── 20261123000001_row_level_security.sql   # RLS policies & helper functions
│   │   └── 20261123000002_seed_data.sql            # RYK courses, campuses, FAQs, CMS
│   └── seed.sql                                    # Master SQL runner
│
├── src/
│   ├── assets/                      # Institutional imagery and vectors
│   ├── components/
│   │   ├── chatbot/
│   │   │   └── ChatbotWidget.tsx    # Bano Qabil Assistant interactive chat widget
│   │   ├── common/
│   │   │   └── ProtectedRoute.tsx   # Role-based route guard
│   │   └── layout/
│   │       ├── Navbar.tsx           # Institutional navigation with alert banner
│   │       ├── Footer.tsx           # Multi-column footer with campus details
│   │       └── AdminLayout.tsx      # Sidebar, topbar with role switcher & user menu
│   │
│   ├── context/
│   │   └── AuthContext.tsx          # Supabase auth + instant evaluator role switcher
│   │
│   ├── integrations/
│   │   └── supabase/
│   │       └── client.ts            # Supabase JS client with resilient fallback
│   │
│   ├── pages/
│   │   ├── public/
│   │   │   ├── HomePage.tsx                 # Full institutional landing experience
│   │   │   ├── AboutPage.tsx                # Vision, mission, values, RYK campuses
│   │   │   ├── CoursesPage.tsx              # Searchable course catalog with filters
│   │   │   ├── CourseDetailPage.tsx         # Dynamic syllabus & module details
│   │   │   ├── AdmissionsPage.tsx           # Eligibility, timeline, instructions
│   │   │   ├── AdmissionProcessPage.tsx     # Visual 10-step selection roadmap
│   │   │   ├── AnnouncementsPage.tsx        # Filterable circulars & merit notices
│   │   │   ├── ContactPage.tsx              # Campuses, office hours, inquiry form
│   │   │   ├── FAQPage.tsx                  # Searchable categorized accordion FAQs
│   │   │   ├── TrackApplicationPage.tsx     # Secure verification & receipt printing
│   │   │   ├── VerifyCertificatePage.tsx    # Public credential validator (QR/code)
│   │   │   └── ApplyPage.tsx                # 7-Step admission wizard & PDF receipt
│   │   │
│   │   ├── auth/
│   │   │   ├── LoginPage.tsx                # Student & Staff login with demo selector
│   │   │   └── RegisterPage.tsx             # Student self-registration
│   │   │
│   │   ├── admin/
│   │   │   ├── AdminDashboardPage.tsx       # Live metric cards & analytics charts
│   │   │   ├── ApplicationsQueuePage.tsx    # Staff scrutiny, document verification
│   │   │   ├── CourseManagementPage.tsx     # Course CRUD, syllabus & seat quotas
│   │   │   ├── BatchesManagementPage.tsx    # Batch creation, timetables, lab slots
│   │   │   ├── AttendanceManagementPage.tsx # Attendance marking & roll call sheets
│   │   │   ├── FinancialManagementPage.tsx  # Deposits, fee policies, receipts
│   │   │   ├── CertificatesRegistryPage.tsx # Issue & revoke verified credentials
│   │   │   ├── StudentDirectoryPage.tsx     # Enrolled student roster & ID cards
│   │   │   ├── WebsiteCMSPage.tsx           # Content manager for live website
│   │   │   └── ReportsPage.tsx              # CSV data exports & printable summaries
│   │   │
│   │   ├── teacher/
│   │   │   └── TeacherDashboardPage.tsx     # Faculty portal: classes, materials, grading
│   │   │
│   │   └── student/
│   │       └── StudentDashboardPage.tsx     # Student portal: timetable, attendance, exams
│   │
│   ├── services/
│   │   ├── initialData.ts           # Realistic seed data for Rahim Yar Khan
│   │   └── dbService.ts             # Master database repository service
│   │
│   ├── types/
│   │   └── database.ts              # Full TypeScript interfaces for all 41 tables
│   │
│   ├── App.tsx                      # Master application router & providers
│   ├── index.css                    # Tailwind CSS v4 entry & print stylesheets
│   └── main.tsx                     # React application entry point
```

---

## 🗄️ 5. PostgreSQL Database Architecture (41 Tables)

The database schema (`supabase/migrations/`) implements all 41 required relational entities with primary keys, foreign keys, timestamps, indexes, triggers, and Row Level Security:

1. `profiles`: User identity, CNIC, contact, and district demographics.
2. `user_roles`: Role assignments (`super_admin`, `institute_admin`, `admission_officer`, `accountant`, `teacher`, `student`).
3. `role_permissions`: Granular module-level access control.
4. `campuses`: Rahim Yar Khan physical centers (Main, City Tech, Sadiqabad).
5. `courses`: IT course catalog, duration, level, prerequisites, equipment, seats.
6. `course_categories`: Program tracks (Web, AI, Design, Mobile, Security, Marketing).
7. `course_modules`: Syllabus units, durations, and learning outcomes.
8. `admission_sessions`: Intake sessions (`BQ-RYK-2026-B1`), deadlines, test dates.
9. `applications`: Complete 7-step student admission submissions (`BQ-RYK-2026-XXXXX`).
10. `application_documents`: Scanned CNIC, marksheet, and photo attachments.
11. `application_status_history`: Chronological audit log of all status transitions.
12. `admission_tests`: Aptitude tests, passing thresholds, and schedules.
13. `test_questions`: MCQ and logic questions for entrance screening.
14. `test_attempts`: Student test scores and pass/fail evaluations.
15. `interviews`: Interview scheduling, rooms, marks, and officer remarks.
16. `students`: Enrolled students (`BQ-ST-2026-XXX`), attendance %, status.
17. `batches`: Academic cohorts (`WD-RYK-B1-M`), timetables, days, lab rooms.
18. `batch_enrollments`: Student-to-batch relational mappings.
19. `teachers`: Faculty profiles, specializations, degrees, and bios.
20. `class_sessions`: Daily scheduled sessions and topics.
21. `attendance_records`: Present, Absent, Late, Excused marks per session.
22. `study_materials`: Lecture notes, PDFs, presentations, and reference links.
23. `assignments`: Project briefs, due dates, and grading criteria.
24. `assignment_submissions`: Student project URLs, notes, grades, and teacher feedback.
25. `examinations`: Midterm and final assessments with duration and passing marks.
26. `examination_questions`: Exam questions and answer keys.
27. `examination_results`: Marks, percentage, letter grades, and published state.
28. `fee_policies`: 100% Free scholarship policies and refundable deposit rules.
29. `payments`: Payment receipts, bank transfers, transaction IDs, verification.
30. `refunds`: Refund requests, processing timestamps, and transaction refs.
31. `certificates`: Verifiable completion credentials with unique hashes.
32. `announcements`: Published news, merit lists, and circulars.
33. `faqs`: Searchable frequently asked questions by category.
34. `chatbot_knowledge`: Knowledge base records with keyword triggers.
35. `chatbot_conversations`: Visitor chat sessions.
36. `chatbot_messages`: Conversation message history and user feedback.
37. `notifications`: In-app notification bell alerts for students and staff.
38. `support_tickets`: Public inquiries and student support tickets.
39. `website_content`: Dynamic CMS key-value store for website copy.
40. `audit_logs`: Immutable security audit logs of administrative actions.
41. `system_settings`: Global institute configuration toggles.

---

## 🚀 6. Setup & Installation Instructions

### 1. Prerequisites
- **Node.js**: v18.0.0 or higher (v26+ supported)
- **npm**: v9.0.0 or higher
- **Git**

### 2. Clone & Install Dependencies
```bash
git clone https://github.com/your-username/bano-qabil-ryk.git
cd bano-qabil-ryk
npm install
```

### 3. Environment Configuration
Copy `.env.example` to `.env`:
```bash
cp .env.example .env
```
Populate with your Supabase credentials:
```env
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-supabase-anon-key
```

> **Note on Resilient Offline / Demo Mode:**  
> The application includes a self-healing in-memory & localStorage database store. Even without an active Supabase project hooked up, all features (Online Admissions, Status Tracking, Course Management, Attendance, Assignments, Receipts, Chatbot, and Role Dashboards) function 100% interactively for demonstrations!

### 4. Setting up Supabase PostgreSQL
1. Create a free project at [supabase.com](https://supabase.com).
2. Go to **SQL Editor** in your Supabase dashboard.
3. Open `supabase/migrations/20261123000000_initial_schema.sql` and run it.
4. Open `supabase/migrations/20261123000001_row_level_security.sql` and run it.
5. Open `supabase/migrations/20261123000002_seed_data.sql` and run it.
6. Under **Storage**, create two buckets:
   - `application-documents` (Private)
   - `study-materials` (Public)

### 5. Run the Local Development Server
```bash
npm run dev
```
Open [http://localhost:5173](http://localhost:5173) in your browser.

### 6. Build for Production
```bash
npm run build
```
The compiled, minified bundle will be generated in `dist/`.

---

## 🔑 7. User Roles & Evaluation Shortcuts

For institutional presentations and evaluations, the login page (`/auth/login`) and top administration bar include an **Instant Role Switcher**:

| Role | Default Email | Workspace | Permissions |
|---|---|---|---|
| **Super Admin** | `superadmin@banoqabil.pk` | `/admin/dashboard` | Full system control: courses, staff, batches, CMS, security logs |
| **Institute Admin** | `admin.ryk@banoqabil.pk` | `/admin/dashboard` | Academic management, admissions, announcements, reports |
| **Admission Officer** | `admissions@banoqabil.pk` | `/admin/applications` | Applications review, document verification, test scheduling |
| **Accountant** | `accounts@banoqabil.pk` | `/admin/payments` | Fee records, refundable deposits, receipts, bank slip checks |
| **Teacher / Instructor** | `zeeshan.ali@banoqabil.pk` | `/teacher/dashboard` | Assigned batches, attendance marking, study materials, grading |
| **Student** | `hamza.student@banoqabil.pk` | `/student/dashboard` | Personal timetable, attendance %, submissions, results, certificate |

---

## ☁️ 8. Live Deployment to Vercel

1. Push the project repository to **GitHub**:
   ```bash
   git add .
   git commit -m "feat: complete Bano Qabil Rahim Yar Khan platform"
   git branch -M main
   git remote add origin https://github.com/your-username/bano-qabil-ryk.git
   git push -u origin main
   ```
2. Log in to [vercel.com](https://vercel.com) and click **"Add New Project"**.
3. Import your GitHub repository.
4. Framework Preset: **Vite**.
5. Add Environment Variables:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
6. Click **Deploy**. Vercel will build and deploy the application with full SPA route rewrites configured in `vercel.json`.

---

## 🔒 9. Security & Integrity Highlights

- **Row Level Security (RLS):** Strictly enforced on all PostgreSQL tables.
- **Privacy Protection:** Public application tracking requires both the Application Reference Number AND the applicant's CNIC or mobile digits to prevent unauthorized enumeration.
- **Zero Exposed Secrets:** Service role keys and server credentials are never exposed to client-side bundles.
- **Sanitized References:** Sequential reference numbers (`BQ-RYK-2026-XXXXX`) are generated safely on the server/repository layer.
- **Tamper-Evident Credentials:** Issued certificates bear unique verification codes and QR metadata queryable via the public verification portal.

---

## 📜 10. License & Credits

Developed with excellence for **Bano Qabil Rahim Yar Khan**, Punjab, Pakistan.  
Empowering youth through accessible, world-class technology education.
