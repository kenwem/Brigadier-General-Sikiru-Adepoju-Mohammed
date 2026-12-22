import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import {
  ACTIVITY_CLEARED_KEY,
  IDLE_TIMEOUT_MS,
  LAST_ACTIVITY_KEY,
  SESSION_KEY,
  SITE_ADMIN_EMAIL,
  STORAGE_KEY,
} from '../constants/siteConfig';
import {
  DEFAULT_CAREER,
  DEFAULT_COMMENTS,
  DEFAULT_EDUCATION,
  DEFAULT_ENDORSEMENTS,
  DEFAULT_GALLERY,
  DEFAULT_HONOURS,
  DEFAULT_MESSAGES,
  DEFAULT_PUBLICATIONS,
  DEFAULT_SETTINGS,
} from '../data/defaultData';
import type {
  ActivityEvent,
  CareerMilestone,
  CommentRecord,
  ContactMessage,
  EducationCredential,
  EndorsementItem,
  GalleryItem,
  HonourAward,
  ResearchPublication,
  SiteSettings,
} from '../types';
import { formatDateDDMMYYYY, slugify } from '../utils/formatters';

interface CMSState {
  settings: SiteSettings;
  career: CareerMilestone[];
  education: EducationCredential[];
  publications: ResearchPublication[];
  gallery: GalleryItem[];
  honours: HonourAward[];
  endorsements: EndorsementItem[];
  messages: ContactMessage[];
  comments: CommentRecord[];
  activity: ActivityEvent[];
}

interface AdminUser {
  email: string;
  name: string;
}

interface CMSContextValue {
  state: CMSState;
  adminUser: AdminUser | null;
  signInAdmin: (email: string) => void;
  signOutAdmin: () => void;
  updateSettings: (next: Partial<SiteSettings>) => void;
  upsertCareer: (item: Omit<CareerMilestone, 'id'> & { id?: string }) => void;
  deleteCareer: (id: string) => void;
  upsertEducation: (item: Omit<EducationCredential, 'id'> & { id?: string }) => void;
  deleteEducation: (id: string) => void;
  upsertPublication: (item: Omit<ResearchPublication, 'id'> & { id?: string }) => void;
  deletePublication: (id: string) => void;
  upsertGallery: (item: Omit<GalleryItem, 'id'> & { id?: string }) => void;
  deleteGallery: (id: string) => void;
  upsertHonour: (item: Omit<HonourAward, 'id'> & { id?: string }) => void;
  deleteHonour: (id: string) => void;
  upsertEndorsement: (item: Omit<EndorsementItem, 'id'> & { id?: string }) => void;
  deleteEndorsement: (id: string) => void;
  addMessage: (msg: Omit<ContactMessage, 'id' | 'status' | 'date' | 'createdAt'>) => void;
  updateMessageStatus: (id: string, status: ContactMessage['status']) => void;
  deleteMessage: (id: string) => void;
  addComment: (input: {
    docId: string;
    docTitle: string;
    parentId?: string;
    userName: string;
    userEmail: string;
    text: string;
  }) => { status: 'approved' | 'pending' };
  approveComment: (id: string) => void;
  deleteComment: (id: string) => void;
  clearedAt: number;
  clearActivity: () => void;
  resetAllData: () => void;
}

const DEFAULT_ACTIVITY: ActivityEvent[] = [
  {
    id: 'act-1',
    type: 'message',
    description: 'Inquiry received from Prof. Akinola Ogunleye',
    createdAt: Date.now() - 1000 * 60 * 60 * 16,
  },
  {
    id: 'act-2',
    type: 'comment',
    description: 'Comment awaiting review on 2025 Keynote Article',
    createdAt: Date.now() - 1000 * 60 * 60 * 8,
  },
  {
    id: 'act-3',
    type: 'publication',
    description: 'Keynote monograph indexed: Emerging Technologies & STEM',
    createdAt: Date.now() - 1000 * 60 * 60 * 24 * 3,
  },
];

function createDefaultState(): CMSState {
  return {
    settings: DEFAULT_SETTINGS,
    career: DEFAULT_CAREER,
    education: DEFAULT_EDUCATION,
    publications: DEFAULT_PUBLICATIONS,
    gallery: DEFAULT_GALLERY,
    honours: DEFAULT_HONOURS,
    endorsements: DEFAULT_ENDORSEMENTS,
    messages: DEFAULT_MESSAGES,
    comments: DEFAULT_COMMENTS,
    activity: DEFAULT_ACTIVITY,
  };
}

