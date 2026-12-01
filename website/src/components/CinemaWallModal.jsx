import React, { useEffect, useRef, useState } from 'react';
import { Gauge, Pause, Play, RotateCcw, X } from 'lucide-react';
import { YARNS } from '../data/yarns';

export default function CinemaWallModal({ isOpen, onClose, onPickYarn }) {
  const videoRefs = useRef([]);
  const [playing, setPlaying] = useState(true);
  const [slowMo, setSlowMo] = useState(false);
  const [progress, setProgress] = useState(0);

  const rate = slowMo ? 0.4 : 1.4;

  useEffect(() => {
    if (!isOpen) return;
    setPlaying(true);
    setProgress(0);
    const timer = setTimeout(() => {
      videoRefs.current.forEach((v) => {
        if (!v) return;
        v.currentTime = 0;
        v.playbackRate = rate;
        v.play().catch(() => {});
      });
    }, 60);
    return () => clearTimeout(timer);
  }, [isOpen]);

  useEffect(() => {
    videoRefs.current.forEach((v) => {
      if (v) v.playbackRate = rate;
    });
  }, [rate]);

  if (!isOpen) return null;

  const togglePlay = () => {
    const next = !playing;
    setPlaying(next);
    videoRefs.current.forEach((v) => {
      if (!v) return;
      if (next) {
        v.playbackRate = rate;
        v.play().catch(() => {});
      } else {
        v.pause();
      }
    });
  };

  const replayAll = () => {
    setPlaying(true);
    setProgress(0);
    videoRefs.current.forEach((v) => {
      if (!v) return;
      v.currentTime = 0;
      v.playbackRate = rate;
      v.play().catch(() => {});
    });
  };

  const scrubAll = (pct) => {
    setProgress(pct);
    videoRefs.current.forEach((v) => {
      if (v && v.duration) {
        v.currentTime = pct * v.duration;
      }
    });
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-card cinema-wall-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-head">
          <div>
            <div className="section-eyebrow" style={{ marginBottom: '0.2rem' }}>
              ALL-5 SYNCHRONIZED RUNWAY WALL
            </div>
            <h2 className="modal-title">Five Yarns Weaving in Lockstep</h2>
          </div>
          <button type="button" className="icon-close" onClick={onClose} aria-label="Close">
            <X size={16} />
          </button>
        </div>

        <div className="cinema-wall-grid">
          {YARNS.map((yarn, idx) => (
            <div
              key={yarn.id}
              className="cinema-wall-cell"
              style={{ borderColor: yarn.accent + '55' }}
            >
              <div className="cinema-wall-video-wrap">
                <video
                  ref={(el) => {
                    videoRefs.current[idx] = el;
                  }}
                  src={`/media/videos/${yarn.videoPath}`}
                  poster={`/media/images/${yarn.patchPath}`}
                  muted
                  loop
                  playsInline
                  preload="auto"
                  onTimeUpdate={
                    idx === 0
                      ? (e) => {
                          const v = e.currentTarget;
                          if (v.duration) setProgress(v.currentTime / v.duration);
                        }
                      : undefined
                  }
                />
              </div>
              <div className="cinema-wall-caption">
                <span>{yarn.name.toUpperCase()}</span>
                <button
                  type="button"
                  style={{ color: yarn.accent, fontSize: '0.6rem', letterSpacing: '0.1em' }}
                  onClick={() => {
                    onPickYarn(yarn);
                    onClose();
                  }}
                >
                  SELECT →
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Master Synchronized Scrubber & Controls */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
          <input
            type="range"
            min="0"
            max="1"
            step="0.005"
            value={progress}
            onChange={(e) => scrubAll(Number(e.target.value))}
            className="fit-slider"
            aria-label="Master synchronized timeline scrubber"
          />
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.6rem' }}>
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              <button type="button" className="stage-btn" onClick={togglePlay}>
                {playing ? <Pause size={13} /> : <Play size={13} />}
                {playing ? 'PAUSE ALL' : 'PLAY ALL'}
              </button>
              <button type="button" className="stage-btn" onClick={replayAll}>
                <RotateCcw size={13} />
                SYNC RE-WEAVE
              </button>
              <button
                type="button"
                className={`stage-btn ${slowMo ? 'is-active' : ''}`}
                onClick={() => setSlowMo((s) => !s)}
              >
                <Gauge size={13} />
                {slowMo ? '0.4× SLOW-MO' : '1.4× STUDIO'}
              </button>
            </div>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.68rem', color: 'var(--text-muted)' }}>
              MASTER TIMELINE · {Math.round(progress * 100)}%
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
