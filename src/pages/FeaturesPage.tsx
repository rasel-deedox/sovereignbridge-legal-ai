import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, ExternalLink } from 'lucide-react';
import { FEATURE_CLAIMS } from '../data/seedData';

export const FeaturesPage: React.FC = () => {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Testable Feature Claims (/features)</h1>
        <p className="text-sm text-slate-400">
          Every claim below is live and directly testable without login walls. Click any route link to verify.
        </p>
      </div>

      <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-slate-950 text-xs uppercase text-slate-400 border-b border-slate-800">
              <tr>
                <th className="p-3.5">ID</th>
                <th className="p-3.5">Feature</th>
                <th className="p-3.5">Where</th>
                <th className="p-3.5">Do (Action)</th>
                <th className="p-3.5">See (Visible Result)</th>
                <th className="p-3.5">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {FEATURE_CLAIMS.map((f) => (
                <tr key={f.id} className="hover:bg-slate-800/40">
                  <td className="p-3.5 font-mono font-bold text-sky-400">{f.id}</td>
                  <td className="p-3.5 font-semibold text-white">{f.title}</td>
                  <td className="p-3.5">
                    <Link
                      to={f.where}
                      className="inline-flex items-center gap-1 font-mono text-xs px-2 py-1 rounded bg-sky-500/15 text-sky-300 hover:bg-sky-500/25"
                    >
                      {f.where} <ExternalLink className="w-3 h-3" />
                    </Link>
                  </td>
                  <td className="p-3.5 text-slate-300 text-xs">{f.doAction}</td>
                  <td className="p-3.5 text-emerald-200 text-xs">{f.seeResult}</td>
                  <td className="p-3.5">
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                      <CheckCircle2 className="w-3.5 h-3.5" /> {f.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
