'use client';

import type { ReportKey } from '@/lib/reports/catalog';
import CareerDoc from './CareerDoc';
import ChildDoc from './ChildDoc';
import ForecastDoc from './ForecastDoc';
import GlobalDoc from './GlobalDoc';
import HoroscopeDoc from './HoroscopeDoc';
import LoveCalendarDoc from './LoveCalendarDoc';
import PortraitDoc from './PortraitDoc';
import SolarReturnDoc from './SolarReturnDoc';
import SynastryDoc from './SynastryDoc';
import type { DocProps } from './types';

/** The document for each report, drawn full for the samples. */
export const REPORT_DOCS: Record<ReportKey, (p: DocProps) => React.ReactNode> = {
  portrait: (p) => <PortraitDoc profile={p.a} full={p.full} />,
  career: (p) => <CareerDoc {...p} />,
  child: (p) => <ChildDoc {...p} />,
  'horoscope-2027': (p) => <ForecastDoc {...p} kind="horoscope-2027" />,
  month: (p) => <ForecastDoc {...p} kind="month" />,
  season: (p) => <ForecastDoc {...p} kind="season" />,
  'year-detailed': (p) => <ForecastDoc {...p} kind="year-detailed" />,
  'two-year': (p) => <ForecastDoc {...p} kind="two-year" />,
  year: (p) => <ForecastDoc {...p} kind="year" />,
  'solar-return': (p) => <SolarReturnDoc {...p} />,
  synastry: (p) => <SynastryDoc a={p.a} b={p.b!} full={p.full} />,
  'synastry-global': (p) => <GlobalDoc {...p} />,
  'love-calendar': (p) => <LoveCalendarDoc {...p} />,
  horoscope: (p) => <HoroscopeDoc {...p} />,
};
