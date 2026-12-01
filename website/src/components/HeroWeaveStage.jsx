import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  RotateCcw,
  Gauge,
  Search,
  ShoppingBag,
  Ruler,
  ArrowLeftRight,
  Columns2,
  Grid
} from 'lucide-react';
import { PRODUCT, YARNS } from '../data/yarns';
import { loomAudio } from '../audio/loomAudio';

export default function HeroWeaveStage({
  activeYarn,
  onSelectYarn,
  selectedSize,
  onSelectSize,
  onAddToBag,
  onOpenFitModal,
  onOpenCompareModal,
  onOpenCinemaWall,
  reducedMotion,
  replaySignal,
  loupeEnabled,
  onToggleLoupe,
  onTelemetryChange
}) {
  const videoRef = useRef(null);
  const stillRef = useRef(null);
  const stageRef = useRef(null);
  const loupeCanvasRef = useRef(null);
  const touchStartX = useRef(null);

  const [isDipping, setIsDipping] = useState(false);
  const [weaveProgress, setWeaveProgress] = useState(reducedMotion ? 1 : 0);
  const [isSettled, setIsSettled] = useState(Boolean(reducedMotion));
  const [slowMo, setSlowMo] = useState(false);
  const [isScrubbing, setIsScrubbing] = useState(false);
  const [loupePos, setLoupePos] = useState(null);
  const [patchRevealMode, setPatchRevealMode] = useState(false);
  const [patchSplitPct, setPatchSplitPct] = useState(50);
  const [monogram, setMonogram] = useState('');

  const playbackRate = slowMo ? 0.4 : 1.4;
  const progressRef = useRef(weaveProgress);
  progressRef.current = weaveProgress;

  // Report live telemetry to parent HUD
  useEffect(() => {
    onTelemetryChange?.({
      progress: Math.round(weaveProgress * 100),
      rate: reducedMotion ? 'STILL' : `${playbackRate.toFixed(1)}x`,
      source: 'GOOGLE FLOW AI',
      settled: isSettled
    });
  }, [weaveProgress, playbackRate, isSettled, reducedMotion, onTelemetryChange]);

  // Trigger dip-to-black & restart weave from scratch on yarn change or replay
  useEffect(() => {
    setIsDipping(true);
    const dipTimer = setTimeout(() => {
      setIsDipping(false);
      if (reducedMotion) {
        setWeaveProgress(1);
        setIsSettled(true);
        return;
      }

      setWeaveProgress(0);
      setIsSettled(false);

      if (videoRef.current) {
        const vid = videoRef.current;
        vid.currentTime = 0;
        vid.playbackRate = playbackRate;
        vid.play().catch(() => {});
      }
    }, 180);

    return () => clearTimeout(dipTimer);
  }, [activeYarn.id, replaySignal, reducedMotion]);

  // Sync video playbackRate when slowMo toggles
  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.playbackRate = playbackRate;
    }
  }, [playbackRate]);

  // Real video progress & end-frame lock
  useEffect(() => {
    if (reducedMotion) return;
    const vid = videoRef.current;
    if (!vid) return;

    const onTimeUpdate = () => {
      if (isScrubbing || !vid.duration) return;
      const pct = Math.min(1, vid.currentTime / vid.duration);
      setWeaveProgress(pct);
      if (pct < 0.96) loomAudio.playShuttleTick(pct);
    };

    const onEnded = () => {
      setWeaveProgress(1);
      setIsSettled(true);
    };

    const onCanPlay = () => {
      if (!isScrubbing && !isSettled) {
        vid.playbackRate = playbackRate;
        vid.play().catch(() => {});
      }
    };

    vid.addEventListener('timeupdate', onTimeUpdate);
    vid.addEventListener('ended', onEnded);
    vid.addEventListener('canplay', onCanPlay);
    return () => {
      vid.removeEventListener('timeupdate', onTimeUpdate);
      vid.removeEventListener('ended', onEnded);
      vid.removeEventListener('canplay', onCanPlay);
    };
  }, [reducedMotion, isScrubbing, isSettled, playbackRate, activeYarn.id]);

  // Update optical macro fiber loupe canvas from the live Google Flow AI video or still
  const updateLoupe = useCallback(
    (clientX, clientY) => {
      if (!loupeEnabled || !stageRef.current) {
        setLoupePos(null);
        return;
      }
      const rect = stageRef.current.getBoundingClientRect();
      const x = clientX - rect.left;
      const y = clientY - rect.top;
      if (x < 0 || y < 0 || x > rect.width || y > rect.height) {
        setLoupePos(null);
        return;
      }
      setLoupePos({ x, y });

      requestAnimationFrame(() => {
        const lCanvas = loupeCanvasRef.current;
        if (!lCanvas) return;
        const lCtx = lCanvas.getContext('2d');
        const lw = lCanvas.width;
        const lh = lCanvas.height;
        lCtx.clearRect(0, 0, lw, lh);

        const sourceEl = isSettled || reducedMotion ? stillRef.current : videoRef.current;
        if (!sourceEl) return;
        const srcW = sourceEl.videoWidth || sourceEl.naturalWidth;
        const srcH = sourceEl.videoHeight || sourceEl.naturalHeight;
        if (!srcW || !srcH) return;

        const zoom = 2.25;
        const cropW = srcW / zoom;
        const cropH = srcH / zoom;
        const sx = Math.max(0, Math.min(srcW - cropW, (x / rect.width) * srcW - cropW / 2));
        const sy = Math.max(0, Math.min(srcH - cropH, (y / rect.height) * srcH - cropH / 2));

        lCtx.drawImage(sourceEl, sx, sy, cropW, cropH, 0, 0, lw, lh);
      });
    },
    [loupeEnabled, isSettled, reducedMotion]
  );

  // Scrubber pointer handler
  const handleScrub = (clientX, trackEl) => {
    if (!trackEl) return;
    const rect = trackEl.getBoundingClientRect();
    const pct = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
    setWeaveProgress(pct);
    setIsSettled(pct >= 0.995);

    if (videoRef.current && videoRef.current.duration) {
      videoRef.current.pause();
      videoRef.current.currentTime = pct * videoRef.current.duration;
    }
  };

  const handleTrackPointerDown = (e) => {
    const trackEl = e.currentTarget;
    trackEl.setPointerCapture(e.pointerId);
    setIsScrubbing(true);
    handleScrub(e.clientX, trackEl);

    const onMove = (ev) => handleScrub(ev.clientX, trackEl);
    const onUp = () => {
      setIsScrubbing(false);
      trackEl.removeEventListener('pointermove', onMove);
      trackEl.removeEventListener('pointerup', onUp);
      if (videoRef.current && progressRef.current < 0.99 && !reducedMotion) {
        videoRef.current.playbackRate = playbackRate;
        videoRef.current.play().catch(() => {});
      }
    };
    trackEl.addEventListener('pointermove', onMove);
    trackEl.addEventListener('pointerup', onUp);
  };

  const handleReplay = () => {
    loomAudio.playClothRustle();
    setWeaveProgress(0);
    setIsSettled(false);
    if (videoRef.current) {
      videoRef.current.currentTime = 0;
      videoRef.current.playbackRate = playbackRate;
      videoRef.current.play().catch(() => {});
    }
  };

  // Touch swipe left/right to switch yarns
  const onTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const onTouchEnd = (e) => {
    if (touchStartX.current == null) return;
    const dx = e.changedTouches[0].clientX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(dx) > 48) {
      const nextIdx = (activeYarn.index + (dx < 0 ? 1 : -1) + YARNS.length) % YARNS.length;
      onSelectYarn(YARNS[nextIdx]);
    }
  };

  return (
    <section id="stage" className="hero-section">
      {/* Left: 3:4 Feathered Google Flow AI Film Stage */}
      <div className="stage-column">
        <div
          ref={stageRef}
          className="stage-frame-wrap"
          data-cursor={patchRevealMode ? 'DRAG' : loupeEnabled ? 'LOUPE' : 'INSPECT'}
          onMouseMove={(e) => updateLoupe(e.clientX, e.clientY)}
          onMouseLeave={() => setLoupePos(null)}
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
        >
          <div className="stage-feathered">
            {!patchRevealMode ? (
              <>
                {!reducedMotion && (
                  <video
                    ref={videoRef}
                    key={activeYarn.id}
                    src={`/media/videos/${activeYarn.videoPath}`}
                    poster={`/media/images/${activeYarn.patchPath}`}
                    className="stage-media"
                    muted
                    playsInline
                    autoPlay
                    preload="auto"
                  />
                )}

                <img
                  ref={stillRef}
                  src={`/media/images/${activeYarn.stillPath}`}
                  alt={`${activeYarn.name} woven tartan hoodie`}
                  className="stage-media"
                  style={{
                    opacity: reducedMotion || isSettled ? 1 : 0,
                    transition: 'opacity 0.25s ease',
                    pointerEvents: 'none'
                  }}
                />
              </>
            ) : (
              /* Patch -> Hoodie Before/After Slider (Upgrade 2) */
              <div
                className="patch-reveal-overlay"
                onPointerDown={(e) => {
                  const el = e.currentTarget;
                  el.setPointerCapture(e.pointerId);
                  const setFromX = (cx) => {
                    const r = el.getBoundingClientRect();
                    setPatchSplitPct(Math.max(4, Math.min(96, ((cx - r.left) / r.width) * 100)));
                  };
                  setFromX(e.clientX);
                  const onMove = (ev) => setFromX(ev.clientX);
                  const onUp = () => {
                    el.removeEventListener('pointermove', onMove);
                    el.removeEventListener('pointerup', onUp);
                  };
                  el.addEventListener('pointermove', onMove);
                  el.addEventListener('pointerup', onUp);
                }}
              >
                <img
                  src={`/media/images/${activeYarn.stillPath}`}
                  alt={`${activeYarn.name} finished hoodie`}
                  className="stage-media"
                />
                <img
                  src={`/media/images/${activeYarn.patchPath}`}
                  alt={`${activeYarn.name} frayed start patch`}
                  className="stage-media"
                  style={{ clipPath: `inset(0 ${100 - patchSplitPct}% 0 0)` }}
                />
                <span className="patch-reveal-badge is-left">FRAYED PATCH</span>
                <span className="patch-reveal-badge is-right">FINISHED HOODIE</span>
                <div className="compare-divider" style={{ left: `${patchSplitPct}%`, zIndex: 10 }}>
                  <div className="compare-handle">⇄</div>
                </div>
              </div>
            )}

            <div className={`stage-dip-curtain ${isDipping ? 'is-dipping' : ''}`} />
          </div>

          {/* Optical Macro Fiber Loupe (Feature 3) */}
          {loupeEnabled && loupePos && (
            <div
              className="loupe-lens"
              style={{ left: `${loupePos.x}px`, top: `${loupePos.y}px` }}
            >
              <canvas ref={loupeCanvasRef} width={156} height={156} />
              <div className="loupe-crosshair" />
              <span className="loupe-tag">2.2× · 620 GSM</span>
            </div>
          )}
        </div>

        {/* Stage Quick Controls */}
        <div className="stage-controls">
          <button type="button" className="stage-btn" onClick={handleReplay}>
            <RotateCcw size={13} />
            RE-WEAVE
          </button>
          <button
            type="button"
            className={`stage-btn ${slowMo ? 'is-active' : ''}`}
            onClick={() => {
              loomAudio.playClick(slowMo ? 380 : 280);
              setSlowMo((s) => !s);
            }}
          >
            <Gauge size={13} />
            {slowMo ? '0.4× SLOW-MO ON' : '0.4× SLOW-MO'}
          </button>
          <button
            type="button"
            className={`stage-btn ${loupeEnabled ? 'is-active' : ''}`}
            onClick={() => {
              loomAudio.playClick(460);
              onToggleLoupe();
            }}
          >
            <Search size={13} />
            MACRO LOUPE
          </button>
          <button
            type="button"
            className={`stage-btn ${patchRevealMode ? 'is-active' : ''}`}
            onClick={() => {
              loomAudio.playClick(410);
              setPatchRevealMode((v) => !v);
            }}
          >
            <Columns2 size={13} />
            PATCH ⇄ HOODIE
          </button>
          <button
            type="button"
            className="stage-btn"
            onClick={() => {
              loomAudio.playClick(420);
              onOpenCompareModal();
            }}
          >
            <ArrowLeftRight size={13} />
            COMPARE
          </button>
          <button
            type="button"
            className="stage-btn"
            onClick={() => {
              loomAudio.playClick(480);
              onOpenCinemaWall();
            }}
          >
            <Grid size={13} />
            ALL-5 WALL
          </button>
        </div>

        <div className="asset-mode-badge">
          <span className="asset-mode-dot" />
          GOOGLE FLOW AI FILM · {activeYarn.videoPath}
        </div>
      </div>

      {/* Right: Product Column */}
      <div className="product-column">
        <div>
          <div className="product-eyebrow">
            {PRODUCT.edition} · {activeYarn.lot}
          </div>
          <h1 className="product-title">{PRODUCT.name}</h1>
          <p className="product-sub">{PRODUCT.subtitle}</p>
        </div>

        <div className="price-row">
          <span className="price-value">${PRODUCT.price}</span>
          <span className="stock-pill">{activeYarn.remaining} PIECES IN CURRENT LOOM RUN</span>
        </div>

        {/* Swatches + Woven Progress Thread Scrubber */}
        <div className="swatch-block">
          <div className="swatch-header">
            <span className="swatch-active-name">YARN — {activeYarn.name.toUpperCase()}</span>
            <span className="swatch-lot">{activeYarn.hex.toUpperCase()}</span>
          </div>

          <div className="swatch-list" role="radiogroup" aria-label="Yarn colourway">
            {YARNS.map((yarn) => (
              <button
                key={yarn.id}
                type="button"
                role="radio"
                aria-checked={yarn.id === activeYarn.id}
                aria-label={yarn.name}
                title={yarn.name}
                className={`swatch-btn ${yarn.id === activeYarn.id ? 'is-active' : ''}`}
                onClick={() => onSelectYarn(yarn)}
              >
                <span className="swatch-fill" style={{ backgroundColor: yarn.hex }} />
              </button>
            ))}
          </div>

          <p className="yarn-tagline">{activeYarn.tagline}</p>

          {/* Interactive Woven Progress Thread (Feature 2) */}
          <div className="thread-scrubber">
            <div
              className="thread-track"
              data-cursor="SCRUB"
              onPointerDown={handleTrackPointerDown}
              title="Drag to scrub through the weave"
            >
              <div className="thread-rail">
                <div className="thread-fill" style={{ width: `${weaveProgress * 100}%` }} />
              </div>
              <div className="thread-knot" style={{ left: `${weaveProgress * 100}%` }} />
            </div>
            <div className="thread-meta">
              <span>{isSettled ? 'WEAVE COMPLETE · DRAG THREAD TO SCRUB' : 'WEAVING IN MOTION'}</span>
              <span>{Math.round(weaveProgress * 100)}%</span>
            </div>
          </div>
        </div>

        {/* Size Selector + Smart Fit Visualizer */}
        <div className="size-block">
          <div className="size-header">
            <span>SIZE — OVERSIZED DROP SHOULDER</span>
            <button
              type="button"
              className="fit-trigger"
              onClick={() => {
                loomAudio.playClick(440);
                onOpenFitModal();
              }}
            >
              <Ruler size={12} style={{ verticalAlign: '-2px', marginRight: '4px' }} />
              SMART FIT VISUALIZER
            </button>
          </div>
          <div className="size-grid">
            {PRODUCT.sizes.map((size) => (
              <button
                key={size}
                type="button"
                className={`size-btn ${selectedSize === size ? 'is-active' : ''}`}
                onClick={() => {
                  loomAudio.playClick(340);
                  onSelectSize(size);
                }}
              >
                {size}
              </button>
            ))}
          </div>
        </div>

        {/* Live Custom Monogram / Loom Tag Previewer (Upgrade 3) */}
        <div className="monogram-block">
          <div className="monogram-row">
            <span className="size-header" style={{ color: 'var(--text-muted)' }}>
              WOVEN HEM MONOGRAM (OPTIONAL)
            </span>
            <input
              type="text"
              maxLength={3}
              value={monogram}
              onChange={(e) => setMonogram(e.target.value.replace(/[^a-zA-Z]/g, '').toUpperCase())}
              placeholder="A.V."
              className="monogram-input"
              aria-label="Custom monogram initials (up to 3 letters)"
            />
          </div>
          <div className="loom-tape-preview">
            <span>
              WEFT · {PRODUCT.sku}-{activeYarn.code} · {selectedSize}
            </span>
            <strong>{monogram ? monogram.split('').join('.') + '.' : 'UNMARKED'}</strong>
          </div>
        </div>

        {/* Add to Garment Bag */}
        <div className="cta-row">
          <button
            type="button"
            className="add-bag-btn"
            onClick={() => {
              loomAudio.playBagChime();
              onAddToBag(activeYarn, selectedSize, monogram);
            }}
          >
            <ShoppingBag size={15} />
            ADD TO GARMENT BAG — ${PRODUCT.price}
          </button>
          <span className="cta-footnote">
            COMPLIMENTARY EXPRESS DISPATCH · NUMBERED LOOM BATCH SERIAL INCLUDED
          </span>
        </div>
      </div>
    </section>
  );
}
