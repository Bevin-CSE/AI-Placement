'use client';

import { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useRouter } from 'next/navigation';
import {
 Home,
 FileText,
 Compass,
 BookOpen,
 Briefcase,
 MessageSquare,
 Target,
 Settings,
 LogOut,
 Search,
 Bell,
 ChevronDown,
 Menu,
 X,
 ArrowRight,
 ArrowUpRight,
 CheckCircle2,
 Circle,
 Sparkles,
 Flag,
 type LucideIcon,
} from 'lucide-react';

/* ------------------------------------------------------------------ */
/* Types */
/* ------------------------------------------------------------------ */

interface DashboardUser {
 name: string;
 course: string;
 avatarInitial: string;
}

interface SkillScore {
 label: string;
 value: number;
}

interface PlacementReadiness {
 overallScore: number;
 skills: SkillScore[];
 message: string;
}

interface QuickAction {
 id: string;
 title: string;
 description: string;
 icon: LucideIcon;
 accent: {
 bg: string;
 text: string;
 ring: string;
 };
}

interface UpcomingTask {
 id: string;
 title: string;
 description: string;
 done: boolean;
}

type ProgressStatus = 'completed' | 'in-progress' | 'pending';

interface CareerProgressStep {
 id: string;
 order: string;
 title: string;
 status: ProgressStatus;
}

interface NavItem {
 id: string;
 label: string;
 icon: LucideIcon;
}

/* ------------------------------------------------------------------ */
/* Placeholder data */
/* TODO: Connect to FastAPI dashboard API */
/* Replace every constant below with data fetched from the backend */
/* (e.g. GET /api/dashboard) once authentication + API are wired up. */
/* ------------------------------------------------------------------ */


const quickActions: QuickAction[] = [
 {
 id: 'resume',
 title: 'Analyze My Resume',
 description: 'Get detailed insights and improvement suggestions.',
 icon: FileText,
 accent: { bg: 'bg-violet-50', text: 'text-violet-600', ring: 'ring-violet-100' },
 },
 {
 id: 'mock-interview',
 title: 'Practice Mock Interviews',
 description: 'Improve with AI-powered interview sessions.',
 icon: MessageSquare,
 accent: { bg: 'bg-rose-50', text: 'text-rose-600', ring: 'ring-rose-100' },
 },
];

const upcomingTasks: UpcomingTask[] = [
 {
 id: 'upload-resume',
 title: 'Upload your resume',
 description: 'Get a detailed analysis',
 done: false,
 },
 {
 id: 'skill-assessment',
 title: 'Complete skill assessment',
 description: 'Know your strengths & gaps',
 done: false,
 },
 {
 id: 'mock-interview-task',
 title: 'Attend mock interview',
 description: 'Improve your communication',
 done: false,
 },
 {
 id: 'learning-plan',
 title: 'Update your learning plan',
 description: 'Stay on track for your goals',
 done: false,
 },
];

const careerProgress: CareerProgressStep[] = [
 { id: 'profile', order: '01', title: 'Profile Created', status: 'completed' },
 { id: 'resume', order: '02', title: 'Resume Analyzed', status: 'completed' },
 { id: 'career-path', order: '03', title: 'Career Path Found', status: 'in-progress' },
 { id: 'learning-plan', order: '04', title: 'Learning Plan', status: 'pending' },
 { id: 'placement-ready', order: '05', title: 'Placement Ready', status: 'pending' },
];

const primaryNavItems: NavItem[] = [
 { id: 'home', label: 'Home', icon: Home },
 { id: 'resume-analysis', label: 'Resume Analysis', icon: FileText },
 { id: 'mock-interviews', label: 'Mock Interviews', icon: MessageSquare },
];

const journeySteps = [
 { id: 'analyze', title: 'Analyze', subtitle: 'Your Profile', icon: FileText },
 { id: 'guidance', title: 'Get Guidance', subtitle: 'For Your Career', icon: Compass },
 { id: 'build', title: 'Build Skills', subtitle: 'With a Roadmap', icon: BookOpen },
 { id: 'land', title: 'Land Your Job', subtitle: 'With Confidence', icon: Briefcase },
];

