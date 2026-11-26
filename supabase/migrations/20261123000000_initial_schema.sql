-- ==============================================================================
-- BANO QABIL RAHIM YAR KHAN - MASTER DATABASE SCHEMA
-- PostgreSQL / Supabase Schema Definition (41 Tables + Triggers + Indexes)
-- ==============================================================================

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- ==============================================================================
-- 1. PROFILES & AUTHENTICATION ROLES
-- ==============================================================================

-- 1. profiles
CREATE TABLE IF NOT EXISTS public.profiles (
    id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    email TEXT NOT NULL UNIQUE,
    full_name TEXT NOT NULL,
    father_name TEXT,
    cnic_number TEXT,
    phone_number TEXT,
    whatsapp_number TEXT,
    gender TEXT CHECK (gender IN ('Male', 'Female', 'Other')),
    date_of_birth DATE,
    address TEXT,
    city TEXT DEFAULT 'Rahim Yar Khan',
    tehsil TEXT,
    district TEXT DEFAULT 'Rahim Yar Khan',
    province TEXT DEFAULT 'Punjab',
    avatar_url TEXT,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 2. user_roles
CREATE TABLE IF NOT EXISTS public.user_roles (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    role TEXT NOT NULL CHECK (role IN (
        'super_admin',
        'institute_admin',
        'admission_officer',
        'accountant',
        'teacher',
        'student'
    )),
    assigned_by UUID REFERENCES public.profiles(id),
    created_at TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE(user_id, role)
);

-- 3. role_permissions
CREATE TABLE IF NOT EXISTS public.role_permissions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    role TEXT NOT NULL,
    module TEXT NOT NULL,
    can_view BOOLEAN DEFAULT FALSE,
    can_create BOOLEAN DEFAULT FALSE,
    can_edit BOOLEAN DEFAULT FALSE,
    can_delete BOOLEAN DEFAULT FALSE,
    can_approve BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE(role, module)
);

-- ==============================================================================
-- 2. CAMPUSES & ACADEMIC CATALOG
-- ==============================================================================

