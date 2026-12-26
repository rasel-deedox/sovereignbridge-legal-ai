import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Globe2, FileCheck2, AlertTriangle, Lock } from 'lucide-react';
import { useApp } from '../context/AppContext';
import type { RoleType } from '../types';

const ROUTES = [
  { path: '/app', label: '/app' },
  { path: '/features', label: '/features' },
  { path: '/demo-user', label: '/demo-user' },
  { path: '/demo-admin', label: '/demo-admin' },
  { path: '/admin', label: '/admin' },
  { path: '/data', label: '/data' },
  { path: '/security', label: '/security' },
  { path: '/architecture', label: '/architecture' },
  { path: '/presentation', label: '/presentation' },
  { path: '/pitchdeck', label: '/pitchdeck' },
  { path: '/audit', label: '/audit' },
];

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { pathname } = useLocation();
  const { role, setRole, approvals } = useApp();
  const pendingCount = approvals.filter((a) => a.status === 'PENDING').length;
  const isVaultMode = pathname === '/security' || pathname === '/audit';

  return (
    <div
      className={`min-h-screen flex flex-col transition-colors ${
        isVaultMode ? 'bg-[#0A0A0B] text-[#F5F4F0]' : 'text-[#111111]'
      }`}
    >
      {/* Persistent Top Header */}
      <header
        className={`sticky top-0 z-40 border-b backdrop-blur-xl ${
          isVaultMode
            ? 'bg-[#141416]/90 border-white/10'
            : 'bg-white/75 border-black/[0.06]'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 py-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <Link to="/app" className="flex items-center gap-2.5 font-semibold text-lg tracking-tight">
              <span className="w-8 h-8 rounded-full bg-[#111111] text-[#D9F93D] flex items-center justify-center">
                <Globe2 className="w-4 h-4" />
              </span>
              <span className={isVaultMode ? 'text-white' : 'text-[#111111]'}>
                SovereignBridge Legal AI
              </span>
            </Link>
            <span className="hidden sm:inline-flex items-center gap-1.5 text-xs px-3 py-1 rounded-full bg-[#D9F93D] text-[#111111] font-semibold">
              <Lock className="w-3 h-3" /> Public Demo • Zero Login Wall
            </span>
          </div>

          <div className="flex items-center gap-3">
            <Link
              to="/demo-admin"
              className="text-xs px-3 py-1.5 rounded-full bg-amber-500/15 text-amber-700 dark:text-amber-300 border border-amber-500/30 hover:bg-amber-500/25 flex items-center gap-1.5 font-medium"
            >
              <AlertTriangle className="w-3.5 h-3.5" />
              HITL Queue ({pendingCount})
            </Link>

            <div
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs ${
                isVaultMode
                  ? 'bg-white/10 border-white/15 text-white'
                  : 'bg-white/80 border-black/10 text-[#111111]'
              }`}
            >
              <span className="opacity-60">Role:</span>
              <select
                value={role}
                onChange={(e) => setRole(e.target.value as RoleType)}
                className="bg-transparent font-semibold focus:outline-none cursor-pointer"
              >
                <option value="Attorney" className="text-black">Attorney</option>
                <option value="Paralegal" className="text-black">Paralegal</option>
                <option value="Client" className="text-black">Client</option>
                <option value="Admin" className="text-black">Admin</option>
              </select>
            </div>
          </div>
        </div>

        {/* Persistent Evaluator Hub Bar */}
        <div
          className={`border-t ${
            isVaultMode ? 'border-white/10 bg-black/40' : 'border-black/[0.05] bg-[#F5F4F0]/80'
          }`}
        >
          <div className="max-w-7xl mx-auto px-4 py-2 flex items-center gap-1.5 overflow-x-auto">
            <span className="text-[11px] uppercase tracking-[0.12em] opacity-60 mr-2 shrink-0 font-semibold">
              Evaluator Hub:
            </span>
            {ROUTES.map((r) => {
              const active = pathname === r.path || (r.path === '/app' && pathname.startsWith('/app'));
              return (
                <Link
                  key={r.path}
                  to={r.path}
                  className={`px-3 py-1 rounded-full text-xs font-mono shrink-0 transition-all ${
                    active
                      ? isVaultMode
                        ? 'bg-white text-[#111111] font-semibold'
                        : 'bg-[#111111] text-white font-semibold'
                      : isVaultMode
                      ? 'bg-white/10 text-white/80 hover:bg-white/20'
                      : 'bg-white/80 text-[#111111]/75 border border-black/[0.07] hover:bg-white'
                  }`}
                >
                  {r.label}
                </Link>
              );
            })}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main
        className={`flex-1 max-w-7xl w-full mx-auto px-4 py-6 ${
          isVaultMode
            ? ''
            : '[&_h1]:text-[#111111] [&_h2]:text-[#111111] [&_h3]:text-[#111111] [&_.bg-slate-900]:bg-white [&_.bg-slate-900]:rounded-[28px] [&_.bg-slate-900]:border-black/[0.07] [&_.bg-slate-900]:shadow-sm [&_.bg-slate-900]:text-[#111111] [&_.bg-slate-950]:bg-[#F5F4F0] [&_.text-white]:text-[#111111] [&_.text-slate-300]:text-[#111111]/80 [&_.text-slate-400]:text-[#111111]/55 [&_.text-sky-400]:text-[#3D4F1B] [&_.text-sky-300]:text-[#111111] [&_.text-emerald-300]:text-[#1F9D6B] [&_.text-emerald-200]:text-[#111111] [&_.text-amber-300]:text-[#8C6849] [&_.border-slate-800]:border-black/[0.07] [&_.divide-slate-800]:divide-black/[0.06]'
        }`}
      >
        {children}
      </main>

      {/* Footer */}
      <footer
        className={`border-t py-4 text-xs ${
          isVaultMode
            ? 'border-white/10 bg-[#0A0A0B] text-white/60'
            : 'border-black/[0.06] bg-white/60 text-[#111111]/60'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 flex flex-wrap justify-between gap-2">
          <div className="flex items-center gap-2">
            <FileCheck2 className="w-4 h-4 text-[#1F9D6B]" />
            <span>SovereignBridge Legal AI • AI Immigration Case Workflow System • Synthetic Demo Data Only</span>
          </div>
          <span>Workflow Copilot (Not Licensed Legal Counsel) • US-East Primary Residency</span>
        </div>
      </footer>
    </div>
  );
};
