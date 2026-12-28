/**
 * TGD – The Good Doctors | Centralized Bilingual Localization Engine (EN / AR)
 * Supports:
 * - Zero-flicker synchronous RTL/LTR & lang initialization
 * - Key-based translations (data-i18n, data-i18n-placeholder, data-i18n-title)
 * - Bidirectional exact phrase translation for all pages & dynamically rendered UI
 * - Persistent language across navigation and refreshes (localStorage 'tgd_lang')
 */

const TGD_TRANSLATIONS = {
  en: {
    // Navigation
    nav_home: "Home",
    nav_about: "About Us",
    nav_news: "News & Activities",
    nav_academic: "Academic Hub",
    nav_media: "Media & Videos",
    nav_reports: "Impact & Achievements",
    nav_events: "Events",
    nav_team: "Our Team",
    nav_join: "Join TGD",
    nav_contact: "Contact",
    nav_admin: "Admin Portal",
    nav_search: "Search",
    nav_search_placeholder: "Search summaries, lectures, videos, news, and events...",
    ribbon_badge: "The Good Doctors",
    ribbon_text: "",
    your_year: "Your Year:",
    all_years: "All Years",
    lang_btn: "العربية",

    // Media & Videos
    media_title: "Official YouTube Channel & Media Hub",
    media_subtitle: "Watch official medical lectures, clinical workshops, awareness campaigns, and TARGET AI symposiums directly from @thegooddoctors-TGD.",
    media_stat_subscribers: "Channel Subscribers",
    media_stat_views: "Total Views",
    media_stat_videos: "Published Videos",
    media_channel_btn: "Visit Official YouTube Channel",
    media_filter_all: "All Videos",
    media_filter_lectures: "Medical Lectures",
    media_filter_workshops: "Workshops & Skills",
    media_filter_awareness: "Awareness Campaigns",
    media_filter_ai: "AI & TARGET",
    media_filter_highlights: "Highlights & Seminars",

    // Reports
    reports_title: "Impact & Achievements Archive",
    reports_subtitle: "Explore five years of documented achievements by medical students at Yarmouk University.",

    // Hero Homepage
    hero_badge: "Official Medical Student Platform",
    hero_title: "Elevating Medical Education.",
    hero_title_accent: "Empowering Future Physicians.",
    hero_subtitle: "TGD (The Good Doctors) is an ambitious, forward-thinking medical student community uniting clinical curiosity, high-yield peer learning, and impactful public health outreach.",
    hero_btn_academic: "Explore Academic Hub",
    hero_btn_join: "Join Our Community",
    hero_btn_story: "Discover Our Story",
    hero_stat_summaries: "Study Summaries",
    hero_stat_years: "Curriculum Covered",
    hero_stat_campaigns: "Health Campaigns",
    hero_stat_students: "Students Impacted",

    // Mission & Vision
    section_identity_badge: "Our Fundamental Identity",
    section_identity_title: "Built by Medical Students, For Future Healthcare Leaders",
    section_identity_desc: "Medical training demands relentless dedication. The Good Doctors was founded to ensure that every student is supported with top-tier academic summaries, practical clinical guidance, and direct community exposure.",
    mission_title: "Our Mission",
    mission_desc: "To transform the medical student experience by creating high-yield, peer-verified educational resources and organizing meaningful community health initiatives that bridge the gap between classroom science and human patient care.",
    vision_title: "Our Vision",
    vision_desc: "To be the premier digital ecosystem and medical leadership community in the region—nurturing empathetic, scientifically grounded, and innovative physicians capable of leading regional healthcare systems and contributing to global medical research.",

    // Pillars
    pillars_badge: "Comprehensive Scope",
    pillars_title: "Our Core Pillars of Impact",
    pillars_desc: "From basic sciences in lecture halls to community health campaigns and medical research, TGD operates across three integrated pillars.",
    pillar_1_title: "Academic Hub & Summaries",
    pillar_1_desc: "Curating high-yield lecture summaries reviewed by the TGD academic team, flash notes, and question banks covering Pre-Clinical and Clinical tracks.",
    pillar_3_title: "Community Health & Screening",
    pillar_3_desc: "Organizing diabetes and hypertension screening pavilions, pediatric caravans, and public health awareness drives for thousands of citizens.",
    pillar_4_title: "Research & Leadership",
    pillar_4_desc: "Mentoring undergraduate researchers, hosting scientific symposia, and guiding students on manuscript drafting for PubMed indexed journals.",

    // Academic Hub
    academic_title: "The Medical Student Academic Platform",
    academic_desc: "Structured by track and subject—meticulously curated by top-ranking students and vetted against gold-standard international references.",

    // Join Us Page & Simplified Form
    join_breadcrumb: "Join Us",
    join_badge: "Membership Application",
    join_hero_title_1: "Learn. Lead. Create.",
    join_hero_title_2: "Become a Good Doctor.",
    join_hero_desc: "Join a community of medical students dedicated to academic excellence, community health impact, and creative digital media.",
    join_cta_apply: "Apply Now",
    join_cta_nahno: "Volunteer with us on Nahno",
    join_form_badge: "Official Application Form",
    join_form_title: "Join The Good Doctors",
    join_form_sub: "Complete the quick form below to apply for membership.",
    join_lbl_fullname: "Full Name *",
    join_ph_fullname: "Enter your full name",
    join_lbl_email: "Email Address *",
    join_ph_email: "name@example.com",
    join_lbl_phone: "Phone Number *",
    join_ph_phone: "+962 7X XXX XXXX",
    join_lbl_year: "Academic Year *",
    join_year_placeholder: "Select your academic year...",
    join_year_1: "First Year",
    join_year_2: "Second Year",
    join_year_3: "Third Year",
    join_year_4: "Fourth Year",
    join_year_5: "Fifth Year",
    join_year_6: "Sixth Year",
    join_year_grad: "Graduate / Other",
    join_lbl_depts: "Department / Section of Interest * (Select one or more)",
    join_dept_academic: "Academic Education",
    join_dept_community: "Community Health",
    join_dept_media: "Media & Digital Production",
    join_lbl_cv: "CV Upload (Optional)",
    join_cv_hint: "Optional — PDF preferred (max 5 MB). You can submit without a CV.",
    join_cv_btn: "Choose CV File",
    join_cv_remove: "Remove File",
    join_btn_submit: "Submit Application",
    join_btn_submitting: "Submitting...",
    join_err_required: "Please fill in all required fields and select at least one department.",
    join_err_email: "Please enter a valid email address.",
    join_err_cv_type: "Please upload a PDF or Word (.pdf, .doc, .docx) file for your CV.",
    join_err_cv_size: "CV file size must be 5 MB or less.",
    join_success_badge: "Application Recorded",
    join_success_title: "Thank You for Applying!",
    join_success_desc: "Your membership application has been received and saved for review by the TGD Executive Committee.",
    join_success_ref: "Reference ID:",
    join_success_dept: "Selected Department(s):",
    join_success_home: "Return to Homepage",
    join_success_another: "Submit Another Application",

    // Footer
    footer_tagline: "The Good Doctors (TGD) is an official medical student-led initiative cultivating clinical excellence, high-yield peer academic mastery, and transformative community healthcare campaigns.",
    footer_affiliation: "Faculty of Medicine & University Hospital",
    footer_rights: "All Rights Reserved. Built for Medical Excellence."
  },

  ar: {
    // Navigation
    nav_home: "الرئيسية",
    nav_about: "من نحن",
    nav_news: "الأخبار والأنشطة",
    nav_academic: "المنصة الأكاديمية",
    nav_media: "الفيديو والإعلام",
    nav_reports: "الإنجازات والأثر",
    nav_events: "الفعاليات والورشات",
    nav_team: "فريقنا",
    nav_join: "انضم إلينا",
    nav_contact: "اتصل بنا",
    nav_admin: "بوابة الإدارة",
    nav_search: "بحث",
    nav_search_placeholder: "ابحث في التلاخيص الطبية، المحاضرات، الفيديوهات، والأخبار...",
    ribbon_badge: "The Good Doctors",
    ribbon_text: "",
    your_year: "سنتك الدراسية:",
    all_years: "جميع السنوات",
    lang_btn: "English",

    // Media & Videos
    media_title: "قناة يوتيوب الرسمية والمركز المرئي",
    media_subtitle: "شاهد المحاضرات الطبية المعتمدة، وشروحات المهارات السريرية، وتغطيات الأيام التوعوية ومؤتمر الذكاء الاصطناعي TARGET مباشرة من قناتنا الرسمية @thegooddoctors-TGD.",
    media_stat_subscribers: "مشترك في القناة",
    media_stat_views: "مشاهدة للفيديوهات",
    media_stat_videos: "فيديو مسجل ومنشور",
    media_channel_btn: "زيارة قناة يوتيوب الرسمية",
    media_filter_all: "جميع الفيديوهات",
    media_filter_lectures: "شروحات المساقات الطبية",
    media_filter_workshops: "ورشات المهارات والتدريب",
    media_filter_awareness: "حملات التوعية الميدانية",
    media_filter_ai: "الذكاء الاصطناعي TARGET",
    media_filter_highlights: "لقاءات وإضاءات تعريفية",

    // Reports
    reports_title: "أرشيف الإنجازات والأثر",
    reports_subtitle: "استكشف خمس سنوات من التوثيق المؤسسي لإنجازات طلبة كلية الطب في جامعة اليرموك.",

    // Hero Homepage
    hero_badge: "المنصة الرسمية لطلبة الطب",
    hero_title: "الارتقاء بالتعليم الطبي.",
    hero_title_accent: "تمكين أطباء المستقبل.",
    hero_subtitle: "تعد TGD (الأطباء الأخيار – The Good Doctors) مجتمعاً طلابياً طبياً طموحاً ورائداً، يجمع بين الفضول السريري، والتعلم عالي الكفاءة بين الأقران، وحملات الصحة المجتمعية ذات الأثر الملموس.",
    hero_btn_academic: "استكشف المنصة الأكاديمية",
    hero_btn_join: "انضم إلى مجتمعنا",
    hero_btn_story: "اكتشف قصة مبادرتنا",
    hero_stat_summaries: "ملخص سريري مدقق",
    hero_stat_years: "سنوات دراسية مغطاة",
    hero_stat_campaigns: "حملة صحية وتدريبية",
    hero_stat_students: "طالب طب مستفيد",

    // Mission & Vision
    section_identity_badge: "هويتنا الجوهرية",
    section_identity_title: "من صلب طلبة الطب.. لقادة الرعاية الصحية المستقبليين",
    section_identity_desc: "تتطلب دراسة الطب التزاماً وشغفاً لا ينقطعان. انطلقت TGD لتضمن تزويد كل طالب بأقوى التلاخيص الأكاديمية المعتمدة، والإرشاد السريري العملي، والمشاركة الميدانية الفعالة في خدمة المجتمع.",
    mission_title: "رسالتنا",
    mission_desc: "إحداث نقلة نوعية في تجربة طالب الطب عبر بناء مصادر تعليمية عالية الدقة ومدققة، وإطلاق مبادرات صحية مجتمعية هادفة تسد الفجوة بين العلوم النظرية ورعاية المريض الإنسانية.",
    vision_title: "رؤيتنا",
    vision_desc: "أن نكون المنظومة الرقمية الرائدة والمجتمع القيادي الطبي الأول في المنطقة، لإعداد أطباء يتمتعون بالرحمة والأساس العلمي الرصين، وقادرين على قيادة النظم الصحية والمساهمة الفاعلة في البحث العلمي العالمي.",

    // Pillars
    pillars_badge: "ركائز العمل المتكاملة",
    pillars_title: "أعمدة التأثير الثلاثة",
    pillars_desc: "من قاعات المحاضرات النظرية إلى حملات الصحة المجتمعية والبحث العلمي، تنشط TGD عبر 3 محاور متكاملة.",
    pillar_1_title: "المنصة الأكاديمية والتلاخيص",
    pillar_1_desc: "إعداد وتدقيق التلاخيص عالية الكفاءة، وخرائط المفاهيم الطبية، وبنوك الأسئلة الشاملة للسنوات ما قبل السريرية والسريرية.",
    pillar_3_title: "الصحة العامة والقوافل الميدانية",
    pillar_3_desc: "تنظيم أيام فحص مجاني للسكري وارتفاع ضغط الدم، والقوافل الطبية للأطفال، وحملات التوعية الصحية التي تخدم آلاف المواطنين.",
    pillar_4_title: "البحث العلمي والقيادة الطبية",
    pillar_4_desc: "تدريب الباحثين الواعدين، وعقد المؤتمرات العلمية السنوية، ومساعدة الطلبة في صياغة الأوراق البحثية للنشر في المجلات الطبية المفهرسة.",

    // Academic Hub
    academic_title: "المنصة الأكاديمية لطلبة الطب",
    academic_desc: "مكتبة علمية منظمة حسب المسار والمساقات، صاغها أوائل الطلبة وتمت مراجعتها وفق المراجع الدولية المعتمدة.",

    // Join Us Page & Simplified Form
    join_breadcrumb: "انضم إلينا",
    join_badge: "طلب الانضمام للعضوية",
    join_hero_title_1: "تعلّم. قُد. ابتكر.",
    join_hero_title_2: "كن من الأطباء الأخيار.",
    join_hero_desc: "انضم إلى مجتمع من طلبة الطب الشغوفين بالتميز الأكاديمي، وخدمة صحة المجتمع، وصناعة المحتوى الطبي الرقمي.",
    join_cta_apply: "قدّم طلبك الآن",
    join_cta_nahno: "تطوّع معنا عبر منصة نحن",
    join_form_badge: "نموذج الانضمام الرسمي",
    join_form_title: "انضم إلى The Good Doctors",
    join_form_sub: "عبّئ النموذج السريع أدناه للتقدم للعضوية في المبادرة.",
    join_lbl_fullname: "الاسم الكامل *",
    join_ph_fullname: "أدخل اسمك الكامل",
    join_lbl_email: "البريد الإلكتروني *",
    join_ph_email: "name@example.com",
    join_lbl_phone: "رقم الهاتف *",
    join_ph_phone: "+962 7X XXX XXXX",
    join_lbl_year: "السنة الدراسية *",
    join_year_placeholder: "اختر سنتك الدراسية...",
    join_year_1: "السنة الأولى",
    join_year_2: "السنة الثانية",
    join_year_3: "السنة الثالثة",
    join_year_4: "السنة الرابعة",
    join_year_5: "السنة الخامسة",
    join_year_6: "السنة السادسة",
    join_year_grad: "خريج / أخرى",
    join_lbl_depts: "القسم أو اللجنة المطلوبة * (يمكنك اختيار قسم واحد أو أكثر)",
    join_dept_academic: "التعليم الطبي واللجنة الأكاديمية",
    join_dept_community: "صحة المجتمع والميدان",
    join_dept_media: "الإعلام والإنتاج الرقمي",
    join_lbl_cv: "رفع السيرة الذاتية CV (اختياري)",
    join_cv_hint: "اختياري — يُفضل صيغة PDF (بحد أقصى 5 ميجابايت). يمكنك التقديم بدون رفع سيرة ذاتية.",
    join_cv_btn: "اختيار ملف السيرة الذاتية",
    join_cv_remove: "إزالة الملف",
    join_btn_submit: "إرسال الطلب",
    join_btn_submitting: "جاري الإرسال...",
    join_err_required: "يرجى تعبئة جميع الحقول المطلوبة واختيار قسم واحد على الأقل.",
    join_err_email: "يرجى إدخال بريد إلكتروني صحيح.",
    join_err_cv_type: "يرجى رفع السيرة الذاتية بصيغة PDF أو Word (.pdf, .doc, .docx).",
    join_err_cv_size: "يجب ألا يتجاوز حجم ملف السيرة الذاتية 5 ميجابايت.",
    join_success_badge: "تم تسجيل الطلب بنجاح",
    join_success_title: "شكراً لتقديمك!",
    join_success_desc: "تم استلام طلب الانضمام وحفظه بنجاح لمراجعته من قبل الهيئة الإدارية لمبادرة The Good Doctors.",
    join_success_ref: "الرقم المرجعي للطلب:",
    join_success_dept: "القسم / الأقسام المختارة:",
    join_success_home: "العودة للرئيسية",
    join_success_another: "تقديم طلب آخر",

    // Footer
    footer_tagline: "الأطباء الأخيار (TGD) هي مبادرة طبية طلابية رائدة تهدف إلى ترسيخ التميز الأكاديمي، وإتقان المهارات السريرية، وخدمة المجتمع بأعلى معايير الإنسانية والمهنية.",
    footer_affiliation: "كلية الطب ومستشفى الجامعة",
    footer_rights: "جميع الحقوق محفوظة لمبادرة The Good Doctors. صُمم للتميز الطبي."
  }
};

