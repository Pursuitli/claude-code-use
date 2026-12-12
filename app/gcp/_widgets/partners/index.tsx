'use client';
import type { ComponentType } from 'react';
import { FixedPrice, ProjectPnl, Utilization } from './calcA';
import { Consumption, PartnerRevenue, PresalesPayback } from './calcB';
import { Pyramid } from './Pyramid';
import { IncentiveMap } from './IncentiveMap';

/** Widgets of this module, addressed from content as 'partners/<key>'. */
export const widgets: Record<string, ComponentType<any>> = {
  'project-pnl': ProjectPnl,
  utilization: Utilization,
  'fixed-price': FixedPrice,
  'partner-revenue': PartnerRevenue,
  consumption: Consumption,
  'presales-payback': PresalesPayback,
  pyramid: Pyramid,
  'incentive-map': IncentiveMap,
};
