import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  Clock,
  FileText,
  ScanText,
  MessageSquare,
  Mic,
  CheckCircle2,
  AlertOctagon,
  Rocket,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { KNOWLEDGE_RULES } from '../data/seedData';
import type { ClientMessage, InterviewSession } from '../types';

export const WorkspaceApp: React.FC = () => {
  const { pathname } = useLocation();
  const {
    clients,
    cases,
    exhibits,
    formDrafts,
    interviews,
    messages,
    runDeadlineAudit,
    analyzeExhibit,
    generateFormDraft,
    evaluateInterview,
    draftMultilingualMessage,
  } = useApp();

  const [selectedCaseId, setSelectedCaseId] = useState<string>('CASE-101');
  const [auditOutput, setAuditOutput] = useState<string>('');
  const [analyzedExhibitId, setAnalyzedExhibitId] = useState<string>('EX-201');
  const [formCode, setFormCode] = useState<'I-589' | 'I-765' | 'I-485' | 'N-400'>('I-765');
  const [persona, setPersona] = useState<InterviewSession['officer_persona']>('Asylum Officer (Strict)');
  const [interviewAnswer, setInterviewAnswer] = useState<string>(
    'I arrived at JFK airport on February 10, 2026 and waited in secondary inspection past midnight, which explains the February 12 passport stamp.'
  );
  const [commLang, setCommLang] = useState<ClientMessage['language']>('Bangla');

  const activeTab = pathname.includes('/evidence')
    ? 'evidence'
    : pathname.includes('/forms')
    ? 'forms'
    : pathname.includes('/interview')
    ? 'interview'
    : pathname.includes('/communications')
    ? 'communications'
    : pathname.includes('/launch')
    ? 'launch'
    : 'dashboard';

  const selectedCase = cases.find((c) => c.id === selectedCaseId) || cases[0];
  const selectedClient = clients.find((cl) => cl.id === selectedCase.client_id) || clients[0];
  const analyzedExhibit = exhibits.find((e) => e.id === analyzedExhibitId) || exhibits[0];

  const tabs = [
    { id: 'dashboard', label: 'Case & Deadlines', to: '/app', icon: Clock },
    { id: 'evidence', label: 'OCR Evidence', to: '/app/evidence', icon: ScanText },
    { id: 'forms', label: 'USCIS Forms', to: '/app/forms', icon: FileText },
    { id: 'interview', label: 'AI Interview Prep', to: '/app/interview', icon: Mic },
    { id: 'communications', label: 'Multilingual Comms', to: '/app/communications', icon: MessageSquare },
    { id: 'launch', label: 'Launch Kit', to: '/app/launch', icon: Rocket },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white">Immigration Case Workflow Workspace</h1>
          <p className="text-sm text-slate-400">
            NYC Immigration Practice Copilot • Reduce 16h manual prep to &lt;45m with INA rule citations
          </p>
        </div>
        <Link
          to="/features"
          className="px-3 py-1.5 rounded-lg bg-sky-500/15 text-sky-300 border border-sky-500/30 text-xs font-medium hover:bg-sky-500/25"
        >
          View Testable F1–F10 Claims →
        </Link>
      </div>

      {/* Sub-navigation */}
      <div className="flex flex-wrap gap-2 border-b border-slate-800 pb-3">
        {tabs.map((t) => {
          const Icon = t.icon;
          const isActive = activeTab === t.id;
          return (
            <Link
              key={t.id}
              to={t.to}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-sm font-medium transition ${
                isActive
                  ? 'bg-sky-500 text-slate-950'
                  : 'bg-slate-800/70 text-slate-300 hover:bg-slate-800'
              }`}
            >
              <Icon className="w-4 h-4" />
              {t.label}
            </Link>
          );
        })}
      </div>

      {/* F1: Case & Deadline Dashboard */}
      {activeTab === 'dashboard' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="font-semibold text-lg text-white">Active Cases & Statutory Deadlines</h2>
              <button
                onClick={() => setAuditOutput(runDeadlineAudit(selectedCase.id))}
                className="px-4 py-2 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-semibold text-sm cursor-pointer"
              >
                Run Deadline Audit
              </button>
            </div>

            {auditOutput && (
              <div className="p-3.5 rounded-lg bg-emerald-500/10 border border-emerald-500/40 text-emerald-200 text-sm flex items-start gap-2">
                <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                <div>
                  <div className="font-semibold">AI Harness Deadline Audit Result</div>
                  <div>{auditOutput}</div>
                  <div className="text-xs text-emerald-300/80 mt-1">
                    Why AI suggested this: Retrieved statutory rule {selectedCase.cited_rule_id} from INA Knowledge Base &amp; logged to /audit.
                  </div>
                </div>
              </div>
            )}

            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead className="text-xs uppercase text-slate-400 border-b border-slate-800">
                  <tr>
                    <th className="py-2 pr-3">Client / Case</th>
                    <th className="py-2 pr-3">Form</th>
                    <th className="py-2 pr-3">Days Left</th>
                    <th className="py-2 pr-3">Risk</th>
                    <th className="py-2">Rule ID</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/70">
                  {cases.map((c) => {
                    const cl = clients.find((x) => x.id === c.client_id);
                    const isSelected = c.id === selectedCase.id;
                    return (
                      <tr
                        key={c.id}
                        onClick={() => setSelectedCaseId(c.id)}
                        className={`cursor-pointer transition ${
                          isSelected ? 'bg-sky-500/15' : 'hover:bg-slate-800/40'
                        }`}
                      >
                        <td className="py-2.5 pr-3 font-medium text-white">
                          {cl?.full_name} ({c.form_type})
                          <div className="text-xs text-slate-400">{c.id} • {cl?.origin_country}</div>
                        </td>
                        <td className="py-2.5 pr-3 font-mono text-sky-300">{c.form_type}</td>
                        <td className="py-2.5 pr-3 font-semibold">{c.days_remaining}d</td>
                        <td className="py-2.5 pr-3">
                          <span
                            className={`px-2 py-0.5 rounded text-xs font-semibold ${
                              c.risk_level === 'CRITICAL'
                                ? 'bg-rose-500/20 text-rose-300 border border-rose-500/40'
                                : c.risk_level === 'HIGH'
                                ? 'bg-amber-500/20 text-amber-300'
                                : 'bg-emerald-500/20 text-emerald-300'
                            }`}
                          >
                            {c.risk_level}
                          </span>
                        </td>
                        <td className="py-2.5 font-mono text-xs text-slate-300">{c.cited_rule_id}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          {/* Right Panel: Selected Case Detail */}
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-4">
            <h3 className="font-semibold text-white">Selected Case Dossier</h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-slate-400">Client:</span>
                <span className="font-medium text-white">{selectedClient.full_name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Masked A-Number:</span>
                <span className="font-mono text-emerald-300">{selectedClient.a_number_masked}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Language:</span>
                <span>{selectedClient.primary_language}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Statutory Deadline:</span>
                <span className="font-mono">{selectedCase.statutory_deadline}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Readiness Score:</span>
                <span className="font-bold text-sky-400">{selectedCase.readiness_score}%</span>
              </div>
            </div>

            {selectedCase.has_date_conflict && (
              <div className="p-3 rounded-lg bg-amber-500/15 border border-amber-500/40 text-amber-200 text-xs space-y-1">
                <div className="font-bold flex items-center gap-1.5">
                  <AlertOctagon className="w-4 h-4 text-amber-400" /> Critical Evidentiary Variance
                </div>
                <p>{selectedCase.conflict_detail}</p>
                <Link to="/demo-admin" className="inline-block underline text-amber-300 font-semibold mt-1">
                  Resolve in Attorney HITL Queue →
                </Link>
              </div>
            )}

            <div className="pt-2 border-t border-slate-800">
              <div className="text-xs font-semibold text-slate-400 mb-2">Cited INA / CFR Rule</div>
              {(() => {
                const rule = KNOWLEDGE_RULES.find((r) => r.rule_id === selectedCase.cited_rule_id);
                return rule ? (
                  <div className="text-xs bg-slate-950 p-3 rounded-lg border border-slate-800 space-y-1">
                    <div className="font-mono text-sky-400">{rule.rule_id} • {rule.statute_ref}</div>
                    <div className="font-semibold text-white">{rule.title}</div>
                    <p className="text-slate-400">{rule.rule_text}</p>
                  </div>
                ) : (
                  <div className="text-xs text-slate-400">No matching policy found</div>
                );
              })()}
            </div>
          </div>
        </div>
      )}

      {/* F2: OCR Evidence Organizer */}
      {activeTab === 'evidence' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-4">
            <h2 className="font-semibold text-lg text-white">Evidentiary Exhibit Vault (8 CFR § 103.2)</h2>
            <div className="space-y-3">
              {exhibits.map((ex) => (
                <div
                  key={ex.id}
                  className={`p-4 rounded-lg border ${
                    analyzedExhibit.id === ex.id
                      ? 'border-sky-500 bg-sky-500/10'
                      : 'border-slate-800 bg-slate-950/60'
                  }`}
                >
                  <div className="flex justify-between items-start gap-2">
                    <div>
                      <div className="font-semibold text-white text-sm">{ex.title}</div>
                      <div className="text-xs text-slate-400">
                        {ex.id} • {ex.case_id} • Source: {ex.source_language} • OCR Confidence: {ex.ocr_confidence}%
                      </div>
                    </div>
                    <button
                      onClick={() => {
                        setAnalyzedExhibitId(ex.id);
                        analyzeExhibit(ex.id);
                      }}
                      className="px-3 py-1.5 rounded bg-sky-500 hover:bg-sky-400 text-slate-950 font-semibold text-xs shrink-0 cursor-pointer"
                    >
                      Analyze Sample Foreign Exhibit
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-4">
            <h3 className="font-semibold text-lg text-white">OCR Extraction &amp; Certified Translation</h3>
            <div className="text-xs font-mono text-sky-400">
              Exhibit: {analyzedExhibit.id} • Confidence: {analyzedExhibit.ocr_confidence}% • Status: {analyzedExhibit.translation_status}
            </div>
            <div className="p-3 rounded-lg bg-slate-950 border border-slate-800 text-sm">
              <div className="text-xs text-slate-400 mb-1">Original Foreign Text:</div>
              <div className="text-slate-200">{analyzedExhibit.sample_source_text}</div>
            </div>
            <div className="p-3 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-sm">
              <div className="text-xs text-emerald-300 mb-1">Certified English Translation Preview:</div>
              <div className="text-emerald-100">{analyzedExhibit.sample_english_translation}</div>
            </div>
            <div>
              <div className="text-xs text-slate-400 mb-1.5">Extracted Dates &amp; Mismatch Check:</div>
              <div className="flex flex-wrap gap-2">
                {analyzedExhibit.extracted_dates.map((d, i) => (
                  <span key={i} className="px-2.5 py-1 rounded bg-slate-800 text-xs font-mono text-sky-300">
                    {d.label}: {d.value}
                  </span>
                ))}
              </div>
              {analyzedExhibit.ocr_confidence < 85 && (
                <div className="mt-3 p-2.5 rounded bg-amber-500/15 border border-amber-500/40 text-amber-200 text-xs">
                  Fail-Closed Gate: Confidence ({analyzedExhibit.ocr_confidence}%) &lt; 85% threshold. Routed to Attorney HITL review at /demo-admin.
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* F3: USCIS Form Auto-Generator */}
      {activeTab === 'forms' && (
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-semibold text-lg text-white">USCIS Form Auto-Generator (Zero Manual Re-Entry)</h2>
              <p className="text-xs text-slate-400">Maps verified client &amp; I-94 context into USCIS form schemas</p>
            </div>
            <div className="flex items-center gap-2">
              <select
                value={selectedCaseId}
                onChange={(e) => setSelectedCaseId(e.target.value)}
                className="bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white"
              >
                {cases.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.id} ({c.form_type})
                  </option>
                ))}
              </select>
              <select
                value={formCode}
                onChange={(e) => setFormCode(e.target.value as 'I-589' | 'I-765' | 'I-485' | 'N-400')}
                className="bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white"
              >
                <option value="I-765">Form I-765 (EAD)</option>
                <option value="I-589">Form I-589 (Asylum)</option>
                <option value="I-485">Form I-485 (AOS)</option>
                <option value="N-400">Form N-400 (Naturalization)</option>
              </select>
              <button
                onClick={() => generateFormDraft(selectedCaseId, formCode)}
                className="px-4 py-2 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-semibold text-sm cursor-pointer"
              >
                Generate Draft Packet
              </button>
            </div>
          </div>

          {formDrafts.length === 0 ? (
            <div className="p-6 text-center rounded-lg border border-dashed border-slate-700 text-slate-400 text-sm">
              Click <strong>"Generate Draft Packet"</strong> to auto-populate {formCode} fields from verified case context.
            </div>
          ) : (
            <div className="space-y-4">
              {formDrafts.map((d) => (
                <div key={d.id} className="p-4 rounded-lg bg-slate-950 border border-slate-800 space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="font-bold text-sky-400">{d.form_code} Packet ({d.id})</span>
                    <span className="text-xs px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300">
                      Status: {d.status} • Validation Errors: {d.validation_errors_count}
                    </span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2 pt-2">
                    {Object.entries(d.populated_fields).map(([k, v]) => (
                      <div key={k} className="p-2 rounded bg-slate-900 border border-slate-800 text-xs">
                        <div className="text-slate-400">{k}</div>
                        <div className="font-mono text-white">{v}</div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* F4: AI Consular & Asylum Interview Prep */}
      {activeTab === 'interview' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-4">
            <h2 className="font-semibold text-lg text-white">AI Consular &amp; Asylum Interview Simulator</h2>
            <div>
              <label className="text-xs text-slate-400 block mb-1">Officer Persona</label>
              <select
                value={persona}
                onChange={(e) => setPersona(e.target.value as InterviewSession['officer_persona'])}
                className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white"
              >
                <option value="Asylum Officer (Strict)">Asylum Officer (Strict)</option>
                <option value="Consular Officer (Formal)">Consular Officer (Formal)</option>
                <option value="Naturalization Examiner">Naturalization Examiner</option>
              </select>
            </div>
            <div>
              <label className="text-xs text-slate-400 block mb-1">Sample Client Answer (supports English/Bangla/Spanish/Arabic code-switching)</label>
              <textarea
                rows={4}
                value={interviewAnswer}
                onChange={(e) => setInterviewAnswer(e.target.value)}
                className="w-full bg-slate-950 border border-slate-700 rounded-lg p-3 text-sm text-white"
              />
            </div>
            <button
              onClick={() => evaluateInterview(persona, interviewAnswer)}
              className="px-4 py-2 rounded-lg bg-sky-500 hover:bg-sky-400 text-slate-950 font-semibold text-sm cursor-pointer"
            >
              Evaluate Answer
            </button>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-3">
            <h3 className="font-semibold text-lg text-white">Evaluation &amp; Coaching Feedback</h3>
            {interviews.slice(0, 2).map((item) => (
              <div key={item.id} className="p-4 rounded-lg bg-slate-950 border border-slate-800 space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="font-semibold text-sky-400">{item.officer_persona}</span>
                  <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-bold text-xs">
                    Consistency: {item.consistency_score}%
                  </span>
                </div>
                <div className="text-xs text-slate-300"><strong>Coaching:</strong> {item.coaching_notes}</div>
                <div className="text-xs text-amber-300"><strong>Statutory Follow-up:</strong> {item.follow_up_question}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* F5: Multilingual Client Communication Hub */}
      {activeTab === 'communications' && (
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-semibold text-lg text-white">Multilingual Client Communication Hub</h2>
              <p className="text-xs text-slate-400">Drafts plain-language client updates paired with English back-translation for attorney review</p>
            </div>
            <div className="flex items-center gap-2">
              <select
                value={commLang}
                onChange={(e) => setCommLang(e.target.value as ClientMessage['language'])}
                className="bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white"
              >
                <option value="Bangla">Bangla (বাংলা)</option>
                <option value="Spanish">Spanish (Español)</option>
                <option value="Arabic">Arabic (العربية)</option>
                <option value="Ukrainian">Ukrainian (Українська)</option>
              </select>
              <button
                onClick={() => draftMultilingualMessage(selectedCaseId, commLang)}
                className="px-4 py-2 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-semibold text-sm cursor-pointer"
              >
                Draft Client Update
              </button>
            </div>
          </div>

          <div className="space-y-3">
            {messages.map((m) => (
              <div key={m.id} className="p-4 rounded-lg bg-slate-950 border border-slate-800 space-y-2 text-sm">
                <div className="flex justify-between text-xs text-slate-400">
                  <span>{m.case_id} • Language: <strong className="text-sky-300">{m.language}</strong></span>
                  <span>{m.timestamp} • Role: {m.sent_by_role}</span>
                </div>
                <div className="text-white font-medium">{m.original_text}</div>
                <div className="text-xs text-emerald-300 border-t border-slate-800 pt-2">
                  <strong>English Back-Translation (Attorney Verification):</strong> {m.translated_text}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Launch & GTM Kit */}
      {activeTab === 'launch' && (
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 space-y-5">
          <div>
            <span className="text-xs uppercase tracking-wider text-sky-400 font-semibold">Launch &amp; GTM Kit</span>
            <h2 className="text-2xl font-bold text-white mt-1">
              "Zero-RFE Immigration Workflows: Turn 16 Hours of Case Prep into 45 Minutes."
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            <div className="p-4 rounded-lg bg-slate-950 border border-slate-800 space-y-2">
              <div className="font-semibold text-emerald-300">Ready-to-Publish Launch Post (LinkedIn / AILA)</div>
              <p className="text-slate-300 text-xs leading-relaxed">
                Immigration attorneys in NYC lose 14–20 hours per case re-keying I-94 dates and checking 1-year asylum bars. Today we are launching SovereignBridge Legal AI: 4 bounded AI agents with strict INA rule citations, certified translation previews, and mandatory attorney HITL sign-off. Try the public sandbox with zero login required.
              </p>
            </div>
            <div className="p-4 rounded-lg bg-slate-950 border border-slate-800 space-y-2">
              <div className="font-semibold text-sky-300">First-100-Customers Execution Plan (Projection / Playbook)</div>
              <ul className="text-xs text-slate-300 space-y-1 list-disc pl-4">
                <li><strong>Phase 1 (First 25):</strong> Free RFE Risk Audit demos for solo immigration attorneys in Queens &amp; Brooklyn.</li>
                <li><strong>Phase 2 (Next 50):</strong> AILA New York chapter workshops &amp; paralegal workflow referrals.</li>
                <li><strong>Phase 3 (Final 25):</strong> Nonprofit legal aid clinics &amp; university immigration law clinics.</li>
              </ul>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
