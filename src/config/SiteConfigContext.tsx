import React, { createContext, useContext, useState, useEffect, useMemo } from 'react';
import {
  SITE_CONFIG,
  SiteConfig,
  CmsTabId,
  filterCoursesByBranch,
  filterTeachersByBranch,
  isWordPressConnected,
} from './siteConfig';
import { BranchId } from '../types';

interface SiteConfigContextType {
  config: SiteConfig;
  isLoading: boolean;
  updateConfig: (newConfig: Partial<SiteConfig>) => void;
  resetConfig: () => void;
  activeBranch: BranchId;
  setActiveBranch: (branch: BranchId) => void;
  isAdminLoggedIn: boolean;
  setIsAdminLoggedIn: (val: boolean) => void;
  isCmsModalOpen: boolean;
  cmsActiveTab: CmsTabId;
  openCmsTab: (tab?: CmsTabId) => void;
  closeCmsModal: () => void;
}

const STORAGE_KEY = 'chang_wp_cms_config_v3';
const BRANCH_STORAGE_KEY = 'chang_active_branch_v1';
const ADMIN_AUTH_KEY = 'chang_wp_admin_logged_in';

// Deduplicate runtime config fetches across React.StrictMode double-mounts
let runtimeConfigCache: Promise<Record<string, any> | null> | null = null;

const mergeConfigWithDefaults = (parsed: any): SiteConfig => {
  return {
    ...SITE_CONFIG,
    ...parsed,
    pricing: {
      ...SITE_CONFIG.pricing,
      ...(parsed.pricing || {}),
    },
    branches: {
      khorramshahr: {
        ...SITE_CONFIG.branches.khorramshahr,
        ...(parsed.branches?.khorramshahr || {}),
      },
      abadan: {
        ...SITE_CONFIG.branches.abadan,
        ...(parsed.branches?.abadan || {}),
      },
    },
    socialLinks: {
      ...SITE_CONFIG.socialLinks,
      ...(parsed.socialLinks || {}),
    },
    courses: Array.isArray(parsed.courses)
      ? isWordPressConnected() || parsed.courses.length > 0
        ? parsed.courses
        : SITE_CONFIG.courses
      : SITE_CONFIG.courses,
    teachers: Array.isArray(parsed.teachers)
      ? isWordPressConnected() || parsed.teachers.length > 0
        ? parsed.teachers
        : SITE_CONFIG.teachers
      : SITE_CONFIG.teachers,
    proofStats: Array.isArray(parsed.proofStats)
      ? isWordPressConnected() || parsed.proofStats.length > 0
        ? parsed.proofStats
        : SITE_CONFIG.proofStats
      : SITE_CONFIG.proofStats,
    heroCMS: {
      ...SITE_CONFIG.heroCMS,
      ...(parsed.heroCMS || {}),
      portalCards: Array.isArray(parsed.heroCMS?.portalCards)
        ? isWordPressConnected() || parsed.heroCMS.portalCards.length > 0
          ? parsed.heroCMS.portalCards
          : SITE_CONFIG.heroCMS.portalCards
        : SITE_CONFIG.heroCMS.portalCards,
    },
    coursesCMS: {
      ...SITE_CONFIG.coursesCMS,
      ...(parsed.coursesCMS || {}),
    },
    teachersCMS: {
      ...SITE_CONFIG.teachersCMS,
      ...(parsed.teachersCMS || {}),
    },
    storyCMS: {
      ...SITE_CONFIG.storyCMS,
      ...(parsed.storyCMS || {}),
      timeline: Array.isArray(parsed.storyCMS?.timeline)
        ? isWordPressConnected() || parsed.storyCMS.timeline.length > 0
          ? parsed.storyCMS.timeline
          : SITE_CONFIG.storyCMS.timeline
        : SITE_CONFIG.storyCMS.timeline,
    },
    manifestoCMS: {
      ...SITE_CONFIG.manifestoCMS,
      ...(parsed.manifestoCMS || {}),
      pillars: Array.isArray(parsed.manifestoCMS?.pillars)
        ? isWordPressConnected() || parsed.manifestoCMS.pillars.length > 0
          ? parsed.manifestoCMS.pillars
          : SITE_CONFIG.manifestoCMS.pillars
        : SITE_CONFIG.manifestoCMS.pillars,
    },
    statsCMS: {
      ...SITE_CONFIG.statsCMS,
      ...(parsed.statsCMS || {}),
      items: Array.isArray(parsed.statsCMS?.items)
        ? isWordPressConnected() || parsed.statsCMS.items.length > 0
          ? parsed.statsCMS.items
          : SITE_CONFIG.statsCMS.items
        : SITE_CONFIG.statsCMS.items,
    },
    eventsCMS: {
      ...SITE_CONFIG.eventsCMS,
      ...(parsed.eventsCMS || {}),
      galleryItems: Array.isArray(parsed.eventsCMS?.galleryItems)
        ? isWordPressConnected() || parsed.eventsCMS.galleryItems.length > 0
          ? parsed.eventsCMS.galleryItems
          : SITE_CONFIG.eventsCMS.galleryItems
        : SITE_CONFIG.eventsCMS.galleryItems,
    },
    contactCMS: {
      ...SITE_CONFIG.contactCMS,
      ...(parsed.contactCMS || {}),
    },
    paymentCMS: {
      ...(SITE_CONFIG.paymentCMS || {}),
      ...(parsed.paymentCMS || {}),
    },
    footerCMS: {
      ...SITE_CONFIG.footerCMS,
      ...(parsed.footerCMS || {}),
    },
  };
};

