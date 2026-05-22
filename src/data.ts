/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {
  NinoRegion,
  AtmosphericMetrics,
  ForecastModelData,
  HistoricalComparisonData,
  RiskItem,
  RiskCalendarPeriod,
} from './types';

// Real-time ENSO status diagnostic indicators
export const NINO_REGIONS: NinoRegion[] = [
  {
    id: 'nino12',
    name: 'Niño 1+2 (Coastal)',
    coords: '80°W-90°W, 0°-10°S',
    currentAnomaly: 2.1,
    threshold: 0.5,
    status: 'Extreme',
    description: 'Encompasses the coastal waters of Ecuador and Peru. Highly volatile SSTs, directly governing coastal rainfall and Andean mountain runoff.',
  },
  {
    id: 'nino3',
    name: 'Niño 3 (East Pacific)',
    coords: '90°W-150°W, 5°N-5°S',
    currentAnomaly: 1.8,
    threshold: 0.5,
    status: 'Strong',
    description: 'Bridges the coastal waters and center basin. Critical indicator for propagation speed of marine kelp collapse and thermocline depth depression.',
  },
  {
    id: 'nino34',
    name: 'Niño 3.4 (Core ENSO Index)',
    coords: '120°W-170°W, 5°N-5°S',
    currentAnomaly: 1.62,
    threshold: 0.5,
    status: 'Strong',
    description: 'The global standard index region. Used to officially declare El Niño events. Active coupling suggests sustained feedback with Walker Circulation.',
  },
  {
    id: 'nino4',
    name: 'Niño 4 (West Pacific)',
    coords: '150°W-160°E, 5°N-5°S',
    currentAnomaly: 1.15,
    threshold: 0.5,
    status: 'Moderate',
    description: 'Located in the west-central equatorial Pacific. High anomalies here shift convective rainfall from maritime continent eastwards.',
  }
];

export const ATM_METRICS: AtmosphericMetrics = {
  soi: -12.8, // Sustained negative is typical of moderate-to-strong El Nino coupling
  tradeWinds: 'Significantly Weakened / Occasional West Wind Bursts',
  tradeWindAnomaly: -3.5, // m/s anomaly (strong negative = westerly anomalies)
  thermoclineAnomaly: 48, // meters deeper in the eastern Pacific, signaling stored subsurface warmth
  olrAnomaly: -24.5, // W/m2 anomaly (negative matches increased deep cloudiness and heavy storms over Central Pacific)
};

// 6-month numerical model forecasts comparing reputable forecasts (starting May 2026 to October 2026)
export const FORECAST_MODELS: ForecastModelData[] = [
  { month: 'May 2026', noaa: 1.62, ecmwf: 1.62, bom: 1.62, jma: 1.62, consensus: 1.62 },
  { month: 'Jun 2026', noaa: 1.75, ecmwf: 1.82, bom: 1.70, jma: 1.68, consensus: 1.74 },
  { month: 'Jul 2026', noaa: 1.88, ecmwf: 2.05, bom: 1.78, jma: 1.75, consensus: 1.87 },
  { month: 'Aug 2026', noaa: 1.95, ecmwf: 2.15, bom: 1.82, jma: 1.80, consensus: 1.93 },
  { month: 'Sep 2026', noaa: 2.02, ecmwf: 2.24, bom: 1.80, jma: 1.78, consensus: 1.96 },
  { month: 'Oct 2026', noaa: 1.90, ecmwf: 2.12, bom: 1.69, jma: 1.70, consensus: 1.85 },
];

