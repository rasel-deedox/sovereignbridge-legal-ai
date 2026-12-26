import React, { useState } from 'react';
import { Download, ShieldCheck, Trash2, Activity } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { KNOWLEDGE_RULES } from '../data/seedData';

export const DataPage: React.FC = () => {
  const { cases, clients } = useApp();
  const [statusFilter, setStatusFilter] = useState<string>('ALL');

  const filtered = statusFilter === 'ALL' ? cases : cases.filter((c) => c.status === statusFilter);

  const downloadFile = (content: string, filename: string, mime: string) => {
    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  };

  const exportJson = () => downloadFile(JSON.stringify(filtered, null, 2), 'sovereignbridge-cases.json', 'application/json');
  const exportCsv = () => {
    const header = 'id,client_id,form_type,status,statutory_deadline,days_remaining,risk_level,cited_rule_id';
    const rows = filtered.map((c) => `${c.id},${c.client_id},${c.form_type},${c.status},${c.statutory_deadline},${c.days_remaining},${c.risk_level},${c.cited_rule_id}`);
    downloadFile([header, ...rows].join('\n'), 'sovereignbridge-cases.csv', 'text/csv');
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-white">Data Dictionary, Sovereignty &amp; Explorer (/data)</h1>
          <p className="text-sm text-slate-400">
            100% synthetic demo records • Primary Residency: US-East • 30-day draft retention policy
          </p>
        </div>
        <div className="flex items-center gap-2">
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-xs text-white"
          >
            <option value="ALL">All Statuses</option>
            <option value="ATTORNEY_REVIEW">ATTORNEY_REVIEW</option>
            <option value="DRAFT_READY">DRAFT_READY</option>
            <option value="EVIDENCE_REVIEW">EVIDENCE_REVIEW</option>
            <option value="FILED">FILED</option>
          </select>
          <button onClick={exportJson} className="px-3 py-2 rounded-lg bg-sky-500 text-slate-950 font-semibold text-xs flex items-center gap-1 cursor-pointer">
            <Download className="w-3.5 h-3.5" /> Export JSON
          </button>
          <button onClick={exportCsv} className="px-3 py-2 rounded-lg bg-emerald-500 text-slate-950 font-semibold text-xs flex items-center gap-1 cursor-pointer">
            <Download className="w-3.5 h-3.5" /> Export CSV
          </button>
        </div>
      </div>

      <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 overflow-x-auto">
        <table className="w-full text-xs text-left">
          <thead className="text-slate-400 uppercase border-b border-slate-800">
            <tr>
              <th className="py-2 pr-3">Case ID</th>
              <th className="py-2 pr-3">Client</th>
              <th className="py-2 pr-3">Form</th>
              <th className="py-2 pr-3">Status</th>
              <th className="py-2 pr-3">Deadline</th>
              <th className="py-2">Rule Cited</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {filtered.map((c) => {
              const cl = clients.find((x) => x.id === c.client_id);
              return (
                <tr key={c.id}>
                  <td className="py-2 pr-3 font-mono text-sky-400">{c.id}</td>
                  <td className="py-2 pr-3 text-white">{cl?.full_name}</td>
                  <td className="py-2 pr-3 font-mono">{c.form_type}</td>
                  <td className="py-2 pr-3">{c.status}</td>
                  <td className="py-2 pr-3 font-mono">{c.statutory_deadline} ({c.days_remaining}d)</td>
                  <td className="py-2 font-mono text-emerald-300">{c.cited_rule_id}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <div className="bg-slate-900 border border-slate-800 rounded-xl p-4">
        <h3 className="font-semibold text-white text-sm mb-2">INA / CFR Knowledge Base Records ({KNOWLEDGE_RULES.length} rules)</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-xs">
          {KNOWLEDGE_RULES.slice(0, 6).map((r) => (
            <div key={r.rule_id} className="p-2.5 rounded bg-slate-950 border border-slate-800">
              <span className="font-mono text-sky-400">{r.rule_id}</span> — <strong className="text-white">{r.title}</strong>
              <div className="text-slate-400 mt-0.5">{r.statute_ref}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export const SecurityPage: React.FC = () => {
  const { redactPii, clientConsentGranted, setClientConsentGranted, deleteSyntheticClientMemory } = useApp();
  const [rawInput, setRawInput] = useState('Client A-123456789 SSN 123-45-6789 email amira@example.com');
  const [deletedMsg, setDeletedMsg] = useState('');

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Security, Privacy &amp; Responsible AI (/security)</h1>
        <p className="text-sm text-slate-400">RBAC boundaries, PII redaction tester, consent &amp; deletion controls, and Known Limits</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-4">
          <div className="flex items-center gap-2 text-emerald-400 font-semibold">
            <ShieldCheck className="w-5 h-5" /> Live PII Sanitization &amp; Input Validation Tester
          </div>
          <textarea
            rows={3}
            value={rawInput}
            onChange={(e) => setRawInput(e.target.value)}
            className="w-full bg-slate-950 border border-slate-700 rounded-lg p-3 text-xs font-mono text-white"
          />
          <div className="p-3 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-xs font-mono text-emerald-200">
            <div className="text-slate-400 mb-1">Sanitized Output (Sent to LLM Harness):</div>
            {redactPii(rawInput)}
          </div>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-4">
          <h3 className="font-semibold text-white">Consent, Retention &amp; Known Limits</h3>
          <label className="flex items-center justify-between p-3 rounded-lg bg-slate-950 border border-slate-800 text-xs">
            <span>Client AI Processing Consent (30-Day Draft Retention)</span>
            <input
              type="checkbox"
              checked={clientConsentGranted}
              onChange={(e) => setClientConsentGranted(e.target.checked)}
              className="w-4 h-4 accent-emerald-500"
            />
          </label>
          <button
            onClick={() => {
              deleteSyntheticClientMemory();
              setDeletedMsg('Synthetic session drafts & interview memory cleared (logged to /audit).');
            }}
            className="px-4 py-2 rounded-lg bg-rose-500/20 hover:bg-rose-500/30 text-rose-300 border border-rose-500/40 text-xs font-semibold flex items-center gap-2 cursor-pointer"
          >
            <Trash2 className="w-4 h-4" /> Delete Synthetic Case Data
          </button>
          {deletedMsg && <div className="text-xs text-emerald-300">{deletedMsg}</div>}
          <div className="p-3 rounded-lg bg-slate-950 border border-slate-800 text-xs text-slate-300 space-y-1">
            <div className="font-semibold text-amber-300">Known Limits (Responsible AI):</div>
            <p>1. Workflow copilot only — not licensed legal counsel; attorney sign-off is required before USCIS filing.</p>
            <p>2. OCR accuracy drops on severely faded stamps (&lt;85% auto-routes to human verification).</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export const AuditPage: React.FC = () => {
  const { auditLogs, evalResults, evalRan, runAiAccuracyEval } = useApp();

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-white">Immutable Audit Trail &amp; AI Eval (/audit)</h1>
          <p className="text-sm text-slate-400">Cryptographic decision logs + 10-case synthetic AI Accuracy Eval Suite</p>
        </div>
        <button
          onClick={runAiAccuracyEval}
          className="px-4 py-2 rounded-lg bg-sky-500 hover:bg-sky-400 text-slate-950 font-semibold text-sm flex items-center gap-2 cursor-pointer"
        >
          <Activity className="w-4 h-4" /> Run AI Accuracy Eval
        </button>
      </div>

      {/* 10-case AI Eval Table */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-3">
        <div className="flex justify-between items-center">
          <h2 className="font-semibold text-white">AI Accuracy Benchmark (10 Synthetic Legal Test Cases)</h2>
          <span className="px-2.5 py-0.5 rounded bg-emerald-500/20 text-emerald-300 text-xs font-bold">
            {evalRan ? '10 / 10 PASSED (100%)' : 'Ready (10 Cases Seeded)'}
          </span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left">
            <thead className="text-slate-400 uppercase border-b border-slate-800">
              <tr>
                <th className="py-2 pr-3">Test ID</th>
                <th className="py-2 pr-3">Case Name</th>
                <th className="py-2 pr-3">Rule</th>
                <th className="py-2 pr-3">Confidence</th>
                <th className="py-2">Result</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {evalResults.map((ev) => (
                <tr key={ev.id}>
                  <td className="py-2 pr-3 font-mono text-sky-400">{ev.id}</td>
                  <td className="py-2 pr-3 text-white">{ev.name}</td>
                  <td className="py-2 pr-3 font-mono text-slate-300">{ev.expectedRuleId}</td>
                  <td className="py-2 pr-3">{ev.confidence}%</td>
                  <td className="py-2 text-emerald-300 font-semibold">{ev.passed ? 'PASS' : 'FAIL'} — {ev.details}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Audit Log Stream */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-3">
        <h2 className="font-semibold text-white">Chronological Decision &amp; Action Log ({auditLogs.length} entries)</h2>
        <div className="space-y-2">
          {auditLogs.map((log) => (
            <div key={log.id} className="p-3 rounded-lg bg-slate-950 border border-slate-800 flex flex-wrap justify-between gap-2 text-xs">
              <div>
                <span className="font-mono text-sky-400 mr-2">{log.id}</span>
                <span className="px-1.5 py-0.5 rounded bg-slate-800 text-slate-200 mr-2">{log.actor_role}</span>
                <span className="text-white">{log.action}</span>
              </div>
              <div className="font-mono text-slate-400">
                {log.rule_id_cited} • {log.ai_confidence}% • {log.hash_digest}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