const SiteConfigContext = createContext<SiteConfigContextType>({
  config: SITE_CONFIG,
  isLoading: false,
  updateConfig: () => {},
  resetConfig: () => {},
  activeBranch: 'khorramshahr',
  setActiveBranch: () => {},
  isAdminLoggedIn: false,
  setIsAdminLoggedIn: () => {},
  isCmsModalOpen: false,
  cmsActiveTab: 'overview',
  openCmsTab: () => {},
  closeCmsModal: () => {},
});

export const SiteConfigProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [config, setConfig] = useState<SiteConfig>(() => {
    try {
      // 1. If running inside WordPress, read server-injected CHANG_WP_DATA from functions.php
      if (typeof window !== 'undefined' && (window as any).CHANG_WP_DATA) {
        return mergeConfigWithDefaults((window as any).CHANG_WP_DATA);
      }
      // 2. Otherwise read local storage overrides
      const local = localStorage.getItem(STORAGE_KEY);
      if (local) {
        const parsed = JSON.parse(local);
        return mergeConfigWithDefaults(parsed);
      }
    } catch {
      // fallback
    }
    return SITE_CONFIG;
  });

  const [activeBranch, setActiveBranchState] = useState<BranchId>(() => {
    try {
      const saved = localStorage.getItem(BRANCH_STORAGE_KEY);
      if (saved === 'abadan' || saved === 'khorramshahr') {
        return saved;
      }
    } catch {
      // ignore
    }
    return 'khorramshahr';
  });

  const setActiveBranch = (branch: BranchId) => {
    setActiveBranchState(branch);
    try {
      localStorage.setItem(BRANCH_STORAGE_KEY, branch);
    } catch {
      // ignore
    }
  };

  const [isLoading] = useState(false);
  const [isAdminLoggedIn, setAdminState] = useState<boolean>(false);
  const [isCmsModalOpen, setIsCmsModalOpen] = useState(false);
  const [cmsActiveTab, setCmsActiveTab] = useState<CmsTabId>('overview');

  const setIsAdminLoggedIn = (val: boolean) => {
    setAdminState(val);
    try {
      if (val) {
        localStorage.setItem(ADMIN_AUTH_KEY, 'true');
      } else {
        localStorage.removeItem(ADMIN_AUTH_KEY);
      }
    } catch {
      // ignore
    }
  };

  const openCmsTab = (tab?: CmsTabId) => {
    if (tab) {
      setCmsActiveTab(tab);
    }
    setIsCmsModalOpen(true);
  };

  const closeCmsModal = () => {
    setIsCmsModalOpen(false);
  };

  useEffect(() => {
    let isMounted = true;

    const loadRuntimeConfig = async (): Promise<Record<string, any> | null> => {
      // Only query WordPress REST API when a WP backend is explicitly connected
      if (isWordPressConnected()) {
        try {
          const wpApiUrl =
            typeof window !== 'undefined' && (window as any).CHANG_WP_REST_URL
              ? (window as any).CHANG_WP_REST_URL
              : '/wp-json/chang/v1/config';
          const wpRes = await fetch(wpApiUrl, { cache: 'no-store' });
          if (wpRes.ok) {
            const contentType = wpRes.headers.get('content-type') || '';
            if (contentType.includes('application/json')) {
              const wpData = await wpRes.json();
              if (wpData && wpData.siteName) {
                return wpData;
              }
            }
          }
        } catch {
          // Keep server-injected CHANG_WP_DATA instead of overwriting with static config.json
        }
        return null;
      }

      try {
        const response = await fetch('./config.json', { cache: 'no-store' });
        if (response.ok) {
          const contentType = response.headers.get('content-type') || '';
          if (contentType.includes('application/json')) {
            const remoteConfig = await response.json();
            if (remoteConfig && remoteConfig.phone) {
              return remoteConfig;
            }
          }
        }
      } catch {
        // Fallback gracefully to bundled default config
      }
      return null;
    };

    if (!runtimeConfigCache) {
      runtimeConfigCache = loadRuntimeConfig();
    }

    runtimeConfigCache.then((remoteData) => {
      if (!isMounted || !remoteData) return;
      setConfig((prev) => {
        try {
          if (localStorage.getItem(STORAGE_KEY) && !isWordPressConnected()) {
            return prev;
          }
        } catch {
          // ignore storage errors
        }
        return mergeConfigWithDefaults({ ...prev, ...remoteData });
      });
    });

    return () => {
      isMounted = false;
    };
  }, []);

  const updateConfig = (newPartial: Partial<SiteConfig>) => {
    setConfig((prev) => {
      const merged = mergeConfigWithDefaults({
        ...prev,
        ...newPartial,
        pricing: {
          ...prev.pricing,
          ...(newPartial.pricing || {}),
        },
        branches: {
          khorramshahr: {
            ...prev.branches.khorramshahr,
            ...(newPartial.branches?.khorramshahr || {}),
          },
          abadan: {
            ...prev.branches.abadan,
            ...(newPartial.branches?.abadan || {}),
          },
        },
        socialLinks: {
          ...prev.socialLinks,
          ...(newPartial.socialLinks || {}),
        },
        heroCMS: {
          ...prev.heroCMS,
          ...(newPartial.heroCMS || {}),
        },
        coursesCMS: {
          ...prev.coursesCMS,
          ...(newPartial.coursesCMS || {}),
        },
        teachersCMS: {
          ...prev.teachersCMS,
          ...(newPartial.teachersCMS || {}),
        },
        storyCMS: {
          ...prev.storyCMS,
          ...(newPartial.storyCMS || {}),
        },
        manifestoCMS: {
          ...prev.manifestoCMS,
          ...(newPartial.manifestoCMS || {}),
        },
        statsCMS: {
          ...prev.statsCMS,
          ...(newPartial.statsCMS || {}),
        },
        eventsCMS: {
          ...prev.eventsCMS,
          ...(newPartial.eventsCMS || {}),
        },
        contactCMS: {
          ...prev.contactCMS,
          ...(newPartial.contactCMS || {}),
        },
        paymentCMS: {
          ...(prev.paymentCMS || {}),
          ...(newPartial.paymentCMS || {}),
        },
        footerCMS: {
          ...prev.footerCMS,
          ...(newPartial.footerCMS || {}),
        },
      });
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(merged));
      } catch {
        // Ignore localStorage quota error
      }
      return merged;
    });
  };

  const resetConfig = () => {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
    setConfig(SITE_CONFIG);
  };

  return (
    <SiteConfigContext.Provider
      value={{
        config,
        isLoading,
        updateConfig,
        resetConfig,
        activeBranch,
        setActiveBranch,
        isAdminLoggedIn,
        setIsAdminLoggedIn,
        isCmsModalOpen,
        cmsActiveTab,
        openCmsTab,
        closeCmsModal,
      }}
    >
      {children}
    </SiteConfigContext.Provider>
  );
};

