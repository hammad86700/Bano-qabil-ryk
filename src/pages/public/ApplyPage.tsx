import React, { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import {
  GraduationCap,
  User,
  Phone,
  BookOpen,
  Users,
  Award,
  UploadCloud,
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  Printer,
  Sparkles,
  AlertCircle,
  FileText,
  Calendar,
  MapPin,
  Clock,
  ShieldCheck,
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { dbService } from '../../services/dbService';
import type { Course, Campus, Application } from '../../types/database';

export const ApplyPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const preSelectedCourseId = searchParams.get('course');

  const [courses, setCourses] = useState<Course[]>([]);
  const [campuses, setCampuses] = useState<Campus[]>([]);
  const [step, setStep] = useState(1);
  const [submitting, setSubmitting] = useState(false);
  const [submittedApp, setSubmittedApp] = useState<Application | null>(null);
  const [error, setError] = useState('');

  // Step 1: Personal
  const [fullName, setFullName] = useState('');
  const [fatherName, setFatherName] = useState('');
  const [dateOfBirth, setDateOfBirth] = useState('');
  const [gender, setGender] = useState<'Male' | 'Female' | 'Other'>('Male');
  const [cnicNumber, setCnicNumber] = useState('');
  const [formBNumber, setFormBNumber] = useState('');
  const [nationality, setNationality] = useState('Pakistani');
  const [profilePhotoUrl, setProfilePhotoUrl] = useState('');

  // Step 2: Contact
  const [email, setEmail] = useState('');
  const [mobileNumber, setMobileNumber] = useState('');
  const [whatsappNumber, setWhatsappNumber] = useState('');
  const [currentAddress, setCurrentAddress] = useState('');
  const [city, setCity] = useState('Rahim Yar Khan');
  const [tehsil, setTehsil] = useState('Rahim Yar Khan');
  const [district, setDistrict] = useState('Rahim Yar Khan');
  const [province, setProvince] = useState('Punjab');

  // Step 3: Education
  const [highestQualification, setHighestQualification] = useState('Intermediate (ICS)');
  const [instituteName, setInstituteName] = useState('');
  const [passingYear, setPassingYear] = useState<number>(2024);
  const [totalMarks, setTotalMarks] = useState<number>(1100);
  const [obtainedMarks, setObtainedMarks] = useState<number>(850);
  const [currentEducationStatus, setCurrentEducationStatus] = useState('Completed');

  // Step 4: Guardian
  const [guardianName, setGuardianName] = useState('');
  const [guardianRelationship, setGuardianRelationship] = useState('Father');
  const [guardianContact, setGuardianContact] = useState('');

  // Step 5: Course Selection
  const [firstPrefCourseId, setFirstPrefCourseId] = useState('');
  const [secondPrefCourseId, setSecondPrefCourseId] = useState('');
  const [preferredCampusId, setPreferredCampusId] = useState('');
  const [preferredTiming, setPreferredTiming] = useState<'Morning' | 'Afternoon' | 'Evening' | 'Weekend'>('Morning');

  // Step 6: Documents
  const [docCnicUploaded, setDocCnicUploaded] = useState(false);
  const [docCertUploaded, setDocCertUploaded] = useState(false);
  const [docPhotoUploaded, setDocPhotoUploaded] = useState(false);

  // Step 7: Terms
  const [declarationAgreed, setDeclarationAgreed] = useState(false);

  useEffect(() => {
    const load = async () => {
      const [cList, campList] = await Promise.all([
        dbService.getCourses(true),
        dbService.getCampuses(),
      ]);
      setCourses(cList);
      setCampuses(campList);

      if (cList.length > 0) {
        if (preSelectedCourseId && cList.some((c) => c.id === preSelectedCourseId)) {
          setFirstPrefCourseId(preSelectedCourseId);
        } else {
          setFirstPrefCourseId(cList[0].id);
        }
      }
      if (campList.length > 0) {
        setPreferredCampusId(campList[0].id);
      }
    };
    load();
  }, [preSelectedCourseId]);

  const validateCurrentStep = () => {
    setError('');
    if (step === 1) {
      if (!fullName.trim() || !fatherName.trim() || !dateOfBirth || !cnicNumber.trim()) {
        setError('Please complete all mandatory personal information fields.');
        return false;
      }
    } else if (step === 2) {
      if (!email.trim() || !mobileNumber.trim() || !whatsappNumber.trim() || !currentAddress.trim()) {
        setError('Please provide valid contact, mobile and address details.');
        return false;
      }
    } else if (step === 3) {
      if (!instituteName.trim() || !highestQualification) {
        setError('Please specify your educational institute and qualification.');
        return false;
      }
    } else if (step === 4) {
      if (!guardianName.trim() || !guardianContact.trim()) {
        setError('Please provide guardian name and emergency contact.');
        return false;
      }
    } else if (step === 5) {
      if (!firstPrefCourseId) {
        setError('Please select your first preferred IT course.');
        return false;
      }
    }
    return true;
  };

  const handleNext = () => {
    if (validateCurrentStep()) {
      setStep((prev) => Math.min(prev + 1, 7));
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleBack = () => {
    setError('');
    setStep((prev) => Math.max(prev - 1, 1));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSubmitApplication = async () => {
    if (!declarationAgreed) {
      setError('You must accept the declaration of correct information to proceed.');
      return;
    }

    setSubmitting(true);
    setError('');

    try {
      const firstCourse = courses.find((c) => c.id === firstPrefCourseId);
      const secondCourse = courses.find((c) => c.id === secondPrefCourseId);

      const percentage = totalMarks > 0 ? (obtainedMarks / totalMarks) * 100 : 0;

      const appData = {
        full_name: fullName,
        father_name: fatherName,
        date_of_birth: dateOfBirth,
        gender,
        cnic_number: cnicNumber,
        form_b_number: formBNumber || undefined,
        nationality,
        profile_photo_url: profilePhotoUrl || undefined,
        email,
        mobile_number: mobileNumber,
        whatsapp_number: whatsappNumber,
        current_address: currentAddress,
        city,
        tehsil,
        district,
        province,
        highest_qualification: highestQualification,
        institute_name: instituteName,
        passing_year: Number(passingYear),
        total_marks: Number(totalMarks),
        obtained_marks: Number(obtainedMarks),
        percentage: Number(percentage.toFixed(2)),
        current_education_status: currentEducationStatus,
        guardian_name: guardianName,
        guardian_relationship: guardianRelationship,
        guardian_contact: guardianContact,
        first_preference_course_id: firstPrefCourseId,
        first_preference_course_name: firstCourse?.name || 'IT Course',
        second_preference_course_id: secondPrefCourseId || undefined,
        second_preference_course_name: secondCourse?.name || undefined,
        preferred_campus_id: preferredCampusId || undefined,
        preferred_timing: preferredTiming,
      };

      const saved = await dbService.submitApplication(appData);
      setSubmittedApp(saved);

      // Trigger celebratory confetti
      try {
        confetti({
          particleCount: 100,
          spread: 70,
          origin: { y: 0.6 },
        });
      } catch {
        // ignore
      }
    } catch {
      setError('An error occurred during application submission. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  // SUCCESS RECEIPT VIEW
  if (submittedApp) {
    const selectedCourse = courses.find((c) => c.id === submittedApp.first_preference_course_id);
    const selectedCampus = campuses.find((c) => c.id === submittedApp.preferred_campus_id);

    return (
      <div className="py-12 px-4 sm:px-6 lg:px-8 max-w-3xl mx-auto space-y-6">
        <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-6 text-center space-y-3 no-print">
          <div className="w-16 h-16 rounded-full bg-emerald-600 text-white flex items-center justify-center mx-auto shadow-md">
            <CheckCircle2 className="w-9 h-9" />
          </div>
          <h1 className="text-2xl font-extrabold text-slate-900">
            Application Submitted Successfully!
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 max-w-lg mx-auto">
            Your admission application for Bano Qabil Rahim Yar Khan has been registered. Please print or save your official admission receipt below.
          </p>
          <div className="flex items-center justify-center gap-3 pt-2">
            <button
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold rounded-xl shadow-xs transition-colors"
            >
              <Printer className="w-4 h-4" />
              Print / Save Receipt
            </button>
            <Link
              to="/track"
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold rounded-xl shadow-xs transition-colors"
            >
              Track Application
            </Link>
          </div>
        </div>

        {/* PRINTABLE RECEIPT DOCUMENT */}
        <div className="bg-white rounded-2xl border-2 border-slate-300 p-8 space-y-6 shadow-xl print:border-none print:shadow-none">
          {/* Receipt Header */}
          <div className="flex flex-col sm:flex-row items-center justify-between pb-6 border-b-2 border-slate-800 gap-4 text-center sm:text-left">
            <div className="flex items-center gap-3">
              <div className="w-14 h-14 rounded-xl bg-emerald-700 flex items-center justify-center text-white">
                <GraduationCap className="w-8 h-8" />
              </div>
              <div>
                <h2 className="text-2xl font-black tracking-tight text-slate-900">BANO QABIL</h2>
                <p className="text-xs font-bold text-emerald-800 uppercase tracking-wider">
                  Rahim Yar Khan • Official Admission Receipt
                </p>
                <p className="text-[11px] text-slate-500">Government Registered Youth IT Empowerment Program</p>
              </div>
            </div>

            <div className="p-3 bg-slate-100 rounded-xl text-center sm:text-right border border-slate-200">
              <span className="text-[10px] uppercase font-bold text-slate-500 block">Application Reference:</span>
              <strong className="text-lg font-black text-slate-900 block font-mono">
                {submittedApp.reference_number}
              </strong>
              <span className="text-[10px] text-emerald-700 font-semibold">Status: Submitted</span>
            </div>
          </div>

          {/* Applicant & Course Table */}
          <div className="grid grid-cols-2 gap-4 text-xs">
            <div className="p-3 bg-slate-50 rounded-lg">
              <span className="text-slate-500 block">Applicant Name:</span>
              <strong className="text-sm text-slate-900 block">{submittedApp.full_name}</strong>
            </div>

            <div className="p-3 bg-slate-50 rounded-lg">
              <span className="text-slate-500 block">Father's Name:</span>
              <strong className="text-sm text-slate-900 block">{submittedApp.father_name}</strong>
            </div>

            <div className="p-3 bg-slate-50 rounded-lg">
              <span className="text-slate-500 block">CNIC / Form-B Number:</span>
              <strong className="text-sm text-slate-900 block">{submittedApp.cnic_number}</strong>
            </div>

            <div className="p-3 bg-slate-50 rounded-lg">
              <span className="text-slate-500 block">Mobile & WhatsApp:</span>
              <strong className="text-sm text-slate-900 block">{submittedApp.mobile_number}</strong>
            </div>

            <div className="col-span-2 p-3 bg-emerald-50/70 border border-emerald-200 rounded-lg">
              <span className="text-emerald-800 block text-[11px] font-semibold">First Preferred IT Course:</span>
              <strong className="text-sm text-slate-900 block">
                {submittedApp.first_preference_course_name}
              </strong>
              <span className="text-[11px] text-slate-600 block mt-0.5">
                Preferred Timing: {submittedApp.preferred_timing} • Tuition: 100% Free Merit Scholarship
              </span>
            </div>

            <div className="p-3 bg-slate-50 rounded-lg">
              <span className="text-slate-500 block">Preferred Campus:</span>
              <strong className="text-xs text-slate-900 block">{selectedCampus?.name || 'Main Campus RYK'}</strong>
            </div>

            <div className="p-3 bg-slate-50 rounded-lg">
              <span className="text-slate-500 block">Submission Date:</span>
              <strong className="text-xs text-slate-900 block">
                {new Date(submittedApp.created_at).toLocaleDateString()}
              </strong>
            </div>
          </div>

          {/* Test Instructions Notice */}
          <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-2 text-xs text-slate-700">
            <h4 className="font-bold text-slate-900 flex items-center gap-1.5">
              <AlertCircle className="w-4 h-4 text-emerald-600" />
              Important Instructions for Applicant:
            </h4>
            <ol className="list-decimal pl-4 space-y-1 text-slate-600 text-[11px]">
              <li>Please keep this Application Reference Number safe to check your test schedule and merit placement.</li>
              <li>Bring your original CNIC / Smart Card / Form-B and a printed copy of this receipt to the entrance test.</li>
              <li>Entrance test venue: Main Campus, Railway Road, Near Model Town, Rahim Yar Khan.</li>
              <li>Official helpline: +92 68 5871234 • WhatsApp Helpline: +92 300 1234567.</li>
            </ol>
          </div>

          {/* Receipt Footer */}
          <div className="pt-4 border-t border-slate-200 flex items-center justify-between text-[11px] text-slate-500">
            <span>Bano Qabil Rahim Yar Khan Admissions Bureau</span>
            <span>Generated Online: {new Date().toLocaleString()}</span>
          </div>
        </div>
      </div>
    );
  }

  const stepsList = [
    { num: 1, label: 'Personal' },
    { num: 2, label: 'Contact' },
    { num: 3, label: 'Education' },
    { num: 4, label: 'Guardian' },
    { num: 5, label: 'Courses' },
    { num: 6, label: 'Documents' },
    { num: 7, label: 'Submit' },
  ];

  return (
    <div className="py-12 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto space-y-8">
      {/* Page Header */}
      <div className="text-center space-y-2">
        <span className="text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/70 px-3 py-1 rounded-full border border-emerald-200 dark:border-emerald-800/60">
          Admission Session 2026
        </span>
        <h1 className="text-2xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
          Online Student Admission Form
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 max-w-xl mx-auto">
          Apply for 100% Free IT Scholarships in Rahim Yar Khan. Complete all 7 steps below carefully.
        </p>
      </div>

      {/* 7-Step Progress Stepper */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-4 shadow-xs transition-colors">
        <div className="flex items-center justify-between overflow-x-auto pb-2 scrollbar-none gap-2">
          {stepsList.map((s) => (
            <div
              key={s.num}
              onClick={() => {
                if (s.num < step) setStep(s.num);
              }}
              className={`flex items-center gap-2 cursor-pointer transition-colors shrink-0 ${
                s.num === step
                  ? 'text-emerald-700 dark:text-emerald-400 font-bold'
                  : s.num < step
                  ? 'text-emerald-800 dark:text-emerald-300 font-medium'
                  : 'text-slate-400 dark:text-slate-500 font-normal'
              }`}
            >
              <div
                className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold transition-all ${
                  s.num === step
                    ? 'bg-emerald-600 text-white shadow-xs'
                    : s.num < step
                    ? 'bg-emerald-100 dark:bg-emerald-950/80 text-emerald-800 dark:text-emerald-300'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-400 dark:text-slate-500'
                }`}
              >
                {s.num < step ? '✓' : s.num}
              </div>
              <span className="text-xs hidden md:inline">{s.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Error alert */}
      {error && (
        <div className="p-4 rounded-xl bg-rose-50 dark:bg-rose-950/50 border border-rose-200 dark:border-rose-800 flex items-start gap-3 text-xs text-rose-800 dark:text-rose-300">
          <AlertCircle className="w-4 h-4 text-rose-600 dark:text-rose-400 mt-0.5 shrink-0" />
          <div>{error}</div>
        </div>
      )}

      {/* Main Step Form Container */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 sm:p-8 shadow-xs transition-colors">
        {/* STEP 1: PERSONAL INFORMATION */}
        {step === 1 && (
          <div className="space-y-6">
            <div className="border-b border-slate-100 pb-3">
              <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                <User className="w-5 h-5 text-emerald-600" />
                Step 1: Personal Information
              </h2>
              <p className="text-xs text-slate-500">Provide your official identity details as per CNIC / Form-B.</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-700">Full Name *</label>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="e.g. Muhammad Hamza"
                  className="w-full px-3.5 py-2.5 text-xs sm:text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 text-slate-800"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-700">Father's Name *</label>
                <input
                  type="text"
                  required
                  value={fatherName}
                  onChange={(e) => setFatherName(e.target.value)}
                  placeholder="e.g. Farooq Ahmad"
                  className="w-full px-3.5 py-2.5 text-xs sm:text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 text-slate-800"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-700">Date of Birth *</label>
                <input
                  type="date"
                  required
                  value={dateOfBirth}
                  onChange={(e) => setDateOfBirth(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-xs sm:text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 text-slate-800"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-700">Gender *</label>
                <select
                  value={gender}
                  onChange={(e) => setGender(e.target.value as 'Male' | 'Female' | 'Other')}
                  className="w-full px-3.5 py-2.5 text-xs sm:text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 text-slate-800"
                >
                  <option value="Male">Male</option>
                  <option value="Female">Female (Dedicated slots available)</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-700">CNIC Number *</label>
                <input
                  type="text"
                  required
                  value={cnicNumber}
                  onChange={(e) => setCnicNumber(e.target.value)}
                  placeholder="31303-1234567-1"
                  className="w-full px-3.5 py-2.5 text-xs sm:text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 text-slate-800"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-700">Form-B Number (If under 18)</label>
                <input
                  type="text"
                  value={formBNumber}
                  onChange={(e) => setFormBNumber(e.target.value)}
                  placeholder="Optional if CNIC provided"
                  className="w-full px-3.5 py-2.5 text-xs sm:text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 text-slate-800"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-700">Nationality</label>
                <input
                  type="text"
                  value={nationality}
                  onChange={(e) => setNationality(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-xs sm:text-sm bg-slate-50 border border-slate-200 rounded-xl text-slate-800"
                />
              </div>
            </div>
          </div>
        )}

        {/* STEP 2: CONTACT INFORMATION */}
        {step === 2 && (
          <div className="space-y-6">
            <div className="border-b border-slate-100 pb-3">
              <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                <Phone className="w-5 h-5 text-emerald-600" />
                Step 2: Contact Information
              </h2>
              <p className="text-xs text-slate-500">Provide accurate contact info for entrance test SMS and alerts.</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-700">Email Address *</label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="applicant@example.com"
                  className="w-full px-3.5 py-2.5 text-xs sm:text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 text-slate-800"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-700">Active Mobile Number *</label>
                <input
                  type="tel"
                  required
                  value={mobileNumber}
                  onChange={(e) => setMobileNumber(e.target.value)}
                  placeholder="0301-1234567"
                  className="w-full px-3.5 py-2.5 text-xs sm:text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 text-slate-800"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-700">WhatsApp Number *</label>
                <input
                  type="tel"
                  required
                  value={whatsappNumber}
                  onChange={(e) => setWhatsappNumber(e.target.value)}
                  placeholder="0301-1234567"
                  className="w-full px-3.5 py-2.5 text-xs sm:text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 text-slate-800"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-700">Tehsil *</label>
                <select
                  value={tehsil}
                  onChange={(e) => setTehsil(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-xs sm:text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 text-slate-800"
                >
                  <option value="Rahim Yar Khan">Rahim Yar Khan</option>
                  <option value="Sadiqabad">Sadiqabad</option>
                  <option value="Khanpur">Khanpur</option>
                  <option value="Liaquatpur">Liaquatpur</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-700">District</label>
                <input
                  type="text"
                  disabled
                  value={district}
                  className="w-full px-3.5 py-2.5 text-xs sm:text-sm bg-slate-100 border border-slate-200 rounded-xl text-slate-600 cursor-not-allowed"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-700">Province</label>
                <input
                  type="text"
                  disabled
                  value={province}
                  className="w-full px-3.5 py-2.5 text-xs sm:text-sm bg-slate-100 border border-slate-200 rounded-xl text-slate-600 cursor-not-allowed"
                />
              </div>

              <div className="col-span-1 sm:col-span-2 space-y-1">
                <label className="text-xs font-semibold text-slate-700">Current Street Address *</label>
                <input
                  type="text"
                  required
                  value={currentAddress}
                  onChange={(e) => setCurrentAddress(e.target.value)}
                  placeholder="House #, Street, Colony or Village name"
                  className="w-full px-3.5 py-2.5 text-xs sm:text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 text-slate-800"
                />
              </div>
            </div>
          </div>
        )}

        {/* STEP 3: EDUCATIONAL INFORMATION */}
        {step === 3 && (
          <div className="space-y-6">
            <div className="border-b border-slate-100 pb-3">
              <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-emerald-600" />
                Step 3: Educational Information
              </h2>
              <p className="text-xs text-slate-500">Enter your highest academic achievement record.</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-700">Highest Qualification *</label>
                <select
                  value={highestQualification}
                  onChange={(e) => setHighestQualification(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-xs sm:text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 text-slate-800"
                >
                  <option value="Matriculation (Science)">Matriculation (Science)</option>
                  <option value="Matriculation (Computer / Arts)">Matriculation (Computer / Arts)</option>
                  <option value="Intermediate (ICS)">Intermediate (ICS)</option>
                  <option value="Intermediate (FSc Pre-Eng/Pre-Med)">Intermediate (FSc)</option>
                  <option value="Intermediate (I.Com / FA)">Intermediate (I.Com / FA)</option>
                  <option value="DAE (Diploma of Associate Engineer)">DAE</option>
                  <option value="Graduation (BS / BA / BSc)">Graduation (BS / BA / BSc)</option>
                  <option value="Masters or above">Masters or above</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-700">School / College / Institute Name *</label>
                <input
                  type="text"
                  required
                  value={instituteName}
                  onChange={(e) => setInstituteName(e.target.value)}
                  placeholder="e.g. Govt Degree College RYK"
                  className="w-full px-3.5 py-2.5 text-xs sm:text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 text-slate-800"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-700">Passing Year *</label>
                <input
                  type="number"
                  min={2010}
                  max={2026}
                  value={passingYear}
                  onChange={(e) => setPassingYear(Number(e.target.value))}
                  className="w-full px-3.5 py-2.5 text-xs sm:text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 text-slate-800"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-700">Education Status</label>
                <select
                  value={currentEducationStatus}
                  onChange={(e) => setCurrentEducationStatus(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-xs sm:text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 text-slate-800"
                >
                  <option value="Completed">Completed</option>
                  <option value="Result Awaiting">Result Awaiting</option>
                  <option value="Currently Enrolled">Currently Enrolled</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-700">Total Marks</label>
                <input
                  type="number"
                  value={totalMarks}
                  onChange={(e) => setTotalMarks(Number(e.target.value))}
                  placeholder="e.g. 1100"
                  className="w-full px-3.5 py-2.5 text-xs sm:text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 text-slate-800"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-700">Obtained Marks</label>
                <input
                  type="number"
                  value={obtainedMarks}
                  onChange={(e) => setObtainedMarks(Number(e.target.value))}
                  placeholder="e.g. 850"
                  className="w-full px-3.5 py-2.5 text-xs sm:text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 text-slate-800"
                />
              </div>
            </div>
          </div>
        )}

        {/* STEP 4: GUARDIAN INFORMATION */}
        {step === 4 && (
          <div className="space-y-6">
            <div className="border-b border-slate-100 pb-3">
              <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                <Users className="w-5 h-5 text-emerald-600" />
                Step 4: Guardian Information
              </h2>
              <p className="text-xs text-slate-500">Parent or guardian contact details for verification.</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-700">Guardian Name *</label>
                <input
                  type="text"
                  required
                  value={guardianName}
                  onChange={(e) => setGuardianName(e.target.value)}
                  placeholder="e.g. Farooq Ahmad"
                  className="w-full px-3.5 py-2.5 text-xs sm:text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 text-slate-800"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-700">Relationship *</label>
                <select
                  value={guardianRelationship}
                  onChange={(e) => setGuardianRelationship(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-xs sm:text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 text-slate-800"
                >
                  <option value="Father">Father</option>
                  <option value="Mother">Mother</option>
                  <option value="Brother">Brother</option>
                  <option value="Uncle">Uncle</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div className="col-span-1 sm:col-span-2 space-y-1">
                <label className="text-xs font-semibold text-slate-700">Guardian Mobile Contact *</label>
                <input
                  type="tel"
                  required
                  value={guardianContact}
                  onChange={(e) => setGuardianContact(e.target.value)}
                  placeholder="0300-1122334"
                  className="w-full px-3.5 py-2.5 text-xs sm:text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 text-slate-800"
                />
              </div>
            </div>
          </div>
        )}

        {/* STEP 5: COURSE SELECTION */}
        {step === 5 && (
          <div className="space-y-6">
            <div className="border-b border-slate-100 pb-3">
              <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                <Award className="w-5 h-5 text-emerald-600" />
                Step 5: IT Course & Campus Preferences
              </h2>
              <p className="text-xs text-slate-500">
                Choose your desired tech track and nearest campus in District Rahim Yar Khan.
              </p>
            </div>

            <div className="space-y-4">
              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-700">
                  First Preferred IT Course * (100% Free Merit Seat)
                </label>
                <select
                  value={firstPrefCourseId}
                  onChange={(e) => setFirstPrefCourseId(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-xs sm:text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 text-slate-800 font-medium"
                >
                  {courses.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name} — {c.duration} ({c.level})
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-700">
                  Second Preferred Course (Optional backup preference)
                </label>
                <select
                  value={secondPrefCourseId}
                  onChange={(e) => setSecondPrefCourseId(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-xs sm:text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 text-slate-800"
                >
                  <option value="">-- No Second Preference --</option>
                  {courses
                    .filter((c) => c.id !== firstPrefCourseId)
                    .map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name}
                      </option>
                    ))}
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-700">Preferred Campus in RYK *</label>
                  <select
                    value={preferredCampusId}
                    onChange={(e) => setPreferredCampusId(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-xs sm:text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 text-slate-800"
                  >
                    {campuses.map((cp) => (
                      <option key={cp.id} value={cp.id}>
                        {cp.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-700">Preferred Class Timing Slot *</label>
                  <select
                    value={preferredTiming}
                    onChange={(e) => setPreferredTiming(e.target.value as any)}
                    className="w-full px-3.5 py-2.5 text-xs sm:text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 text-slate-800"
                  >
                    <option value="Morning">Morning Slot (09:00 AM – 11:00 AM)</option>
                    <option value="Afternoon">Afternoon Slot (02:00 PM – 04:00 PM • Dedicated Female Batches)</option>
                    <option value="Evening">Evening Slot (04:00 PM – 06:00 PM)</option>
                    <option value="Weekend">Weekend Slot</option>
                  </select>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* STEP 6: DOCUMENTS UPLOAD */}
        {step === 6 && (
          <div className="space-y-6">
            <div className="border-b border-slate-100 pb-3">
              <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                <UploadCloud className="w-5 h-5 text-emerald-600" />
                Step 6: Document Uploads
              </h2>
              <p className="text-xs text-slate-500">
                Attach clear photo or scanned copies (JPG, PNG, or PDF under 5MB).
              </p>
            </div>

            <div className="space-y-4">
              <div className="p-4 rounded-xl border border-dashed border-slate-300 hover:border-emerald-400 bg-slate-50/60 flex items-center justify-between gap-4">
                <div className="space-y-0.5">
                  <strong className="text-xs font-bold text-slate-800 block">
                    1. CNIC Front & Back or Form-B *
                  </strong>
                  <span className="text-[11px] text-slate-500">Proof of identity and residency in District RYK.</span>
                </div>
                <label className="cursor-pointer px-4 py-2 bg-white border border-slate-300 hover:bg-slate-50 text-xs font-semibold rounded-lg text-slate-700 shrink-0">
                  {docCnicUploaded ? '✓ Uploaded' : 'Browse File'}
                  <input
                    type="file"
                    className="hidden"
                    onChange={() => setDocCnicUploaded(true)}
                  />
                </label>
              </div>

              <div className="p-4 rounded-xl border border-dashed border-slate-300 hover:border-emerald-400 bg-slate-50/60 flex items-center justify-between gap-4">
                <div className="space-y-0.5">
                  <strong className="text-xs font-bold text-slate-800 block">
                    2. Latest Educational Certificate / Marksheet *
                  </strong>
                  <span className="text-[11px] text-slate-500">Matriculation or Intermediate board marksheet.</span>
                </div>
                <label className="cursor-pointer px-4 py-2 bg-white border border-slate-300 hover:bg-slate-50 text-xs font-semibold rounded-lg text-slate-700 shrink-0">
                  {docCertUploaded ? '✓ Uploaded' : 'Browse File'}
                  <input
                    type="file"
                    className="hidden"
                    onChange={() => setDocCertUploaded(true)}
                  />
                </label>
              </div>

              <div className="p-4 rounded-xl border border-dashed border-slate-300 hover:border-emerald-400 bg-slate-50/60 flex items-center justify-between gap-4">
                <div className="space-y-0.5">
                  <strong className="text-xs font-bold text-slate-800 block">
                    3. Recent Passport Photograph (Optional at registration)
                  </strong>
                  <span className="text-[11px] text-slate-500">Formal headshot with clear light background.</span>
                </div>
                <label className="cursor-pointer px-4 py-2 bg-white border border-slate-300 hover:bg-slate-50 text-xs font-semibold rounded-lg text-slate-700 shrink-0">
                  {docPhotoUploaded ? '✓ Uploaded' : 'Browse File'}
                  <input
                    type="file"
                    className="hidden"
                    onChange={() => setDocPhotoUploaded(true)}
                  />
                </label>
              </div>
            </div>
          </div>
        )}

        {/* STEP 7: REVIEW, TERMS & SUBMISSION */}
        {step === 7 && (
          <div className="space-y-6">
            <div className="border-b border-slate-100 pb-3">
              <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-emerald-600" />
                Step 7: Application Summary & Final Submission
              </h2>
              <p className="text-xs text-slate-500">Please review your details prior to submitting.</p>
            </div>

            {/* Summary Review Card */}
            <div className="bg-slate-50 rounded-xl p-5 border border-slate-200 grid grid-cols-2 gap-4 text-xs">
              <div>
                <span className="text-slate-400 block">Applicant:</span>
                <strong className="text-slate-900 block">{fullName} (S/D/O {fatherName})</strong>
              </div>
              <div>
                <span className="text-slate-400 block">CNIC / Form-B:</span>
                <strong className="text-slate-900 block">{cnicNumber}</strong>
              </div>
              <div>
                <span className="text-slate-400 block">Contact:</span>
                <strong className="text-slate-900 block">{mobileNumber} ({email})</strong>
              </div>
              <div>
                <span className="text-slate-400 block">Address & Tehsil:</span>
                <strong className="text-slate-900 block">{tehsil}, District Rahim Yar Khan</strong>
              </div>
              <div className="col-span-2 pt-2 border-t border-slate-200">
                <span className="text-emerald-700 block font-semibold">Selected IT Track:</span>
                <strong className="text-sm text-slate-900 block">
                  {courses.find((c) => c.id === firstPrefCourseId)?.name}
                </strong>
                <span className="text-slate-500 text-[11px]">
                  Timing: {preferredTiming} • Campus: {campuses.find((c) => c.id === preferredCampusId)?.name}
                </span>
              </div>
            </div>

            {/* Declaration Checkbox */}
            <div className="p-4 rounded-xl bg-emerald-50/60 border border-emerald-200 space-y-2">
              <label className="flex items-start gap-2.5 text-xs text-slate-700 cursor-pointer">
                <input
                  type="checkbox"
                  checked={declarationAgreed}
                  onChange={(e) => setDeclarationAgreed(e.target.checked)}
                  className="mt-0.5 rounded text-emerald-600 focus:ring-emerald-500"
                />
                <span>
                  <strong>Solemn Declaration:</strong> I solemnly declare that all personal, contact, and academic information submitted in this application is genuine and accurate. I understand that selection is strictly merit-based, and that admission may be cancelled if any information is found incorrect.
                </span>
              </label>
            </div>
          </div>
        )}

        {/* Step Navigation Controls */}
        <div className="pt-6 border-t border-slate-100 flex items-center justify-between">
          {step > 1 ? (
            <button
              type="button"
              onClick={handleBack}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-slate-300 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Previous Step
            </button>
          ) : (
            <div />
          )}

          {step < 7 ? (
            <button
              type="button"
              onClick={handleNext}
              className="inline-flex items-center gap-1.5 px-6 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition-colors shadow-xs"
            >
              Next Step
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          ) : (
            <button
              type="button"
              disabled={submitting}
              onClick={handleSubmitApplication}
              className="inline-flex items-center gap-2 px-7 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-bold transition-all shadow-md"
            >
              {submitting ? 'Submitting Application...' : 'Submit Application (100% Free)'}
              <CheckCircle2 className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
