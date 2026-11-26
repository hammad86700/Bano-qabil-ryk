-- ==============================================================================
-- BANO QABIL RAHIM YAR KHAN - COMPLETE ONE-CLICK SUPABASE SETUP SCRIPT
-- Copy this ENTIRE file into Supabase Dashboard -> SQL Editor and click 'RUN'.
-- ==============================================================================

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


-- ==============================================================================
-- SECTION 2: ROW LEVEL SECURITY (RLS)
-- ==============================================================================

-- ==============================================================================
-- BANO QABIL RAHIM YAR KHAN - ROW LEVEL SECURITY (RLS) POLICIES
-- ==============================================================================

-- 1. Helper function to check current user roles
CREATE OR REPLACE FUNCTION public.current_user_has_role(required_role TEXT)
RETURNS BOOLEAN AS $$
BEGIN
    RETURN EXISTS (
        SELECT 1 FROM public.user_roles
        WHERE user_id = auth.uid() AND role = required_role
    );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE OR REPLACE FUNCTION public.is_staff()
RETURNS BOOLEAN AS $$
BEGIN
    RETURN EXISTS (
        SELECT 1 FROM public.user_roles
        WHERE user_id = auth.uid() AND role IN ('super_admin', 'institute_admin', 'admission_officer', 'accountant')
    );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Enable RLS on all primary tables
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_roles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.campuses ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.course_categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.courses ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.course_modules ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.admission_sessions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.applications ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.application_documents ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.application_status_history ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.students ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.teachers ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.batches ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.batch_enrollments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.class_sessions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.attendance_records ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.study_materials ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.assignments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.assignment_submissions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.examinations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.examination_results ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.fee_policies ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.payments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.refunds ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.certificates ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.announcements ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.faqs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.chatbot_knowledge ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.chatbot_conversations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.chatbot_messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.notifications ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.website_content ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.audit_logs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.system_settings ENABLE ROW LEVEL SECURITY;

-- -----------------------------------------------------------------------------
-- PUBLIC READ POLICIES (For website visitors)
-- -----------------------------------------------------------------------------
CREATE POLICY "Public read active campuses" ON public.campuses FOR SELECT USING (is_active = TRUE);
CREATE POLICY "Public read active categories" ON public.course_categories FOR SELECT USING (is_active = TRUE);
CREATE POLICY "Public read published courses" ON public.courses FOR SELECT USING (is_published = TRUE);
CREATE POLICY "Public read course modules" ON public.course_modules FOR SELECT USING (TRUE);
CREATE POLICY "Public read admission sessions" ON public.admission_sessions FOR SELECT USING (is_open = TRUE);
CREATE POLICY "Public read announcements" ON public.announcements FOR SELECT USING (is_published = TRUE);
CREATE POLICY "Public read faqs" ON public.faqs FOR SELECT USING (is_published = TRUE);
CREATE POLICY "Public read chatbot knowledge" ON public.chatbot_knowledge FOR SELECT USING (is_active = TRUE);
CREATE POLICY "Public read website content" ON public.website_content FOR SELECT USING (status = 'published');
CREATE POLICY "Public verify certificates" ON public.certificates FOR SELECT USING (is_revoked = FALSE);
CREATE POLICY "Public read fee policies" ON public.fee_policies FOR SELECT USING (is_active = TRUE);

-- -----------------------------------------------------------------------------
-- APPLICATION POLICIES
-- -----------------------------------------------------------------------------
-- Anyone (authenticated or guest applying) can submit an application
CREATE POLICY "Anyone can submit application" ON public.applications FOR INSERT WITH CHECK (TRUE);

-- Students can read their own application via user_id
CREATE POLICY "Users read own application" ON public.applications FOR SELECT
USING (auth.uid() = user_id OR public.is_staff());

-- Staff can manage applications
CREATE POLICY "Staff manage applications" ON public.applications FOR ALL
USING (public.is_staff());

