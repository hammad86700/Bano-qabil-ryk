// ==============================================================================
// BANO QABIL RAHIM YAR KHAN - MASTER DATA REPOSITORY SERVICE
// Hybrid Supabase Client + Synchronized Local State Provider
// ==============================================================================

import type {
  Campus,
  CourseCategory,
  Course,
  AdmissionSession,
  Application,
  Student,
  Teacher,
  Batch,
  AttendanceRecord,
  StudyMaterial,
  Assignment,
  AssignmentSubmission,
  Examination,
  ExaminationResult,
  FeePolicy,
  Payment,
  Certificate,
  Announcement,
  FAQ,
  ChatbotKnowledge,
  NotificationItem,
  AuditLog,
  WebsiteContent,
  ApplicationStatus,
} from '../types/database';

import {
  INITIAL_CAMPUSES,
  INITIAL_CATEGORIES,
  INITIAL_COURSES,
  INITIAL_SESSIONS,
  INITIAL_ANNOUNCEMENTS,
  INITIAL_FAQS,
  INITIAL_CHATBOT_KNOWLEDGE,
  INITIAL_WEBSITE_CONTENT,
  INITIAL_TEACHERS,
  INITIAL_BATCHES,
  INITIAL_STUDENTS,
  INITIAL_APPLICATIONS,
  INITIAL_CERTIFICATES,
  INITIAL_PAYMENTS,
  INITIAL_FEE_POLICIES,
  INITIAL_NOTIFICATIONS,
} from './initialData';

// Local storage key for persistence across browser refreshes
const STORAGE_KEY = 'bq_ryk_db_state_v1';

interface DatabaseState {
  campuses: Campus[];
  categories: CourseCategory[];
  courses: Course[];
  sessions: AdmissionSession[];
  applications: Application[];
  students: Student[];
  teachers: Teacher[];
  batches: Batch[];
  attendance: Record<string, AttendanceRecord[]>; // key: `${batchId}_${date}`
  materials: StudyMaterial[];
  assignments: Assignment[];
  submissions: AssignmentSubmission[];
  examinations: Examination[];
  results: ExaminationResult[];
  feePolicies: FeePolicy[];
  payments: Payment[];
  certificates: Certificate[];
  announcements: Announcement[];
  faqs: FAQ[];
  knowledge: ChatbotKnowledge[];
  websiteContent: Record<string, WebsiteContent>;
  notifications: NotificationItem[];
  auditLogs: AuditLog[];
}

