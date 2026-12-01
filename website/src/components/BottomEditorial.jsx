import React, { useEffect, useRef, useState } from 'react';
import { DOSSIER_TABS, LOOM_SPECS, WEAVE_HOTSPOTS, YARNS } from '../data/yarns';
import { loomAudio } from '../audio/loomAudio';
import ArchiveYarnCard from './ArchiveYarnCard';

export default function BottomEditorial({
  activeYarn,
  onSelectYarnAndScroll,
  reducedMotion
}) {
  const [activeHotspot, setActiveHotspot] = useState(WEAVE_HOTSPOTS[0]);
  const [activeDossier, setActiveDossier] = useState(DOSSIER_TABS[0]);
  const [archiveVisible, setArchiveVisible] = useState(false);
  const archiveGridRef = useRef(null);

  useEffect(() => {
    const el = archiveGridRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setArchiveVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.14 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      {/* SECTION 2: ANATOMY OF THE WEAVE */}
      <section id="anatomy" className="editorial-section">
        <div className="section-header">
          <div>
            <div className="section-eyebrow">01 · ANATOMY OF THE WEAVE</div>
            <h2 className="section-heading">
              Six hundred twenty grams of coarse-spun virgin wool. Zero cut waste.
            </h2>
          </div>
          <p className="section-lead">
            Inspect the four structural points that let a single continuous tartan weave hold its
            architectural hood volume and relaxed drop-shoulder drape.
          </p>
        </div>

        <div className="anatomy-grid">
          <div className="macro-stage">
            {!reducedMotion ? (
              <video
                src="/media/videos/atelier/01-macro-weave-drift.mp4"
                poster="/media/images/atelier/01-macro-tartan-weave.jpg"
                className="macro-media"
                autoPlay
                loop
                muted
                playsInline
              />
            ) : (
              <img
                src="/media/images/atelier/01-macro-tartan-weave.jpg"
                alt="Macro tartan wool weave"
                className="macro-media"
              />
            )}

            {WEAVE_HOTSPOTS.map((spot) => (
              <button
                key={spot.id}
                type="button"
                aria-label={spot.label}
                className={`hotspot-pin ${activeHotspot.id === spot.id ? 'is-active' : ''}`}
                style={{ left: `${spot.x}%`, top: `${spot.y}%` }}
                onClick={() => {
                  loomAudio.playClick(420);
                  setActiveHotspot(spot);
                }}
              />
            ))}

            <div className="hotspot-card">
              <div className="hotspot-metric">{activeHotspot.metric}</div>
              <div className="hotspot-title">{activeHotspot.label}</div>
              <p className="hotspot-desc">{activeHotspot.desc}</p>
            </div>
          </div>

          <div className="spec-ledger">
            <div>
              <div className="spec-ledger-title">LOOM SPECIFICATION LEDGER</div>
              <div className="spec-rows" style={{ marginTop: '0.8rem' }}>
                {LOOM_SPECS.map((row) => (
                  <div key={row.key} className="spec-row">
                    <span className="spec-key">{row.key}</span>
                    <span className="spec-val">{row.value}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="spec-row" style={{ borderTop: '1px solid var(--border)', paddingTop: '1rem' }}>
              <span className="spec-key">ACTIVE DYE LOT</span>
              <span className="spec-val" style={{ color: 'var(--yarn-accent)' }}>
                {activeYarn.lot} · {activeYarn.name.toUpperCase()}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: FIVE YARNS ARCHIVE STRIP */}
      <section id="archive" className="editorial-section">
        <div className="section-header">
          <div>
            <div className="section-eyebrow">02 · FIVE YARNS ARCHIVE</div>
            <h2 className="section-heading">One silhouette. Five mineral-dyed wool lots.</h2>
          </div>
          <p className="section-lead">
            Every colorway is woven on the identical frame and loom gauge — select any archive lot
            below to jump back to the studio and weave it from scratch.
          </p>
        </div>

        <div
          style={{
            marginBottom: '2rem',
            borderRadius: '8px',
            overflow: 'hidden',
            border: '1px solid var(--border)',
            maxHeight: '340px'
          }}
        >
          <img
            src="/media/images/atelier/02-raw-yarn-spools.jpg"
            alt="Five mineral-dyed raw wool yarn cones"
            style={{ width: '100%', height: '340px', objectFit: 'cover', display: 'block' }}
          />
        </div>

        <div ref={archiveGridRef} className="archive-grid">
          {YARNS.map((yarn, idx) => (
            <ArchiveYarnCard
              key={yarn.id}
              yarn={yarn}
              index={idx}
              isActive={yarn.id === activeYarn.id}
              isVisible={archiveVisible}
              reducedMotion={reducedMotion}
              onSelect={onSelectYarnAndScroll}
            />
          ))}
        </div>
      </section>

      {/* SECTION 4: CRAFTSMANSHIP & CARE DOSSIER */}
      <section id="dossier" className="editorial-section">
        <div className="section-header">
          <div>
            <div className="section-eyebrow">03 · ATELIER DOSSIER</div>
            <h2 className="section-heading">Built to soften across decades, not seasons.</h2>
          </div>
          <p className="section-lead">
            Provenance, brushing rituals, lifetime atelier re-linking, and global express dispatch.
          </p>
        </div>

        <div className="dossier-grid">
          <div className="dossier-tabs" role="tablist">
            {DOSSIER_TABS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={activeDossier.id === tab.id}
                className={`dossier-tab ${activeDossier.id === tab.id ? 'is-active' : ''}`}
                onClick={() => {
                  loomAudio.playClick(380);
                  setActiveDossier(tab);
                }}
              >
                <span>{tab.title}</span>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.64rem', opacity: 0.5 }}>
                  {tab.eyebrow.split(' ')[0]}
                </span>
              </button>
            ))}
          </div>

          <div className="dossier-panel">
            <img
              src="/media/images/atelier/03-hem-stitch-detail.jpg"
              alt="Hem stitch craftsmanship detail"
              style={{
                width: '100%',
                height: '220px',
                objectFit: 'cover',
                borderRadius: '6px',
                border: '1px solid var(--border)'
              }}
            />
            <div className="section-eyebrow" style={{ marginBottom: 0 }}>
              {activeDossier.eyebrow}
            </div>
            <h3>{activeDossier.heading}</h3>
            <p>{activeDossier.body}</p>
            <ul className="dossier-bullets">
              {activeDossier.bullets.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