-- Application documents policy
CREATE POLICY "Anyone can insert docs on application" ON public.application_documents FOR INSERT WITH CHECK (TRUE);
CREATE POLICY "Staff manage application documents" ON public.application_documents FOR ALL USING (public.is_staff());

-- -----------------------------------------------------------------------------
-- PROFILE POLICIES
-- -----------------------------------------------------------------------------
CREATE POLICY "Users view and edit own profile" ON public.profiles FOR ALL
USING (auth.uid() = id);

CREATE POLICY "Staff view all profiles" ON public.profiles FOR SELECT
USING (public.is_staff());

-- -----------------------------------------------------------------------------
-- STUDENT & TEACHER ACADEMIC POLICIES
-- -----------------------------------------------------------------------------
-- Students can read their student record
CREATE POLICY "Students read own record" ON public.students FOR SELECT
USING (profile_id = auth.uid() OR public.is_staff());

-- Students read their batch, materials, assignments
CREATE POLICY "Students read study materials" ON public.study_materials FOR SELECT
USING (auth.uid() IS NOT NULL);

CREATE POLICY "Students read assignments" ON public.assignments FOR SELECT
USING (auth.uid() IS NOT NULL);

CREATE POLICY "Students submit assignments" ON public.assignment_submissions FOR ALL
USING (
    student_id IN (SELECT id FROM public.students WHERE profile_id = auth.uid())
    OR public.current_user_has_role('teacher')
    OR public.is_staff()
);

-- Attendance policies
CREATE POLICY "Teachers mark attendance" ON public.attendance_records FOR ALL
USING (
    public.current_user_has_role('teacher')
    OR public.is_staff()
);

CREATE POLICY "Students view own attendance" ON public.attendance_records FOR SELECT
USING (
    student_id IN (SELECT id FROM public.students WHERE profile_id = auth.uid())
    OR public.current_user_has_role('teacher')
    OR public.is_staff()
);

-- Results policies
CREATE POLICY "Students view published results" ON public.examination_results FOR SELECT
USING (
    student_id IN (SELECT id FROM public.students WHERE profile_id = auth.uid())
    OR public.current_user_has_role('teacher')
    OR public.is_staff()
);

-- Notifications
CREATE POLICY "Users manage own notifications" ON public.notifications FOR ALL
USING (user_id = auth.uid());

-- Chatbot conversations
CREATE POLICY "Anyone manage chatbot conversations" ON public.chatbot_conversations FOR ALL USING (TRUE);
CREATE POLICY "Anyone insert chatbot messages" ON public.chatbot_messages FOR ALL USING (TRUE);

-- -----------------------------------------------------------------------------
-- SUPER ADMIN & STAFF FULL OVERRIDE
-- -----------------------------------------------------------------------------
CREATE POLICY "Super admin full access" ON public.system_settings FOR ALL
USING (public.current_user_has_role('super_admin'));

CREATE POLICY "Staff view audit logs" ON public.audit_logs FOR SELECT
USING (public.current_user_has_role('super_admin') OR public.current_user_has_role('institute_admin'));


-- ==============================================================================
-- SECTION 3: SEED DATA & INITIAL KNOWLEDGE
-- ==============================================================================

-- Update check constraint on courses in case table was already created
DO $$ 
BEGIN
    IF EXISTS (
        SELECT 1 FROM pg_constraint WHERE conname = 'courses_level_check'
    ) THEN
        ALTER TABLE public.courses DROP CONSTRAINT courses_level_check;
        ALTER TABLE public.courses ADD CONSTRAINT courses_level_check CHECK (level IN ('Beginner', 'Intermediate', 'Advanced', 'All Levels', 'Beginner to Intermediate'));
    END IF;
END $$;

-- ==============================================================================
-- BANO QABIL RAHIM YAR KHAN - SEED DATA
-- Authentic initial data tailored for Rahim Yar Khan, Punjab, Pakistan
-- ==============================================================================