/**
 * Bidirectional UI Phrase Dictionary for seamless full-site localization
 * across all static and dynamically rendered elements without mixed-language residue.
 * Format: [English, Arabic]
 */
const TGD_PHRASE_PAIRS = [
  // Common UI & Breadcrumbs
  ["Home", "الرئيسية"],
  ["About Us", "من نحن"],
  ["About", "عن المنصة"],
  ["Activities", "الأنشطة"],
  ["Media", "الإعلام"],
  ["Contact", "اتصل بنا"],
  ["Contact Us", "اتصل بنا"],
  ["Academic Hub", "المنصة الأكاديمية"],
  ["Academic Platform", "المنصة الأكاديمية"],
  ["Our Team", "فريقنا"],
  ["Events", "الفعاليات"],
  ["Events & Workshops", "الفعاليات والورشات"],
  ["News & Activities", "الأخبار والأنشطة"],
  ["Latest News & Activities", "آخر الأخبار والأنشطة"],
  ["View All Activities", "عرض جميع الأنشطة"],
  ["Explore Library", "تصفح المكتبة"],
  ["View Campaigns", "استعراض الحملات"],
  ["Research Events", "فعاليات البحث العلمي"],
  ["Featured High-Yield Materials", "أبرز المواد الأكاديمية المعتمدة"],
  ["Study guides reviewed by the TGD academic team.", "ملخصات ومراجع طبية مدققة من الفريق الأكاديمي لـ TGD."],
  ["Browse Full Library", "تصفح المكتبة الكاملة"],
  ["View Guide", "عرض الدليل"],
  ["Full Story", "التفاصيل الكاملة"],
  ["Clinical Training Calendar", "جدول التدريب والفعاليات"],
  ["Upcoming Events & Workshops", "الفعاليات والورشات القادمة"],
  ["Reserve your seat for interactive simulation sessions and lectures.", "احجز مقعدك في الورشات التدريبية والمحاضرات التفاعلية."],
  ["Explore Full Calendar", "استعراض الجدول الكامل"],
  ["No upcoming events — follow us on Instagram", "لا توجد فعاليات قادمة حالياً — تابعونا على إنستغرام"],
  ["Follow @tgd_jo on Instagram", "تابع @tgd_jo على إنستغرام"],
  ["Reserve Seat", "احجز مقعدك"],
  ["Official YouTube Channel", "قناة يوتيوب الرسمية"],
  ["1,090+ Medical Lectures & Clinical Workshops", "أكثر من 1,090 محاضرة طبية وورشة سريرية"],
  ["Free high-yield video summaries, US clinical electives guidance, pediatric clinical skills, and AI healthcare symposiums.", "شروحات طبية مجانية، إرشاد للتدريب السريري، مهارات سريرية، وندوات الذكاء الاصطناعي في الطب."],
  ["Explore Media Hub", "استكشف مركز الفيديو"],
  ["5-Year Institutional Milestones", "إنجازات خمس سنوات"],
  ["Student Leadership", "القيادة الطلابية"],
  ["The People Behind The Good Doctors", "الفريق القائم على مبادرة The Good Doctors"],
  ["Driven medical students working collaboratively across academic, clinical, and community committees.", "طلبة طب طموحون يعملون بروح الفريق الواحد في اللجان الأكاديمية والمجتمعية والإعلامية."],
  ["Meet All Board & Committee Members", "تعرّف على كامل الفريق واللجان"],
  ["Open Enrollment & Membership", "باب الانضمام والعضوية مفتوح"],
  ["Ready to Make an Impact?", "هل أنت مستعد لصناعة الأثر؟"],
  ["Join The Good Doctors Today.", "انضم إلى The Good Doctors اليوم."],
  ["Submit Membership Application", "قدّم طلب العضوية"],
  ["Learn About Teams & Expectations", "تعرّف على اللجان والأقسام"],
  ["Official Certificate of Contribution", "شهادة مساهمة رسمية"],
  ["Leadership Mentorship", "إرشاد وتوجيه قيادي"],
  ["Clinical Simulation Access", "أولوية حضور الورشات التدريبية"],
  ["Rigorous Peer Review", "مراجعة أكاديمية دقيقة"],
  ["Ethical Practice", "ممارسة مهنية وأخلاقية"],
  ["Community Focus", "تركيز مجتمعي"],
  ["Regional Leadership", "ريادة إقليمية"],
  ["Healthcare Innovation", "ابتكار في الرعاية الصحية"],
  ["Empathetic Care", "رعاية إنسانية"],
  ["View Details", "عرض التفاصيل"],
  ["Close", "إغلاق"],
  ["Cancel", "إلغاء"],
  ["Download", "تحميل"],
  ["Preview", "معاينة"],
  ["Delete", "حذف"],
  ["Edit", "تعديل"],
  ["Remove", "إزالة"],
  ["Save", "حفظ"],
  ["Search", "بحث"],
  ["All", "الكل"],
  ["Pre-Clinical Years", "السنوات ما قبل السريرية"],
  ["Clinical Years", "السنوات السريرية"],
  ["Pre-Clinical", "ما قبل السريرية"],
  ["Clinical", "السريرية"],
  ["Start Interactive Q&A", "بدء الاختبار التفاعلي"],
  ["Submit & Review Quiz", "تسليم ومراجعة الاختبار"],
  ["Interactive Question Bank", "بنك الأسئلة التفاعلي"],
  ["Send Message", "إرسال الرسالة"],
  ["Our Story", "قصتنا"],
  ["Who We Are", "من نحن"],
  ["Our Values", "قيمنا"],
  ["Strategic Goals", "أهدافنا الاستراتيجية"],
  ["Partners & Collaborations", "شركاؤنا والتعاونات"],
  ["Governance", "مجلس الإدارة"],
  ["Directors", "مدراء الأقسام"],
  ["Managers", "المدراء التنفيذيون"],
  ["Admins / Members", "الأعضاء والإداريون"],
  ["Frequently Asked Questions", "الأسئلة الشائعة"],
  ["Clarifications", "توضيحات"],
  ["Member Value", "مزايا العضوية"],
  ["Why Join The Good Doctors?", "لماذا تنضم إلى The Good Doctors؟"],
  ["Departmental Roles", "الأقسام واللجان"],
  ["Select Your Calling", "اختر القسم المناسب لك"],
  ["Academic Education", "التعليم الطبي واللجنة الأكاديمية"],
  ["Community Health", "صحة المجتمع والميدان"],
  ["Media & Digital Production", "الإعلام والإنتاج الرقمي"],
  ["Explore Curriculum", "استعراض المنهاج"],
  ["Filter by Track", "تصفية حسب المسار"],
  ["All Materials", "جميع المواد"],
  ["Lecture Summary", "ملخص محاضرة"],
  ["Comprehensive Summary", "ملخص شامل"],
  ["High-Yield Notes", "ملاحظات مركّزة"],
  ["Clinical Guide", "دليل سريري"],
  ["Question Bank", "بنك أسئلة"],
  ["No resources match your filters", "لا توجد مصادر تطابق خيارات البحث"],
  ["Try resetting the academic year, changing search keywords, or selecting another material type.", "جرّب تغيير كلمات البحث أو إعادة ضبط الفلاتر."],
  ["Have an Outstanding Medical Summary?", "هل لديك ملخص طبي مميز؟"],
  ["Join Academic Review Committee", "انضم للجنة المراجعة الأكاديمية"],
  ["Quick Links", "روابط سريعة"],
  ["Follow us", "تابعنا"],
  ["Volunteer with us on Nahno", "تطوّع معنا عبر منصة نحن"],
  ["Announcement", "إعلان"],
  ["Volunteering Opportunity", "فرصة تطوع"],
  ["Activity & Campaign", "نشاط وحملة"],
  ["Workshop & Event", "ورشة وفعالية"],
  ["Academic & Lectures", "محاضرات وتلاخيص"],
  ["Interactive Quiz", "اختبار تفاعلي"],
  ["Membership & Join", "انضمام للمبادرة"],
  ["Media & YouTube", "فيديو وإعلام"],
  ["General Announcement", "إعلان عام"],
  ["Interactive Question Banks (Q&A)", "بنك الأسئلة والاختبارات التفاعلية (سؤال وجواب)"],
  ["Watch Directly Without Leaving Site", "شاهد مباشرة داخل المنصة"],
  ["In-Platform YouTube Video Hub", "مركز يوتيوب المدمج داخل المنصة"],
  ["Playlist Lectures", "قائمة المحاضرات"],
  ["Theater Mode", "وضع المسرح"],
  ["Now Playing In-Platform", "يعمل الآن داخل المنصة"],
  ["Official Channel", "القناة الرسمية"],
  ["Live Playlist", "قائمة تشغيل مباشرة"],
  ["Course Playlist", "قائمة تشغيل المساق"],

  // === ABOUT US PAGE (about.html) ===
  ["Official Initiative Story", "قصة المبادرة الرسمية"],
  ["Bridging Medical Theory, Clinical Practice & Community Service.", "الجسر بين العلوم الطبية النظرية، الممارسة السريرية، وخدمة المجتمع."],
  ["The Good Doctors (TGD) was born from a unified realization: traditional medical education is rich in scientific depth, but students thrive most when empowered by collaborative peer mentorship, early clinical simulations, and direct social responsibility.", "وُلدت مبادرة الأطباء الأخيار (TGD) من قناعة مشتركة بأن التعليم الطبي غني بعمقه العلمي، لكن طلبة الطب يتألقون أكثر حين يجتمع التعلم التعاوني بين الأقران مع التدريب السريري المبكر والمسؤولية المجتمعية المباشرة."],
  ["The Genesis", "البداية والانطلاقة"],
  ["How TGD Began", "كيف بدأت مبادرة TGD"],
  ["Founded by passionate medical students who recognized the steep transition from pre-clinical lecture halls to chaotic hospital wards, TGD set out to construct a sustainable, student-governed medical learning ecosystem.", "تأسست المبادرة على يد مجموعة من طلبة الطب الشغوفين الذين أدركوا حجم التحدي في الانتقال من قاعات العلوم الأساسية إلى المستشفيات، فعملوا على بناء منظومة تعليمية طبية مستدامة يقودها الطلبة بأنفسهم."],
  ["What started as an informal peer study group circulating high-yield clinical cards has rapidly grown into an officially recognized medical platform uniting hundreds of student authors, peer examiners, and public health volunteers.", "ما بدأ كمجموعة دراسية صغيرة لتبادل التلاخيص الطبية المركزة، تطور سريعاً ليصبح منصة طبية معتمدة تجمع مئات الطلبة المؤلفين والمدربين ومتطوعي الصحة المجتمعية."],
  ["\"We do not merely study medicine to pass board exams; we study to master the craft of preserving human health and comforting patients in their most vulnerable moments.\"", "\"نحن لا ندرس الطب لمجرد اجتياز الامتحانات؛ بل ندرسه لنتقن رسالة حفظ صحة الإنسان والتخفيف عن المرضى في أحوج لحظاتهم.\""],
  ["The Founding Circle", "نواة التأسيس"],
  ["Launched initial peer academic repository with 250 high-yield summaries for Years 3 & 4.", "إطلاق المكتبة الأكاديمية الأولى بـ 250 ملخصاً طبياً مركزاً للطلبة."],
  ["OSCE Simulation Labs", "مختبرات المهارات والتدريب السريري"],
  ["Instituted hands-on suture workshops and the Grand Mock OSCE Marathon with faculty supervision.", "تأسيس ورشات الخياطة الجراحية والتدريب السريري العملي بإشراف أكاديمي."],
  ["Academic Hub 2.0", "المنصة الأكاديمية 2.0"],
  ["Scaled digital library to 1,200+ resources covering 5 full years and launched mobile health caravans.", "توسيع المكتبة الرقمية لتضم أكثر من 1,200 مصدر تعليمي وإطلاق القوافل الصحية الميدانية."],
  ["Regional Expansion", "التوسع الإقليمي"],
  ["Establishing regional medical student research grants and peer clinical exchanges.", "تأسيس برامج بحث علمي طلابية وتبادل سريري وأكاديمي على مستوى المنطقة."],
  ["Guiding Principles", "المبادئ التوجيهية"],
  ["Our Core Values", "قيمنا الجوهرية"],
  ["Every resource we publish, every clinical workshop we conduct, and every patient we screen is guided by these foundational tenets.", "كل ملخص ننشره، وكل ورشة تدريبية نعقدها، وكل حملة صحية ننفذها تنطلق من هذه القيم الأساسية."],
  ["Academic Rigor & Accuracy", "الدقة العلمية والصرامة الأكاديمية"],
  ["Zero tolerance for factual ambiguity. Every note, algorithm, and question bank item is rigorously verified against gold-standard textbooks and peer-reviewed guidelines.", "لا تهاون في الدقة العلمية؛ كل ملخص وسؤال وبروتوكول سريري يُراجع بعناية وفق أحدث المراجع الطبية العالمية المعتمدة."],
  ["Compassionate Patient Care", "الرعاية الإنسانية للمريض"],
  ["We teach that diseases do not exist in isolation; they affect human beings. Bedside empathy, ethical bedside communication, and dignity are taught alongside clinical signs.", "نؤمن أن المرض لا ينفصل عن الإنسان؛ لذلك نرسّخ التعاطف الإنساني والتواصل الطبي الأخلاقي وحفظ كرامة المريض جنباً إلى جنب مع المهارة السريرية."],
  ["Collaborative Peer Mentorship", "الإرشاد التعاوني بين الأقران"],
  ["Medical school is not a zero-sum competition. Senior students actively coach juniors, sharing high-yield lessons, ward navigation tips, and emotional resilience strategies.", "كلية الطب ليست سباقاً فردياً؛ الطلبة الأكبر سناً يوجهون زملاءهم الأصغر ويشاركونهم خبرات الدراسة والتدريب السريري بروح الفريق."],
  ["Social Responsibility & Equity", "المسؤولية المجتمعية والعدالة الصحية"],
  ["Healthcare is a fundamental human right. We proactively deploy medical awareness caravans and screening campaigns into underserved urban and rural communities.", "الرعاية الصحية حق أساسي للجميع؛ لذلك نصل بحملات التوعية والفحص الطبي المجاني إلى مختلف مناطق المجتمع والقرى."],
  ["Evidence-Based Innovation", "الابتكار القائم على الدليل العلمي"],
  ["Embracing digital learning technologies, interactive simulations, and modern clinical decision-support tools to prepare students for modern 21st-century medicine.", "توظيف التقنيات التعليمية الرقمية وبنوك الأسئلة التفاعلية والذكاء الاصطناعي لإعداد أطباء مؤهلين لطب المستقبل."],
  ["Integrity & Medical Ethics", "النزاهة وأخلاقيات المهنة"],
  ["Strict adherence to patient confidentiality, academic honesty, transparent governance, and non-partisan commitment to the medical oath.", "الالتزام التام بسرية المرضى والأمانة العلمية والشفافية الإدارية وقسم الطبيب."],
  ["Governance & Committees", "الحوكمة واللجان"],
  ["Our Organizational Framework", "الهيكلية التنظيمية للمبادرة"],
  ["A transparent, student-governed hierarchy designed for operational accountability, agility, and excellence.", "هيكلية طلابية شفافة مصممة لضمان الكفاءة والمسؤولية والتميز في كل لجنة."],
  ["Executive Board & Leadership", "مجلس الإدارة والقيادة التنفيذية"],
  ["Executive Director, Vice President & Faculty Advisory Liaisons", "المدير التنفيذي، نائب الرئيس، ومجلس القيادة والإشراف"],
  ["View Leaders", "عرض القادة"],
  ["Academic Affairs Committee", "لجنة الشؤون الأكاديمية"],
  ["Oversees content creation for Pre-clinical (Years 2-3) and Clinical (Years 4-6) modules, textbook cross-referencing, and question bank development.", "تشرف على إعداد ومراجعة التلاخيص والمحاضرات وبنوك الأسئلة للمسارين ما قبل السريري والسريري."],
  ["18 Lead Authors & Editors", "18 مؤلفاً ومدققاً أكاديمياً"],
  ["Clinical Training & OSCE Committee", "لجنة التدريب السريري"],
  ["Coordinates physical examination boot camps, suturing courses, simulation center bookings, and mock examiner station logistics.", "تنظم ورشات الفحص السريري والمهارات العملية والتدريب الميداني للطلبة."],
  ["14 Clinical Instructors", "14 مدرباً سريرياً"],
  ["Public Health & Community Outreach", "لجنة الصحة العامة وخدمة المجتمع"],
  ["Plans field campaigns, mobile screening clinics, hospital patient visits, and volunteer mobilization for national health awareness days.", "تخطط وتنفذ الحملات الميدانية وعيادات الفحص المجاني وأيام التوعية الصحية الوطنية."],
  ["45 Field Volunteers", "45 متطوعاً ميدانياً"],
  ["Media, Creative & Digital Systems", "لجنة الإعلام والإنتاج الرقمي"],
  ["Develops platform architecture, graphic medical illustrations, event photography, social media storytelling, and digital publishing.", "تتولى تطوير المنصة الرقمية والتصميم الطبي وتصوير الفعاليات والنشر الإعلامي."],
  ["12 Designers & Developers", "12 مصمماً ومطوراً"],
  ["Institutional Synergy", "التعاون المؤسسي"],
  ["Academic & Healthcare Partners", "الشركاء الأكاديميون والصحيون"],
  ["We collaborate with university clinical faculties, hospital training departments, and public health associations to deliver maximum educational and social impact.", "نتعاون مع كليات الطب وأقسام التدريب في المستشفيات والجمعيات الصحية لتحقيق أقصى أثر تعليمي ومجتمعي."],
  ["Faculty of Medicine", "كلية الطب"],
  ["Academic Sponsor", "الحاضنة الأكاديمية"],
  ["Jordan University Hospital", "المستشفى الجامعي"],
  ["Clinical Training Facility", "مركز التدريب السريري"],
  ["Ministry of Health", "وزارة الصحة"],
  ["Public Health Outreach", "التوعية والصحة العامة"],
  ["Medical Student Association", "اتحاد طلبة الطب"],
  ["Collaborative Partner", "شريك تعاوني"],
  ["Want to collaborate with The Good Doctors?", "هل ترغب بالتعاون مع مبادرة The Good Doctors؟"],
  ["We welcome hospital departments, academic researchers, and student leaders who share our passion for medical education.", "نرحب بأقسام المستشفيات والباحثين والقيادات الطلابية الذين يشاركوننا شغف تطوير التعليم الطبي."],
  ["Contact Partnerships Team", "تواصل مع فريق الشراكات"],
  ["Apply as a Member", "قدّم كعضو في المبادرة"],

  // === CONTACT PAGE (contact.html) ===
  ["Contact & Partnerships", "التواصل والشراكات"],
  ["Communication & Synergy", "التواصل والتعاون"],
  ["Connect with The Good Doctors", "تواصل مع The Good Doctors"],
  ["Whether you are a medical student seeking academic guidance, a physician interested in mentoring OSCE workshops, or an organization proposing a public health campaign—we welcome your message.", "سواء كنت طالب طب تبحث عن إرشاد أكاديمي، أو طبيباً يرغب بالمساهمة في الورشات، أو جهة تطرح شراكة صحية مجتمعية — يسعدنا تواصلك معنا."],
  ["Send an Official Inquiry", "إرسال رسالة رسمية"],
  ["Our communications team responds within 24 to 48 hours.", "يرد فريق التواصل خلال 24 إلى 48 ساعة."],
  ["Your Name *", "الاسم الكامل *"],
  ["Email Address *", "البريد الإلكتروني *"],
  ["Inquiry Purpose *", "موضوع الرسالة *"],
  ["General Information", "استفسار عام"],
  ["Submit an Academic Summary / Guide", "إرسال ملخص أو دليل أكاديمي"],
  ["Clinical Workshop / Hospital Simulation", "ورشة سريرية أو تدريب عملي"],
  ["Community Health Campaign Collaboration", "تعاون في حملة صحية مجتمعية"],
  ["Institutional Sponsorship & Media", "رعاية مؤسسية أو إعلام"],
  ["Phone / WhatsApp (Optional)", "رقم الهاتف / واتساب (اختياري)"],
  ["Message *", "نص الرسالة *"],
  ["Transmit Message", "إرسال الرسالة"],
  ["Find us online", "تابعنا وتواصل معنا"],
  ["Official communication channels for The Good Doctors (TGD):", "قنوات التواصل الرسمية لمبادرة The Good Doctors (TGD):"],
  ["Physical Campus Location", "الموقع الجامعي"],
  ["Jordan University Medical Campus & University Hospital", "كلية الطب — جامعة اليرموك والمستشفى التعليمي"],
  ["Queen Rania St., Amman, Jordan", "إربد، المملكة الأردنية الهاشمية"],
  ["Auditoriums 1-3 & Simulation Laboratories", "قاعات كلية الطب ومختبرات المهارات"],

  // === EVENTS PAGE (events.html) ===
  ["Training & Masterclasses", "التدريب والورشات التخصصية"],
  ["Clinical Events & Training Calendar", "تقويم الفعاليات والورشات التدريبية"],
  ["Enhance your clinical acumen through interactive hands-on workshops, full-scale mock OSCE examination circuits, and scientific research webinars.", "طوّر مهاراتك الطبية والبحثية من خلال ورشاتنا العملية والندوات العلمية المتخصصة."],
  ["Upcoming Events", "الفعاليات القادمة"],
  ["Past Archive & Recaps", "أرشيف الفعاليات السابقة"],
  ["All Event Categories", "جميع تصنيفات الفعاليات"],
  ["Clinical Workshops", "ورشات سريرية"],
  ["OSCE Mocks", "تدريبات سريرية"],
  ["Academic Webinars", "ندوات أكاديمية"],
  ["No events found", "لا توجد فعاليات حالياً"],
  ["Check back soon for newly scheduled simulation courses and masterclasses.", "تابعنا قريباً للإعلان عن الورشات والدورات القادمة."],
  ["Schedule At A Glance", "نظرة سريعة على الجدول"],
  ["Upcoming Academic Term Schedule", "جدول الفصل الأكاديمي القادم"],
  ["View", "عرض"],

  // === NEWS PAGE (news.html) ===
  ["Community & Action", "المجتمع والميدان"],
  ["News & Activities Center", "مركز الأخبار والأنشطة"],
  ["From free rural clinics and public diabetes screenings to hands-on surgical bootcamps and scientific symposia—witness how our student doctors create measurable real-world change.", "من الأيام الطبية المجانية وفحوصات السكري والضغط إلى الورشات التدريبية والمؤتمرات العلمية — شاهد أثر طلبة الطب في الميدان."],
  ["Showing All Activities", "عرض جميع الأنشطة"],
  ["All Activities", "جميع الأنشطة"],
  ["Health Campaigns", "حملات صحية"],
  ["Workshops & Training", "ورشات وتدريب"],
  ["Conferences & Symposia", "مؤتمرات وندوات"],
  ["Volunteering Drives", "مبادرات تطوعية"],
  ["Academic Milestones", "إنجازات أكاديمية"],
  ["All Activities & Stories", "جميع الأنشطة والقصص الميدانية"],
  ["Click on any card to read full story & outcomes", "اضغط على أي بطاقة لقراءة القصة الكاملة والنتائج"],
  ["No activities match your search", "لا توجد أنشطة تطابق بحثك"],
  ["Try selecting a different category or clearing search keywords.", "جرّب اختيار تصنيف آخر أو مسح كلمات البحث."],
  ["Reset Filters", "إعادة ضبط الفلاتر"],

  // === ACADEMIC HUB PAGE (academic.html) ===
  ["Academic Excellence Engine", "محرك التميز الأكاديمي"],
  ["Welcome to the central academic repository of The Good Doctors. Structured by year, course, and clinical rotation—meticulously curated by top-ranking students and vetted against gold-standard international textbooks.", "أهلاً بك في المكتبة الأكاديمية المركزية لـ The Good Doctors؛ منظمة حسب المسار والمساقات ومراجعة بعناية من أوائل الطلبة وفق المراجع الطبية العالمية."],
  ["All Curriculum Tracks", "جميع المسارات الدراسية"],
  ["All Material Types", "جميع أنواع المصادر"],
  ["OSCE Guides & Checklists", "أدلة وقوائم المهارات السريرية"],
  ["Lecture Summaries", "ملخصات المحاضرات"],
  ["Clinical Guides", "أدلة سريرية"],
  ["Question Banks & MCQs", "بنوك الأسئلة والاختبارات"],
  ["Comprehensive Summaries", "ملخصات شاملة"],
  ["Reset", "إعادة ضبط"],
  ["Curriculum Structure", "هيكلية المنهاج الطبي"],
  ["Select Your Medical Phase", "اختر مرحلتك الدراسية"],
  ["Organized into Pre-Clinical (Basic Sciences & Systems) and Clinical (Major & Minor Rotations + OSCE).", "منظمة إلى المسار ما قبل السريري (العلوم الأساسية والسيستيمات) والمسار السريري (التخصصات السريرية الرئيسية والفرعية)."],
  ["In-Platform YouTube Course Playlists", "قوائم تشغيل يوتيوب المدمجة للمساقات"],
  ["Structured Subject Video Playlists", "قوائم فيديوهات مرتبة حسب المادة"],
  ["Select an academic subject tab below to browse its dedicated YouTube playlist and watch lectures directly inside the platform without leaving.", "اختر المادة الدراسية أدناه لتصفح قائمة تشغيل يوتيوب الخاصة بها ومشاهدة المحاضرات مباشرة داخل المنصة."],
  ["Full Media Hub", "مركز الفيديو الكامل"],
  ["Curated High-Yield Resources", "المصادر الأكاديمية المختارة"],
  ["Instant access to verified study material", "وصول مباشر للملخصات والمواد المدققة"],
  ["Share your high-yield summaries, mind maps, or clinical flashcards with over 4,500 peers across medical faculties. Every approved contributor receives verified academic attribution and certificate.", "شارك ملخصاتك الطبية وخرائط المفاهيم مع آلاف الطلبة، واحصل على توثيق وشهادة مساهمة أكاديمية معتمدة."],

  // === TEAM PAGE (team.html) ===
  ["Faculty of Medicine, Yarmouk University", "كلية الطب، جامعة اليرموك"],
  ["Executive Governance", "مجلس الإدارة والحوكمة"],
  ["Functional Divisions", "الأقسام واللجان التنفيذية"],
  ["Active Members & Admins", "الأعضاء والإداريون الفاعلون"],
  ["Recognition & Excellence", "التكريم والتميز"],
  ["All Leadership", "جميع القادة"],
  ["Would you like to join The Good Doctors team?", "هل تود الانضمام إلى فريق The Good Doctors؟"],
  ["Submit Membership Application Now", "قدم طلب الانتساب الآن"],

  // === NEWS & REPORTS EXTRA LABELS (0ms instant switching) ===
  ["★ Featured Milestone", "★ محطة مميزة"],
  ["Read Full Story", "قراءة القصة الكاملة"],
  ["Read Article", "اقرأ المقال"],
  ["4 min read", "4 دقائق قراءة"],
  ["5 min read", "5 دقائق قراءة"],
  ["3 min read", "3 دقائق قراءة"],
  ["Five Years of Sustainable Impact", "خمس سنوات من الأثر المستدام"],
  ["Year 5", "السنة الخامسة"],
  ["Annual Newsletter • Comprehensive 2nd Edition (2021 – 2026)", "النشرة السنوية • الإصدار الثاني الشامل (2021 – 2026)"],
  ["Volunteer & Work Hours", "ساعة عمل وتطوع"],
  ["Preparation, lectures & field work", "إعداد وشرح وتنظيم ميداني"],
  ["Activities Completed This Year", "نشاطاً منجزاً في العام"],
  ["179 activities since founding", "179 نشاطاً منذ الانطلاق"],
  ["People Reached & Beneficiaries", "وصول ومستفيد"],
  ["Students, patients & visitors", "طلبة ومرضى ومراجعون"],
  ["Volunteer Participations", "مشاركة تطوعية"],
  ["Active executing members", "أعضاء المبادرة المنفذون"],
  ["Educational Activities & Courses", "نشاطاً تعليمياً ودورة"],
  ["Study channels & question banks", "قنوات وبنوك أسئلة"],
  ["Field Community Activities", "أنشطة مجتمعية ميدانية"],
  ["Schools, hospitals & orphanages", "مدارس ومستشفيات ورعاية أيتام"],
  ["National Partnerships", "شراكات وطنية نوعية"],
  ["Medical institutions & bodies", "مؤسسات وهيئات طبية"],
  ["YouTube Videos & Lectures", "فيديو يوتيوب ومحاضرة"],
  ["+429K Views", "+429 ألف مشاهدة"],
  ["Five Years... And the Story Is Just Beginning", "خمس سنوات... والحكاية ما زالت في أوّلها"],
  ["Executive Board • The Good Doctors Initiative", "الهيئة الإدارية • مبادرة The Good Doctors"],
  ["Year 5 Milestones: 12 Months in Lines", "محطات العام الخامس: 12 شهراً في سطور"],
  ["Year Timeline", "الخط الزمني للعام"],
  ["Five Years of Impact", "خمس سنوات من الأثر"],
  ["Founding Date:", "تاريخ التأسيس:"],
  ["Accreditation:", "الاعتماد:"],
  ["Location:", "المقر:"],
  ["Faculty of Medicine - Yarmouk University", "كلية الطب - جامعة اليرموك"]
];

