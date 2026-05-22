/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface NinoRegion {
  id: string;
  name: string;
  coords: string;
  currentAnomaly: number;
  threshold: number;
  status: 'Neutral' | 'Weak' | 'Moderate' | 'Strong' | 'Extreme';
  description: string;
}

export interface AtmosphericMetrics {
  soi: number; // Southern Oscillation Index
  tradeWinds: string; // trade wind speed/status description
  tradeWindAnomaly: number; // m/s anomaly
  thermoclineAnomaly: number; // meters deepened/shoaled
  olrAnomaly: number; // Outgoing Longwave Radiation
}

export interface ForecastModelData {
  month: string;
  noaa: number;
  ecmwf: number;
  bom: number;
  jma: number;
  consensus: number;
}

export interface HistoricalComparisonData {
  monthIndex: number; // 1 to 12
  monthLabel: string; // e.g. "Mar", "Apr", "May"
  currentYear: number | null; // 2026 cycle
  year1982: number; // 1982-83 Super El Nino
  year1997: number; // 1997-98 Super El Nino
  year2015: number; // 2015-16 Super El Nino
  year2023: number; // 2023-24 Super El Nino
}

export interface RiskItem {
  id: string;
  region: string;
  hazard: string;
  severity: 'Low' | 'Medium' | 'High' | 'Critical';
  timelineKey: string; // e.g., "Jun - Aug"
  description: string;
  agriculturalImpact: string;
  economicRisk: string;
}

export interface RiskCalendarPeriod {
  id: string;
  month: string; // e.g. "January"
  regions: {
    name: string;
    hazard: string;
    status: 'low' | 'medium' | 'high' | 'critical';
    details: string;
  }[];
}

export interface ExpertAnalysisRequest {
  query?: string;
  selectedRegion?: string;
  focusedMonth?: string;
}

export interface ExpertAnalysisResponse {
  summary: string;
  atmosphericCoupling: string;
  regionalOutlook: string;
  confidenceScore: number;
  citations: string[];
}
