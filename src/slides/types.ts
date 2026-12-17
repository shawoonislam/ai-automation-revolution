import type { ComponentType } from 'react';
import type { LucideIcon } from 'lucide-react';

export interface SlideProps {
  /** Current animation step: 0 = opening hook, 1..steps = content reveals. */
  step: number;
  reduced: boolean;
}

export type SlideLayout = 'default' | 'workspace' | 'hero';

export interface SlideDef {
  id: number;
  chapter: number;
  title: string;
  hook: string;
  /** Number of content steps (not counting the final audience question). */
  steps: number;
  stepLabels: string[];
  question: string;
  notes: string[];
  icon: LucideIcon;
  layout?: SlideLayout;
  bonus?: boolean;
  Component: ComponentType<SlideProps>;
}