const EN_TO_AR = new Map();
const AR_TO_EN = new Map();
TGD_PHRASE_PAIRS.forEach(([en, ar]) => {
  EN_TO_AR.set(en.trim().toLowerCase(), ar);
  AR_TO_EN.set(ar.trim(), en);
});

const AUTO_TRANS_CACHE_KEY = 'tgd_auto_trans_cache_v1';
const PROTECTED_BRAND_RE = /^(TGD|The Good Doctors|@thegooddoctors-?tgd|YouTube|Instagram|LinkedIn|Facebook|Telegram|PDF|ECG|OSCE|JAPA|KHCF|CPF|NAHNO|TARGET|OGIG|IMIG|Pre-Clinical|Clinical|CVS|RS|GIT|UGS|HLS|MSS|ENT|ICU|OB\/GYN|AI|MCQs|Q&A|Email|WhatsApp|⌘K|English|العربية|❄️|✓|✕|\d[\d.,:+\-\/% ]*)$/i;

class TGDI18n {
  constructor() {
    this.currentLang = localStorage.getItem('tgd_lang') || 'en';
    this._applying = false;
    this._langEpoch = 0;
    this._transCache = this._loadCache();
    this._inFlight = new Map();
    // Apply dir & lang synchronously before DOM paint to eliminate language/direction flicker
    document.documentElement.lang = this.currentLang;
    document.documentElement.dir = this.currentLang === 'ar' ? 'rtl' : 'ltr';
  }

