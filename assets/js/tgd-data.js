/**
 * TGD - The Good Doctors | Central Data Store & Global Config
 * Unified Local Data Management System with Pre-seeded Authentic Content
 * Extracted directly from the Official TGD 5-Year Annual Newsletter (2021 - 2026)
 * Faculty of Medicine - Yarmouk University, Irbid, Jordan
 */

const TGD_LINKS = {
  email: "thegooddoctors20@gmail.com",
  instagram: "https://www.instagram.com/tgd_jo",
  youtube: "https://www.youtube.com/@thegooddoctors-tgd",
  linkedin: "https://www.linkedin.com/company/the-good-doctorsjo/",
  facebook: "https://www.facebook.com/share/19Dz6x5ga1/",
  telegram: "https://t.me/+2KKpjEHAyq02NDI8",
  nahno: "https://www.nahno.org/ngo/The-Good-Doctors-Initiative-79548"
};
window.TGD_LINKS = TGD_LINKS;

const TGD_STATS = {
  volunteerContributions: "1,200+", // TODO: confirm from Year 5 Annual Newsletter
  yearsActive: "5 Years", // TODO: confirm from Year 5 Annual Newsletter
  workshopsAndCampaigns: "28+", // TODO: confirm from Year 5 Annual Newsletter
  medicalStudentsReached: "4,500+", // TODO: confirm from Year 5 Annual Newsletter
  year5Activities: "36", // TODO: confirm from Year 5 Annual Newsletter
  year5VolunteerHours: "+570", // TODO: confirm from Year 5 Annual Newsletter
  year5CommunityReach: "+24K", // TODO: confirm from Year 5 Annual Newsletter
  year5Volunteers: "+270", // TODO: confirm from Year 5 Annual Newsletter
  year5Partnerships: "10", // TODO: confirm from Year 5 Annual Newsletter
  youtubeVideos: "1,090+", // TODO: confirm from Year 5 Annual Newsletter
  youtubeViews: "+429K", // TODO: confirm from Year 5 Annual Newsletter
  youtubeSubscribers: "3.3K+" // TODO: confirm from Year 5 Annual Newsletter
};
window.TGD_STATS = TGD_STATS;

const STORAGE_KEYS = {
  RESOURCES: 'tgd_academic_resources_v2',
  NEWS: 'tgd_news_activities_v2',
  EVENTS: 'tgd_clinical_events_v2',
  TEAM: 'tgd_team_members_v2',
  APPLICATIONS: 'tgd_membership_applications_v2',
  BOOKMARKS: 'tgd_user_bookmarks_v2',
  USER_YEAR: 'tgd_preferred_year_v2',
  VIDEOS: 'tgd_youtube_videos_v2',
  PLAYLISTS: 'tgd_youtube_playlists_v2',
  REPORTS: 'tgd_annual_reports_v2',
  STAGING: 'tgd_staged_extracts_v2',
  CONFIG: 'tgd_platform_config_v2',
  QUIZZES: 'tgd_academic_quizzes_v2',
  TICKER: 'tgd_home_ticker_v2',
  POPUP_ANNOUNCEMENTS: 'tgd_popup_announcements_v2',
  QUESTION_BANK: 'tgd_central_question_bank_v1',
  QUIZ_SESSIONS: 'tgd_quiz_sessions_v1'
};

// ==============================================================
// 1. AUTHENTIC EXECUTIVE LEADERSHIP TEAM (Extracted from Newsletter Page 5)
// ==============================================================
const INITIAL_TEAM = [
  // GOVERNANCE - مجلس الإدارة
  {
    id: 'tm-1',
    name: 'Huthaifa Magableh',
    nameAr: 'حذيفة مقابلة',
    role: 'Chief Executive Officer',
    roleAr: 'المدير التنفيذي',
    department: 'Governance',
    departmentAr: 'مجلس الإدارة',
    tier: 'governance',
    year: 'Faculty of Medicine - Yarmouk University',
    yearAr: 'كلية الطب - جامعة اليرموك',
    bio: 'يقود الرؤية الاستراتيجية والمأسسة وتطوير المبادرة نحو مرحلة جديدة من الاعتماد الوطني والأثر المجتمعي المستدام.',
    specialtyInterest: 'Healthcare Leadership & Clinical Excellence',
    image: 'assets/images/team/huthaifa-magableh.jpg',
    email: '',
    linkedin: ''
  },
  {
    id: 'tm-2',
    name: 'Elana Ibdah',
    nameAr: '\u0625\u0644\u0627\u0646\u0627 \u0625\u0628\u062f\u0627\u062d',
    role: 'Governance & Administrative Body',
    roleAr: '\u0627\u0644\u0647\u064a\u0626\u0629 \u0627\u0644\u0625\u062f\u0627\u0631\u064a\u0629 \u0648\u0627\u0644\u062d\u0648\u0643\u0645\u0629',
    department: 'Governance',
    departmentAr: 'مجلس الإدارة',
    tier: 'governance',
    year: 'Faculty of Medicine - Yarmouk University',
    yearAr: 'كلية الطب - جامعة اليرموك',
    bio: 'تنسيق عمليات الأقسام التنفيذية الستة وضمان تكامل الجهود بين التعليم الطبي وصحة المجتمع والموارد البشرية.',
    specialtyInterest: 'Medical Education & Governance',
    image: 'assets/images/team/elana-ibdah.jpg',
    email: '',
    linkedin: ''
  },
  {
    id: 'tm-3',
    name: 'Ahmad Sanajleh',
    nameAr: 'أحمد سناجلة',
    role: 'Chief Operating Officer',
    roleAr: 'مدير العمليات',
    department: 'Governance',
    departmentAr: 'مجلس الإدارة',
    tier: 'governance',
    year: 'Faculty of Medicine - Yarmouk University',
    yearAr: 'كلية الطب - جامعة اليرموك',
    bio: 'إدارة العمليات الميدانية واللوجستية وتنظيم الفعاليات والمؤتمرات وحملات المسح الصحي الميدانية.',
    specialtyInterest: 'Clinical Operations & Emergency Response',
    image: 'assets/images/team/ahmad-sanajleh.jpg',
    email: '',
    linkedin: ''
  },

  // LEADERSHIP TEAM - قادة الأقسام
  {
    id: 'tm-4',
    name: 'Ahmad Dwiri',
    nameAr: 'أحمد دويري',
    role: 'Media Director',
    roleAr: 'مدير الإعلام',
    department: 'Media & Digital Production',
    departmentAr: 'الإعلام والإنتاج الرقمي',
    tier: 'director',
    year: 'Faculty of Medicine - Yarmouk University',
    yearAr: 'كلية الطب - جامعة اليرموك',
    bio: 'إدارة قنوات الإعلام الرقمي، والمحتوى المرئي لقناة اليوتيوب وتغطية الفعاليات والمؤتمرات الطبية.',
    specialtyInterest: 'Medical Media, Podcasting & Health Communications',
    image: 'assets/images/team/ahmad-dwiri.jpg',
    email: '',
    linkedin: ''
  },
  {
    id: 'tm-5',
    name: 'Abd Alfattah Abo Al Haija',
    nameAr: 'عبد الفتاح أبو الهيجاء',
    role: 'Media Director',
    roleAr: 'مدير الإعلام',
    department: 'Media & Digital Production',
    departmentAr: 'الإعلام والإنتاج الرقمي',
    tier: 'director',
    year: 'Faculty of Medicine - Yarmouk University',
    yearAr: 'كلية الطب - جامعة اليرموك',
    bio: 'قيادة إنتاج سلاسل الفيديو والريلز التوعوية والإشراف على الهوية البصرية لمنصات المبادرة.',
    specialtyInterest: 'Visual Medical Communication & Creative Design',
    image: 'assets/images/team/abdalfattah-aboalhaija.jpg',
    email: '',
    linkedin: ''
  },
  {
    id: 'tm-6',
    name: 'Lina Alrfaiah',
    nameAr: 'لينا الرفاعية',
    role: 'Community Director',
    roleAr: 'مديرة صحة المجتمع',
    department: 'Community Health',
    departmentAr: 'صحة المجتمع والميدان',
    tier: 'director',
    year: 'Faculty of Medicine - Yarmouk University',
    yearAr: 'كلية الطب - جامعة اليرموك',
    bio: 'تخطيط وتنفيذ الأيام الطبية الميدانية في المدارس ودور الرعاية، وحملات التوعية الصحية مثل سرطان الثدي والرضاعة الطبيعية.',
    specialtyInterest: 'Preventive Medicine & Maternal-Child Health',
    image: 'assets/images/team/lina-alrfaiah.jpg',
    email: '',
    linkedin: ''
  },
  {
    id: 'tm-7',
    name: 'Donia Dojan',
    nameAr: 'دنيا دوجان',
    role: 'Academic Manager',
    roleAr: 'مديرة أكاديمية',
    department: 'Academic Education',
    departmentAr: 'التعليم الطبي والسنوات السريرية',
    tier: 'manager',
    year: 'Faculty of Medicine - Yarmouk University',
    yearAr: 'كلية الطب - جامعة اليرموك',
    bio: 'إدارة المحتوى الأكاديمي للدفعات، ومراجعة التلخيصات الطبية المعتمدة، وبنوك الأسئلة للمرحلة الأساسية والسريرية.',
    specialtyInterest: 'Internal Medicine & Medical Pedagogy',
    image: 'assets/images/team/donia-dojan.jpg',
    email: '',
    linkedin: ''
  },
  {
    id: 'tm-8',
    name: 'Leen Kamal',
    nameAr: 'لين كمال',
    role: 'Academic Manager',
    roleAr: 'مديرة أكاديمية',
    department: 'Academic Education',
    departmentAr: 'التعليم الطبي والسنوات السريرية',
    tier: 'manager',
    year: 'Faculty of Medicine - Yarmouk University',
    yearAr: 'كلية الطب - جامعة اليرموك',
    bio: 'الإشراف على دورات الشروحات الطبية المسجلة على يوتيوب وتنظيم محطات الـ OSCE التفاعلية للطلبة.',
    specialtyInterest: 'Pediatrics & Clinical OSCE Simulation',
    image: 'assets/images/team/leen-kamal.jpg',
    email: '',
    linkedin: ''
  },
  {
    id: 'tm-9',
    name: 'Ghazal Melhem',
    nameAr: 'غزل ملحم',
    role: 'Community Manager',
    roleAr: 'مديرة صحة المجتمع',
    department: 'Community Health',
    departmentAr: 'صحة المجتمع والميدان',
    tier: 'manager',
    year: 'Faculty of Medicine - Yarmouk University',
    yearAr: 'كلية الطب - جامعة اليرموك',
    bio: 'التنسيق الميداني مع المستشفيات والشركاء الوطنيين (مستشفى رحمة، مركز الحسين للسرطان، الجمعيات الخيرية).',
    specialtyInterest: 'Community Health & Oncology Advocacy',
    image: 'assets/images/team/ghazal-melhem.jpg',
    email: '',
    linkedin: ''
  }
];

