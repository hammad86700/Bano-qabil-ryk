// ==============================================================================
// BANO QABIL RAHIM YAR KHAN - DATABASE & APPLICATION TYPES
// ==============================================================================

export type UserRole =
  | 'super_admin'
  | 'institute_admin'
  | 'admission_officer'
  | 'accountant'
  | 'teacher'
  | 'student'
  | 'guest';

export type ApplicationStatus =
  | 'Draft'
  | 'Submitted'
  | 'Under Review'
  | 'Documents Required'
  | 'Documents Verified'
  | 'Eligible'
  | 'Test Scheduled'
  | 'Test Completed'
  | 'Interview Scheduled'
  | 'Selected'
  | 'Waitlisted'
  | 'Rejected'
  | 'Enrollment Pending'
  | 'Enrolled'
  | 'Withdrawn';

export type StudentStatus = 'Active' | 'Inactive' | 'Graduated' | 'Suspended' | 'Withdrawn';
export type BatchStatus = 'Upcoming' | 'Ongoing' | 'Completed' | 'Cancelled';
export type PaymentStatus = 'Unpaid' | 'Pending_Verification' | 'Paid' | 'Partially_Paid' | 'Refunded' | 'Waived';
export type AttendanceStatus = 'Present' | 'Absent' | 'Late' | 'Excused';

export interface Profile {
  id: string;
  email: string;
  full_name: string;
  father_name?: string;
  cnic_number?: string;
  phone_number?: string;
  whatsapp_number?: string;
  gender?: 'Male' | 'Female' | 'Other';
  date_of_birth?: string;
  address?: string;
  city?: string;
  tehsil?: string;
  district?: string;
  province?: string;
  avatar_url?: string;
  is_active: boolean;
  created_at: string;
  updated_at?: string;
}

export interface UserRoleRecord {
  id: string;
  user_id: string;
  role: UserRole;
  assigned_by?: string;
  created_at: string;
}

export interface Campus {
  id: string;
  name: string;
  code: string;
  address: string;
  city: string;
  phone?: string;
  email?: string;
  in_charge_name?: string;
  is_active: boolean;
  created_at: string;
}

export interface CourseCategory {
  id: string;
  name: string;
  slug: string;
  description?: string;
  icon_name?: string;
  display_order: number;
  is_active: boolean;
}

export interface CourseModule {
  id: string;
  course_id: string;
  module_number: number;
  title: string;
  description?: string;
  duration_weeks: number;
  learning_outcomes: string[];
}

export interface Course {
  id: string;
  category_id?: string;
  category_name?: string;
  name: string;
  slug: string;
  short_description: string;
  detailed_description: string;
  image_url?: string;
  duration: string;
  weekly_hours: string;
  total_modules: number;
  level: string;
  required_qualification: string;
  prerequisites: string;
  required_equipment: string;
  available_seats: number;
  campus_id?: string;
  is_published: boolean;
  is_admission_open: boolean;
  status: 'active' | 'archived' | 'upcoming';
  created_at: string;
  updated_at?: string;
  modules?: CourseModule[];
}

export interface AdmissionSession {
  id: string;
  name: string;
  code: string;
  start_date: string;
  end_date: string;
  test_date?: string;
  interview_start_date?: string;
  classes_start_date?: string;
  is_open: boolean;
  description?: string;
}

export interface ApplicationDocument {
  id: string;
  application_id: string;
  document_type: string;
  file_name: string;
  file_url: string;
  file_size_bytes?: number;
  mime_type?: string;
  is_verified: boolean;
  verified_by?: string;
  verified_at?: string;
  notes?: string;
  created_at: string;
}

export interface ApplicationStatusHistory {
  id: string;
  application_id: string;
  previous_status?: string;
  new_status: string;
  changed_by?: string;
  reason_note?: string;
  created_at: string;
}

export interface Application {
  id: string;
  reference_number: string;
  user_id?: string;
  session_id?: string;
  full_name: string;
  father_name: string;
  date_of_birth: string;
  gender: 'Male' | 'Female' | 'Other';
  cnic_number: string;
  form_b_number?: string;
  nationality: string;
  profile_photo_url?: string;
  email: string;
  mobile_number: string;
  whatsapp_number: string;
  current_address: string;
  city: string;
  tehsil: string;
  district: string;
  province: string;
  highest_qualification: string;
  institute_name: string;
  passing_year: number;
  total_marks?: number;
  obtained_marks?: number;
  percentage?: number;
  current_education_status: string;
  guardian_name: string;
  guardian_relationship: string;
  guardian_contact: string;
  first_preference_course_id: string;
  first_preference_course_name?: string;
  second_preference_course_id?: string;
  second_preference_course_name?: string;
  preferred_campus_id?: string;
  preferred_timing: 'Morning' | 'Afternoon' | 'Evening' | 'Weekend';
  status: ApplicationStatus;
  assigned_officer_id?: string;
  staff_notes?: string;
  created_at: string;
  updated_at?: string;
  documents?: ApplicationDocument[];
  history?: ApplicationStatusHistory[];
}

export interface Teacher {
  id: string;
  profile_id: string;
  profile_name?: string;
  teacher_code: string;
  specialization: string;
  highest_degree?: string;
  bio?: string;
  is_active: boolean;
}