  _loadCache() {
    try {
      return JSON.parse(localStorage.getItem(AUTO_TRANS_CACHE_KEY) || '{}');
    } catch (_) {
      return {};
    }
  }

  _saveCache() {
    try {
      const keys = Object.keys(this._transCache);
      if (keys.length > 1800) {
        keys.slice(0, keys.length - 1400).forEach(k => delete this._transCache[k]);
      }
      localStorage.setItem(AUTO_TRANS_CACHE_KEY, JSON.stringify(this._transCache));
    } catch (_) {}
  }

  _detectTextScript(text) {
    const str = String(text || '');
    const ar = (str.match(/[\u0600-\u06FF]/g) || []).length;
    const en = (str.match(/[A-Za-z]/g) || []).length;
    if (ar === 0 && en === 0) return 'neutral';
    return ar >= en ? 'ar' : 'en';
  }

  _needsAutoTranslation(text, targetLang) {
    const clean = String(text || '').replace(/\s+/g, ' ').trim();
    if (!clean || clean.length < 3) return false;
    if (PROTECTED_BRAND_RE.test(clean)) return false;
    if (/^https?:\/\/|^mailto:|@.*\./i.test(clean)) return false;
    const script = this._detectTextScript(clean);
    if (script === 'neutral') return false;
    return script !== targetLang;
  }