const loadInitialState = (): DatabaseState => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      return JSON.parse(raw);
    }
  } catch {
    // ignore
  }

  return {
    campuses: INITIAL_CAMPUSES,
    categories: INITIAL_CATEGORIES,
    courses: INITIAL_COURSES,
    sessions: INITIAL_SESSIONS,
    applications: INITIAL_APPLICATIONS,
    students: INITIAL_STUDENTS,
    teachers: INITIAL_TEACHERS,
    batches: INITIAL_BATCHES,
    attendance: {
      'bat-01_2026-02-05': [
        {
          id: 'att-1',
          class_session_id: 'ses-1',
          student_id: 'std-01',
          student_name: 'Hamza Farooq',
          status: 'Present',
          recorded_at: '2026-02-05T09:30:00Z',
        },
      ],
    },
    materials: [
      {
        id: 'mat-01',
        course_id: 'crs-web-01',
        batch_id: 'bat-01',
        title: 'Full Stack Web Architecture & React Slides (PDF)',
        description: 'Comprehensive lecture slides covering Component lifecycles and modern ES6.',
        resource_type: 'PDF',
        file_url: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
        file_size_bytes: 1450000,
        uploaded_by: 'Engr. Zeeshan Ali',
        created_at: '2026-02-02T10:00:00Z',
      },
    ],
    assignments: [
      {
        id: 'asg-01',
        batch_id: 'bat-01',
        title: 'Build a Responsive Portfolio with Tailwind CSS',
        description: 'Create a semantic, mobile-first personal developer portfolio using React and Tailwind CSS.',
        due_date: '2026-03-01T23:59:59Z',
        total_marks: 50,
        created_by: 'Engr. Zeeshan Ali',
        created_at: '2026-02-10T12:00:00Z',
      },
    ],
    submissions: [
      {
        id: 'sub-01',
        assignment_id: 'asg-01',
        student_id: 'std-01',
        submission_url: 'https://github.com/hamza-farooq/portfolio',
        submission_notes: 'Implemented dark mode and responsive nav bar.',
        submitted_at: '2026-02-25T14:30:00Z',
        obtained_marks: 48,
        teacher_feedback: 'Outstanding component modularity and clean responsive layout.',
        graded_by: 'Engr. Zeeshan Ali',
        graded_at: '2026-02-26T10:00:00Z',
        status: 'Graded',
      },
    ],
    examinations: [
      {
        id: 'exam-01',
        batch_id: 'bat-01',
        title: 'Midterm Practical & Theoretical Assessment',
        exam_type: 'Midterm',
        exam_date: '2026-03-20',
        duration_minutes: 90,
        total_marks: 100,
        passing_marks: 50,
        is_published: true,
      },
    ],
    results: [
      {
        id: 'res-01',
        examination_id: 'exam-01',
        student_id: 'std-01',
        student_name: 'Hamza Farooq',
        obtained_marks: 92,
        percentage: 92,
        grade: 'A+',
        is_passed: true,
        remarks: 'Excellent practical code structure and SQL schema design.',
        published_at: '2026-03-22T10:00:00Z',
      },
    ],
    feePolicies: INITIAL_FEE_POLICIES,
    payments: INITIAL_PAYMENTS,
    certificates: INITIAL_CERTIFICATES,
    announcements: INITIAL_ANNOUNCEMENTS,
    faqs: INITIAL_FAQS,
    knowledge: INITIAL_CHATBOT_KNOWLEDGE,
    websiteContent: INITIAL_WEBSITE_CONTENT,
    notifications: INITIAL_NOTIFICATIONS,
    auditLogs: [
      {
        id: 'aud-01',
        user_email: 'superadmin@banoqabil.pk',
        action: 'SYSTEM_INITIALIZED',
        entity_table: 'system_settings',
        entity_id: 'initial',
        created_at: '2026-01-01T00:00:00Z',
      },
    ],
  };
};

let db: DatabaseState = loadInitialState();

const saveState = () => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(db));
  } catch {
    // quota exceeded or disabled
  }
};

// ==============================================================================
// PUBLIC & DATA ACCESS REPOSITORY
// ==============================================================================

