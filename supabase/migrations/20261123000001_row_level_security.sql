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