// Historical comparison of super El Niños aligned chronologically by development cycle month.
// Let's align them starting from Month 1 (March of development-start year) up to Month 12 (February of subsequent peak-decline year).
// For the 2026 cycle, months 1-3 are historical measurements, month 4 is May 2026 (current), and 5-12 are forecast blends.
export const HISTORICAL_DATA: HistoricalComparisonData[] = [
  { monthIndex: 1, monthLabel: 'Mar', currentYear: 0.52, year1982: 0.1, year1997: 0.4, year2015: 0.6, year2023: -0.1 },
  { monthIndex: 2, monthLabel: 'Apr', currentYear: 0.95, year1982: 0.3, year1997: 0.9, year2015: 0.8, year2023: 0.2 },
  { monthIndex: 3, monthLabel: 'May', currentYear: 1.62, year1982: 0.6, year1997: 1.4, year2015: 1.1, year2023: 0.5 },
  { monthIndex: 4, monthLabel: 'Jun', currentYear: 1.74, year1982: 0.9, year1997: 1.7, year2015: 1.3, year2023: 0.9 },
  { monthIndex: 5, monthLabel: 'Jul', currentYear: 1.87, year1982: 1.2, year1997: 2.0, year2015: 1.6, year2023: 1.1 },
  { monthIndex: 6, monthLabel: 'Aug', currentYear: 1.93, year1982: 1.4, year1997: 2.2, year2015: 1.9, year2023: 1.3 },
  { monthIndex: 7, monthLabel: 'Sep', currentYear: 1.96, year1982: 1.6, year1997: 2.3, year2015: 2.1, year2023: 1.6 },
  { monthIndex: 8, monthLabel: 'Oct', currentYear: 1.85, year1982: 1.8, year1997: 2.4, year2015: 2.3, year2023: 1.7 },
  { monthIndex: 9, monthLabel: 'Nov', currentYear: null, year1982: 2.1, year1997: 2.5, year2015: 2.4, year2023: 1.9 },
  { monthIndex: 10, monthLabel: 'Dec', currentYear: null, year1982: 2.2, year1997: 2.4, year2015: 2.6, year2023: 2.0 },
  { monthIndex: 11, monthLabel: 'Jan', currentYear: null, year1982: 2.0, year1997: 2.2, year2015: 2.5, year2023: 1.8 },
  { monthIndex: 12, monthLabel: 'Feb', currentYear: null, year1982: 1.7, year1997: 1.9, year2015: 2.2, year2023: 1.5 },
];

// Highlighted risks by geographic sector
export const RISK_ITEMS: RiskItem[] = [
  {
    id: 'risk1',
    region: 'South America (Peru / Ecuador / Colombia)',
    hazard: 'Extreme Coastal Rainfall & Flooding',
    severity: 'Critical',
    timelineKey: 'Oct 2026 - Feb 2027',
    description: 'Widespread convective thunderstorm cells develop in deep maritime boundary layer over the anomalously hot waters of Niño 1+2.',
    agriculturalImpact: 'Destruction of northern crop corridors (grapes, rice, onions); severe soil drainage failures.',
    economicRisk: 'High risk of bridge & road washouts, coastal fishing fleet groundings, severe anchovy fishery depletion from deep thermocline.',
  },
  {
    id: 'risk2',
    region: 'Australia & Maritime Continent',
    hazard: 'Sustained Drought & Bushfire Triggers',
    severity: 'High',
    timelineKey: 'Jun 2026 - Nov 2026',
    description: 'Westerly movement of convective precipitation shifts the Pacific rain belt eastward. Atmospheric sinking motion stabilizes the skies over eastern Australia and Indonesia.',
    agriculturalImpact: 'Drastic decline in wheat crop yields, dry cotton reservoirs, and failure of Indonesian peat oil-palm watering cycles.',
    economicRisk: 'Power grid strains (hydropower deficits in Oceania), severe smoke haze across Southeast Asia, wildfire suppression costs.',
  },
  {
    id: 'risk3',
    region: 'North America (US South & West)',
    hazard: 'Intense Jet Stream Shifts & Torrential Rainfall',
    severity: 'High',
    timelineKey: 'Nov 2026 - Feb 2027',
    description: 'An extended, high-velocity subtropical jet stream routes storms directly across California, the Gulf of Mexico, and Florida.',
    agriculturalImpact: 'Flooded citrus orchards in central CA, saturated soil delaying winter planting cycles.',
    economicRisk: 'Landslide liability in steep coastal ranges, major residential flood insurance claims across southern US states.',
  },
  {
    id: 'risk4',
    region: 'Southeast Asia (Philippines & Thailand)',
    hazard: 'Monsoon Failure & Water Rationing',
    severity: 'Medium',
    timelineKey: 'Jun 2026 - Sep 2026',
    description: 'Delayed onset of southwest monsoon, with critical tropical storm deficits over water supply reservoirs.',
    agriculturalImpact: 'Substandard rice paddy irrigation flooding, sugar cane sucrose density deflation.',
    economicRisk: 'Reservoir levels dropping below urban drinking minimums, municipal power supply balancing with restricted water cooling.',
  },
  {
    id: 'risk5',
    region: 'East Africa (Kenya & Somalia)',
    hazard: 'Abnormally Wet Short-Rains Season',
    severity: 'High',
    timelineKey: 'Oct 2026 - Dec 2026',
    description: 'Positive Indian Ocean Dipole (IOD) coupling with El Niño increases warm Indian Ocean convection, dumping high precip volumes.',
    agriculturalImpact: 'Favourable grass pasture regeneration for livestock, but high risk of localized crop waterlogging and harvest rot.',
    economicRisk: 'Waterborne infectious pathogen outbreaks, rural community isolation from transport failures.',
  }
];

