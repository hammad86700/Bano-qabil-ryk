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
    'Beginner to Intermediate',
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
