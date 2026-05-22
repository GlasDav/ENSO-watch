/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import {
  History,
  Info,
  Calendar,
  Layers,
  Award,
  CheckCircle,
  HelpCircle
} from 'lucide-react';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  ReferenceLine
} from 'recharts';
import { HISTORICAL_DATA } from '../data';

const HISTORICAL_YEARS = [
  { id: 'year1982', label: '1982 - 1983 Event', stroke: '#10b981', desc: 'The "Challenger" El Niño, featuring unprecedented eastern storm floods.', peak: '+2.20°C' },
  { id: 'year1997', label: '1997 - 1998 Event', stroke: '#ef4444', desc: 'SST anomalies catalyzed global extreme rainfall and fire spells.', peak: '+2.50°C' },
  { id: 'year2015', label: '2015 - 2016 Event', stroke: '#8b5cf6', desc: 'Record breaking ocean heat content and severe coral bleaching.', peak: '+2.60°C' },
  { id: 'year2023', label: '2023 - 2024 Event', stroke: '#06b6d4', desc: 'Equatorial surge coupled with record warm global background oceans.', peak: '+2.00°C' },
  { id: 'currentYear', label: 'Current 2026 Cycle', stroke: '#ffffff', desc: 'Active developing event. Dotted line projects post-May estimates.', peak: '+1.96°C (Est)' },
];

