'use client';
import type { ComponentType } from 'react';
import { StackMap } from './stackmap';
import { AgentConnect } from './connect';
import { VectorChoice } from './vector';
import { Readiness } from './readiness';
import { RagPipeline } from './rag';
import { SeatVsTokens } from './seats';

/** Widgets of this module, addressed from content as 'ai/<key>'. */
export const widgets: Record<string, ComponentType<any>> = {
  stackmap: StackMap,
  'agent-connect': AgentConnect,
  'vector-choice': VectorChoice,
  readiness: Readiness,
  'rag-pipeline': RagPipeline,
  'seat-vs-tokens': SeatVsTokens,
};
