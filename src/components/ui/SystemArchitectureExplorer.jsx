import React, { useState } from 'react';
import { Smartphone, Network, Server, Shield, Database, Cloud, ArrowRight, CheckCircle2, Cpu, ExternalLink } from 'lucide-react';
import { portfolioData } from '../../data/portfolioData';

const iconMap = {
  'client-flutter': Smartphone,
  'gateway-dio': Network,
  'service-spring': Server,
  'security-jwt': Shield,
  'data-postgres': Database,
  'cloud-deploy': Cloud,
};

export const SystemArchitectureExplorer = ({ onSelectProject }) => {
  const { systemArchitecture } = portfolioData;
  const [activeNodeId, setActiveNodeId] = useState('service-spring');

  const activeNode = systemArchitecture.nodes.find((n) => n.id === activeNodeId) || systemArchitecture.nodes[0];
  const ActiveIcon = iconMap[activeNode.id] || Server;

  return (
    <section id="architecture" className="py-24 relative z-10 bg-white/60 border-t border-slate-200/80 scroll-mt-24 sm:scroll-mt-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-14 pb-6 border-b border-slate-200/80 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <div className="font-mono text-xs text-sky-600 tracking-widest uppercase mb-3 flex items-center gap-2">
              <Cpu className="w-3.5 h-3.5" />
              <span>SIGNATURE INTERACTION // SYSTEM ARCHITECTURE</span>
            </div>
            <h2 className="font-display font-extrabold text-3xl sm:text-5xl text-slate-900 tracking-tight uppercase">
              EXPLORE THE PRODUCTION <br />
              <span className="text-slate-800">
                SYSTEM <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-600 to-indigo-600">BLUEPRINT</span>
              </span>
            </h2>
          </div>
          <p className="text-slate-600 text-xs sm:text-sm font-mono max-w-md">
            Click any architectural subsystem below to inspect its operational responsibilities, protocols, and engineering decisions.
          </p>
        </div>

        {/* Interactive Architecture Workspace */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Architecture Flow Chart / Map */}
          <div className="lg:col-span-7 rounded-3xl bg-white border border-slate-200/80 p-4 sm:p-6 lg:p-8 shadow-sm relative overflow-hidden">
            <div className="flex items-center justify-between pb-4 mb-6 border-b border-slate-200/80">
              <span className="font-mono text-xs text-slate-500 tracking-wider uppercase">
                SYSTEM PIPELINE TOPOLOGY
              </span>
              <span className="font-mono text-xs text-sky-600 flex items-center gap-1.5 font-medium">
                <span className="w-1.5 h-1.5 rounded-full bg-sky-500" />
                SYSTEM BLUEPRINT
              </span>
            </div>

            {/* Nodes Stack */}
            <div className="space-y-3 sm:space-y-4" role="tablist" aria-label="System Subsystems">
              {systemArchitecture.nodes.map((node, index) => {
                const Icon = iconMap[node.id] || Server;
                const isActive = activeNodeId === node.id;
                return (
                  <button
                    key={node.id}
                    role="tab"
                    id={`tab-${node.id}`}
                    aria-selected={isActive}
                    aria-controls="subsystem-inspector"
                    onClick={() => setActiveNodeId(node.id)}
                    className={`w-full text-left p-3.5 sm:p-5 rounded-2xl border transition-all duration-300 flex items-center justify-between group relative overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 gap-3 min-h-[44px] ${
                      isActive
                        ? 'bg-sky-50/90 border-sky-300 shadow-sm'
                        : 'bg-slate-50/60 border-slate-200/80 hover:border-slate-300 hover:bg-slate-50'
                    }`}
                  >
                    {/* Active Edge Indicator */}
                    {isActive && (
                      <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-sky-500 to-indigo-600" />
                    )}

                    <div className="flex items-center gap-3 sm:gap-4 min-w-0 flex-1">
                      <div
                        className={`w-10 h-10 sm:w-11 sm:h-11 shrink-0 rounded-xl flex items-center justify-center transition-colors ${
                          isActive
                            ? 'bg-sky-600 text-white shadow-sm'
                            : 'bg-white border border-slate-200 text-slate-500 group-hover:text-slate-900'
                        }`}
                      >
                        <Icon className="w-5 h-5" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="font-mono text-[10px] text-sky-600 uppercase tracking-widest">
                          {node.tier}
                        </div>
                        <div className="font-display font-bold text-sm sm:text-lg text-slate-900 truncate">
                          {node.title}
                        </div>
                        <div className="font-mono text-xs text-slate-500 mt-0.5 truncate sm:overflow-visible sm:whitespace-normal">
                          {node.tech}
                        </div>
                      </div>
                    </div>

                    <div className="hidden sm:flex items-center gap-2 shrink-0">
                      <span className="font-mono text-xs text-slate-400 group-hover:text-slate-700">
                        {node.projectTitle.split('/')[0]}
                      </span>
                      <ArrowRight className={`w-4 h-4 transition-transform ${isActive ? 'text-sky-600 translate-x-1' : 'text-slate-400'}`} />
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Connection Signal Footer */}
            <div className="mt-6 pt-4 border-t border-slate-200/80 flex flex-wrap items-center justify-between gap-2 text-[10px] sm:text-[11px] font-mono text-slate-500">
              <span>PROTOCOL: JSON REST / SSE</span>
              <span>INTEGRATION: DTOs &amp; EVENTS</span>
            </div>
          </div>

          {/* Right: Subsystem Deep-Dive Inspector */}
          <div
            id="subsystem-inspector"
            role="tabpanel"
            aria-labelledby={`tab-${activeNode.id}`}
            className="lg:col-span-5 rounded-3xl bg-white border border-sky-200 p-4 sm:p-6 lg:p-8 shadow-md relative sticky top-28"
          >
            {/* Header */}
            <div className="flex items-center justify-between pb-4 mb-6 border-b border-slate-200/80">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-sky-50 border border-sky-200 flex items-center justify-center text-sky-600">
                  <ActiveIcon className="w-4 h-4" />
                </div>
                <span className="font-mono text-xs font-bold text-sky-700 uppercase tracking-wider">
                  SUBSYSTEM INSPECTOR
                </span>
              </div>
              <span className="font-mono text-[11px] text-slate-500 uppercase">
                {activeNode.tier}
              </span>
            </div>

            <h3 className="font-display font-bold text-xl sm:text-2xl text-slate-900 mb-2">
              {activeNode.title}
            </h3>

            <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80 font-mono text-xs text-slate-700 space-y-1.5 mb-6 break-words">
              <div className="break-words"><span className="text-slate-500">Technologies:</span> <span className="text-sky-700 font-medium break-words">{activeNode.tech}</span></div>
              <div className="break-words"><span className="text-slate-500">Protocols:</span> <span className="text-indigo-700 font-medium break-words">{activeNode.protocols}</span></div>
            </div>

            {/* Operational Role */}
            <div className="mb-6">
              <h4 className="font-mono text-xs uppercase tracking-wider text-slate-500 mb-2">
                Operational Responsibility
              </h4>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-sans">
                {activeNode.role}
              </p>
            </div>

            {/* Key Engineering Decisions */}
            <div className="mb-8">
              <h4 className="font-mono text-xs uppercase tracking-wider text-sky-700 mb-3">
                Key Engineering Decisions &amp; Trade-offs
              </h4>
              <div className="space-y-2.5">
                {activeNode.engineeringDecisions.map((dec, idx) => (
                  <div key={idx} className="flex items-start gap-2.5 text-xs text-slate-700 font-sans leading-normal">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{dec}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Jump to Case Study Trigger */}
            <div className="pt-4 border-t border-slate-200/80">
              <a
                href="#projects"
                onClick={() => onSelectProject && onSelectProject(activeNode.associatedProject)}
                className="w-full inline-flex items-center justify-center min-h-[44px] gap-2 py-3 px-3 sm:px-4 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-mono text-xs tracking-wider uppercase font-bold transition-all shadow-sm text-center"
              >
                <span>View Case Study ({activeNode.projectTitle.split('/')[0].trim()})</span>
                <ExternalLink className="w-3.5 h-3.5 shrink-0" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SystemArchitectureExplorer;
