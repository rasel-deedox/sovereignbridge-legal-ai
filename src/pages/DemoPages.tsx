import React, { useState } from 'react';
import { CheckCircle2, Play, ShieldAlert, Sliders } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const DemoUserPage: React.FC = () => {
  const [step, setStep] = useState<number>(0);
  const steps = [
    {
      title: 'Step 1: Multilingual Passport & I-94 Intake',
      detail: 'Amira Al-Mansoor (Syria) uploads her Form I-94 & Syrian Birth Certificate. Agent A extracts dates with 94% OCR confidence and generates a certified English translation under 8 CFR § 103.2(b)(3).',
    },
    {
      title: 'Step 2: Statutory Deadline & Multilingual Update',
      detail: 'Agent B cites Rule INA-208-1YR (46 days remaining to 1-year asylum bar) and Agent C sends an Arabic status update paired with English back-translation.',
    },
    {
      title: 'Step 3: Consular & Asylum Mock Interview',
      detail: 'Amira practices with the "Asylum Officer (Strict)" AI persona, receiving a 92% chronological consistency score and statutory follow-up coaching.',
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-white">Guided Client Demo (/demo-user)</h1>
          <p className="text-sm text-slate-400">One-click pre-authenticated Immigrant Client experience — Zero login wall</p>
        </div>
        <button
          onClick={() => setStep(1)}
          className="px-4 py-2 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-semibold text-sm flex items-center gap-2 cursor-pointer"
        >
          <Play className="w-4 h-4" /> Start Guided Tour
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {steps.map((s, idx) => {
          const num = idx + 1;
          const active = step >= num;
          return (
            <div
              key={num}
              onClick={() => setStep(num)}
              className={`p-5 rounded-xl border cursor-pointer transition ${
                active
                  ? 'bg-sky-500/10 border-sky-500'
                  : 'bg-slate-900 border-slate-800 hover:border-slate-700'
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-mono text-sky-400">TOUR STEP {num}</span>
                {active && <CheckCircle2 className="w-4 h-4 text-emerald-400" />}
              </div>
              <h3 className="font-semibold text-white mb-2">{s.title}</h3>
              <p className="text-xs text-slate-300 leading-relaxed">{s.detail}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export const DemoAdminPage: React.FC = () => {
  const { approvals, resolveApproval } = useApp();
  const [rationales, setRationales] = useState<Record<string, string>>({});
  const pending = approvals.filter((a) => a.status === 'PENDING');

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Attorney HITL Command Center (/demo-admin)</h1>
        <p className="text-sm text-slate-400">
          Human-in-the-Loop approval queue ({pending.length} pending). Conflicting dates and low-confidence OCR require attorney sign-off.
        </p>
      </div>

      <div className="space-y-4">
        {approvals.map((item) => (
          <div key={item.id} className="bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <ShieldAlert className="w-5 h-5 text-amber-400" />
                <span className="font-bold text-white">{item.client_name}</span>
                <span className="font-mono text-xs text-sky-400">({item.case_id} • {item.rule_id})</span>
              </div>
              <span
                className={`px-2.5 py-0.5 rounded text-xs font-semibold ${
                  item.status === 'PENDING'
                    ? 'bg-amber-500/20 text-amber-300'
                    : item.status === 'APPROVED'
                    ? 'bg-emerald-500/20 text-emerald-300'
                    : 'bg-rose-500/20 text-rose-300'
                }`}
              >
                {item.status} • AI Confidence: {item.ai_confidence}%
              </span>
            </div>
            <p className="text-sm text-slate-300">{item.summary}</p>

            {item.status === 'PENDING' ? (
              <div className="flex flex-wrap items-center gap-2 pt-2">
                <input
                  type="text"
                  placeholder="Enter attorney rationale (e.g., Verified CBP secondary inspection log)..."
                  value={rationales[item.id] || ''}
                  onChange={(e) => setRationales({ ...rationales, [item.id]: e.target.value })}
                  className="flex-1 min-w-[240px] bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-xs text-white"
                />
                <button
                  onClick={() => resolveApproval(item.id, 'APPROVED', rationales[item.id] || 'Attorney verified evidence')}
                  className="px-3.5 py-2 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-semibold text-xs cursor-pointer"
                >
                  Approve with Rationale
                </button>
                <button
                  onClick={() => resolveApproval(item.id, 'REJECTED', rationales[item.id] || 'Returned for client clarification')}
                  className="px-3.5 py-2 rounded-lg bg-rose-500/20 hover:bg-rose-500/30 text-rose-300 border border-rose-500/40 font-semibold text-xs cursor-pointer"
                >
                  Reject
                </button>
              </div>
            ) : (
              <div className="text-xs text-emerald-300">
                Resolved: {item.status} — Rationale: {item.rationale} (Logged to /audit)
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export const AdminPage: React.FC = () => {
  const { confidenceThreshold, setConfidenceThreshold, piiRedactionEnabled, setPiiRedactionEnabled, addAuditLog } = useApp();
  const [savedMsg, setSavedMsg] = useState<string>('');

  const handleSave = () => {
    addAuditLog('Admin', `Updated AI confidence threshold to ${confidenceThreshold}% & PII redaction=${piiRedactionEnabled}`, 'POLICY-CONFIG', 'USCIS-G28-REP', 100);
    setSavedMsg(`Policy saved: AI Fail-Closed Threshold = ${confidenceThreshold}%, PII Redaction = ${piiRedactionEnabled ? 'ON' : 'OFF'}`);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Platform Administration &amp; Policy Controls (/admin)</h1>
        <p className="text-sm text-slate-400">Configure AI fail-closed thresholds, PII redaction rules, and role permissions</p>
      </div>

      <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 space-y-5 max-w-2xl">
        <div className="flex items-center gap-2 text-sky-400 font-semibold">
          <Sliders className="w-5 h-5" /> AI Harness &amp; Guardrail Settings
        </div>

        <div>
          <div className="flex justify-between text-sm mb-2">
            <span className="text-slate-300">Fail-Closed AI Confidence Threshold (routes below threshold to HITL)</span>
            <span className="font-mono font-bold text-sky-400">{confidenceThreshold}%</span>
          </div>
          <input
            type="range"
            min={70}
            max={98}
            value={confidenceThreshold}
            onChange={(e) => setConfidenceThreshold(Number(e.target.value))}
            className="w-full accent-sky-500"
          />
        </div>

        <div className="flex items-center justify-between p-3 rounded-lg bg-slate-950 border border-slate-800">
          <div>
            <div className="text-sm font-medium text-white">Automatic PII/A-Number Redaction Shield</div>
            <div className="text-xs text-slate-400">Strips A-Numbers, SSNs, and emails before AI payload dispatch</div>
          </div>
          <input
            type="checkbox"
            checked={piiRedactionEnabled}
            onChange={(e) => setPiiRedactionEnabled(e.target.checked)}
            className="w-5 h-5 accent-emerald-500"
          />
        </div>

        <button
          onClick={handleSave}
          className="px-4 py-2 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-semibold text-sm cursor-pointer"
        >
          Save Policy Controls
        </button>

        {savedMsg && (
          <div className="p-3 rounded-lg bg-emerald-500/15 border border-emerald-500/40 text-emerald-200 text-xs">
            {savedMsg} (Recorded in /audit)
          </div>
        )}
      </div>
    </div>
  );
};
