'use client';
import type { ComponentType } from 'react';
import { Equivalence } from './Equivalence';
import { Layers } from './Layers';
import { Scorecard } from './Scorecard';
import { Radar } from './Radar';
import { Numbers } from './Numbers';

/** Widgets of this module, addressed from content as 'competitive/<key>'. */
export const widgets: Record<string, ComponentType<any>> = {
  equivalence: Equivalence,
  layers: Layers,
  scorecard: Scorecard,
  radar: Radar,
  numbers: Numbers,
};