-- 1. Campuses
INSERT INTO public.campuses (id, name, code, address, city, phone, email, in_charge_name, is_active)
VALUES
('a1b2c3d4-0001-4000-8000-000000000001', 'Main Campus - Rahim Yar Khan', 'BQ-RYK-MAIN', 'Railway Road, Near Model Town, Rahim Yar Khan', 'Rahim Yar Khan', '+92 68 5871234', 'ryk.main@banoqabil.pk', 'Engr. Muhammad Tariq', TRUE),
('a1b2c3d4-0002-4000-8000-000000000002', 'City Tech Center - Khanpur Road', 'BQ-RYK-CITY', 'Khanpur Road, Opposite Govt Degree College, Rahim Yar Khan', 'Rahim Yar Khan', '+92 68 5885678', 'city.ryk@banoqabil.pk', 'Prof. Rashid Mehmood', TRUE),
('a1b2c3d4-0003-4000-8000-000000000003', 'Sadiqabad Sub-Campus', 'BQ-SDK-01', 'Allama Iqbal Road, Near Tehsil Complex, Sadiqabad', 'Sadiqabad', '+92 68 5741999', 'sadiqabad@banoqabil.pk', 'Mr. Asif Farooq', TRUE)
ON CONFLICT (code) DO NOTHING;

-- 2. Course Categories
INSERT INTO public.course_categories (id, name, slug, description, icon_name, display_order)
VALUES
('b1b2c3d4-0001-4000-8000-000000000001', 'Web & Software Development', 'web-development', 'Modern web architecture, frontend and backend development', 'Code', 1),
('b1b2c3d4-0002-4000-8000-000000000002', 'Artificial Intelligence & Data', 'ai-and-data', 'Machine learning, Python programming and intelligent systems', 'Cpu', 2),
('b1b2c3d4-0003-4000-8000-000000000003', 'Creative Design & Multimedia', 'creative-design', 'Graphic design, UI/UX, brand identity and digital art', 'Palette', 3),
('b1b2c3d4-0004-4000-8000-000000000004', 'Cyber Security & Networking', 'cyber-security', 'Defensive security, ethical hacking, and network infrastructure', 'ShieldCheck', 4),
('b1b2c3d4-0005-4000-8000-000000000005', 'Mobile App Development', 'mobile-apps', 'Cross-platform native mobile applications with Flutter and React Native', 'Smartphone', 5),
('b1b2c3d4-0006-4000-8000-000000000006', 'Digital Marketing & Freelancing', 'marketing-freelancing', 'SEO, social media marketing, content creation and Upwork/Fiverr mastery', 'TrendingUp', 6)
ON CONFLICT (slug) DO NOTHING;