-- 4. campuses
CREATE TABLE IF NOT EXISTS public.campuses (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    code TEXT NOT NULL UNIQUE,
    address TEXT NOT NULL,
    city TEXT NOT NULL DEFAULT 'Rahim Yar Khan',
    phone TEXT,
    email TEXT,
    in_charge_name TEXT,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 6. course_categories
CREATE TABLE IF NOT EXISTS public.course_categories (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL UNIQUE,
    slug TEXT NOT NULL UNIQUE,
    description TEXT,
    icon_name TEXT DEFAULT 'Code',
    display_order INT DEFAULT 0,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 5. courses
CREATE TABLE IF NOT EXISTS public.courses (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    category_id UUID REFERENCES public.course_categories(id) ON DELETE SET NULL,
    name TEXT NOT NULL,
    slug TEXT NOT NULL UNIQUE,
    short_description TEXT NOT NULL,
    detailed_description TEXT NOT NULL,
    image_url TEXT,
    duration TEXT NOT NULL, -- e.g. '3 Months', '6 Months'
    weekly_hours TEXT DEFAULT '6 Hours / Week',
    total_modules INT DEFAULT 4,
    level TEXT CHECK (level IN ('Beginner', 'Intermediate', 'Advanced', 'All Levels', 'Beginner to Intermediate')) DEFAULT 'Beginner',
    required_qualification TEXT DEFAULT 'Matriculation / Intermediate or equivalent',
    prerequisites TEXT DEFAULT 'Basic computer literacy and enthusiasm to learn',
    required_equipment TEXT DEFAULT 'Laptop or access to a computer lab',
    available_seats INT DEFAULT 40,
    campus_id UUID REFERENCES public.campuses(id) ON DELETE SET NULL,
    is_published BOOLEAN DEFAULT TRUE,
    is_admission_open BOOLEAN DEFAULT TRUE,
    status TEXT CHECK (status IN ('active', 'archived', 'upcoming')) DEFAULT 'active',
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 7. course_modules
CREATE TABLE IF NOT EXISTS public.course_modules (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    course_id UUID NOT NULL REFERENCES public.courses(id) ON DELETE CASCADE,
    title TEXT NOT NULL,
    module_number INT NOT NULL,
    description TEXT,
    duration_weeks INT DEFAULT 2,
    learning_outcomes TEXT[] DEFAULT '{}',
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ==============================================================================
-- 3. ADMISSION SESSIONS & APPLICATIONS
-- ==============================================================================

-- 8. admission_sessions
CREATE TABLE IF NOT EXISTS public.admission_sessions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL, -- e.g. 'Session 2026 - Batch 1'
    code TEXT NOT NULL UNIQUE, -- e.g. 'BQ-RYK-2026-B1'
    start_date DATE NOT NULL,
    end_date DATE NOT NULL,
    test_date DATE,
    interview_start_date DATE,
    classes_start_date DATE,
    is_open BOOLEAN DEFAULT TRUE,
    description TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 9. applications
CREATE TABLE IF NOT EXISTS public.applications (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    reference_number TEXT NOT NULL UNIQUE, -- e.g. BQ-RYK-2026-00001
    user_id UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
    session_id UUID REFERENCES public.admission_sessions(id) ON DELETE SET NULL,
    
    -- Step 1: Personal Information
    full_name TEXT NOT NULL,
    father_name TEXT NOT NULL,
    date_of_birth DATE NOT NULL,
    gender TEXT NOT NULL CHECK (gender IN ('Male', 'Female', 'Other')),
    cnic_number TEXT NOT NULL,
    form_b_number TEXT,
    nationality TEXT DEFAULT 'Pakistani',
    profile_photo_url TEXT,
    
    -- Step 2: Contact Information
    email TEXT NOT NULL,
    mobile_number TEXT NOT NULL,
    whatsapp_number TEXT NOT NULL,
    current_address TEXT NOT NULL,
    city TEXT NOT NULL DEFAULT 'Rahim Yar Khan',
    tehsil TEXT NOT NULL,
    district TEXT NOT NULL DEFAULT 'Rahim Yar Khan',
    province TEXT NOT NULL DEFAULT 'Punjab',
    
    -- Step 3: Education
    highest_qualification TEXT NOT NULL,
    institute_name TEXT NOT NULL,
    passing_year INT NOT NULL,
    total_marks NUMERIC(7,2),
    obtained_marks NUMERIC(7,2),
    percentage NUMERIC(5,2),
    current_education_status TEXT DEFAULT 'Completed',
    
    -- Step 4: Guardian Information
    guardian_name TEXT NOT NULL,
    guardian_relationship TEXT NOT NULL,
    guardian_contact TEXT NOT NULL,
    
    -- Step 5: Preferences
    first_preference_course_id UUID NOT NULL REFERENCES public.courses(id),
    second_preference_course_id UUID REFERENCES public.courses(id),
    preferred_campus_id UUID REFERENCES public.campuses(id),
    preferred_timing TEXT CHECK (preferred_timing IN ('Morning', 'Afternoon', 'Evening', 'Weekend')),
    
    -- Status & Workflow
    status TEXT NOT NULL CHECK (status IN (
        'Draft',
        'Submitted',
        'Under Review',
        'Documents Required',
        'Documents Verified',
        'Eligible',
        'Test Scheduled',
        'Test Completed',
        'Interview Scheduled',
        'Selected',
        'Waitlisted',
        'Rejected',
        'Enrollment Pending',
        'Enrolled',
        'Withdrawn'
    )) DEFAULT 'Submitted',
    
    assigned_officer_id UUID REFERENCES public.profiles(id),
    staff_notes TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 10. application_documents
CREATE TABLE IF NOT EXISTS public.application_documents (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    application_id UUID NOT NULL REFERENCES public.applications(id) ON DELETE CASCADE,
    document_type TEXT NOT NULL CHECK (document_type IN (
        'CNIC_Front',
        'CNIC_Back',
        'Form_B',
        'Educational_Certificate',
        'Recent_Photograph',
        'Domicile',
        'Other'
    )),
    file_name TEXT NOT NULL,
    file_url TEXT NOT NULL,
    file_size_bytes BIGINT,
    mime_type TEXT,
    is_verified BOOLEAN DEFAULT FALSE,
    verified_by UUID REFERENCES public.profiles(id),
    verified_at TIMESTAMPTZ,
    notes TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 11. application_status_history
CREATE TABLE IF NOT EXISTS public.application_status_history (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    application_id UUID NOT NULL REFERENCES public.applications(id) ON DELETE CASCADE,
    previous_status TEXT,
    new_status TEXT NOT NULL,
    changed_by UUID REFERENCES public.profiles(id),
    reason_note TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ==============================================================================
-- 4. ADMISSION TESTS & INTERVIEWS
-- ==============================================================================

-- 12. admission_tests
CREATE TABLE IF NOT EXISTS public.admission_tests (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title TEXT NOT NULL,
    session_id UUID REFERENCES public.admission_sessions(id) ON DELETE SET NULL,
    course_id UUID REFERENCES public.courses(id) ON DELETE SET NULL,
    duration_minutes INT DEFAULT 45,
    total_marks INT DEFAULT 50,
    passing_marks INT DEFAULT 25,
    is_active BOOLEAN DEFAULT TRUE,
    scheduled_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 13. test_questions
CREATE TABLE IF NOT EXISTS public.test_questions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    test_id UUID NOT NULL REFERENCES public.admission_tests(id) ON DELETE CASCADE,
    question_text TEXT NOT NULL,
    question_type TEXT CHECK (question_type IN ('mcq', 'descriptive')) DEFAULT 'mcq',
    options JSONB, -- e.g. [{"key": "A", "val": "Hyper Text Markup Language"}, ...]
    correct_answer TEXT NOT NULL,
    marks INT DEFAULT 1,
    display_order INT DEFAULT 0
);

-- 14. test_attempts
CREATE TABLE IF NOT EXISTS public.test_attempts (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    test_id UUID NOT NULL REFERENCES public.admission_tests(id) ON DELETE CASCADE,
    application_id UUID NOT NULL REFERENCES public.applications(id) ON DELETE CASCADE,
    answers JSONB DEFAULT '{}',
    obtained_marks NUMERIC(5,2),
    is_passed BOOLEAN,
    started_at TIMESTAMPTZ DEFAULT NOW(),
    submitted_at TIMESTAMPTZ,
    evaluated_by UUID REFERENCES public.profiles(id),
    feedback TEXT
);

-- 15. interviews
CREATE TABLE IF NOT EXISTS public.interviews (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    application_id UUID NOT NULL REFERENCES public.applications(id) ON DELETE CASCADE,
    interviewer_id UUID REFERENCES public.profiles(id),
    scheduled_time TIMESTAMPTZ NOT NULL,
    room_or_link TEXT,
    status TEXT CHECK (status IN ('Scheduled', 'Completed', 'Absent', 'Cancelled')) DEFAULT 'Scheduled',
    marks INT,
    remarks TEXT,
    recommendation TEXT CHECK (recommendation IN ('Select', 'Waitlist', 'Reject')),
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ==============================================================================
-- 5. STUDENTS, TEACHERS, BATCHES & CLASSES
-- ==============================================================================

-- 19. teachers
CREATE TABLE IF NOT EXISTS public.teachers (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    profile_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE UNIQUE,
    teacher_code TEXT NOT NULL UNIQUE,
    specialization TEXT NOT NULL,
    highest_degree TEXT,
    bio TEXT,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 17. batches
CREATE TABLE IF NOT EXISTS public.batches (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL, -- e.g. 'WD-RYK-2026-Batch-01'
    batch_code TEXT NOT NULL UNIQUE,
    course_id UUID NOT NULL REFERENCES public.courses(id) ON DELETE CASCADE,
    teacher_id UUID REFERENCES public.teachers(id) ON DELETE SET NULL,
    campus_id UUID REFERENCES public.campuses(id) ON DELETE SET NULL,
    start_date DATE NOT NULL,
    end_date DATE,
    class_days TEXT[] DEFAULT '{"Monday", "Wednesday", "Friday"}',
    class_timings TEXT DEFAULT '04:00 PM - 06:00 PM',
    max_students INT DEFAULT 40,
    status TEXT CHECK (status IN ('Upcoming', 'Ongoing', 'Completed', 'Cancelled')) DEFAULT 'Upcoming',
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 16. students
CREATE TABLE IF NOT EXISTS public.students (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    profile_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE UNIQUE,
    application_id UUID REFERENCES public.applications(id) ON DELETE SET NULL UNIQUE,
    student_id TEXT NOT NULL UNIQUE, -- e.g. BQ-ST-2026-001
    current_course_id UUID REFERENCES public.courses(id) ON DELETE SET NULL,
    current_batch_id UUID REFERENCES public.batches(id) ON DELETE SET NULL,
    campus_id UUID REFERENCES public.campuses(id) ON DELETE SET NULL,
    enrollment_date DATE DEFAULT CURRENT_DATE,
    status TEXT CHECK (status IN ('Active', 'Inactive', 'Graduated', 'Suspended', 'Withdrawn')) DEFAULT 'Active',
    attendance_percentage NUMERIC(5,2) DEFAULT 100.0,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 18. batch_enrollments
CREATE TABLE IF NOT EXISTS public.batch_enrollments (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    batch_id UUID NOT NULL REFERENCES public.batches(id) ON DELETE CASCADE,
    student_id UUID NOT NULL REFERENCES public.students(id) ON DELETE CASCADE,
    enrolled_at TIMESTAMPTZ DEFAULT NOW(),
    status TEXT CHECK (status IN ('Enrolled', 'Transferred', 'Dropped', 'Completed')) DEFAULT 'Enrolled',
    UNIQUE(batch_id, student_id)
);

-- 20. class_sessions
CREATE TABLE IF NOT EXISTS public.class_sessions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    batch_id UUID NOT NULL REFERENCES public.batches(id) ON DELETE CASCADE,
    session_date DATE NOT NULL,
    topic TEXT NOT NULL,
    teacher_id UUID REFERENCES public.teachers(id) ON DELETE SET NULL,
    room_number TEXT,
    is_cancelled BOOLEAN DEFAULT FALSE,
    cancellation_reason TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE(batch_id, session_date)
);

-- 21. attendance_records
CREATE TABLE IF NOT EXISTS public.attendance_records (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    class_session_id UUID NOT NULL REFERENCES public.class_sessions(id) ON DELETE CASCADE,
    student_id UUID NOT NULL REFERENCES public.students(id) ON DELETE CASCADE,
    status TEXT CHECK (status IN ('Present', 'Absent', 'Late', 'Excused')) DEFAULT 'Present',
    remarks TEXT,
    recorded_by UUID REFERENCES public.profiles(id),
    recorded_at TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE(class_session_id, student_id)
);

-- ==============================================================================
-- 6. STUDY MATERIALS & ASSIGNMENTS
-- ==============================================================================

-- 22. study_materials
CREATE TABLE IF NOT EXISTS public.study_materials (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    course_id UUID NOT NULL REFERENCES public.courses(id) ON DELETE CASCADE,
    batch_id UUID REFERENCES public.batches(id) ON DELETE SET NULL,
    title TEXT NOT NULL,
    description TEXT,
    resource_type TEXT CHECK (resource_type IN ('PDF', 'Document', 'Presentation', 'Image', 'Link', 'Video')),
    file_url TEXT NOT NULL,
    file_size_bytes BIGINT,
    uploaded_by UUID REFERENCES public.profiles(id),
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 23. assignments
CREATE TABLE IF NOT EXISTS public.assignments (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    batch_id UUID NOT NULL REFERENCES public.batches(id) ON DELETE CASCADE,
    title TEXT NOT NULL,
    description TEXT NOT NULL,
    attachment_url TEXT,
    due_date TIMESTAMPTZ NOT NULL,
    total_marks INT DEFAULT 100,
    created_by UUID REFERENCES public.profiles(id),
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 24. assignment_submissions
CREATE TABLE IF NOT EXISTS public.assignment_submissions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    assignment_id UUID NOT NULL REFERENCES public.assignments(id) ON DELETE CASCADE,
    student_id UUID NOT NULL REFERENCES public.students(id) ON DELETE CASCADE,
    submission_url TEXT NOT NULL,
    submission_notes TEXT,
    submitted_at TIMESTAMPTZ DEFAULT NOW(),
    obtained_marks NUMERIC(5,2),
    teacher_feedback TEXT,
    graded_by UUID REFERENCES public.profiles(id),
    graded_at TIMESTAMPTZ,
    status TEXT CHECK (status IN ('Submitted', 'Late', 'Graded', 'Resubmission_Requested')) DEFAULT 'Submitted',
    UNIQUE(assignment_id, student_id)
);

-- ==============================================================================
-- 7. EXAMINATIONS & RESULTS
-- ==============================================================================

-- 25. examinations
CREATE TABLE IF NOT EXISTS public.examinations (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    batch_id UUID NOT NULL REFERENCES public.batches(id) ON DELETE CASCADE,
    title TEXT NOT NULL, -- e.g. Midterm / Final Examination
    exam_type TEXT CHECK (exam_type IN ('Midterm', 'Final', 'Quiz', 'Practical')) DEFAULT 'Final',
    exam_date DATE NOT NULL,
    duration_minutes INT DEFAULT 60,
    total_marks INT NOT NULL DEFAULT 100,
    passing_marks INT NOT NULL DEFAULT 50,
    is_published BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 26. examination_questions
CREATE TABLE IF NOT EXISTS public.examination_questions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    examination_id UUID NOT NULL REFERENCES public.examinations(id) ON DELETE CASCADE,
    question_text TEXT NOT NULL,
    question_type TEXT CHECK (question_type IN ('mcq', 'code', 'descriptive')) DEFAULT 'mcq',
    options JSONB,
    correct_answer TEXT,
    marks INT DEFAULT 2,
    order_index INT DEFAULT 0
);

-- 27. examination_results
CREATE TABLE IF NOT EXISTS public.examination_results (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    examination_id UUID NOT NULL REFERENCES public.examinations(id) ON DELETE CASCADE,
    student_id UUID NOT NULL REFERENCES public.students(id) ON DELETE CASCADE,
    obtained_marks NUMERIC(5,2) NOT NULL,
    percentage NUMERIC(5,2),
    grade TEXT,
    is_passed BOOLEAN DEFAULT TRUE,
    remarks TEXT,
    evaluated_by UUID REFERENCES public.profiles(id),
    published_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE(examination_id, student_id)
);

-- ==============================================================================
-- 8. FINANCIAL MANAGEMENT (FEES & DEPOSITS)
-- ==============================================================================

-- 28. fee_policies
CREATE TABLE IF NOT EXISTS public.fee_policies (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    course_id UUID REFERENCES public.courses(id) ON DELETE CASCADE,
    policy_name TEXT NOT NULL,
    fee_type TEXT CHECK (fee_type IN ('Free', 'Refundable_Security_Deposit', 'Tuition_Fee', 'Admission_Processing')),
    amount NUMERIC(10,2) DEFAULT 0.00,
    is_refundable BOOLEAN DEFAULT FALSE,
    refund_terms TEXT,
    description TEXT,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 29. payments
CREATE TABLE IF NOT EXISTS public.payments (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    receipt_number TEXT NOT NULL UNIQUE,
    student_id UUID REFERENCES public.students(id) ON DELETE SET NULL,
    application_id UUID REFERENCES public.applications(id) ON DELETE SET NULL,
    fee_policy_id UUID REFERENCES public.fee_policies(id),
    amount NUMERIC(10,2) NOT NULL,
    payment_method TEXT CHECK (payment_method IN ('Cash', 'Bank_Transfer', 'JazzCash', 'EasyPaisa', 'Other')),
    bank_name TEXT,
    transaction_reference TEXT,
    payment_proof_url TEXT,
    payment_date DATE NOT NULL DEFAULT CURRENT_DATE,
    status TEXT CHECK (status IN ('Unpaid', 'Pending_Verification', 'Paid', 'Partially_Paid', 'Refunded', 'Waived')) DEFAULT 'Pending_Verification',
    verified_by UUID REFERENCES public.profiles(id),
    verified_at TIMESTAMPTZ,
    accountant_notes TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 30. refunds
CREATE TABLE IF NOT EXISTS public.refunds (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    payment_id UUID NOT NULL REFERENCES public.payments(id) ON DELETE CASCADE,
    student_id UUID NOT NULL REFERENCES public.students(id) ON DELETE CASCADE,
    amount NUMERIC(10,2) NOT NULL,
    reason TEXT NOT NULL,
    status TEXT CHECK (status IN ('Requested', 'Approved', 'Processed', 'Rejected')) DEFAULT 'Requested',
    processed_by UUID REFERENCES public.profiles(id),
    processed_at TIMESTAMPTZ,
    refund_transaction_ref TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ==============================================================================
-- 9. CERTIFICATES
-- ==============================================================================

-- 31. certificates
CREATE TABLE IF NOT EXISTS public.certificates (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    certificate_number TEXT NOT NULL UNIQUE, -- e.g. BQ-RYK-CERT-2026-0001
    verification_code TEXT NOT NULL UNIQUE, -- e.g. 84B9A72C
    student_id UUID NOT NULL REFERENCES public.students(id) ON DELETE CASCADE,
    course_id UUID NOT NULL REFERENCES public.courses(id) ON DELETE CASCADE,
    batch_id UUID REFERENCES public.batches(id) ON DELETE SET NULL,
    issue_date DATE NOT NULL DEFAULT CURRENT_DATE,
    grade TEXT DEFAULT 'A',
    is_revoked BOOLEAN DEFAULT FALSE,
    revocation_reason TEXT,
    issued_by UUID REFERENCES public.profiles(id),
    certificate_pdf_url TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- ==============================================================================
-- 10. CONTENT, ANNOUNCEMENTS, FAQS & CHATBOT
-- ==============================================================================

-- 32. announcements
CREATE TABLE IF NOT EXISTS public.announcements (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title TEXT NOT NULL,
    slug TEXT NOT NULL UNIQUE,
    category TEXT CHECK (category IN (
        'Admission',
        'Courses',
        'Exams',
        'Classes',
        'General_Update',
        'Event'
    )) DEFAULT 'General_Update',
    content TEXT NOT NULL,
    target_audience TEXT CHECK (target_audience IN ('All', 'Students', 'Teachers', 'Public')) DEFAULT 'All',
    is_pinned BOOLEAN DEFAULT FALSE,
    is_published BOOLEAN DEFAULT TRUE,
    published_at TIMESTAMPTZ DEFAULT NOW(),
    created_by UUID REFERENCES public.profiles(id),
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 33. faqs
CREATE TABLE IF NOT EXISTS public.faqs (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    category TEXT NOT NULL CHECK (category IN (
        'Admissions',
        'Courses',
        'Eligibility',
        'Applications',
        'Tests',
        'Fees and deposits',
        'Classes',
        'Attendance',
        'Certificates',
        'Technical Support'
    )),
    question TEXT NOT NULL,
    answer TEXT NOT NULL,
    display_order INT DEFAULT 0,
    is_published BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 34. chatbot_knowledge
CREATE TABLE IF NOT EXISTS public.chatbot_knowledge (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    topic TEXT NOT NULL,
    keywords TEXT[] NOT NULL DEFAULT '{}',
    answer TEXT NOT NULL,
    category TEXT DEFAULT 'general',
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 35. chatbot_conversations
CREATE TABLE IF NOT EXISTS public.chatbot_conversations (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    session_id TEXT NOT NULL,
    user_id UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    last_message_at TIMESTAMPTZ DEFAULT NOW()
);

-- 36. chatbot_messages
CREATE TABLE IF NOT EXISTS public.chatbot_messages (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    conversation_id UUID NOT NULL REFERENCES public.chatbot_conversations(id) ON DELETE CASCADE,
    sender TEXT CHECK (sender IN ('user', 'bot', 'system')) NOT NULL,
    content TEXT NOT NULL,
    matched_knowledge_id UUID REFERENCES public.chatbot_knowledge(id) ON DELETE SET NULL,
    is_helpful BOOLEAN,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ==============================================================================
-- 11. NOTIFICATIONS, TICKETS, CMS & SYSTEM
-- ==============================================================================

-- 37. notifications
CREATE TABLE IF NOT EXISTS public.notifications (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    title TEXT NOT NULL,
    message TEXT NOT NULL,
    notification_type TEXT NOT NULL, -- e.g. 'application_status', 'assignment', 'fee'
    link TEXT,
    is_read BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 38. support_tickets
CREATE TABLE IF NOT EXISTS public.support_tickets (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    ticket_number TEXT NOT NULL UNIQUE,
    user_id UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
    subject TEXT NOT NULL,
    description TEXT NOT NULL,
    category TEXT CHECK (category IN ('Admissions', 'Technical', 'Academic', 'Fee', 'Other')) DEFAULT 'General',
    status TEXT CHECK (status IN ('Open', 'In_Progress', 'Resolved', 'Closed')) DEFAULT 'Open',
    assigned_to UUID REFERENCES public.profiles(id),
    resolution_notes TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 39. website_content
CREATE TABLE IF NOT EXISTS public.website_content (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    section_key TEXT NOT NULL UNIQUE, -- e.g. 'hero_section', 'about_section', 'contact_info'
    title TEXT,
    subtitle TEXT,
    body_content JSONB NOT NULL,
    status TEXT CHECK (status IN ('draft', 'published', 'archived')) DEFAULT 'published',
    updated_by UUID REFERENCES public.profiles(id),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 40. audit_logs
CREATE TABLE IF NOT EXISTS public.audit_logs (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
    user_email TEXT,
    action TEXT NOT NULL, -- e.g. 'APPLICATION_STATUS_UPDATED', 'COURSE_CREATED'
    entity_table TEXT NOT NULL,
    entity_id TEXT,
    old_data JSONB,
    new_data JSONB,
    ip_address TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 41. system_settings
CREATE TABLE IF NOT EXISTS public.system_settings (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    setting_key TEXT NOT NULL UNIQUE,
    setting_value JSONB NOT NULL,
    description TEXT,
    updated_by UUID REFERENCES public.profiles(id),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- ==============================================================================
-- INDEXES FOR MAXIMUM QUERY PERFORMANCE
-- ==============================================================================

CREATE INDEX IF NOT EXISTS idx_applications_ref ON public.applications(reference_number);
CREATE INDEX IF NOT EXISTS idx_applications_status ON public.applications(status);
CREATE INDEX IF NOT EXISTS idx_applications_course ON public.applications(first_preference_course_id);
CREATE INDEX IF NOT EXISTS idx_applications_session ON public.applications(session_id);
CREATE INDEX IF NOT EXISTS idx_students_student_id ON public.students(student_id);
CREATE INDEX IF NOT EXISTS idx_students_course ON public.students(current_course_id);
CREATE INDEX IF NOT EXISTS idx_students_batch ON public.students(current_batch_id);
CREATE INDEX IF NOT EXISTS idx_batches_course ON public.batches(course_id);
CREATE INDEX IF NOT EXISTS idx_batches_teacher ON public.batches(teacher_id);
CREATE INDEX IF NOT EXISTS idx_attendance_session ON public.attendance_records(class_session_id);
CREATE INDEX IF NOT EXISTS idx_attendance_student ON public.attendance_records(student_id);
CREATE INDEX IF NOT EXISTS idx_assignments_batch ON public.assignments(batch_id);
CREATE INDEX IF NOT EXISTS idx_submissions_assignment ON public.assignment_submissions(assignment_id);
CREATE INDEX IF NOT EXISTS idx_certificates_num ON public.certificates(certificate_number);
CREATE INDEX IF NOT EXISTS idx_certificates_verify ON public.certificates(verification_code);
CREATE INDEX IF NOT EXISTS idx_notifications_user ON public.notifications(user_id, is_read);
CREATE INDEX IF NOT EXISTS idx_audit_table ON public.audit_logs(entity_table, created_at);

-- ==============================================================================
-- UPDATED_AT TRIGGER FUNCTION
-- ==============================================================================

CREATE OR REPLACE FUNCTION public.handle_updated_at()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Attach trigger to relevant tables
DROP TRIGGER IF EXISTS trg_profiles_updated_at ON public.profiles;
CREATE TRIGGER trg_profiles_updated_at BEFORE UPDATE ON public.profiles FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

DROP TRIGGER IF EXISTS trg_courses_updated_at ON public.courses;
CREATE TRIGGER trg_courses_updated_at BEFORE UPDATE ON public.courses FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

DROP TRIGGER IF EXISTS trg_applications_updated_at ON public.applications;
CREATE TRIGGER trg_applications_updated_at BEFORE UPDATE ON public.applications FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

DROP TRIGGER IF EXISTS trg_students_updated_at ON public.students;
CREATE TRIGGER trg_students_updated_at BEFORE UPDATE ON public.students FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

DROP TRIGGER IF EXISTS trg_batches_updated_at ON public.batches;
CREATE TRIGGER trg_batches_updated_at BEFORE UPDATE ON public.batches FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

DROP TRIGGER IF EXISTS trg_certificates_updated_at ON public.certificates;
CREATE TRIGGER trg_certificates_updated_at BEFORE UPDATE ON public.certificates FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();