// ==============================================================
// 2. AUTHENTIC ACTIVITIES & NEWS (Extracted from Newsletter)
// ==============================================================
const INITIAL_NEWS = [
  {
    id: 'act-abwab-alelm',
    title: 'اليوم الطبي المدرسي الشامل في مدرسة أبواب العلم للتميز وفحص 210 طلاب',
    titleEn: 'Comprehensive School Health Day at Abwab Al-Elm: 210 Students Screened',
    category: 'Community Health Campaigns',
    categoryAr: 'صحة المجتمع والميدان',
    date: '29 أيلول 2026',
    dateEn: '29 Sep 2026',
    location: 'مدرسة أبواب العلم للتميز - إربد',
    locationEn: 'Abwab Al-Elm School of Excellence, Irbid',
    author: 'فريق صحة المجتمع - TGD',
    image: 'assets/images/activities/abwab-alelm-screening.jpg',
    gallery: [
      'assets/images/activities/abwab-alelm-screening.jpg',
      'assets/images/activities/abwab-alelm-dental.jpg'
    ],
    summary: 'قدّم 15 متطوعاً من طلبة كلية الطب جلسات توعوية في الإسعافات الأولية للجروح والحروق، ومحطة فحص طبي عام (قياس الطول، الوزن، مؤشر كتلة الجسم BMI، فحص شحوب الملتحمة لفقر الدم)، وفحص أسنان للأطفال بالتعاون مع فريق Bond.',
    content: `
      <p class="lead font-medium text-lg text-slate-700 mb-4">في إطار رسالة "الطب في خدمة المجتمع"، نفذت مبادرة The Good Doctors يوماً طبياً ومسحاً صحياً شاملاً لطلبة الصفوف الأولى في مدرسة أبواب العلم للتميز في إربد.</p>
      
      <h3 class="text-xl font-bold text-[#0B1B3D] mt-6 mb-3">محطات الفحص الميداني</h3>
      <p class="text-slate-600 mb-4">شارك 15 متطوعاً من طلبة كلية الطب في جامعة اليرموك، وأقاموا محطات فحص سريري متكاملة شملت:</p>
      <ul class="list-disc pl-6 space-y-2 text-slate-600 mb-6">
        <li><strong>محطة الفحص الطبي العام:</strong> قياس الطول والوزن وحساب مؤشر كتلة الجسم (BMI) لاكتشاف سوء التغذية والسمنة المبكرة.</li>
        <li><strong>فحص فقر الدم (Anemia Screening):</strong> الكشف عن شحوب الملتحمة والأعراض السريرية لفقر الدم.</li>
        <li><strong>فحص صحة الفم والأسنان:</strong> بالتعاون مع فريق Bond من كلية طب الأسنان.</li>
        <li><strong>ورشات الإسعافات الأولية:</strong> تدريب الأطفال على التعامل الأولي مع الحروق والجروح والرعاف.</li>
      </ul>

      <h3 class="text-xl font-bold text-[#0B1B3D] mt-6 mb-3">الأثر والنتائج الموثقة</h3>
      <div class="grid grid-cols-2 sm:grid-cols-3 gap-4 my-6">
        <div class="p-4 rounded-xl bg-teal-50 border border-teal-200 text-center">
          <div class="text-2xl font-black text-teal-800">210</div>
          <div class="text-xs text-teal-600 font-semibold mt-1">طالباً وطالبة مستفيدين</div>
        </div>
        <div class="p-4 rounded-xl bg-teal-50 border border-teal-200 text-center">
          <div class="text-2xl font-black text-teal-800">80</div>
          <div class="text-xs text-teal-600 font-semibold mt-1">خضعوا للفحص السريري الشامل</div>
        </div>
        <div class="p-4 rounded-xl bg-teal-50 border border-teal-200 text-center">
          <div class="text-2xl font-black text-teal-800">15</div>
          <div class="text-xs text-teal-600 font-semibold mt-1">طبيباً متطوعاً من اليرموك</div>
        </div>
      </div>
    `,
    metrics: { beneficiaries: 210, examined: 80, volunteers: 15 },
    partners: ['Bond - كلية طب الأسنان', 'مدرسة أبواب العلم للتميز']
  },
  {
    id: 'act-target-ai',
    title: 'مؤتمر TARGET للذكاء الاصطناعي في الرعاية الصحية: حين يلتقي الطب بالتكنولوجيا',
    titleEn: 'TARGET Conference: AI in Healthcare – Where Medicine Meets Technology',
    category: 'AI in Healthcare & Technology',
    categoryAr: 'الذكاء الاصطناعي والتطوير المهني',
    date: '19 تشرين الثاني 2025',
    dateEn: '19 Nov 2025',
    location: 'مدرج كلية الطب - جامعة اليرموك',
    locationEn: 'Faculty of Medicine Auditorium, Yarmouk University',
    author: 'اللجنة الأكاديمية والتكنولوجية - TGD',
    image: 'assets/images/activities/target-ai-keynote.jpg',
    gallery: [
      'assets/images/activities/target-ai-keynote.jpg',
      'assets/images/activities/target-ai-students.jpg'
    ],
    summary: 'افتتحنا عامنا الخامس بإطلاق فعالية TARGET بالتعاون مع كلية الطب، بحضور رئيس الجامعة أ.د. مالك الشرايري والعميد أ.د. سهاد الجندي، ومحاضرة رئيسية للدكتور إياد سلطان، وعرض أربعة مشاريع طلابية مبتكرة.',
    content: `
      <p class="lead font-medium text-lg text-slate-700 mb-4">في نقلة نوعية للتعليم الطبي في شمال المملكة، نظمت The Good Doctors بالتعاون مع كلية الطب في جامعة اليرموك مؤتمر TARGET الأول لدمج الذكاء الاصطناعي في الممارسة السريرية.</p>

      <h3 class="text-xl font-bold text-[#0B1B3D] mt-6 mb-3">حضور أكاديمي رفيع</h3>
      <p class="text-slate-600 mb-4">شهد الحفل حضور رئيس جامعة اليرموك أ.د. مالك الشرايري، والعين أ.د. سهاد الجندي، وأعضاء الهيئة التدريسية وجمهور واسع من طلبة الطب والهندسة وتكنولوجيا المعلومات. وقدّم د. إياد سلطان محاضرة رئيسية موسعة بعنوان "AI in Healthcare: Opportunities, Ethics, and Horizons".</p>

      <h3 class="text-xl font-bold text-[#0B1B3D] mt-6 mb-3">المشاريع الطلابية الفائزة المعروضة</h3>
      <ul class="list-disc pl-6 space-y-2 text-slate-600 mb-6">
        <li><strong>I-CURE for Preventive Medicine:</strong> نماذج تعلم آلي للتنبؤ بعوامل الخطر للأمراض المزمنة قبل ظهور الأعراض.</li>
        <li><strong>Epilepsy Track:</strong> خوارزميات تحليل الإشارات العصبية اللحظية للكشف المبكر عن نوبات الصرع.</li>
        <li><strong>Breast Cancer Prediction:</strong> أنظمة رؤية حاسوبية لدعم قراءة تصوير الثدي الشعاعي (Mammogram).</li>
        <li><strong>Neural Signals to Speech:</strong> تحويل الإشارات العصبية الدماغية إلى أصوات للمرضى فاقدي النطق.</li>
      </ul>
    `,
    metrics: { attendees: 320, projects: 4, speakers: 3 },
    partners: ['كلية الطب - جامعة اليرموك', 'مركز الحسين للسرطان']
  },
  {
    id: 'act-pediatric-cancer',
    title: 'حملة أيلول الذهبي لسرطان الأطفال في مستشفى الأميرة رحمة ومركز الحسين للسرطان',
    titleEn: 'Golden September: Pediatric Cancer Awareness Drive at Princess Rahma Hospital',
    category: 'Community Health Campaigns',
    categoryAr: 'صحة المجتمع والميدان',
    date: '23 - 29 أيلول 2026',
    dateEn: '23 - 29 Sep 2026',
    location: 'مستشفى الأميرة رحمة التعليمي للأطفال & مركز الحسين للسرطان',
    locationEn: 'Princess Rahma Pediatric Hospital & King Hussein Cancer Center',
    author: 'فريق صحة المجتمع - TGD',
    image: 'assets/images/activities/cancer-awareness-rahma.jpg',
    gallery: [
      'assets/images/activities/cancer-awareness-rahma.jpg',
      'assets/images/activities/cancer-khcf-booth.jpg'
    ],
    summary: 'أسبوع توعوي وترفيهي مكثف شمل كشكاً توعوياً للكشف المبكر استهدف قرابة 100 عائلة في مستشفى رحمة، وبوثاً رسمياً في فعالية أيلول الذهبي بمركز الحسين للسرطان بعمان، مع توزيع الهدايا والرسم على وجوه الأطفال.',
    content: `
      <p class="lead font-medium text-lg text-slate-700 mb-4">تحت شعار "أبطال صغار... وأمل أكبر من المرض"، قاد طلبة The Good Doctors حملة أيلول الذهبي السنوية للتوعية بسرطانات الأطفال الأكثر انتشاراً في الأردن.</p>
      
      <h3 class="text-xl font-bold text-[#0B1B3D] mt-6 mb-3">محطتا الحملة: إربد وعمان</h3>
      <p class="text-slate-600 mb-4">توزعت فعاليات الحملة على محطتين رئيسيتين:</p>
      <ul class="list-disc pl-6 space-y-2 text-slate-600 mb-6">
        <li><strong>المحطة الأولى (مستشفى الأميرة رحمة التعليمي - 23 أيلول):</strong> إقامة أكشاك توعوية للأهالي حول علامات الإنذار المبكرة، وتوزيع هدايا ورسم على وجوه الأطفال المنومين ومحاربي السرطان لإدخال البهجة إلى قلوبهم.</li>
        <li><strong>المحطة الثانية (مركز الحسين للسرطان - 29 أيلول):</strong> تلبية دعوة المركز الرسمية والمشاركة بجناح تثقيفي تفاعلي ورسائل دعم بالبالونات الملونة لأبطالنا الصغار.</li>
      </ul>
    `,
    metrics: { familiesReached: 100, volunteers: 18, hospitals: 2 },
    partners: ['مؤسسة ومركز الحسين للسرطان', 'مستشفى الأميرة رحمة التعليمي للأطفال']
  },
  {
    id: 'act-koni-bikheir',
    title: 'حملة «كوني بخير» للتوعية والكشف المبكر عن سرطان الثدي بالتعاون مع OGIG',
    titleEn: 'Koni Bikheir: Breast Cancer Early Detection Campaign with OGIG & KHCF',
    category: 'Community Health Campaigns',
    categoryAr: 'صحة المجتمع والميدان',
    date: '24 تشرين الأول 2026',
    dateEn: '24 Oct 2026',
    location: 'مستشفى الأميرة رحمة التعليمي - إربد',
    locationEn: 'Princess Rahma Teaching Hospital, Irbid',
    author: 'لجنة صحة المجتمع - TGD',
    image: 'assets/images/activities/koni-bikheir-banner.jpg',
    gallery: [
      'assets/images/activities/koni-bikheir-banner.jpg',
      'assets/images/activities/koni-bikheir-pediatric.jpg'
    ],
    summary: 'يوماً طبياً توعوياً ضمن البرنامج الأردني لسرطان الثدي بالتعاون مع مؤسسة الحسين للسرطان وفريق OGIG بإشراف د. إيمان الشديفات، وتوعية المراجعات بعوامل الخطورة والفحص الدوري وسلسلة ريلز «حقائق أم شائعات».',
    content: `
      <p class="lead font-medium text-lg text-slate-700 mb-4">ضمن فعاليات أكتوبر الوردي والبرنامج الأردني لسرطان الثدي، نظمت The Good Doctors يوماً طبياً تفاعلياً في مستشفى الأميرة رحمة التعليمي.</p>
      <p class="text-slate-600 mb-4">تم العمل بالشراكة مع فريق الطلبة المهتمين بطب النسائية والتوليد (OGIG) بإشراف د. إيمان الشديفات. وركزت الحملة على تثقيف الأمهات والمراجعات بآلية الفحص الذاتي الشهري، وعوامل الخطورة الجينية، وتصحيح المفاهيم الخاطئة، مع حملة رقمية واسعة ضمت 8 منشورات وسلسلة ريلز شارك فيها د. رعد دويس ود. هديل هيلات.</p>
    `,
    metrics: { screenedWomen: 140, socialReach: '8,500+', videosProduced: 4 },
    partners: ['مؤسسة الحسين للسرطان', 'فريق OGIG', 'البرنامج الأردني لسرطان الثدي']
  },
  {
    id: 'act-japa-electives',
    title: 'ندوة التدريب السريري في الولايات المتحدة (US Electives) بالتعاون مع جمعية JAPA',
    titleEn: 'US Clinical Electives Masterclass: Road to US Residency with JAPA',
    category: 'Academic Workshops & Research',
    categoryAr: 'التعليم الطبي والمهارات',
    date: '5 كانون الثاني 2026',
    dateEn: '5 Jan 2026',
    location: 'قاعة المؤتمرات - جامعة اليرموك',
    locationEn: 'Conferences Auditorium, Yarmouk University',
    author: 'لجنة التطوير المهني - TGD',
    image: 'assets/images/activities/japa-electives-speaker.jpg',
    gallery: [
      'assets/images/activities/japa-electives-speaker.jpg'
    ],
    summary: 'بالتنسيق مع فريق IMIG، استضافت المبادرة جمعية الأطباء الأردنيين الأمريكيين (JAPA) في ندوة شاملة حول التدريب السريري الاختياري في أمريكا، والجدول الزمني، ومعايير القبول ونصائح لطلبة السنوات السريرية.',
    content: `
      <p class="lead font-medium text-lg text-slate-700 mb-4">في لقاء تدريبي استثنائي، استضافت The Good Doctors بالتعاون مع فريق IMIG نخبة من أطباء جمعية الأطباء الأردنيين الأمريكيين (Jordanian American Physicians Association - JAPA).</p>
      <p class="text-slate-600 mb-4">تناولت الندوة خارطة طريق الحصول على Electives في المستشفيات الأمريكية، صياغة السيرة الذاتية ورسائل التوصية (LoRs)، التحضير لامتحانات USMLE، وتجارب حية من خريجي اليرموك المقيمين حالياً في الولايات المتحدة.</p>
    `,
    metrics: { attendees: 250, speakers: 4 },
    partners: ['جمعية JAPA الأمريكية', 'فريق IMIG اليرموك']
  },
  {
    id: 'act-wesal-alkhair',
    title: 'إفطار «وصال الخير» للأيتام والأنشطة الترفيهية والتوعية الغذائية',
    titleEn: 'Wesal Al-Khair Ramadan Orphan Iftar & Health Awareness',
    category: 'Community Health Campaigns',
    categoryAr: 'صحة المجتمع والميدان',
    date: '15 آذار 2026',
    dateEn: '15 Mar 2026',
    location: 'مدينة ألعاب ومطاعم إربد',
    locationEn: 'Irbid Family Center & Amusement Park',
    author: 'لجنة المبادرات المجتمعية - TGD',
    image: 'assets/images/activities/wesal-alkhair-iftar.jpg',
    gallery: [
      'assets/images/activities/wesal-alkhair-iftar.jpg',
      'assets/images/activities/wesal-alkhair-team.jpg'
    ],
    summary: 'أجواء رمضانية دافئة جمعت أعضاء المبادرة مع فريقي DoseMates وGIG حول مائدة إفطار لقرابة 100 طفل يتيم وحاضر، مع مسرح دمى، وتوعية بصحة الجهاز الهضمي والغذاء السليم ومسابقات حركية.',
    content: `
      <p class="lead font-medium text-lg text-slate-700 mb-4">في أمسية رمضانية مليئة بالألفة والعطاء، التقت كليات الطب والصيدلة في مبادرة مشتركة جمعت The Good Doctors مع فريقي DoseMates وGIG لرعاية إفطار أيتام إربد.</p>
      <p class="text-slate-600 mb-4">شارك 14 متطوعاً في تنظيم أنشطة توعوية مبسطة عن صحة الجهاز الهضمي، وفقرات ترفيهية وشخصيات كرتونية وألعاب جماعية، وحقق فيديو الفعالية التوثيقي أكثر من 8,000 مشاهدة على المنصات الاجتماعية.</p>
    `,
    metrics: { orphansHosted: 100, volunteers: 14, videoViews: 8000 },
    partners: ['فريق DoseMates - كلية الصيدلة', 'فريق GIG - الجهاز الهضمي']
  },
  {
    id: 'act-research-workshop',
    title: 'ورشة البحث العلمي «من فكرة إلى سؤال بحثي» بشراكة مؤسسة ولي العهد',
    titleEn: 'Medical Research Workshop: Idea to Research Question with Crown Prince Foundation',
    category: 'Academic Workshops & Research',
    categoryAr: 'التعليم الطبي والمهارات',
    date: '28 تشرين الأول 2026',
    dateEn: '28 Oct 2026',
    location: 'مقر مؤسسة ولي العهد - إربد',
    locationEn: 'Crown Prince Foundation Office, Irbid',
    author: 'لجنة البحث والابتكار - TGD',
    image: 'assets/images/activities/research-question-workshop.jpg',
    gallery: [
      'assets/images/activities/research-question-workshop.jpg'
    ],
    summary: 'ورشة تدريبية تطبيقية في منهجية البحث الطبي (Idea to Research Question)، تعلم فيها الطلبة تحويل الملاحظات السريرية إلى أسئلة بحثية قابلة للدراسة وفق معايير PICO الدولية.',
    content: `
      <p class="lead font-medium text-lg text-slate-700 mb-4">انطلاقاً من أن الطبيب المتميز هو باحث متمكن، عقدت The Good Doctors بالشراكة مع مؤسسة ولي العهد في إربد ورشة بحثية متقدمة لطلبة الطب البشري.</p>
      <p class="text-slate-600 mb-4">تدرب المشاركون على منهجية صياغة الفرضيات، استخدام محركات البحث الطبية المتقدمة (PubMed, MeSH Terms)، وأسس اختيار تصميم الدراسة المناسب (Study Design) وكتابة مقترح البحث الأولي.</p>
    `,
    metrics: { trainees: 35, hours: 6 },
    partners: ['مؤسسة ولي العهد (CPF)']
  },
  {
    id: 'act-nahno-accreditation',
    title: 'اعتماد The Good Doctors رسمياً على منصة «نحن» التابعة لمؤسسة ولي العهد',
    titleEn: 'Official Accreditation of TGD on NAHNO Platform (Crown Prince Foundation)',
    category: 'Institutional Milestone',
    categoryAr: 'الإنجازات المؤسسية',
    date: 'أيلول 2026',
    dateEn: 'Sep 2026',
    location: 'جامعة اليرموك - إربد',
    locationEn: 'Yarmouk University, Irbid',
    author: 'الهيئة الإدارية - TGD',
    image: 'assets/images/activities/nahno-accreditation-team.jpg',
    gallery: [
      'assets/images/activities/nahno-accreditation-team.jpg'
    ],
    summary: 'إنجاز مؤسسي نوعي باعتماد المبادرة رسمياً على المنصة الوطنية للتطوع ومشاركة الشباب (نحن)، لتوثيق الساعات التطوعية لأعضائها واحتسابها وطنياً، والمشاركة في اليوم المفتوح للأفرقة الشبابية.',
    content: `
      <p class="lead font-medium text-lg text-slate-700 mb-4">في خطوة تاريخية رسخت الهوية المؤسسية لمبادرة The Good Doctors، حصلت المبادرة في عامها الخامس على الاعتماد الرسمي من منصة "نحن" (NAHNO.ORG) المنصة الوطنية للتطوع ومشاركة الشباب التابعة لمؤسسة ولي العهد.</p>
      <p class="text-slate-600 mb-4">يتيح هذا الاعتماد إدراج جميع الفرص التطوعية للمبادرة على المنصة الوطنية، وتوثيق أكثر من 570 ساعة عمل تطوعي لطلبة كلية الطب في سجلاتهم الرسمية، وتوسيع الشراكات مع مختلف المؤسسات الحكومية والخاصة في المملكة.</p>
    `,
    metrics: { accreditedHours: '+570', certifiedVolunteers: 270 },
    partners: ['منصة نحن (NAHNO.ORG)', 'مؤسسة ولي العهد']
  },
  {
    id: 'act-step-into-medicine',
    title: 'فعالية استقبال الطلبة المستجدين بكلية الطب «Step into Medicine»',
    titleEn: 'Step into Medicine: Welcoming 1st Year Medical Students at Yarmouk University',
    category: 'Academic Workshops & Research',
    categoryAr: 'التعليم الطبي والمهارات',
    date: '3 تشرين الثاني 2026',
    dateEn: '3 Nov 2026',
    location: 'مدرج الكرامة - جامعة اليرموك',
    locationEn: 'Al-Karamah Hall, Yarmouk University',
    author: 'فريق الإرشاد الأكاديمي - TGD',
    image: 'assets/images/activities/step-into-medicine-welcome.jpg',
    gallery: [
      'assets/images/activities/step-into-medicine-welcome.jpg',
      'assets/images/activities/step-into-medicine-hall.jpg'
    ],
    summary: '«بداية الطب إليها حكاية».. استقبال حاشد لطلبة السنة الأولى جمعت كلمات أساتذة الكلية ومعرضاً تفاعلياً لأقسام المبادرة وتوزيع المواد الإرشادية، وحقق ريل الفعالية أكثر من 6,500 مشاهدة.',
    content: `
      <p class="lead font-medium text-lg text-slate-700 mb-4">تحت شعار "خطوة أولى نحو مستقبل أكبر، ورحلة بنمشيها مع بعض"، نظمت المبادرة الحفل الإرشادي الأكبر لطلبة الدفعة المستجدة في كلية الطب.</p>
      <p class="text-slate-600 mb-4">اشتمل الحفل على جلسات حوارية مع طلبة السنوات المتقدمة، نصائح لتنظيم الوقت في النظام التكاملي (Modular System)، والتعريف بالمصادر الدراسية المجانية التي تقدمها قنوات The Good Doctors، واختتام الحفل بمعرض للأكشاك الطلابية.</p>
    `,
    metrics: { newStudentsWelcomed: 450, reelViews: 6500 },
    partners: ['عمادة شؤون الطلبة', 'كلية الطب - جامعة اليرموك']
  },
  {
    id: 'act-from-user-to-designer',
    title: 'ورشة «From User to Designer» لإنتاج المحتوى الطبي التوعوي عبر Canva',
    titleEn: 'From User to Designer: Canva Healthcare Infographics Workshop',
    category: 'Academic Workshops & Research',
    categoryAr: 'التعليم الطبي والمهارات',
    date: '23 آب 2026',
    dateEn: '23 Aug 2026',
    location: 'مؤسسة ولي العهد - إربد',
    locationEn: 'Crown Prince Foundation, Irbid',
    author: 'فريق التصميم والميديا - TGD',
    image: 'assets/images/activities/from-user-to-designer.jpg',
    gallery: [
      'assets/images/activities/from-user-to-designer.jpg'
    ],
    summary: 'ورشة تدريبية عملية قدّمتها مسؤولة التصميم والبراندينغ في المبادرة رهف فرج الله، لتمكين 14 متدرباً من طلبة الطب من أساسيات التصميم والمونتاج عبر Canva لإنتاج محتوى صحي احترافي.',
    content: `
      <p class="lead font-medium text-lg text-slate-700 mb-4">لأن طبيب اليوم يحتاج أن يوصل المعلومة بصرياً ومقنعة، قدمت مسؤولة التصميم والبراندينغ في المبادرة رهف فرج الله ورشة مهارات رقمية متخصصة في مقر مؤسسة ولي العهد.</p>
      <p class="text-slate-600 mb-4">تدرب 14 طالباً على مبادئ الهوية البصرية، واختيار الألوان والخطوط الطبية، وتصميم الإنفوجرافيك الصحي التوعوي لنشره عبر منصات التواصل الاجتماعي للمبادرة والمستشفيات.</p>
    `,
    metrics: { trainees: 14, hours: 4 },
    partners: ['مؤسسة ولي العهد']
  },
  {
    id: 'act-li-narsom-basma',
    title: 'يوم «لنرسم بسمة» لأطفال جمعية المركز الإسلامي الخيرية في إربد',
    titleEn: 'Li Narsom Basma: Orphan Wellness & School Supplies Drive',
    category: 'Community Health Campaigns',
    categoryAr: 'صحة المجتمع والميدان',
    date: '27 آب 2026',
    dateEn: '27 Aug 2026',
    location: 'جمعية المركز الإسلامي الخيرية - إربد',
    locationEn: 'Islamic Center Charity Society, Irbid',
    author: 'فريق صحة المجتمع - TGD',
    image: 'assets/images/activities/li-narsom-basma.jpg',
    gallery: [
      'assets/images/activities/li-narsom-basma.jpg'
    ],
    summary: 'مع اقتراب العام الدراسي، قضى 17 متطوعاً يوماً مع 60 طفلاً من دار الأيتام تضمن توعية بالغذاء الصحي والنفسي والرياضة ورسم الوجوه وتوزيع القرطاسية والحقائب المدرسية.',
    content: `
      <p class="lead font-medium text-lg text-slate-700 mb-4">حرصاً على دعم الفئات الأقل حظاً وبناء جسور التكافل، أقام فريق صحة المجتمع فعالية "لنرسم بسمة" بالتعاون مع دار الأيتام التابعة لجمعية المركز الإسلامي في إربد.</p>
      <p class="text-slate-600 mb-4">تضمنت المبادرة فحصاً صحياً مبسطاً للأطفال، وأنشطة حركية تعزز الصحة النفسية، إلى جانب توزيع الحقائب والمستلزمات الدراسية قبيل انطلاق الفصل الدراسي لتخفيف الأعباء عن الأسر الكريمة.</p>
    `,
    metrics: { childrenBenefited: 60, volunteers: 17 },
    partners: ['جمعية المركز الإسلامي الخيرية']
  },
  {
    id: 'act-sahatak-biuyoon',
    title: 'حملة «صحتك بعيون مختلفة» التوعوية في مدرسة واحة العلم',
    titleEn: 'Sahatak Bi-Uyoon Mokhtalifa: Adolescent Health Education',
    category: 'Community Health Campaigns',
    categoryAr: 'صحة المجتمع والميدان',
    date: '10 أيلول 2026',
    dateEn: '10 Sep 2026',
    location: 'مدرسة واحة العلم - لواء بني كنانة',
    locationEn: 'Wahat Al-Elm School, Bani Kinana',
    author: 'فريق صحة المجتمع - TGD',
    image: 'assets/images/activities/sahatak-biuyoon-mokhtalifa.jpg',
    gallery: [
      'assets/images/activities/sahatak-biuyoon-mokhtalifa.jpg'
    ],
    summary: 'يوم تفاعلي توعوي استهدف طلبة الصفوف من السادس إلى التاسع في بني كنانة حول مرحلة المراهقة، الهرمونات، التغذية السليمة، والصحة النفسية بأسلوب قريب وحوار مباشر.',
    content: `
      <p class="lead font-medium text-lg text-slate-700 mb-4">في مدرسة واحة العلم ببني كنانة، عاش 8 متطوعين من طلبة كلية الطب يوماً استثنائياً مع طلبة المرحلة الإعدادية تحت عنوان "صحتك بعيون مختلفة".</p>
      <p class="text-slate-600 mb-4">ناقش المتطوعون مع الطلبة التغيرات الفسيولوجية والهرمونية خلال سن البلوغ، وأهمية النوم والنشاط الرياضي، وتأثير الشاشات والأجهزة الإلكترونية على الصحة النفسية، واختتم اللقاء بتكريم إدارة المدرسة للفريق المتطوع.</p>
    `,
    metrics: { studentsReached: 20, teachers: 9, volunteers: 8 },
    partners: ['مدرسة واحة العلم - بني كنانة']
  }
];