-- 3. Courses
INSERT INTO public.courses (
    id, category_id, name, slug, short_description, detailed_description,
    image_url, duration, weekly_hours, total_modules, level,
    required_qualification, prerequisites, required_equipment, available_seats,
    campus_id, is_published, is_admission_open, status
)
VALUES
(
    'c1b2c3d4-0001-4000-8000-000000000001',
    'b1b2c3d4-0001-4000-8000-000000000001',
    'Full Stack Web Development (MERN)',
    'full-stack-web-development',
    'Master modern web engineering using React, Node.js, Express, and PostgreSQL/MongoDB.',
    'This intensive, hands-on program trains students in building responsive frontend user experiences and scalable server-side APIs. Designed specifically to take learners from core HTML5/CSS3 and modern TypeScript to production-ready enterprise full-stack development.',
    'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=800&q=80',
    '4 Months',
    '6 Hours / Week',
    6,
    'Beginner',
    'Matriculation or Intermediate (FA/FSc/ICS/I.Com)',
    'Basic operating system and browser navigation skills',
    'Personal laptop with at least 8GB RAM, or access to campus lab',
    45,
    'a1b2c3d4-0001-4000-8000-000000000001',
    TRUE,
    TRUE,
    'active'
),
(
    'c1b2c3d4-0002-4000-8000-000000000002',
    'b1b2c3d4-0002-4000-8000-000000000002',
    'Python & Applied Artificial Intelligence',
    'python-and-ai',
    'Learn core Python, data manipulation, automation, and foundational Generative AI integration.',
    'Equipping the youth of Rahim Yar Khan with future-proof AI skills. Covers Python fundamentals, object-oriented programming, data structures, REST API interaction, and prompt engineering with modern LLMs.',
    'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=800&q=80',
    '3 Months',
    '6 Hours / Week',
    5,
    'All Levels',
    'Intermediate (FSc Pre-Engineering/ICS preferred)',
    'Logical thinking and basic math comprehension',
    'Laptop with core i5 processor or equivalent',
    40,
    'a1b2c3d4-0001-4000-8000-000000000001',
    TRUE,
    TRUE,
    'active'
),
(
    'c1b2c3d4-0003-4000-8000-000000000003',
    'b1b2c3d4-0003-4000-8000-000000000003',
    'Graphic Designing & UI/UX Design',
    'graphic-designing-ui-ux',
    'Master Adobe Photoshop, Illustrator, and Figma to design logos, social kits, and web interfaces.',
    'A career-defining design course focusing on visual storytelling, color theory, typography, branding identities, and modern app UI/UX prototyping ready for international freelancing marketplaces.',
    'https://images.unsplash.com/photo-1626785774573-4b799315345d?auto=format&fit=crop&w=800&q=80',
    '3 Months',
    '6 Hours / Week',
    4,
    'Beginner',
    'Matriculation or above',
    'Aesthetic sense and basic computer familiarity',
    'PC or Laptop with dedicated GPU or 8GB RAM',
    50,
    'a1b2c3d4-0002-4000-8000-000000000002',
    TRUE,
    TRUE,
    'active'
),
(
    'c1b2c3d4-0004-4000-8000-000000000004',
    'b1b2c3d4-0005-4000-8000-000000000005',
    'Mobile Application Development (Flutter)',
    'mobile-app-flutter',
    'Build high performance cross-platform iOS and Android apps using Google Flutter & Dart.',
    'From Dart programming language essentials to state management with Riverpod/Bloc, REST API integrations, and deploying production builds to Google Play Store.',
    'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=800&q=80',
    '4 Months',
    '6 Hours / Week',
    6,
    'Intermediate',
    'Intermediate or Graduation in CS/IT',
    'Familiarity with any programming language',
    'Laptop with 16GB RAM recommended for Android Studio',
    35,
    'a1b2c3d4-0001-4000-8000-000000000001',
    TRUE,
    TRUE,
    'active'
),
(
    'c1b2c3d4-0005-4000-8000-000000000005',
    'b1b2c3d4-0004-4000-8000-000000000004',
    'Cyber Security & Ethical Hacking',
    'cyber-security-ethical-hacking',
    'Fundamentals of network security, Linux administration, vulnerability assessment, and defensive practices.',
    'Protect digital assets in an interconnected world. Learn security principles, ethical penetration testing concepts, Wireshark packet inspection, and web application security auditing.',
    'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=800&q=80',
    '3 Months',
    '6 Hours / Week',
    5,
    'Intermediate',
    'Intermediate (ICS) or DAE/BSc',
    'Knowledge of basic networking (IP addresses, ports, routers)',
    'Laptop with VT-x virtualization support',
    30,
    'a1b2c3d4-0002-4000-8000-000000000002',
    TRUE,
    TRUE,
    'active'
),
(
    'c1b2c3d4-0006-4000-8000-000000000006',
    'b1b2c3d4-0006-4000-8000-000000000006',
    'Digital Marketing, SEO & E-Commerce Freelancing',
    'digital-marketing-seo-freelancing',
    'Grow businesses online, master Meta & Google ads, search engine ranking, and freelance platforms.',
    'Learn practical digital strategies to generate revenue: Social media marketing, Google Ads campaigns, on-page and off-page SEO, client acquisition on Upwork, Fiverr, and building digital service agencies in RYK.',
    'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80',
    '3 Months',
    '4 Hours / Week',
    4,
    'All Levels',
    'Matriculation or above',
    'Good written English comprehension',
    'Laptop or desktop computer with internet access',
    60,
    'a1b2c3d4-0003-4000-8000-000000000003',
    TRUE,
    TRUE,
    'active'
)
ON CONFLICT (slug) DO NOTHING;

