'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import confetti, { type CreateTypes } from 'canvas-confetti';
import { Sparkles, X } from 'lucide-react';
import {
  FESTIVE_CELEBRATE_EVENT,
  SEASON_YEAR,
  isFestiveSeasonActive,
} from '@/lib/festive';

const CONFETTI_COLORS = ['#FFD700', '#DC2626', '#D4A418', '#FFFFFF', '#F59E0B', '#22C55E'];
const SESSION_BURST_KEY = `dx-new-year-burst-${SEASON_YEAR}-v2`;
const SESSION_DISMISS_KEY = `dx-new-year-dismissed-${SEASON_YEAR}-v2`;

export default function NewYearCelebration() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const confettiRef = useRef<CreateTypes | null>(null);
  const timeoutsRef = useRef<number[]>([]);

  const [mounted, setMounted] = useState(false);
  const [visible, setVisible] = useState(false);
  const [isCelebrating, setIsCelebrating] = useState(false);

  const isSeasonActive = mounted && isFestiveSeasonActive();

  const clearScheduled = useCallback(() => {
    timeoutsRef.current.forEach((id) => window.clearTimeout(id));
    timeoutsRef.current = [];
  }, []);

  const launchConfetti = useCallback(() => {
    const instance = confettiRef.current;
    if (!instance) return;

    setIsCelebrating(true);
    clearScheduled();

    // Bold, flashy multi-wave New Year fireworks burst
    const fireSide = (angle: number, originX: number, originY: number, count: number) => {
      instance({
        particleCount: count,
        angle,
        spread: 70,
        startVelocity: 52,
        gravity: 0.85,
        ticks: 260,
        scalar: 1.15,
        shapes: ['star', 'circle', 'square'],
        origin: { x: originX, y: originY },
        colors: CONFETTI_COLORS,
        disableForReducedMotion: true,
      });
    };

    fireSide(60, 0.02, 0.65, 55);
    fireSide(120, 0.98, 0.65, 55);

    const t1 = window.setTimeout(() => {
      fireSide(68, 0.12, 0.5, 45);
      fireSide(112, 0.88, 0.5, 45);
    }, 300);

    const t2 = window.setTimeout(() => {
      instance({
        particleCount: 65,
        spread: 110,
        startVelocity: 38,
        gravity: 0.8,
        ticks: 250,
        scalar: 1.2,
        shapes: ['star', 'circle'],
        origin: { x: 0.5, y: 0.32 },
        colors: CONFETTI_COLORS,
        disableForReducedMotion: true,
      });
    }, 620);

    const t3 = window.setTimeout(() => {
      instance({
        particleCount: 40,
        spread: 95,
        startVelocity: 32,
        gravity: 0.78,
        ticks: 240,
        scalar: 1.1,
        shapes: ['star'],
        origin: { x: 0.3, y: 0.25 },
        colors: CONFETTI_COLORS,
        disableForReducedMotion: true,
      });
      instance({
        particleCount: 40,
        spread: 95,
        startVelocity: 32,
        gravity: 0.78,
        ticks: 240,
        scalar: 1.1,
        shapes: ['star'],
        origin: { x: 0.7, y: 0.25 },
        colors: CONFETTI_COLORS,
        disableForReducedMotion: true,
      });
    }, 950);

    const t4 = window.setTimeout(() => {
      setIsCelebrating(false);
    }, 1600);

    timeoutsRef.current.push(t1, t2, t3, t4);
  }, [clearScheduled]);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted || !isSeasonActive) return;

    const canvas = canvasRef.current;
    if (canvas && !confettiRef.current) {
      confettiRef.current = confetti.create(canvas, {
        resize: true,
        useWorker: false,
      });
    }

    let dismissed = false;
    let alreadyBurst = false;
    try {
      dismissed = sessionStorage.getItem(SESSION_DISMISS_KEY) === 'true';
      alreadyBurst = sessionStorage.getItem(SESSION_BURST_KEY) === 'true';
    } catch {
      // Ignore storage access issues (e.g., strict private browsing)
    }

    if (!dismissed) {
      const showTimer = window.setTimeout(() => setVisible(true), 400);
      timeoutsRef.current.push(showTimer);
    }

    if (!alreadyBurst) {
      const burstTimer = window.setTimeout(() => {
        launchConfetti();
        try {
          sessionStorage.setItem(SESSION_BURST_KEY, 'true');
        } catch {
          // Ignore storage access issues
        }
      }, 700);
      timeoutsRef.current.push(burstTimer);
    }

    const handleCelebrateEvent = () => {
      setVisible(true);
      launchConfetti();
    };
    window.addEventListener(FESTIVE_CELEBRATE_EVENT, handleCelebrateEvent);

    return () => {
      window.removeEventListener(FESTIVE_CELEBRATE_EVENT, handleCelebrateEvent);
      clearScheduled();
      confettiRef.current?.reset();
    };
  }, [mounted, isSeasonActive, launchConfetti, clearScheduled]);

  const handleDismiss = () => {
    setVisible(false);
    try {
      sessionStorage.setItem(SESSION_DISMISS_KEY, 'true');
    } catch {
      // Ignore storage access issues
    }
  };

  if (!mounted || !isSeasonActive) return null;

  return (
    <>
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[60] h-full w-full"
      />

      {visible && (
        <aside
          aria-label={`Happy New Year ${SEASON_YEAR} greeting`}
          className="fixed bottom-5 right-5 z-[61] w-[calc(100vw-2.5rem)] max-w-sm overflow-hidden rounded-lg border border-brand-gold/40 bg-brand-dark text-white shadow-2xl opacity-0 animate-fade-up"
        >
          <div className="h-0.5 w-full bg-gradient-to-r from-transparent via-brand-gold-light to-transparent" />

          <div className="relative p-4 sm:p-5">
            <button
              type="button"
              onClick={handleDismiss}
              aria-label="Close New Year greeting"
              className="absolute right-3 top-3 rounded-md p-1 text-brand-light-grey transition-colors hover:bg-white/10 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="flex items-start gap-3 pr-6">
              <div className="mt-0.5 flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full border border-brand-gold/40 bg-brand-gold/15 text-brand-gold-light">
                <Sparkles className="h-4 w-4" />
              </div>

              <div>
                <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-brand-gold-light">
                  Festive Season
                </p>
                <h2 className="mt-1 font-display text-lg font-medium leading-tight text-white">
                  Happy New Year {SEASON_YEAR}
                </h2>
                <p className="mt-1.5 text-xs leading-relaxed text-brand-light-grey">
                  Wishing you strength, progress, and smooth roads ahead from all of us at DX STAR EMPORIUM.
                </p>

                <button
                  type="button"
                  onClick={launchConfetti}
                  disabled={isCelebrating}
                  className="mt-3 inline-flex items-center gap-1.5 rounded-md bg-gradient-to-r from-[#C0392B] via-[#D4A418] to-[#B8860B] px-3.5 py-1.5 text-xs font-semibold text-white shadow-md shadow-brand-gold/25 transition-transform hover:scale-105 disabled:opacity-70"
                >
                  <Sparkles className="h-3.5 w-3.5" />
                  {isCelebrating ? 'Celebrating...' : 'Pop Fireworks!'}
                </button>
              </div>
            </div>
          </div>
        </aside>
      )}
    </>
  );
}