// ==============================================================
// 3. YOUTUBE PLAYLISTS & ACADEMIC COURSES INTEGRATION (@thegooddoctors-TGD)
// Channel ID: UCFwcRbFkII1sCZdN6mBgvJg
// Real playlists & live auto-updating embed IDs from @thegooddoctors-TGD
// ==============================================================
const TGD_YOUTUBE_CHANNEL_ID = 'UCFwcRbFkII1sCZdN6mBgvJg';
window.TGD_YOUTUBE_CHANNEL_ID = TGD_YOUTUBE_CHANNEL_ID;

const INITIAL_ACADEMIC_PLAYLISTS = [
  // PRE-CLINICAL SUBJECTS & SYSTEMS
  {
    subjectId: 'pathology',
    subjectName: 'General & Systemic Pathology',
    subjectNameAr: 'علم الأمراض (Pathology)',
    yearId: 'pre-clinical',
    playlistId: 'PLGMGC18VtNyKw3bZkabtNToXUDdCampFp',
    playlistTitle: 'Pathology – The Good Doctors Official Playlist',
    extraPlaylists: [
      { id: 'PLbi9oXHk5EaE', title: 'Pathology (Ramaq Batch)' },
      { id: 'PLGMGC18VtNyLQ-osm46Rhc8BtmbCAiNPn', title: 'Pathology Quickies (Roah Batch)' }
    ],
    videos: [
      {
        id: 'vid-path-1',
        title: 'Pathology (Ramaq) - Cellular Responses and Adaptations to Stress',
        youtubeId: '4joADXu6D9Q',
        lecturer: 'The Good Doctors (@thegooddoctors-TGD)',
        thumbnail: 'https://i.ytimg.com/vi/4joADXu6D9Q/hqdefault.jpg'
      },
      {
        id: 'vid-path-2',
        title: 'CVS Pathology - Varicose veins and vascular tumours',
        youtubeId: 'GD9N13OgIOM',
        lecturer: 'The Good Doctors (@thegooddoctors-TGD)',
        thumbnail: 'https://i.ytimg.com/vi/GD9N13OgIOM/hqdefault.jpg'
      },
      {
        id: 'vid-path-3',
        title: 'CVS Pathology - Hypertensive heart disease and aneurysms',
        youtubeId: 'bvCLxWtwCIo',
        lecturer: 'The Good Doctors (@thegooddoctors-TGD)',
        thumbnail: 'https://i.ytimg.com/vi/bvCLxWtwCIo/hqdefault.jpg'
      },
      {
        id: 'vid-path-4',
        title: 'CVS Pathology - Myocarditis and endocarditis',
        youtubeId: 'wsMS9TsUkmM',
        lecturer: 'The Good Doctors (@thegooddoctors-TGD)',
        thumbnail: 'https://i.ytimg.com/vi/wsMS9TsUkmM/hqdefault.jpg'
      }
    ]
  },
  {
    subjectId: 'pharmacology',
    subjectName: 'Medical Pharmacology',
    subjectNameAr: 'علم الأدوية (Pharmacology)',
    yearId: 'pre-clinical',
    playlistId: 'PLGMGC18VtNyLYvT4580jQM4Rjiz1md4Hx',
    playlistTitle: 'Pharmacology – The Good Doctors Official Playlist',
    extraPlaylists: [
      { id: 'PLGMGC18VtNyIsJxopia9e33ssKBm6ET_O', title: 'CVS Pharmacology (Pulse Batch)' },
      { id: 'PLGMGC18VtNyJSxQtovLt--88L351taAMt', title: 'RS Pharmacology (Pulse Batch)' },
      { id: 'PLGMGC18VtNyL1a7vX62NbDY_nNBQok4Qg', title: 'HLS Pharmacology (Pulse Batch)' }
    ],
    videos: [
      {
        id: 'vid-pharm-1',
        title: 'CVS Pharmacology - Heart failure 1 & 2 management',
        youtubeId: 'u1_WbFCZTws',
        lecturer: 'The Good Doctors (@thegooddoctors-TGD)',
        thumbnail: 'https://i.ytimg.com/vi/u1_WbFCZTws/hqdefault.jpg'
      },
      {
        id: 'vid-pharm-2',
        title: 'CVS Pharmacology - HTN Management',
        youtubeId: 'PnxmEOMiDcE',
        lecturer: 'The Good Doctors (@thegooddoctors-TGD)',
        thumbnail: 'https://i.ytimg.com/vi/PnxmEOMiDcE/hqdefault.jpg'
      }
    ]
  },
  {
    subjectId: 'microbiology',
    subjectName: 'Microbiology & Immunology',
    subjectNameAr: 'الأحياء الدقيقة والمناعة',
    yearId: 'pre-clinical',
    playlistId: 'PLGMGC18VtNyIpN6_R77t34s3VSCUfpKCK',
    playlistTitle: 'Microbiology – The Good Doctors Official Playlist',
    extraPlaylists: [
      { id: 'PLGMGC18VtNyI2FQYhVSvcHH0eWnpBqPLZ', title: 'CVS Microbiology (Pulse Batch)' },
      { id: 'PLGMGC18VtNyKZd8u_l7BhRSobYzuLAv2g', title: 'UGS Microbiology (Yusr Batch)' }
    ],
    videos: []
  },
  {
    subjectId: 'anatomy',
    subjectName: 'Anatomy & Embryology',
    subjectNameAr: 'التشريح وعلم الأجنة',
    yearId: 'pre-clinical',
    playlistId: 'PLGMGC18VtNyLL7LHWa1S49GC6feOK7Puk',
    playlistTitle: 'Anatomy – The Good Doctors Official Playlist',
    extraPlaylists: [
      { id: 'PLGMGC18VtNyLuOeiYdZGfUnyCEaAZpnSg', title: 'CVS Anatomy (Pulse Batch)' }
    ],
    videos: []
  },
  {
    subjectId: 'physiology',
    subjectName: 'Medical Physiology',
    subjectNameAr: 'الفيزيولوجيا الطبية',
    yearId: 'pre-clinical',
    playlistId: 'PLGMGC18VtNyIQdce9eryi0ll8AwvAV2ub',
    playlistTitle: 'Physiology – The Good Doctors Official Playlist',
    extraPlaylists: [],
    videos: []
  },
  {
    subjectId: 'biochemistry',
    subjectName: 'Biochemistry & Genetics',
    subjectNameAr: 'الكيمياء الحيوية والوراثة',
    yearId: 'pre-clinical',
    playlistId: 'PLGMGC18VtNyKsry3x5tZMIBw7YiaA9xXH',
    playlistTitle: 'Biochemistry – The Good Doctors Official Playlist',
    extraPlaylists: [
      { id: 'PLc3CMp2dACag', title: 'Biology (Freshman Batch)' }
    ],
    videos: [
      {
        id: 'vid-bio-1',
        title: 'Chapter 12 : The cell cycle',
        youtubeId: 'IXovKk4XuAc',
        lecturer: 'The Good Doctors (@thegooddoctors-TGD)',
        thumbnail: 'https://i.ytimg.com/vi/IXovKk4XuAc/hqdefault.jpg'
      },
      {
        id: 'vid-bio-2',
        title: 'Chapter 9 : cellular respiration and fermentation',
        youtubeId: 'mVd1GP9uL_E',
        lecturer: 'The Good Doctors (@thegooddoctors-TGD)',
        thumbnail: 'https://i.ytimg.com/vi/mVd1GP9uL_E/hqdefault.jpg'
      }
    ]
  },
  {
    subjectId: 'medical-research-ai',
    subjectName: 'Medical Research & AI',
    subjectNameAr: 'البحث العلمي والذكاء الاصطناعي',
    yearId: 'pre-clinical',
    playlistId: 'PLaqegwWlEBVw',
    playlistTitle: 'Medical Research – The Good Doctors Official Playlist',
    extraPlaylists: [],
    videos: []
  },
  {
    subjectId: 'cardiovascular-basic',
    subjectName: 'Cardiovascular System (CVS)',
    subjectNameAr: 'جهاز الدوران (CVS)',
    yearId: 'pre-clinical',
    playlistId: 'PLbPf_5f4m5NQ',
    playlistTitle: 'Cardiovascular System (CVS) – The Good Doctors Official Playlist',
    extraPlaylists: [
      { id: 'PLcxOrE4qSb_A', title: 'CVS Midterm (Raoh Batch)' },
      { id: 'PLGMGC18VtNyKJiKxt3CimnO39DeYBwwmR', title: 'CVS Pathology (Pulse Batch)' }
    ],
    videos: []
  },
  {
    subjectId: 'respiratory-basic',
    subjectName: 'Respiratory System',
    subjectNameAr: 'الجهاز التنفسي',
    yearId: 'pre-clinical',
    playlistId: 'PLGMGC18VtNyJp0ERVNGZ0FS6ROIFPx_Cv',
    playlistTitle: 'Respiratory System (RS) – The Good Doctors Official Playlist',
    extraPlaylists: [
      { id: 'PLGMGC18VtNyLL7LHWa1S49GC6feOK7Puk', title: 'RS Anatomy' },
      { id: 'PLGMGC18VtNyIQdce9eryi0ll8AwvAV2ub', title: 'RS Physiology' },
      { id: 'PLGMGC18VtNyJSxQtovLt--88L351taAMt', title: 'RS Pharmacology' }
    ],
    videos: []
  },
  {
    subjectId: 'renal-basic',
    subjectName: 'Renal & Urinary System',
    subjectNameAr: 'الجهاز البولي والكلى',
    yearId: 'pre-clinical',
    playlistId: 'PLGMGC18VtNyIhEj5ClQZg2--Btg8XQmoU',
    playlistTitle: 'Renal & Urinary System (UGS) – The Good Doctors Official Playlist',
    extraPlaylists: [
      { id: 'PLGMGC18VtNyJUzfODFm9GmGO9qQNhLLFM', title: 'UGS Pharmacology' },
      { id: 'PLGMGC18VtNyKZd8u_l7BhRSobYzuLAv2g', title: 'UGS Microbiology' }
    ],
    videos: []
  },
  {
    subjectId: 'hematopoietic-basic',
    subjectName: 'Hematopoietic & Lymphatic System',
    subjectNameAr: 'الدم واللمف',
    yearId: 'pre-clinical',
    playlistId: 'PLGMGC18VtNyJTcKBVwxQGKGyGeFt6Jb0-',
    playlistTitle: 'Hematopoietic & Lymphatic System (HLS) – The Good Doctors Official Playlist',
    extraPlaylists: [
      { id: 'PLGMGC18VtNyL1a7vX62NbDY_nNBQok4Qg', title: 'HLS Pharmacology' }
    ],
    videos: []
  },
  {
    subjectId: 'msk-skin-basic',
    subjectName: 'Musculoskeletal & Skin',
    subjectNameAr: 'العضلي الهيكلي والجلد',
    yearId: 'pre-clinical',
    playlistId: 'PLGMGC18VtNyLiXFPUWjMfR8Eqzx1uCBDd',
    playlistTitle: 'Musculoskeletal & Skin (MSS) – The Good Doctors Official Playlist',
    extraPlaylists: [],
    videos: []
  },
  // CLINICAL SPECIALTIES
  {
    subjectId: 'internal-medicine',
    subjectName: 'Internal Medicine (الباطني)',
    subjectNameAr: 'أمراض الباطنية',
    yearId: 'clinical',
    playlistId: 'PLGMGC18VtNyJcnVlGqsQnisq7MrIaMapO',
    playlistTitle: 'Internal Medicine – The Good Doctors Official Playlist',
    extraPlaylists: [],
    videos: []
  },
  {
    subjectId: 'general-surgery',
    subjectName: 'General Surgery (الجراحة العامة)',
    subjectNameAr: 'الجراحة العامة',
    yearId: 'clinical',
    playlistId: 'PLGMGC18VtNyJFLG5le1Gy-k66BKZx67r3',
    playlistTitle: 'General Surgery – The Good Doctors Official Playlist',
    extraPlaylists: [],
    videos: []
  },
  {
    subjectId: 'obgyn',
    subjectName: 'Obstetrics & Gynecology (النسائية والتوليد)',
    subjectNameAr: 'النسائية والتوليد',
    yearId: 'clinical',
    playlistId: 'PLGMGC18VtNyLNH7mwFWWj8Ef2aoQmTLup',
    playlistTitle: 'Obstetrics & Gynecology – The Good Doctors Official Playlist',
    extraPlaylists: [],
    videos: []
  },
  {
    subjectId: 'clinical-skills',
    subjectName: 'Clinical Skills & OSCE Stations',
    subjectNameAr: 'المهارات السريرية والـ OSCE',
    yearId: 'clinical',
    playlistId: 'PLGMGC18VtNyLBT1xGOg2FfFYFEpS1XsKf',
    playlistTitle: 'TGD Workshops & Clinical Skills – Official Playlist',
    extraPlaylists: [],
    videos: []
  }
];

