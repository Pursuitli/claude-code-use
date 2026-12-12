'use client';
import type { ComponentType } from 'react';
import { Dashboard } from './Dashboard';
import { MetricTree } from './MetricTree';
import { Recommendations } from './Recommendations';

/** Widgets of this module, addressed from content as 'ai-native/<key>'.
 *  All three read the same fictional dataset (data.ts); no model is called anywhere. */
export const widgets: Record<string, ComponentType<any>> = {
  'apac-dashboard': Dashboard,
  'ai-recommendations': Recommendations,
  'metric-tree': MetricTree,
};