export const useSiteConfig = (): SiteConfig => {
  const context = useContext(SiteConfigContext);
  return context.config;
};

export const useSiteConfigActions = () => {
  const context = useContext(SiteConfigContext);
  return {
    updateConfig: context.updateConfig,
    resetConfig: context.resetConfig,
    config: context.config,
    activeBranch: context.activeBranch,
    setActiveBranch: context.setActiveBranch,
    isAdminLoggedIn: context.isAdminLoggedIn,
    setIsAdminLoggedIn: context.setIsAdminLoggedIn,
    isCmsModalOpen: context.isCmsModalOpen,
    cmsActiveTab: context.cmsActiveTab,
    openCmsTab: context.openCmsTab,
    closeCmsModal: context.closeCmsModal,
  };
};

/**
 * Data Abstraction Hook for Branch-Aware Sections (Courses & Teachers)
 */
export const useBranchData = () => {
  const { config, activeBranch, setActiveBranch } = useContext(SiteConfigContext);

  const khorramshahrCourses = useMemo(
    () => filterCoursesByBranch(config.courses, 'khorramshahr'),
    [config.courses]
  );

  const abadanCourses = useMemo(
    () => filterCoursesByBranch(config.courses, 'abadan'),
    [config.courses]
  );

  const khorramshahrTeachers = useMemo(
    () => filterTeachersByBranch(config.teachers, 'khorramshahr'),
    [config.teachers]
  );

  const abadanTeachers = useMemo(
    () => filterTeachersByBranch(config.teachers, 'abadan'),
    [config.teachers]
  );

  const branchCourses =
    activeBranch === 'khorramshahr' ? khorramshahrCourses : abadanCourses;

  const branchTeachers =
    activeBranch === 'khorramshahr' ? khorramshahrTeachers : abadanTeachers;

  const currentBranchInfo =
    activeBranch === 'khorramshahr'
      ? config.branches.khorramshahr
      : config.branches.abadan;

  return {
    activeBranch,
    setActiveBranch,
    branchCourses,
    branchTeachers,
    khorramshahrCourses,
    abadanCourses,
    khorramshahrTeachers,
    abadanTeachers,
    currentBranchInfo,
    branches: config.branches,
  };
};