// Initial Real Videos Catalog from @thegooddoctors-TGD (UCFwcRbFkII1sCZdN6mBgvJg)
const INITIAL_VIDEOS = [
  {
    id: 'vid-tgd-1',
    youtubeId: '4joADXu6D9Q',
    title: 'Pathology (Ramaq) - Cellular Responses and Adaptations to Stress',
    titleAr: 'Pathology (Ramaq) - Cellular Responses and Adaptations to Stress',
    category: 'lectures',
    categoryName: 'Pathology (علم الأمراض)',
    subjectId: 'pathology',
    duration: 'Lecture',
    date: 'Nov 2026',
    speaker: 'The Good Doctors (@thegooddoctors-TGD)',
    views: 'Official Channel',
    thumbnail: 'https://i.ytimg.com/vi/4joADXu6D9Q/hqdefault.jpg',
    description: 'محاضرة رسمية من قناة The Good Doctors الرسمية (@thegooddoctors-TGD) في مساق الباثولوجي.'
  },
  {
    id: 'vid-tgd-2',
    youtubeId: 'GD9N13OgIOM',
    title: 'CVS Pathology - Varicose veins and vascular tumours',
    titleAr: 'CVS Pathology - Varicose veins and vascular tumours',
    category: 'lectures',
    categoryName: 'Pathology (علم الأمراض)',
    subjectId: 'pathology',
    duration: 'Lecture',
    date: 'Nov 2026',
    speaker: 'The Good Doctors (@thegooddoctors-TGD)',
    views: 'Official Channel',
    thumbnail: 'https://i.ytimg.com/vi/GD9N13OgIOM/hqdefault.jpg',
    description: 'محاضرة رسمية من قناة The Good Doctors الرسمية (@thegooddoctors-TGD) في باثولوجي جهاز الدوران (CVS).'
  },
  {
    id: 'vid-tgd-3',
    youtubeId: 'bvCLxWtwCIo',
    title: 'CVS Pathology - Hypertensive heart disease and aneurysms',
    titleAr: 'CVS Pathology - Hypertensive heart disease and aneurysms',
    category: 'lectures',
    categoryName: 'Pathology (علم الأمراض)',
    subjectId: 'cardiovascular-basic',
    duration: 'Lecture',
    date: 'Nov 2026',
    speaker: 'The Good Doctors (@thegooddoctors-TGD)',
    views: 'Official Channel',
    thumbnail: 'https://i.ytimg.com/vi/bvCLxWtwCIo/hqdefault.jpg',
    description: 'محاضرة رسمية من قناة The Good Doctors الرسمية (@thegooddoctors-TGD) حول أمراض القلب الناتجة عن ارتفاع الضغط وتمدد الأوعية.'
  },
  {
    id: 'vid-tgd-4',
    youtubeId: 'u1_WbFCZTws',
    title: 'CVS Pharmacology - Heart failure 1 & 2 management',
    titleAr: 'CVS Pharmacology - Heart failure 1 & 2 management',
    category: 'lectures',
    categoryName: 'Pharmacology (علم الأدوية)',
    subjectId: 'pharmacology',
    duration: 'Lecture',
    date: 'Nov 2026',
    speaker: 'The Good Doctors (@thegooddoctors-TGD)',
    views: 'Official Channel',
    thumbnail: 'https://i.ytimg.com/vi/u1_WbFCZTws/hqdefault.jpg',
    description: 'محاضرة رسمية من قناة The Good Doctors الرسمية (@thegooddoctors-TGD) في أدوية علاج فشل القلب.'
  },
  {
    id: 'vid-tgd-5',
    youtubeId: 'PnxmEOMiDcE',
    title: 'CVS Pharmacology - HTN Management',
    titleAr: 'CVS Pharmacology - HTN Management',
    category: 'lectures',
    categoryName: 'Pharmacology (علم الأدوية)',
    subjectId: 'pharmacology',
    duration: 'Lecture',
    date: 'Nov 2026',
    speaker: 'The Good Doctors (@thegooddoctors-TGD)',
    views: 'Official Channel',
    thumbnail: 'https://i.ytimg.com/vi/PnxmEOMiDcE/hqdefault.jpg',
    description: 'محاضرة رسمية من قناة The Good Doctors الرسمية (@thegooddoctors-TGD) في علاج ارتفاع ضغط الدم.'
  },
  {
    id: 'vid-tgd-6',
    youtubeId: 'wsMS9TsUkmM',
    title: 'CVS Pathology - Myocarditis and endocarditis',
    titleAr: 'CVS Pathology - Myocarditis and endocarditis',
    category: 'lectures',
    categoryName: 'Pathology (علم الأمراض)',
    subjectId: 'cardiovascular-basic',
    duration: 'Lecture',
    date: 'Nov 2026',
    speaker: 'The Good Doctors (@thegooddoctors-TGD)',
    views: 'Official Channel',
    thumbnail: 'https://i.ytimg.com/vi/wsMS9TsUkmM/hqdefault.jpg',
    description: 'محاضرة رسمية من قناة The Good Doctors الرسمية (@thegooddoctors-TGD) حول التهاب عضلة القلب والشغاف.'
  },
  {
    id: 'vid-tgd-7',
    youtubeId: 'IXovKk4XuAc',
    title: 'Chapter 12 : The cell cycle',
    titleAr: 'Chapter 12 : The cell cycle',
    category: 'lectures',
    categoryName: 'Basic Sciences (العلوم الأساسية)',
    subjectId: 'biochemistry',
    duration: 'Lecture',
    date: 'Dec 2026',
    speaker: 'The Good Doctors (@thegooddoctors-TGD)',
    views: 'Official Channel',
    thumbnail: 'https://i.ytimg.com/vi/IXovKk4XuAc/hqdefault.jpg',
    description: 'محاضرة رسمية من قناة The Good Doctors الرسمية (@thegooddoctors-TGD) حول دورة الخلية.'
  },
  {
    id: 'vid-tgd-8',
    youtubeId: 'mVd1GP9uL_E',
    title: 'Chapter 9 : cellular respiration and fermentation',
    titleAr: 'Chapter 9 : cellular respiration and fermentation',
    category: 'lectures',
    categoryName: 'Basic Sciences (العلوم الأساسية)',
    subjectId: 'biochemistry',
    duration: 'Lecture',
    date: 'Dec 2026',
    speaker: 'The Good Doctors (@thegooddoctors-TGD)',
    views: 'Official Channel',
    thumbnail: 'https://i.ytimg.com/vi/mVd1GP9uL_E/hqdefault.jpg',
    description: 'محاضرة رسمية من قناة The Good Doctors الرسمية (@thegooddoctors-TGD) حول التنفس الخلوي.'
  },
  {
    id: 'vid-tgd-9',
    youtubeId: 'ExelNJZDmFA',
    title: 'Chapter 7 : cell membrane structure & transport dynamics',
    titleAr: 'Chapter 7 : cell membrane structure & transport dynamics',
    category: 'lectures',
    categoryName: 'Basic Sciences (العلوم الأساسية)',
    subjectId: 'biochemistry',
    duration: 'Lecture',
    date: 'Dec 2026',
    speaker: 'The Good Doctors (@thegooddoctors-TGD)',
    views: 'Official Channel',
    thumbnail: 'https://i.ytimg.com/vi/ExelNJZDmFA/hqdefault.jpg',
    description: 'محاضرة رسمية من قناة The Good Doctors الرسمية (@thegooddoctors-TGD) حول غشاء الخلية والنقل الخلوي.'
  }
];

