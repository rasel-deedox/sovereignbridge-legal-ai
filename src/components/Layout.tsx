import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Shield, Scale, FileCheck2, AlertTriangle, Lock } from 'lucide-react';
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

  return (
    <div className="min-h-screen bg-[#0B1120] text-slate-100 flex flex-col">
      {/* Persistent Top Header */}
      <header className="border-b border-slate-800 bg-slate-900/95 backdrop-blur sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 py-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <Link to="/app" className="flex items-center gap-2 text-sky-400 font-bold text-lg tracking-tight">
              <Scale className="w-6 h-6 text-emerald-400" />
              <span>SovereignBridge Legal AI</span>
            </Link>
            <span className="hidden sm:inline-flex items-center gap-1 text-xs px-2.5 py-0.5 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
              <Lock className="w-3 h-3" /> Public Demo • Zero Login Wall
            </span>
          </div>

          <div className="flex items-center gap-3">
            <Link
              to="/demo-admin"
              className="text-xs px-2.5 py-1.5 rounded-md bg-amber-500/15 text-amber-300 border border-amber-500/30 hover:bg-amber-500/25 flex items-center gap-1.5"
            >
              <AlertTriangle className="w-3.5 h-3.5" />
              HITL Queue ({pendingCount})
            </Link>

            <div className="flex items-center gap-1.5 bg-slate-800 px-2.5 py-1 rounded-md border border-slate-700">
              <span className="text-xs text-slate-400">Role:</span>
              <select
                value={role}
                onChange={(e) => setRole(e.target.value as RoleType)}
                className="bg-transparent text-xs font-medium text-sky-300 focus:outline-none"
              >
                <option value="Attorney" className="bg-slate-900">Attorney</option>
                <option value="Paralegal" className="bg-slate-900">Paralegal</option>
                <option value="Client" className="bg-slate-900">Client</option>
                <option value="Admin" className="bg-slate-900">Admin</option>
              </select>
            </div>
          </div>
        </div>

        {/* Persistent Evaluator & Workspace Route Switcher */}
        <div className="border-t border-slate-800/80 bg-slate-950/70">
          <div className="max-w-7xl mx-auto px-4 py-2 flex items-center gap-1.5 overflow-x-auto">
            <span className="text-[11px] uppercase tracking-wider text-slate-400 mr-2 shrink-0 flex items-center gap-1">
              <Shield className="w-3.5 h-3.5 text-sky-400" /> Evaluator Hub:
            </span>
            {ROUTES.map((r) => {
              const active = pathname === r.path || (r.path === '/app' && pathname.startsWith('/app'));
              return (
                <Link
                  key={r.path}
                  to={r.path}
                  className={`px-2.5 py-1 rounded text-xs font-mono shrink-0 transition-colors ${
                    active
                      ? 'bg-sky-500 text-slate-950 font-semibold'
                      : 'bg-slate-800/70 text-slate-300 hover:bg-slate-700'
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
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 py-6">{children}</main>

      {/* Footer */}
      <footer className="border-t border-slate-800 bg-slate-950 py-4 text-xs text-slate-400">
        <div className="max-w-7xl mx-auto px-4 flex flex-wrap justify-between gap-2">
          <div className="flex items-center gap-2">
            <FileCheck2 className="w-4 h-4 text-emerald-400" />
            <span>SovereignBridge Legal AI • AI Immigration Case Workflow System • Synthetic Demo Data Only</span>
          </div>
          <span>Workflow Copilot (Not Licensed Legal Counsel) • US-East Primary Residency</span>
        </div>
      </footer>
    </div>
  );
};