-- 4. Admission Session
INSERT INTO public.admission_sessions (
    id, name, code, start_date, end_date, test_date, interview_start_date, classes_start_date, is_open, description
)
VALUES (
    'd1b2c3d4-0001-4000-8000-000000000001',
    'Bano Qabil RYK - Youth Cohort 2026 (Batch 1)',
    'BQ-RYK-2026-B1',
    CURRENT_DATE - INTERVAL '15 days',
    CURRENT_DATE + INTERVAL '45 days',
    CURRENT_DATE + INTERVAL '50 days',
    CURRENT_DATE + INTERVAL '55 days',
    CURRENT_DATE + INTERVAL '65 days',
    TRUE,
    'Official admission session for the youth of District Rahim Yar Khan and adjoining tehsils (Sadiqabad, Khanpur, Liaquatpur).'
)
ON CONFLICT (code) DO NOTHING;

-- 5. Course Modules Sample (For Web Development)
INSERT INTO public.course_modules (course_id, module_number, title, description, duration_weeks, learning_outcomes)
VALUES
('c1b2c3d4-0001-4000-8000-000000000001', 1, 'Web Foundations & Modern HTML/CSS', 'Semantic markup, accessible responsive layouts, CSS Flexbox and Grid', 2, ARRAY['Build accessible responsive multi-page web templates', 'Master CSS layout mechanics without frameworks']),
('c1b2c3d4-0001-4000-8000-000000000001', 2, 'JavaScript & TypeScript Essentials', 'ES6+ standards, asynchronous JavaScript, DOM manipulation, TypeScript types', 3, ARRAY['Write modular typed JavaScript code', 'Fetch external APIs asynchronously']),
('c1b2c3d4-0001-4000-8000-000000000001', 3, 'React & Component Architecture', 'React hooks, state management, routing, component lifecycles', 3, ARRAY['Build single-page web applications with React', 'Manage client-side state smoothly']),
('c1b2c3d4-0001-4000-8000-000000000001', 4, 'Backend API Engineering with Node & Express', 'RESTful architecture, middleware, JWT authentication, error handling', 3, ARRAY['Design secure REST endpoints', 'Implement token-based auth']),
('c1b2c3d4-0001-4000-8000-000000000001', 5, 'Databases & Supabase / PostgreSQL', 'Relational data modeling, SQL queries, Row Level Security, Storage', 2, ARRAY['Design relational PostgreSQL schemas', 'Implement secure database access rules']),
('c1b2c3d4-0001-4000-8000-000000000001', 6, 'Capstone Project & Freelancing Deployment', 'Complete full-stack deployment on Vercel, client freelancing proposal creation', 3, ARRAY['Deploy production applications', 'Win first freelancing gig'])
ON CONFLICT DO NOTHING;

-- 6. Fee Policy
INSERT INTO public.fee_policies (id, course_id, policy_name, fee_type, amount, is_refundable, refund_terms, description, is_active)
VALUES
('e1b2c3d4-0001-4000-8000-000000000001', 'c1b2c3d4-0001-4000-8000-000000000001', '100% Free Merit Scholarship', 'Free', 0.00, FALSE, 'Free course for eligible youth qualifying the admission aptitude test.', 'Bano Qabil community welfare education initiative in Rahim Yar Khan.', TRUE)
ON CONFLICT DO NOTHING;