const floatingBadges = [
 { id: 'skills', label: 'Better Skills', top: '8%', left: '6%', delay: 0 },
 { id: 'opportunities', label: 'Better Opportunities', top: '28%', left: '58%', delay: 0.4 },
 { id: 'future', label: 'Your Future', top: '62%', left: '12%', delay: 0.8 },
];

/* ------------------------------------------------------------------ */
/* Small shared UI helpers */
/* ------------------------------------------------------------------ */

function SkillBar({ label, value, index }: { label: string; value: number; index: number }) {
 return (
 <div className="w-full">
 <div className="mb-1.5 flex items-center justify-between text-xs">
 <span className="text-slate-500">{label}</span>
 <span className="font-medium text-slate-700">{value}%</span>
 </div>
 <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
 <motion.div
 className="h-full rounded-full bg-gradient-to-r from-violet-500 to-blue-500"
 initial={{ width: 0 }}
 animate={{ width: `${value}%` }}
 transition={{ duration: 0.9, ease: 'easeOut', delay: 0.15 * index }}
 />
 </div>
 </div>
 );
}

function StatusDot({ status }: { status: ProgressStatus }) {
 if (status === 'completed') {
 return (
 <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-violet-600 to-blue-600 text-white shadow-sm shadow-violet-200">
 <CheckCircle2 className="h-[18px] w-[18px]" strokeWidth={2.5} />
 </div>
 );
 }
 if (status === 'in-progress') {
 return (
 <div className="relative flex h-9 w-9 items-center justify-center rounded-full border-2 border-violet-500 bg-white">
 <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-violet-400 opacity-20" />
 <span className="h-2.5 w-2.5 rounded-full bg-violet-500" />
 </div>
 );
 }
 return (
 <div className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-slate-200 bg-white text-slate-300">
 <Circle className="h-3.5 w-3.5" fill="currentColor" strokeWidth={0} />
 </div>
 );
}

/* ------------------------------------------------------------------ */
/* Page */
/* ------------------------------------------------------------------ */