// ==============================================================
// 4. ACADEMIC CURRICULUM YEARS & SUBJECTS HIERARCHY
// ==============================================================
const INITIAL_YEARS = [
  {
    id: 'pre-clinical',
    name: 'Pre-Clinical Years',
    nameAr: 'السنوات ما قبل السريرية',
    shortName: 'Pre-Clinical',
    tier: 'Basic Sciences & Organ Systems',
    tierAr: 'العلوم الأساسية والسيستيمات',
    description: 'Foundations of Basic Medical Sciences (Anatomy, Physiology, Biochemistry, Pathology, Pharmacology, Microbiology) and integrated Organ Systems.',
    descriptionAr: 'أسس العلوم الطبية الأساسية (التشريح، الفيزيولوجيا، الكيمياء الحيوية، الباثولوجي، الفارماكولوجي، الأحياء الدقيقة) بالإضافة إلى السيستيمات المتكاملة.',
    subjects: [
      { id: 'anatomy', name: 'Anatomy & Embryology', nameAr: 'التشريح وعلم الأجنة', group: 'subject' },
      { id: 'physiology', name: 'Medical Physiology', nameAr: 'الفيزيولوجيا الطبية', group: 'subject' },
      { id: 'biochemistry', name: 'Biochemistry & Genetics', nameAr: 'الكيمياء الحيوية والوراثة', group: 'subject' },
      { id: 'pathology', name: 'General & Systemic Pathology', nameAr: 'علم الأمراض (Pathology)', group: 'subject' },
      { id: 'pharmacology', name: 'Medical Pharmacology', nameAr: 'علم الأدوية (Pharmacology)', group: 'subject' },
      { id: 'microbiology', name: 'Microbiology & Immunology', nameAr: 'الأحياء الدقيقة والمناعة', group: 'subject' },
      { id: 'medical-research-ai', name: 'Medical Research & AI', nameAr: 'البحث العلمي والذكاء الاصطناعي', group: 'subject' },
      { id: 'cardiovascular-basic', name: 'Cardiovascular System (CVS)', nameAr: 'جهاز الدوران (CVS)', group: 'system' },
      { id: 'respiratory-basic', name: 'Respiratory System', nameAr: 'الجهاز التنفسي', group: 'system' },
      { id: 'gastrointestinal-basic', name: 'Gastrointestinal System (GIT)', nameAr: 'الجهاز الهضمي', group: 'system' },
      { id: 'renal-basic', name: 'Renal & Urinary System', nameAr: 'الجهاز البولي والكلى', group: 'system' },
      { id: 'neuro-basic', name: 'Nervous System & Special Senses', nameAr: 'الجهاز العصبي والحواس', group: 'system' },
      { id: 'endocrine-basic', name: 'Endocrine & Reproductive System', nameAr: 'الغدد الصماء والتناسل', group: 'system' },
      { id: 'hematopoietic-basic', name: 'Hematopoietic & Lymphatic System', nameAr: 'الدم واللمف', group: 'system' },
      { id: 'msk-skin-basic', name: 'Musculoskeletal & Skin', nameAr: 'العضلي الهيكلي والجلد', group: 'system' }
    ]
  },
  {
    id: 'clinical',
    name: 'Clinical Years',
    nameAr: 'السنوات السريرية',
    shortName: 'Clinical',
    tier: 'Major & Minor Rotations + OSCE',
    tierAr: 'التخصصات السريرية والـ OSCE',
    description: 'Core and Specialized Hospital Clerkships: Internal Medicine, General Surgery, Pediatrics, OB/GYN, Minor Specialties, Emergency, and Clinical OSCE Stations.',
    descriptionAr: 'الدورات السريرية الرئيسية والفرعية في المستشفيات: الباطني، الجراحة العامة، طب الأطفال، النسائية والتوليد، الاختصاصات الفرعية، الطوارئ ومحطات الـ OSCE.',
    subjects: [
      { id: 'internal-medicine', name: 'Internal Medicine (الباطني)', nameAr: 'أمراض الباطنية', group: 'specialty' },
      { id: 'general-surgery', name: 'General Surgery (الجراحة العامة)', nameAr: 'الجراحة العامة', group: 'specialty' },
      { id: 'pediatrics', name: 'Pediatrics (طب الأطفال)', nameAr: 'طب الأطفال وحديثي الولادة', group: 'specialty' },
      { id: 'obgyn', name: 'Obstetrics & Gynecology (النسائية والتوليد)', nameAr: 'النسائية والتوليد', group: 'specialty' },
      { id: 'orthopedics', name: 'Orthopedics & Traumatology', nameAr: 'جراحة العظام والكسور', group: 'specialty' },
      { id: 'ophthalmology', name: 'Ophthalmology', nameAr: 'طب وجراحة العيون', group: 'specialty' },
      { id: 'ent', name: 'Otorhinolaryngology (ENT)', nameAr: 'الأنف والأذن والحنجرة', group: 'specialty' },
      { id: 'psychiatry', name: 'Clinical Psychiatry', nameAr: 'الطب النفسي', group: 'specialty' },
      { id: 'dermatology', name: 'Dermatology & Venereology', nameAr: 'الأمراض الجلدية', group: 'specialty' },
      { id: 'emergency-icu', name: 'Emergency Medicine & ICU', nameAr: 'طب الطوارئ والعناية الحثيثة', group: 'specialty' },
      { id: 'community-medicine', name: 'Family & Community Medicine', nameAr: 'طب الأسرة والمجتمع', group: 'specialty' },
      { id: 'clinical-skills', name: 'Clinical Skills & OSCE Stations', nameAr: 'المهارات السريرية والـ OSCE', group: 'osce' }
    ]
  }
];

// Initial Academic Resources Files Catalog
const INITIAL_RESOURCES = [
  {
    id: 'res-git-summary-2026',
    title: 'Gastroenterology & Hepatology High-Yield Lecture Summary (13K Views Companion)',
    academicYearId: 'year-4',
    yearName: 'Fourth Year',
    subject: 'Internal Medicine (الباطني)',
    subjectId: 'internal-medicine',
    type: 'Comprehensive Summary',
    format: 'PDF',
    fileSpecs: '48 Pages • 6.4 MB',
    author: 'TGD Clinical Board (Huthaifa M. & Ahmad D.)',
    verified: true,
    downloadCount: 1420,
    downloadUrl: '#',
    description: 'الملخص الأكاديمي المعتمد لدورة الجهاز الهضمي على يوتيوب، يشمل مخططات تشخيص أمراض الكبد والقنوات المرارية، القرحة الهضمية، ومقارنة أمراض IBD.'
  },
  {
    id: 'res-cvs-osce-guide',
    title: 'Cardiovascular Examination OSCE Station Checklist & High-Yield Questions',
    academicYearId: 'year-4',
    yearName: 'Fourth Year',
    subject: 'Clinical Skills & OSCE',
    subjectId: 'clinical-skills',
    type: 'OSCE Guide',
    format: 'PDF',
    fileSpecs: '22 Pages • 3.8 MB',
    author: 'TGD Clinical Skills Committee',
    verified: true,
    downloadCount: 2150,
    downloadUrl: '#',
    description: 'دليل محطة فحص القلب بالخطوات الدقيقة المعتمدة في الامتحانات السريرية لكلية الطب بجامعة اليرموك.'
  },
  {
    id: 'res-peds-milestones-notes',
    title: 'Pediatric Normal Milestones, Immunization Schedule & Auscultation Guide',
    academicYearId: 'year-5',
    yearName: 'Fifth Year',
    subject: 'Pediatrics (طب الأطفال)',
    subjectId: 'pediatrics',
    type: 'High-Yield Notes',
    format: 'PDF',
    fileSpecs: '30 Pages • 4.1 MB',
    author: 'Leen Kamal & Pediatric TGD Team',
    verified: true,
    downloadCount: 1890,
    downloadUrl: '#',
    description: 'جدول المطاعيم الوطني الأردني المحدث، مراحل التطور النمائي (الحركي، المعرفي، اللغوي) وطرق فحص حديثي الولادة.'
  },
  {
    id: 'res-surg-acute-abdomen',
    title: 'Acute Abdomen Surgical Management & Differential Diagnosis Manual',
    academicYearId: 'year-4',
    yearName: 'Fourth Year',
    subject: 'General Surgery (الجراحة العامة)',
    subjectId: 'general-surgery',
    type: 'Clinical Guide',
    format: 'PDF',
    fileSpecs: '36 Pages • 5.0 MB',
    author: 'Ahmad Sanajleh (COO)',
    verified: true,
    downloadCount: 1640,
    downloadUrl: '#',
    description: 'دليل سريري منظم للتعامل مع حالات ألم البطن الحاد في الطوارئ (التهاب الزائدة، انسداد الأمعاء، التهاب المرارة الحاد).'
  },
  {
    id: 'res-obgyn-antenatal',
    title: 'Antenatal Care & Obstetric Emergencies Quick Reference (OGIG Partnership)',
    academicYearId: 'year-5',
    yearName: 'Fifth Year',
    subject: 'Obstetrics & Gynecology (النسائية والتوليد)',
    subjectId: 'obgyn',
    type: 'High-Yield Notes',
    format: 'PDF',
    fileSpecs: '28 Pages • 3.6 MB',
    author: 'Lina Alrfaiah & OGIG Team',
    verified: true,
    downloadCount: 1320,
    downloadUrl: '#',
    description: 'ملخص الزيارات الدورية للحوامل، الفحوصات المخبرية والتصويرية، والتعامل مع نزف ما قبل وما بعد الولادة وتسمم الحمل.'
  },
  {
    id: 'res-research-pico-guide',
    title: 'Medical Research Handbook: Formulating PICO Questions & Literature Search',
    academicYearId: 'year-2',
    yearName: 'Second Year',
    subject: 'Medical Research & AI',
    subjectId: 'medical-research-ai',
    type: 'Lecture Summary',
    format: 'PDF',
    fileSpecs: '24 Pages • 2.9 MB',
    author: 'TGD Research Committee & CPF',
    verified: true,
    downloadCount: 980,
    downloadUrl: '#',
    description: 'دليل تطبيقي لكتابة الأوراق البحثية الطبية واختيار المنهجية الإحصائية واستخدام محركات البحث العلمية.'
  }
];

// Initial Events
const INITIAL_EVENTS = [
  {
    id: 'ev-1',
    title: '5th Year Mock OSCE Simulation (Medicine & Surgery Stations)',
    titleAr: 'محاكاة امتحان الـ OSCE لطلبة السنة الخامسة (محطات الباطني والجراحة)',
    date: '12 كانون الأول 2026',
    time: '09:00 AM - 02:00 PM',
    location: 'مختبرات المهارات السريرية - مبنى كلية الطب',
    capacity: 60,
    registeredCount: 48,
    category: 'OSCE Simulation',
    description: 'محاكاة سريرية مطابقة لامتحانات الـ OSCE النهائية تشمل 10 محطات تفاعلية مع مرضى قياسيين وأطباء مقيمين مقيّمين.',
    speakers: ['الهيئة التدريسية وأطباء مقيمون'],
    agenda: [
      '09:00 AM - التسجيل وتوزيع الدفعات على المسارات',
      '09:30 AM - انطلاق المحطات السريرية (CVS, GI, Neuro, Surgical)',
      '01:00 PM - جلسة التغذية الراجعة والملاحظات الذهبية مع المقيّمين'
    ]
  },
  {
    id: 'ev-2',
    title: 'AI in Clinical Practice Masterclass: Machine Learning for Diagnostics',
    titleAr: 'ورشة الذكاء الاصطناعي في الممارسة السريرية وتطبيقات التشخيص الطبي',
    date: '18 كانون الأول 2026',
    time: '04:00 PM - 07:00 PM',
    location: 'قاعة المؤتمرات المركزية - جامعة اليرموك',
    capacity: 100,
    registeredCount: 82,
    category: 'Innovation & Tech',
    description: 'ورشة عمل تطبيقية حول استخدام النماذج اللغوية الكبيرة وخوارزميات الرؤية الحاسوبية في تحليل الصور الإشعاعية والبيانات الصحية.',
    speakers: ['د. إياد سلطان', 'مهندسو الذكاء الاصطناعي الطبي'],
    agenda: [
      '04:00 PM - مقدمة في نماذج الذكاء الاصطناعي الطبي',
      '05:15 PM - تطبيق عملي: قراءة الصور الإشعاعية بنماذج التعلم العميق',
      '06:30 PM - نقاش حول أخلاقيات الاستخدام السريري'
    ]
  }
];

// Initial Applications
const INITIAL_APPLICATIONS = [
  {
    id: 'app-001',
    fullName: 'Sara Al-Khatib',
    email: 'sara.khatib@yu.edu.jo',
    phone: '+962 7 9876 5432',
    academicYear: 'Fourth Year (Year 4)',
    preferredDepartment: 'Academic Committee',
    status: 'Received',
    submittedAt: '2026-11-28 14:22',
    motivation: 'I have created high-yield summaries for internal medicine modules and would love to contribute to TGD lecture videos.',
    skills: ['Content Writing', 'Summary Creation', 'Peer Tutoring']
  },
  {
    id: 'app-002',
    fullName: 'Omar Qudah',
    email: 'omar.qudah@yu.edu.jo',
    phone: '+962 7 8123 4567',
    academicYear: 'Third Year (Year 3)',
    preferredDepartment: 'Community Health',
    status: 'Shortlisted',
    submittedAt: '2026-11-29 10:15',
    motivation: 'Passionate about school health screening and community health campaigns across Irbid and northern governorates.',
    skills: ['Public Health Outreach', 'Event Logistics', 'First Aid']
  }
];

// Initial Staged Extractions for Admin Verification
const INITIAL_STAGED_EXTRACTS = [
  {
    id: 'stg-1',
    title: 'اليوم الطبي المدرسي في مدرسة أبواب العلم للتميز وفحص 210 طلاب',
    category: 'Community Health Campaigns',
    date: '29 أيلول 2026',
    location: 'مدرسة أبواب العلم للتميز - إربد',
    collaboratingOrgs: 'Bond طب الأسنان، مدرسة أبواب العلم',
    summary: 'جلسات توعوية بالإسعافات الأولية ومحطات فحص سريري شامل للنمو وفقر الدم وفحص الأسنان.',
    achievements: 'فحص 210 طلاب، 80 فحصاً سريرياً شاملاً، مشاركة 15 متطوعاً',
    image: 'assets/images/activities/abwab-alelm-screening.jpg',
    status: 'published'
  },
  {
    id: 'stg-2',
    title: 'حملة أيلول الذهبي لسرطان الأطفال في مستشفى الأميرة رحمة ومركز الحسين للسرطان',
    category: 'Community Health Campaigns',
    date: '23 - 29 أيلول 2026',
    location: 'مستشفى الأميرة رحمة ومركز الحسين للسرطان',
    collaboratingOrgs: 'مؤسسة ومركز الحسين للسرطان، مستشفى رحمة',
    summary: 'أسبوع توعوي وترفيهي مكثف شمل كشكاً توعوياً للكشف المبكر استهدف قرابة 100 عائلة.',
    achievements: 'الوصول إلى 100 عائلة، جناح تفاعلي في مركز الحسين للسرطان',
    image: 'assets/images/activities/cancer-awareness-rahma.jpg',
    status: 'published'
  },
  {
    id: 'stg-3',
    title: 'حملة «كوني بخير» للتوعية والكشف المبكر عن سرطان الثدي',
    category: 'Community Health Campaigns',
    date: '24 تشرين الأول 2026',
    location: 'مستشفى الأميرة رحمة التعليمي',
    collaboratingOrgs: 'مؤسسة الحسين للسرطان، فريق OGIG',
    summary: 'يوم توعوي ضمن فعاليات أكتوبر الوردي للكشف المبكر عن سرطان الثدي وسلسلة ريلز توعوية.',
    achievements: 'توعية 140 سيدة، 8 منشورات وسلسلة ريلز حققت +8.5K وصول',
    image: 'assets/images/activities/koni-bikheir-banner.jpg',
    status: 'published'
  }
];

