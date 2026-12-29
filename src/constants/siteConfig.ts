export const SITE_ID = 'brig-gen-mohammed-portfolio';
export const STORAGE_KEY = 'sam_portfolio_cms_v8';
export const SESSION_KEY = 'sam_admin_session_active';
export const LAST_ACTIVITY_KEY = 'admin_last_activity';
export const ACTIVITY_CLEARED_KEY = 'dashboard_cleared_at';
export const IDLE_TIMEOUT_MS = 30 * 60 * 1000; // 30 minutes
export const SITE_ADMIN_EMAIL = 'ibejulekki@samohammed.ng';
export const ADDITIONAL_ADMIN_EMAILS = ['kennywemson1@gmail.com'];
export const OFFICIAL_WHATSAPP_NUMBER = '+2348036405150';
export const OFFICIAL_WHATSAPP_URL = 'https://wa.me/2348036405150';

export const isAdminEmail = (email: string | null | undefined): boolean => {
  if (!email) return false;
  const normalized = email.trim().toLowerCase();
  return (
    normalized === SITE_ADMIN_EMAIL.toLowerCase() ||
    ADDITIONAL_ADMIN_EMAILS.some((e) => e.toLowerCase() === normalized)
  );
};

export const ASSET_PATHS = {
  // Real official user-supplied photographs
  heroPortrait: '/assets/aistudio/Formal_Military_Portrait_753e93db.png',
  honoursDisplay: '/assets/aistudio/Nigerian_Military_Honors_Display_bba7219a.png',
  studyUkAward: '/assets/aistudio/WhatsApp_Image_2026-12-22_at_10.36.38_AM__1__7f964264.jpeg',
  hdmcTrophies: '/assets/aistudio/Briga_Val_a94680b1.jpeg',
  hdmcDiplomacy: '/assets/aistudio/WhatsApp_Image_2026-12-18_at_8.20.42_PM_a7c85ab3.jpeg',
  leedsFormulaCar: '/assets/aistudio/WhatsApp_Image_2026-12-18_at_8.20.41_PM_c6938ce9.jpeg',
  leedsGraduationStage: '/assets/aistudio/WhatsApp_Image_2026-12-18_at_8.20.41_PM__1__0a6032cb.jpeg',
  leedsGradCohort: '/assets/aistudio/WhatsApp_Image_2026-12-18_at_8.20.40_PM_08bfe484.jpeg',
  leeds10kMedal: '/assets/aistudio/WhatsApp_Image_2026-12-18_at_8.20.40_PM__1__808cbdaa.jpeg',
  // Supporting heritage / institutional plates
  biographyPortrait: '/assets/aistudio/Formal_Military_Portrait_753e93db.png',
  ndaCampus: '/assets/aistudio/image_e7f73feb.png',
  commandBanner: '/assets/aistudio/image_0f04e3dc.png',
  labImage: '/src/assets/images/nigerian_engineering_rd_1797873003171.jpg',
  keynoteHall: '/src/assets/images/nigerian_academic_keynote_1797873002940.jpg',
  awardsShowcase: '/assets/aistudio/WhatsApp_Image_2026-12-22_at_10.36.38_AM__1__7f964264.jpeg',
  naemeArmour: '/src/assets/images/nigerian_naeme_armour_1797873004122.jpg',
} as const;