export interface Batch {
  id: string;
  name: string;
  batch_code: string;
  course_id: string;
  course_name?: string;
  teacher_id?: string;
  teacher_name?: string;
  campus_id?: string;
  campus_name?: string;
  start_date: string;
  end_date?: string;
  class_days: string[];
  class_timings: string;
  max_students: number;
  enrolled_count?: number;
  status: BatchStatus;
  created_at: string;
}

export interface Student {
  id: string;
  profile_id: string;
  application_id?: string;
  student_id: string;
  full_name: string;
  father_name?: string;
  email: string;
  phone_number?: string;
  current_course_id?: string;
  current_course_name?: string;
  current_batch_id?: string;
  current_batch_name?: string;
  campus_id?: string;
  enrollment_date: string;
  status: StudentStatus;
  attendance_percentage: number;
  created_at: string;
}

export interface ClassSession {
  id: string;
  batch_id: string;
  session_date: string;
  topic: string;
  teacher_id?: string;
  room_number?: string;
  is_cancelled: boolean;
  cancellation_reason?: string;
}

export interface AttendanceRecord {
  id: string;
  class_session_id: string;
  student_id: string;
  student_name?: string;
  status: AttendanceStatus;
  remarks?: string;
  recorded_by?: string;
  recorded_at: string;
}

export interface StudyMaterial {
  id: string;
  course_id: string;
  batch_id?: string;
  title: string;
  description?: string;
  resource_type: 'PDF' | 'Document' | 'Presentation' | 'Image' | 'Link' | 'Video';
  file_url: string;
  file_size_bytes?: number;
  uploaded_by?: string;
  created_at: string;
}

export interface Assignment {
  id: string;
  batch_id: string;
  title: string;
  description: string;
  attachment_url?: string;
  due_date: string;
  total_marks: number;
  created_by?: string;
  created_at: string;
}

export interface AssignmentSubmission {
  id: string;
  assignment_id: string;
  student_id: string;
  submission_url: string;
  submission_notes?: string;
  submitted_at: string;
  obtained_marks?: number;
  teacher_feedback?: string;
  graded_by?: string;
  graded_at?: string;
  status: 'Submitted' | 'Late' | 'Graded' | 'Resubmission_Requested';
}

export interface Examination {
  id: string;
  batch_id: string;
  title: string;
  exam_type: 'Midterm' | 'Final' | 'Quiz' | 'Practical';
  exam_date: string;
  duration_minutes: number;
  total_marks: number;
  passing_marks: number;
  is_published: boolean;
}

export interface ExaminationResult {
  id: string;
  examination_id: string;
  student_id: string;
  student_name?: string;
  obtained_marks: number;
  percentage: number;
  grade: string;
  is_passed: boolean;
  remarks?: string;
  published_at?: string;
}

export interface FeePolicy {
  id: string;
  course_id?: string;
  policy_name: string;
  fee_type: 'Free' | 'Refundable_Security_Deposit' | 'Tuition_Fee' | 'Admission_Processing';
  amount: number;
  is_refundable: boolean;
  refund_terms?: string;
  description?: string;
  is_active: boolean;
}

export interface Payment {
  id: string;
  receipt_number: string;
  student_id?: string;
  student_name?: string;
  application_id?: string;
  amount: number;
  payment_method: 'Cash' | 'Bank_Transfer' | 'JazzCash' | 'EasyPaisa' | 'Other';
  bank_name?: string;
  transaction_reference?: string;
  payment_proof_url?: string;
  payment_date: string;
  status: PaymentStatus;
  verified_by?: string;
  verified_at?: string;
  accountant_notes?: string;
  created_at: string;
}

export interface Certificate {
  id: string;
  certificate_number: string;
  verification_code: string;
  student_id: string;
  student_name: string;
  father_name: string;
  course_id: string;
  course_name: string;
  batch_id?: string;
  issue_date: string;
  grade: string;
  is_revoked: boolean;
  revocation_reason?: string;
  certificate_pdf_url?: string;
}

export interface Announcement {
  id: string;
  title: string;
  slug: string;
  category: 'Admission' | 'Courses' | 'Exams' | 'Classes' | 'General_Update' | 'Event';
  content: string;
  target_audience: 'All' | 'Students' | 'Teachers' | 'Public';
  is_pinned: boolean;
  is_published: boolean;
  published_at: string;
}

export interface FAQ {
  id: string;
  category: string;
  question: string;
  answer: string;
  display_order: number;
  is_published: boolean;
}

export interface ChatbotKnowledge {
  id: string;
  topic: string;
  keywords: string[];
  answer: string;
  category: string;
  is_active: boolean;
}

export interface NotificationItem {
  id: string;
  user_id: string;
  title: string;
  message: string;
  notification_type: string;
  link?: string;
  is_read: boolean;
  created_at: string;
}

export interface AuditLog {
  id: string;
  user_email?: string;
  action: string;
  entity_table: string;
  entity_id?: string;
  old_data?: Record<string, unknown>;
  new_data?: Record<string, unknown>;
  created_at: string;
}

export interface WebsiteContent {
  id: string;
  section_key: string;
  title?: string;
  subtitle?: string;
  body_content: Record<string, unknown>;
  status: 'draft' | 'published' | 'archived';
  updated_at: string;
}