export default function DashboardPage() {
 const router = useRouter();
 const [sidebarOpen, setSidebarOpen] = useState(false);
 const [activeNav, setActiveNav] = useState('home');

 const [currentUser, setCurrentUser] = useState({
 name: '',
 course: '',
 avatarInitial: '',
 });

useEffect(() => {
 const storedUser = localStorage.getItem('user');

 if (storedUser) {
 const user = JSON.parse(storedUser);

 setCurrentUser({
 name: `${user.first_name} ${user.last_name}`,
 course: user.course || 'UG · CSE',
 avatarInitial:
 user.first_name?.charAt(0).toUpperCase() || 'S',
 });
 }
}, []);

 const firstName =
 currentUser.name?.split(' ')[0] || 'Student';

 return (
 <div className="min-h-screen bg-[#F7F8FC] text-slate-900">
 {/* ---------------------------------------------------------- */}
 {/* Header */}
 {/* ---------------------------------------------------------- */}
 <motion.header
 initial={{ y: -16, opacity: 0 }}
 animate={{ y: 0, opacity: 1 }}
 transition={{ duration: 0.5, ease: 'easeOut' }}
 className="sticky top-0 z-40 border-b border-slate-100 bg-white/90 backdrop-blur-md"
 >
 <div className="flex h-16 items-center gap-3 px-4 sm:px-6">
 <button
 type="button"
 aria-label="Open navigation menu"
 onClick={() => setSidebarOpen(true)}
 className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-slate-500 hover:bg-slate-50 lg:hidden"
 >
 <Menu className="h-5 w-5" />
 </button>

 <div className="flex shrink-0 items-center gap-2.5">
 <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-violet-600 to-blue-500 text-sm font-bold text-white shadow-md shadow-violet-200">
 AP
 </div>
 <div className="hidden leading-tight sm:block">
 <p className="text-sm font-semibold text-slate-800">AI Placement</p>
 <p className="text-[11px] text-slate-400">AI Career &amp; Placement Mentor</p>
 </div>
 </div>

 <div className="mx-auto hidden max-w-xl flex-1 md:block">
 <label htmlFor="dashboard-search" className="sr-only">
 Search for careers, colleges, skills
 </label>
 <div className="relative">
 <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
 <input
 id="dashboard-search"
 type="search"
 placeholder="Search for careers, colleges, skills..."
 className="w-full rounded-full border border-slate-100 bg-slate-50 py-2.5 pl-11 pr-4 text-sm text-slate-700 placeholder:text-slate-400 outline-none transition focus:border-violet-200 focus:bg-white focus:ring-4 focus:ring-violet-100"
 />
 </div>
 </div>

 <div className="ml-auto flex items-center gap-2 sm:gap-4">
 <button
 type="button"
 aria-label="Search"
 className="flex h-10 w-10 items-center justify-center rounded-xl text-slate-500 hover:bg-slate-50 md:hidden"
 >
 <Search className="h-5 w-5" />
 </button>

 <button
 type="button"
 aria-label="Notifications"
 className="relative flex h-10 w-10 items-center justify-center rounded-xl text-slate-500 hover:bg-slate-50"
 >
 <Bell className="h-5 w-5" />
 <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-rose-500 ring-2 ring-white" />
 </button>

 <button
 type="button"
 className="flex items-center gap-2 rounded-xl py-1.5 pl-1.5 pr-2 hover:bg-slate-50"
 >
 <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-violet-500 text-sm font-semibold text-white">
 {currentUser.avatarInitial}
 </div>
 <div className="hidden text-left leading-tight sm:block">
 <p className="text-sm font-medium text-slate-800">{currentUser.name}</p>
 <p className="text-[11px] text-slate-400">{currentUser.course}</p>
 </div>
 <ChevronDown className="hidden h-4 w-4 text-slate-400 sm:block" />
 </button>
 </div>
 </div>
 </motion.header>

 <div className="mx-auto flex max-w-[1400px]">
 {/* -------------------------------------------------------- */}
 {/* Sidebar - desktop */}
 {/* -------------------------------------------------------- */}
 <motion.aside
 initial={{ x: -16, opacity: 0 }}
 animate={{ x: 0, opacity: 1 }}
 transition={{ duration: 0.5, ease: 'easeOut', delay: 0.05 }}
 className="sticky top-16 hidden h-[calc(100vh-4rem)] w-[260px] shrink-0 flex-col justify-between border-r border-slate-100 bg-white px-4 py-6 lg:flex"
 >
 <nav aria-label="Primary" className="flex flex-col gap-1">
 {primaryNavItems.map((item) => {
 const Icon = item.icon;
 const isActive = activeNav === item.id;
 return (
 <button
 key={item.id}
 type="button"
 onClick={() => {
 setActiveNav(item.id);
 if (item.id === 'home') {
 router.push('/dashboard');
 } else if (item.id === 'resume-analysis') {
 router.push('/resumeanalysis');
 } else if (item.id === 'mock-interviews') {
 router.push('/mock-interviews');
 }
 }}
 aria-current={isActive ? 'page' : undefined}
 className={`group relative flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm transition-colors ${
 isActive
 ? 'text-violet-700'
 : 'text-slate-500 hover:bg-slate-50 hover:text-slate-800'
 }`}
 >
 {isActive && (
 <motion.span
 layoutId="active-nav-bg"
 className="absolute inset-0 rounded-xl bg-gradient-to-r from-violet-50 to-blue-50"
 transition={{ type: 'spring', stiffness: 350, damping: 30 }}
 />
 )}
 <Icon className="relative z-10 h-[18px] w-[18px]" />
 <span className="relative z-10 font-medium">{item.label}</span>
 </button>
 );
 })}

 <div className="my-3 border-t border-slate-100" />

 <button
 type="button"
 className="flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm text-slate-500 transition-colors hover:bg-slate-50 hover:text-slate-800"
 >
 <Settings className="h-[18px] w-[18px]" />
 <span className="font-medium">Settings</span>
 </button>
 <button
 type="button"
 className="flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm text-slate-500 transition-colors hover:bg-slate-50 hover:text-rose-600"
 >
 <LogOut className="h-[18px] w-[18px]" />
 <span className="font-medium">Log Out</span>
 </button>
 </nav>

 <div className="rounded-2xl bg-gradient-to-br from-violet-100 via-violet-50 to-blue-50 p-4">
 <p className="text-sm font-medium leading-snug text-slate-700">
 Small steps every day create big career dreams.
 </p>
 <p className="mt-2 text-xs font-medium text-violet-600">You got this!</p>
 </div>
 </motion.aside>

 {/* -------------------------------------------------------- */}
 {/* Sidebar - mobile drawer */}
 {/* -------------------------------------------------------- */}
 <AnimatePresence>
 {sidebarOpen && (
 <>
 <motion.div
 initial={{ opacity: 0 }}
 animate={{ opacity: 1 }}
 exit={{ opacity: 0 }}
 onClick={() => setSidebarOpen(false)}
 className="fixed inset-0 z-50 bg-slate-900/40 lg:hidden"
 aria-hidden="true"
 />
 <motion.aside
 initial={{ x: '-100%' }}
 animate={{ x: 0 }}
 exit={{ x: '-100%' }}
 transition={{ type: 'tween', duration: 0.28, ease: 'easeOut' }}
 className="fixed inset-y-0 left-0 z-50 flex w-[82%] max-w-[300px] flex-col justify-between bg-white px-4 py-6 shadow-2xl lg:hidden"
 role="dialog"
 aria-modal="true"
 aria-label="Navigation menu"
 >
 <div>
 <div className="mb-6 flex items-center justify-between px-1">
 <div className="flex items-center gap-2.5">
 <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-violet-600 to-blue-500 text-xs font-bold text-white">
 AP
 </div>
 <p className="text-sm font-semibold text-slate-800">AI Placement</p>
 </div>
 <button
 type="button"
 aria-label="Close navigation menu"
 onClick={() => setSidebarOpen(false)}
 className="flex h-9 w-9 items-center justify-center rounded-xl text-slate-500 hover:bg-slate-50"
 >
 <X className="h-5 w-5" />
 </button>
 </div>

 <nav aria-label="Primary mobile" className="flex flex-col gap-1">
 {primaryNavItems.map((item) => {
 const Icon = item.icon;
 const isActive = activeNav === item.id;
 return (
 <button
 key={item.id}
 type="button"
 onClick={() => {
 setActiveNav(item.id);
 if (item.id === 'home') {
 router.push('/dashboard');
 } else if (item.id === 'resume-analysis') {
 router.push('/resumeanalysis');
 } else if (item.id === 'mock-interviews') {
 router.push('/mock-interviews');
 }
 }}
 aria-current={isActive ? 'page' : undefined}
 className={`flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm transition-colors ${
 isActive
 ? 'bg-gradient-to-r from-violet-50 to-blue-50 text-violet-700'
 : 'text-slate-500 hover:bg-slate-50 hover:text-slate-800'
 }`}
 >
 <Icon className="h-[18px] w-[18px]" />
 <span className="font-medium">{item.label}</span>
 </button>
 );
 })}
 <div className="my-3 border-t border-slate-100" />
 <button
 type="button"
 className="flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm text-slate-500 hover:bg-slate-50 hover:text-slate-800"
 >
 <Settings className="h-[18px] w-[18px]" />
 <span className="font-medium">Settings</span>
 </button>
 <button
 type="button"
 className="flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm text-slate-500 hover:bg-slate-50 hover:text-rose-600"
 >
 <LogOut className="h-[18px] w-[18px]" />
 <span className="font-medium">Log Out</span>
 </button>
 </nav>
 </div>

 <div className="rounded-2xl bg-gradient-to-br from-violet-100 via-violet-50 to-blue-50 p-4">
 <p className="text-sm font-medium leading-snug text-slate-700">
 Small steps every day create big career dreams.
 </p>
 <p className="mt-2 text-xs font-medium text-violet-600">You got this!</p>
 </div>
 </motion.aside>
 </>
 )}
 </AnimatePresence>

 {/* -------------------------------------------------------- */}
 {/* Main content */}
 {/* -------------------------------------------------------- */}
 <main className="w-full min-w-0 flex-1 px-4 py-6 sm:px-6 lg:px-8">
 {/* Hero + Readiness row */}
 <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
 {/* Hero */}
 <motion.section
 initial={{ y: 20, opacity: 0 }}
 animate={{ y: 0, opacity: 1 }}
 transition={{ duration: 0.55, ease: 'easeOut', delay: 0.1 }}
 className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#1B1140] via-[#2A1B63] to-[#392A82] p-6 sm:p-8 lg:col-span-2"
 >
 {/* decorative glow blobs */}
 <div className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-violet-500/30 blur-3xl" />
 <div className="pointer-events-none absolute bottom-0 right-10 h-40 w-40 rounded-full bg-blue-400/20 blur-3xl" />

 <div className="relative grid grid-cols-1 gap-8 md:grid-cols-2">
 <div>
 <p className="text-sm text-violet-200">Good Morning, {firstName} 👋</p>
 <h1 className="mt-3 text-3xl font-semibold leading-tight text-white sm:text-4xl">
 Your Career Journey
 <br />
 Starts Here
 </h1>
 <p className="mt-4 max-w-sm text-sm leading-relaxed text-violet-200">
 Get personalized guidance, build your skills, and become
 placement-ready with AI.
 </p>
 </div>

 {/* abstract road / journey illustration */}
 <div className="relative hidden h-56 md:block">
 <svg
 viewBox="0 0 300 220"
 className="absolute inset-0 h-full w-full"
 aria-hidden="true"
 >
 <defs>
 <linearGradient id="roadGlow" x1="0%" y1="100%" x2="100%" y2="0%">
 <stop offset="0%" stopColor="#A78BFA" stopOpacity="0.9" />
 <stop offset="100%" stopColor="#93C5FD" stopOpacity="0.9" />
 </linearGradient>
 </defs>
 <path
 d="M10 210 C 90 190, 70 140, 140 120 S 220 60, 290 20"
 fill="none"
 stroke="url(#roadGlow)"
 strokeWidth="4"
 strokeLinecap="round"
 strokeDasharray="1 10"
 />
 <path
 d="M10 210 C 90 190, 70 140, 140 120 S 220 60, 290 20"
 fill="none"
 stroke="url(#roadGlow)"
 strokeWidth="1"
 opacity="0.5"
 />
 <circle cx="290" cy="20" r="5" fill="#C4B5FD" />
 {/* skyline silhouette */}
 <g opacity="0.55" fill="#C7D2FE">
 <rect x="235" y="30" width="10" height="34" rx="1" />
 <rect x="248" y="18" width="12" height="46" rx="1" />
 <rect x="263" y="34" width="9" height="30" rx="1" />
 <rect x="220" y="42" width="10" height="22" rx="1" />
 </g>
 </svg>

 <Flag
 className="absolute h-4 w-4 text-violet-200"
 style={{ top: '4%', left: '92%' }}
 aria-hidden="true"
 />

 {floatingBadges.map((badge) => (
 <motion.span
 key={badge.id}
 className="absolute whitespace-nowrap rounded-full bg-white/10 px-3 py-1.5 text-[11px] font-medium text-white backdrop-blur-sm ring-1 ring-white/20"
 style={{ top: badge.top, left: badge.left }}
 animate={{ y: [0, -8, 0] }}
 transition={{
 duration: 3.4,
 repeat: Infinity,
 ease: 'easeInOut',
 delay: badge.delay,
 }}
 >
 {badge.label}
 </motion.span>
 ))}
 </div>
 </div>

 {/* mini journey steps */}
 <div className="relative mt-8 grid grid-cols-2 gap-4 border-t border-white/10 pt-6 sm:grid-cols-4">
 {journeySteps.map((step, index) => {
 const Icon = step.icon;
 return (
 <div key={step.id} className="flex items-center gap-2.5">
 <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/10 text-violet-100">
 <Icon className="h-4 w-4" />
 </div>
 <div className="leading-tight">
 <p className="text-xs font-semibold text-white">{step.title}</p>
 <p className="text-[11px] text-violet-200">{step.subtitle}</p>
 </div>
 </div>
 );
 })}
 </div>
 </motion.section>

 {/* Placement Focus */}
 <motion.section
 initial={{ y: 20, opacity: 0 }}
 animate={{ y: 0, opacity: 1 }}
 transition={{ duration: 0.55, ease: 'easeOut', delay: 0.18 }}
 className="rounded-3xl border border-slate-100 bg-white p-6 shadow-sm shadow-slate-100"
 >
 <div className="flex items-start justify-between">
 <div>
 <h2 className="text-sm font-semibold text-slate-800">
 Your Placement Focus
 </h2>
 <p className="mt-1 text-xs text-slate-400">
 Focus on these areas to improve.
 </p>
 </div>

 <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-violet-50">
 <Target className="h-4 w-4 text-violet-600" />
 </div>
 </div>

 <div className="mt-6 flex flex-col gap-5">
 {/* Resume */}
 <div>
 <div className="mb-1.5 flex items-center justify-between">
 <span className="text-xs text-slate-500">Resume</span>
 <span className="text-xs font-semibold text-slate-700">78%</span>
 </div>
 <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100">
 <motion.div
 className="h-full rounded-full bg-gradient-to-r from-violet-500 to-blue-500"
 initial={{ width: 0 }}
 animate={{ width: '78%' }}
 transition={{ duration: 0.9 }}
 />
 </div>
 </div>

 {/* Technical Skills */}
 <div>
 <div className="mb-1.5 flex items-center justify-between">
 <span className="text-xs text-slate-500">Technical Skills</span>
 <span className="text-xs font-semibold text-slate-700">75%</span>
 </div>
 <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100">
 <motion.div
 className="h-full rounded-full bg-gradient-to-r from-violet-500 to-blue-500"
 initial={{ width: 0 }}
 animate={{ width: '75%' }}
 transition={{ duration: 0.9, delay: 0.1 }}
 />
 </div>
 </div>

 {/* Interview */}
 <div>
 <div className="mb-1.5 flex items-center justify-between">
 <span className="text-xs text-slate-500">Interview</span>
 <span className="text-xs font-semibold text-slate-700">55%</span>
 </div>
 <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100">
 <motion.div
 className="h-full rounded-full bg-gradient-to-r from-violet-500 to-blue-500"
 initial={{ width: 0 }}
 animate={{ width: '55%' }}
 transition={{ duration: 0.9, delay: 0.2 }}
 />
 </div>
 </div>
 </div>

 <div className="mt-6 rounded-2xl bg-gradient-to-r from-violet-50 to-blue-50 p-4">
 <div className="flex items-start gap-3">
 <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-white shadow-sm">
 <MessageSquare className="h-4 w-4 text-violet-600" />
 </div>
 <div>
 <p className="text-xs font-semibold text-slate-700">
 Recommended next step
 </p>
 <p className="mt-1 text-xs leading-relaxed text-slate-500">
 Practice a mock interview to improve your interview confidence.
 </p>
 </div>
 </div>
 </div>
 </motion.section>
 </div>

 {/* Quick actions + upcoming tasks row */}
 <div className="mt-5 grid grid-cols-1 gap-5 lg:grid-cols-3">
 <motion.section
 initial={{ y: 20, opacity: 0 }}
 animate={{ y: 0, opacity: 1 }}
 transition={{ duration: 0.55, ease: 'easeOut', delay: 0.22 }}
 className="rounded-3xl border border-slate-100 bg-white p-6 shadow-sm shadow-slate-100 lg:col-span-2"
 >
 <div className="flex items-start justify-between">
 <div>
 <h2 className="text-sm font-semibold text-slate-800">Quick Actions</h2>
 <p className="mt-1 text-xs text-slate-400">
 Jump into what you want to work on.
 </p>
 </div>
 <button
 type="button"
 className="flex shrink-0 items-center gap-1 text-xs font-medium text-violet-600 hover:text-violet-700"
 >
 View All
 <ArrowRight className="h-3.5 w-3.5" />
 </button>
 </div>

 <div className="mt-5 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
 {quickActions.map((action) => {
 const Icon = action.icon;
 return (
 <motion.button
 key={action.id}
 type="button"
 whileHover={{ y: -3 }}
 transition={{ type: 'spring', stiffness: 300, damping: 20 }}
 className="group flex flex-col items-start rounded-2xl border border-slate-100 p-4 text-left transition-shadow hover:shadow-md hover:shadow-slate-100"
 >
 <div
 className={`flex h-10 w-10 items-center justify-center rounded-xl ${action.accent.bg} ${action.accent.text} ring-4 ${action.accent.ring}`}
 >
 <Icon className="h-5 w-5" />
 </div>
 <p className="mt-3 text-sm font-semibold text-slate-800">
 {action.title}
 </p>
 <p className="mt-1 text-xs leading-relaxed text-slate-400">
 {action.description}
 </p>
 <span className="mt-3 flex h-7 w-7 items-center justify-center rounded-full bg-slate-50 text-slate-400 transition-all group-hover:translate-x-0.5 group-hover:bg-violet-50 group-hover:text-violet-600">
 <ArrowUpRight className="h-3.5 w-3.5" />
 </span>
 </motion.button>
 );
 })}
 </div>
 </motion.section>

 <motion.section
 initial={{ y: 20, opacity: 0 }}
 animate={{ y: 0, opacity: 1 }}
 transition={{ duration: 0.55, ease: 'easeOut', delay: 0.28 }}
 className="rounded-3xl border border-slate-100 bg-white p-6 shadow-sm shadow-slate-100"
 >
 <div className="flex items-start justify-between">
 <h2 className="text-sm font-semibold text-slate-800">Upcoming Tasks</h2>
 <button
 type="button"
 className="flex shrink-0 items-center gap-1 text-xs font-medium text-violet-600 hover:text-violet-700"
 >
 View All
 <ArrowRight className="h-3.5 w-3.5" />
 </button>
 </div>

 <ul className="relative mt-5 flex flex-col gap-5">
 {upcomingTasks.map((task, index) => (
 <li key={task.id} className="relative flex gap-3">
 {index !== upcomingTasks.length - 1 && (
 <span
 className="absolute left-[9px] top-6 h-[calc(100%+4px)] w-px bg-slate-100"
 aria-hidden="true"
 />
 )}
 <Circle className="mt-0.5 h-[18px] w-[18px] shrink-0 text-violet-300" strokeWidth={2} />
 <div>
 <p className="text-sm font-medium text-slate-700">{task.title}</p>
 <p className="text-xs text-slate-400">{task.description}</p>
 </div>
 </li>
 ))}
 </ul>
 </motion.section>
 </div>

 {/* Career progress + motivational row */}
 <div className="mt-5 grid grid-cols-1 gap-5 lg:grid-cols-3">
 <motion.section
 initial={{ y: 20, opacity: 0 }}
 animate={{ y: 0, opacity: 1 }}
 transition={{ duration: 0.55, ease: 'easeOut', delay: 0.32 }}
 className="rounded-3xl border border-slate-100 bg-white p-6 shadow-sm shadow-slate-100 lg:col-span-2"
 >
 <h2 className="text-sm font-semibold text-slate-800">Your Career Progress</h2>
 <p className="mt-1 text-xs text-slate-400">
 Track your journey towards your dream placement.
 </p>

 <div className="mt-7 overflow-x-auto pb-1">
 <div className="flex min-w-[560px] items-start">
 {careerProgress.map((step, index) => (
 <div key={step.id} className="flex flex-1 items-start">
 <div className="flex flex-col items-center text-center">
 <StatusDot status={step.status} />
 <p className="mt-2 w-24 text-xs font-medium leading-tight text-slate-700">
 {step.title}
 </p>
 <p
 className={`mt-0.5 text-[11px] font-medium ${
 step.status === 'completed'
 ? 'text-violet-500'
 : step.status === 'in-progress'
 ? 'text-blue-500'
 : 'text-slate-300'
 }`}
 >
 {step.status === 'completed'
 ? 'Completed'
 : step.status === 'in-progress'
 ? 'In Progress'
 : 'Pending'}
 </p>
 </div>
 {index !== careerProgress.length - 1 && (
 <div
 className={`mt-[18px] h-px flex-1 ${
 step.status === 'completed' ? 'bg-violet-300' : 'bg-slate-100'
 }`}
 aria-hidden="true"
 />
 )}
 </div>
 ))}
 </div>
 </div>
 </motion.section>

 <motion.section
 initial={{ y: 20, opacity: 0 }}
 animate={{ y: 0, opacity: 1 }}
 transition={{ duration: 0.55, ease: 'easeOut', delay: 0.38 }}
 className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#241854] via-[#33206E] to-[#1B3A73] p-6"
 >
 <div className="pointer-events-none absolute -bottom-10 -right-6 h-40 w-40 rounded-full bg-blue-400/20 blur-3xl" />
 <div className="pointer-events-none absolute -top-8 left-0 h-28 w-28 rounded-full bg-violet-500/20 blur-3xl" />
 <Flag className="h-5 w-5 text-violet-200" />
 <p className="relative mt-4 text-lg font-medium leading-snug text-white">
 Discipline today builds the career you want tomorrow.
 </p>
 <p className="relative mt-4 text-xs text-violet-200">— AI Placement</p>
 </motion.section>
 </div>
 </main>
 </div>
 </div>
 );
}