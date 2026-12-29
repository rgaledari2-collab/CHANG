import defaultConfig from '../../public/config.json';
import {
  BranchId,
  Course,
  Teacher,
  HeroCMSContent,
  ProofStatItem,
  CoursesCMSContent,
  TeachersCMSContent,
  StoryCMSContent,
  ManifestoCMSContent,
  StatsCMSContent,
  EventsCMSContent,
  ContactCMSContent,
  PaymentCMSContent,
  FooterCMSContent,
} from '../types';
import {
  COURSES_DATA,
  TEACHERS_DATA,
  DEFAULT_HERO_CMS,
  DEFAULT_PROOF_STATS,
  DEFAULT_COURSES_CMS,
  DEFAULT_TEACHERS_CMS,
  DEFAULT_STORY_CMS,
  DEFAULT_MANIFESTO_CMS,
  DEFAULT_STATS_CMS,
  DEFAULT_EVENTS_CMS,
  DEFAULT_CONTACT_CMS,
  DEFAULT_FOOTER_CMS,
} from '../data';

export interface SiteBranch {
  name: string;
  isMain: boolean;
  address: string;
  city: string;
  province: string;
  instagram: string;
  instagramId: string;
  phone?: string;
  managerName?: string;
}

export interface SiteSocialLinks {
  instagramKhorramshahr: string;
  instagramAbadan: string;
  eitaa: string;
  eitaaId: string;
  whatsapp: string;
}

export interface SitePricing {
  placementDeposit: number;
  regularTuition: number;
}

export type CmsTabId =
  | 'overview'
  | 'general'
  | 'hero'
  | 'courses'
  | 'teachers'
  | 'story'
  | 'stats'
  | 'events'
  | 'contact'
  | 'leads'
  | 'payments'
  | 'backup'
  | 'drive';

export interface SiteConfig {
  siteName: string;
  slogan: string;
  phone: string;
  phoneDisplay: string;
  workingHours: string;
  adminPassword?: string;
  pricing?: SitePricing;
  branches: {
    khorramshahr: SiteBranch;
    abadan: SiteBranch;
  };
  socialLinks: SiteSocialLinks;
  adminNotice?: string;
  // Data Abstraction Layer for all page sections (JSON + SiteConfig)
  courses: Course[];
  teachers: Teacher[];
  proofStats: ProofStatItem[];
  heroCMS: HeroCMSContent;
  coursesCMS: CoursesCMSContent;
  teachersCMS: TeachersCMSContent;
  storyCMS: StoryCMSContent;
  manifestoCMS: ManifestoCMSContent;
  statsCMS: StatsCMSContent;
  eventsCMS: EventsCMSContent;
  contactCMS: ContactCMSContent;
  paymentCMS?: PaymentCMSContent;
  footerCMS: FooterCMSContent;
}

const rawJson = defaultConfig as Record<string, any>;

