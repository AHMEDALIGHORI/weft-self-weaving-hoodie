import React, { useEffect, useRef, useState } from 'react';

const CHAPTERS = [
  {
    range: [0, 0.25],
    title: '01 · The Frayed Seed',
    desc: 'A single scrap of coarse tartan wool floats in the dark studio — loose warp ends poised to expand.'
  },
  {
    range: [0.25, 0.55],
    title: '02 · Kinetic Growth',
    desc: 'The weave advances outward while the garment is already in stride — chest and shoulders locking into 620 GSM density.'
  },
  {
    range: [0.55, 0.85],
    title: '03 · Orbital Silhouette',
    desc: 'Sleeves pump and the hollow hood rises as the camera orbits behind the moving torso with shallow focus.'
  },
  {
    range: [0.85, 1.01],
    title: '04 · Finished Hem',
    desc: 'Every loose yarn terminates cleanly into tubular 2×2 ribbing and settles into stillness.'
  }
];

export default function ScrollCinemaSection({ activeYarn, reducedMotion }) {
  const trackRef = useRef(null);
  const videoRef = useRef(null);
  const [scrollPct, setScrollPct] = useState(0);

  useEffect(() => {
    if (reducedMotion) return;

    let rafId = null;
    const syncVideoToScroll = () => {
      rafId = null;
      const track = trackRef.current;
      const vid = videoRef.current;
      if (!track) return;

      const rect = track.getBoundingClientRect();
      const scrollable = Math.max(1, rect.height - window.innerHeight);
      const raw = Math.max(0, Math.min(1, -rect.top / scrollable));
      setScrollPct(raw);

      if (vid && vid.duration && Number.isFinite(vid.duration)) {
        const targetTime = raw * vid.duration;
        if (Math.abs(vid.currentTime - targetTime) > 0.03) {
          vid.currentTime = targetTime;
        }
      }
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(syncVideoToScroll);
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    syncVideoToScroll();

    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [activeYarn.id, reducedMotion]);

  const activeChapterIdx = CHAPTERS.findIndex(
    (c) => scrollPct >= c.range[0] && scrollPct < c.range[1]
  );

  return (
    <section ref={trackRef} id="scroll-cinema" className="scroll-cinema-track">
      <div className="scroll-cinema-sticky">
        {/* Left: Kinetic Chapters */}
        <div className="scroll-cinema-side">
          <div className="section-eyebrow" style={{ marginBottom: 0 }}>
            SCROLL-SCRUBBED CINEMA
          </div>
          <h2
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(1.8rem, 3vw, 2.5rem)',
              fontWeight: 400,
              lineHeight: 1.08
            }}
          >
            Scroll down to weave.
            <br />
            Scroll up to unravel.
          </h2>
          <div className="scroll-chapter-list">
            {CHAPTERS.map((ch, idx) => (
              <div
                key={ch.title}
                className={`scroll-chapter ${
                  (activeChapterIdx === -1 ? 3 : activeChapterIdx) === idx ? 'is-active' : ''
                }`}
              >
                <div className="scroll-chapter-title">{ch.title}</div>
                <p className="scroll-chapter-desc">{ch.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Center: Scroll-Scrubbed Google Flow AI Video */}
        <div className="scroll-cinema-frame" data-cursor="SCROLL">
          {!reducedMotion ? (
            <video
              ref={videoRef}
              key={`scroll-${activeYarn.id}`}
              src={`/media/videos/${activeYarn.videoPath}`}
              poster={`/media/images/${activeYarn.patchPath}`}
              className="scroll-cinema-video"
              muted
              playsInline
              preload="auto"
            />
          ) : (
            <img
              src={`/media/images/${activeYarn.stillPath}`}
              alt={`${activeYarn.name} hoodie`}
              className="scroll-cinema-video"
            />
          )}
        </div>

        {/* Right: Live Weave Meter */}
        <div className="scroll-cinema-side" style={{ alignItems: 'flex-end', textAlign: 'right' }}>
          <div className="section-eyebrow" style={{ marginBottom: 0 }}>
            ACTIVE YARN · {activeYarn.lot}
          </div>
          <div className="scroll-meter-value">{Math.round(scrollPct * 100)}%</div>
          <p className="section-lead" style={{ maxWidth: '280px' }}>
            Direct frame-accurate scrubbing through the{' '}
            <strong style={{ color: 'var(--text)' }}>{activeYarn.name}</strong> Google Flow AI
            orbit film.
          </p>
          <div
            style={{
              width: '180px',
              height: '2px',
              background: 'rgba(255,255,255,0.12)',
              overflow: 'hidden'
            }}
          >
            <div
              style={{
                width: `${scrollPct * 100}%`,
                height: '100%',
                background: 'var(--yarn-accent)'
              }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
