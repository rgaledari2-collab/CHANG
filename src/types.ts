export type BranchId = 'khorramshahr' | 'abadan';

export interface CourseMilestone {
  id: string;
  title: string;
  desc?: string;
}

export interface Course {
  id: string;
  title: string;
  category: string;
  branch?: BranchId | 'both';
  branchSchedule?: string;
  instructorName?: string;
  shortDesc?: string;
  bullets?: string[];
  audience?: string;
  ageRange?: string;
  instruments?: string[];
  syllabus?: CourseMilestone[];
  description?: string;
  image?: string;
  ageGroup?: string;
  instrumentType?: 'keyboard' | 'string' | 'child' | 'vocal' | 'wind' | 'percussion' | 'guitar' | 'violin';
  level?: string;
  milestones?: CourseMilestone[];
  tuitionFee?: number; // Tuition in Tomans per term
  sessionCount?: number; // Number of sessions per term
}

export interface Teacher {
  id: string;
  name: string;
  role: string;
  specialty: string;
  branch?: BranchId | 'both';
  attendanceDays?: string;
  image: string;
  experienceYears: number;
  education?: string;
  stageRecords?: string[];
  pedagogy?: string;
  instruments?: string[];
  quote?: string;
  courseName?: string;
}

export interface SchoolEvent {
  id: string;
  title: string;
  type: string;
  dateSolar: string;
  daySolar: string;
  description: string;
  image: string;
  location: string;
}

export interface ConsultationFormData {
  fullName: string;
  phone: string;
  course: string;
  studentAge: string;
  message: string;
}

export interface Testimonial {
  id: string;
  author?: string;
  authorName?: string;
  authorRole?: string;
  role?: 'student' | 'parent' | string;
  roleTitle?: string;
  course?: string;
  courseName?: string;
  tag?: string;
  quote: string;
  duration?: string;
  highlight?: string;
  rating: number;
  avatarInitials?: string;
  avatarBg?: string;
  dateSolar?: string;
}

export interface HeroPortalCard {
  id: string;
  num: string;
  title: string;
  subtitle: string;
  meta: string;
  badge: string;
}

export interface HeroCMSContent {
  topBadge: string;
  mainTitle: string;
  subTitle: string;
  primaryCtaText: string;
  secondaryCtaText: string;
  portalSectionLabel: string;
  portalCards: HeroPortalCard[];
}

export interface ProofStatItem {
  id: string;
  num: string;
  title: string;
  desc: string;
}

export interface StoryTimelineItem {
  id: string;
  year: string;
  title: string;
  desc: string;
}

export interface StoryCMSContent {
  eyebrow: string;
  titleLine1: string;
  titleAccent: string;
  leadParagraph: string;
  secondParagraph: string;
  mainImage: string;
  imageCaptionTitle: string;
  imageCaptionSub: string;
  timelineEyebrow: string;
  timelineTitle: string;
  timelineSubtitle: string;
  plate2Image?: string;
  plate2Caption?: string;
  plate3Image?: string;
  pullQuote?: string;
  pullQuoteAuthor?: string;
  eraStart?: string;
  eraEnd?: string;
  eraCaption?: string;
  commitmentTitle?: string;
  timeline: StoryTimelineItem[];
}

export interface ManifestoPillarItem {
  id: string;
  num: string;
  title: string;
  subtitle: string;
  description: string;
}

export interface ManifestoCMSContent {
  eyebrow: string;
  titleLine1: string;
  titleAccent: string;
  leadQuote: string;
  image: string;
  imageBadgeYear: string;
  imageCaption: string;
  pillars: ManifestoPillarItem[];
}

export interface StatCounterItem {
  id: string;
  target: number;
  prefix?: string;
  suffix?: string;
  label: string;
  subtext: string;
}

export interface StatsCMSContent {
  eyebrow: string;
  title: string;
  subtitle: string;
  itemNote?: string;
  colophonRight?: string;
  colophonLeft?: string;
  items: StatCounterItem[];
}

export interface GalleryPhotoItem {
  id?: string;
  src: string;
  thumb?: string;
  caption?: string;
}

export interface GalleryPerformanceItem {
  id: string;
  title: string;
  category: string;
  date: string;
  location: string;
  branch?: BranchId | 'both';
  description?: string;
  image: string;
  photos?: GalleryPhotoItem[];
  span?: string;
}

export interface EventsCMSContent {
  eyebrow: string;
  titleLine1: string;
  titleAccent: string;
  description: string;
  featuredBadge1: string;
  featuredBadge2: string;
  featuredTitle: string;
  featuredDescription: string;
  featuredDate: string;
  featuredLocation: string;
  featuredImage: string;
  videoBadge: string;
  videoTitle: string;
  videoSubtitle: string;
  videoDuration: string;
  videoEmbedUrl: string;
  videoPosterImage: string;
  galleryEyebrow: string;
  galleryTitle: string;
  gallerySubtitle: string;
  galleryItems: GalleryPerformanceItem[];
}

export interface CoursesCMSContent {
  eyebrow: string;
  titleLine1: string;
  titleAccent: string;
  description: string;
  khorramshahrTabLabel: string;
  abadanTabLabel: string;
  khorramshahrBio: string;
  abadanBio: string;
}

export interface TeachersCMSContent {
  eyebrow: string;
  titleLine1: string;
  titleAccent: string;
  description: string;
  khorramshahrTabLabel: string;
  abadanTabLabel: string;
  khorramshahrNote: string;
  abadanNote: string;
  ctaBannerTitle: string;
  ctaBannerDesc: string;
}

export interface ContactCMSContent {
  eyebrow: string;
  titleLine1: string;
  titleAccent: string;
  description: string;
  workingHoursText: string;
  formStep1Title: string;
  formStep2Title: string;
}

export interface PaymentCMSContent {
  eyebrow?: string;
  titleLine1?: string;
  titleAccent?: string;
  description?: string;
  placementDesc?: string;
}

export interface FooterCMSContent {
  slogan: string;
  aboutText: string;
  copyrightText: string;
  licenseBadgeTitle: string;
  licenseBadgeSubtitle: string;
  locationSummary?: string;
}