// Interactive calendar cross-referencing months and regional statuses
export const RISK_CALENDAR: RiskCalendarPeriod[] = [
  {
    id: 'rc_may',
    month: 'May 2026',
    regions: [
      { name: 'South America', hazard: 'Fisheries beginning to feel warm-water stress; kelp forest thinning.', status: 'medium', details: 'Coastal sea surface temperature anomalies exceed +2.0°C.' },
      { name: 'Australia & Maritime Continent', hazard: 'Autumn rain deficits starting in southeastern Australia.', status: 'medium', details: 'Sustained negative SOI signals atmospheric changes.' },
      { name: 'North America', hazard: 'No direct wind/rain patterns active.', status: 'low', details: 'Atmospheric atmospheric footprints inactive in Northern Hemisphere spring.' },
      { name: 'Southeast Asia', hazard: 'Haze starting to trigger from deliberate agricultural burning.', status: 'low', details: 'Precipitation is slightly below average.' }
    ]
  },
  {
    id: 'rc_jun_jul',
    month: 'Jun - Jul 2026',
    regions: [
      { name: 'South America', hazard: 'Decline in pelagic fish stocks, forcing industrial anchovy fleet closures.', status: 'high', details: 'Deep sea thermocline blocks upwelling nutrients.' },
      { name: 'Australia & Maritime Continent', hazard: 'Severe winter moisture deficit; vegetation dry-offs.', status: 'high', details: 'Sinking dry air mass caps cloud creation across key zones.' },
      { name: 'North America', hazard: 'Slightly wetter across Atlantic hurricane paths, but suppressed cyclone activity.', status: 'low', details: 'Wind shear over standard Caribbean paths dampens Atlantic hurricanes.' },
      { name: 'Southeast Asia', hazard: 'Substantial drought in Philippines and central Thailand crop lands.', status: 'high', details: 'Slower, sparse monsoon onset restricts deep paddy irrigation.' }
    ]
  },
  {
    id: 'rc_aug_sep',
    month: 'Aug - Sep 2026',
    regions: [
      { name: 'South America', hazard: 'Abnormal high-humidity in coastlines; early mountain drizzle.', status: 'medium', details: 'Marine humidity levels increase, compressing temperature ranges.' },
      { name: 'Australia & Maritime Continent', hazard: 'Elevated bushfire potential in Queensland and NSW forests.', status: 'critical', details: 'Historically dry fuel loads paired with windy, dry afternoon currents.' },
      { name: 'North America', hazard: 'Warm and dry anomalies over northern US and Canada forests.', status: 'medium', details: 'Atmospheric ridge forms, keeping northwestern US dry.' },
      { name: 'Southeast Asia', hazard: 'Water levels reach warning thresholds at major hydroelectric dams.', status: 'high', details: 'Reservoir replenishment falls below 60% of annual averages.' }
    ]
  },
  {
    id: 'rc_oct_nov',
    month: 'Oct - Nov 2026',
    regions: [
      { name: 'South America', hazard: 'Flash mudslides in Ecuador coastal canyons; intensive rains begin.', status: 'critical', details: 'Storm clouds anchor over abnormally hot coastal waters.' },
      { name: 'Australia & Maritime Continent', hazard: 'Failure of springtime rains across eastern crop basins.', status: 'high', details: 'Rainfall averages remain in the lowest decile.' },
      { name: 'North America', hazard: 'Wetter conditions start expanding across southern border states.', status: 'medium', details: 'Subtropical jet shifts south, pushing rain into Southern California.' },
      { name: 'East Africa', hazard: 'Intense flooding storms over Horn of Africa communities.', status: 'high', details: 'Coupling with warm equatorial waters dumps heavy rains.' }
    ]
  },
  {
    id: 'rc_dec_feb',
    month: 'Dec - Feb 2027',
    regions: [
      { name: 'South America', hazard: 'Extreme infrastructure disasters in Peru Andes; flash floods common.', status: 'critical', details: 'Peak El Niño coastal precip coincides with absolute peak warming.' },
      { name: 'Australia & Maritime Continent', hazard: 'Unusually dry summer, high extreme heat waves.', status: 'high', details: 'Dry fuel beds risk active megafire conditions in high summer winds.' },
      { name: 'North America', hazard: 'Atmospheric river storms target California, Texas and Florida.', status: 'critical', details: 'Strong winter subtropical storm conveyor belt unleashes multiple floods.' },
      { name: 'Southeast Asia', hazard: 'Prolonged dry winter monsoon, stress on seasonal crops.', status: 'medium', details: 'Sustained warm anomalies decrease winter soil humidity.' }
    ]
  }
];