function loadInitialState(): CMSState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return createDefaultState();
    const parsed = JSON.parse(raw) as Partial<CMSState>;
    const defaults = createDefaultState();
    return {
      settings: { ...defaults.settings, ...(parsed.settings ?? {}) },
      career: Array.isArray(parsed.career) ? parsed.career : defaults.career,
      education: Array.isArray(parsed.education) ? parsed.education : defaults.education,
      publications: Array.isArray(parsed.publications) ? parsed.publications : defaults.publications,
      gallery: Array.isArray(parsed.gallery) ? parsed.gallery : defaults.gallery,
      honours: Array.isArray(parsed.honours) ? parsed.honours : defaults.honours,
      endorsements: Array.isArray(parsed.endorsements) ? parsed.endorsements : defaults.endorsements,
      messages: Array.isArray(parsed.messages) ? parsed.messages : defaults.messages,
      comments: Array.isArray(parsed.comments) ? parsed.comments : defaults.comments,
      activity: Array.isArray(parsed.activity) ? parsed.activity : defaults.activity,
    };
  } catch {
    return createDefaultState();
  }
}

function loadInitialAdminUser(): AdminUser | null {
  try {
    const raw = localStorage.getItem(SESSION_KEY);
    if (!raw) return null;
    const lastActivity = Number(localStorage.getItem(LAST_ACTIVITY_KEY) ?? '0');
    if (lastActivity && Date.now() - lastActivity > IDLE_TIMEOUT_MS) {
      localStorage.removeItem(SESSION_KEY);
      localStorage.removeItem(LAST_ACTIVITY_KEY);
      return null;
    }
    return JSON.parse(raw) as AdminUser;
  } catch {
    return null;
  }
}

const CMSContext = createContext<CMSContextValue | null>(null);

function makeId(prefix: string): string {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
}