export const dbService = {
  // Campuses
  getCampuses: async (): Promise<Campus[]> => {
    return db.campuses.filter((c) => c.is_active);
  },
  getAllCampuses: async (): Promise<Campus[]> => {
    return db.campuses;
  },
  saveCampus: async (campus: Partial<Campus>): Promise<Campus> => {
    if (campus.id) {
      db.campuses = db.campuses.map((c) => (c.id === campus.id ? { ...c, ...campus } : c));
    } else {
      const newCamp: Campus = {
        id: `camp-${Date.now()}`,
        name: campus.name || 'New Campus',
        code: campus.code || `BQ-RYK-${Math.floor(100 + Math.random() * 900)}`,
        address: campus.address || '',
        city: campus.city || 'Rahim Yar Khan',
        phone: campus.phone,
        email: campus.email,
        in_charge_name: campus.in_charge_name,
        is_active: campus.is_active ?? true,
        created_at: new Date().toISOString(),
      };
      db.campuses.push(newCamp);
    }
    saveState();
    return db.campuses.find((c) => c.id === campus.id) || db.campuses[db.campuses.length - 1];
  },

  // Course Categories
  getCategories: async (): Promise<CourseCategory[]> => {
    return db.categories.filter((c) => c.is_active).sort((a, b) => a.display_order - b.display_order);
  },
  getAllCategories: async (): Promise<CourseCategory[]> => {
    return db.categories;
  },
  saveCategory: async (category: Partial<CourseCategory>): Promise<CourseCategory> => {
    if (category.id) {
      db.categories = db.categories.map((c) => (c.id === category.id ? { ...c, ...category } : c));
    } else {
      const newCat: CourseCategory = {
        id: `cat-${Date.now()}`,
        name: category.name || 'New Category',
        slug: category.slug || (category.name || 'cat').toLowerCase().replace(/\s+/g, '-'),
        description: category.description,
        icon_name: category.icon_name || 'Code',
        display_order: db.categories.length + 1,
        is_active: true,
      };
      db.categories.push(newCat);
    }
    saveState();
    return db.categories.find((c) => c.id === category.id) || db.categories[db.categories.length - 1];
  },

  // Courses
  getCourses: async (publishedOnly = true): Promise<Course[]> => {
    if (publishedOnly) {
      return db.courses.filter((c) => c.is_published && c.status === 'active');
    }
    return db.courses;
  },
  getCourseBySlug: async (slug: string): Promise<Course | null> => {
    return db.courses.find((c) => c.slug === slug) || null;
  },
  getCourseById: async (id: string): Promise<Course | null> => {
    return db.courses.find((c) => c.id === id) || null;
  },
  saveCourse: async (course: Partial<Course>): Promise<Course> => {
    if (course.id) {
      db.courses = db.courses.map((c) => (c.id === course.id ? { ...c, ...course, updated_at: new Date().toISOString() } : c));
    } else {
      const newCourse: Course = {
        id: `crs-${Date.now()}`,
        category_id: course.category_id || db.categories[0]?.id,
        category_name: db.categories.find((cat) => cat.id === course.category_id)?.name || 'IT',
        name: course.name || 'New Course',
        slug: course.slug || (course.name || 'course').toLowerCase().replace(/[^a-z0-9]+/g, '-'),
        short_description: course.short_description || '',
        detailed_description: course.detailed_description || '',
        image_url:
          course.image_url ||
          'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=800&q=80',
        duration: course.duration || '3 Months',
        weekly_hours: course.weekly_hours || '6 Hours / Week',
        total_modules: course.total_modules || 4,
        level: course.level || 'Beginner',
        required_qualification: course.required_qualification || 'Matriculation or Intermediate',
        prerequisites: course.prerequisites || 'Basic computer literacy',
        required_equipment: course.required_equipment || 'Laptop or computer access',
        available_seats: course.available_seats || 40,
        campus_id: course.campus_id || db.campuses[0]?.id,
        is_published: course.is_published ?? true,
        is_admission_open: course.is_admission_open ?? true,
        status: course.status || 'active',
        created_at: new Date().toISOString(),
      };
      db.courses.push(newCourse);
    }
    saveState();
    return db.courses.find((c) => c.id === course.id) || db.courses[db.courses.length - 1];
  },
  deleteCourse: async (id: string): Promise<boolean> => {
    db.courses = db.courses.filter((c) => c.id !== id);
    saveState();
    return true;
  },

  // Admission Sessions
  getSessions: async (): Promise<AdmissionSession[]> => {
    return db.sessions;
  },
  getActiveSession: async (): Promise<AdmissionSession | null> => {
    return db.sessions.find((s) => s.is_open) || db.sessions[0] || null;
  },
  saveSession: async (session: Partial<AdmissionSession>): Promise<AdmissionSession> => {
    if (session.id) {
      db.sessions = db.sessions.map((s) => (s.id === session.id ? { ...s, ...session } : s));
    } else {
      const newSess: AdmissionSession = {
        id: `sess-${Date.now()}`,
        name: session.name || 'Bano Qabil RYK - New Cohort',
        code: session.code || `BQ-RYK-${new Date().getFullYear()}-B2`,
        start_date: session.start_date || new Date().toISOString().split('T')[0],
        end_date: session.end_date || new Date().toISOString().split('T')[0],
        is_open: session.is_open ?? true,
        description: session.description,
      };
      db.sessions.push(newSess);
    }
    saveState();
    return db.sessions.find((s) => s.id === session.id) || db.sessions[db.sessions.length - 1];
  },

  // Applications
  submitApplication: async (
    data: Omit<Application, 'id' | 'reference_number' | 'status' | 'created_at'>
  ): Promise<Application> => {
    // Generate authentic sequential reference number: BQ-RYK-2026-XXXXX
    const year = new Date().getFullYear();
    const count = db.applications.length + 1;
    const refNumber = `BQ-RYK-${year}-${String(count).padStart(5, '0')}`;

    const newApp: Application = {
      ...data,
      id: `app-${Date.now()}`,
      reference_number: refNumber,
      status: 'Submitted',
      created_at: new Date().toISOString(),
      history: [
        {
          id: `hist-${Date.now()}`,
          application_id: `app-${Date.now()}`,
          previous_status: undefined,
          new_status: 'Submitted',
          changed_by: 'Applicant Online',
          reason_note: 'Application successfully registered in portal.',
          created_at: new Date().toISOString(),
        },
      ],
    };

    db.applications.unshift(newApp);

    // Create notification for admissions office
    db.notifications.unshift({
      id: `notif-${Date.now()}`,
      user_id: 'staff',
      title: 'New Admission Application',
      message: `${newApp.full_name} applied for ${newApp.first_preference_course_name || 'IT Course'} (Ref: ${refNumber})`,
      notification_type: 'application_submitted',
      link: '/admin/applications',
      is_read: false,
      created_at: new Date().toISOString(),
    });

    saveState();
    return newApp;
  },

  trackApplication: async (
    referenceNumber: string,
    cnicOrPhone: string
  ): Promise<Application | null> => {
    const cleanRef = referenceNumber.trim().toUpperCase();
    const cleanAuth = cnicOrPhone.trim().replace(/[^0-9]/g, '');

    const found = db.applications.find((app) => {
      const matchRef = app.reference_number.toUpperCase() === cleanRef;
      const cleanAppCnic = app.cnic_number.replace(/[^0-9]/g, '');
      const cleanAppPhone = app.mobile_number.replace(/[^0-9]/g, '');
      const matchAuth = cleanAppCnic.includes(cleanAuth) || cleanAppPhone.includes(cleanAuth);
      return matchRef && matchAuth;
    });

    return found || null;
  },

  getApplications: async (): Promise<Application[]> => {
    return db.applications;
  },

  getApplicationById: async (id: string): Promise<Application | null> => {
    return db.applications.find((a) => a.id === id) || null;
  },

  updateApplicationStatus: async (
    applicationId: string,
    newStatus: ApplicationStatus,
    officerName = 'Admission Officer',
    note = ''
  ): Promise<Application | null> => {
    const app = db.applications.find((a) => a.id === applicationId);
    if (!app) return null;

    const previousStatus = app.status;
    app.status = newStatus;
    app.staff_notes = note ? `${app.staff_notes ? app.staff_notes + '\n' : ''}[${newStatus}]: ${note}` : app.staff_notes;
    app.updated_at = new Date().toISOString();

    if (!app.history) app.history = [];
    app.history.unshift({
      id: `hist-${Date.now()}`,
      application_id: app.id,
      previous_status: previousStatus,
      new_status: newStatus,
      changed_by: officerName,
      reason_note: note || `Status changed from ${previousStatus} to ${newStatus}`,
      created_at: new Date().toISOString(),
    });

    // If status became 'Enrolled', auto-create student record if not existing
    if (newStatus === 'Enrolled') {
      const existingStudent = db.students.find((s) => s.application_id === app.id);
      if (!existingStudent) {
        const studentId = `BQ-ST-${new Date().getFullYear()}-${String(db.students.length + 1).padStart(3, '0')}`;
        db.students.push({
          id: `std-${Date.now()}`,
          profile_id: `prof-${Date.now()}`,
          application_id: app.id,
          student_id: studentId,
          full_name: app.full_name,
          father_name: app.father_name,
          email: app.email,
          phone_number: app.mobile_number,
          current_course_id: app.first_preference_course_id,
          current_course_name: app.first_preference_course_name,
          campus_id: app.preferred_campus_id,
          enrollment_date: new Date().toISOString().split('T')[0],
          status: 'Active',
          attendance_percentage: 100,
          created_at: new Date().toISOString(),
        });
      }
    }

    saveState();
    return app;
  },

  // Students
  getStudents: async (): Promise<Student[]> => {
    return db.students;
  },
  getStudentById: async (id: string): Promise<Student | null> => {
    return db.students.find((s) => s.id === id) || null;
  },
  getStudentByEmail: async (email: string): Promise<Student | null> => {
    return db.students.find((s) => s.email.toLowerCase() === email.toLowerCase()) || null;
  },
  saveStudent: async (student: Partial<Student>): Promise<Student> => {
    if (student.id) {
      db.students = db.students.map((s) => (s.id === student.id ? { ...s, ...student } : s));
    }
    saveState();
    return db.students.find((s) => s.id === student.id) || db.students[0];
  },

  // Teachers
  getTeachers: async (): Promise<Teacher[]> => {
    return db.teachers;
  },
  saveTeacher: async (teacher: Partial<Teacher>): Promise<Teacher> => {
    if (teacher.id) {
      db.teachers = db.teachers.map((t) => (t.id === teacher.id ? { ...t, ...teacher } : t));
    } else {
      const newTch: Teacher = {
        id: `tch-${Date.now()}`,
        profile_id: `prof-tch-${Date.now()}`,
        profile_name: teacher.profile_name || 'New Instructor',
        teacher_code: teacher.teacher_code || `TCH-RYK-${String(db.teachers.length + 1).padStart(2, '0')}`,
        specialization: teacher.specialization || 'Software Engineering',
        highest_degree: teacher.highest_degree || 'BS Computer Science',
        bio: teacher.bio || '',
        is_active: true,
      };
      db.teachers.push(newTch);
    }
    saveState();
    return db.teachers.find((t) => t.id === teacher.id) || db.teachers[db.teachers.length - 1];
  },

  // Batches
  getBatches: async (): Promise<Batch[]> => {
    return db.batches;
  },
  getTeacherBatches: async (teacherId: string): Promise<Batch[]> => {
    return db.batches.filter((b) => b.teacher_id === teacherId);
  },
  saveBatch: async (batch: Partial<Batch>): Promise<Batch> => {
    if (batch.id) {
      db.batches = db.batches.map((b) => (b.id === batch.id ? { ...b, ...batch } : b));
    } else {
      const newBatch: Batch = {
        id: `bat-${Date.now()}`,
        name: batch.name || 'New Batch',
        batch_code: batch.batch_code || `BAT-RYK-${Date.now()}`,
        course_id: batch.course_id || db.courses[0]?.id,
        course_name: db.courses.find((c) => c.id === batch.course_id)?.name || 'Course',
        teacher_id: batch.teacher_id,
        teacher_name: db.teachers.find((t) => t.id === batch.teacher_id)?.profile_name,
        campus_id: batch.campus_id || db.campuses[0]?.id,
        campus_name: db.campuses.find((c) => c.id === batch.campus_id)?.name,
        start_date: batch.start_date || new Date().toISOString().split('T')[0],
        end_date: batch.end_date,
        class_days: batch.class_days || ['Monday', 'Wednesday', 'Friday'],
        class_timings: batch.class_timings || '09:00 AM - 11:00 AM',
        max_students: batch.max_students || 40,
        enrolled_count: 0,
        status: batch.status || 'Upcoming',
        created_at: new Date().toISOString(),
      };
      db.batches.push(newBatch);
    }
    saveState();
    return db.batches.find((b) => b.id === batch.id) || db.batches[db.batches.length - 1];
  },

  // Attendance
  getBatchAttendance: async (batchId: string, date: string): Promise<AttendanceRecord[]> => {
    const key = `${batchId}_${date}`;
    return db.attendance[key] || [];
  },
  saveBatchAttendance: async (
    batchId: string,
    date: string,
    records: AttendanceRecord[]
  ): Promise<boolean> => {
    const key = `${batchId}_${date}`;
    db.attendance[key] = records;
    saveState();
    return true;
  },

  // Study Materials
  getMaterials: async (courseId?: string, batchId?: string): Promise<StudyMaterial[]> => {
    return db.materials.filter((m) => {
      if (courseId && m.course_id !== courseId) return false;
      if (batchId && m.batch_id && m.batch_id !== batchId) return false;
      return true;
    });
  },
  saveMaterial: async (material: Partial<StudyMaterial>): Promise<StudyMaterial> => {
    const newMat: StudyMaterial = {
      id: `mat-${Date.now()}`,
      course_id: material.course_id || db.courses[0].id,
      batch_id: material.batch_id,
      title: material.title || 'Lecture Note',
      description: material.description || '',
      resource_type: material.resource_type || 'PDF',
      file_url: material.file_url || 'https://example.com/doc.pdf',
      file_size_bytes: material.file_size_bytes || 500000,
      uploaded_by: material.uploaded_by || 'Instructor',
      created_at: new Date().toISOString(),
    };
    db.materials.unshift(newMat);
    saveState();
    return newMat;
  },

  // Assignments & Submissions
  getAssignments: async (batchId?: string): Promise<Assignment[]> => {
    if (batchId) {
      return db.assignments.filter((a) => a.batch_id === batchId);
    }
    return db.assignments;
  },
  saveAssignment: async (assignment: Partial<Assignment>): Promise<Assignment> => {
    const newAsg: Assignment = {
      id: `asg-${Date.now()}`,
      batch_id: assignment.batch_id || db.batches[0]?.id,
      title: assignment.title || 'New Assignment',
      description: assignment.description || '',
      attachment_url: assignment.attachment_url,
      due_date: assignment.due_date || new Date(Date.now() + 7 * 86400000).toISOString(),
      total_marks: assignment.total_marks || 50,
      created_by: assignment.created_by || 'Instructor',
      created_at: new Date().toISOString(),
    };
    db.assignments.unshift(newAsg);
    saveState();
    return newAsg;
  },
  getSubmissions: async (assignmentId: string): Promise<AssignmentSubmission[]> => {
    return db.submissions.filter((s) => s.assignment_id === assignmentId);
  },
  submitAssignment: async (
    submission: Omit<AssignmentSubmission, 'id' | 'submitted_at' | 'status'>
  ): Promise<AssignmentSubmission> => {
    const newSub: AssignmentSubmission = {
      ...submission,
      id: `sub-${Date.now()}`,
      submitted_at: new Date().toISOString(),
      status: 'Submitted',
    };
    db.submissions.unshift(newSub);
    saveState();
    return newSub;
  },
  gradeSubmission: async (
    submissionId: string,
    marks: number,
    feedback: string,
    graderName: string
  ): Promise<boolean> => {
    const sub = db.submissions.find((s) => s.id === submissionId);
    if (!sub) return false;
    sub.obtained_marks = marks;
    sub.teacher_feedback = feedback;
    sub.graded_by = graderName;
    sub.graded_at = new Date().toISOString();
    sub.status = 'Graded';
    saveState();
    return true;
  },

  // Examinations & Results
  getExaminations: async (batchId?: string): Promise<Examination[]> => {
    if (batchId) {
      return db.examinations.filter((e) => e.batch_id === batchId);
    }
    return db.examinations;
  },
  saveExamination: async (exam: Partial<Examination>): Promise<Examination> => {
    const newExam: Examination = {
      id: `exam-${Date.now()}`,
      batch_id: exam.batch_id || db.batches[0]?.id,
      title: exam.title || 'Exam',
      exam_type: exam.exam_type || 'Final',
      exam_date: exam.exam_date || new Date().toISOString().split('T')[0],
      duration_minutes: exam.duration_minutes || 60,
      total_marks: exam.total_marks || 100,
      passing_marks: exam.passing_marks || 50,
      is_published: exam.is_published ?? false,
    };
    db.examinations.unshift(newExam);
    saveState();
    return newExam;
  },
  getResults: async (examinationId?: string, studentId?: string): Promise<ExaminationResult[]> => {
    return db.results.filter((r) => {
      if (examinationId && r.examination_id !== examinationId) return false;
      if (studentId && r.student_id !== studentId) return false;
      return true;
    });
  },
  publishResult: async (res: Omit<ExaminationResult, 'id'>): Promise<ExaminationResult> => {
    const newRes: ExaminationResult = {
      ...res,
      id: `res-${Date.now()}`,
      published_at: new Date().toISOString(),
    };
    db.results.push(newRes);
    saveState();
    return newRes;
  },

  // Certificates
  getCertificates: async (): Promise<Certificate[]> => {
    return db.certificates;
  },
  verifyCertificate: async (codeOrNumber: string): Promise<Certificate | null> => {
    const clean = codeOrNumber.trim().toUpperCase();
    return (
      db.certificates.find(
        (c) =>
          !c.is_revoked &&
          (c.verification_code.toUpperCase() === clean || c.certificate_number.toUpperCase() === clean)
      ) || null
    );
  },
  issueCertificate: async (cert: Omit<Certificate, 'id'>): Promise<Certificate> => {
    const newCert: Certificate = {
      ...cert,
      id: `cert-${Date.now()}`,
    };
    db.certificates.unshift(newCert);
    saveState();
    return newCert;
  },

  // Payments & Fees
  getPayments: async (): Promise<Payment[]> => {
    return db.payments;
  },
  getFeePolicies: async (): Promise<FeePolicy[]> => {
    return db.feePolicies;
  },
  savePayment: async (payment: Partial<Payment>): Promise<Payment> => {
    if (payment.id) {
      db.payments = db.payments.map((p) => (p.id === payment.id ? { ...p, ...payment } : p));
    } else {
      const newPay: Payment = {
        id: `pay-${Date.now()}`,
        receipt_number: `REC-RYK-${new Date().getFullYear()}-${String(db.payments.length + 1).padStart(3, '0')}`,
        student_id: payment.student_id,
        student_name: payment.student_name || 'Enrolled Student',
        amount: payment.amount || 0,
        payment_method: payment.payment_method || 'Cash',
        bank_name: payment.bank_name,
        transaction_reference: payment.transaction_reference,
        payment_date: payment.payment_date || new Date().toISOString().split('T')[0],
        status: payment.status || 'Paid',
        accountant_notes: payment.accountant_notes,
        created_at: new Date().toISOString(),
      };
      db.payments.unshift(newPay);
    }
    saveState();
    return db.payments.find((p) => p.id === payment.id) || db.payments[0];
  },

  // Announcements
  getAnnouncements: async (publishedOnly = true): Promise<Announcement[]> => {
    if (publishedOnly) {
      return db.announcements.filter((a) => a.is_published);
    }
    return db.announcements;
  },
  saveAnnouncement: async (announcement: Partial<Announcement>): Promise<Announcement> => {
    if (announcement.id) {
      db.announcements = db.announcements.map((a) =>
        a.id === announcement.id ? { ...a, ...announcement } : a
      );
    } else {
      const newAnn: Announcement = {
        id: `ann-${Date.now()}`,
        title: announcement.title || 'Announcement',
        slug:
          announcement.slug ||
          (announcement.title || 'ann').toLowerCase().replace(/[^a-z0-9]+/g, '-'),
        category: announcement.category || 'General_Update',
        content: announcement.content || '',
        target_audience: announcement.target_audience || 'All',
        is_pinned: announcement.is_pinned ?? false,
        is_published: announcement.is_published ?? true,
        published_at: new Date().toISOString(),
      };
      db.announcements.unshift(newAnn);
    }
    saveState();
    return db.announcements.find((a) => a.id === announcement.id) || db.announcements[0];
  },

  // FAQs
  getFAQs: async (category?: string): Promise<FAQ[]> => {
    let list = db.faqs.filter((f) => f.is_published);
    if (category && category !== 'All') {
      list = list.filter((f) => f.category === category);
    }
    return list.sort((a, b) => a.display_order - b.display_order);
  },
  getAllFAQs: async (): Promise<FAQ[]> => {
    return db.faqs;
  },
  saveFAQ: async (faq: Partial<FAQ>): Promise<FAQ> => {
    if (faq.id) {
      db.faqs = db.faqs.map((f) => (f.id === faq.id ? { ...f, ...faq } : f));
    } else {
      const newFAQ: FAQ = {
        id: `faq-${Date.now()}`,
        category: faq.category || 'Admissions',
        question: faq.question || 'FAQ Question',
        answer: faq.answer || 'FAQ Answer',
        display_order: db.faqs.length + 1,
        is_published: faq.is_published ?? true,
      };
      db.faqs.push(newFAQ);
    }
    saveState();
    return db.faqs.find((f) => f.id === faq.id) || db.faqs[db.faqs.length - 1];
  },

  // Chatbot Assistant Service
  getChatbotKnowledge: async (): Promise<ChatbotKnowledge[]> => {
    return db.knowledge.filter((k) => k.is_active);
  },
  saveChatbotKnowledge: async (item: Partial<ChatbotKnowledge>): Promise<ChatbotKnowledge> => {
    if (item.id) {
      db.knowledge = db.knowledge.map((k) => (k.id === item.id ? { ...k, ...item } : k));
    } else {
      const newKb: ChatbotKnowledge = {
        id: `kb-${Date.now()}`,
        topic: item.topic || 'New Topic',
        keywords: item.keywords || [],
        answer: item.answer || '',
        category: item.category || 'general',
        is_active: item.is_active ?? true,
      };
      db.knowledge.push(newKb);
    }
    saveState();
    return db.knowledge.find((k) => k.id === item.id) || db.knowledge[db.knowledge.length - 1];
  },

  queryChatbot: async (userMessage: string): Promise<{ answer: string; matchedTopic?: string }> => {
    const query = userMessage.toLowerCase().trim();

    // 1. Direct Course Query Matching
    const matchedCourse = db.courses.find(
      (c) =>
        query.includes(c.name.toLowerCase()) ||
        query.includes(c.slug.replace(/-/g, ' ')) ||
        (query.includes('react') && c.slug.includes('web')) ||
        (query.includes('python') && c.slug.includes('python')) ||
        (query.includes('flutter') && c.slug.includes('flutter')) ||
        (query.includes('design') && c.slug.includes('design'))
    );

    if (matchedCourse) {
      return {
        answer: `**${matchedCourse.name}**\n\n${matchedCourse.short_description}\n\n- **Duration:** ${matchedCourse.duration} (${matchedCourse.weekly_hours})\n- **Level:** ${matchedCourse.level}\n- **Eligibility:** ${matchedCourse.required_qualification}\n- **Fee:** 100% Free Merit Scholarship\n\nYou can apply for this course on our Admissions page!`,
        matchedTopic: matchedCourse.name,
      };
    }

    // 2. Chatbot Knowledge Keyword Matching
    let bestMatch: ChatbotKnowledge | null = null;
    let highestScore = 0;

    for (const item of db.knowledge) {
      if (!item.is_active) continue;
      let score = 0;
      for (const kw of item.keywords) {
        if (query.includes(kw.toLowerCase())) {
          score += 2;
        } else {
          const words = kw.toLowerCase().split(' ');
          for (const w of words) {
            if (w.length > 3 && query.includes(w)) {
              score += 1;
            }
          }
        }
      }
      if (score > highestScore) {
        highestScore = score;
        bestMatch = item;
      }
    }

    if (bestMatch && highestScore >= 2) {
      return { answer: bestMatch.answer, matchedTopic: bestMatch.topic };
    }

    // 3. FAQ Keyword Search Fallback
    const matchedFaq = db.faqs.find((f) => {
      const q = f.question.toLowerCase();
      return query.split(' ').some((word) => word.length > 4 && q.includes(word));
    });

    if (matchedFaq) {
      return { answer: matchedFaq.answer, matchedTopic: matchedFaq.question };
    }

    // 4. Courteous Fallback
    return {
      answer:
        "Thank you for contacting Bano Qabil Rahim Yar Khan. I can help you with course offerings, online admission steps, entry test schedules, campus locations in RYK, and eligibility criteria.\n\nFor personalized inquiries, you can also contact our admissions office at **+92 68 5871234** or WhatsApp **+92 300 1234567** (Railway Road Campus).",
      matchedTopic: 'Help Desk',
    };
  },

  // Website CMS
  getWebsiteContent: async (sectionKey: string): Promise<WebsiteContent | null> => {
    return db.websiteContent[sectionKey] || null;
  },
  getAllWebsiteContent: async (): Promise<Record<string, WebsiteContent>> => {
    return db.websiteContent;
  },
  saveWebsiteContent: async (sectionKey: string, content: Partial<WebsiteContent>): Promise<WebsiteContent> => {
    const existing = db.websiteContent[sectionKey] || {
      id: `cnt-${Date.now()}`,
      section_key: sectionKey,
      title: '',
      subtitle: '',
      body_content: {},
      status: 'published',
      updated_at: new Date().toISOString(),
    };

    db.websiteContent[sectionKey] = {
      ...existing,
      ...content,
      updated_at: new Date().toISOString(),
    };
    saveState();
    return db.websiteContent[sectionKey];
  },

  // Notifications
  getNotifications: async (): Promise<NotificationItem[]> => {
    return db.notifications;
  },
  markNotificationRead: async (id: string): Promise<void> => {
    db.notifications = db.notifications.map((n) => (n.id === id ? { ...n, is_read: true } : n));
    saveState();
  },

  // Audit Logs
  getAuditLogs: async (): Promise<AuditLog[]> => {
    return db.auditLogs;
  },
  addAuditLog: async (log: Omit<AuditLog, 'id' | 'created_at'>): Promise<void> => {
    db.auditLogs.unshift({
      ...log,
      id: `aud-${Date.now()}`,
      created_at: new Date().toISOString(),
    });
    saveState();
  },

  // Reset/Re-seed helper
  resetToDefault: async (): Promise<void> => {
    localStorage.removeItem(STORAGE_KEY);
    db = loadInitialState();
    saveState();
  },
};
