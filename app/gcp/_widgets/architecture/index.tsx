'use client';

import type { ComponentType } from 'react';
import { Simulator } from './Simulator';
import { PaymentJourney } from './PaymentJourney';

/** Widgets of this module, addressed from content as 'architecture/<key>'. */
export const widgets: Record<string, ComponentType<any>> = {
  simulator: Simulator,
  'payment-journey': PaymentJourney,
};