export const SITE_CONFIG: SiteConfig = {
  siteName: rawJson.siteName || 'آموزشگاه موسیقی چنگ',
  slogan: rawJson.slogan || 'اصالت، آموزش آکادمیک و صحنه اجرا در خرمشهر و آبادان',
  phone: rawJson.phone || '09359352738',
  phoneDisplay: rawJson.phoneDisplay || '۰۹۳۵-۹۳۵-۲۷۳۸',
  workingHours: rawJson.workingHours || 'شنبه تا پنج‌شنبه: ۹:۰۰ تا ۱۳:۰۰ و ۱۶:۰۰ تا ۲۱:۰۰',
  adminPassword: rawJson.adminPassword || 'chang1403',
  pricing: rawJson.pricing || {
    placementDeposit: 150000,
    regularTuition: 2450000,
  },
  branches: rawJson.branches || {
    khorramshahr: {
      name: 'شعبه خرمشهر',
      isMain: true,
      address: 'میدان فرمانداری - مجتمع فرهنگی هنری خلیج فارس',
      city: 'خرمشهر',
      province: 'خوزستان',
      instagram: 'https://www.instagram.com/chang_khorramshahr',
      instagramId: 'chang_khorramshahr',
    },
    abadan: {
      name: 'شعبه آبادان',
      isMain: false,
      address: 'سه‌راه شاملو، نبش زمین چمن',
      city: 'آبادان',
      province: 'خوزستان',
      instagram: 'https://www.instagram.com/chang_abadan',
      instagramId: 'chang_abadan',
    },
  },
  socialLinks: rawJson.socialLinks || {
    instagramKhorramshahr: 'https://www.instagram.com/chang_khorramshahr',
    instagramAbadan: 'https://www.instagram.com/chang_abadan',
    eitaa: 'https://eitaa.com/Changabadan',
    eitaaId: '@Changabadan',
    whatsapp: 'https://wa.me/989359352738',
  },
  adminNotice: rawJson.adminNotice,
  courses:
    Array.isArray(rawJson.courses) && rawJson.courses.length > 0
      ? (rawJson.courses as Course[])
      : COURSES_DATA,
  teachers:
    Array.isArray(rawJson.teachers) && rawJson.teachers.length > 0
      ? (rawJson.teachers as Teacher[])
      : TEACHERS_DATA,
  proofStats:
    Array.isArray(rawJson.proofStats) && rawJson.proofStats.length > 0
      ? (rawJson.proofStats as ProofStatItem[])
      : DEFAULT_PROOF_STATS,
  heroCMS: {
    ...DEFAULT_HERO_CMS,
    ...(rawJson.heroCMS || {}),
  },
  coursesCMS: {
    ...DEFAULT_COURSES_CMS,
    ...(rawJson.coursesCMS || {}),
  },
  teachersCMS: {
    ...DEFAULT_TEACHERS_CMS,
    ...(rawJson.teachersCMS || {}),
  },
  storyCMS: {
    ...DEFAULT_STORY_CMS,
    ...(rawJson.storyCMS || {}),
    timeline:
      Array.isArray(rawJson.storyCMS?.timeline) &&
      rawJson.storyCMS.timeline.length > 0
        ? rawJson.storyCMS.timeline
        : DEFAULT_STORY_CMS.timeline,
  },
  manifestoCMS: {
    ...DEFAULT_MANIFESTO_CMS,
    ...(rawJson.manifestoCMS || {}),
  },
  statsCMS: {
    ...DEFAULT_STATS_CMS,
    ...(rawJson.statsCMS || {}),
    items:
      Array.isArray(rawJson.statsCMS?.items) &&
      rawJson.statsCMS.items.length > 0
        ? rawJson.statsCMS.items
        : DEFAULT_STATS_CMS.items,
  },
  eventsCMS: {
    ...DEFAULT_EVENTS_CMS,
    ...(rawJson.eventsCMS || {}),
    galleryItems:
      Array.isArray(rawJson.eventsCMS?.galleryItems) &&
      rawJson.eventsCMS.galleryItems.length > 0
        ? rawJson.eventsCMS.galleryItems
        : DEFAULT_EVENTS_CMS.galleryItems,
  },
  contactCMS: {
    ...DEFAULT_CONTACT_CMS,
    ...(rawJson.contactCMS || {}),
  },
  paymentCMS: rawJson.paymentCMS || undefined,
  footerCMS: {
    ...DEFAULT_FOOTER_CMS,
    ...(rawJson.footerCMS || {}),
  },
};

/**
 * Data Abstraction Layer Helpers for Branch Filtering
 */
export function filterCoursesByBranch(
  courses: Course[],
  branch: BranchId
): Course[] {
  return courses.filter((course) => {
    if (branch === 'khorramshahr') {
      return (
        !course.branch ||
        course.branch === 'khorramshahr' ||
        course.branch === 'both'
      );
    }
    return course.branch === 'abadan' || course.branch === 'both';
  });
}

export function filterTeachersByBranch(
  teachers: Teacher[],
  branch: BranchId
): Teacher[] {
  return teachers.filter((teacher) => {
    if (branch === 'khorramshahr') {
      return (
        !teacher.branch ||
        teacher.branch === 'khorramshahr' ||
        teacher.branch === 'both'
      );
    }
    return teacher.branch === 'abadan' || teacher.branch === 'both';
  });
}

/**
 * Returns true only when the app is explicitly connected to a live WordPress backend.
 * In static/preview deployments this remains false to avoid failing /wp-json requests.
 */
export function isWordPressConnected(): boolean {
  if (typeof window === 'undefined') return false;
  const win = window as Record<string, any>;
  return (
    win.CHANG_WP_ENABLED === true ||
    Boolean(win.CHANG_WP_DATA || win.CHANG_WP_REST_URL || win.CHANG_WP_LEADS_URL)
  );
}
