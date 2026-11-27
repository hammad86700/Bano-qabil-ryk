// Bano Qabil Rahim Yar Khan - Advanced Bilingual AI Assistant Knowledge Engine
// Supports Fluent Roman Urdu & English Natural Language Understanding and Answers

export interface KnowledgeEntry {
  id: string;
  topic: string;
  category: 'admissions' | 'courses' | 'fees' | 'test' | 'campuses' | 'classes' | 'general' | 'contact' | 'certificates';
  englishKeywords: string[];
  romanUrduKeywords: string[];
  englishAnswer: string;
  romanUrduAnswer: string;
}

export const KNOWLEDGE_BASE: KnowledgeEntry[] = [
  // 1. GREETINGS & INTRO
  {
    id: 'greet-01',
    topic: 'Greetings & Welcome',
    category: 'general',
    englishKeywords: ['hi', 'hello', 'hey', 'salam', 'assalam', 'greetings', 'who are you', 'how are you', 'good morning', 'good evening'],
    romanUrduKeywords: ['salam', 'assalam o alaikum', 'slaam', 'kaise ho', 'kese ho', 'kya hal hai', 'kia haal hay', 'koun ho', 'kon ho', 'kya krte ho'],
    englishAnswer: `**Assalam-o-Alaikum!** Welcome to **Bano Qabil Rahim Yar Khan Official AI Assistant**. 🌟\n\nI am here to guide you regarding:\n- 🎓 100% Free IT Courses\n- 📝 Online Admission & Registration Steps\n- 📅 Entry Test Schedules & Syllabus\n- 🏢 Physical Campus Locations in District RYK\n- 📜 Certificate Verification & Results\n\nHow can I help you today? You can ask in **English** or **Roman Urdu**!`,
    romanUrduAnswer: `**وعلیکم السلام!** بانو قابل رحیم یار خان اسسٹنٹ میں خوش آمدید! 🌟\n\n**Walaikum Assalam!** Main Bano Qabil Rahim Yar Khan ka official virtual assistant hoon. Main aap ko in cheezon mein mukammal rehnumai faraham kar sakta hoon:\n- 🎓 100% Free IT Programs\n- 📝 Online Admission Form aur Tareeqa-e-Kaar\n- 📅 Entry Test Syllabus, Roll No Slip aur Tareekh\n- 🏢 Rahim Yar Khan Campuses k Pata (Locations)\n- 📜 QR-Verified Sanad (Certificate)\n\nAap apna sawal **Roman Urdu** ya **English** mein pooch sakte hain!`,
  },

  // 2. WHAT IS BANO QABIL
  {
    id: 'gen-01',
    topic: 'About Bano Qabil RYK',
    category: 'general',
    englishKeywords: ['what is bano qabil', 'about bano qabil', 'overview', 'mission', 'who founded', 'alkhidmat role', 'vision', 'institute'],
    romanUrduKeywords: ['bano qabil kya hai', 'bano qabil kia hy', 'bano qabil k baray me', 'ye kya institute hai', 'alkhidmat ka project', 'maqsad'],
    englishAnswer: `**Bano Qabil Rahim Yar Khan** is a premier youth empowerment and digital literacy initiative backed by **Alkhidmat Foundation Pakistan**.\n\nOur mission is to equip the ambitious youth (boys and girls) of District Rahim Yar Khan with globally recognized, in-demand IT and freelancing skills through **100% free, merit-based scholarships**.\n\nKey highlights:\n- 6+ High-Tech Practical IT Courses\n- Dedicated Physical Labs across Rahim Yar Khan\n- Separate Batches for Female Students\n- International Freelancing & Earning Coaching`,
    romanUrduAnswer: `**Bano Qabil Rahim Yar Khan** Alkhidmat Foundation Pakistan ka aik azeem tareen youth empowerment aur IT education project hai.\n\nIs ka maqsad District Rahim Yar Khan k naujawan larkon aur larkiyon ko jadeed tareen IT skills aur freelancing sikha kar maashi tor par khud-kafeel banana hai.\n\nKhasusiyat:\n- 100% Free Merit Scholarships (Zero Fees)\n- Modern IT Computer Labs\n- Larkiyon k liye mukammal alag aur pur-waqar batches\n- Upwork aur Fiverr par international dollar earning training`,
  },

  // 3. ARE COURSES FREE / FEES
  {
    id: 'fee-01',
    topic: '100% Free Fee Structure',
    category: 'fees',
    englishKeywords: ['fee', 'fees', 'charges', 'cost', 'how much fee', 'tuition', 'free or paid', 'price', 'hidden charges', 'monthly fee', 'admission fee'],
    romanUrduKeywords: ['fees kitni hai', 'kya ye free hai', 'kia charges hain', 'paisa lagega', 'pese kitne hain', 'kharcha kitna hai', 'bilkul muft hai', 'kitna kharch'],
    englishAnswer: `**Yes, all courses at Bano Qabil Rahim Yar Khan are 100% FREE!** 💯\n\n- **Admission Fee:** PKR 0 (Zero)\n- **Monthly Tuition:** PKR 0 (Zero)\n- **Examination Fee:** PKR 0 (Zero)\n- **Lab Usage:** Free of charge\n\nThere are **no hidden charges** whatsoever. Admission is granted strictly on merit through our entrance aptitude test sponsored by community donors and Alkhidmat Foundation.`,
    romanUrduAnswer: `**Jee bilkul! Bano Qabil Rahim Yar Khan k tamam IT courses 100% FREE hain!** 💯\n\n- **Admission Fee:** PKR 0 (Bilkul Muft)\n- **Monthly Tuition:** PKR 0 (Koi mahana fees nahi)\n- **Exam & Lab Charges:** PKR 0 (Zero)\n\nIs mein koi hidden charges nahi hain. Selection 100% merit aur entrance aptitude test ki buniyad par hoti hai taake har mustahiq aur mehnati talib-e-ilm baghair kisi maashi rukawat k IT seekh sake.`,
  },

  // 4. HOW TO APPLY / ADMISSION PROCESS
  {
    id: 'adm-01',
    topic: 'How to Apply Online',
    category: 'admissions',
    englishKeywords: ['how to apply', 'admission process', 'apply online', 'steps to apply', 'registration', 'form link', 'how to register', 'online apply'],
    romanUrduKeywords: ['apply kaise karein', 'apply ka tarika', 'admission kaisy hoga', 'online form kaise bharein', 'dakhla lene ka tarika', 'register kaise hon'],
    englishAnswer: `**Steps to Apply for Bano Qabil Rahim Yar Khan:**\n\n1. Go to the **[Online Admission Page](/apply)** on this portal.\n2. Enter your Personal Details (Full Name, CNIC / B-Form, WhatsApp Number, Address in RYK).\n3. Enter your Academic Qualification (Matric, Inter, or Graduation).\n4. Select your Preferred IT Course (e.g. Full Stack Web, Python AI, Graphic Design, Flutter).\n5. Choose your preferred Campus and Timing Slot.\n6. Submit and **download your Application Reference Number & Receipt**.\n7. Prepare for the Entry Aptitude Test!`,
    romanUrduAnswer: `**Bano Qabil RYK mein Apply karne ka Asan Tareeqa:**\n\n1. Website par **[Apply Now](/apply)** k button par click karein.\n2. Apni zati maloomat darj karein (Naam, CNIC / B-Form number, WhatsApp number, Rahim Yar Khan ka pata).\n3. Apni taleemi qabiliyat chunein (Matric, FA/FSc/ICS, ya Bachelor).\n4. Apna pasandeeda IT Course muntakhib karein (Web Dev, Python AI, Graphic Design, waghaira).\n5. Apna qareebi Campus aur Timing slot select karein.\n6. Form submit karein aur apna **Application Reference Number** save kar lein.\n7. Entry test ki date par test center pohanch kar test dein!`,
  },

  // 5. ADMISSION DEADLINE / DATES
  {
    id: 'adm-02',
    topic: 'Admission Last Date & Deadlines',
    category: 'admissions',
    englishKeywords: ['last date', 'deadline', 'closing date', 'admission dates', 'when admission close', 'when start', 'end date', 'batch 1 dates'],
    romanUrduKeywords: ['aakhri tareekh kab hai', 'last date kya hai', 'admission kab tak khulay hain', 'kab band honge', 'dakhlay kab shuru honge', 'dates'],
    englishAnswer: `**Admission Schedule for Bano Qabil Rahim Yar Khan:**\n\n- **Admissions Status:** Currently **OPEN** for the upcoming youth intake!\n- **Registration Deadline:** **December 31, 2026** (Rolling evaluation)\n- **Aptitude Test:** Roll number slips with test date & venue will be sent via SMS/WhatsApp.\n- **Classes Commencement:** Scheduled immediately following merit list finalization.\n\nWe strongly recommend submitting your form early to reserve your test seat at [Online Admission](/apply).`,
    romanUrduAnswer: `**Bano Qabil Rahim Yar Khan Admissions Schedule:**\n\n- **Status:** Admissions is waqt **OPEN** hain!\n- **Aakhri Tareekh (Last Date):** **31 December 2026**\n- **Aptitude Test:** Form jama hone k baad aap ko SMS aur WhatsApp k zariye Roll No Slip aur test ki date bhej di jayegi.\n- **Classes ka Aaghaz:** Merit list k foran baad physical lab classes shuru ho jayengi.\n\nSeats mehdood hain, is liye foran [Online Admission](/apply) form submit karein!`,
  },

  // 6. ELIGIBILITY CRITERIA & AGE
  {
    id: 'elig-01',
    topic: 'Eligibility & Qualifications',
    category: 'admissions',
    englishKeywords: ['eligibility', 'qualification', 'who can apply', 'matric', 'inter', 'fsc', 'ics', 'age limit', 'criteria', 'degree required'],
    romanUrduKeywords: ['kaun apply kar sakta hai', 'taleem kitni honi chahiye', 'matric wale apply kr skty hen', 'umer ki hadd', 'eligibility kya hai', 'criteria'],
    englishAnswer: `**Eligibility Criteria for Bano Qabil RYK:**\n\n- **Education:** Minimum Matriculation (10th grade pass) or Intermediate (FA/FSc/ICS/I.Com) or higher.\n- **District:** Residents of District Rahim Yar Khan (including Tehsil RYK, Khanpur, Sadiqabad, and Liaquatpur).\n- **Age Limit:** Generally 16 to 35 years old (both male and female applicants).\n- **Technical Background:** No prior programming experience required! We teach from basic fundamentals to professional engineering.\n- **Requirement:** Dedication, punctuality, and commitment to attend physical classes regularly.`,
    romanUrduAnswer: `**Bano Qabil RYK k liye Eligibility (Ahliyat ka Mayar):**\n\n- **Taleem:** Kam az kam **Matric (10th pass)** ya Intermediate (FA / FSc / ICS / D.Com) ya Graduation.\n- **District:** Umeedwar ka talluq District Rahim Yar Khan se hona chahiye (RYK, Khanpur, Sadiqabad, Liaquatpur).\n- **Umer ki Hadd:** 16 saal se 35 saal tak k tamam larkay aur larkiyan apply kar sakte hain.\n- **Computer Experience:** Pehle se coding aana zaroori nahi hai! Hamare instructors bilkul basic se advanced level tak sikhate hain.\n- **Shart:** Regular physical classes mein shirkat aur seekhne ka jazba!`,
  },

  // 7. ENTRY TEST PATTERN & SYLLABUS
  {
    id: 'test-01',
    topic: 'Entry Test Pattern & Syllabus',
    category: 'test',
    englishKeywords: ['entry test', 'test syllabus', 'test pattern', 'mcqs', 'aptitude test', 'how to prepare', 'test subjects', 'passing marks', 'negative marking'],
    romanUrduKeywords: ['test me kya ayega', 'test ka syllabus', 'test kaise hoga', 'test ki tyari', 'kya sawal ayenge', 'passing marks kitne hen'],
    englishAnswer: `**Bano Qabil Entry Test Pattern & Syllabus:**\n\n- **Format:** 100 Multiple Choice Questions (MCQs) — Paper-based / Computer-based.\n- **Time Duration:** 60 to 90 Minutes.\n- **Negative Marking:** **NO** negative marking!\n\n**Syllabus Breakdown:**\n1. **Basic English (25%):** Vocabulary, grammar, sentence completion.\n2. **Basic Mathematics (25%):** Percentages, ratios, arithmetic, algebra basics.\n3. **General Knowledge & IQ (25%):** Analytical reasoning, patterns, current affairs.\n4. **Computer Literacy (25%):** Operating systems, internet browsing, MS Office, basic hardware.\n\nPreparing standard Matric/Inter level basic math and English is sufficient to clear!`,
    romanUrduAnswer: `**Bano Qabil Entry Test ka Pattern aur Syllabus:**\n\n- **Kul Sawalat:** 100 MCQs (Multiple Choice Questions)\n- **Waqt:** 60 se 90 Minutes\n- **Negative Marking:** **Koi negative marking nahi hai!**\n\n**Syllabus:**\n1. **Basic English (25%):** Grammer, tenses, aur vocabulary.\n2. **Basic Math (25%):** Faisad (Percentages), hisab, aur aam arithmetic.\n3. **General Knowledge & IQ (25%):** Zehni salahiyat (Analytical reasoning) aur aam maloomat.\n4. **Computer Fundamentals (25%):** Basic computer, Windows, MS Office aur internet ka istemal.\n\nMatric aur Inter satah ki aam English aur Math ki basic tayari kafi hai!`,
  },

  // 8. TEST VENUE & ROLL NUMBER SLIP
  {
    id: 'test-02',
    topic: 'Roll No Slip & Test Center',
    category: 'test',
    englishKeywords: ['test center', 'test venue', 'where is test', 'roll no slip', 'admit card', 'download slip', 'test date'],
    romanUrduKeywords: ['test kahan hoga', 'roll no slip kab milegi', 'test center kahan hai', 'slip kaise download karein', 'test location'],
    englishAnswer: `**Entry Test Centers & Roll Number Slip:**\n\n- **Roll Number Slip:** Once your online application is reviewed, you will receive an SMS and WhatsApp alert with your Roll No Slip download link.\n- **Test Venues in RYK:**\n  1. **Khawaja Fareed Auditorium / Convention Center, Rahim Yar Khan**\n  2. **Main Campus Auditorium (Railway Road, Near Model Town)**\n  3. **City Tech Campus (Khanpur Road, RYK)**\n\nOn test day, please bring your printed Roll Number Slip, Original CNIC or B-Form, and a blue/black ballpoint pen.`,
    romanUrduAnswer: `**Test Center aur Roll No Slip ki Maloomat:**\n\n- **Roll No Slip:** Form submit karne k baad apko SMS aur WhatsApp par message aayega jis se aap apni Roll Number Slip check ya download kar sakte hain.\n- **Test Centers:**\n  1. **Khawaja Fareed Auditorium / Convention Center, Rahim Yar Khan**\n  2. **Main Campus (Railway Road, Near Model Town, RYK)**\n  3. **City Tech Center (Khanpur Road, RYK)**\n\nTest k din apni **Roll Number Slip, Asal CNIC ya B-Form**, aur aik ballpoint qalam zaroor sath layein.`,
  },

  // 9. COURSES OFFERED - GENERAL LIST
  {
    id: 'crs-01',
    topic: 'Available IT Courses in RYK',
    category: 'courses',
    englishKeywords: ['available courses', 'list of courses', 'courses offered', 'all courses', 'it programs', 'what can i learn', 'it tracks'],
    romanUrduKeywords: ['konsay courses hain', 'courses ki list', 'kya kya sikhate hain', 'it courses konse hen', 'tamam courses'],
    englishAnswer: `**Official IT Courses Offered at Bano Qabil Rahim Yar Khan:**\n\n1. **Full Stack Web Development (MERN Track):** React, Node.js, Express, MongoDB, Tailwind CSS.\n2. **Python & Applied Artificial Intelligence:** Python, Machine Learning, Data Analytics, Prompt Engineering.\n3. **Graphic Designing & UI/UX Design:** Adobe Photoshop, Illustrator, Figma, Visual Branding.\n4. **Flutter Mobile App Development:** Dart, iOS & Android Cross-Platform Apps.\n5. **Cyber Security & Ethical Hacking:** Network security, ethical penetration testing, defense.\n6. **Digital Marketing & SEO Freelancing:** Search engine optimization, social media marketing, international client pitching.\n\nAll courses include dedicated **Upwork & Fiverr freelancing modules**! Explore them at **[Courses Catalogue](/courses)**.`,
    romanUrduAnswer: `**Bano Qabil Rahim Yar Khan mein Dastyab Courses:**\n\n1. **Full Stack Web Development (MERN):** React.js, Node.js, MongoDB aur modern websites.\n2. **Python & Artificial Intelligence:** Python coding, Machine Learning aur AI tools.\n3. **Graphic Designing & UI/UX:** Photoshop, Illustrator, Figma aur digital branding.\n4. **Flutter Mobile App Development:** Android aur iPhone k liye modern apps.\n5. **Cyber Security & Ethical Hacking:** Network security aur data protection.\n6. **Digital Marketing & SEO:** Search Engine Optimization aur social media marketing.\n\nTamam courses k sath **Upwork aur Fiverr par freelancing** k zariye online kamai bhi sikhai jati hai! Tafseelat k liye **[Courses Catalogue](/courses)** check karein.`,
  },

  // 10. WEB DEVELOPMENT COURSE
  {
    id: 'crs-web',
    topic: 'Web Development Course',
    category: 'courses',
    englishKeywords: ['web development', 'mern', 'react', 'node', 'full stack', 'frontend', 'backend', 'javascript', 'html css'],
    romanUrduKeywords: ['web development course', 'react sikhna hai', 'website banana', 'web developer kaise banein'],
    englishAnswer: `**Full Stack Web Development (MERN Stack):**\n\n- **Duration:** 4 Months (6 Hours / Week practical lab sessions)\n- **Syllabus:** HTML5, CSS3, Tailwind CSS, Modern JavaScript (ES6+), React.js, Node.js, Express.js, MongoDB database, REST APIs, Git & GitHub, and Vercel/Render Cloud Deployment.\n- **Outcome:** Build fully functional dynamic websites, SaaS web apps, and freelance client platforms.\n- **Eligibility:** Matric / Intermediate with basic computer literacy.\n- **Fee:** 100% Free Merit Scholarship!`,
    romanUrduAnswer: `**Full Stack Web Development (MERN Stack) Course:**\n\n- **Duration:** 4 Mahiney (Hafte mein 6 ghante practical lab classes)\n- **Syllabus:** HTML5, CSS3, Tailwind, JavaScript, React.js, Node.js, Express, MongoDB database, Git version control, aur cloud hosting.\n- **Kamyabi:** Aap mukammal professional websites aur web apps banana seekh jayenge aur Upwork/Fiverr par web development k projects le sakenge.\n- **Fees:** 100% Muft (Zero Fee)!`,
  },

  // 11. PYTHON & AI COURSE
  {
    id: 'crs-py',
    topic: 'Python Programming & Applied AI',
    category: 'courses',
    englishKeywords: ['python', 'ai', 'artificial intelligence', 'machine learning', 'data science', 'chatgpt', 'prompt engineering'],
    romanUrduKeywords: ['python course', 'artificial intelligence sikhna hai', 'ai course kya hai', 'python programming'],
    englishAnswer: `**Python Programming & Applied Artificial Intelligence:**\n\n- **Duration:** 4 Months (6 Hours / Week)\n- **Syllabus:** Python syntax, data structures, Object-Oriented Programming (OOP), NumPy, Pandas, Data Visualization, Machine Learning fundamentals, Prompt Engineering, OpenAI APIs, and building intelligent automation bots.\n- **Career:** AI Prompt Engineer, Python Developer, Automation Specialist.\n- **Fee:** 100% Free Scholarship!`,
    romanUrduAnswer: `**Python & Applied Artificial Intelligence (AI) Course:**\n\n- **Duration:** 4 Mahiney (6 Ghante / Hafta)\n- **Syllabus:** Python programming, OOP, Data handling (Pandas/NumPy), Machine Learning k bunyadi usool, AI prompt engineering, aur automated AI bots banana.\n- **Career:** AI Developer, Python Programmer, aur remote data assistant.\n- **Fees:** 100% Free Scholarship!`,
  },

  // 12. GRAPHIC DESIGNING & UI/UX
  {
    id: 'crs-gd',
    topic: 'Graphic Designing & UI/UX',
    category: 'courses',
    englishKeywords: ['graphic design', 'ui ux', 'figma', 'photoshop', 'illustrator', 'designing', 'logo design', 'creative'],
    romanUrduKeywords: ['graphic designing course', 'photoshop sikhna hai', 'logo banana', 'ui ux design', 'designing'],
    englishAnswer: `**Graphic Designing & UI/UX Design:**\n\n- **Duration:** 4 Months (6 Hours / Week)\n- **Tools Taught:** Adobe Photoshop, Adobe Illustrator, and Figma.\n- **Curriculum:** Color theory, typography, logo design, social media banner design, brand identity kits, website wireframing, and interactive mobile UI design in Figma.\n- **Career:** Graphic Designer, UI/UX Designer, Creative Brand Freelancer.\n- **Fee:** 100% Free!`,
    romanUrduAnswer: `**Graphic Designing & UI/UX Design Course:**\n\n- **Duration:** 4 Mahiney (6 Ghante / Hafta)\n- **Tools:** Adobe Photoshop, Adobe Illustrator, aur Figma.\n- **Curriculum:** Logo design, social media posts, branding, poster design, aur mobile app / website k khoobsurat UI/UX interface banana.\n- **Career:** Graphic Designer aur UI/UX Specialist banna aur freelancing karna.\n- **Fees:** 100% Muft!`,
  },

  // 13. FLUTTER MOBILE APP DEVELOPMENT
  {
    id: 'crs-flt',
    topic: 'Flutter Mobile App Development',
    category: 'courses',
    englishKeywords: ['flutter', 'mobile app', 'android', 'ios', 'dart', 'app development', 'mobile applications'],
    romanUrduKeywords: ['flutter course', 'mobile app banana', 'android app development', 'app sikhna'],
    englishAnswer: `**Flutter Mobile App Development:**\n\n- **Duration:** 4 Months (6 Hours / Week)\n- **Technology:** Google Flutter Framework & Dart Language.\n- **Curriculum:** State management, responsive UI widgets, API integration, Firebase real-time database, Google Maps, and publishing apps to Google Play Store & Apple App Store.\n- **Career:** Cross-Platform Mobile App Developer.\n- **Fee:** 100% Free Scholarship!`,
    romanUrduAnswer: `**Flutter Mobile App Development Course:**\n\n- **Duration:** 4 Mahiney (6 Ghante / Hafta)\n- **Technology:** Dart Language aur Google Flutter Framework.\n- **Curriculum:** Android aur iPhone dono k liye aik sath apps banana, Firebase database, APIs connect karna, aur Play Store par app publish karna.\n- **Career:** Mobile App Developer.\n- **Fees:** 100% Muft!`,
  },

  // 14. DIGITAL MARKETING & SEO
  {
    id: 'crs-dm',
    topic: 'Digital Marketing & SEO Freelancing',
    category: 'courses',
    englishKeywords: ['digital marketing', 'seo', 'social media marketing', 'meta ads', 'facebook ads', 'google ads', 'freelancing marketing'],
    romanUrduKeywords: ['digital marketing course', 'seo sikhna hai', 'social media marketing', 'online marketing'],
    englishAnswer: `**Digital Marketing & SEO Freelancing:**\n\n- **Duration:** 3 Months (6 Hours / Week)\n- **Curriculum:** On-page & Off-page SEO, Keyword Research, Technical SEO, Meta Ads Manager (Facebook/Instagram advertising), Google Ads, Email Marketing, Content Strategy, and finding international business clients.\n- **Outcome:** Run digital ad campaigns, rank client websites on Google, and earn remotely.\n- **Fee:** 100% Free!`,
    romanUrduAnswer: `**Digital Marketing & SEO Freelancing Course:**\n\n- **Duration:** 3 Mahiney (6 Ghante / Hafta)\n- **Syllabus:** Search Engine Optimization (SEO), Google ranking, Facebook & Instagram ads chalana, content marketing, aur international businesses k liye digital marketing karna.\n- **Career:** Digital Marketer, SEO Specialist, Ads Manager.\n- **Fees:** 100% Muft!`,
  },

  // 15. WHICH COURSE SHOULD I CHOOSE
  {
    id: 'crs-guide',
    topic: 'Course Selection Guidance',
    category: 'courses',
    englishKeywords: ['which course is best', 'recommend a course', 'confused about course', 'what should i learn', 'best course for me', 'easy course'],
    romanUrduKeywords: ['konsa course best hai', 'mujhe konsa course karna chahiye', 'kisme zyada scope hai', 'asan course konsa hai'],
    englishAnswer: `**Which Course Should You Choose? Here is our personalized recommendation:**\n\n- 💻 **If you like logic, problem-solving, and building software:** Choose **Full Stack Web Development** or **Python & AI**.\n- 🎨 **If you are creative, artistic, and love visuals:** Choose **Graphic Designing & UI/UX**.\n- 📱 **If you dream of building smartphone applications:** Choose **Flutter Mobile App Development**.\n- 📈 **If you have a business, communication, or marketing mindset:** Choose **Digital Marketing & SEO**.\n- 🛡️ **If you are interested in internet security and networking:** Choose **Cyber Security**.\n\nAll courses have tremendous remote international freelancing demand!`,
    romanUrduAnswer: `**Aap k liye konsa course behtareen hai? Mukhtasir rehnumai:**\n\n- 💻 **Agar aap ko coding, logic aur software banane ka shoq hai:** **Full Stack Web Development** ya **Python & AI** muntakhib karein.\n- 🎨 **Agar aap creative hain aur designs/art pasand karte hain:** **Graphic Designing & UI/UX** aap k liye best hai.\n- 📱 **Agar aap mobile apps banana chahte hain:** **Flutter Mobile App Development** chunein.\n- 📈 **Agar aap communication aur business me achay hain:** **Digital Marketing & SEO** behtareen hai.\n- 🛡️ **Agar aap internet security aur networks mein dilchaspi rakhte hain:** **Cyber Security** chunein.\n\nTamam courses international freelancing mein be-inteha demand rakhte hain!`,
  },

  // 16. FEMALE BATCHES & SECURITY
  {
    id: 'cls-fem',
    topic: 'Dedicated Female Batches',
    category: 'classes',
    englishKeywords: ['female', 'girls', 'women', 'separate classes', 'female batch', 'pardah', 'secure environment', 'female timing'],
    romanUrduKeywords: ['larkiyon k liye alag class hai', 'female students', 'pardah ka mahol', 'larkiyon ki timing', 'girls batch'],
    englishAnswer: `**Dedicated Support for Female Students at Bano Qabil RYK:**\n\n- **Separate Batches:** We maintain dedicated, independent batches exclusively for female students.\n- **Female Faculty & Mentors:** Classes are guided by experienced female instructors and assistants.\n- **Pardah & Respectful Environment:** Campuses provide dignified, secure, and disciplined family-friendly learning spaces.\n- **Comfortable Timings:** Afternoon slots are specifically arranged for ease of commute and parent comfort.\n- **Freelancing Focus:** Special emphasis on home-based remote freelancing so educated females can earn dignified income from home!`,
    romanUrduAnswer: `**Larkiyon (Female Students) k liye Khasusiyat:**\n\n- **Alag Batches:** Larkiyon k liye mukammal alag aur dedicated classes hoti hain.\n- **Female Instructors:** Female batches k liye experienced female instructors aur lab assistants mojud hain.\n- **Pur-waqar Mahol:** Campuses par pardah, tehzeeb aur mukammal pur-waqar mahol faraham kiya jata hai.\n- **Munsaib Timings:** Dopahar aur asar k auqat mein classes rakhi jati hain taake aane jane mein koi dushwari na ho.\n- **Ghar Bethe Earning:** Ghar bethe Upwork aur Fiverr par kaam kar k izzat-dar rozi kamanay ki mukammal training di jati hai!`,
  },

  // 17. CLASS TIMINGS & SCHEDULE
  {
    id: 'cls-time',
    topic: 'Class Schedules & Days',
    category: 'classes',
    englishKeywords: ['class timings', 'schedule', 'days', 'hours', 'morning', 'evening', 'afternoon', 'weekend', 'classes per week'],
    romanUrduKeywords: ['class ki timing kya hai', 'classes kis waqt hoti hain', 'hafte me kitne din', 'subah ya sham', 'time table'],
    englishAnswer: `**Class Schedules & Timing Options:**\n\n- **Class Days:** 3 Days a Week\n  - Batch A: Monday, Wednesday, Friday\n  - Batch B: Tuesday, Thursday, Saturday\n- **Duration:** 2 Hours per class (hands-on practical workstation lab)\n- **Available Shifts:**\n  - **Morning Shift:** 09:00 AM – 11:00 AM & 11:00 AM – 01:00 PM\n  - **Afternoon Shift (Female Priority):** 02:00 PM – 04:00 PM\n  - **Evening Shift (Students & Job Holders):** 04:00 PM – 06:00 PM & 06:00 PM – 08:00 PM\n\nYou can select your preferred shift during online admission!`,
    romanUrduAnswer: `**Class Timings aur Schedule ki Tafseelat:**\n\n- **Classes k Din:** Hafte mein 3 Din\n  - Group 1: Peer, Budh, Juma (Mon, Wed, Fri)\n  - Group 2: Mangal, Jumerat, Hafta (Tue, Thu, Sat)\n- **Waqt:** Rozana 2 Ghante practical computer lab class\n- **Shifts:**\n  - **Subah ki Shift:** 09:00 AM se 11:00 AM & 11:00 AM se 01:00 PM\n  - **Dopahar ki Shift (Female Priority):** 02:00 PM se 04:00 PM\n  - **Sham ki Shift (Students aur Mulazmin k liye):** 04:00 PM se 06:00 PM & 06:00 PM se 08:00 PM\n\nAap apna pasandeeda time slot admission form mein muntakhib kar sakte hain!`,
  },

  // 18. PHYSICAL LABS VS ONLINE
  {
    id: 'cls-mode',
    topic: 'Physical Lab Classes vs Online',
    category: 'classes',
    englishKeywords: ['online or physical', 'class mode', 'can i study online', 'physical classes', 'lab attendance', 'where are classes held'],
    romanUrduKeywords: ['classes online hain ya physical', 'kya online parh skte hen', 'lab aana zaroori hai', 'ghar beth k class'],
    englishAnswer: `**Physical Classes in High-Tech Computer Labs:**\n\nAll Bano Qabil Rahim Yar Khan core classes are conducted **physically** in our state-of-the-art computer labs.\n\n**Why Physical Labs?**\n- 1-on-1 direct mentor assistance when you encounter programming bugs\n- Fast optical fiber internet and dedicated PC terminals\n- Real classroom peer learning and collaborative projects\n- Continuous power backup (UPS/Generators) in Rahim Yar Khan\n\nRecorded supplementary lectures and study materials are also provided online inside the Student Portal!`,
    romanUrduAnswer: `**Physical Lab Classes ki Maloomat:**\n\nBano Qabil Rahim Yar Khan ki tamam classes **physical computer labs** mein hoti hain.\n\n**Physical Classes k Fawaid:**\n- Ustad samnay beth kar code k bugs aur errors door karwata hai.\n- High-speed optical fiber internet aur har student k liye dedicated computer workstation.\n- Team projects aur real software house jaisa mahol.\n- Bijli ka mukammal backup (UPS / Generator).\n\nOnline Student Portal par study material aur recorded lectures bhi faraham kiye jatay hain!`,
  },

  // 19. LAPTOP REQUIREMENT
  {
    id: 'req-lap',
    topic: 'Is Laptop Mandatory?',
    category: 'classes',
    englishKeywords: ['laptop required', 'do i need laptop', 'computer necessary', 'pc required', 'without laptop', 'equipment needed'],
    romanUrduKeywords: ['laptop zaroori hai', 'kya laptop hona chahiye', 'baghair laptop k apply kar sakte hain', 'computer lazmi hai'],
    englishAnswer: `**Is a Personal Laptop Mandatory?**\n\n- **During Classes:** **NO!** Our campuses in Rahim Yar Khan are equipped with fully configured, high-performance computer workstations with all software and internet installed.\n- **For Home Practice:** Having your own personal laptop or desktop PC at home is highly beneficial for daily homework and freelancing practice, but **lack of a laptop will NOT disqualify you from admission**.\n- You can also utilize free lab practice hours at our campuses!`,
    romanUrduAnswer: `**Kya Laptop Hona Zaroori Hai?**\n\n- **Classes k Dauran:** **Bilkul Nahi!** Hamare campuses mein har talib-e-ilm k liye high-speed internet se les computer workstation mojud hai.\n- **Ghar par Practice k Liye:** Agar aap k paas ghar mein laptop ya PC ho to bohot faida hoga, lekin **laptop na hona admission mein rukawat nahi hai**.\n- Aap campus ki extra lab practice timing ka faida utha kar wahan bhi practice kar sakte hain!`,
  },

  // 20. CAMPUS LOCATIONS IN RYK
  {
    id: 'cmp-loc',
    topic: 'Campuses in District Rahim Yar Khan',
    category: 'campuses',
    englishKeywords: ['campus location', 'where is campus', 'address', 'ryk campus', 'location', 'branches', 'campuses in ryk', 'sadiqabad campus', 'khanpur'],
    romanUrduKeywords: ['campus kahan hai', 'address kya hai', 'branch kahan hai', 'rahim yar khan campus location', 'sadiqabad me kahan hai'],
    englishAnswer: `**Bano Qabil Campuses in District Rahim Yar Khan:**\n\n1. **Main Campus (Railway Road):**\n   - *Address:* Railway Road, Near Model Town, Rahim Yar Khan.\n   - *Facilities:* High-Tech Labs 1 & 2, Central Admissions Office, Counseling Desk.\n\n2. **City Tech Center (Khanpur Road):**\n   - *Address:* Khanpur Road, Opposite Govt Degree College, Rahim Yar Khan.\n   - *Facilities:* Web Engineering Labs, Seminar Auditorium.\n\n3. **Sadiqabad Sub-Campus:**\n   - *Address:* Allama Iqbal Road, Near Alkhidmat Complex, Sadiqabad.\n   - *Facilities:* Computer Lab & Female Cohort Training Wing.\n\nOffice Hours: Monday to Saturday (09:00 AM – 06:00 PM).`,
    romanUrduAnswer: `**Bano Qabil District Rahim Yar Khan k Campuses:**\n\n1. **Main Campus (Railway Road):**\n   - *Pata:* Railway Road, Nazd Model Town, Rahim Yar Khan.\n   - *Facilities:* Central Admission Desk, Advanced IT Labs 1 & 2.\n\n2. **City Tech Center (Khanpur Road):**\n   - *Pata:* Khanpur Road, Samnay Govt Degree College, Rahim Yar Khan.\n   - *Facilities:* Web & AI Lab, Seminar Hall.\n\n3. **Sadiqabad Sub-Campus:**\n   - *Pata:* Allama Iqbal Road, Nazd Alkhidmat Complex, Sadiqabad.\n   - *Facilities:* Modern Computer Lab aur Female Training Wing.\n\nOffice Timing: Peer ta Hafta (Monday - Saturday), Subah 9:00 AM se Sham 6:00 PM.`,
  },

  // 21. CONTACT & HELPLINE
  {
    id: 'cnt-01',
    topic: 'Contact Information & Helpline',
    category: 'contact',
    englishKeywords: ['contact', 'phone number', 'whatsapp', 'email', 'helpline', 'call', 'office phone', 'how to reach'],
    romanUrduKeywords: ['rabta number', 'phone number kya hai', 'whatsapp number', 'helpline number', 'office kahan hai', 'email'],
    englishAnswer: `**Official Contact & Helpline — Bano Qabil Rahim Yar Khan:**\n\n- 📞 **Helpline Phone:** +92 68 5871234\n- 📱 **Official WhatsApp:** +92 300 1234567\n- ✉️ **Email Address:** info@banoqabil-ryk.pk\n- 🌐 **Facebook Page:** [facebook.com/BanoQabilRYK](https://www.facebook.com/BanoQabilRYK/)\n- 📍 **Head Office:** Railway Road, Near Model Town, Rahim Yar Khan\n- ⏰ **Office Timings:** Monday to Saturday: 09:00 AM – 06:00 PM`,
    romanUrduAnswer: `**Bano Qabil Rahim Yar Khan Rabta aur Helpline:**\n\n- 📞 **Office Phone:** +92 68 5871234\n- 📱 **Official WhatsApp Helpline:** +92 300 1234567\n- ✉️ **Email:** info@banoqabil-ryk.pk\n- 🌐 **Official Facebook:** [facebook.com/BanoQabilRYK](https://www.facebook.com/BanoQabilRYK/)\n- 📍 **Office Pata:** Railway Road, Nazd Model Town, Rahim Yar Khan\n- ⏰ **Auqat-e-Kar:** Peer ta Hafta, Subah 9:00 AM se Sham 6:00 PM tak`,
  },

  // 22. APPLICATION TRACKING
  {
    id: 'trk-01',
    topic: 'Track Application Status',
    category: 'admissions',
    englishKeywords: ['track application', 'check status', 'reference number', 'application progress', 'how to track', 'track online'],
    romanUrduKeywords: ['application track kaise karein', 'status kaise check karein', 'reference number se check', 'mera admission status'],
    englishAnswer: `**How to Track Your Application Status:**\n\n1. Visit the **[Track Application](/track)** page.\n2. Enter your **Application Reference Number** (e.g. \`BQ-RYK-2026-00001\`).\n3. Enter your **CNIC or Mobile Number** for privacy verification.\n4. Click **"Track My Application"**.\n\nYou will instantly see your current admission status (Submitted, Under Review, Test Scheduled, or Selected) along with official admissions desk notices!`,
    romanUrduAnswer: `**Apna Application Status Check karne ka Tareeqa:**\n\n1. Website par **[Track Application](/track)** k safay par jayein.\n2. Apna **Application Reference Number** darj karein (maslan \`BQ-RYK-2026-00001\`).\n3. Apna **CNIC ya Mobile Number** verification k liye likhein.\n4. **"Track My Application"** par click karein.\n\nAap k samnay apka live status (Form Jama, Review, Test Schedule, ya Selected) foran aa jayega!`,
  },

  // 23. LOST REFERENCE NUMBER
  {
    id: 'trk-02',
    topic: 'Lost Reference Number Recovery',
    category: 'admissions',
    englishKeywords: ['lost reference number', 'forgot reference', 'dont have reference code', 'recover reference', 'lost code'],
    romanUrduKeywords: ['reference number gum ho gaya', 'code bhool gaya', 'reference number nahi mila', 'slip kho gayi'],
    englishAnswer: `**If You Lost Your Application Reference Number:**\n\nDon't worry! You can recover your application details easily:\n1. Check the SMS and WhatsApp message sent to your registered phone number at the time of submission.\n2. Go to **[Track Application](/track)** and input your registered CNIC number.\n3. Alternatively, contact our admissions desk at **+92 68 5871234** or WhatsApp **+92 300 1234567** with your CNIC number to retrieve your reference ID.`,
    romanUrduAnswer: `**Agar Reference Number Gum Ho Gaya Ho:**\n\nFikar na karein! Aap asani se apna record maloom kar sakte hain:\n1. Form submit karte waqt apke registered mobile number par jo SMS ya WhatsApp message aya tha usey check karein.\n2. Website par **[Track Application](/track)** safay par ja kar apna CNIC number likhein.\n3. Ya phir hamare helpline number **+92 68 5871234** ya WhatsApp **+92 300 1234567** par apna CNIC bhej kar reference number dobara hasil karein.`,
  },

  // 24. CERTIFICATE & VERIFICATION
  {
    id: 'crt-01',
    topic: 'Certificate & QR Verification',
    category: 'certificates',
    englishKeywords: ['certificate', 'diploma', 'sanad', 'verify certificate', 'qr code verification', 'is certificate recognized', 'degree'],
    romanUrduKeywords: ['certificate milega', 'sanad milegi', 'certificate verify kaise karein', 'sanad ki tasdeeq', 'qr code'],
    englishAnswer: `**Bano Qabil Certificates & QR Verification:**\n\n- **Certificate Issuance:** Upon successful completion of course modules, practical assignments, and final capstone project defense, students are awarded an accredited **Bano Qabil IT Diploma**.\n- **QR Code Verification:** Every issued certificate contains a tamper-proof QR code and unique Certificate ID.\n- **Public Verification Portal:** Employers, universities, and partners worldwide can verify credentials anytime at **[Verify Certificate](/verify-certificate)**.\n- **Grand Convocation:** Certificates are presented in a prestigious graduation ceremony!`,
    romanUrduAnswer: `**Sanad (Certificate) aur QR Tasdeeq ki Maloomat:**\n\n- **Sanad ka Husool:** Course mukammal hone, assignments pass karne aur final capstone project kamyabi se banane par student ko official **Bano Qabil IT Diploma** diya jata hai.\n- **Online QR Verification:** Har sanad par aik unique QR Code hota hai jisay dunya bhar k employers online verify kar sakte hain.\n- **Verification Page:** Website par **[Verify Certificate](/verify-certificate)** k page par ja kar sanad ka number likhein aur asal hone ki tasdeeq dekhein.\n- **Graduation Ceremony:** Yeh asnaad aik pur-waqar Convocation ceremony mein dastyab karwai jati hain!`,
  },

  // 25. JOBS & FREELANCING
  {
    id: 'job-01',
    topic: 'Jobs & Freelancing Opportunities',
    category: 'general',
    englishKeywords: ['job', 'jobs', 'freelancing', 'fiverr', 'upwork', 'earn money', 'dollar earning', 'placement', 'employment', 'career'],
    romanUrduKeywords: ['job milegi', 'kamai kaise hogi', 'freelancing kaise karenge', 'paisa kamana', 'dollar kamana', 'rozgar'],
    englishAnswer: `**Job & Freelancing Pathways After Course Completion:**\n\n- **Freelancing Coaching:** Every IT track includes dedicated training on **Upwork, Fiverr, and LinkedIn** to bid on international projects and earn in USD.\n- **Portfolio Building:** Students build 3 to 5 production-grade projects during the course to showcase to clients.\n- **Job Placement Desk:** Bano Qabil connects top graduating cohorts with software houses and businesses across Pakistan and remote employers.\n- **Software Agency Incubation:** Outstanding students receive mentorship to launch their own digital agencies in Rahim Yar Khan!`,
    romanUrduAnswer: `**Course k Baad Rozgar aur Freelancing ki Sahulat:**\n\n- **Freelancing Training:** Har course k sath **Upwork, Fiverr aur LinkedIn** par account banane aur international clients se dollars mein kamai karne ki practical training di jati hai.\n- **Live Portfolio:** Har student 3 se 5 live projects banata hai jo client ko dikhaye ja sakein.\n- **Job Assistance:** Top graduates ko Pakistan bhar k software houses aur tech companies mein jobs k liye refer kiya jata hai.\n- **Apni Agency Shuru Karein:** Kamyab students ko apni digital agency ya software company kholne k liye guidance milti hai!`,
  },

  // 26. DOCUMENTS REQUIRED
  {
    id: 'doc-01',
    topic: 'Documents Required for Admission',
    category: 'admissions',
    englishKeywords: ['documents required', 'what documents', 'papers needed', 'cnic copy', 'matric result card', 'photos'],
    romanUrduKeywords: ['documents kya chahiye', 'kya kagazat lagenge', 'dakhlay k liye documents', 'kya sath lana hai'],
    englishAnswer: `**Documents Required for Bano Qabil Admission & Test Verification:**\n\n1. Copy of Candidate's CNIC or NADRA B-Form.\n2. Copy of Father's / Guardian's CNIC.\n3. 2 Passport-sized photographs (blue/white background).\n4. Copy of Matric / Inter / Graduation mark sheet or certificate.\n5. Printed Application Form or Roll Number Slip.\n\nNote: Original documents are only required for physical verification during the final interview.`,
    romanUrduAnswer: `**Admission aur Test k liye Zaroori Dastawazat (Documents):**\n\n1. Umeedwar k CNIC ya NADRA B-Form ki copy.\n2. Walid ya Sarparast k CNIC ki copy.\n3. 2 adad passport size tasweerein.\n4. Matric ya Inter ki result card / certificate ki copy.\n5. Online Application Form / Roll Number Slip ka print.\n\nNote: Asal (original) documents sirf final interview k waqt tasdeeq k liye dikhane hotay hain.`,
  },

  // 27. UNIVERSITY / COLLEGE STUDENTS
  {
    id: 'std-uni',
    topic: 'Can University or College Students Join?',
    category: 'admissions',
    englishKeywords: ['university student', 'college student', 'job holder', 'working professional', 'can i join if studying', 'part time'],
    romanUrduKeywords: ['kya university wale parh skte hen', 'college k sath kr skty hen', 'job wale join kr skty hen', 'mulazmat'],
    englishAnswer: `**Yes, University and College Students can certainly join!**\n\nMany of our top graduates are college or university students who learn practical IT skills alongside their regular academic studies. Our flexible shifts (Late Afternoon and Evening: 04:00 PM – 08:00 PM) are designed specifically so your college/university attendance is not disturbed!`,
    romanUrduAnswer: `**Jee haan, University aur College students bilkul join kar sakte hain!**\n\nHamare bohot se kamyab students college ya university k sath sham k auqat mein IT course karte hain. Hamari Evening shifts (Sham 4:00 PM se 8:00 PM) khas tor par students aur job holders k liye hain taake aap ki subah ki taleem ya naukri mutasir na ho!`,
  },

  // 28. WHAT IF I FAIL TEST
  {
    id: 'test-fail',
    topic: 'What Happens if I Fail the Test?',
    category: 'test',
    englishKeywords: ['fail test', 'if i fail', 'what if not selected', 'reapply', 'second chance', 're test'],
    romanUrduKeywords: ['agar test fail ho gaya', 'select na hua to', 'dobara apply kr skte hen', 'dusra chance'],
    englishAnswer: `**What If You Don't Clear on the First Attempt?**\n\nDon't be discouraged! Bano Qabil runs regular cohort cycles throughout the year.\n1. Candidates who do not qualify for their first choice course are often offered alternative skill tracks based on aptitude.\n2. You are fully eligible to re-apply in the subsequent batch intake.\n3. Free digital literacy workshops are conducted to help you clear the next evaluation!`,
    romanUrduAnswer: `**Agar pehli bar test clear na ho to kya karein?**\n\nHimmat na haarein! Bano Qabil saal bhar naye batches shuru karta rehta hai:\n1. Agar pehle pasandeeda course mein marks kam hon to aptitude k mutabiq doosra course offer kiya jata hai.\n2. Aap agle batch mein dobara 100% free apply kar sakte hain.\n3. Hamari basic preparation workshops se faida utha kar agli bar behtar tayari kar sakte hain!`,
  },

  // 29. CAN I APPLY IN MULTIPLE COURSES
  {
    id: 'adm-multi',
    topic: 'Can I Apply for Multiple Courses?',
    category: 'admissions',
    englishKeywords: ['multiple courses', 'two courses', 'can i choose two courses', 'how many courses can i apply', 'more than one'],
    romanUrduKeywords: ['do course kar sakte hain', 'aik se zyada course', 'kya 2 courses choose kar sakte hen'],
    englishAnswer: `**Course Selection Policy:**\n\nYou can select **one 1st Preference Course** and **one 2nd Preference Course** during your online application.\n\nDue to intensive hands-on lab requirements, students are enrolled in **one course at a time** per batch to ensure maximum focus, practical mastery, and successful graduation. Once you graduate from your first course, you are welcome to apply for an advanced track!`,
    romanUrduAnswer: `**Aik se Zyada Courses ka Qanoon:**\n\nAap admission form mein aik **Pehli Tarjeeh (1st Preference)** aur aik **Doosri Tarjeeh (2nd Preference)** muntakhib kar sakte hain.\n\nChunkay har course mein 2 ghante rozana practical lab training hoti hai, is liye aik waqt mein **aik hi course** mein admission diya jata hai taake aap ka pura dhyan practical par rahe. Aik course mukammal kar k certificate lene k baad aap agla advanced course kar sakte hain!`,
  },

  // 30. CONVOCATION & GRADUATION CEREMONY
  {
    id: 'gen-conv',
    topic: 'Grand Convocation Ceremony',
    category: 'general',
    englishKeywords: ['convocation', 'graduation ceremony', 'diploma distribution', 'shield distribution', 'event photos', 'grand ceremony'],
    romanUrduKeywords: ['convocation kab hogi', 'graduation ceremony', 'sanad taqseem', 'ceremony kahan hoti hai', 'event'],
    englishAnswer: `**Bano Qabil Grand Convocation & Diploma Ceremony:**\n\nCertified graduates celebrate their achievement in an annual prestigious **Grand Convocation Ceremony** in Rahim Yar Khan.\n- Graduates wear official academic caps and gowns.\n- Prominent academic patrons, tech leaders, and Alkhidmat leadership award certificates.\n- Top cohort achievers and successful freelancers are honored with distinction shields.\n- Check out real convocation photos right on our homepage showcase!`,
    romanUrduAnswer: `**Bano Qabil Grand Convocation aur Sanad Taqseem:**\n\nCourse pass karne walay tamam certified graduates k liye Rahim Yar Khan mein aik pur-shikoh **Annual Convocation Ceremony** munaqid ki jati hai:\n- Tamam graduates official graduation robes aur caps pehante hain.\n- Namwar shakhsiyat aur Alkhidmat leadership asnaad taqseem karti hai.\n- Top performers aur kamyab freelancers ko distinction shields se nawaza jata hai.\n- Asal convocation ki tasweerein hamari website k home page par sliding showcase mein dekhi ja sakti hain!`,
  },
];

