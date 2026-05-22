/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import {
  Waves,
  TrendingUp,
  History,
  ShieldAlert,
  Clock,
  Compass,
  FileText
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// Subcomponents
import OverviewDashboard from './components/OverviewDashboard';
import ForecastCompare from './components/ForecastCompare';
import HistoricalSuper from './components/HistoricalSuper';
import RiskAlerts from './components/RiskAlerts';

type Pages = 'overview' | 'forecast' | 'historical' | 'risks';

export default function App() {
  const [activeTab, setActiveTab] = useState<Pages>('overview');
  const [utcTime, setUtcTime] = useState('');

  // Keep a live UTC clock running on the header to match climate bulletin standards
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setUtcTime(now.toISOString().replace('T', ' ').substring(0, 19) + ' UTC');
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const renderActiveComponent = () => {
    switch (activeTab) {
      case 'overview':
        return <OverviewDashboard />;
      case 'forecast':
        return <ForecastCompare />;
      case 'historical':
        return <HistoricalSuper />;
      case 'risks':
        return <RiskAlerts />;
      default:
        return <OverviewDashboard />;
    }
  };

  return (
    <div id="app_frame" className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-orange-500/30 selection:text-orange-200">
      
      {/* Upper Navigation Header */}
      <header id="main_header" className="border-b border-slate-900 bg-slate-950/80 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex flex-col sm:flex-row items-center justify-between gap-4">
          
          {/* Logo & Platform Name */}
          <div className="flex items-center gap-3 self-start sm:self-center">
            <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-red-500 via-orange-500 to-sky-500 p-[1px] flex items-center justify-center shadow-lg shadow-orange-500/10">
              <div className="h-full w-full rounded-xl bg-slate-950 flex items-center justify-center">
                <Waves className="h-5 w-5 text-orange-400 animate-[pulse_3s_infinite]" />
              </div>
            </div>
            <div>
              <h1 className="text-base font-bold text-white tracking-tight flex items-center gap-2">
                ENSO PACIFIC TRACKER
                <span className="text-[10px] bg-red-500/15 text-red-400 px-1.5 py-0.5 rounded-md font-mono border border-red-500/30 font-bold uppercase tracking-wider">
                  Diagnostic Alert
                </span>
              </h1>
              <p className="text-[11px] text-slate-400">Integrated Marine-Atmospheric Observation & Forecasts</p>
            </div>
          </div>

          {/* Time & Agency Standard Indicators */}
          <div className="flex items-center gap-4 text-xs font-mono text-slate-400 self-end sm:self-center bg-slate-900/40 px-3.5 py-1.5 rounded-lg border border-slate-900">
            <div className="flex items-center gap-1.5 border-r border-slate-800 pr-3 mr-1">
              <Clock className="h-3.5 w-3.5 text-cyan-400" />
              <span>{utcTime}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Compass className="h-3.5 w-3.5 text-slate-500 animate-[spin_10s_linear_infinite]" />
              <span>Niño 3.4 Grid (120°W-170°W)</span>
            </div>
          </div>
          
        </div>
      </header>

      {/* Main Container Layout */}
      <main id="app_content" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        
        {/* Navigation Tab Rail */}
        <nav id="nav_tab_rail" className="bg-slate-900/60 border border-slate-900 rounded-2xl p-1.5 max-w-2xl flex flex-wrap gap-1">
          <button
            id="tab_btn_overview"
            onClick={() => setActiveTab('overview')}
            className={`flex items-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-semibold rounded-xl transition-all cursor-pointer ${
              activeTab === 'overview'
                ? 'bg-slate-800 text-white shadow-md border-b-[1px] border-orange-500/40'
                : 'text-slate-400 hover:text-white hover:bg-slate-800/40'
            }`}
          >
            <Waves className="h-4 w-4 shrink-0 text-orange-400" />
            <span>Overview Dashboard</span>
          </button>

          <button
            id="tab_btn_forecast"
            onClick={() => setActiveTab('forecast')}
            className={`flex items-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-semibold rounded-xl transition-all cursor-pointer ${
              activeTab === 'forecast'
                ? 'bg-slate-800 text-white shadow-md border-b-[1px] border-sky-400/40'
                : 'text-slate-400 hover:text-white hover:bg-slate-800/40'
            }`}
          >
            <TrendingUp className="h-4 w-4 shrink-0 text-sky-400" />
            <span>6-Month Forecast</span>
          </button>

          <button
            id="tab_btn_historical"
            onClick={() => setActiveTab('historical')}
            className={`flex items-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-semibold rounded-xl transition-all cursor-pointer ${
              activeTab === 'historical'
                ? 'bg-slate-800 text-white shadow-md border-b-[1px] border-emerald-400/40'
                : 'text-slate-400 hover:text-white hover:bg-slate-800/40'
            }`}
          >
            <History className="h-4 w-4 shrink-0 text-emerald-400" />
            <span>Historical Compare</span>
          </button>

          <button
            id="tab_btn_risks"
            onClick={() => setActiveTab('risks')}
            className={`flex items-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-semibold rounded-xl transition-all cursor-pointer ${
              activeTab === 'risks'
                ? 'bg-slate-800 text-white shadow-md border-b-[1px] border-red-500/40'
                : 'text-slate-400 hover:text-white hover:bg-slate-800/40'
            }`}
          >
            <ShieldAlert className="h-4 w-4 shrink-0 text-red-400" />
            <span>Risk Calendar</span>
          </button>
        </nav>

        {/* Dynamic Route View Transitions */}
        <AnimatePresence mode="wait">
          <motion.div
            id="tab_view_animator"
            key={activeTab}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22, ease: 'easeInOut' }}
          >
            {renderActiveComponent()}
          </motion.div>
        </AnimatePresence>

      </main>

      {/* Science Footnotes & Footer */}
      <footer id="app_footer" className="border-t border-slate-900 bg-slate-950 py-10 mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6 text-xs text-slate-500">
          
          <div className="space-y-1 text-center md:text-left">
            <p className="font-semibold text-slate-400">ENSO Pacific Oceans Research Consortium</p>
            <p className="leading-normal max-w-lg">
              Data is updated dynamically from operational diagnostic indices. Predictions are consensus blends from CPC/IRI, ECMWF, JMA, and BOM numerical suites.
            </p>
          </div>

          <div className="flex items-center gap-6 font-mono">
            <a href="#overview_container" className="hover:text-white transition-colors flex items-center gap-1.5">
              <FileText className="h-3.5 w-3.5" />
              <span>Research Bulletin</span>
            </a>
            <span>climatology-ver-4.6</span>
          </div>

        </div>
      </footer>

    </div>
  );
}