const INITIAL_QUIZZES = [
  {
    id: 'quiz-im-git-1',
    title: 'Gastroenterology & Hepatology High-Yield Self-Assessment',
    academicYearId: 'year-4',
    subjectId: 'internal-medicine',
    subjectName: 'Internal Medicine (الباطني)',
    fileName: 'GIT_High_Yield_Questions.txt',
    createdAt: '2026-12-01',
    questions: [
      {
        id: 'q-1',
        question: 'A 54-year-old man with chronic hepatitis C presents with ascites and spider angiomata. Diagnostic paracentesis reveals a Serum-Ascites Albumin Gradient (SAAG) of 1.4 g/dL. Which of the following is the most likely mechanism?',
        options: [
          'Peritoneal carcinomatosis',
          'Portal hypertension due to liver cirrhosis',
          'Tuberculous peritonitis',
          'Nephrotic syndrome'
        ],
        correctIndex: 1,
        explanation: 'A SAAG >= 1.1 g/dL indicates portal hypertension (e.g., cirrhosis, heart failure, Budd-Chiari syndrome).'
      },
      {
        id: 'q-2',
        question: 'Which endoscopic and histologic finding is most characteristic of Crohn\'s disease compared to Ulcerative Colitis?',
        options: [
          'Continuous mucosal inflammation starting at the rectum',
          'Pseudopolyps confined to the colonic mucosa',
          'Transmural inflammation with skip lesions and non-caseating granulomas',
          'Lead-pipe appearance on barium enema'
        ],
        correctIndex: 2,
        explanation: 'Crohn\'s disease features transmural inflammation, skip lesions anywhere from mouth to anus, and non-caseating granulomas.'
      },
      {
        id: 'q-3',
        question: 'What is the first-line pharmacologic therapy to prevent variceal rebleeding in a stable cirrhotic patient?',
        options: [
          'Non-selective beta-blocker (e.g., Propranolol or Nadolol)',
          'Oral Vancomycin',
          'High-dose intravenous corticosteroids',
          'Loop diuretics alone'
        ],
        correctIndex: 0,
        explanation: 'Non-selective beta-blockers reduce portal venous pressure by decreasing splanchnic blood flow (beta-2 blockade) and cardiac output (beta-1 blockade).'
      }
    ]
  },
  {
    id: 'quiz-surg-1',
    title: 'Acute Abdomen & Surgical Emergencies MCQ Bank',
    academicYearId: 'year-4',
    subjectId: 'general-surgery',
    subjectName: 'General Surgery (الجراحة العامة)',
    fileName: 'Surgery_Acute_Abdomen_MCQs.txt',
    createdAt: '2026-12-01',
    questions: [
      {
        id: 'q-1',
        question: 'A 22-year-old male presents with periumbilical pain that migrated to the right lower quadrant over 12 hours, accompanied by anorexia and low-grade fever. Which physical exam sign indicates peritoneal irritation over the psoas muscle?',
        options: [
          'Murphy\'s sign',
          'Pain on passive extension of the right hip (Psoas sign)',
          'Cullen\'s sign',
          'Courvoisier\'s sign'
        ],
        correctIndex: 1,
        explanation: 'A positive Psoas sign (pain with passive right hip extension) suggests a retrocecal inflamed appendix irritating the iliopsoas muscle.'
      },
      {
        id: 'q-2',
        question: 'What is the initial imaging modality of choice in a young female of childbearing age presenting with suspected acute appendicitis?',
        options: [
          'Abdominal CT with IV contrast',
          'Abdominal & Pelvic Ultrasound',
          'Plain upright abdominal X-ray',
          'Diagnostic laparoscopy'
        ],
        correctIndex: 1,
        explanation: 'Ultrasound is preferred initially in young females and children to avoid ionizing radiation and evaluate gynecologic differentials.'
      }
    ]
  }
];

// ==============================================================
// 5. DATA STORE CLASS
// ==============================================================
class TGDDataStore {
  constructor() {
    this.init();
  }

  init() {
    if (!localStorage.getItem(STORAGE_KEYS.RESOURCES)) {
      localStorage.setItem(STORAGE_KEYS.RESOURCES, JSON.stringify(INITIAL_RESOURCES));
    }
    if (!localStorage.getItem(STORAGE_KEYS.NEWS)) {
      localStorage.setItem(STORAGE_KEYS.NEWS, JSON.stringify(INITIAL_NEWS));
    }
    if (!localStorage.getItem(STORAGE_KEYS.EVENTS)) {
      localStorage.setItem(STORAGE_KEYS.EVENTS, JSON.stringify(INITIAL_EVENTS));
    }
    if (!localStorage.getItem(STORAGE_KEYS.TEAM)) {
      localStorage.setItem(STORAGE_KEYS.TEAM, JSON.stringify(INITIAL_TEAM));
    }
    if (!localStorage.getItem(STORAGE_KEYS.APPLICATIONS)) {
      localStorage.setItem(STORAGE_KEYS.APPLICATIONS, JSON.stringify(INITIAL_APPLICATIONS));
    }
    if (!localStorage.getItem(STORAGE_KEYS.BOOKMARKS)) {
      localStorage.setItem(STORAGE_KEYS.BOOKMARKS, JSON.stringify([]));
    }
    if (!localStorage.getItem(STORAGE_KEYS.VIDEOS)) {
      localStorage.setItem(STORAGE_KEYS.VIDEOS, JSON.stringify(INITIAL_VIDEOS));
    }
    if (!localStorage.getItem(STORAGE_KEYS.PLAYLISTS)) {
      localStorage.setItem(STORAGE_KEYS.PLAYLISTS, JSON.stringify(INITIAL_ACADEMIC_PLAYLISTS));
    }
    if (!localStorage.getItem(STORAGE_KEYS.STAGING)) {
      localStorage.setItem(STORAGE_KEYS.STAGING, JSON.stringify(INITIAL_STAGED_EXTRACTS));
    }
    if (!localStorage.getItem(STORAGE_KEYS.QUIZZES)) {
      localStorage.setItem(STORAGE_KEYS.QUIZZES, JSON.stringify(INITIAL_QUIZZES));
    }
    if (!localStorage.getItem(STORAGE_KEYS.TICKER)) {
      localStorage.setItem(STORAGE_KEYS.TICKER, JSON.stringify(this._buildDefaultTicker()));
    }
    if (!localStorage.getItem(STORAGE_KEYS.POPUP_ANNOUNCEMENTS)) {
      localStorage.setItem(STORAGE_KEYS.POPUP_ANNOUNCEMENTS, JSON.stringify([]));
    }
    if (!localStorage.getItem(STORAGE_KEYS.QUESTION_BANK)) {
      localStorage.setItem(STORAGE_KEYS.QUESTION_BANK, JSON.stringify(this._buildDefaultCentralQuestions()));
    }
    if (!localStorage.getItem(STORAGE_KEYS.QUIZ_SESSIONS)) {
      localStorage.setItem(STORAGE_KEYS.QUIZ_SESSIONS, JSON.stringify([]));
    }
    if (!localStorage.getItem(STORAGE_KEYS.CONFIG)) {
      localStorage.setItem(STORAGE_KEYS.CONFIG, JSON.stringify({
        youtubeChannel: '@thegooddoctors-TGD',
        youtubeSubscribers: '3.3K+',
        youtubeVideosCount: '1,090+',
        youtubeViews: '+429,000'
      }));
    }
  }

  // Academic Curriculum (Pre-Clinical & Clinical)
  mapToTrack(yearOrTrack) {
    if (yearOrTrack === 'pre-clinical' || yearOrTrack === 'year-2' || yearOrTrack === 'year-3') return 'pre-clinical';
    if (yearOrTrack === 'clinical' || yearOrTrack === 'year-4' || yearOrTrack === 'year-5' || yearOrTrack === 'year-6') return 'clinical';
    return yearOrTrack;
  }
  getYears() {
    return INITIAL_YEARS;
  }
  getYearById(yearId) {
    const track = this.mapToTrack(yearId);
    return INITIAL_YEARS.find(y => y.id === track) || INITIAL_YEARS[0];
  }

