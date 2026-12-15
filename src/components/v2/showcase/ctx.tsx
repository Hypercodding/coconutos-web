'use client';

import { createContext, useContext, type ReactNode } from 'react';
import type showcase from '../../../../messages/pages/showcase.json';
import type { Action, DemoState, ModuleId } from './demo';

/** The ShowcaseV2 namespace (messages/pages/showcase.json), shaped like its English entry. */
export type ShowcaseT = (typeof showcase)['en'];

export type DialogSpec =
  | { kind: 'quote' }
  | { kind: 'reminder' }
  | { kind: 'invoice'; id: string }
  | { kind: 'payment'; id: string };

export interface DemoCtx {
  s: DemoState;
  t: ShowcaseT;
  locale: string;
  /** Changes the shared state, says what happened (toast + screen reader) and counts it. */
  act: (a: Action, said?: string) => void;
  /** The deal, project, invoice or ticket open in the current module. */
  focus: string | undefined;
  setFocus: (id: string | undefined) => void;
  go: (m: ModuleId, focus?: string) => void;
  open: (d: DialogSpec) => void;
  /** The tour's highlighted target, if a tour step is showing. */
  target: string | null;
}

const Ctx = createContext<DemoCtx | null>(null);

export function DemoProvider({ value, children }: { value: DemoCtx; children: ReactNode }) {
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useDemo() {
  const c = useContext(Ctx);
  if (!c) throw new Error('useDemo outside DemoProvider');
  return c;
}

/** Fills {name} slots in a message. */
export const fmt = (s: string | undefined, v: Record<string, string | number>) =>
  (s ?? '').replace(/\{(\w+)\}/g, (m, k: string) => (k in v ? String(v[k]) : m));

/** Props that mark an element as a tour target, highlighted while its step shows. */
export function tour(name: string, target: string | null) {
  return { 'data-tour': name, 'data-hl': target === name ? '' : undefined };
}
