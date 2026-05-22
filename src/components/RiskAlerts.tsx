/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import {
  ShieldAlert,
  Calendar,
  AlertTriangle,
  Locate,
  Coins,
  Droplets,
  Sprout,
  Compass,
  CheckCircle,
  HelpCircle,
  ChevronRight
} from 'lucide-react';
import { RISK_ITEMS, RISK_CALENDAR } from '../data';

export default function RiskAlerts() {
  const [selectedTimelineIndex, setSelectedTimelineIndex] = useState(1); // Default to Jun-Jul 2026
  const activePeriod = RISK_CALENDAR[selectedTimelineIndex];

  const getSeverityBadgeColor = (severity: string) => {
    switch (severity) {
      case 'Critical': return 'bg-red-500/15 text-red-400 border border-red-500/30';
      case 'High': return 'bg-orange-500/15 text-orange-400 border border-orange-500/30';
      case 'Medium': return 'bg-yellow-500/15 text-yellow-500 border border-yellow-500/30';
      default: return 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30';
    }
  };

  const getCalendarStatusStyle = (status: string) => {
    switch (status) {
      case 'critical': return 'border-l-4 border-red-500 bg-red-950/15';
      case 'high': return 'border-l-4 border-orange-500 bg-orange-950/15';
      case 'medium': return 'border-l-4 border-yellow-500 bg-yellow-950/15';
      default: return 'border-l-4 border-emerald-500 bg-emerald-950/10';
    }
  };

  const getCircleStatusBg = (status: string) => {
    switch (status) {
      case 'critical': return 'bg-red-500';
      case 'high': return 'bg-orange-500';
      case 'medium': return 'bg-yellow-500';
      default: return 'bg-emerald-500';
    }
  };

  return (
    <div id="risk_container" className="space-y-8">
      {/* Header and overview */}
      <div id="risk_header" className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-center">
        <div className="col-span-2 space-y-2">
          <h2 className="text-2xl sm:text-3xl font-sans font-bold tracking-tight text-white flex items-center gap-3">
            <ShieldAlert className="h-7 w-7 text-sky-400" />
            Vulnerability Portfolio & Risk Calendar
          </h2>
          <p className="text-slate-400 text-sm sm:text-base leading-relaxed font-normal">
            Mapping environmental, agricultural, and socio-economic risks activated by this severe El Niño cycle. 
            Select specific quarters on the calendar to see detailed geographic progression indicators.
          </p>
        </div>

        <div className="bg-slate-950 border border-slate-800 p-4 rounded-xl flex items-start gap-3">
          <AlertTriangle className="h-5 w-5 text-orange-400 shrink-0 mt-0.5" />
          <div className="space-y-1">
            <h5 className="text-xs font-semibold text-slate-300">Agricultural Security Alert</h5>
            <p className="text-[11px] text-slate-500 leading-normal font-normal">
              A Strong El Niño alters standard growing seasons. Preparations are required across high-alert food export basins.
            </p>
          </div>
        </div>
      </div>

      {/* Interactive Month-by-Month Risk Path Calendar Slider */}
      <div id="interactive_calendar_section" className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-5">
          <div className="space-y-1">
            <h3 className="text-lg font-sans font-bold text-white flex items-center gap-2">
              <Calendar className="h-5 w-5 text-sky-400" />
              Dynamic ENSO Timeline Progression Calendar
            </h3>
            <span className="block text-xs font-mono text-slate-500">Toggle month ranges below to observe regional vulnerability shifts</span>
          </div>

          <div className="flex flex-wrap gap-2">
            {RISK_CALENDAR.map((p, index) => (
              <button
                id={`calendar_timeline_btn_${p.id}`}
                key={p.id}
                onClick={() => setSelectedTimelineIndex(index)}
                className={`px-3 py-2 text-xs font-semibold rounded-lg transition-all ${
                  selectedTimelineIndex === index
                    ? 'bg-sky-500 text-slate-950 shadow-lg shadow-sky-500/10'
                    : 'bg-slate-950 text-slate-400 hover:text-white hover:bg-slate-800/80'
                }`}
              >
                {p.month}
              </button>
            ))}
          </div>
        </div>

        {/* Selected Period Vulnerabilities Grid */}
        <div id="progress_grid" className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {activePeriod.regions.map((reg, idx) => (
            <div
              id={`period_reg_${idx}`}
              key={reg.name}
              className={`p-5 rounded-2xl border border-slate-800 transition-all ${getCalendarStatusStyle(reg.status)}`}
            >
              <div className="flex items-center justify-between gap-4 mb-3">
                <div className="flex items-center gap-2.5">
                  <span className={`h-2.5 w-2.5 rounded-full ${getCircleStatusBg(reg.status)}`}></span>
                  <h4 className="text-sm font-sans font-bold text-white">{reg.name}</h4>
                </div>
                <span className="font-mono text-[9px] font-bold tracking-widest text-slate-400 uppercase bg-slate-950 px-2 py-0.5 rounded border border-slate-800">
                  {reg.status} risk
                </span>
              </div>
              <p className="text-sm font-medium text-slate-200 mb-2">{reg.hazard}</p>
              <p className="text-xs text-slate-400 leading-relaxed font-normal">{reg.details}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Portfolio of Regional Impact Matrices (Bento / Cards List) */}
      <div id="risk_matrices_section" className="space-y-6">
        <div className="space-y-1">
          <h3 className="text-xl font-sans font-bold text-white flex items-center gap-2">
            <Locate className="h-5 w-5 text-red-400" />
            Global Regional Impact Matrices
          </h3>
          <p className="text-sm text-slate-400">
            A granular catalog documenting primary atmospheric hazards, crop security threats, and supply line vulnerabilities per sector.
          </p>
        </div>

        <div id="vulnerability_list" className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {RISK_ITEMS.map((item) => (
            <div
              id={`portfolio_card_${item.id}`}
              key={item.id}
              className="bg-slate-900 border border-slate-800 hover:border-slate-700/80 transition-all rounded-2xl p-6 sm:p-8 flex flex-col justify-between gap-6"
            >
              <div className="space-y-4">
                {/* Header info */}
                <div className="flex items-start justify-between gap-4">
                  <div className="space-y-1.5">
                    <span className="text-[10px] font-mono text-slate-500 uppercase">{item.timelineKey}</span>
                    <h4 className="text-lg font-sans font-bold text-white leading-tight">{item.region}</h4>
                  </div>
                  <div className={`px-2.5 py-1 text-xs font-semibold rounded-full shrink-0 ${getSeverityBadgeColor(item.severity)}`}>
                    {item.severity}
                  </div>
                </div>

                <div className="pb-3 border-b border-slate-800 bg-slate-950/20 rounded-lg p-3.5 border border-slate-800/40">
                  <p className="text-xs text-slate-500 font-mono uppercase mb-1">Atmospheric Hazard Mechanism</p>
                  <p className="text-sm font-semibold text-slate-300">{item.hazard}</p>
                  <p className="text-xs text-slate-400 mt-1.5 font-normal leading-relaxed">{item.description}</p>
                </div>
              </div>

              {/* Action grid (Agri & Econ) */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="space-y-1.5 p-3 rounded-xl bg-slate-950/40 border border-slate-950">
                  <span className="flex items-center gap-1.5 text-xs text-emerald-400 font-bold">
                    <Sprout className="h-3.5 w-3.5 text-emerald-500" />
                    Agricultural Stress
                  </span>
                  <p className="text-[11px] text-slate-300 leading-normal font-normal">
                    {item.agriculturalImpact}
                  </p>
                </div>

                <div className="space-y-1.5 p-3 rounded-xl bg-slate-950/40 border border-slate-950">
                  <span className="flex items-center gap-1.5 text-xs text-teal-400 font-bold">
                    <Coins className="h-3.5 w-3.5 text-teal-500" />
                    Economic Liability
                  </span>
                  <p className="text-[11px] text-slate-300 leading-normal font-normal">
                    {item.economicRisk}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
