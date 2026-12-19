'use client';

import React from 'react';
import * as SimpleIcons from 'simple-icons';

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type ChangeEvent,
  type DragEvent,
} from 'react';

import Link from 'next/link';
import { useRouter } from 'next/navigation';

import {
  AnimatePresence,
  motion,
  type Variants,
} from 'framer-motion';

import {
  AlertCircle,
  ArrowUpRight,
  Award,
  BarChart3,
  Bell,
  Briefcase,
  Building2,
  CheckCircle2,
  ChevronDown,
  FileText,
  FileUp,
  Hash,
  Home,
  Info,
  Lightbulb,
  LogOut,
  Mail,
  MapPin,
  Menu,
  MessageSquare,
  Phone,
  Search,
  Settings,
  Sparkles,
  Target,
  Trash2,
  TrendingUp,
  UploadCloud,
  X,
  type LucideIcon,
} from 'lucide-react';

/* -------------------------------------------------------------------------- */
/*                              COMPANY ICON MAP                              */
/* -------------------------------------------------------------------------- */

const COMPANY_ICON_MAP: Record<string, string> = {
  Microsoft: 'siMicrosoft',
  Google: 'siGoogle',
  Amazon: 'siAmazon',
  Meta: 'siMeta',
  Apple: 'siApple',
  NVIDIA: 'siNvidia',
  Oracle: 'siOracle',
  IBM: 'siIbm',
  Adobe: 'siAdobe',
  Salesforce: 'siSalesforce',
  Cisco: 'siCisco',
  Intel: 'siIntel',
  TCS: 'siTcs',
  Infosys: 'siInfosys',
  Wipro: 'siWipro',
  Accenture: 'siAccenture',
  Cognizant: 'siCognizant',
  HCLTech: 'siHcl',
  'Tech Mahindra': 'siTechmahindra',
  Zoho: 'siZoho',
  Capgemini: 'siCapgemini',
  LTIMindtree: 'siLtimindtree',
  Mphasis: 'siMphasis',
  'Persistent Systems': 'siPersistent',
  Freshworks: 'siFreshworks',
  Razorpay: 'siRazorpay',
  PhonePe: 'siPhonepe',
  Paytm: 'siPaytm',
  Flipkart: 'siFlipkart',
  'Walmart Global Tech': 'siWalmart',
  Uber: 'siUber',
  Siemens: 'siSiemens',
  Bosch: 'siBosch',
  Ericsson: 'siEricsson',
  Nokia: 'siNokia',
  Qualcomm: 'siQualcomm',
  AMD: 'siAmd',
  'Dell Technologies': 'siDell',
  HP: 'siHp',
  SAP: 'siSap',
  ServiceNow: 'siServicenow',
  Tesla: 'siTesla',
  Zomato: 'siZomato',
  Swiggy: 'siSwiggy',
  Meesho: 'siMeesho',
  'VMware by Broadcom': 'siVmware',
  Myntra: 'siMyntra',
  Deloitte: 'siDeloitte',
  KPMG: 'siKpmg',
  Nagarro: 'siNagarro',
};

function CompanyLogo({ company }: { company: string }) {
  const iconName = COMPANY_ICON_MAP[company];

  const icon = iconName
    ? (
        SimpleIcons as Record<
          string,
          {
            path: string;
            title: string;
          }
        >
      )[iconName]
    : null;

  if (!icon) {
    return (
      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/80 text-lg font-bold text-slate-700 shadow-sm">
        {company.charAt(0).toUpperCase()}
      </div>
    );
  }

  return (
    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white shadow-sm">
      <svg
        viewBox="0 0 24 24"
        className="h-8 w-8"
        aria-label={`${company} logo`}
        role="img"
      >
        <path d={icon.path} fill="currentColor" />
      </svg>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*                                  CONSTANTS                                 */
/* -------------------------------------------------------------------------- */

const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:8000';const ANALYZE_ENDPOINT = `${API_BASE_URL}/resume/analyze`;

const MAX_FILE_SIZE = 10 * 1024 * 1024;
const ACTIVE_HREF = '/resumeanalysis';

const CARD =
  'rounded-3xl border border-indigo-100/70 bg-white shadow-[0_10px_40px_-14px_rgba(79,70,229,0.18)]';

const GRADIENT_BTN =
  'bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 text-white shadow-lg shadow-indigo-500/25';

interface NavItem {
  label: string;
  href: string;
  icon: LucideIcon;
}

/* -------------------------------------------------------------------------- */
/*                              SIDEBAR ITEMS                                 */
/* -------------------------------------------------------------------------- */
/*
 * Only these 3 items are displayed in the main navigation.
 *
 * Settings and Log Out are rendered separately inside SidebarContent.
 *
 * Removed:
 * - Career Guidance
 * - Learning Roadmap
 * - Placement Readiness
 * - Skill Gap Analysis
 * - Job Matching
 */

const NAV_ITEMS: NavItem[] = [
  {
    label: 'Home',
    href: '/dashboard',
    icon: Home,
  },
  {
    label: 'Resume Analysis',
    href: '/resumeanalysis',
    icon: FileText,
  },
  {
    label: 'Mock Interviews',
    href: '/mock-interviews',
    icon: MessageSquare,
  },
];

/* -------------------------------------------------------------------------- */
/*                                    TYPES                                   */
/* -------------------------------------------------------------------------- */

interface StoredUser {
  user_id?: number;
  first_name?: string;
  last_name?: string;
  email?: string;
  course?: string;
  year?: string | number;
}

interface RecommendedRole {
  role: string;
  score: number;
}

interface RecommendationItem {
  title?: string;
  body: string;
}

interface AnalyzeResponse {
  success?: boolean;
  resume_id?: number | string;
  analysis_id?: number | string;

  analysis?: {
    email?: string | null;
    phone?: string | null;
    skills?: unknown[];
    strengths?: unknown[];
    weaknesses?: unknown[];
    recommended_roles?: unknown[];
    recommendations?: unknown[];
    company_matches?: unknown[];
  };
}

interface AnalysisResult {
  resumeId: string;
  analysisId: string;
  email: string;
  phone: string;
  skills: string[];
  strengths: string[];
  weaknesses: string[];
  roles: RecommendedRole[];
  recommendations: RecommendationItem[];
  companyMatches: CompanyOpportunity[];
}

interface CompanyOpportunity {
  id: string;
  company: string;
  role: string;
  location: string;
  matchPercentage: number;
  logo?: string;
  website?: string;
  careersUrl?: string;
  description?: string;
  matchedSkills: string[];
  missingSkills: string[];
}

/* -------------------------------------------------------------------------- */
/*                        COMPANY OPPORTUNITIES                               */
/* -------------------------------------------------------------------------- */

async function fetchCompanyOpportunities(
  analysis: AnalysisResult,
): Promise<CompanyOpportunity[]> {
  return analysis.companyMatches;
}

/* -------------------------------------------------------------------------- */
/*                                   HELPERS                                  */
/* -------------------------------------------------------------------------- */

const fadeUp: Variants = {
  hidden: {
    opacity: 0,
    y: 16,
  },

  visible: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.45,
      delay: i * 0.06,
      ease: 'easeOut',
    },
  }),
};

function isPdf(file: File): boolean {
  return (
    file.type === 'application/pdf' ||
    file.name.toLowerCase().endsWith('.pdf')
  );
}

