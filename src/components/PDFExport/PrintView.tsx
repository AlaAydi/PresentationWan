import React from 'react';
import { CHAPTERS_META } from '../../data/chapters';
import {
  LAN_MAN_WAN_TABLE,
  WAN_DEVICES,
  WAN_PROTOCOLS,
  WAN_TECHNOLOGIES
} from '../../data/networkData';

/**
 * Hidden on screen, rendered only when printing via browser (window.print())
 * so professors/students also have a clean print-friendly HTML layout aligned with the site.
 */
export const PrintView: React.FC = () => {
  return (
    <div className="hidden print-only bg-white text-[#0B1D3F] p-8 space-y-10">
      {/* Print Cover */}
      <div className="print-page-break border-b-4 border-[#0066FF] pb-8">
        <p className="text-xs font-bold uppercase tracking-widest text-[#0066FF]">
          Support Universitaire • Réseaux Informatiques
        </p>
        <h1 className="text-4xl font-bold mt-3">WAN — Connecter le Monde</h1>
        <p className="text-lg text-[#334E7B] mt-2">
          Cours complet sur les réseaux étendus : architecture CPE/POP, comparaison LAN/MAN/WAN, technologies, protocoles, équipements, sécurité IPsec, étude de cas Tunis ↔ Paris ↔ Dubaï ↔ Cloud et simulateur interactif.
        </p>
        <p className="mt-6 text-sm font-semibold text-[#0B1D3F]">
          Présenté par : <span className="text-[#0066FF]">Ala Aydi</span>
        </p>
      </div>

      {/* Chapters 1 to 10 */}
      {CHAPTERS_META.map((ch) => (
        <section key={ch.id} className="print-page-break space-y-4">
          <div className="border-b border-[#0B1D3F]/20 pb-2 flex items-end justify-between">
            <div>
              <span className="text-xs font-bold text-[#0066FF]">CHAPITRE {ch.number}</span>
              <h2 className="text-2xl font-bold">{ch.title}</h2>
              <p className="text-sm text-[#334E7B]">{ch.subtitle}</p>
            </div>
            <span className="text-xs text-[#5B7093]">Ala Aydi • WAN Experience 3D</span>
          </div>

          <p className="text-sm leading-relaxed">{ch.summary}</p>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#0066FF] mb-1">
              Points clés à retenir
            </h3>
            <ul className="list-disc pl-5 text-sm space-y-1">
              {ch.keyTakeaways.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#0066FF] mb-1">
              Vocabulaire technique
            </h3>
            <div className="grid grid-cols-2 gap-3 text-xs">
              {ch.vocabulary.map((v) => (
                <div key={v.term} className="p-2.5 border border-[#0B1D3F]/15 rounded">
                  <strong>{v.term} : </strong>
                  {v.definition}
                </div>
              ))}
            </div>
          </div>

          {ch.id === 'chapitre-2' && (
            <table className="w-full text-xs border-collapse border border-[#0B1D3F]/20 mt-4">
              <thead>
                <tr className="bg-[#F1F6FC]">
                  <th className="border p-2 text-left">Critère</th>
                  <th className="border p-2 text-left">LAN</th>
                  <th className="border p-2 text-left">MAN</th>
                  <th className="border p-2 text-left">WAN</th>
                </tr>
              </thead>
              <tbody>
                {LAN_MAN_WAN_TABLE.map((row) => (
                  <tr key={row.criterion}>
                    <td className="border p-2 font-semibold">{row.criterion}</td>
                    <td className="border p-2">{row.lan}</td>
                    <td className="border p-2">{row.man}</td>
                    <td className="border p-2">{row.wan}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}

          {ch.id === 'chapitre-4' && (
            <div className="grid grid-cols-2 gap-2 text-xs mt-2">
              {WAN_TECHNOLOGIES.map((tech) => (
                <div key={tech.id} className="p-2 border border-[#0B1D3F]/15 rounded">
                  <strong>{tech.name}</strong> ({tech.throughput}) : {tech.definition}
                </div>
              ))}
            </div>
          )}

          {ch.id === 'chapitre-5' && (
            <div className="grid grid-cols-2 gap-2 text-xs mt-2">
              {WAN_PROTOCOLS.map((proto) => (
                <div key={proto.id} className="p-2 border border-[#0B1D3F]/15 rounded">
                  <strong>{proto.name}</strong> ({proto.category}) : {proto.role}
                </div>
              ))}
            </div>
          )}

          {ch.id === 'chapitre-6' && (
            <div className="grid grid-cols-2 gap-2 text-xs mt-2">
              {WAN_DEVICES.map((dev) => (
                <div key={dev.id} className="p-2 border border-[#0B1D3F]/15 rounded">
                  <strong>{dev.name}</strong> ({dev.osiLayer}) : {dev.wanFunction}
                </div>
              ))}
            </div>
          )}
        </section>
      ))}
    </div>
  );
};
