'use client';

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { useGSAP } from '@gsap/react';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP);
  ScrollTrigger.config({ ignoreMobileResize: true });
  gsap.defaults({ ease: 'expo.out', duration: 1 });
}

/**
 * Decisão do dono do site: animar SEMPRE, mesmo quando o computador do visitante pede
 * "reduzir movimento" (opção "Efeitos de animação" desligada no Windows, comum em PCs de empresa).
 * Para voltar a respeitar essa preferência, mude para true. As versões sem animação de cada
 * seção continuam no código e passam a valer de novo.
 */
const RESPEITAR_REDUZIR_MOVIMENTO = false;

export function semMovimento() {
  if (!RESPEITAR_REDUZIR_MOVIMENTO || typeof window === 'undefined') return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export { gsap, ScrollTrigger, SplitText, useGSAP };