// Helper: Detect if user query is in Roman Urdu or English
export const detectLanguage = (query: string): 'roman_urdu' | 'english' => {
  const q = query.toLowerCase();
  const romanUrduIndicators = [
    'kya', 'kia', 'hai', 'hy', 'hain', 'hen', 'kese', 'kaise', 'kahan', 'kab',
    'shuru', 'hoga', 'hogi', 'honge', 'krna', 'karna', 'karein', 'kren', 'karin',
    'paisa', 'paise', 'pese', 'pesay', 'fees', 'free', 'muft', 'dakhla', 'dakhlay',
    'daakhla', 'parhai', 'parhna', 'kitni', 'kitna', 'chahiye', 'chahye', 'zaruri',
    'zaroori', 'larki', 'larkiyon', 'larke', 'larkon', 'matric', 'inter', 'sanad',
    'bano qabil', 'madad', 'rabta', 'batao', 'bataen', 'bataein', 'milega', 'milegi',
    'walay', 'wale', 'mein', 'me', 'se', 'say', 'ko', 'ka', 'ki', 'ke', 'aur', 'or',
    'nahi', 'nhn', 'nhi', 'hota', 'hoti', 'ye', 'yeh', 'konsa', 'konse', 'achi', 'acha',
    'umer', 'umr', 'age', 'kahan', 'kidhar', 'kdr', 'pta', 'pata', 'number', 'numbr'
  ];

  let romanUrduMatches = 0;
  for (const word of romanUrduIndicators) {
    // Word boundary match
    const regex = new RegExp(`\\b${word}\\b`, 'i');
    if (regex.test(q)) {
      romanUrduMatches++;
    }
  }

  return romanUrduMatches >= 1 ? 'roman_urdu' : 'english';
};