function formatFileSize(bytes: number): string {
  if (bytes < 1024) {
    return `${bytes} B`;
  }

  if (bytes < 1024 * 1024) {
    return `${(bytes / 1024).toFixed(1)} KB`;
  }

  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

function asArray(value: unknown): unknown[] {
  return Array.isArray(value) ? value : [];
}

function pickString(
  obj: Record<string, unknown>,
  keys: string[],
): string {
  for (const key of keys) {
    const v = obj[key];

    if (typeof v === 'string' && v.trim()) {
      return v.trim();
    }
  }

  return '';
}

function toText(item: unknown): string {
  if (typeof item === 'string') {
    return item.trim();
  }

  if (typeof item === 'number') {
    return String(item);
  }

  if (item && typeof item === 'object') {
    const text = pickString(item as Record<string, unknown>, [
      'text',
      'title',
      'description',
      'recommendation',
      'message',
      'name',
      'skill',
      'role',
    ]);

    if (text) {
      return text;
    }

    try {
      return JSON.stringify(item);
    } catch {
      return '';
    }
  }

  return '';
}

function toRecommendation(item: unknown): RecommendationItem {
  if (item && typeof item === 'object') {
    const obj = item as Record<string, unknown>;

    const title = pickString(obj, [
      'title',
      'heading',
      'area',
      'skill',
    ]);

    const body = pickString(obj, [
      'description',
      'recommendation',
      'suggestion',
      'text',
      'message',
    ]);

    if (title && body) {
      return {
        title,
        body,
      };
    }

    if (body || title) {
      return {
        body: body || title,
      };
    }
  }

  return {
    body: toText(item),
  };
}

function toRole(item: unknown): RecommendedRole {
  if (typeof item === 'string') {
    return {
      role: item,
      score: 0,
    };
  }

  const obj =
    (item && typeof item === 'object'
      ? item
      : {}) as Record<string, unknown>;

  const role =
    pickString(obj, [
      'role',
      'name',
      'title',
    ]) || 'Recommended role';

  const raw = Number(
    obj.score ??
      obj.match_score ??
      obj.match ??
      obj.percentage ??
      0,
  );

  const score = Number.isFinite(raw)
    ? Math.max(
        0,
        Math.min(100, Math.round(raw)),
      )
    : 0;

  return {
    role,
    score,
  };
}

function normalizeCompanyOpportunity(
  item: unknown,
): CompanyOpportunity {
  const obj =
    (item && typeof item === 'object'
      ? item
      : {}) as Record<string, unknown>;

  const matchValue = Number(
    obj.match_score ??
      obj.matchPercentage ??
      obj.match ??
      0,
  );

  return {
    id: String(
      obj.company_id ??
        obj.id ??
        obj.company_name ??
        'company',
    ),

    company:
      pickString(obj, [
        'company_name',
        'company',
        'name',
      ]) || 'Company',

    role:
      pickString(obj, [
        'role',
        'job_role',
      ]) || 'Software Developer',

    location:
      pickString(obj, [
        'locations',
        'location',
      ]) || 'India',

    matchPercentage: Number.isFinite(matchValue)
      ? Math.max(
          0,
          Math.min(100, Math.round(matchValue)),
        )
      : 0,

    logo: pickString(obj, ['logo']),

    website: pickString(obj, ['website']),

    careersUrl: pickString(obj, [
      'careers_url',
      'careersUrl',
    ]),

    description: pickString(obj, [
      'description',
    ]),

    matchedSkills: Array.isArray(
      obj.matched_skills,
    )
      ? obj.matched_skills
          .map(String)
          .filter(Boolean)
      : [],

    missingSkills: Array.isArray(
      obj.missing_skills,
    )
      ? obj.missing_skills
          .map(String)
          .filter(Boolean)
      : [],
  };
}

function normalizeResponse(
  data: AnalyzeResponse,
): AnalysisResult {
  const a = data.analysis ?? {};

  return {
    resumeId:
      data.resume_id != null
        ? String(data.resume_id)
        : '—',

    analysisId:
      data.analysis_id != null
        ? String(data.analysis_id)
        : '—',

    email: a.email
      ? String(a.email)
      : 'Not detected',

    phone: a.phone
      ? String(a.phone)
      : 'Not detected',

    skills: asArray(a.skills)
      .map(toText)
      .filter(Boolean),

    strengths: asArray(a.strengths)
      .map(toText)
      .filter(Boolean),

    weaknesses: asArray(a.weaknesses)
      .map(toText)
      .filter(Boolean),

    roles: asArray(a.recommended_roles)
      .map(toRole)
      .sort(
        (x, y) => y.score - x.score,
      ),

    recommendations: asArray(
      a.recommendations,
    )
      .map(toRecommendation)
      .filter((r) => r.body),

    companyMatches: asArray(
      a.company_matches,
    )
      .map(normalizeCompanyOpportunity)
      .sort(
        (a, b) =>
          b.matchPercentage -
          a.matchPercentage,
      ),
  };
}

async function extractErrorMessage(
  res: Response,
): Promise<string> {
  let detail = '';

  try {
    const body =
      (await res.json()) as Record<
        string,
        unknown
      >;

    if (typeof body.detail === 'string') {
      detail = body.detail;
    } else if (Array.isArray(body.detail)) {
      detail = body.detail
        .map((d) =>
          d && typeof d === 'object'
            ? String(
                (
                  d as Record<
                    string,
                    unknown
                  >
                ).msg ?? '',
              )
            : '',
        )
        .filter(Boolean)
        .join(', ');
    } else if (
      typeof body.message === 'string'
    ) {
      detail = body.message;
    }
  } catch {
    /* response body was not JSON */
  }

  switch (res.status) {
    case 401:
      return 'Unauthorized. Please log in again to analyze your resume.';

    case 400:
      return detail
        ? `Bad request: ${detail}`
        : 'Bad request. Make sure you uploaded a valid PDF resume and try again.';

    case 500:
      return 'The server ran into a problem while analyzing your resume. Please try again in a moment.';

    default:
      return (
        detail ||
        `Something went wrong (status ${res.status}). Please try again.`
      );
  }
}

/* -------------------------------------------------------------------------- */
/*                              MAIN COMPONENT                                */
/* -------------------------------------------------------------------------- */

export default function ResumeAnalysisPage() {
  const router = useRouter();

  const [user, setUser] =
    useState<StoredUser | null>(null);

  const [drawerOpen, setDrawerOpen] =
    useState(false);

  const [userMenuOpen, setUserMenuOpen] =
    useState(false);

  const [
    mobileSearchOpen,
    setMobileSearchOpen,
  ] = useState(false);

  const userMenuRef =
    useRef<HTMLDivElement>(null);

  const [file, setFile] =
    useState<File | null>(null);

  const [dragActive, setDragActive] =
    useState(false);

  const [isLoading, setIsLoading] =
    useState(false);

  const [error, setError] =
    useState<string | null>(null);

  const [result, setResult] =
    useState<AnalysisResult | null>(null);

  const [
    analyzedFileName,
    setAnalyzedFileName,
  ] = useState('');

  const fileInputRef =
    useRef<HTMLInputElement>(null);

  const uploadRef =
    useRef<HTMLDivElement>(null);

  const resultsRef =
    useRef<HTMLDivElement>(null);

  const [opportunities, setOpportunities] =
    useState<CompanyOpportunity[]>([]);

  const [
    opportunitiesLoading,
    setOpportunitiesLoading,
  ] = useState(false);

  const [
    opportunityNotice,
    setOpportunityNotice,
  ] = useState('');

  /* ----------------------------- USER ----------------------------------- */

  useEffect(() => {
    try {
      const raw =
        localStorage.getItem('user');

      if (raw) {
        setUser(
          JSON.parse(raw) as StoredUser,
        );
      }
    } catch {
      setUser(null);
    }
  }, []);

  /* --------------------------- USER MENU -------------------------------- */

  useEffect(() => {
    const onDown = (e: MouseEvent) => {
      if (
        userMenuRef.current &&
        !userMenuRef.current.contains(
          e.target as Node,
        )
      ) {
        setUserMenuOpen(false);
      }
    };

    document.addEventListener(
      'mousedown',
      onDown,
    );

    return () =>
      document.removeEventListener(
        'mousedown',
        onDown,
      );
  }, []);

  /* ------------------------- MOBILE DRAWER ------------------------------ */

  useEffect(() => {
    if (!drawerOpen) return;

    const prev =
      document.body.style.overflow;

    document.body.style.overflow =
      'hidden';

    const onKey = (
      e: KeyboardEvent,
    ) => {
      if (e.key === 'Escape') {
        setDrawerOpen(false);
      }
    };

    window.addEventListener(
      'keydown',
      onKey,
    );

    return () => {
      document.body.style.overflow =
        prev;

      window.removeEventListener(
        'keydown',
        onKey,
      );
    };
  }, [drawerOpen]);

  /* ----------------------- COMPANY OPPORTUNITIES ------------------------ */

  useEffect(() => {
    if (!result) {
      setOpportunities([]);
      return;
    }

    let cancelled = false;

    setOpportunitiesLoading(true);
    setOpportunityNotice('');

    fetchCompanyOpportunities(result)
      .then((items) => {
        if (!cancelled) {
          setOpportunities(items);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setOpportunities([]);
        }
      })
      .finally(() => {
        if (!cancelled) {
          setOpportunitiesLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [result]);

  /* ---------------------------- SCROLL ---------------------------------- */

  useEffect(() => {
    if (result) {
      resultsRef.current?.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    }
  }, [result]);

  /* -------------------------- USER INFO --------------------------------- */

  const fullName =
    [
      user?.first_name,
      user?.last_name,
    ]
      .filter(Boolean)
      .join(' ')
      .trim() || 'Guest User';

  const initial = (
    user?.first_name?.[0] ||
    user?.email?.[0] ||
    'U'
  ).toUpperCase();

  const courseYear =
    [
      user?.course,
      user?.year,
    ]
      .filter(Boolean)
      .join(' · ') || 'Student';

  /* --------------------------- FILE ------------------------------------- */

  const acceptFile = useCallback(
    (
      picked:
        | File
        | undefined
        | null,
    ) => {
      if (!picked) return;

      if (!isPdf(picked)) {
        setError(
          'Only PDF files are supported. Please choose a PDF resume.',
        );
        return;
      }

      if (
        picked.size >
        MAX_FILE_SIZE
      ) {
        setError(
          'This PDF is larger than 10 MB. Please choose a smaller file.',
        );
        return;
      }

      setError(null);
      setFile(picked);
    },
    [],
  );

  const handleInputChange = (
    e: ChangeEvent<HTMLInputElement>,
  ) => {
    acceptFile(
      e.target.files?.[0],
    );

    e.target.value = '';
  };

  const handleRemoveFile = () => {
    if (isLoading) return;

    setFile(null);
    setError(null);

    if (fileInputRef.current) {
      fileInputRef.current.value =
        '';
    }
  };

  const handleDrag = (
    e: DragEvent<HTMLDivElement>,
  ) => {
    e.preventDefault();
    e.stopPropagation();

    if (isLoading) return;

    if (
      e.type === 'dragenter' ||
      e.type === 'dragover'
    ) {
      setDragActive(true);
    }
  };

  const handleDragLeave = (
    e: DragEvent<HTMLDivElement>,
  ) => {
    e.preventDefault();
    e.stopPropagation();

    if (
      !e.currentTarget.contains(
        e.relatedTarget as Node | null,
      )
    ) {
      setDragActive(false);
    }
  };

  const handleDrop = (
    e: DragEvent<HTMLDivElement>,
  ) => {
    e.preventDefault();
    e.stopPropagation();

    setDragActive(false);

    if (isLoading) return;

    acceptFile(
      e.dataTransfer.files?.[0],
    );
  };

  /* --------------------------- ANALYZE ---------------------------------- */

  const handleAnalyze = async () => {
    if (!file || isLoading) return;

    const token =
      localStorage.getItem(
        'access_token',
      );

    if (!token) {
      setError(
        'Please log in again to analyze your resume.',
      );
      return;
    }

    setIsLoading(true);
    setError(null);
    setResult(null);

    try {
      const formData = new FormData();

      formData.append(
        'file',
        file,
      );

      const res = await fetch(
        ANALYZE_ENDPOINT,
        {
          method: 'POST',

          headers: {
            Authorization: `Bearer ${token}`,
          },

          body: formData,
        },
      );

      if (!res.ok) {
        setError(
          await extractErrorMessage(
            res,
          ),
        );

        return;
      }

      const data =
        (await res.json()) as AnalyzeResponse;

      if (
        !data ||
        data.success === false ||
        !data.analysis
      ) {
        setError(
          'The analysis did not return any results. Please try again.',
        );

        return;
      }

      setResult(
        normalizeResponse(data),
      );

      setAnalyzedFileName(
        file.name,
      );
    } catch (err) {
      setError(
        err instanceof TypeError
          ? `Could not reach the server. Make sure the backend is running at ${API_BASE_URL} and try again.`
          : 'Something unexpected went wrong while analyzing your resume. Please try again.',
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handleReanalyze = () => {
    setResult(null);
    setFile(null);
    setError(null);

    uploadRef.current?.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    });
  };

  const handleLogout = () => {
    localStorage.removeItem(
      'access_token',
    );

    localStorage.removeItem('user');

    router.push('/login');
  };

  const handleViewOpportunity = (
    opp: CompanyOpportunity,
  ) => {
    if (!opp.careersUrl) {
      setOpportunityNotice(
        `No official careers page is available for ${opp.company}.`,
      );

      return;
    }

    window.open(
      opp.careersUrl,
      '_blank',
      'noopener,noreferrer',
    );
  };

  const hasResult = result !== null;

  /* ---------------------------------------------------------------------- */
  /*                                  RENDER                                */
  /* ---------------------------------------------------------------------- */

  return (
    <div className="min-h-screen bg-[#F6F7FF] text-slate-800 antialiased">

      {/* =============================== HEADER =========================== */}

      <header className="fixed inset-x-0 top-0 z-40 border-b border-indigo-100/70 bg-white/90 backdrop-blur">
        <div className="flex h-16 items-center gap-2 px-3 sm:gap-3 sm:px-6">

          <button
            type="button"
            onClick={() =>
              setDrawerOpen(true)
            }
            className="grid h-10 w-10 shrink-0 place-items-center rounded-xl text-slate-600 hover:bg-indigo-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 lg:hidden"
            aria-label="Open navigation menu"
          >
            <Menu className="h-5 w-5" />
          </button>

          <Link
            href="/dashboard"
            className="flex shrink-0 items-center gap-3 lg:w-52"
          >
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-blue-600 to-violet-600 text-sm font-bold text-white shadow-md shadow-indigo-500/30">
              AP
            </span>

            <span className="hidden leading-tight sm:block">
              <span className="block text-base font-bold text-slate-900">
                AI Placement
              </span>

              <span className="block text-[11px] text-slate-500">
                AI Career &amp; Placement Mentor
              </span>
            </span>
          </Link>

          {/* SEARCH */}

          <div className="relative mx-auto hidden w-full max-w-2xl flex-1 md:block">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />

            <input
              type="search"
              placeholder="Search for careers, colleges, skills..."
              className="h-11 w-full rounded-full border border-indigo-100 bg-indigo-50/40 pl-11 pr-4 text-sm text-slate-700 placeholder:text-slate-400 focus:border-indigo-400 focus:bg-white focus:outline-none focus:ring-4 focus:ring-indigo-100"
            />
          </div>

          <div className="ml-auto flex items-center gap-1 sm:gap-3">

            <button
              type="button"
              onClick={() =>
                setMobileSearchOpen(
                  (v) => !v,
                )
              }
              className="grid h-10 w-10 place-items-center rounded-xl text-slate-600 hover:bg-indigo-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 md:hidden"
              aria-label="Toggle search"
            >
              {mobileSearchOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Search className="h-5 w-5" />
              )}
            </button>

            <button
              type="button"
              className="relative grid h-10 w-10 place-items-center rounded-xl text-slate-600 hover:bg-indigo-50"
              aria-label="Notifications"
            >
              <Bell className="h-5 w-5" />

              <span className="absolute right-2.5 top-2.5 h-2 w-2 rounded-full bg-rose-500 ring-2 ring-white" />
            </button>

            {/* USER MENU */}

            <div
              className="relative"
              ref={userMenuRef}
            >
              <button
                type="button"
                onClick={() =>
                  setUserMenuOpen(
                    (v) => !v,
                  )
                }
                className="flex items-center gap-2 rounded-2xl px-1.5 py-1 hover:bg-indigo-50 sm:gap-3 sm:px-2"
                aria-haspopup="menu"
                aria-expanded={
                  userMenuOpen
                }
              >
                <span className="grid h-10 w-10 place-items-center rounded-full bg-gradient-to-br from-blue-600 to-violet-600 text-sm font-bold text-white">
                  {initial}
                </span>

                <span className="hidden text-left leading-tight sm:block">
                  <span className="block max-w-[10rem] truncate text-sm font-semibold text-slate-900">
                    {fullName}
                  </span>

                  <span className="block max-w-[10rem] truncate text-xs text-slate-500">
                    {courseYear}
                  </span>
                </span>

                <ChevronDown
                  className={`hidden h-4 w-4 text-slate-500 transition-transform sm:block ${
                    userMenuOpen
                      ? 'rotate-180'
                      : ''
                  }`}
                />
              </button>

              <AnimatePresence>
                {userMenuOpen && (
                  <motion.div
                    role="menu"
                    initial={{
                      opacity: 0,
                      y: -6,
                      scale: 0.98,
                    }}
                    animate={{
                      opacity: 1,
                      y: 0,
                      scale: 1,
                    }}
                    exit={{
                      opacity: 0,
                      y: -6,
                      scale: 0.98,
                    }}
                    className="absolute right-0 top-full mt-2 w-56 overflow-hidden rounded-2xl border border-indigo-100 bg-white p-1.5 shadow-xl"
                  >
                    <div className="px-3 py-2">
                      <p className="truncate text-sm font-semibold text-slate-900">
                        {fullName}
                      </p>

                      <p className="truncate text-xs text-slate-500">
                        {user?.email ||
                          courseYear}
                      </p>
                    </div>

                    <div className="my-1 border-t border-indigo-50" />

                    <Link
                      href="/settings"
                      role="menuitem"
                      className="flex items-center gap-2 rounded-xl px-3 py-2 text-sm text-slate-600 hover:bg-indigo-50"
                    >
                      <Settings className="h-4 w-4" />
                      Settings
                    </Link>

                    <button
                      type="button"
                      role="menuitem"
                      onClick={
                        handleLogout
                      }
                      className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-sm text-rose-600 hover:bg-rose-50"
                    >
                      <LogOut className="h-4 w-4" />
                      Log out
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* MOBILE SEARCH */}

        <AnimatePresence>
          {mobileSearchOpen && (
            <motion.div
              initial={{
                opacity: 0,
                y: -8,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              exit={{
                opacity: 0,
                y: -8,
              }}
              className="absolute inset-x-0 top-full border-b border-indigo-100 bg-white p-3 shadow-md md:hidden"
            >
              <div className="relative">
                <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />

                <input
                  type="search"
                  autoFocus
                  placeholder="Search for careers, colleges, skills..."
                  className="h-11 w-full rounded-full border border-indigo-100 bg-indigo-50/40 pl-11 pr-4 text-sm placeholder:text-slate-400 focus:border-indigo-400 focus:outline-none focus:ring-4 focus:ring-indigo-100"
                />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* ========================== DESKTOP SIDEBAR ====================== */}

      <aside className="fixed bottom-0 left-0 top-16 z-30 hidden w-64 border-r border-indigo-100/70 bg-white lg:block">
        <SidebarContent
          onLogout={handleLogout}
        />
      </aside>

      {/* =========================== MOBILE DRAWER ======================= */}

      <AnimatePresence>
        {drawerOpen && (
          <>
            <motion.div
              key="overlay"
              initial={{
                opacity: 0,
              }}
              animate={{
                opacity: 1,
              }}
              exit={{
                opacity: 0,
              }}
              onClick={() =>
                setDrawerOpen(false)
              }
              className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-sm lg:hidden"
            />

            <motion.aside
              key="drawer"
              initial={{
                x: '-100%',
              }}
              animate={{
                x: 0,
              }}
              exit={{
                x: '-100%',
              }}
              transition={{
                type: 'tween',
                duration: 0.25,
              }}
              className="fixed inset-y-0 left-0 z-50 flex w-72 max-w-[85vw] flex-col bg-white shadow-2xl lg:hidden"
            >
              <div className="flex h-16 items-center justify-between border-b border-indigo-100/70 px-4">

                <div className="flex items-center gap-3">
                  <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-blue-600 to-violet-600 text-xs font-bold text-white">
                    AP
                  </span>

                  <span className="font-bold text-slate-900">
                    AI Placement
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    setDrawerOpen(false)
                  }
                  className="grid h-9 w-9 place-items-center rounded-xl text-slate-500 hover:bg-indigo-50"
                  aria-label="Close navigation menu"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="min-h-0 flex-1 overflow-y-auto">
                <SidebarContent
                  onNavigate={() =>
                    setDrawerOpen(false)
                  }
                  onLogout={() => {
                    setDrawerOpen(false);
                    handleLogout();
                  }}
                />
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* ================================ MAIN ============================ */}

      <main className="pt-16 lg:pl-64">
        <div className="mx-auto max-w-[1440px] px-4 py-6 sm:px-6 lg:px-8">

          <div
            className={`grid gap-6 ${
              hasResult
                ? 'xl:grid-cols-[minmax(0,1fr)_360px]'
                : 'grid-cols-1'
            }`}
          >

            {/* LEFT */}

            <div className="min-w-0 space-y-6">

              {/* HERO */}

              <motion.section
                initial="hidden"
                animate="visible"
                variants={fadeUp}
                className="relative overflow-hidden rounded-3xl border border-indigo-100/70 bg-gradient-to-br from-indigo-50 via-violet-50/70 to-white p-6 sm:p-10"
              >
                <div className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-violet-200/40 blur-3xl" />

                <div className="pointer-events-none absolute -bottom-20 left-1/3 h-56 w-56 rounded-full bg-blue-200/40 blur-3xl" />

                <div className="relative grid items-center gap-8 md:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]">

                  <div>
                    <span className="inline-flex items-center gap-2 rounded-full border border-indigo-100 bg-white/80 px-3 py-1.5 text-xs font-semibold text-indigo-700">
                      <Sparkles className="h-3.5 w-3.5" />
                      AI-powered resume review
                    </span>

                    <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
                      Analyze Your Resume
                    </h1>

                    <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-600">
                      Upload your resume and let AI analyze your skills, strengths, weaknesses, career roles and improvement areas.
                    </p>

                    <div className="mt-6 flex flex-wrap gap-2">
                      {[
                        'Skills',
                        'Strengths',
                        'Career roles',
                        'Improvements',
                      ].map((chip) => (
                        <span
                          key={chip}
                          className="rounded-full border border-indigo-100 bg-white/80 px-3 py-1 text-xs font-medium text-slate-600"
                        >
                          {chip}
                        </span>
                      ))}
                    </div>
                  </div>

                  <HeroIllustration />
                </div>
              </motion.section>

              {/* UPLOAD */}

              <motion.section
                ref={uploadRef}
                initial="hidden"
                animate="visible"
                custom={1}
                variants={fadeUp}
                className={`${CARD} scroll-mt-24 p-4 sm:p-6`}
                aria-busy={isLoading}
              >
                <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_260px]">

                  <div
                    onDragEnter={
                      handleDrag
                    }
                    onDragOver={
                      handleDrag
                    }
                    onDragLeave={
                      handleDragLeave
                    }
                    onDrop={
                      handleDrop
                    }
                    className={`relative rounded-3xl border-2 border-dashed px-4 py-8 text-center transition-colors sm:px-8 sm:py-10 ${
                      dragActive
                        ? 'border-violet-500 bg-violet-50'
                        : 'border-indigo-200 bg-gradient-to-b from-indigo-50/60 to-white'
                    } ${
                      isLoading
                        ? 'pointer-events-none opacity-60'
                        : ''
                    }`}
                  >

                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="application/pdf,.pdf"
                      onChange={
                        handleInputChange
                      }
                      disabled={isLoading}
                      className="sr-only"
                      id="resume-file-input"
                      aria-label="Choose a PDF resume"
                    />

                    <motion.div
                      animate={
                        dragActive
                          ? {
                              scale: 1.08,
                              y: -4,
                            }
                          : {
                              scale: 1,
                              y: 0,
                            }
                      }
                      className="mx-auto grid h-20 w-20 place-items-center rounded-3xl bg-gradient-to-br from-blue-500 to-violet-600 text-white shadow-xl shadow-indigo-500/30"
                    >
                      <UploadCloud className="h-9 w-9" />
                    </motion.div>

                    <h2 className="mt-5 text-xl font-bold text-slate-900">
                      Upload your resume
                    </h2>

                    <p className="mt-1 text-sm text-slate-500">
                      PDF only • Max 10 MB
                    </p>

                    <button
                      type="button"
                      onClick={() =>
                        fileInputRef.current?.click()
                      }
                      disabled={isLoading}
                      className={`mt-5 inline-flex items-center gap-2 rounded-2xl px-6 py-3 text-sm font-semibold transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-60 ${GRADIENT_BTN}`}
                    >
                      <FileUp className="h-4 w-4" />
                      Choose PDF
                    </button>

                    <div className="my-4 flex items-center justify-center gap-3 text-xs text-slate-400">
                      <span className="h-px w-12 bg-indigo-100" />
                      or
                      <span className="h-px w-12 bg-indigo-100" />
                    </div>

                    <p className="text-sm text-slate-500">
                      Drag and drop your PDF file here
                    </p>

                    <AnimatePresence>
                      {file && (
                        <motion.div
                          initial={{
                            opacity: 0,
                            y: 10,
                          }}
                          animate={{
                            opacity: 1,
                            y: 0,
                          }}
                          exit={{
                            opacity: 0,
                            y: 10,
                          }}
                          className="mx-auto mt-6 flex max-w-md items-center gap-3 rounded-2xl border border-indigo-100 bg-white p-3 text-left shadow-sm"
                        >
                          <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-rose-50 text-[10px] font-extrabold text-rose-500">
                            PDF
                          </span>

                          <span className="min-w-0 flex-1">
                            <span
                              className="block truncate text-sm font-semibold text-slate-900"
                              title={file.name}
                            >
                              {file.name}
                            </span>

                            <span className="block text-xs text-slate-500">
                              {formatFileSize(
                                file.size,
                              )}
                            </span>
                          </span>

                          <button
                            type="button"
                            onClick={
                              handleRemoveFile
                            }
                            disabled={
                              isLoading
                            }
                            className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-rose-100 px-3 py-2 text-xs font-semibold text-rose-600 hover:bg-rose-50 disabled:opacity-50"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                            Remove
                          </button>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  <div className="rounded-3xl bg-gradient-to-b from-indigo-50/70 to-violet-50/40 p-5">
                    <h3 className="text-sm font-bold text-slate-900">
                      What the AI looks at
                    </h3>

                    <ul className="mt-4 space-y-3">
                      {[
                        {
                          icon: Award,
                          text: 'Skills found in your resume',
                        },
                        {
                          icon: TrendingUp,
                          text: 'Strengths and weak spots',
                        },
                        {
                          icon: Briefcase,
                          text: 'Career roles that fit you',
                        },
                        {
                          icon: Lightbulb,
                          text: 'Personal tips to improve',
                        },
                      ].map(
                        ({
                          icon: Icon,
                          text,
                        }) => (
                          <li
                            key={text}
                            className="flex items-start gap-3 text-sm text-slate-600"
                          >
                            <span className="grid h-8 w-8 shrink-0 place-items-center rounded-xl bg-white text-indigo-600 shadow-sm">
                              <Icon className="h-4 w-4" />
                            </span>

                            <span className="pt-1">
                              {text}
                            </span>
                          </li>
                        ),
                      )}
                    </ul>
                  </div>
                </div>

                <AnimatePresence>
                  {error && (
                    <motion.div
                      role="alert"
                      initial={{
                        opacity: 0,
                        height: 0,
                      }}
                      animate={{
                        opacity: 1,
                        height: 'auto',
                      }}
                      exit={{
                        opacity: 0,
                        height: 0,
                      }}
                      className="overflow-hidden"
                    >
                      <div className="mt-5 flex items-start gap-3 rounded-2xl border border-red-200 bg-red-50 p-4 text-red-700">
                        <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" />

                        <div className="min-w-0 flex-1">
                          <p className="text-sm font-semibold">
                            Something went wrong
                          </p>

                          <p className="mt-0.5 break-words text-sm">
                            {error}
                          </p>
                        </div>

                        <button
                          type="button"
                          onClick={() =>
                            setError(null)
                          }
                          className="grid h-7 w-7 shrink-0 place-items-center rounded-lg text-red-500 hover:bg-red-100"
                          aria-label="Dismiss error"
                        >
                          <X className="h-4 w-4" />
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                <div className="mt-6 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <p className="text-xs text-slate-500">
                    {file
                      ? 'Ready when you are. Your PDF is only sent when you click Analyze Resume.'
                      : 'Choose a PDF to enable analysis.'}
                  </p>

                  <button
                    type="button"
                    onClick={
                      handleAnalyze
                    }
                    disabled={
                      !file || isLoading
                    }
                    className={`inline-flex items-center justify-center gap-2 rounded-2xl px-8 py-3.5 text-sm font-bold transition ${
                      !file || isLoading
                        ? 'cursor-not-allowed bg-slate-200 text-slate-400'
                        : `${GRADIENT_BTN} hover:brightness-110`
                    }`}
                  >
                    <Sparkles className="h-4 w-4" />

                    {isLoading
                      ? 'Analyzing...'
                      : 'Analyze Resume'}
                  </button>
                </div>
              </motion.section>

              <AnimatePresence>
                {isLoading && (
                  <LoadingCard />
                )}
              </AnimatePresence>

              {result && (
                <div
                  ref={resultsRef}
                  className="scroll-mt-24"
                >
                  <ResultsSection
                    result={result}
                    fileName={
                      analyzedFileName
                    }
                    onReanalyze={
                      handleReanalyze
                    }
                  />
                </div>
              )}
            </div>

            {/* RIGHT */}

            {result && (
              <div className="min-w-0">
                <div className="xl:sticky xl:top-24">
                  <CompanyOpportunitiesPanel
                    opportunities={
                      opportunities
                    }
                    loading={
                      opportunitiesLoading
                    }
                    notice={
                      opportunityNotice
                    }
                    onView={
                      handleViewOpportunity
                    }
                  />
                </div>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*                                 SIDEBAR                                    */
/* -------------------------------------------------------------------------- */

function SidebarContent({
  onNavigate,
  onLogout,
}: {
  onNavigate?: () => void;
  onLogout: () => void;
}) {
  return (
    <div className="flex h-full flex-col px-3 py-5">

      {/* MAIN NAVIGATION */}

      <nav
        className="space-y-1"
        aria-label="Main navigation"
      >
        {NAV_ITEMS.map(
          ({
            label,
            href,
            icon: Icon,
          }) => {
            const active =
              href === ACTIVE_HREF;

            return (
              <Link
                key={label}
                href={href}
                onClick={
                  onNavigate
                }
                aria-current={
                  active
                    ? 'page'
                    : undefined
                }
                className={`relative flex items-center gap-3 rounded-2xl px-4 py-3 text-sm transition-colors ${
                  active
                    ? 'bg-gradient-to-r from-indigo-50 to-violet-50 font-semibold text-indigo-700'
                    : 'font-medium text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                }`}
              >
                {active && (
                  <span className="absolute left-0 top-1/2 h-6 w-1 -translate-y-1/2 rounded-r-full bg-gradient-to-b from-blue-600 to-violet-600" />
                )}

                <Icon className="h-5 w-5 shrink-0" />

                {label}
              </Link>
            );
          },
        )}
      </nav>

      <div className="my-4 border-t border-indigo-100/70" />

      {/* SETTINGS + LOGOUT */}

      <div className="space-y-1">

        <Link
          href="/settings"
          onClick={
            onNavigate
          }
          className="flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium text-slate-600 hover:bg-slate-50 hover:text-slate-900"
        >
          <Settings className="h-5 w-5" />

          Settings
        </Link>

        <button
          type="button"
          onClick={onLogout}
          className="flex w-full items-center gap-3 rounded-2xl px-4 py-3 text-left text-sm font-medium text-slate-600 hover:bg-rose-50 hover:text-rose-600"
        >
          <LogOut className="h-5 w-5" />

          Log Out
        </button>
      </div>

      <div className="mt-auto pt-6">
        <div className="rounded-2xl bg-gradient-to-br from-indigo-50 to-violet-50 p-4">
          <p className="flex items-start gap-2 text-sm text-slate-600">
            <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-violet-500" />

            Small steps every day create big career dreams.
          </p>

          <p className="mt-3 text-sm font-semibold text-indigo-600">
            You got this!
          </p>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*                              HERO ILLUSTRATION                             */
/* -------------------------------------------------------------------------- */

function HeroIllustration() {
  return (
    <div
      className="relative mx-auto hidden h-64 w-full max-w-sm md:block"
      aria-hidden="true"
    >
      <div className="absolute left-[18%] top-6 h-48 w-36 -rotate-6 rounded-2xl border border-indigo-100 bg-white/70 shadow-lg shadow-indigo-500/10" />

      <motion.div
        animate={{
          y: [0, -6, 0],
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="absolute left-[30%] top-4 w-44 rotate-3 rounded-2xl border border-indigo-100 bg-white p-4 shadow-2xl shadow-indigo-500/20"
      >
        <div className="flex items-center gap-2">
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-rose-50 text-[9px] font-extrabold text-rose-500">
            PDF
          </span>

          <div className="space-y-1.5">
            <div className="h-2 w-16 rounded-full bg-slate-800/80" />
            <div className="h-1.5 w-10 rounded-full bg-slate-300" />
          </div>
        </div>

        <div className="mt-4 space-y-2">
          <div className="h-1.5 w-full rounded-full bg-slate-200" />
          <div className="h-1.5 w-5/6 rounded-full bg-slate-200" />
          <div className="h-1.5 w-4/6 rounded-full bg-slate-200" />
        </div>

        <div className="mt-4 flex flex-wrap gap-1.5">
          <span className="h-4 w-10 rounded-full bg-indigo-100" />
          <span className="h-4 w-12 rounded-full bg-violet-100" />
          <span className="h-4 w-8 rounded-full bg-blue-100" />
        </div>

        <div className="mt-4 space-y-2">
          <div className="h-1.5 w-full rounded-full bg-slate-200" />
          <div className="h-1.5 w-3/4 rounded-full bg-slate-200" />
        </div>
      </motion.div>

      <motion.div
        animate={{
          y: [0, -8, 0],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: 0.4,
        }}
        className="absolute left-2 top-16 flex items-center gap-2 rounded-2xl bg-white px-3 py-2 shadow-xl"
      >
        <span className="grid h-7 w-7 place-items-center rounded-lg bg-emerald-50 text-emerald-600">
          <CheckCircle2 className="h-4 w-4" />
        </span>

        <span className="text-xs font-semibold text-slate-700">
          Skills found
        </span>
      </motion.div>

      <motion.div
        animate={{
          y: [0, 8, 0],
        }}
        transition={{
          duration: 4.5,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: 0.9,
        }}
        className="absolute bottom-6 right-0 flex items-center gap-2 rounded-2xl bg-white px-3 py-2 shadow-xl"
      >
        <span className="grid h-7 w-7 place-items-center rounded-lg bg-violet-50 text-violet-600">
          <TrendingUp className="h-4 w-4" />
        </span>

        <span className="text-xs font-semibold text-slate-700">
          Role match
        </span>
      </motion.div>

      <motion.div
        animate={{
          rotate: [0, 12, 0],
          scale: [1, 1.1, 1],
        }}
        transition={{
          duration: 3.5,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="absolute right-4 top-0 grid h-10 w-10 place-items-center rounded-2xl bg-gradient-to-br from-blue-500 to-violet-600 text-white shadow-lg"
      >
        <Sparkles className="h-5 w-5" />
      </motion.div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*                                LOADING CARD                                */
/* -------------------------------------------------------------------------- */

function LoadingCard() {
  return (
    <motion.section
      initial={{
        opacity: 0,
        y: 16,
      }}
      animate={{
        opacity: 1,
        y: 0,
      }}
      exit={{
        opacity: 0,
        y: 16,
      }}
      role="status"
      aria-live="polite"
      className={`${CARD} relative overflow-hidden p-8 text-center sm:p-12`}
    >
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-indigo-50/70 via-white to-violet-50/70" />

      <div className="relative">
        <div className="relative mx-auto h-28 w-28">

          <motion.span
            className="absolute inset-0 rounded-full border-4 border-indigo-100 border-t-violet-500"
            animate={{
              rotate: 360,
            }}
            transition={{
              duration: 1.2,
              repeat: Infinity,
              ease: 'linear',
            }}
          />

          <motion.span
            className="absolute inset-3 rounded-full border-4 border-violet-100 border-b-blue-500"
            animate={{
              rotate: -360,
            }}
            transition={{
              duration: 1.8,
              repeat: Infinity,
              ease: 'linear',
            }}
          />

          <motion.span
            className="absolute inset-0 grid place-items-center text-indigo-600"
            animate={{
              scale: [1, 1.12, 1],
            }}
            transition={{
              duration: 1.4,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          >
            <FileText className="h-9 w-9" />
          </motion.span>
        </div>

        <h3 className="mt-6 text-xl font-bold text-slate-900">
          Analyzing your resume...
        </h3>

        <p className="mt-1 text-sm text-slate-500">
          Extracting skills, experience and career insights...
        </p>

        <div className="mx-auto mt-6 h-2 w-full max-w-xs overflow-hidden rounded-full bg-indigo-100">
          <motion.div
            className="h-full w-1/2 rounded-full bg-gradient-to-r from-blue-500 to-violet-600"
            animate={{
              x: ['-100%', '200%'],
            }}
            transition={{
              duration: 1.4,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
          {[
            'Reading PDF',
            'Detecting skills',
            'Matching roles',
          ].map(
            (step, i) => (
              <motion.span
                key={step}
                animate={{
                  opacity: [
                    0.4,
                    1,
                    0.4,
                  ],
                }}
                transition={{
                  duration: 1.8,
                  repeat: Infinity,
                  delay: i * 0.6,
                }}
                className="rounded-full border border-indigo-100 bg-white px-3 py-1 text-xs font-medium text-indigo-700"
              >
                {step}
              </motion.span>
            ),
          )}
        </div>
      </div>
    </motion.section>
  );
}

/* -------------------------------------------------------------------------- */
/*                              RESULTS SECTION                               */
/* -------------------------------------------------------------------------- */

const PILL_STYLES = [
  'bg-indigo-50 text-indigo-700 border-indigo-100',
  'bg-violet-50 text-violet-700 border-violet-100',
  'bg-blue-50 text-blue-700 border-blue-100',
  'bg-sky-50 text-sky-700 border-sky-100',
];

function ResultsSection({
  result,
  fileName,
  onReanalyze,
}: {
  result: AnalysisResult;
  fileName: string;
  onReanalyze: () => void;
}) {
  const topRole = result.roles[0];

  return (
    <motion.section
      initial="hidden"
      animate="visible"
      className="space-y-6"
    >

      <motion.div
        variants={fadeUp}
        className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between"
      >
        <div className="min-w-0">
          <h2 className="text-2xl font-extrabold tracking-tight text-slate-900">
            Resume Analysis Results
          </h2>

          <p className="mt-1 flex items-center gap-2 text-sm text-slate-500">
            <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-500" />

            <span className="truncate">
              {fileName ||
                'Your resume'}{' '}
              was analyzed successfully
            </span>
          </p>
        </div>

        <button
          type="button"
          onClick={
            onReanalyze
          }
          className={`${GRADIENT_BTN} inline-flex items-center justify-center gap-2 rounded-2xl px-5 py-3 text-sm font-semibold transition hover:brightness-110`}
        >
          <UploadCloud className="h-4 w-4" />
          Re-analyze
        </button>
      </motion.div>

      <motion.div
        variants={fadeUp}
        custom={1}
        className={`${CARD} p-5 sm:p-6`}
      >
        <h3 className="text-lg font-bold text-slate-900">
          Summary
        </h3>

        <div className="mt-4 grid gap-4 sm:grid-cols-2 2xl:grid-cols-4">
          <InfoTile
            icon={Mail}
            label="Email"
            value={result.email}
          />

          <InfoTile
            icon={Phone}
            label="Phone"
            value={result.phone}
          />

          <InfoTile
            icon={FileText}
            label="Resume ID"
            value={result.resumeId}
          />

          <InfoTile
            icon={Hash}
            label="Analysis ID"
            value={result.analysisId}
          />
        </div>

        <div className="mt-6 grid gap-4 border-t border-indigo-50 pt-6 sm:grid-cols-[auto_1fr] sm:items-center">

          <div className="flex items-center gap-4">
            {topRole ? (
              <ScoreRing
                value={topRole.score}
              />
            ) : (
              <div className="grid h-[120px] w-[120px] place-items-center rounded-full border-8 border-indigo-50 text-xs text-slate-400">
                No score
              </div>
            )}

            <div className="sm:hidden">
              <p className="text-sm font-semibold text-slate-900">
                Top role match
              </p>

              <p className="text-xs text-slate-500">
                {topRole
                  ? topRole.role
                  : 'No roles returned'}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
            <CountTile
              label="Skills"
              value={
                result.skills.length
              }
            />

            <CountTile
              label="Strengths"
              value={
                result.strengths.length
              }
            />

            <CountTile
              label="To improve"
              value={
                result.weaknesses.length
              }
            />

            <CountTile
              label="Roles"
              value={
                result.roles.length
              }
            />
          </div>
        </div>

        {topRole && (
          <p className="mt-3 hidden text-xs text-slate-500 sm:block">
            Ring shows your best role match:{' '}
            <span className="font-semibold text-slate-700">
              {topRole.role}
            </span>
          </p>
        )}
      </motion.div>

      {/* SKILLS */}

      <motion.div
        variants={fadeUp}
        custom={2}
        className={`${CARD} p-5 sm:p-6`}
      >
        <CardTitle
          icon={Award}
          title="Skills Analysis"
          tone="indigo"
          count={result.skills.length}
        />

        {result.skills.length >
        0 ? (
          <div className="mt-4 flex flex-wrap gap-2">
            {result.skills.map(
              (skill, i) => (
                <span
                  key={`${skill}-${i}`}
                  className={`rounded-full border px-3.5 py-1.5 text-sm font-medium capitalize ${
                    PILL_STYLES[
                      i %
                        PILL_STYLES.length
                    ]
                  }`}
                >
                  {skill}
                </span>
              ),
            )}
          </div>
        ) : (
          <EmptyNote text="No skills were detected in this resume." />
        )}
      </motion.div>

      {/* STRENGTHS / WEAKNESSES */}

      <div className="grid gap-6 md:grid-cols-2">

        <motion.div
          variants={fadeUp}
          custom={3}
          className={`${CARD} p-5 sm:p-6`}
        >
          <CardTitle
            icon={CheckCircle2}
            title="Strengths"
            tone="emerald"
            count={
              result.strengths.length
            }
          />

          {result.strengths.length >
          0 ? (
            <ul className="mt-4 space-y-3">
              {result.strengths.map(
                (s, i) => (
                  <li
                    key={`${s}-${i}`}
                    className="flex items-start gap-3 text-sm text-slate-700"
                  >
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-500" />

                    <span className="min-w-0 break-words">
                      {s}
                    </span>
                  </li>
                ),
              )}
            </ul>
          ) : (
            <EmptyNote text="No strengths were returned for this resume." />
          )}
        </motion.div>

        <motion.div
          variants={fadeUp}
          custom={4}
          className={`${CARD} p-5 sm:p-6`}
        >
          <CardTitle
            icon={TrendingUp}
            title="Areas to Improve"
            tone="rose"
            count={
              result.weaknesses.length
            }
          />

          {result.weaknesses.length >
          0 ? (
            <ul className="mt-4 space-y-3">
              {result.weaknesses.map(
                (w, i) => (
                  <li
                    key={`${w}-${i}`}
                    className="flex items-start gap-3 text-sm text-slate-700"
                  >
                    <ArrowUpRight className="mt-0.5 h-5 w-5 shrink-0 text-rose-500" />

                    <span className="min-w-0 break-words">
                      {w}
                    </span>
                  </li>
                ),
              )}
            </ul>
          ) : (
            <EmptyNote text="No improvement areas were returned for this resume." />
          )}
        </motion.div>
      </div>

      {/* ROLES */}

      <motion.div
        variants={fadeUp}
        custom={5}
        className={`${CARD} p-5 sm:p-6`}
      >
        <CardTitle
          icon={Briefcase}
          title="Recommended Career Roles"
          tone="violet"
          count={result.roles.length}
        />

        {result.roles.length >
        0 ? (
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            {result.roles.map(
              (r, i) => (
                <div
                  key={`${r.role}-${i}`}
                  className="rounded-2xl border border-indigo-100 bg-gradient-to-br from-white to-indigo-50/50 p-4"
                >
                  <div className="flex items-center gap-3">
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-blue-500 to-violet-600 text-white">
                      <Briefcase className="h-5 w-5" />
                    </span>

                    <div className="min-w-0 flex-1">
                      <p
                        className="truncate text-sm font-bold text-slate-900"
                        title={r.role}
                      >
                        {r.role}
                      </p>

                      <p className="text-xs text-slate-500">
                        Role match
                      </p>
                    </div>

                    <span className="text-lg font-extrabold text-indigo-600">
                      {r.score}%
                    </span>
                  </div>

                  <div className="mt-4 h-2.5 overflow-hidden rounded-full bg-indigo-100">
                    <motion.div
                      className="h-full rounded-full bg-gradient-to-r from-blue-500 to-violet-600"
                      initial={{
                        width: 0,
                      }}
                      animate={{
                        width: `${r.score}%`,
                      }}
                      transition={{
                        duration: 0.9,
                        delay:
                          0.15 +
                          i * 0.08,
                        ease: 'easeOut',
                      }}
                    />
                  </div>
                </div>
              ),
            )}
          </div>
        ) : (
          <EmptyNote text="No career roles were recommended for this resume." />
        )}
      </motion.div>

      {/* RECOMMENDATIONS */}

      <motion.div
        variants={fadeUp}
        custom={6}
        className={`${CARD} p-5 sm:p-6`}
      >
        <CardTitle
          icon={Lightbulb}
          title="Personalized Recommendations"
          tone="amber"
          count={
            result.recommendations.length
          }
        />

        {result.recommendations.length >
        0 ? (
          <ol className="mt-4 space-y-3">
            {result.recommendations.map(
              (rec, i) => (
                <li
                  key={i}
                  className="flex items-start gap-4 rounded-2xl border border-indigo-100 bg-indigo-50/40 p-4"
                >
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-blue-500 to-violet-600 text-sm font-bold text-white">
                    {i + 1}
                  </span>

                  <div className="min-w-0 text-sm text-slate-700">
                    {rec.title && (
                      <p className="font-semibold text-slate-900">
                        {rec.title}
                      </p>
                    )}

                    <p className="break-words leading-relaxed">
                      {rec.body}
                    </p>
                  </div>
                </li>
              ),
            )}
          </ol>
        ) : (
          <EmptyNote text="No personalized recommendations were returned for this resume." />
        )}
      </motion.div>
    </motion.section>
  );
}

/* -------------------------------------------------------------------------- */
/*                               SMALL PIECES                                 */
/* -------------------------------------------------------------------------- */

const TONES: Record<
  string,
  string
> = {
  indigo:
    'bg-indigo-50 text-indigo-600',
  emerald:
    'bg-emerald-50 text-emerald-600',
  rose:
    'bg-rose-50 text-rose-600',
  violet:
    'bg-violet-50 text-violet-600',
  amber:
    'bg-amber-50 text-amber-600',
};

function CardTitle({
  icon: Icon,
  title,
  tone,
  count,
}: {
  icon: LucideIcon;
  title: string;
  tone: keyof typeof TONES;
  count?: number;
}) {
  return (
    <div className="flex items-center gap-3">
      <span
        className={`grid h-10 w-10 place-items-center rounded-xl ${TONES[tone]}`}
      >
        <Icon className="h-5 w-5" />
      </span>

      <h3 className="text-lg font-bold text-slate-900">
        {title}
      </h3>

      {typeof count ===
        'number' && (
        <span className="ml-auto rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-semibold text-slate-600">
          {count}
        </span>
      )}
    </div>
  );
}

function EmptyNote({
  text,
}: {
  text: string;
}) {
  return (
    <p className="mt-4 rounded-2xl border border-dashed border-indigo-100 bg-indigo-50/30 px-4 py-5 text-center text-sm text-slate-500">
      {text}
    </p>
  );
}

function InfoTile({
  icon: Icon,
  label,
  value,
}: {
  icon: LucideIcon;
  label: string;
  value: string;
}) {
  return (
    <div className="flex min-w-0 items-center gap-3 rounded-2xl border border-indigo-100 bg-indigo-50/40 p-4">
      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-white text-indigo-600 shadow-sm">
        <Icon className="h-5 w-5" />
      </span>

      <div className="min-w-0">
        <p className="text-xs text-slate-500">
          {label}
        </p>

        <p
          className="truncate text-sm font-semibold text-slate-900"
          title={value}
        >
          {value}
        </p>
      </div>
    </div>
  );
}

function CountTile({
  label,
  value,
}: {
  label: string;
  value: number;
}) {
  return (
    <div className="rounded-2xl bg-gradient-to-br from-indigo-50 to-violet-50 px-4 py-3">
      <p className="text-2xl font-extrabold text-indigo-700">
        {value}
      </p>

      <p className="text-xs text-slate-500">
        {label}
      </p>
    </div>
  );
}

function ScoreRing({
  value,
}: {
  value: number;
}) {
  const size = 120;
  const stroke = 10;
  const radius =
    (size - stroke) / 2;

  const circumference =
    2 * Math.PI * radius;

  const offset =
    circumference *
    (1 -
      Math.max(
        0,
        Math.min(100, value),
      ) /
        100);

  return (
    <div
      className="relative shrink-0"
      style={{
        width: size,
        height: size,
      }}
    >
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        className="-rotate-90"
      >
        <defs>
          <linearGradient
            id="score-ring-gradient"
            x1="0%"
            y1="0%"
            x2="100%"
            y2="100%"
          >
            <stop
              offset="0%"
              stopColor="#2563eb"
            />

            <stop
              offset="100%"
              stopColor="#7c3aed"
            />
          </linearGradient>
        </defs>

        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="#eef2ff"
          strokeWidth={stroke}
        />

        <motion.circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="url(#score-ring-gradient)"
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={
            circumference
          }
          initial={{
            strokeDashoffset:
              circumference,
          }}
          animate={{
            strokeDashoffset:
              offset,
          }}
          transition={{
            duration: 1.1,
            ease: 'easeOut',
          }}
        />
      </svg>

      <div className="absolute inset-0 grid place-items-center text-center">
        <div>
          <p className="text-2xl font-extrabold text-slate-900">
            {value}%
          </p>

          <p className="text-[11px] text-slate-500">
            Top match
          </p>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*                         COMPANY OPPORTUNITIES PANEL                        */
/* -------------------------------------------------------------------------- */

function CompanyOpportunitiesPanel({
  opportunities,
  loading,
  notice,
  onView,
}: {
  opportunities: CompanyOpportunity[];
  loading: boolean;
  notice: string;
  onView: (
    opp: CompanyOpportunity,
  ) => void;
}) {
  return (
    <motion.section
      initial={{
        opacity: 0,
        y: 16,
      }}
      animate={{
        opacity: 1,
        y: 0,
      }}
      transition={{
        duration: 0.45,
        delay: 0.2,
      }}
      className={`${CARD} p-5 sm:p-6 xl:max-h-[calc(100vh-7.5rem)] xl:overflow-y-auto`}
    >

      <div className="flex items-start gap-3">
        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-blue-500 to-violet-600 text-white">
          <Building2 className="h-5 w-5" />
        </span>

        <div className="min-w-0">
          <h2 className="text-lg font-bold text-slate-900">
            Company Opportunities
          </h2>

          <p className="text-sm text-slate-500">
            Companies matched with your resume skills.
          </p>
        </div>
      </div>

      <div className="mt-5 grid gap-3 sm:grid-cols-2 xl:grid-cols-1">

        {loading &&
          [0, 1, 2, 3].map(
            (i) => (
              <div
                key={i}
                className="h-40 animate-pulse rounded-2xl bg-indigo-50/70"
              />
            ),
          )}

        {!loading &&
          opportunities.length ===
            0 && (
            <div className="rounded-2xl border border-dashed border-indigo-200 bg-indigo-50/40 p-6 text-center">
              <Building2 className="mx-auto h-8 w-8 text-indigo-400" />

              <p className="mt-3 text-sm font-semibold text-slate-700">
                No matching companies found
              </p>

              <p className="mt-1 text-xs text-slate-500">
                Add more relevant skills to your resume to discover more opportunities.
              </p>
            </div>
          )}

        {!loading &&
          opportunities.map(
            (opp) => {
              const score =
                opp.matchPercentage;

              const theme =
                score >= 90
                  ? {
                      card: 'border-emerald-200 bg-gradient-to-br from-emerald-50 via-white to-green-50',
                      logo: 'bg-emerald-100 text-emerald-700',
                      badge: 'bg-emerald-100 text-emerald-700 border-emerald-200',
                      bar: 'bg-gradient-to-r from-emerald-400 to-green-500',
                      text: 'text-emerald-700',
                    }
                  : score >= 75
                    ? {
                        card: 'border-blue-200 bg-gradient-to-br from-blue-50 via-white to-indigo-50',
                        logo: 'bg-blue-100 text-blue-700',
                        badge: 'bg-blue-100 text-blue-700 border-blue-200',
                        bar: 'bg-gradient-to-r from-blue-400 to-indigo-500',
                        text: 'text-blue-700',
                      }
                    : score >= 60
                      ? {
                          card: 'border-violet-200 bg-gradient-to-br from-violet-50 via-white to-purple-50',
                          logo: 'bg-violet-100 text-violet-700',
                          badge: 'bg-violet-100 text-violet-700 border-violet-200',
                          bar: 'bg-gradient-to-r from-violet-400 to-purple-500',
                          text: 'text-violet-700',
                        }
                      : {
                          card: 'border-amber-200 bg-gradient-to-br from-amber-50 via-white to-orange-50',
                          logo: 'bg-amber-100 text-amber-700',
                          badge: 'bg-amber-100 text-amber-700 border-amber-200',
                          bar: 'bg-gradient-to-r from-amber-400 to-orange-500',
                          text: 'text-amber-700',
                        };

              return (
                <motion.div
                  key={opp.id}
                  initial={{
                    opacity: 0,
                    y: 12,
                  }}
                  animate={{
                    opacity: 1,
                    y: 0,
                  }}
                  transition={{
                    duration: 0.35,
                  }}
                  whileHover={{
                    y: -3,
                  }}
                  className={`group relative overflow-hidden rounded-2xl border p-4 shadow-sm transition-all hover:shadow-lg ${theme.card}`}
                >

                  <div className="pointer-events-none absolute -right-10 -top-10 h-24 w-24 rounded-full bg-white/70 blur-2xl" />

                  <div className="relative flex items-center gap-3">

                    <div
                      className={`flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-xl shadow-sm ${theme.logo}`}
                    >
                      <CompanyLogo
                        company={
                          opp.company
                        }
                      />
                    </div>

                    <div className="min-w-0 flex-1">

                      <div className="flex items-start justify-between gap-2">

                        <div className="min-w-0">
                          <p
                            className="truncate text-sm font-extrabold text-slate-900"
                            title={
                              opp.company
                            }
                          >
                            {opp.company}
                          </p>

                          <p
                            className="mt-0.5 truncate text-sm text-slate-600"
                            title={
                              opp.role
                            }
                          >
                            {opp.role}
                          </p>
                        </div>

                        <span
                          className={`shrink-0 rounded-full border px-2 py-1 text-[11px] font-extrabold ${theme.badge}`}
                        >
                          {score}%
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="relative mt-3 flex items-center gap-1.5 text-xs text-slate-500">
                    <MapPin className="h-3.5 w-3.5 shrink-0" />

                    <span className="truncate">
                      {opp.location}
                    </span>
                  </div>

                  <div className="relative mt-3">
                    <div className="mb-1.5 flex items-center justify-between">
                      <span className="text-[11px] font-semibold text-slate-500">
                        Resume Match
                      </span>

                      <span
                        className={`text-xs font-extrabold ${theme.text}`}
                      >
                        {score}% match
                      </span>
                    </div>

                    <div className="h-2 overflow-hidden rounded-full bg-slate-200/80">
                      <motion.div
                        initial={{
                          width: 0,
                        }}
                        animate={{
                          width: `${score}%`,
                        }}
                        transition={{
                          duration: 0.8,
                          ease: 'easeOut',
                        }}
                        className={`h-full rounded-full ${theme.bar}`}
                      />
                    </div>
                  </div>

                  {opp.matchedSkills.length >
                    0 && (
                    <div className="relative mt-3">
                      <p className="mb-2 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                        Matched Skills
                      </p>

                      <div className="flex flex-wrap gap-1.5">
                        {opp.matchedSkills
                          .slice(0, 4)
                          .map(
                            (
                              skill,
                            ) => (
                              <span
                                key={
                                  skill
                                }
                                className={`rounded-lg border px-2 py-1 text-[10px] font-semibold ${theme.badge}`}
                              >
                                ✓ {skill}
                              </span>
                            ),
                          )}
                      </div>
                    </div>
                  )}

                  <button
                    type="button"
                    onClick={() =>
                      onView(opp)
                    }
                    className={`relative mt-3 flex w-full items-center justify-center gap-2 rounded-xl border bg-white/80 px-4 py-2.5 text-sm font-bold ${theme.text} ${theme.badge} transition-all hover:bg-white hover:shadow-md`}
                  >
                    View Opportunity

                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </button>
                </motion.div>
              );
            },
          )}
      </div>

      <AnimatePresence>
        {notice && (
          <motion.p
            initial={{
              opacity: 0,
              y: 6,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            exit={{
              opacity: 0,
            }}
            role="status"
            className="mt-4 rounded-2xl bg-indigo-50 px-4 py-3 text-sm text-indigo-700"
          >
            {notice}
          </motion.p>
        )}
      </AnimatePresence>

      <div className="mt-4 flex items-start gap-3 rounded-2xl bg-slate-50 p-4 text-xs leading-relaxed text-slate-500">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" />

        <p>
          These companies are matched using the skills detected from your resume and the requirements stored in the company database.
        </p>
      </div>
    </motion.section>
  );
}