-- 7. Announcements
INSERT INTO public.announcements (title, slug, category, content, target_audience, is_pinned, is_published)
VALUES
(
    'Admissions Open for Batch 1 (2026) in Rahim Yar Khan',
    'admissions-open-batch-1-2026',
    'Admission',
    'Alkhidmat Foundation Bano Qabil Rahim Yar Khan proudly announces the launch of Free IT Courses for boys and girls of Rahim Yar Khan, Sadiqabad, Khanpur, and Liaquatpur. Submit your online application before the deadline to reserve your entry test slot.',
    'All',
    TRUE,
    TRUE
),
(
    'Aptitude Test Pattern & Preparation Guidelines',
    'aptitude-test-pattern-guidelines',
    'Admission',
    'The Bano Qabil Rahim Yar Khan entrance test will consist of Basic English Comprehension (20%), Basic Mathematics & Logic (30%), General Knowledge (20%), and Computer Fundamentals (30%). Sample test papers will be available on the student portal.',
    'All',
    FALSE,
    TRUE
),
(
    'Orientation Ceremony & Lab Inauguration Announced',
    'orientation-ceremony-lab-inauguration',
    'General_Update',
    'Our newly equipped high-speed computer labs at Main Campus Railway Road are fully ready for the incoming cohort with dedicated high-speed optical fiber connectivity and power backup.',
    'Public',
    FALSE,
    TRUE
)
ON CONFLICT (slug) DO NOTHING;

-- 8. FAQs
INSERT INTO public.faqs (category, question, answer, display_order, is_published)
VALUES
('Admissions', 'Are these IT courses really 100% free?', 'Yes! Bano Qabil is a youth empowerment initiative offering 100% free IT scholarships to candidates who clear the entry test and interview process.', 1, TRUE),
('Admissions', 'Who is eligible to apply for Bano Qabil Rahim Yar Khan?', 'Any resident of District Rahim Yar Khan (including Sadiqabad, Khanpur, and Liaquatpur) who has passed Matriculation, Intermediate, or higher degree is eligible to apply.', 2, TRUE),
('Eligibility', 'Is there any age limit to apply?', 'The typical age group is 15 to 35 years old, designed for school/college students, university graduates, and ambitious youth eager to learn digital skills.', 3, TRUE),
('Applications', 'Can I apply for more than one course?', 'In the application form, you can select your 1st Preferred Course and an optional 2nd Preferred Course. Based on test merit and seat availability, you will be considered accordingly.', 4, TRUE),
('Classes', 'Are classes physical or online?', 'Bano Qabil Rahim Yar Khan offers hands-on physical classes in fully equipped campus labs to ensure real practical guidance, along with supporting digital lecture materials.', 5, TRUE),
('Classes', 'Are separate batches arranged for female students?', 'Yes, Bano Qabil provides comfortable, secure, and dedicated timing/batches for female students mentored by qualified instructors.', 6, TRUE),
('Certificates', 'Will I receive a verified certificate after course completion?', 'Yes. Upon maintaining minimum 80% attendance, completing all projects, and passing the final assessment, you will be awarded an official verified certificate with a unique QR code.', 7, TRUE),
('Technical Support', 'What if I do not own a personal laptop?', 'While having your own laptop allows practicing at home, all registered students have dedicated access to the campus computer labs during and after scheduled class sessions.', 8, TRUE)
ON CONFLICT DO NOTHING;