  async translateDynamicText(text, targetLang) {
    const clean = String(text || '').replace(/\s+/g, ' ').trim();
    if (!this._needsAutoTranslation(clean, targetLang)) return clean;

    const cacheKey = `${targetLang}::${clean}`;
    if (this._transCache[cacheKey]) return this._transCache[cacheKey];
    if (this._inFlight.has(cacheKey)) return this._inFlight.get(cacheKey);

    const srcLang = targetLang === 'ar' ? 'en' : 'ar';
    const promise = (async () => {
      try {
        const gUrl = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=${srcLang}&tl=${targetLang}&dt=t&q=${encodeURIComponent(clean)}`;
        const res = await fetch(gUrl);
        if (res.ok) {
          const data = await res.json();
          const translated = Array.isArray(data?.[0])
            ? data[0].map(seg => seg?.[0] || '').join('').trim()
            : '';
          if (translated) {
            this._transCache[cacheKey] = translated;
            this._saveCache();
            return translated;
          }
        }
      } catch (_) {}
      return clean;
    })().finally(() => {
      this._inFlight.delete(cacheKey);
    });

    this._inFlight.set(cacheKey, promise);
    return promise;
  }

  /**
   * Batch-translate multiple uncached texts in ONE fast request (or small chunks)
   * and apply all DOM updates simultaneously in a single frame — zero trickle!
   */
  async _batchTranslateJobs(jobs, targetLang, epoch) {
    if (!jobs.length) return;
    if (document.body) document.body.classList.add('tgd-lang-switching');

    const srcLang = targetLang === 'ar' ? 'en' : 'ar';
    const uniqueTexts = Array.from(new Set(jobs.map(j => j.origText)));
    const uncached = uniqueTexts.filter(txt => !this._transCache[`${targetLang}::${txt}`]);

    // Group uncached strings into chunks (~1400 chars per request) for 1-shot speed
    const chunks = [];
    let curChunk = [];
    let curLen = 0;
    for (const txt of uncached) {
      if (curChunk.length >= 18 || (curLen + txt.length > 1400 && curChunk.length > 0)) {
        chunks.push(curChunk);
        curChunk = [];
        curLen = 0;
      }
      curChunk.push(txt);
      curLen += txt.length + 12;
    }
    if (curChunk.length) chunks.push(curChunk);

    const SEP = ' ||| ';
    await Promise.all(
      chunks.map(async (chunk) => {
        if (this._langEpoch !== epoch) return;
        const joined = chunk.join(SEP);
        try {
          const gUrl = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=${srcLang}&tl=${targetLang}&dt=t&q=${encodeURIComponent(joined)}`;
          const res = await fetch(gUrl);
          if (res.ok) {
            const data = await res.json();
            const full = Array.isArray(data?.[0]) ? data[0].map(s => s?.[0] || '').join('') : '';
            const parts = full.split(/\s*\|\|\|\s*/);
            if (parts.length === chunk.length) {
              chunk.forEach((orig, idx) => {
                const tr = (parts[idx] || '').trim();
                if (tr) this._transCache[`${targetLang}::${orig}`] = tr;
              });
              return;
            }
          }
        } catch (_) {}

        // Clean fallback for any chunk where delimiter count differed
        await Promise.all(chunk.map(txt => this.translateDynamicText(txt, targetLang)));
      })
    );

