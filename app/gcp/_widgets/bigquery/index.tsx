'use client';
import type { ComponentType } from 'react';
import { widgets as core } from './core';
import { widgets as a } from './a';
import { widgets as b } from './b';

export const widgets: Record<string, ComponentType<any>> = { ...core, ...a, ...b };