export const CMSProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<CMSState>(() => loadInitialState());
  const [adminUser, setAdminUser] = useState<AdminUser | null>(() => loadInitialAdminUser());
  const [clearedAt, setClearedAt] = useState<number>(() => {
    try {
      return Number(localStorage.getItem(ACTIVITY_CLEARED_KEY) ?? '0');
    } catch {
      return 0;
    }
  });

  // Persist to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors gracefully
    }
  }, [state]);

  // Global idle activity tracking while signed in (30 min timeout per spec)
  const signOutAdmin = useCallback(() => {
    setAdminUser(null);
    try {
      localStorage.removeItem(SESSION_KEY);
      localStorage.removeItem(LAST_ACTIVITY_KEY);
    } catch {
      // ignore
    }
  }, []);

  const signInAdmin = useCallback((email: string) => {
    const user: AdminUser = {
      email: email.trim() || SITE_ADMIN_EMAIL,
      name: 'Portfolio Administrator',
    };
    setAdminUser(user);
    try {
      localStorage.setItem(SESSION_KEY, JSON.stringify(user));
      localStorage.setItem(LAST_ACTIVITY_KEY, String(Date.now()));
    } catch {
      // ignore
    }
  }, []);

  useEffect(() => {
    if (!adminUser) return;
    const recordActivity = () => {
      try {
        localStorage.setItem(LAST_ACTIVITY_KEY, String(Date.now()));
      } catch {
        // ignore
      }
    };
    recordActivity();
    const events: (keyof WindowEventMap)[] = [
      'mousedown',
      'mousemove',
      'keypress',
      'scroll',
      'touchstart',
      'click',
      'keydown',
    ];
    events.forEach((ev) => window.addEventListener(ev, recordActivity, { passive: true }));
    const onVisibility = () => {
      if (document.visibilityState === 'visible') {
        const last = Number(localStorage.getItem(LAST_ACTIVITY_KEY) ?? '0');
        if (last && Date.now() - last > IDLE_TIMEOUT_MS) {
          signOutAdmin();
        }
      }
    };
    document.addEventListener('visibilitychange', onVisibility);
    return () => {
      events.forEach((ev) => window.removeEventListener(ev, recordActivity));
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, [adminUser, signOutAdmin]);

  const appendActivity = (list: ActivityEvent[], type: ActivityEvent['type'], description: string) => {
    return [{ id: makeId('act'), type, description, createdAt: Date.now() }, ...list].slice(0, 24);
  };

  const updateSettings = useCallback((next: Partial<SiteSettings>) => {
    setState((prev) => ({
      ...prev,
      settings: { ...prev.settings, ...next },
      activity: appendActivity(prev.activity, 'settings', 'Site settings and editorial identity updated'),
    }));
  }, []);

  const upsertCareer = useCallback((item: Omit<CareerMilestone, 'id'> & { id?: string }) => {
    setState((prev) => {
      const id = item.id ?? makeId('career');
      const record: CareerMilestone = { ...item, id };
      const exists = prev.career.some((c) => c.id === id);
      const career = exists
        ? prev.career.map((c) => (c.id === id ? record : c))
        : [...prev.career, record];
      return {
        ...prev,
        career: career.sort((a, b) => a.position - b.position),
        activity: appendActivity(
          prev.activity,
          'career',
          `${exists ? 'Updated' : 'Added'} career milestone: ${record.title}`
        ),
      };
    });
  }, []);

  const deleteCareer = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      career: prev.career.filter((c) => c.id !== id),
    }));
  }, []);

  const upsertEducation = useCallback((item: Omit<EducationCredential, 'id'> & { id?: string }) => {
    setState((prev) => {
      const id = item.id ?? makeId('edu');
      const record: EducationCredential = { ...item, id };
      const exists = prev.education.some((e) => e.id === id);
      const education = exists
        ? prev.education.map((e) => (e.id === id ? record : e))
        : [...prev.education, record];
      return {
        ...prev,
        education: education.sort((a, b) => a.position - b.position),
      };
    });
  }, []);

  const deleteEducation = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      education: prev.education.filter((e) => e.id !== id),
    }));
  }, []);

  const upsertPublication = useCallback((item: Omit<ResearchPublication, 'id'> & { id?: string }) => {
    setState((prev) => {
      const id = item.id ?? makeId('pub');
      const finalSlug = slugify(item.slug || item.title) || id;
      const record: ResearchPublication = {
        ...item,
        id,
        slug: finalSlug,
        date: formatDateDDMMYYYY(item.date || new Date()),
      };
      const exists = prev.publications.some((p) => p.id === id);
      const publications = exists
        ? prev.publications.map((p) => (p.id === id ? record : p))
        : [record, ...prev.publications];
      return {
        ...prev,
        publications: publications.sort((a, b) => a.position - b.position),
        activity: appendActivity(
          prev.activity,
          'publication',
          `${exists ? 'Updated' : 'Published'} monograph: ${record.title}`
        ),
      };
    });
  }, []);

  const deletePublication = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      publications: prev.publications.filter((p) => p.id !== id),
    }));
  }, []);

  const upsertGallery = useCallback((item: Omit<GalleryItem, 'id'> & { id?: string }) => {
    setState((prev) => {
      const id = item.id ?? makeId('gal');
      const record: GalleryItem = { ...item, id };
      const exists = prev.gallery.some((g) => g.id === id);
      const gallery = exists
        ? prev.gallery.map((g) => (g.id === id ? record : g))
        : [...prev.gallery, record];
      return {
        ...prev,
        gallery: gallery.sort((a, b) => a.position - b.position),
      };
    });
  }, []);

  const deleteGallery = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      gallery: prev.gallery.filter((g) => g.id !== id),
    }));
  }, []);

  const upsertHonour = useCallback((item: Omit<HonourAward, 'id'> & { id?: string }) => {
    setState((prev) => {
      const id = item.id ?? makeId('hon');
      const record: HonourAward = { ...item, id };
      const exists = prev.honours.some((h) => h.id === id);
      const honours = exists
        ? prev.honours.map((h) => (h.id === id ? record : h))
        : [...prev.honours, record];
      return {
        ...prev,
        honours: honours.sort((a, b) => a.position - b.position),
        activity: appendActivity(
          prev.activity,
          'honour',
          `${exists ? 'Updated' : 'Added'} honour: ${record.title}`
        ),
      };
    });
  }, []);

  const deleteHonour = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      honours: prev.honours.filter((h) => h.id !== id),
    }));
  }, []);

  const upsertEndorsement = useCallback((item: Omit<EndorsementItem, 'id'> & { id?: string }) => {
    setState((prev) => {
      const id = item.id ?? makeId('end');
      const record: EndorsementItem = { ...item, id };
      const exists = prev.endorsements.some((e) => e.id === id);
      const endorsements = exists
        ? prev.endorsements.map((e) => (e.id === id ? record : e))
        : [...prev.endorsements, record];
      return {
        ...prev,
        endorsements: endorsements.sort((a, b) => a.position - b.position),
      };
    });
  }, []);

  const deleteEndorsement = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      endorsements: prev.endorsements.filter((e) => e.id !== id),
    }));
  }, []);

  const addMessage = useCallback(
    (msg: Omit<ContactMessage, 'id' | 'status' | 'date' | 'createdAt'>) => {
      setState((prev) => {
        const record: ContactMessage = {
          ...msg,
          id: makeId('msg'),
          preferredDate: msg.preferredDate ? formatDateDDMMYYYY(msg.preferredDate) : undefined,
          status: 'Unread',
          date: formatDateDDMMYYYY(new Date()),
          createdAt: Date.now(),
        };
        return {
          ...prev,
          messages: [record, ...prev.messages],
          activity: appendActivity(prev.activity, 'message', `New inquiry from ${record.name}`),
        };
      });
    },
    []
  );

  const updateMessageStatus = useCallback((id: string, status: ContactMessage['status']) => {
    setState((prev) => ({
      ...prev,
      messages: prev.messages.map((m) => (m.id === id ? { ...m, status } : m)),
    }));
  }, []);

  const deleteMessage = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      messages: prev.messages.filter((m) => m.id !== id),
    }));
  }, []);

  const addComment = useCallback(
    (input: {
      docId: string;
      docTitle: string;
      parentId?: string;
      userName: string;
      userEmail: string;
      text: string;
    }) => {
      const status: 'approved' | 'pending' = adminUser ? 'approved' : 'pending';
      const record: CommentRecord = {
        id: makeId('com'),
        collectionName: 'research',
        docId: input.docId,
        docTitle: input.docTitle,
        parentId: input.parentId,
        userName: input.userName.trim(),
        userEmail: input.userEmail.trim(),
        isAdminAuthor: Boolean(adminUser),
        text: input.text.trim(),
        date: formatDateDDMMYYYY(new Date()),
        createdAt: Date.now(),
        status,
      };
      setState((prev) => ({
        ...prev,
        comments: [record, ...prev.comments],
        activity: appendActivity(
          prev.activity,
          'comment',
          `${status === 'approved' ? 'Admin replied on' : 'Pending comment on'} ${input.docTitle}`
        ),
      }));
      return { status };
    },
    [adminUser]
  );

  const approveComment = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      comments: prev.comments.map((c) => (c.id === id ? { ...c, status: 'approved' } : c)),
    }));
  }, []);

  const deleteComment = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      comments: prev.comments.filter((c) => c.id !== id && c.parentId !== id),
    }));
  }, []);

  const clearActivity = useCallback(() => {
    const now = Date.now();
    setClearedAt(now);
    try {
      localStorage.setItem(ACTIVITY_CLEARED_KEY, String(now));
    } catch {
      // ignore
    }
  }, []);

  const resetAllData = useCallback(() => {
    const defaults = createDefaultState();
    setState(defaults);
    setClearedAt(0);
    try {
      localStorage.removeItem(ACTIVITY_CLEARED_KEY);
    } catch {
      // ignore
    }
  }, []);

  return (
    <CMSContext.Provider
      value={{
        state,
        adminUser,
        signInAdmin,
        signOutAdmin,
        updateSettings,
        upsertCareer,
        deleteCareer,
        upsertEducation,
        deleteEducation,
        upsertPublication,
        deletePublication,
        upsertGallery,
        deleteGallery,
        upsertHonour,
        deleteHonour,
        upsertEndorsement,
        deleteEndorsement,
        addMessage,
        updateMessageStatus,
        deleteMessage,
        addComment,
        approveComment,
        deleteComment,
        clearedAt,
        clearActivity,
        resetAllData,
      }}
    >
      {children}
    </CMSContext.Provider>
  );
};

export function useCMS(): CMSContextValue {
  const ctx = useContext(CMSContext);
  if (!ctx) throw new Error('useCMS must be used inside CMSProvider');
  return ctx;
}
