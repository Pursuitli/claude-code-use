'use client';
import type { ComponentType } from 'react';
import { widgets as a } from './a';
import { widgets as b } from './b';
import { widgets as c } from './c';

export const widgets: Record<string, ComponentType<any>> = { ...a, ...b, ...c };
