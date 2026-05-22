/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import {
  TrendingUp,
  LineChart as ChartIcon,
  Layers,
  Sparkles,
  Info,
  CheckCircle2
} from 'lucide-react';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  ReferenceLine
} from 'recharts';
import { FORECAST_MODELS } from '../data';
import { ForecastModelData } from '../types';

// Agency metadata definitions
const AGENCIES = [
  { id: 'noaa', name: 'NOAA (USA)', translation: 'US Climate Simulator', model: 'CFSv2 Dynamical System', color: '#38bdf8', active: true },
  { id: 'ecmwf', name: 'ECMWF (Europe)', translation: 'European Ocean Ensemble', model: 'SEAS5 State Equation', color: '#ec4899', active: true },
  { id: 'bom', name: 'BOM (Australia)', translation: 'Australian Atmosphere Suite', model: 'ACCESS-S2 Variant', color: '#10b981', active: true },
  { id: 'jma', name: 'JMA (Japan)', translation: 'Japanese Marine Simulator', model: 'SINTEX-F Coupled Basin', color: '#f59e0b', active: true },
  { id: 'consensus', name: 'Consensus Average', translation: 'Combined Model Blend', model: 'Unweighted Ensemble Mean', color: '#ef4444', active: true },
];

export default function ForecastCompare() {
  const [visibleAgencies, setVisibleAgencies] = useState<string[]>(
    AGENCIES.map(a => a.id)
  );
  
  const [chartData, setChartData] = useState<ForecastModelData[]>(FORECAST_MODELS);
  const [nino34Anomaly, setNino34Anomaly] = useState<number | null>(null);
  const [liveData, setLiveData] = useState<{ live: boolean; timestamp: string } | null>(null);
  const [isDataLoading, setIsDataLoading] = useState(true);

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
          setNino34Anomaly(liveAnomaly);

          // Dynamically adjust the "May 2026" start point of the forecast models to align with the actual observation!
          const updatedChartData = FORECAST_MODELS.map(d => {
            if (d.month === 'May 2026') {
              return {
                ...d,
                noaa: liveAnomaly,
                ecmwf: liveAnomaly,
                bom: liveAnomaly,
                jma: liveAnomaly,
                consensus: liveAnomaly
              };
            }
            return d;
          });
          setChartData(updatedChartData);
        }
      })
      .catch(err => console.error('Error fetching live indices in ForecastCompare:', err))
      .finally(() => {
        if (active) setIsDataLoading(false);
      });

    return () => { active = false; };
  }, []);

  const toggleAgency = (id: string) => {
    setVisibleAgencies(prev =>
      prev.includes(id)
        ? prev.filter(item => item !== id)
        : [...prev, id]
    );
  };

  // Custom Recharts Tooltip designed for dark themes
  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div id="recharts_custom_tooltip" className="bg-slate-900 border border-slate-800 p-4 rounded-xl shadow-xl space-y-2 text-xs">
          <p className="font-sans font-bold text-slate-300">{label}</p>
          <div className="space-y-1.5 font-mono">
            {payload.map((entry: any) => (
              <div key={entry.name} className="flex items-center justify-between gap-6">
                <span className="flex items-center gap-1.5" style={{ color: entry.stroke }}>
                  <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: entry.stroke }}></span>
                  {entry.name}:
                </span>
                <span className="font-extrabold text-white">+{entry.value.toFixed(2)}°C</span>
              </div>
            ))}
          </div>
        </div>
      );
    }
    return null;
  };

  return (
    <div id="forecast_container" className="space-y-8">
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
                ? 'FORECAST ALIGNED WITH LIVE NOAA OBSERVATIONS' 
                : 'OFFLINE CLIMATE MODEL BASELINE ACTIVE'}
          </span>
        </div>
        {!isDataLoading && liveData && (
          <div className="flex items-center gap-4 text-xs font-mono text-slate-400">
            <span>Observed Week: <strong className="text-white">{liveData.timestamp}</strong></span>
            {nino34Anomaly !== null && (
              <span className="border-l border-slate-800 pl-3">Niño 3.4 SST Anomaly: <strong className="text-red-400">+{nino34Anomaly.toFixed(2)}°C</strong></span>
            )}
          </div>
        )}
      </div>

      {/* Description header */}
      <div id="forecast_header" className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-center">
        <div className="col-span-2 space-y-2">
          <h2 className="text-2xl sm:text-3xl font-sans font-bold tracking-tight text-white flex items-center gap-3">
            <ChartIcon className="h-7 w-7 text-sky-400" />
            6-Month Ensemble SST Forecast Comparison
          </h2>
          <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
            The graphical interface models Sea Surface Temperature (SST) anomaly projections for the key 
            <strong> Niño 3.4 region</strong>. Data contrasts major dynamic ocean-atmosphere forecasting models 
            against the computed multi-model ensemble consensus.
          </p>
        </div>

        <div className="bg-slate-950 border border-slate-800 p-4 rounded-xl flex items-start gap-3">
          <Info className="h-5 w-5 text-indigo-400 shrink-0 mt-0.5" />
          <div className="space-y-1">
            <h5 className="text-xs font-semibold text-slate-300">Predictive Envelope</h5>
            <p className="text-[11px] text-slate-500 leading-normal">
              Agency variances crop up due to atmospheric boundary limits, differing grid densities, and subsurface ocean temperature starting constraints.
            </p>
          </div>
        </div>
      </div>

      {/* Model chart visualizer */}
      <div id="forecast_graph_panel" className="bg-slate-900 border border-slate-800 p-5 sm:p-7 rounded-2xl space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <h4 className="text-base font-bold text-white">Equatorial Pacific Anomaly Trend (°C)</h4>
            <span className="block text-xs font-mono text-slate-500">Baseline climatology derived from 1991-2020 means</span>
          </div>

          <div className="flex items-center gap-2 text-xs bg-red-500/10 border border-red-500/20 text-red-400 px-2.5 py-1 rounded-full font-mono">
            <TrendingUp className="h-3.5 w-3.5" />
            <span>Multi-Model Consensus Peak: +1.96°C</span>
          </div>
        </div>

        {/* The Recharts Chart Canvas */}
        <div id="recharts_wrapper" className="h-[300px] sm:h-[400px] w-full bg-slate-950/40 rounded-xl p-2 sm:p-4 border border-slate-950">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={chartData} margin={{ top: 20, right: 30, left: -20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
              <XAxis dataKey="month" stroke="#64748b" style={{ fontSize: 11, fontFamily: 'monospace' }} />
              <YAxis stroke="#64748b" style={{ fontSize: 11, fontFamily: 'monospace' }} tickFormatter={(val) => `+${val}°C`} domain={[0.5, 2.5]} />
              <Tooltip content={<CustomTooltip />} />
              <ReferenceLine y={1.0} label={{ value: 'Moderate El Niño Threshold (+1.0°C)', fill: '#eab308', fontSize: 10, position: 'top', fontFamily: 'monospace' }} stroke="#eab308" strokeDasharray="4 4" strokeWidth={1} />
              <ReferenceLine y={1.5} label={{ value: 'Strong El Niño Limit (+1.5°C)', fill: '#ea580c', fontSize: 10, position: 'top', fontFamily: 'monospace' }} stroke="#ea580c" strokeDasharray="4 4" strokeWidth={1} />
              <ReferenceLine y={2.0} label={{ value: 'Super El Niño Threshold (+2.0°C)', fill: '#ef4444', fontSize: 10, position: 'top', fontFamily: 'monospace' }} stroke="#ef4444" strokeDasharray="4 4" strokeWidth={1.5} />
              {nino34Anomaly !== null && (
                <ReferenceLine 
                  y={nino34Anomaly} 
                  stroke="#f43f5e" 
                  strokeWidth={2} 
                  strokeDasharray="4 4"
                  label={{ 
                    value: `Observed Live Anomaly (+${nino34Anomaly.toFixed(2)}°C)`, 
                    fill: '#f43f5e', 
                    fontSize: 10, 
                    position: 'bottom', 
                    fontFamily: 'monospace',
                    fontWeight: 'bold'
                  }} 
                />
              )}

              {visibleAgencies.includes('noaa') && (
                <Line type="monotone" dataKey="noaa" name="NOAA (USA)" stroke="#38bdf8" strokeWidth={3} activeDot={{ r: 8 }} />
              )}
              {visibleAgencies.includes('ecmwf') && (
                <Line type="monotone" dataKey="ecmwf" name="ECMWF (Europe)" stroke="#ec4899" strokeWidth={3} activeDot={{ r: 8 }} />
              )}
              {visibleAgencies.includes('bom') && (
                <Line type="monotone" dataKey="bom" name="BOM (Australia)" stroke="#10b981" strokeWidth={3} activeDot={{ r: 8 }} />
              )}
              {visibleAgencies.includes('jma') && (
                <Line type="monotone" dataKey="jma" name="JMA (Japan)" stroke="#f59e0b" strokeWidth={3} activeDot={{ r: 8 }} />
              )}
              {visibleAgencies.includes('consensus') && (
                <Line type="monotone" dataKey="consensus" name="Consensus Average" stroke="#ef4444" strokeWidth={4} strokeDasharray="2 2" activeDot={{ r: 10 }} />
              )}
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Legend buttons for dataset highlight toggles */}
        <div id="agency_controls" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          {AGENCIES.map((agency) => {
            const isVisible = visibleAgencies.includes(agency.id);
            return (
              <button
                id={`agency_btn_${agency.id}`}
                key={agency.id}
                onClick={() => toggleAgency(agency.id)}
                className={`p-3.5 rounded-xl border text-left transition-all flex flex-col justify-between cursor-pointer ${
                  isVisible
                    ? 'bg-slate-950 border-slate-700/60'
                    : 'bg-slate-900/40 border-slate-800/40 opacity-40'
                }`}
              >
                <div className="flex items-center justify-between w-full">
                  <div className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full shrink-0" style={{ backgroundColor: agency.color }}></span>
                    <span className="text-xs font-bold text-white leading-none">{agency.translation}</span>
                  </div>
                  {isVisible && <CheckCircle2 className="h-4 w-4 text-slate-400" />}
                </div>
                <span className="block text-[10px] font-mono text-slate-400 mt-2">{agency.name} ({agency.model})</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Visual Thresholds Guide for Laypeople */}
      <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl space-y-4">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-orange-500/10 text-orange-400">
            <Info className="h-5 w-5" />
          </div>
          <div>
            <h4 className="text-sm font-sans font-bold text-white">📈 Quick Guide: What Do the Temperature Threshold Lines Mean?</h4>
            <p className="text-xs text-slate-400">The ocean surface temperature index (Niño 3.4) tracks deviations from long-term normal values.</p>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
          <div className="bg-slate-950/40 p-4 rounded-xl border border-yellow-500/20 space-y-1">
            <span className="font-bold text-yellow-400 block">+1.0°C (Moderate El Niño)</span>
            <p className="text-slate-300 leading-relaxed">
              Equatorial ocean waters are moderately warmer than normal. Atmospheric wind systems begin to slow down. Noticeable rainfall shifts start to alter regional agricultural patterns.
            </p>
          </div>
          <div className="bg-slate-950/40 p-4 rounded-xl border border-orange-500/20 space-y-1">
            <span className="font-bold text-orange-400 block">+1.5°C (Strong El Niño)</span>
            <p className="text-slate-300 leading-relaxed">
              Widespread oceanic warming. Significant global weather anomalies take hold: dry winter periods over Australia, monsoon delays in Asia, and wetter subtropical conditions in North America.
            </p>
          </div>
          <div className="bg-slate-950/40 p-4 rounded-xl border border-red-500/20 space-y-1">
            <span className="font-bold text-red-400 block">+2.0°C (Super El Niño)</span>
            <p className="text-slate-300 leading-relaxed">
              Extreme warming triggering extensive maritime ecosystem stress, severe coral bleaching, deep-seated atmospheric shifts, and devastating flooding storms in coastal South America.
            </p>
          </div>
        </div>
      </div>

      {/* Meteorological Insight commentary */}
      <div id="analysis_narrative" className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl space-y-4">
          <span className="text-xs font-mono font-bold tracking-widest text-sky-400 uppercase block">MODEL DEVIATIONS</span>
          <h4 className="text-lg font-bold text-white">Dynamic Model Disparity Analysis</h4>
          <p className="text-sm text-slate-300 leading-relaxed font-normal">
            Evaluating the model splits reveals that Europe's <strong>ECMWF system (SEAS5)</strong> leans more aggressive, projecting peak anomalies climbing up to **+2.24°C** centering on August/September 2026. This would solidly categorize this event within <strong>Super El Niño (Extreme)</strong> criteria.
          </p>
          <p className="text-sm text-slate-300 leading-relaxed font-normal">
            Conversely, Australia's <strong>BOM ACCESS-S2</strong> model suggests a shorter peak sequence, topping out plateaued at **+1.82°C** before showing a gradual decline towards late October.
          </p>
        </div>

        <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl space-y-4">
          <span className="text-xs font-mono font-bold tracking-widest text-red-400 uppercase block">CONSENSUS OUTLOOK</span>
          <h4 className="text-lg font-bold text-white">Critical Thermal Phase Indicators</h4>
          <div className="space-y-3 text-xs sm:text-sm text-slate-300">
            <div className="flex items-start gap-2.5">
              <span className="h-4 w-4 bg-red-400/10 text-red-400 font-mono text-[10px] font-extrabold rounded-full flex items-center justify-center shrink-0 mt-0.5">1</span>
              <span><strong>May - July:</strong> Extreme anomalous ocean heating gathers momentum as massive equatorial Kelvin waves finish physical propagation towards the American coast.</span>
            </div>
            <div className="flex items-start gap-2.5">
              <span className="h-4 w-4 bg-orange-400/10 text-orange-400 font-mono text-[10px] font-extrabold rounded-full flex items-center justify-center shrink-0 mt-0.5">2</span>
              <span><strong>August - September:</strong> Inter-model peak consensus. Cumulative oceanography charts suggest the event will maximize intensity at **+1.96°C** anomaly in September 2026.</span>
            </div>
            <div className="flex items-start gap-2.5">
              <span className="h-4 w-4 bg-yellow-400/10 text-yellow-400 font-mono text-[10px] font-extrabold rounded-full flex items-center justify-center shrink-0 mt-0.5">3</span>
              <span><strong>October - Winter:</strong> High probability of sustained meteorological teleconnections through early 2027, locking in major atmospheric jet displacements.</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

