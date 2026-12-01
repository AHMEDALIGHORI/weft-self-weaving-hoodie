import React, { useEffect, useState } from 'react';
import { YARNS } from '../data/yarns';

const STRIP_COUNT = 8;

export default function PreloaderCurtain({ firstVideoUrl, onReady }) {
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    let cancelled = false;
    let rafId;
    const start = performance.now();
    const minDuration = 1250; // smooth strip-by-strip weave reveal

    let mediaLoaded = !firstVideoUrl;
    let videoEl = null;

    if (firstVideoUrl) {
      videoEl = document.createElement('video');
      videoEl.preload = 'auto';
      videoEl.muted = true;
      videoEl.src = firstVideoUrl;
      const markLoaded = () => {
        mediaLoaded = true;
      };
      videoEl.addEventListener('canplaythrough', markLoaded, { once: true });
      videoEl.addEventListener('error', markLoaded, { once: true });
      videoEl.load();
    }

    const tick = (now) => {
      if (cancelled) return;
      const elapsed = now - start;
      const timeFrac = Math.min(1, elapsed / minDuration);
      const target = mediaLoaded ? timeFrac : Math.min(0.86, timeFrac * 0.86);
      setProgress(Math.round(target * 100));

      if (target >= 1 && mediaLoaded) {
        setDone(true);
        setTimeout(() => {
          if (!cancelled) onReady?.();
        }, 420);
        return;
      }
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => {
      cancelled = true;
      cancelAnimationFrame(rafId);
      if (videoEl) {
        videoEl.src = '';
      }
    };
  }, [firstVideoUrl, onReady]);

  return (
    <div className={`preloader-curtain ${done ? 'is-hidden' : ''}`} aria-hidden={done}>
      <div className="preloader-brand">WEFT</div>

      <div className="preloader-cards">
        {YARNS.map((yarn, cardIdx) => {
          const cardThreshold = (cardIdx + 1) * 18;
          const isLit = progress >= cardThreshold;
          return (
            <div
              key={yarn.id}
              className={`preloader-card ${isLit ? 'is-lit' : ''}`}
              style={{
                '--card-hex': yarn.hex,
                '--card-accent': yarn.accent,
                '--card-glow': yarn.glow
              }}
            >
              <div className="preloader-strips">
                {Array.from({ length: STRIP_COUNT }).map((_, sIdx) => {
                  const stripPct = cardIdx * 14 + (sIdx / STRIP_COUNT) * 32;
                  const woven = progress >= stripPct;
                  return (
                    <div
                      key={sIdx}
                      className={`preloader-strip ${woven ? 'is-woven' : ''}`}
                      style={{ transitionDelay: `${sIdx * 28}ms` }}
                    />
                  );
                })}
              </div>
              <span className="preloader-card-label">{yarn.code}</span>
            </div>
          );
        })}
      </div>

      <div className="preloader-meta">
        <div className="preloader-bar">
          <div className="preloader-bar-fill" style={{ width: `${progress}%` }} />
        </div>
        <div className="preloader-status">
          {progress < 100 ? `THREADING LOOM · ${progress}%` : 'LOOM READY'}
        </div>
      </div>
    </div>
  );
}