// Advanced Multi-Tier Natural Language Matching Engine
export const queryAssistantEngine = (
  userMessage: string,
  preferredLanguage?: 'roman_urdu' | 'english' | 'auto'
): { answer: string; matchedTopic: string; language: 'roman_urdu' | 'english' } => {
  const query = userMessage.toLowerCase().trim();
  const detectedLang = detectLanguage(query);
  const activeLang = (!preferredLanguage || preferredLanguage === 'auto') ? detectedLang : preferredLanguage;

  // 1. Exact match for specific courses
  const courseKeywords: Record<string, { en: string; ur: string }> = {
    'web': {
      en: '**Full Stack Web Development (MERN):** 4 Months intensive physical lab program teaching React, Node.js, Express, MongoDB, and Git. [View Web Course Details](/courses/full-stack-web-development)',
      ur: '**Full Stack Web Development (MERN):** 4 Mahiney ka practical lab course jisme React, Node.js, Express, MongoDB aur freelancing sikhai jati hai. [Web Course ki Tafseelat](/courses/full-stack-web-development)'
    },
    'python': {
      en: '**Python & Applied Artificial Intelligence:** 4 Months course covering Python, Machine Learning, Data handling, and AI Prompt Engineering. [View Python AI Details](/courses/python-applied-ai)',
      ur: '**Python & Applied Artificial Intelligence:** 4 Mahiney ka course jisme Python coding, Machine Learning aur AI tools sikhaye jatay hain. [Python AI Course Dekhein](/courses/python-applied-ai)'
    },
    'graphic': {
      en: '**Graphic Designing & UI/UX:** 4 Months practical course covering Adobe Photoshop, Illustrator, and Figma wireframing. [View Graphic Design Details](/courses/graphic-designing-ui-ux)',
      ur: '**Graphic Designing & UI/UX:** 4 Mahiney ka practical course jisme Photoshop, Illustrator aur Figma se professional designs banana sikhaya jata hai. [Graphic Design Tafseelat](/courses/graphic-designing-ui-ux)'
    },
    'flutter': {
      en: '**Flutter Mobile App Development:** 4 Months hands-on track for iOS and Android cross-platform mobile apps. [View Flutter Details](/courses/flutter-mobile-app-development)',
      ur: '**Flutter Mobile App Development:** 4 Mahiney ka course jisme Android aur iPhone dono k liye apps banana sikhaya jata hai. [Flutter Course Dekhein](/courses/flutter-mobile-app-development)'
    },
    'cyber': {
      en: '**Cyber Security & Ethical Hacking:** 4 Months network security, ethical testing, and defense training. [View Cyber Security Details](/courses/cyber-security-defense)',
      ur: '**Cyber Security & Ethical Hacking:** 4 Mahiney ka practical course jisme network security aur ethical defense sikhai jati hai. [Cyber Security Dekhein](/courses/cyber-security-defense)'
    },
    'marketing': {
      en: '**Digital Marketing & SEO:** 3 Months track for Search Engine Optimization, Meta Ads, and remote client acquisition. [View Digital Marketing Details](/courses/digital-marketing-seo)',
      ur: '**Digital Marketing & SEO:** 3 Mahiney ka course jisme Google SEO, Meta/Facebook Ads aur international freelancing sikhai jati hai. [Digital Marketing Tafseelat](/courses/digital-marketing-seo)'
    }
  };

  for (const [key, details] of Object.entries(courseKeywords)) {
    if (query.includes(key)) {
      return {
        answer: activeLang === 'roman_urdu' ? details.ur : details.en,
        matchedTopic: `${key.toUpperCase()} IT Course`,
        language: activeLang,
      };
    }
  }

  // 2. High-scoring knowledge base keyword search
  let bestEntry: KnowledgeEntry | null = null;
  let highestScore = 0;

  for (const entry of KNOWLEDGE_BASE) {
    let score = 0;
    const allKeywords = [...entry.englishKeywords, ...entry.romanUrduKeywords];

    for (const kw of allKeywords) {
      const kwLower = kw.toLowerCase();
      // Exact phrase match gives high points
      if (query.includes(kwLower)) {
        score += kwLower.split(' ').length * 4;
      } else {
        // Individual word overlap
        const words = kwLower.split(' ');
        for (const w of words) {
          if (w.length > 2 && query.split(/\s+/).includes(w)) {
            score += 2;
          }
        }
      }
    }

    if (score > highestScore) {
      highestScore = score;
      bestEntry = entry;
    }
  }

  if (bestEntry && highestScore >= 3) {
    return {
      answer: activeLang === 'roman_urdu' ? bestEntry.romanUrduAnswer : bestEntry.englishAnswer,
      matchedTopic: bestEntry.topic,
      language: activeLang,
    };
  }

  // 3. Fallback for unhandled queries (Tailored gracefully in Roman Urdu or English)
  if (activeLang === 'roman_urdu') {
    return {
      answer: `Bano Qabil Rahim Yar Khan Helpline Assistant aap ki khidmat mein hazir hai! 😊\n\nAap mujh se in ahem cheezon k baray mein pooch sakte hain:\n- 📝 **Admission:** Apply karne ka tarika, aakhri tareekh, eligibility\n- 🎓 **Courses:** Web Dev, Python AI, Graphic Design, Flutter, Cyber Security\n- 📅 **Entry Test:** Syllabus, Roll No Slip, Test centers\n- 🏢 **Campuses:** Railway Road Main Campus, Khanpur Road, Sadiqabad\n- 📞 **Helpline:** Phone: **+92 68 5871234** | WhatsApp: **+92 300 1234567**\n\nBaraye meharbani apna sawal wazeh alfaz mein likhein taake main foran jawab de sakoon!`,
      matchedTopic: 'Help Desk',
      language: 'roman_urdu',
    };
  }

  return {
    answer: `Thank you for reaching out to **Bano Qabil Rahim Yar Khan Assistant**! 😊\n\nI can assist you with:\n- 📝 **Admissions:** [How to Apply Online](/apply), Eligibility, Deadlines\n- 🎓 **IT Courses:** [Explore Available Courses](/courses)\n- 📅 **Entry Test:** Syllabus, Roll No Slips, Test Locations in RYK\n- 🏢 **Campuses:** Railway Road, Khanpur Road, Sadiqabad\n- 📞 **Helpline:** Phone: **+92 68 5871234** | WhatsApp: **+92 300 1234567**\n\nPlease rephrase your query or select one of the quick suggestions below so I can assist you right away!`,
    matchedTopic: 'Help Desk',
    language: 'english',
  };
};
