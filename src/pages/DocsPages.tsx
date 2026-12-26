import React from 'react';
import { FIVE_YEAR_PROJECTIONS } from '../data/seedData';

export const ArchitecturePage: React.FC = () => {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">System Architecture &amp; 4-Agent Harness (/architecture)</h1>
        <p className="text-sm text-slate-400">Bounded agent topology, INA Knowledge Retrieval, Fail-Closed Guardrails, and Audit Layer</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { name: 'Agent A: Intake & OCR', tools: 'Read-only Exhibit Store + Date Comparator', limit: 'Cannot overwrite verified case dates' },
          { name: 'Agent B: Deadline & Form', tools: 'INA Rule Retriever + USCIS Draft Mapper', limit: 'Max 3 schema-repair retries' },
          { name: 'Agent C: Interview & Comms', tools: 'Mock Officer + Multilingual Translator', limit: 'Requires attorney click to send' },
          { name: 'Agent D: Privacy Guardrail', tools: 'PII Regex Stripper + Confidence Gate', limit: 'Fail-closed < 85% -> /demo-admin' },
        ].map((a) => (
          <div key={a.name} className="bg-slate-900 border border-slate-800 rounded-xl p-4 space-y-2">
            <div className="font-semibold text-sky-400 text-sm">{a.name}</div>
            <div className="text-xs text-slate-300"><strong>Tools:</strong> {a.tools}</div>
            <div className="text-xs text-amber-300"><strong>Limit:</strong> {a.limit}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

export const PresentationPage: React.FC = () => {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Product Keynote &amp; Walkthrough (/presentation)</h1>
        <p className="text-sm text-slate-400">SovereignBridge Legal AI — Built for Immigration Attorneys &amp; Multilingual Clients</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-2">
          <div className="text-xs font-mono text-sky-400">SLIDE 1: THE PROBLEM</div>
          <h3 className="font-bold text-white">16 Hours of Manual Re-Keying &amp; 18% RFE Risk</h3>
          <p className="text-xs text-slate-300">NYC solo attorneys spend 14–20 hours per case translating exhibits and checking 1-year asylum bars. One missed date costs US$2,500–$4,500 in rework.</p>
        </div>
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-2">
          <div className="text-xs font-mono text-emerald-400">SLIDE 2: THE SOLUTION</div>
          <h3 className="font-bold text-white">4 Bounded AI Agents + Mandatory Attorney HITL</h3>
          <p className="text-xs text-slate-300">Automates OCR, INA rule citation, I-589/I-765 drafts, and Bangla/Spanish/Arabic client updates in under 45 minutes while failing closed on conflicts.</p>
        </div>
      </div>
    </div>
  );
};

export const PitchDeckPage: React.FC = () => {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Investor &amp; Scale Pitch Deck (/pitchdeck)</h1>
        <p className="text-sm text-slate-400">5-Year Path to US$100M (All business figures clearly labeled as Projection)</p>
      </div>

      <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-4">
        <h2 className="font-semibold text-white">5-Year Revenue Model (Projection — Verified Arithmetic)</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left">
            <thead className="text-slate-400 uppercase border-b border-slate-800">
              <tr>
                <th className="py-2 pr-3">Period</th>
                <th className="py-2 pr-3">Law Firms</th>
                <th className="py-2 pr-3">Solo Consultants</th>
                <th className="py-2 pr-3">Enterprise / NGO</th>
                <th className="py-2">Total (Projection)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {FIVE_YEAR_PROJECTIONS.map((row) => (
                <tr key={row.year}>
                  <td className="py-2.5 pr-3 font-semibold text-sky-400">{row.year}</td>
                  <td className="py-2.5 pr-3 text-slate-300">{row.firms}</td>
                  <td className="py-2.5 pr-3 text-slate-300">{row.solo}</td>
                  <td className="py-2.5 pr-3 text-slate-300">{row.enterprise}</td>
                  <td className="py-2.5 font-bold text-emerald-300">{row.total}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-3">
        <h2 className="font-semibold text-white">Local → National → Global Expansion Roadmap</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
          <div className="p-3.5 rounded-lg bg-slate-950 border border-slate-800">
            <div className="font-bold text-sky-400 mb-1">1. Local (New York City)</div>
            <p className="text-slate-300">Queens &amp; Brooklyn immigration firms. Spanish/Bangla/Arabic UI + offline-ready mobile checklists.</p>
          </div>
          <div className="p-3.5 rounded-lg bg-slate-950 border border-slate-800">
            <div className="font-bold text-emerald-400 mb-1">2. National (All 50 US States)</div>
            <p className="text-slate-300">CA, TX, FL, IL expansion with IOLTA trust billing, EOIR court sync, and state bar compliance.</p>
          </div>
          <div className="p-3.5 rounded-lg bg-slate-950 border border-slate-800">
            <div className="font-bold text-amber-300 mb-1">3. Global (Canada, UK, Germany)</div>
            <p className="text-slate-300">
              • Canada (EN/FR, CAD, IRPA/IRCC, ca-central-1)<br />
              • UK (EN, GBP, UKVI/UK GDPR, eu-west-2)<br />
              • Germany (DE/EN, EUR, AufenthG/EU GDPR, eu-central-1)
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