export default function HistoricalSuper() {
  const [activeYears, setActiveYears] = useState<string[]>(
    HISTORICAL_YEARS.map(y => y.id)
  );

  const [chartData, setChartData] = useState<any[]>(() => {
    return HISTORICAL_DATA.map(d => {
      const isObserved = d.monthIndex <= 3; // Mar=1, Apr=2, May=3
      const isProjected = d.monthIndex >= 3; // May=3, Jun=4, Jul=5...
      return {
        ...d,
        currentYearObserved: isObserved ? d.currentYear : null,
        currentYearProjected: isProjected ? d.currentYear : null,
      };
    });
  });

  const [liveData, setLiveData] = useState<{ live: boolean; timestamp: string } | null>(null);
  const [isDataLoading, setIsDataLoading] = useState(true);

  // Synchronize dynamic May anomaly anomaly data from the live NOAA endpoint on mount
  useEffect(() => {
    let active = true;
    fetch('/api/el-nino/indices')
      .then(res => res.json())
      .then(data => {
        if (!active) return;
        if (data && data.success) {
          setLiveData({
            live: data.live,
            timestamp: data.timestamp
          });
          const liveAnomaly = data.regions.nino34.ssta;

          // Dynamically adjust the Month 3 (May) observed anomaly to match the actual observation!
          const updatedChartData = HISTORICAL_DATA.map(d => {
            let val = d.currentYear;
            if (d.monthIndex === 3) {
              val = liveAnomaly;
            }
            const isObserved = d.monthIndex <= 3;
            const isProjected = d.monthIndex >= 3;
            return {
              ...d,
              currentYear: val,
              currentYearObserved: isObserved ? val : null,
              currentYearProjected: isProjected ? val : null,
            };
          });
          setChartData(updatedChartData);
        }
      })
      .catch(err => console.error('Error fetching live indices in HistoricalSuper:', err))
      .finally(() => {
        if (active) setIsDataLoading(false);
      });

    return () => { active = false; };
  }, []);

  const toggleYear = (id: string) => {
    setActiveYears(prev =>
      prev.includes(id)
        ? prev.filter(y => y !== id)
        : [...prev, id]
    );
  };

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      // Find matching index row in data to show formal month
      const row = chartData.find(d => d.monthLabel === label);
      const formalLabel = row ? `Month ${row.monthIndex}: ${row.monthLabel}` : label;

      return (
        <div id="recharts_hist_tooltip" className="bg-slate-900 border border-slate-800 p-4 rounded-xl shadow-xl space-y-2 text-xs">
          <p className="font-sans font-bold text-slate-300">{formalLabel} of Cycle</p>
          <div className="space-y-1.5 font-mono">
            {payload.map((entry: any) => {
              let key = entry.dataKey;
              let customSuffix = '';
              if (key === 'currentYearObserved') {
                key = 'currentYear';
                customSuffix = ' (Observed)';
              } else if (key === 'currentYearProjected') {
                key = 'currentYear';
                customSuffix = ' (Projected)';
              }
              const yearConfig = HISTORICAL_YEARS.find(y => y.id === key);
              const baseLabel = yearConfig ? yearConfig.label.replace(' Event', '') : entry.name;
              const labelText = `${baseLabel}${customSuffix}`;
              return (
                <div key={entry.dataKey} className="flex items-center justify-between gap-6">
                  <span className="flex items-center gap-1.5" style={{ color: entry.stroke }}>
                    <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: entry.stroke }}></span>
                    {labelText}:
                  </span>
                  <span className="font-extrabold text-white">+{entry.value.toFixed(2)}°C</span>
                </div>
              );
            })}
          </div>
        </div>
      );
    }
    return null;
  };

  return (
    <div id="historical_container" className="space-y-8">
      {/* Live Ingestion Telemetry Badge */}
      <div className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-xl bg-slate-900/60 border border-slate-900/80">
        <div className="flex items-center gap-2.5">
          {isDataLoading ? (
            <span className="flex h-2.5 w-2.5 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-orange-500"></span>
            </span>
          ) : liveData?.live ? (
            <span className="flex h-2.5 w-2.5 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
            </span>
          ) : (
            <span className="flex h-2.5 w-2.5 relative">
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-yellow-500"></span>
            </span>
          )}
          <span className="text-xs font-mono font-bold tracking-wider text-slate-300">
            {isDataLoading 
              ? 'SYNCHRONIZING WITH NOAA OBSERVATION SYSTEM...' 
              : liveData?.live 
                ? 'HISTORICAL COMPARISON GRAPH ALIGNED WITH LIVE OBSERVATIONS' 
                : 'OFFLINE CLIMATE MODEL BASELINE ACTIVE'}
          </span>
        </div>
        {!isDataLoading && liveData && (
          <div className="flex items-center gap-4 text-xs font-mono text-slate-400">
            <span>Observed Week: <strong className="text-white">{liveData.timestamp}</strong></span>
          </div>
        )}
      </div>

      {/* Header Panel */}
      <div id="historical_header" className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-center">
        <div className="col-span-2 space-y-2">
          <h2 className="text-2xl sm:text-3xl font-sans font-bold tracking-tight text-white flex items-center gap-3">
            <History className="h-7 w-7 text-sky-400" />
            Comparison with Historical Super El Niños
          </h2>
          <p className="text-slate-400 text-sm sm:text-base leading-relaxed font-normal">
            Aligns the 2026 development timeline chronologically alongside previous premium <strong>"Super El Niño"</strong> events. 
            All cycles start at Month 1 (March of the development year) and extend to Month 12 (February of the subsequent peak year) to isolate historical growth profiles.
          </p>
        </div>

        <div className="bg-slate-950 border border-slate-800 p-4 rounded-xl flex items-start gap-3">
          <Award className="h-5 w-5 text-yellow-400 shrink-0 mt-0.5" />
          <div className="space-y-1">
            <h5 className="text-xs font-semibold text-slate-300">"Super" Class Event</h5>
            <p className="text-[11px] text-slate-500 leading-normal font-normal">
              An event is termed a "Super El Niño" when peak anomalies in Niño 3.4 exceed **+2.0°C** for consecutive rolling seasons.
            </p>
          </div>
        </div>
      </div>

      {/* Main Chart Card */}
      <div id="historical_graph_card" className="bg-slate-900 border border-slate-800 p-5 sm:p-7 rounded-2xl space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <span className="text-[10px] font-mono tracking-wider font-extrabold text-slate-500 uppercase">CHRONOLOGICAL ALIGNMENT MODEL</span>
            <h4 className="text-base font-bold text-white">Month-by-Month Peak Growth Curve comparison</h4>
          </div>

          <div className="bg-slate-950 px-3.5 py-1.5 rounded-lg border border-slate-800 flex items-center gap-2">
            <Calendar className="h-4 w-4 text-cyan-400" />
            <span className="text-xs font-mono text-slate-300 font-semibold">Active Basin Transition</span>
          </div>
        </div>

        {/* Recharts chart component */}
        <div id="recharts_hist_wrapper" className="h-[300px] sm:h-[400px] w-full bg-slate-950/40 rounded-xl p-2 sm:p-4 border border-slate-950">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={chartData} margin={{ top: 15, right: 30, left: -20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
              <XAxis dataKey="monthLabel" stroke="#64748b" style={{ fontSize: 11, fontFamily: 'monospace' }} />
              <YAxis stroke="#64748b" style={{ fontSize: 11, fontFamily: 'monospace' }} tickFormatter={(val) => `+${val}°C`} domain={[-0.2, 2.8]} />
              <Tooltip content={<CustomTooltip />} />
              <ReferenceLine y={2.0} stroke="#ef4444" strokeDasharray="3 3" label={{ value: 'Extreme anomaly border (+2.0°C)', fill: '#ef4444', fontSize: 10, position: 'top', fontFamily: 'monospace' }} />

              {activeYears.includes('year1982') && (
                <Line type="monotone" dataKey="year1982" stroke="#10b981" strokeWidth={2.5} activeDot={{ r: 6 }} dot={{ r: 3 }} />
              )}
              {activeYears.includes('year1997') && (
                <Line type="monotone" dataKey="year1997" stroke="#ef4444" strokeWidth={2.5} activeDot={{ r: 6 }} dot={{ r: 3 }} />
              )}
              {activeYears.includes('year2015') && (
                <Line type="monotone" dataKey="year2015" stroke="#8b5cf6" strokeWidth={2.5} activeDot={{ r: 6 }} dot={{ r: 3 }} />
              )}
              {activeYears.includes('year2023') && (
                <Line type="monotone" dataKey="year2023" stroke="#06b6d4" strokeWidth={2.5} activeDot={{ r: 6 }} dot={{ r: 3 }} />
              )}
              
              {/* Split current year rendering: solid up to Month 3 (May), dotted beyond Month 3 (May) */}
              {activeYears.includes('currentYear') && (
                <Line type="monotone" dataKey="currentYearObserved" stroke="#ffffff" strokeWidth={4} activeDot={{ r: 8 }} dot={{ r: 5 }} />
              )}
              {activeYears.includes('currentYear') && (
                <Line type="monotone" dataKey="currentYearProjected" stroke="#ffffff" strokeWidth={4} strokeDasharray="6 6" activeDot={{ r: 8 }} dot={{ r: 5 }} />
              )}
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Legend / Toggles Grid */}
        <div id="hist_toggles" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 pt-2">
          {HISTORICAL_YEARS.map((y) => {
            const isSelected = activeYears.includes(y.id);
            return (
              <button
                id={`hist_toggle_${y.id}`}
                key={y.id}
                onClick={() => toggleYear(y.id)}
                className={`p-4 rounded-xl border text-left transition-all space-y-3 cursor-pointer ${
                  isSelected
                    ? 'bg-slate-950 border-slate-700/60'
                    : 'bg-slate-900/40 border-slate-800/40 opacity-40'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="h-3 w-3 rounded-full" style={{ backgroundColor: y.stroke }}></span>
                    <span className="text-xs font-extrabold text-white">{y.label}</span>
                  </div>
                  {isSelected && <CheckCircle className="h-4 w-4 text-slate-400" />}
                </div>

                <p className="text-[10px] text-slate-400 leading-normal font-normal">
                  {y.desc}
                </p>

                <div className="flex items-center justify-between text-[11px] font-mono pt-1">
                  <span className="text-slate-500">Peak Anomaly:</span>
                  <span className="font-bold text-white uppercase">{y.peak}</span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Super El Niño Threshold Plain English Guide */}
      <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl space-y-4">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-red-500/10 text-red-400">
            <Info className="h-5 w-5" />
          </div>
          <div>
            <h3 className="text-sm font-sans font-bold text-white">🌊 Understanding the +2.0°C "Super El Niño" Threshold</h3>
            <p className="text-xs text-slate-400">Why does a simple two-degree ocean warming shift global weather so dramatically?</p>
          </div>
        </div>
        <p className="text-xs text-slate-300 leading-relaxed font-normal">
          In climatology, a <strong>+2.0°C anomaly</strong> is not just "slightly warmer weather" — it represents an enormous accumulation of heat energy across thousands of miles of equatorial ocean. 
          When this threshold is crossed, the standard Pacific trade winds completely collapse or reverse. This locks the ocean and the atmosphere into a self-strengthening cycle, 
          moving massive tropical thunderstorms thousands of miles eastward. The result is severe floods in the Americas, major droughts in Australia and Southeast Asia, and severe disruption to marine life food chains worldwide.
        </p>
      </div>

      {/* Narrative Comparative Analysis */}
      <div id="historic_narratives" className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl space-y-4">
          <span className="text-xs font-mono font-bold tracking-widest text-sky-400 uppercase block">CLIMATOLOGIST INSIGHTS</span>
          <h4 className="text-lg font-bold text-white">How does 2026 stack up against 1997 and 2015?</h4>
          <p className="text-sm text-slate-300 leading-relaxed font-normal">
            During Month 3 (May equivalent), the **current 2026 cycle stands at +1.62°C**. This is remarkably higher than the equivalent period for <strong>2015 (+1.10°C)</strong> and <strong>1982 (+0.60°C)</strong>, and maps extremely close to the extreme ascent gradient of <strong>1997 (+1.40°C)</strong>.
          </p>
          <p className="text-sm text-slate-300 leading-relaxed font-normal">
            This lightning-fast onset is fueled by consecutive westerly wind bursts, triggering substantial subsurface heat discharges along the thermocline conveyor belt. In short, the event has locked in much earlier than typical historical counterparts.
          </p>
        </div>

        <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl space-y-4">
          <span className="text-xs font-mono font-bold tracking-widest text-emerald-400 uppercase block">2023-24 CONTRAST</span>
          <h4 className="text-lg font-bold text-white">The Background Warming Factor</h4>
          <p className="text-sm text-slate-300 leading-relaxed font-normal">
            Unlike 1997-98, where global background sea temperatures were closer to legacy averages, the recent <strong>2023-24 sequence (+2.0°C peak)</strong> and the **active 2026 cycle** are taking place on top of record-breaking warmth worldwide.
          </p>
          <p className="text-sm text-slate-300 leading-relaxed font-normal">
            This means even if absolute anomaly thresholds remain slightly below the historic **+2.60°C peak set in 2015**, the actual thermal impact on coral reefs, marine kelp beds, and coastal mountain rain clouds is expected to be more severe due to pre-existing background heat.
          </p>
        </div>
      </div>
    </div>
  );
}
