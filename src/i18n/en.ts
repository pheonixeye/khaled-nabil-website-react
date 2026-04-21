const en = {
  // Navbar
  nav_home: 'Home',
  nav_articles: 'Articles',
  nav_cases: 'Case Reports',
  nav_services: 'Services',
  nav_book: 'Book Appointment',
  nav_about: 'About',

  // Hero
  hero_title: 'Transform Your Confidence',
  hero_subtitle: 'World-class hair transplantation & aesthetic surgery by Dr. Khaled Nabil',
  hero_cta: 'Book Your Consultation',
  hero_cta_secondary: 'View Our Results',

  // Sections
  section_latest_articles: 'Latest Articles',
  section_latest_articles_sub: 'Expert insights on hair restoration and aesthetic procedures',
  section_case_reports: 'Before & After',
  section_case_reports_sub: 'Real results from our satisfied patients',
  section_locations: 'Our Locations',
  section_locations_sub: 'Visit us at one of our clinic branches',
  section_services: 'Our Services',
  section_services_sub: 'Comprehensive aesthetic and hair restoration solutions',

  // Services
  service_hair_transplant: 'Hair Transplant',
  service_hair_transplant_desc: 'Advanced hair restoration surgery using the latest techniques for natural-looking results.',
  service_fue: 'FUE (Follicular Unit Extraction)',
  service_fue_desc: 'Minimally invasive hair transplant method with no linear scarring and faster recovery.',
  service_fut: 'FUT (Follicular Unit Transplant)',
  service_fut_desc: 'Strip harvesting technique ideal for large-area coverage in a single session.',
  service_prp: 'PRP Therapy',
  service_prp_desc: 'Platelet-rich plasma injections to stimulate hair growth and enhance healing.',
  service_rhinoplasty: 'Rhinoplasty',
  service_rhinoplasty_desc: 'Expert nose reshaping surgery for improved aesthetics and balanced facial harmony.',
  service_facelift: 'Facelift',
  service_facelift_desc: 'Surgical facial rejuvenation to restore youthful contours and reduce signs of aging.',
  service_botox: 'Botox',
  service_botox_desc: 'Non-surgical wrinkle reduction for a smoother, refreshed appearance.',

  // Articles
  articles_title: 'Articles & Insights',
  articles_subtitle: 'Stay informed with the latest in hair restoration and aesthetic surgery',
  read_more: 'Read More',
  view_all: 'View All',
  no_articles: 'No articles yet. Check back soon!',
  loading: 'Loading...',

  // Cases
  cases_title: 'Case Reports',
  cases_subtitle: 'See real transformations from our patients',
  before: 'Before',
  after: 'After',
  no_cases: 'No case reports yet. Check back soon!',

  // Booking
  book_title: 'Book an Appointment',
  book_subtitle: 'Take the first step towards your transformation',
  form_name: 'Full Name',
  form_email: 'Email Address',
  form_phone: 'Phone Number',
  form_date: 'Preferred Date',
  form_service: 'Select Service',
  form_branch: 'Select Branch',
  form_message: 'Your Message (Optional)',
  form_submit: 'Submit Appointment',
  form_submitting: 'Submitting...',
  form_success: 'Your appointment request has been submitted successfully! We will contact you shortly.',
  form_error: 'Something went wrong. Please try again.',
  form_required: 'This field is required',
  form_invalid_email: 'Please enter a valid email address',

  // About
  about_title: 'About Dr. Khaled Nabil',
  about_content: 'Dr. Khaled Nabil is a renowned specialist in hair transplantation and aesthetic surgery with over 15 years of experience. Combining precision with artistry, Dr. Nabil has helped thousands of patients achieve natural-looking results and renewed confidence.',
  about_mission_title: 'Our Mission',
  about_mission: 'To provide world-class aesthetic and hair restoration treatments using cutting-edge technology and personalized care, ensuring every patient receives the highest standard of medical excellence.',

  // Privacy
  privacy_title: 'Privacy Policy',
  privacy_content: 'Your privacy is important to us. This policy outlines how we collect, use, and protect your personal information when you use our website and services.',

  // Footer
  footer_quick_links: 'Quick Links',
  footer_contact: 'Contact Us',
  footer_privacy: 'Privacy Policy',
  footer_sitemap: 'Sitemap',
  footer_about: 'About',
  footer_rights: '© 2026 Dr. Khaled Nabil Clinic. All rights reserved.',

  // 404
  not_found_title: 'Page Not Found',
  not_found_message: 'The page you are looking for does not exist.',
  not_found_cta: 'Back to Home',

  // Common
  clinic_name: 'Dr. Khaled Nabil',
  clinic_tagline: 'Hair Transplant & Aesthetic Surgery',
} as const;

export type TranslationKey = keyof typeof en;
export default en;
