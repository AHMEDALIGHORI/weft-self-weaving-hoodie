import React, { useEffect, useRef, useState } from 'react';
import { loomAudio } from '../audio/loomAudio';

export default function AtelierFooter({
  activeYarn,
  reducedMotion,
  onToggleReducedMotion,
  soundEnabled,
  onToggleSound,
  telemetryEnabled,
  onToggleTelemetry,
  onOpenFitModal,
  onOpenCompareModal
}) {
  const canvasRef = useRef(null);
  const pointerRef = useRef({ x: -1000, y: 38 });
  const [email, setEmail] = useState('');
  const [ticket, setTicket] = useState(null);

  // Interactive HTML5 Canvas Woven Warp-Thread Divider
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      canvas.width = Math.max(320, Math.round(rect.width * window.devicePixelRatio));
      canvas.height = Math.round(76 * window.devicePixelRatio);
    };
    resize();
    window.addEventListener('resize', resize);

    let rafId;
    const start = performance.now();

    const draw = (now) => {
      const t = reducedMotion ? 0 : (now - start) / 1000;
      const w = canvas.width;
      const h = canvas.height;
      const dpr = window.devicePixelRatio || 1;
      ctx.clearRect(0, 0, w, h);

      const threads = 7;
      for (let i = 0; i < threads; i++) {
        const baseY = ((i + 1) / (threads + 1)) * h;
        ctx.beginPath();
        for (let x = 0; x <= w; x += 14 * dpr) {
          const px = pointerRef.current.x * dpr;
          const dist = Math.abs(x - px);
          const pull = Math.max(0, 1 - dist / (180 * dpr)) * 12 * dpr;
          const wave =
            Math.sin(x * 0.008 + t * (0.9 + i * 0.14) + i * 1.1) * (3.2 * dpr) +
            (i % 2 === 0 ? pull : -pull);
          const y = baseY + wave;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = i === 3 ? activeYarn.accent : 'rgba(242, 239, 233, 0.12)';
        ctx.lineWidth = (i === 3 ? 1.5 : 0.9) * dpr;
        ctx.stroke();
      }

      if (!reducedMotion) {
        rafId = requestAnimationFrame(draw);
      }
    };

    rafId = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, [activeYarn, reducedMotion]);

  const handleWaitlistSubmit = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    loomAudio.playBagChime();
    const num = String(Math.floor(100 + Math.random() * 899));
    setTicket(`RUN05-${activeYarn.code}-${num}`);
    setEmail('');
  };

  return (
    <footer className="atelier-footer">
      <canvas
        ref={canvasRef}
        className="footer-weave-canvas"
        onMouseMove={(e) => {
          const rect = e.currentTarget.getBoundingClientRect();
          pointerRef.current = { x: e.clientX - rect.left, y: e.clientY - rect.top };
        }}
        onMouseLeave={() => {
          pointerRef.current = { x: -1000, y: 38 };
        }}
        aria-hidden="true"
      />

      <div className="footer-inner">
        <div className="footer-top-grid">
          {/* Column 1: Next Loom Run Waitlist */}
          <div>
            <div className="footer-col-title">RESERVE NEXT LOOM RUN</div>
            <p className="waitlist-copy">
              Receive private dispatch notices 24 hours before Run 05 is threaded on the Hawick &amp;
              Biella looms.
            </p>
            <form className="waitlist-form" onSubmit={handleWaitlistSubmit}>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="atelier@domain.com"
                className="waitlist-input"
                aria-label="Email address for next loom run"
              />
              <button type="submit" className="waitlist-submit">
                RESERVE
              </button>
            </form>
            {ticket && (
              <div className="waitlist-ticket">
                ALLOCATION CONFIRMED · TICKET <strong>{ticket}</strong>
              </div>
            )}
          </div>

          {/* Column 2: Atelier Navigation */}
          <div>
            <div className="footer-col-title">ATELIER</div>
            <ul className="footer-links">
              <li>
                <a href="#stage">Weave Stage</a>
              </li>
              <li>
                <a href="#anatomy">Anatomy of the Weave</a>
              </li>
              <li>
                <a href="#archive">Five Yarns Archive</a>
              </li>
              <li>
                <a href="#dossier">Provenance &amp; Care</a>
              </li>
              <li>
                <button type="button" onClick={onOpenFitModal}>
                  Smart Fit Visualizer
                </button>
              </li>
              <li>
                <button type="button" onClick={onOpenCompareModal}>
                  Colorway Comparator
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Experience Controls */}
          <div>
            <div className="footer-col-title">STUDIO PREFERENCES</div>
            <div className="footer-toggle-row">
              <span>LOOM SOUNDSCAPE</span>
              <button
                type="button"
                role="switch"
                aria-checked={soundEnabled}
                className={`toggle-switch ${soundEnabled ? 'is-on' : ''}`}
                onClick={onToggleSound}
              />
            </div>
            <div className="footer-toggle-row">
              <span>REDUCED MOTION (STILLS)</span>
              <button
                type="button"
                role="switch"
                aria-checked={reducedMotion}
                className={`toggle-switch ${reducedMotion ? 'is-on' : ''}`}
                onClick={onToggleReducedMotion}
              />
            </div>
            <div className="footer-toggle-row">
              <span>LOOM TELEMETRY HUD</span>
              <button
                type="button"
                role="switch"
                aria-checked={telemetryEnabled}
                className={`toggle-switch ${telemetryEnabled ? 'is-on' : ''}`}
                onClick={onToggleTelemetry}
              />
            </div>
            <p
              style={{
                marginTop: '0.9rem',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.64rem',
                color: 'var(--text-dim)',
                lineHeight: 1.6
              }}
            >
              55.4256° N, 2.7834° W · HAWICK MILL
              <br />
              45.5628° N, 8.0583° E · BIELLA MILL
            </p>
          </div>

          {/* Column 4: Keyboard Shortcuts */}
          <div>
            <div className="footer-col-title">KEYBOARD SHORTCUTS</div>
            <div className="shortcut-list">
              <div className="shortcut-item">
                <span>Switch Yarn</span>
                <span>
                  <kbd className="kbd">←</kbd> <kbd className="kbd">→</kbd>
                </span>
              </div>
              <div className="shortcut-item">
                <span>Re-Weave Film</span>
                <kbd className="kbd">SPACE</kbd>
              </div>
              <div className="shortcut-item">
                <span>Macro Fiber Loupe</span>
                <kbd className="kbd">L</kbd>
              </div>
              <div className="shortcut-item">
                <span>Compare Yarns</span>
                <kbd className="kbd">C</kbd>
              </div>
              <div className="shortcut-item">
                <span>Close Drawer / Modal</span>
                <kbd className="kbd">ESC</kbd>
              </div>
            </div>
          </div>
        </div>

        <div className="footer-wordmark" aria-hidden="true">
          WEFT
        </div>

        <div className="footer-bottom-bar">
          <span>© 2026 WEFT ATELIER · SINGLE-GARMENT LOOM EDITION</span>
          <span>ACTIVE YARN: {activeYarn.name.toUpperCase()} ({activeYarn.hex.toUpperCase()})</span>
          <span>CRAFTED FOR GOOGLE FLOW AI MEDIA PIPELINE</span>
        </div>
      </div>
    </footer>
  );
}
