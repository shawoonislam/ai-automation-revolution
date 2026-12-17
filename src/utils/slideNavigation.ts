import type { SlideDef } from '../slides/types';

export interface NavState { slide: number; step: number }

/** Total reveal positions for a slide: 0 (hook) .. steps + 1 (audience question). */
export const maxStep = (s: SlideDef) => s.steps + 1;

export function nextPosition(slides: SlideDef[], st: NavState, lastLinear: number): NavState {
  const s = slides[st.slide];
  if (st.step < maxStep(s)) return { slide: st.slide, step: st.step + 1 };
  if (st.slide < lastLinear) return { slide: st.slide + 1, step: 0 };
  return st;
}

export function prevPosition(slides: SlideDef[], st: NavState): NavState {
  if (st.step > 0) return { slide: st.slide, step: st.step - 1 };
  if (st.slide > 0) {
    const p = Math.min(st.slide - 1, slides.length - 1);
    return { slide: p, step: maxStep(slides[p]) };
  }
  return st;
}