  // Academic Resources
  getResources() {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.RESOURCES) || '[]');
  }
  getResourceById(id) {
    return this.getResources().find(r => r.id === id);
  }
  getResourcesByYear(yearId) {
    const targetTrack = this.mapToTrack(yearId);
    return this.getResources().filter(r => this.mapToTrack(r.academicYearId || r.track) === targetTrack);
  }
  getResourcesBySubject(subjectId) {
    return this.getResources().filter(r => r.subjectId === subjectId);
  }
  addResource(resource) {
    const list = this.getResources();
    resource.id = resource.id || 'res-' + Date.now();
    resource.downloadCount = resource.downloadCount || 0;
    list.unshift(resource);
    localStorage.setItem(STORAGE_KEYS.RESOURCES, JSON.stringify(list));
    return resource;
  }
  deleteResource(id) {
    let list = this.getResources();
    list = list.filter(r => r.id !== id);
    localStorage.setItem(STORAGE_KEYS.RESOURCES, JSON.stringify(list));
  }

  // YouTube Playlists for Academic Subjects (with auto-matching by subject name)
  matchSubjectByPlaylistTitle(title) {
    const t = String(title || '').toLowerCase();
    const rules = [
      { id: 'internal-medicine', re: /\binternal medicine\b|الباطني/i },
      { id: 'general-surgery', re: /\bsurgery\b|الجراحة/i },
      { id: 'pediatrics', re: /\bpediatric|paediatric|الأطفال/i },
      { id: 'obgyn', re: /\bobstetric|gynecolog|ob\/?gyn|النسائية/i },
      { id: 'orthopedics', re: /\borthopedic|العظام/i },
      { id: 'ophthalmology', re: /\bophthalmolog|العيون/i },
      { id: 'ent', re: /\bent\b|otorhinolaryngolog|الأنف/i },
      { id: 'psychiatry', re: /\bpsychiatr|النفسي/i },
      { id: 'dermatology', re: /\bdermatolog|الجلدية/i },
      { id: 'emergency-icu', re: /\bemergency|\bicu\b|الطوارئ/i },
      { id: 'community-medicine', re: /\bcommunity|\bfamily medicine|طب الأسرة/i },
      { id: 'clinical-skills', re: /\bworkshop|\bclinical skills|\bosce\b|مهارات/i },
      { id: 'pathology', re: /\bpathology\b|باثولوجي|علم الأمراض/i },
      { id: 'pharmacology', re: /\bpharmacology\b|فارماكولوجي|علم الأدوية/i },
      { id: 'physiology', re: /\bphysiology\b|فيزيولوجيا/i },
      { id: 'anatomy', re: /\banatomy\b|التشريح/i },
      { id: 'microbiology', re: /\bmicrobiology\b|immunology|الأحياء الدقيقة/i },
      { id: 'biochemistry', re: /\bbiochemistry\b|\bbiology\b|الكيمياء الحيوية/i },
      { id: 'medical-research-ai', re: /\bresearch\b|\bai\b|البحث العلمي/i },
      { id: 'cardiovascular-basic', re: /\bcvs\b|cardiovascular|الدوران/i },
      { id: 'respiratory-basic', re: /\brs\b|respiratory|التنفسي/i },
      { id: 'gastrointestinal-basic', re: /\bgit\b|gastrointestinal|الهضمي/i },
      { id: 'renal-basic', re: /\bugs\b|\brenal\b|urinary|الكلى/i },
      { id: 'neuro-basic', re: /\bneuro|nervous|العصبي/i },
      { id: 'endocrine-basic', re: /\bendocrine|الغدد/i },
      { id: 'hematopoietic-basic', re: /\bhls\b|hematopoiet|الدم/i },
      { id: 'msk-skin-basic', re: /\bmss\b|\bmsk\b|musculoskeletal|العضلي/i }
    ];
    for (const r of rules) {
      if (r.re.test(t)) return r.id;
    }
    return null;
  }
  getAcademicPlaylists() {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.PLAYLISTS) || JSON.stringify(INITIAL_ACADEMIC_PLAYLISTS));
  }
  saveAcademicPlaylist(subjectId, playlistId, playlistTitle) {
    const list = this.getAcademicPlaylists();
    const existing = list.find(p => p.subjectId === subjectId);
    if (existing) {
      existing.playlistId = playlistId;
      if (playlistTitle) existing.playlistTitle = playlistTitle;
    } else {
      list.push({
        subjectId,
        subjectName: playlistTitle || subjectId,
        playlistId,
        playlistTitle: playlistTitle || subjectId,
        extraPlaylists: [],
        videos: []
      });
    }
    localStorage.setItem(STORAGE_KEYS.PLAYLISTS, JSON.stringify(list));
  }
  getPlaylistBySubject(subjectId) {
    const list = this.getAcademicPlaylists();
    return list.find(p => p.subjectId === subjectId) || null;
  }
  getPlaylistsByYear(yearId) {
    const list = this.getAcademicPlaylists();
    return list.filter(p => p.yearId === yearId);
  }

  // YouTube Video Media Hub
  getVideos() {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.VIDEOS) || '[]');
  }
  getVideoById(id) {
    return this.getVideos().find(v => v.id === id || v.youtubeId === id);
  }
  getVideosByCategory(cat) {
    if (!cat || cat === 'all') return this.getVideos();
    return this.getVideos().filter(v => v.category === cat);
  }
  addVideo(video) {
    const list = this.getVideos();
    video.id = video.id || 'vid-' + Date.now();
    video.views = video.views || '1.2K';
    video.thumbnail = video.thumbnail || `https://img.youtube.com/vi/${video.youtubeId}/hqdefault.jpg`;
    list.unshift(video);
    localStorage.setItem(STORAGE_KEYS.VIDEOS, JSON.stringify(list));
    return video;
  }
  deleteVideo(id) {
    let list = this.getVideos();
    list = list.filter(v => v.id !== id && v.youtubeId !== id);
    localStorage.setItem(STORAGE_KEYS.VIDEOS, JSON.stringify(list));
  }

  // News & Activities
  getNews() {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.NEWS) || '[]');
  }
  getNewsById(id) {
    return this.getNews().find(n => n.id === id);
  }
  addNews(newsItem) {
    const list = this.getNews();
    newsItem.id = newsItem.id || 'act-' + Date.now();
    list.unshift(newsItem);
    localStorage.setItem(STORAGE_KEYS.NEWS, JSON.stringify(list));
    return newsItem;
  }
  deleteNews(id) {
    let list = this.getNews();
    list = list.filter(n => n.id !== id);
    localStorage.setItem(STORAGE_KEYS.NEWS, JSON.stringify(list));
  }

  // Homepage Animated News Ticker / Text Bar
  _buildDefaultTicker() {
    return INITIAL_NEWS.map(n => ({
      id: 'tk-' + n.id,
      newsId: n.id,
      title: n.title,
      category: n.category || 'News',
      date: n.date || '',
      image: n.image || 'assets/images/tgd-logo.png',
      link: `/news-detail?id=${n.id}`
    }));
  }
  getTickerItems() {
    const raw = localStorage.getItem(STORAGE_KEYS.TICKER);
    if (raw === null) return this._buildDefaultTicker();
    try {
      return JSON.parse(raw);
    } catch (e) {
      return [];
    }
  }
  addTickerItem(item) {
    const list = this.getTickerItems();
    const entry = {
      id: item.id || 'tk-' + Date.now(),
      newsId: item.newsId || null,
      title: String(item.title || '').trim(),
      category: String(item.category || 'Announcement').trim(),
      date: String(item.date || '').trim(),
      image: item.image || 'assets/images/tgd-logo.png',
      link: item.link || '/news'
    };
    list.unshift(entry);
    localStorage.setItem(STORAGE_KEYS.TICKER, JSON.stringify(list));
    return entry;
  }
  deleteTickerItem(id) {
    let list = this.getTickerItems();
    list = list.filter(t => t.id !== id);
    localStorage.setItem(STORAGE_KEYS.TICKER, JSON.stringify(list));
  }

  // Homepage Popup Announcements / Alerts (Admin & Community)
  getPopupAnnouncements() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEYS.POPUP_ANNOUNCEMENTS) || '[]');
    } catch (e) {
      return [];
    }
  }
  addPopupAnnouncement(item) {
    const list = this.getPopupAnnouncements();
    const entry = {
      id: item.id || 'pop-' + Date.now(),
      newsId: item.newsId || null,
      title: String(item.title || '').trim(),
      category: String(item.category || 'Announcement').trim(),
      date: String(item.date || '').trim(),
      image: item.image || '',
      link: item.link || '/news'
    };
    list.unshift(entry);
    localStorage.setItem(STORAGE_KEYS.POPUP_ANNOUNCEMENTS, JSON.stringify(list));
    return entry;
  }
  deletePopupAnnouncement(id) {
    let list = this.getPopupAnnouncements();
    list = list.filter(p => p.id !== id);
    localStorage.setItem(STORAGE_KEYS.POPUP_ANNOUNCEMENTS, JSON.stringify(list));
  }

  // Staged Activities from Newsletter
  getStagedExtracts() {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.STAGING) || '[]');
  }
  updateStagedExtract(id, updatedFields) {
    const list = this.getStagedExtracts();
    const item = list.find(s => s.id === id);
    if (item) {
      Object.assign(item, updatedFields);
      localStorage.setItem(STORAGE_KEYS.STAGING, JSON.stringify(list));
      return item;
    }
    return null;
  }
  approveAndPublishExtract(id) {
    const list = this.getStagedExtracts();
    const item = list.find(s => s.id === id);
    if (!item) return null;

    const currentNews = this.getNews();
    const isDuplicate = currentNews.some(n => n.title.trim().toLowerCase() === item.title.trim().toLowerCase());
    
    if (isDuplicate) {
      item.status = 'published';
      localStorage.setItem(STORAGE_KEYS.STAGING, JSON.stringify(list));
      return { duplicate: true, item };
    }

    const newsEntry = {
      id: 'act-' + Date.now(),
      title: item.title,
      category: item.category,
      categoryAr: 'صحة المجتمع والميدان',
      date: item.date,
      location: item.location,
      author: 'TGD Executive Team',
      image: item.image || 'assets/images/activities/abwab-alelm-screening.jpg',
      gallery: [item.image || 'assets/images/activities/abwab-alelm-screening.jpg'],
      summary: item.summary,
      content: `
        <p class="lead font-medium text-lg text-slate-700 mb-4">${item.summary}</p>
        <h3 class="text-xl font-bold text-[#0B1B3D] mt-6 mb-3">تفاصيل الفعالية والأثر المحقق</h3>
        <p class="text-slate-600 mb-4">${item.achievements || 'تم تنفيذ النشاط بنجاح بمشاركة متطوعي كلية الطب بجامعة اليرموك.'}</p>
        ${item.collaboratingOrgs ? `<p class="text-xs text-slate-500">الشركاء والجهات المتعاونة: <strong>${item.collaboratingOrgs}</strong></p>` : ''}
      `,
      partners: item.collaboratingOrgs ? item.collaboratingOrgs.split('،') : []
    };

    currentNews.unshift(newsEntry);
    localStorage.setItem(STORAGE_KEYS.NEWS, JSON.stringify(currentNews));

    item.status = 'published';
    localStorage.setItem(STORAGE_KEYS.STAGING, JSON.stringify(list));
    return newsEntry;
  }
  rejectStagedExtract(id) {
    const list = this.getStagedExtracts();
    const item = list.find(s => s.id === id);
    if (item) {
      item.status = 'rejected';
      localStorage.setItem(STORAGE_KEYS.STAGING, JSON.stringify(list));
      return true;
    }
    return false;
  }

  // Events
  getEvents() {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.EVENTS) || '[]');
  }
  getEventById(id) {
    return this.getEvents().find(e => e.id === id);
  }
  addEvent(eventItem) {
    const list = this.getEvents();
    eventItem.id = eventItem.id || 'ev-' + Date.now();
    eventItem.registeredCount = eventItem.registeredCount || 0;
    list.unshift(eventItem);
    localStorage.setItem(STORAGE_KEYS.EVENTS, JSON.stringify(list));
    return eventItem;
  }
  deleteEvent(id) {
    let list = this.getEvents();
    list = list.filter(e => e.id !== id);
    localStorage.setItem(STORAGE_KEYS.EVENTS, JSON.stringify(list));
  }

  // Team
  getTeam() {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.TEAM) || JSON.stringify(INITIAL_TEAM));
  }
  getTeamById(id) {
    return this.getTeam().find(m => m.id === id);
  }
  addTeamMember(member) {
    const list = this.getTeam();
    member.id = member.id || 'tm-' + Date.now();
    member.image = member.image || 'assets/images/tgd-logo.png';
    member.year = member.year || 'Faculty of Medicine - Yarmouk University';
    member.yearAr = member.yearAr || 'كلية الطب - جامعة اليرموك';
    list.push(member);
    localStorage.setItem(STORAGE_KEYS.TEAM, JSON.stringify(list));
    return member;
  }
  updateTeamMember(id, fields) {
    const list = this.getTeam();
    const item = list.find(m => m.id === id);
    if (item) {
      Object.assign(item, fields);
      localStorage.setItem(STORAGE_KEYS.TEAM, JSON.stringify(list));
      return item;
    }
    return null;
  }
  deleteTeamMember(id) {
    let list = this.getTeam();
    list = list.filter(m => m.id !== id);
    localStorage.setItem(STORAGE_KEYS.TEAM, JSON.stringify(list));
  }
  moveTeamMember(id, direction) {
    const list = this.getTeam();
    const idx = list.findIndex(m => m.id === id);
    if (idx === -1) return false;
    const tier = list[idx].tier;
    // Find adjacent member in the same tier
    let swapIdx = -1;
    if (direction === 'up') {
      for (let i = idx - 1; i >= 0; i--) {
        if (list[i].tier === tier) { swapIdx = i; break; }
      }
    } else if (direction === 'down') {
      for (let i = idx + 1; i < list.length; i++) {
        if (list[i].tier === tier) { swapIdx = i; break; }
      }
    }
    if (swapIdx === -1) return false;
    const temp = list[idx];
    list[idx] = list[swapIdx];
    list[swapIdx] = temp;
    localStorage.setItem(STORAGE_KEYS.TEAM, JSON.stringify(list));
    return true;
  }

  // Interactive Question Banks & Quizzes
  getQuizzes() {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.QUIZZES) || JSON.stringify(INITIAL_QUIZZES));
  }
  getQuizzesByYear(yearId) {
    const targetTrack = this.mapToTrack(yearId);
    return this.getQuizzes().filter(q => this.mapToTrack(q.academicYearId || q.track) === targetTrack);
  }
  getQuizzesBySubject(subjectId) {
    return this.getQuizzes().filter(q => q.subjectId === subjectId);
  }
  addQuiz(quiz) {
    const list = this.getQuizzes();
    quiz.id = quiz.id || 'quiz-' + Date.now();
    quiz.createdAt = new Date().toISOString().slice(0, 10);
    list.unshift(quiz);
    localStorage.setItem(STORAGE_KEYS.QUIZZES, JSON.stringify(list));
    return quiz;
  }
  deleteQuiz(id) {
    let list = this.getQuizzes();
    list = list.filter(q => q.id !== id);
    localStorage.setItem(STORAGE_KEYS.QUIZZES, JSON.stringify(list));
  }

  // Centralized Question Bank & Version Control
  _buildDefaultCentralQuestions() {
    const out = [];
    const nowIso = new Date().toISOString();
    (INITIAL_QUIZZES || []).forEach(qz => {
      (qz.questions || []).forEach((q, idx) => {
        const snapshot = {
          version: 1,
          savedAt: nowIso,
          editor: 'TGD Seed Catalog',
          question: q.question,
          options: (q.options || []).slice(),
          correctIndex: typeof q.correctIndex === 'number' ? q.correctIndex : 0,
          image: q.image || '',
          imageCaption: q.imageCaption || '',
          classification: q.classification || 'Clinical Reasoning',
          difficulty: q.difficulty || 'Medium',
          reviewStatus: 'approved',
          answerKeyFlag: null,
          imageFlag: null,
          aiExplanation: null,
          approvedExplanation: q.explanation
            ? {
                correctAnswerExplanation: q.explanation,
                optionExplanations: [],
                keyLearningPoints: [],
                references: [],
                approvedBy: 'TGD Seed Catalog',
                approvedAt: nowIso
              }
            : null,
          explanation: q.explanation || ''
        };
        out.push({
          id: `qb-${qz.id}-${idx + 1}`,
          version: 1,
          trackId: this.mapToTrack(qz.academicYearId),
          subjectId: qz.subjectId || 'internal-medicine',
          subjectName: qz.subjectName || 'General Medicine',
          ...snapshot,
          revisions: [snapshot],
          createdAt: nowIso,
          updatedAt: nowIso
        });
      });
    });
    return out;
  }

  getCentralQuestions() {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.QUESTION_BANK);
      return raw ? JSON.parse(raw) : this._buildDefaultCentralQuestions();
    } catch (e) {
      return [];
    }
  }

  getCentralQuestionById(id) {
    return this.getCentralQuestions().find(q => q.id === id) || null;
  }

  saveCentralQuestion(qData, editorName = 'Academic Reviewer') {
    const list = this.getCentralQuestions();
    const nowIso = new Date().toISOString();
    const existingIdx = qData.id ? list.findIndex(q => q.id === qData.id) : -1;
    const existing = existingIdx >= 0 ? list[existingIdx] : null;
    const nextVersion = existing ? (existing.version || 1) + 1 : 1;

    const cleanOptions = Array.isArray(qData.options) ? qData.options.map(o => String(o).trim()) : [];
    const correctIndex = typeof qData.correctIndex === 'number' ? qData.correctIndex : 0;

    // Keep AI-generated explanation separate from human-approved explanation
    const aiExplanation = qData.aiExplanation ? JSON.parse(JSON.stringify(qData.aiExplanation)) : (existing?.aiExplanation || null);
    let approvedExplanation = qData.approvedExplanation ? JSON.parse(JSON.stringify(qData.approvedExplanation)) : (existing?.approvedExplanation || null);

    if (qData.reviewStatus === 'approved' && !approvedExplanation && aiExplanation) {
      approvedExplanation = {
        correctAnswerExplanation: aiExplanation.correctAnswerExplanation || '',
        optionExplanations: JSON.parse(JSON.stringify(aiExplanation.optionExplanations || [])),
        keyLearningPoints: (aiExplanation.keyLearningPoints || []).slice(),
        references: JSON.parse(JSON.stringify(aiExplanation.references || [])),
        approvedBy: editorName,
        approvedAt: nowIso
      };
    }

    const summaryExplanation =
      approvedExplanation?.correctAnswerExplanation ||
      aiExplanation?.correctAnswerExplanation ||
      String(qData.explanation || '').trim();

    const snapshot = {
      version: nextVersion,
      savedAt: nowIso,
      editor: editorName,
      question: String(qData.question || '').trim(),
      options: cleanOptions,
      correctIndex,
      image: qData.image || '',
      imageCaption: qData.imageCaption || '',
      classification: qData.classification || 'General',
      difficulty: qData.difficulty || 'Medium',
      reviewStatus: qData.reviewStatus || (aiExplanation ? 'pending_review' : 'draft'),
      answerKeyFlag: qData.answerKeyFlag || null,
      imageFlag: qData.imageFlag || null,
      aiExplanation,
      approvedExplanation,
      explanation: summaryExplanation
    };

    const record = {
      id: existing ? existing.id : (qData.id || 'qb-' + Date.now() + '-' + Math.floor(Math.random() * 1000)),
      version: nextVersion,
      trackId: this.mapToTrack(qData.trackId || qData.academicYearId || existing?.trackId || 'clinical'),
      subjectId: qData.subjectId || existing?.subjectId || 'internal-medicine',
      subjectName: qData.subjectName || existing?.subjectName || 'General Medicine',
      ...snapshot,
      revisions: existing ? [...(existing.revisions || []), snapshot] : [snapshot],
      createdAt: existing ? existing.createdAt : nowIso,
      updatedAt: nowIso
    };

    if (existingIdx >= 0) {
      list[existingIdx] = record;
    } else {
      list.unshift(record);
    }

    localStorage.setItem(STORAGE_KEYS.QUESTION_BANK, JSON.stringify(list));
    return record;
  }

  deleteCentralQuestion(id) {
    const list = this.getCentralQuestions().filter(q => q.id !== id);
    localStorage.setItem(STORAGE_KEYS.QUESTION_BANK, JSON.stringify(list));
  }

  // Version-locked Quiz Sessions (preserves original question versions across attempts)
  getQuizSessions() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEYS.QUIZ_SESSIONS) || '[]');
    } catch (e) {
      return [];
    }
  }

  saveQuizSession(session) {
    const list = this.getQuizSessions();
    const idx = list.findIndex(s => s.sessionId === session.sessionId);
    if (idx >= 0) list[idx] = session;
    else list.unshift(session);
    localStorage.setItem(STORAGE_KEYS.QUIZ_SESSIONS, JSON.stringify(list.slice(0, 50)));
    return session;
  }
  parseQuestionFileText(rawText) {
    const normalized = String(rawText || '')
      .replace(/\r\n/g, '\n')
      .replace(/\r/g, '\n')
      .replace(/\u00A0/g, ' ')
      .replace(/[\u200B-\u200D\uFEFF]/g, '');

    if (!normalized.trim()) return [];

    // Helper: detect page numbers / boilerplate headers/footers that should be ignored
    const isBoilerplateLine = (line) => {
      if (!line) return false;
      return (
        /^(?:page|pg\.?|صفحة|الصفحة)\s*\d+(?:\s*(?:of|\/|من)\s*\d+)?$/i.test(line) ||
        /^[-–—_=*•·\s]{3,}$/.test(line) ||
        /^\d{1,3}$/.test(line)
      );
    };

    // Helper: expand inline options when multiple options sit on a single line (e.g. "A) Foo  B) Bar  C) Baz  D) Qux")
    const expandInlineOptions = (line) => {
      const inlineMatches = line.match(/(?:^|\s)(\*?[A-Fa-f][\)\.]|\*?\([A-Fa-f]\))\s+/g);
      if (inlineMatches && inlineMatches.length >= 2) {
        return line
          .replace(/\s+(?=\*?[A-Fa-f][\)\.]\s+|\*?\([A-Fa-f]\)\s+)/g, '\n')
          .split('\n')
          .map(s => s.trim())
          .filter(Boolean);
      }
      return [line];
    };

    const rawLines = normalized.split('\n');
    const lines = [];
    for (const raw of rawLines) {
      const trimmed = raw.trim();
      if (!trimmed) {
        lines.push('');
        continue;
      }
      if (isBoilerplateLine(trimmed)) continue;
      for (const expanded of expandInlineOptions(trimmed)) {
        lines.push(expanded);
      }
    }

    const AR_OPT_MAP = { 'أ': 0, 'ا': 0, 'إ': 0, 'ب': 1, 'ج': 2, 'د': 3, 'ه': 4, 'هـ': 4, 'و': 5 };

    // Regexes
    const reExplicitQuestionStart = /^(?:Q(?:uestion)?\s*\d*\s*[\)\.\:\-]|س(?:ؤال)?\s*\d*\s*[\)\.\:\-]|(?:\d{1,3})\s*[\)\.\:\-])\s*(.+)$/i;
    const reEnOption = /^(\*?)\s*(?:\(([A-Fa-f])\)|([A-Fa-f])[\)\.\:\-])\s+(.+)$/;
    const reArOption = /^(\*?)\s*(?:\(([أاإبجدهو]|هـ)\)|([أاإبجدهو]|هـ)[\)\.\:\-])\s+(.+)$/;
    const reAnswerLine = /^(?:Answer|Ans|Correct(?:\s+Answer)?|Key|الإجابة(?:\s+الصحيحة)?|الاجابة(?:\s+الصحيحة)?|الجواب(?:\s+الصحيح)?)\s*[:：\-]\s*(.+)$/i;
    const reExplanationLine = /^(?:Explanation|Rationale|Exp|Note|التوضيح|الشرح|التعليل)\s*[:：\-]\s*(.*)$/i;
    const reInlineCorrectMarker = /\((?:correct|صح|صحيح)\)|\[(?:correct|صح)\]|✓|✔|✅/i;

    const parseOptionLine = (line) => {
      let m = line.match(reEnOption);
      if (m) {
        const star = m[1] === '*';
        const letter = (m[2] || m[3]).toUpperCase();
        const optIndex = 'ABCDEF'.indexOf(letter);
        const body = m[4].trim();
        return { letter, optIndex, star, body, script: 'en' };
      }
      m = line.match(reArOption);
      if (m) {
        const star = m[1] === '*';
        const letter = m[2] || m[3];
        const optIndex = AR_OPT_MAP[letter];
        const body = m[4].trim();
        return { letter, optIndex, star, body, script: 'ar' };
      }
      return null;
    };

    const parseAnswerValue = (val, optionsCount) => {
      const clean = String(val || '').trim();
      if (!clean) return -1;
      // Match English letter A-F at start or after parenthesis
      const enMatch = clean.match(/^\(?([A-Fa-f])\)?(?:\b|[\)\.\:\-\s]|$)/);
      if (enMatch) {
        const idx = 'ABCDEF'.indexOf(enMatch[1].toUpperCase());
        if (idx >= 0 && idx < optionsCount) return idx;
      }
      // Match Arabic option letter
      const arMatch = clean.match(/^\(?([أاإبجدهو]|هـ)\)?(?:\s|[\)\.\:\-]|$)/);
      if (arMatch && typeof AR_OPT_MAP[arMatch[1]] === 'number') {
        const idx = AR_OPT_MAP[arMatch[1]];
        if (idx >= 0 && idx < optionsCount) return idx;
      }
      // Match numeric 1-6
      const numMatch = clean.match(/^(\d)$/);
      if (numMatch) {
        const idx = parseInt(numMatch[1], 10) - 1;
        if (idx >= 0 && idx < optionsCount) return idx;
      }
      return -1;
    };

    const questions = [];
    let state = 'IDLE'; // IDLE | IN_QUESTION | IN_OPTION | IN_EXPLANATION
    let current = null;
    let pendingParagraph = []; // Holds only the most recent contiguous paragraph (for unnumbered questions)

    const finalizeCurrent = () => {
      if (current && current.question.trim() && current.options.length >= 2) {
        const answerDetected = current.correctIndex >= 0 && current.correctIndex < current.options.length;
        questions.push({
          id: 'q-' + (questions.length + 1),
          question: current.question.trim(),
          options: current.options.map(o => o.trim()),
          correctIndex: answerDetected ? current.correctIndex : 0,
          answerDetected,
          explanation: current.explanation.trim()
        });
      }
      current = null;
      state = 'IDLE';
    };

    for (let i = 0; i < lines.length; i++) {
      const line = lines[i];

      // Blank line handling
      if (!line) {
        if (state === 'IDLE') {
          // Discard any previous welcome / intro paragraph so it never leaks into a question
          pendingParagraph = [];
        } else if (state === 'IN_EXPLANATION') {
          finalizeCurrent();
          pendingParagraph = [];
        }
        continue;
      }

      // 1. Check Answer line (only valid when we already have options)
      const ansMatch = line.match(reAnswerLine);
      if (ansMatch && current && current.options.length >= 2) {
        const detected = parseAnswerValue(ansMatch[1], current.options.length);
        if (detected >= 0) current.correctIndex = detected;
        state = 'IN_EXPLANATION';
        continue;
      }

      // 2. Check Explanation line (only valid when inside a question with options)
      const expMatch = line.match(reExplanationLine);
      if (expMatch && current && current.options.length >= 2) {
        const expText = expMatch[1].trim();
        current.explanation = current.explanation
          ? `${current.explanation} ${expText}`.trim()
          : expText;
        state = 'IN_EXPLANATION';
        continue;
      }

      // 3. Check Option line (A/B/C/D or أ/ب/ج/د)
      const opt = parseOptionLine(line);
      if (opt) {
        const isFirstOption = opt.optIndex === 0;
        const isSequentialNext = current && opt.optIndex === current.options.length;
        const canAttachToCurrent =
          current &&
          (
            (current.options.length === 0 && isFirstOption) ||
            (current.options.length > 0 && (isSequentialNext || opt.optIndex > current.options.length - 1))
          );

        if (canAttachToCurrent) {
          let optText = opt.body;
          if (opt.star || optText.startsWith('*') || reInlineCorrectMarker.test(optText)) {
            current.correctIndex = current.options.length;
            optText = optText.replace(/^\*\s*/, '').replace(reInlineCorrectMarker, '').trim();
          }
          current.options.push(optText);
          state = 'IN_OPTION';
          continue;
        }

        // Unnumbered question immediately preceding option A/أ
        if (!current && isFirstOption && pendingParagraph.length > 0) {
          current = {
            question: pendingParagraph.join(' ').trim(),
            options: [],
            correctIndex: -1,
            explanation: ''
          };
          pendingParagraph = [];
          let optText = opt.body;
          if (opt.star || optText.startsWith('*') || reInlineCorrectMarker.test(optText)) {
            current.correctIndex = 0;
            optText = optText.replace(/^\*\s*/, '').replace(reInlineCorrectMarker, '').trim();
          }
          current.options.push(optText);
          state = 'IN_OPTION';
          continue;
        }

        // New unnumbered question after previous question already finished options
        if (current && current.options.length >= 2 && isFirstOption && pendingParagraph.length > 0) {
          finalizeCurrent();
          current = {
            question: pendingParagraph.join(' ').trim(),
            options: [],
            correctIndex: -1,
            explanation: ''
          };
          pendingParagraph = [];
          let optText = opt.body;
          if (opt.star || optText.startsWith('*') || reInlineCorrectMarker.test(optText)) {
            current.correctIndex = 0;
            optText = optText.replace(/^\*\s*/, '').replace(reInlineCorrectMarker, '').trim();
          }
          current.options.push(optText);
          state = 'IN_OPTION';
          continue;
        }
      }

      // 4. Check Explicit Question Start (Q1., 1., Question 1:, س1:, etc.)
      const qMatch = line.match(reExplicitQuestionStart);
      if (qMatch) {
        // Finalize any previous complete question
        if (current) {
          finalizeCurrent();
        }
        pendingParagraph = [];
        current = {
          question: qMatch[1].trim(),
          options: [],
          correctIndex: -1,
          explanation: ''
        };
        state = 'IN_QUESTION';
        continue;
      }

      // 5. Continuation lines based on current state
      if (state === 'IN_QUESTION' && current) {
        // Full multi-line question stem preserved verbatim
        current.question += ' ' + line;
      } else if (state === 'IN_OPTION' && current && current.options.length > 0) {
        // Check if this line is actually the start of an unnumbered next question (only if followed shortly by A) / أ))
        const nextNonEmpty = lines.slice(i + 1).find(l => l.length > 0) || '';
        const nextOpt = parseOptionLine(nextNonEmpty);
        if (nextOpt && nextOpt.optIndex === 0 && current.options.length >= 2) {
          finalizeCurrent();
          pendingParagraph = [line];
        } else {
          // Multi-line option continuation: append verbatim to the current option
          let contText = line;
          if (reInlineCorrectMarker.test(contText)) {
            current.correctIndex = current.options.length - 1;
            contText = contText.replace(reInlineCorrectMarker, '').trim();
          }
          current.options[current.options.length - 1] += ' ' + contText;
        }
      } else if (state === 'IN_EXPLANATION' && current) {
        current.explanation = current.explanation ? `${current.explanation} ${line}` : line;
      } else {
        // IDLE: hold only the latest paragraph in case an unnumbered question starts before A)
        // Non-question paragraphs (welcome notes, titles, intros) are naturally discarded on blank lines or explicit Q1
        pendingParagraph.push(line);
      }
    }

    // Finalize the last question if valid
    finalizeCurrent();

    return questions;
  }

  // Applications
  getApplications() {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.APPLICATIONS) || '[]');
  }
  addApplication(appData) {
    const list = this.getApplications();
    const newApp = {
      id: 'app-' + (list.length + 1).toString().padStart(3, '0'),
      submittedAt: new Date().toISOString().replace('T', ' ').slice(0, 16),
      status: 'Received',
      ...appData
    };
    list.unshift(newApp);
    localStorage.setItem(STORAGE_KEYS.APPLICATIONS, JSON.stringify(list));
    return newApp;
  }
  updateApplicationStatus(id, newStatus) {
    const list = this.getApplications();
    const app = list.find(a => a.id === id);
    if (app) {
      app.status = newStatus;
      localStorage.setItem(STORAGE_KEYS.APPLICATIONS, JSON.stringify(list));
      return true;
    }
    return false;
  }

  // Bookmarks
  getBookmarks() {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.BOOKMARKS) || '[]');
  }
  toggleBookmark(resourceId) {
    let marks = this.getBookmarks();
    if (marks.includes(resourceId)) {
      marks = marks.filter(id => id !== resourceId);
    } else {
      marks.push(resourceId);
    }
    localStorage.setItem(STORAGE_KEYS.BOOKMARKS, JSON.stringify(marks));
    return marks.includes(resourceId);
  }
  isBookmarked(resourceId) {
    return this.getBookmarks().includes(resourceId);
  }

  // Preferred Year
  getUserYear() {
    return localStorage.getItem(STORAGE_KEYS.USER_YEAR) || 'all';
  }
  setUserYear(yearId) {
    localStorage.setItem(STORAGE_KEYS.USER_YEAR, yearId);
  }

  // YouTube & Platform Config
  getYoutubeConfig() {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.CONFIG) || '{}');
  }
  saveYoutubeConfig(cfg) {
    const current = this.getYoutubeConfig();
    localStorage.setItem(STORAGE_KEYS.CONFIG, JSON.stringify({ ...current, ...cfg }));
  }

  // Reset & Backup
  resetToDefaults() {
    localStorage.setItem(STORAGE_KEYS.RESOURCES, JSON.stringify(INITIAL_RESOURCES));
    localStorage.setItem(STORAGE_KEYS.NEWS, JSON.stringify(INITIAL_NEWS));
    localStorage.setItem(STORAGE_KEYS.EVENTS, JSON.stringify(INITIAL_EVENTS));
    localStorage.setItem(STORAGE_KEYS.TEAM, JSON.stringify(INITIAL_TEAM));
    localStorage.setItem(STORAGE_KEYS.APPLICATIONS, JSON.stringify(INITIAL_APPLICATIONS));
    localStorage.setItem(STORAGE_KEYS.VIDEOS, JSON.stringify(INITIAL_VIDEOS));
    localStorage.setItem(STORAGE_KEYS.PLAYLISTS, JSON.stringify(INITIAL_ACADEMIC_PLAYLISTS));
    localStorage.setItem(STORAGE_KEYS.STAGING, JSON.stringify(INITIAL_STAGED_EXTRACTS));
    localStorage.setItem(STORAGE_KEYS.QUIZZES, JSON.stringify(INITIAL_QUIZZES));
    localStorage.setItem(STORAGE_KEYS.TICKER, JSON.stringify(this._buildDefaultTicker()));
    localStorage.setItem(STORAGE_KEYS.POPUP_ANNOUNCEMENTS, JSON.stringify([]));
  }
  exportAll() {
    return JSON.stringify({
      resources: this.getResources(),
      news: this.getNews(),
      events: this.getEvents(),
      team: this.getTeam(),
      applications: this.getApplications(),
      videos: this.getVideos(),
      playlists: this.getAcademicPlaylists(),
      staging: this.getStagedExtracts(),
      quizzes: this.getQuizzes(),
      ticker: this.getTickerItems(),
      popupAnnouncements: this.getPopupAnnouncements(),
      centralQuestions: this.getCentralQuestions(),
      quizSessions: this.getQuizSessions(),
      exportedAt: new Date().toISOString()
    }, null, 2);
  }
}

// Global singleton instance
window.tgdStore = new TGDDataStore();
// One-time sync to v2.5 real @thegooddoctors-TGD YouTube videos & playlists (preserving all other admin edits)
if (localStorage.getItem('tgd_data_version') !== '2.4') {
  window.tgdStore.resetToDefaults();
  localStorage.setItem('tgd_data_version', '2.4');
}
if (localStorage.getItem('tgd_yt_real_sync') !== 'v2.5') {
  localStorage.setItem(STORAGE_KEYS.VIDEOS, JSON.stringify(INITIAL_VIDEOS));
  localStorage.setItem(STORAGE_KEYS.PLAYLISTS, JSON.stringify(INITIAL_ACADEMIC_PLAYLISTS));
  localStorage.setItem('tgd_yt_real_sync', 'v2.5');
}
