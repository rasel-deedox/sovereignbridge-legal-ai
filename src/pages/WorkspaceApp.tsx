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
  ArrowUpRight,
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
    <div className="space-y-8">
      {/* Editorial Header */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-[11px] uppercase tracking-[0.14em] text-[#111111]/50 font-semibold mb-1">
            NYC Immigration Practice Copilot
          </p>
          <h1 className="text-4xl sm:text-5xl text-[#111111]">
            Immigration Case Workflow
          </h1>
        </div>
        <Link
          to="/features"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/85 border border-black/10 text-xs font-semibold text-[#111111] hover:bg-white transition"
        >
          <span>Testable F1–F10 Claims</span>
          <span className="w-5 h-5 rounded-full bg-[#111111] text-white flex items-center justify-center">
            <ArrowUpRight className="w-3 h-3" />
          </span>
        </Link>
      </div>

      {/* Bento Hero Summary (Porcelain + Olive + Terracotta Signature Cards) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <div className="liquid-glass p-6 flex flex-col justify-between gap-4">
          <div className="flex items-center justify-between">
            <span className="text-[11px] uppercase tracking-[0.12em] text-[#111111]/55 font-semibold">
              Active Dossier
            </span>
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#111111]/75">
              <span className="w-2 h-2 rounded-full bg-[#1F9D6B]" /> {selectedCase.id}
            </span>
          </div>
          <div>
            <div className="text-2xl font-serif text-[#111111]">{selectedClient.full_name}</div>
            <div className="text-xs text-[#111111]/60 mt-1">
              {selectedClient.origin_country} • {selectedClient.primary_language} • {selectedClient.a_number_masked}
            </div>
          </div>
          <div className="flex items-center justify-between pt-2 border-t border-black/[0.06] text-xs">
            <span className="text-[#111111]/60">Attorney: {selectedCase.attorney_name}</span>
            <span className="font-mono font-semibold text-[#111111]">{selectedCase.form_type}</span>
          </div>
        </div>

        <div className="olive-card p-6 flex flex-col justify-between gap-4">
          <div className="flex items-center justify-between">
            <span className="text-[11px] uppercase tracking-[0.12em] text-white/75 font-semibold">
              Filing Readiness
            </span>
            <span className="w-6 h-6 rounded-full bg-[#D9F93D] text-[#111111] flex items-center justify-center text-xs font-bold">
              ✓
            </span>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-5xl font-bold tracking-tight">{selectedCase.readiness_score}%</span>
            <span className="text-xs text-white/80">Rule {selectedCase.cited_rule_id}</span>
          </div>
          <div className="w-full h-2 rounded-full bg-white/20 overflow-hidden">
            <div
              className="h-full bg-[#D9F93D] rounded-full transition-all"
              style={{ width: `${selectedCase.readiness_score}%` }}
            />
          </div>
        </div>

        <div className="terracotta-card p-6 flex flex-col justify-between gap-4">
          <div className="flex items-center justify-between">
            <span className="text-[11px] uppercase tracking-[0.12em] text-white/75 font-semibold">
              Statutory Clock
            </span>
            <span className="px-2.5 py-0.5 rounded-full bg-white/20 text-[11px] font-semibold">
              {selectedCase.risk_level}
            </span>
          </div>
          <div>
            <div className="text-5xl font-bold tracking-tight">{selectedCase.days_remaining}d</div>
            <div className="text-xs text-white/85 mt-1">
              Due {selectedCase.statutory_deadline} • 16h prep → &lt;45m
            </div>
          </div>
          <button
            onClick={() => setAuditOutput(runDeadlineAudit(selectedCase.id))}
            className="w-full py-2.5 rounded-full bg-[#111111] text-white text-xs font-semibold hover:bg-black/85 transition cursor-pointer"
          >
            Run Deadline Audit
          </button>
        </div>
      </div>

      {/* Sub-navigation Pill Bar */}
      <div className="flex flex-wrap gap-2">
        {tabs.map((t) => {
          const Icon = t.icon;
          const isActive = activeTab === t.id;
          return (
            <Link
              key={t.id}
              to={t.to}
              className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold transition ${
                isActive
                  ? 'bg-[#111111] text-white shadow-sm'
                  : 'bg-white/80 text-[#111111]/75 border border-black/[0.07] hover:bg-white'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              {t.label}
            </Link>
          );
        })}
      </div>

      {/* F1: Case & Deadline Dashboard */}
      {activeTab === 'dashboard' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 porcelain-card p-6 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-2xl text-[#111111]">Active Cases &amp; Statutory Deadlines</h2>
              <button
                onClick={() => setAuditOutput(runDeadlineAudit(selectedCase.id))}
                className="px-4 py-2 rounded-full bg-[#111111] hover:bg-black/85 text-white font-semibold text-xs cursor-pointer"
              >
                Run Deadline Audit
              </button>
            </div>

            {auditOutput && (
              <div className="p-4 rounded-2xl bg-[#D9F93D]/30 border border-[#6C842D]/30 text-[#111111] text-sm flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-[#3D4F1B] shrink-0 mt-0.5" />
                <div>
                  <div className="font-semibold">AI Harness Deadline Audit Result</div>
                  <div className="text-xs mt-0.5">{auditOutput}</div>
                  <div className="text-[11px] text-[#111111]/70 mt-1">
                    Why AI suggested this: Retrieved statutory rule {selectedCase.cited_rule_id} from INA Knowledge Base &amp; logged to /audit.
                  </div>
                </div>
              </div>
            )}

            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead className="text-[11px] uppercase tracking-wider text-[#111111]/50 border-b border-black/[0.06]">
                  <tr>
                    <th className="py-3 pr-3">Client / Case</th>
                    <th className="py-3 pr-3">Form</th>
                    <th className="py-3 pr-3">Days Left</th>
                    <th className="py-3 pr-3">Risk</th>
                    <th className="py-3">Rule ID</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-black/[0.06]">
                  {cases.map((c) => {
                    const cl = clients.find((x) => x.id === c.client_id);
                    const isSelected = c.id === selectedCase.id;
                    const dotColor =
                      c.risk_level === 'CRITICAL'
                        ? 'bg-[#EF4444]'
                        : c.risk_level === 'HIGH'
                        ? 'bg-[#F59E0B]'
                        : 'bg-[#1F9D6B]';
                    return (
                      <tr
                        key={c.id}
                        onClick={() => setSelectedCaseId(c.id)}
                        className={`cursor-pointer h-14 transition ${
                          isSelected ? 'bg-[#F5F4F0]' : 'hover:bg-[#F5F4F0]/60'
                        }`}
                      >
                        <td className="py-3 pr-3 font-medium text-[#111111]">
                          {cl?.full_name}
                          <div className="text-xs text-[#111111]/55">{c.id} • {cl?.origin_country}</div>
                        </td>
                        <td className="py-3 pr-3 font-mono text-xs text-[#111111]/80">{c.form_type}</td>
                        <td className="py-3 pr-3 font-semibold text-[#111111]">{c.days_remaining}d</td>
                        <td className="py-3 pr-3">
                          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#111111]">
                            <span className={`w-2 h-2 rounded-full ${dotColor}`} />
                            {c.risk_level}
                          </span>
                        </td>
                        <td className="py-3 font-mono text-xs text-[#111111]/70">{c.cited_rule_id}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          {/* Right Panel: Selected Case Detail */}
          <div className="porcelain-card p-6 space-y-5">
            <h3 className="font-semibold text-lg text-[#111111]">Selected Case Dossier</h3>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-[#111111]/55">Client</span>
                <span className="font-semibold text-[#111111]">{selectedClient.full_name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#111111]/55">Masked A-Number</span>
                <span className="font-mono text-[#1F9D6B] font-semibold">{selectedClient.a_number_masked}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#111111]/55">Language</span>
                <span className="text-[#111111]">{selectedClient.primary_language}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#111111]/55">Statutory Deadline</span>
                <span className="font-mono text-[#111111]">{selectedCase.statutory_deadline}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#111111]/55">Readiness Score</span>
                <span className="font-bold text-[#111111]">{selectedCase.readiness_score}%</span>
              </div>
            </div>

            {selectedCase.has_date_conflict && (
              <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-[#111111] text-xs space-y-1.5">
                <div className="font-bold flex items-center gap-1.5 text-amber-800">
                  <AlertOctagon className="w-4 h-4 text-amber-600" /> Critical Evidentiary Variance
                </div>
                <p className="text-[#111111]/80">{selectedCase.conflict_detail}</p>
                <Link to="/demo-admin" className="inline-block underline font-semibold text-[#111111] mt-1">
                  Resolve in Attorney HITL Queue →
                </Link>
              </div>
            )}

            <div className="pt-3 border-t border-black/[0.06]">
              <div className="text-[11px] uppercase tracking-wider font-semibold text-[#111111]/50 mb-2">
                Cited INA / CFR Rule
              </div>
              {(() => {
                const rule = KNOWLEDGE_RULES.find((r) => r.rule_id === selectedCase.cited_rule_id);
                return rule ? (
                  <div className="text-xs bg-[#F5F4F0] p-4 rounded-2xl border border-black/[0.05] space-y-1">
                    <div className="font-mono text-[#3D4F1B] font-semibold">
                      {rule.rule_id} • {rule.statute_ref}
                    </div>
                    <div className="font-semibold text-[#111111]">{rule.title}</div>
                    <p className="text-[#111111]/70">{rule.rule_text}</p>
                  </div>
                ) : (
                  <div className="text-xs text-[#111111]/60">No matching policy found</div>
                );
              })()}
            </div>
          </div>
        </div>
      )}

      {/* F2: OCR Evidence Organizer */}
      {activeTab === 'evidence' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="porcelain-card p-6 space-y-4">
            <h2 className="text-2xl text-[#111111]">Evidentiary Exhibit Vault (8 CFR § 103.2)</h2>
            <div className="space-y-3">
              {exhibits.map((ex) => (
                <div
                  key={ex.id}
                  className={`p-4 rounded-2xl border transition ${
                    analyzedExhibit.id === ex.id
                      ? 'border-[#111111] bg-[#F5F4F0]'
                      : 'border-black/[0.07] bg-white'
                  }`}
                >
                  <div className="flex justify-between items-start gap-3">
                    <div>
                      <div className="font-semibold text-[#111111] text-sm">{ex.title}</div>
                      <div className="text-xs text-[#111111]/60 mt-0.5">
                        {ex.id} • {ex.case_id} • Source: {ex.source_language} • OCR: {ex.ocr_confidence}%
                      </div>
                    </div>
                    <button
                      onClick={() => {
                        setAnalyzedExhibitId(ex.id);
                        analyzeExhibit(ex.id);
                      }}
                      className="px-3.5 py-2 rounded-full bg-[#111111] hover:bg-black/85 text-white font-semibold text-xs shrink-0 cursor-pointer"
                    >
                      Analyze Sample Foreign Exhibit
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="porcelain-card p-6 space-y-4">
            <h3 className="font-semibold text-lg text-[#111111]">OCR Extraction &amp; Certified Translation</h3>
            <div className="text-xs font-mono text-[#3D4F1B] font-semibold">
              Exhibit: {analyzedExhibit.id} • Confidence: {analyzedExhibit.ocr_confidence}% • Status: {analyzedExhibit.translation_status}
            </div>
            <div className="p-4 rounded-2xl bg-[#F5F4F0] border border-black/[0.06] text-sm">
              <div className="text-xs text-[#111111]/55 mb-1">Original Foreign Text</div>
              <div className="text-[#111111]">{analyzedExhibit.sample_source_text}</div>
            </div>
            <div className="p-4 rounded-2xl bg-[#D9F93D]/25 border border-[#6C842D]/30 text-sm">
              <div className="text-xs text-[#3D4F1B] font-semibold mb-1">Certified English Translation Preview</div>
              <div className="text-[#111111]">{analyzedExhibit.sample_english_translation}</div>
            </div>
            <div>
              <div className="text-xs text-[#111111]/55 mb-2">Extracted Dates &amp; Mismatch Check</div>
              <div className="flex flex-wrap gap-2">
                {analyzedExhibit.extracted_dates.map((d, i) => (
                  <span key={i} className="px-3 py-1 rounded-full bg-[#F5F4F0] border border-black/[0.08] text-xs font-mono text-[#111111]">
                    {d.label}: {d.value}
                  </span>
                ))}
              </div>
              {analyzedExhibit.ocr_confidence < 85 && (
                <div className="mt-3 p-3 rounded-2xl bg-amber-500/15 border border-amber-500/30 text-[#111111] text-xs">
                  Fail-Closed Gate: Confidence ({analyzedExhibit.ocr_confidence}%) &lt; 85% threshold. Routed to Attorney HITL review at /demo-admin.
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* F3: USCIS Form Auto-Generator */}
      {activeTab === 'forms' && (
        <div className="porcelain-card p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-2xl text-[#111111]">USCIS Form Auto-Generator</h2>
              <p className="text-xs text-[#111111]/60">Maps verified client &amp; I-94 context into USCIS form schemas with zero manual re-entry</p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <select
                value={selectedCaseId}
                onChange={(e) => setSelectedCaseId(e.target.value)}
                className="bg-[#F5F4F0] border border-black/10 rounded-full px-3.5 py-2 text-xs text-[#111111]"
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
                className="bg-[#F5F4F0] border border-black/10 rounded-full px-3.5 py-2 text-xs text-[#111111]"
              >
                <option value="I-765">Form I-765 (EAD)</option>
                <option value="I-589">Form I-589 (Asylum)</option>
                <option value="I-485">Form I-485 (AOS)</option>
                <option value="N-400">Form N-400 (Naturalization)</option>
              </select>
              <button
                onClick={() => generateFormDraft(selectedCaseId, formCode)}
                className="px-4 py-2 rounded-full bg-[#111111] hover:bg-black/85 text-white font-semibold text-xs cursor-pointer"
              >
                Generate Draft Packet
              </button>
            </div>
          </div>

          {formDrafts.length === 0 ? (
            <div className="p-8 text-center rounded-2xl border border-dashed border-black/15 text-[#111111]/60 text-sm">
              Click <strong>"Generate Draft Packet"</strong> to auto-populate {formCode} fields from verified case context.
            </div>
          ) : (
            <div className="space-y-4">
              {formDrafts.map((d) => (
                <div key={d.id} className="p-5 rounded-2xl bg-[#F5F4F0] border border-black/[0.06] space-y-3">
                  <div className="flex justify-between items-center text-sm">
                    <span className="font-bold text-[#111111]">{d.form_code} Packet ({d.id})</span>
                    <span className="text-xs px-3 py-1 rounded-full bg-[#D9F93D] text-[#111111] font-semibold">
                      Status: {d.status} • Validation Errors: {d.validation_errors_count}
                    </span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2.5">
                    {Object.entries(d.populated_fields).map(([k, v]) => (
                      <div key={k} className="p-3 rounded-xl bg-white border border-black/[0.05] text-xs">
                        <div className="text-[#111111]/55">{k}</div>
                        <div className="font-mono font-semibold text-[#111111] mt-0.5">{v}</div>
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
          <div className="porcelain-card p-6 space-y-4">
            <h2 className="text-2xl text-[#111111]">AI Consular &amp; Asylum Interview Simulator</h2>
            <div>
              <label className="text-xs text-[#111111]/60 block mb-1.5">Officer Persona</label>
              <select
                value={persona}
                onChange={(e) => setPersona(e.target.value as InterviewSession['officer_persona'])}
                className="w-full bg-[#F5F4F0] border border-black/10 rounded-2xl px-3.5 py-2.5 text-sm text-[#111111]"
              >
                <option value="Asylum Officer (Strict)">Asylum Officer (Strict)</option>
                <option value="Consular Officer (Formal)">Consular Officer (Formal)</option>
                <option value="Naturalization Examiner">Naturalization Examiner</option>
              </select>
            </div>
            <div>
              <label className="text-xs text-[#111111]/60 block mb-1.5">
                Sample Client Answer (supports English/Bangla/Spanish/Arabic code-switching)
              </label>
              <textarea
                rows={4}
                value={interviewAnswer}
                onChange={(e) => setInterviewAnswer(e.target.value)}
                className="w-full bg-[#F5F4F0] border border-black/10 rounded-2xl p-3.5 text-sm text-[#111111]"
              />
            </div>
            <button
              onClick={() => evaluateInterview(persona, interviewAnswer)}
              className="px-5 py-2.5 rounded-full bg-[#111111] hover:bg-black/85 text-white font-semibold text-xs cursor-pointer"
            >
              Evaluate Answer
            </button>
          </div>

          <div className="porcelain-card p-6 space-y-3">
            <h3 className="font-semibold text-lg text-[#111111]">Evaluation &amp; Coaching Feedback</h3>
            {interviews.slice(0, 2).map((item) => (
              <div key={item.id} className="p-4 rounded-2xl bg-[#F5F4F0] border border-black/[0.06] space-y-2 text-sm">
                <div className="flex justify-between items-center">
                  <span className="font-semibold text-[#111111]">{item.officer_persona}</span>
                  <span className="px-3 py-0.5 rounded-full bg-[#D9F93D] text-[#111111] font-bold text-xs">
                    Consistency: {item.consistency_score}%
                  </span>
                </div>
                <div className="text-xs text-[#111111]/80"><strong>Coaching:</strong> {item.coaching_notes}</div>
                <div className="text-xs text-[#8C6849] font-medium"><strong>Statutory Follow-up:</strong> {item.follow_up_question}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* F5: Multilingual Client Communication Hub */}
      {activeTab === 'communications' && (
        <div className="porcelain-card p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-2xl text-[#111111]">Multilingual Client Communication Hub</h2>
              <p className="text-xs text-[#111111]/60">Plain-language client updates paired with English back-translation for attorney review</p>
            </div>
            <div className="flex items-center gap-2">
              <select
                value={commLang}
                onChange={(e) => setCommLang(e.target.value as ClientMessage['language'])}
                className="bg-[#F5F4F0] border border-black/10 rounded-full px-3.5 py-2 text-xs text-[#111111]"
              >
                <option value="Bangla">Bangla (বাংলা)</option>
                <option value="Spanish">Spanish (Español)</option>
                <option value="Arabic">Arabic (العربية)</option>
                <option value="Ukrainian">Ukrainian (Українська)</option>
              </select>
              <button
                onClick={() => draftMultilingualMessage(selectedCaseId, commLang)}
                className="px-4 py-2 rounded-full bg-[#111111] hover:bg-black/85 text-white font-semibold text-xs cursor-pointer"
              >
                Draft Client Update
              </button>
            </div>
          </div>

          <div className="space-y-3">
            {messages.map((m) => (
              <div key={m.id} className="p-4 rounded-2xl bg-[#F5F4F0] border border-black/[0.06] space-y-2 text-sm">
                <div className="flex justify-between text-xs text-[#111111]/60">
                  <span>{m.case_id} • Language: <strong className="text-[#111111]">{m.language}</strong></span>
                  <span>{m.timestamp} • Role: {m.sent_by_role}</span>
                </div>
                <div className="text-[#111111] font-medium">{m.original_text}</div>
                <div className="text-xs text-[#1F9D6B] font-medium border-t border-black/[0.06] pt-2">
                  <strong>English Back-Translation:</strong> {m.translated_text}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Launch & GTM Kit */}
      {activeTab === 'launch' && (
        <div className="porcelain-card p-6 space-y-5">
          <div>
            <span className="text-[11px] uppercase tracking-[0.12em] text-[#3D4F1B] font-semibold">Launch &amp; GTM Kit</span>
            <h2 className="text-3xl text-[#111111] mt-1">
              "Zero-RFE Immigration Workflows: Turn 16 Hours of Case Prep into 45 Minutes."
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            <div className="p-5 rounded-2xl bg-[#F5F4F0] border border-black/[0.06] space-y-2">
              <div className="font-semibold text-[#111111]">Ready-to-Publish Launch Post (LinkedIn / AILA)</div>
              <p className="text-[#111111]/75 text-xs leading-relaxed">
                Immigration attorneys in NYC lose 14–20 hours per case re-keying I-94 dates and checking 1-year asylum bars. Today we are launching SovereignBridge Legal AI: 4 bounded AI agents with strict INA rule citations, certified translation previews, and mandatory attorney HITL sign-off.
              </p>
            </div>
            <div className="p-5 rounded-2xl bg-[#F5F4F0] border border-black/[0.06] space-y-2">
              <div className="font-semibold text-[#111111]">First-100-Customers Playbook (Projection)</div>
              <ul className="text-xs text-[#111111]/75 space-y-1.5 list-disc pl-4">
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