-- 9. Chatbot Knowledge
INSERT INTO public.chatbot_knowledge (topic, keywords, answer, category, is_active)
VALUES
(
    'Introduction',
    ARRAY['what is bano qabil', 'about bano qabil', 'who are you', 'institute', 'intro', 'overview'],
    'Bano Qabil Rahim Yar Khan is a youth empowerment program offering 100% free, high-demand IT courses to equip boys and girls of District Rahim Yar Khan with digital and freelancing skills.',
    'general',
    TRUE
),
(
    'Admission Process',
    ARRAY['how to apply', 'admission process', 'apply online', 'steps to apply', 'registration'],
    'Applying is simple: 1. Fill out the online registration form on this portal. 2. Choose your preferred course. 3. Download your application receipt. 4. Attend the aptitude test on your scheduled date. 5. Clear the interview and get enrolled!',
    'admissions',
    TRUE
),
(
    'Courses Offered',
    ARRAY['available courses', 'what courses', 'list of courses', 'it courses', 'subjects'],
    'Current courses in Rahim Yar Khan include: 1. Full Stack Web Development (MERN), 2. Python & Applied AI, 3. Graphic Designing & UI/UX, 4. Flutter Mobile App Development, 5. Cyber Security, 6. Digital Marketing & SEO Freelancing.',
    'courses',
    TRUE
),
(
    'Campuses in RYK',
    ARRAY['campus location', 'where is campus', 'address', 'ryk campus', 'location', 'center'],
    'Our campuses are located at: 1. Main Campus: Railway Road, Near Model Town, Rahim Yar Khan. 2. City Tech Center: Khanpur Road, Opposite Govt Degree College. 3. Sadiqabad Sub-Campus: Allama Iqbal Road.',
    'contact',
    TRUE
),
(
    'Fee Structure',
    ARRAY['fees', 'how much fee', 'cost', 'free or paid', 'price', 'deposit'],
    'All courses at Bano Qabil Rahim Yar Khan are 100% free of tuition fees under our community empowerment program. Selection is purely on merit through the entrance aptitude test.',
    'fees',
    TRUE
),
(
    'Eligibility Criteria',
    ARRAY['eligibility', 'qualification', 'who can join', 'matric', 'inter', 'criteria'],
    'Anyone from District Rahim Yar Khan with minimum Matriculation or Intermediate education who possesses basic computer familiarity and an eagerness to build a tech career is eligible.',
    'eligibility',
    TRUE
),
(
    'Class Timings',
    ARRAY['timings', 'class schedule', 'morning evening', 'days', 'hours'],
    'Classes are held 3 days a week (Monday, Wednesday, Friday OR Tuesday, Thursday, Saturday) in flexible Morning, Afternoon, and Evening slots. Dedicated slots are maintained for female students.',
    'classes',
    TRUE
),
(
    'Contact Information',
    ARRAY['contact', 'phone number', 'email', 'whatsapp', 'helpline', 'office'],
    'You can reach Bano Qabil Rahim Yar Khan at: Phone: +92 68 5871234, WhatsApp: +92 300 1234567, Email: info@banoqabil-ryk.pk. Office hours are Mon-Sat 9:00 AM to 6:00 PM.',
    'contact',
    TRUE
)
ON CONFLICT DO NOTHING;

-- 10. Website Content
INSERT INTO public.website_content (section_key, title, subtitle, body_content, status)
VALUES
(
    'hero_section',
    'Empowering Rahim Yar Khan Through Digital Skills',
    'Transforming the youth of Southern Punjab into globally competitive software engineers, AI developers, creative designers, and digital entrepreneurs.',
    '{"cta_primary": "Explore IT Courses", "cta_secondary": "Apply for Admission", "highlight_tag": "Bano Qabil Rahim Yar Khan 2026"}'::jsonb,
    'published'
),
(
    'about_section',
    'Dedicated to Youth Empowerment and Tech Education',
    'Bridging the digital divide in District Rahim Yar Khan',
    '{"mission": "To provide world-class, accessible, and practical IT education to every deserving student in Rahim Yar Khan regardless of financial barriers.", "vision": "Establish Rahim Yar Khan as a premier technology hub that produces world-class remote freelancers, tech founders, and software professionals.", "values": ["Meritocracy", "Hands-on Practicality", "Youth Empowerment", "Ethical Integrity"]}'::jsonb,
    'published'
),
(
    'contact_info',
    'Connect With Bano Qabil Rahim Yar Khan',
    'We are here to guide your technology journey.',
    '{"address": "Railway Road, Near Model Town, Rahim Yar Khan, Punjab, Pakistan", "phone": "+92 68 5871234", "whatsapp": "+92 300 1234567", "email": "info@banoqabil-ryk.pk", "timings": "Monday - Saturday: 9:00 AM - 6:00 PM", "district": "Rahim Yar Khan", "tehsils": ["Rahim Yar Khan", "Sadiqabad", "Khanpur", "Liaquatpur"]}'::jsonb,
    'published'
)
ON CONFLICT (section_key) DO NOTHING;