    if (this._langEpoch !== epoch) {
      if (document.body) document.body.classList.remove('tgd-lang-switching');
      return;
    }

    this._saveCache();

    // Apply ALL translations in one single synchronous frame so user never sees trickle!
    requestAnimationFrame(() => {
      if (this._langEpoch !== epoch) return;
      this._applying = true;
      try {
        jobs.forEach(({ el, origText }) => {
          if (!el.isConnected) return;
          const tr = this._transCache[`${targetLang}::${origText}`];
          if (tr) el.textContent = tr;
        });
      } finally {
        this._applying = false;
        if (document.body) document.body.classList.remove('tgd-lang-switching');
      }
    });
  }

  init() {
    this.applyLanguage(this.currentLang);
    this._watchDynamicContent();
  }

  getLang() {
    return this.currentLang;
  }

  isRTL() {
    return this.currentLang === 'ar';
  }

  t(key) {
    const dict = TGD_TRANSLATIONS[this.currentLang] || TGD_TRANSLATIONS.en;
    return dict[key] || TGD_TRANSLATIONS.en[key] || key;
  }

  translatePhrase(text, targetLang) {
    const lang = targetLang || this.currentLang;
    const raw = String(text || '')
      .replace(/\s+/g, ' ')
      .replace(/[“”]/g, '"')
      .replace(/[’‘]/g, "'")
      .replace(/â€”|–/g, '—')
      .trim();
    if (!raw) return raw;

    // Strip decorative trailing arrows for lookup and preserve them
    const arrowMatch = raw.match(/^(.*?)(\s*(?:→|←|↓|↑|↗))$/);
    const core = arrowMatch ? arrowMatch[1].trim() : raw;
    const arrow = arrowMatch ? arrowMatch[2] : '';

    if (lang === 'ar') {
      const hit = EN_TO_AR.get(core.toLowerCase());
      if (hit) {
        const flippedArrow = arrow.replace('→', '←');
        return hit + flippedArrow;
      }
    } else {
      const hit = AR_TO_EN.get(core);
      if (hit) {
        const flippedArrow = arrow.replace('←', '→');
        return hit + flippedArrow;
      }
    }
    return text.trim();
  }

  toggleLang() {
    const nextLang = this.currentLang === 'en' ? 'ar' : 'en';
    this.setLang(nextLang);
  }

  setLang(lang) {
    if (lang !== 'en' && lang !== 'ar') lang = 'en';
    this._langEpoch += 1;
    this.currentLang = lang;
    localStorage.setItem('tgd_lang', lang);
    this.applyLanguage(lang);

    window.dispatchEvent(new CustomEvent('tgd:langchange', { detail: { lang } }));
    if (window.tgdToast) {
      window.tgdToast(lang === 'ar' ? 'تم تحويل لغة الموقع إلى العربية' : 'Switched language to English', 'info');
    }
  }

  applyLanguage(lang, rootEl) {
    if (this._applying) return;
    this._applying = true;
    const epoch = this._langEpoch;
    const pendingBatchJobs = [];
    try {
      const isRtl = lang === 'ar';
      if (!rootEl) {
        document.documentElement.lang = lang;
        document.documentElement.dir = isRtl ? 'rtl' : 'ltr';
      }

      const scope = rootEl || document;

      // 1. Key-based elements
      scope.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        const translation = this.t(key);
        if (translation && translation !== key) {
          if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
            el.placeholder = translation;
          } else {
            el.textContent = translation;
          }
        }
      });

      scope.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
        const key = el.getAttribute('data-i18n-placeholder');
        const translation = this.t(key);
        if (translation && translation !== key) {
          el.placeholder = translation;
        }
      });

      scope.querySelectorAll('[data-i18n-title]').forEach(el => {
        const key = el.getAttribute('data-i18n-title');
        const translation = this.t(key);
        if (translation && translation !== key) {
          el.title = translation;
        }
      });

      // 2. Bilingual phrase translation + instant batch dynamic translation
      const phraseSelector = 'h1, h2, h3, h4, h5, p, span, a, button, label, option, li, strong, div';
      const isAdminPage = /admin\.html|\/admin$/i.test(window.location.pathname);
      scope.querySelectorAll(phraseSelector).forEach(el => {
        if (el.hasAttribute('data-i18n') || el.closest('[data-no-i18n]') || el.classList.contains('lang-switcher-text')) return;
        if (el.children.length > 0) return;
        const currentText = (el.textContent || '').replace(/\s+/g, ' ').trim();
        if (!currentText) return;

        // Capture canonical original text ONCE — never overwrite it!
        if (!el.dataset.i18nOrig) {
          el.dataset.i18nOrig = currentText;
          el.dataset.i18nOrigScript = this._detectTextScript(currentText);
        }
        const orig = el.dataset.i18nOrig;
        const origScript = el.dataset.i18nOrigScript || this._detectTextScript(orig);

        // If target language matches this element's original language, ALWAYS restore verbatim (0ms, zero garbling!)
        if (origScript === lang || origScript === 'neutral') {
          if (currentText !== orig) el.textContent = orig;
          return;
        }

        // Static dictionary lookup (0ms instant)
        const dictTranslated = this.translatePhrase(orig, lang);
        if (dictTranslated !== orig) {
          if (currentText !== dictTranslated) el.textContent = dictTranslated;
          return;
        }

        // Cached dynamic translation (0ms instant)
        const cacheKey = `${lang}::${orig}`;
        if (this._transCache[cacheKey]) {
          if (currentText !== this._transCache[cacheKey]) el.textContent = this._transCache[cacheKey];
          return;
        }

        // Uncached dynamic content on public pages -> collect for single-shot batch translation
        if (!isAdminPage && el.closest('main') && this._needsAutoTranslation(orig, lang)) {
          pendingBatchJobs.push({ el, origText: orig });
        }
      });

      // 3. Update language switcher button labels
      document.querySelectorAll('.lang-switcher-text').forEach(el => {
        el.textContent = lang === 'en' ? 'العربية' : 'English';
      });
    } finally {
      this._applying = false;
    }

    if (pendingBatchJobs.length > 0) {
      this._batchTranslateJobs(pendingBatchJobs, lang, epoch);
    } else if (!rootEl && document.body) {
      document.body.classList.remove('tgd-lang-switching');
    }
  }

  _watchDynamicContent() {
    if (this._observer || !document.body) return;
    let timer = null;
    this._observer = new MutationObserver(() => {
      if (this._applying) return;
      clearTimeout(timer);
      timer = setTimeout(() => this.applyLanguage(this.currentLang), 40);
    });
    this._observer.observe(document.body, { childList: true, subtree: true });
  }
}

// Global instance (initializes dir & lang immediately on script load!)
window.tgdI18n = new TGDI18n();
document.addEventListener('DOMContentLoaded', () => {
  window.tgdI18n.init();
});
