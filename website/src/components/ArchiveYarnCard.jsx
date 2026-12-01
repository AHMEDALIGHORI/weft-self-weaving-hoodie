import React, { useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { loomAudio } from '../audio/loomAudio';

export default function ArchiveYarnCard({
  yarn,
  index,
  isActive,
  isVisible,
  reducedMotion,
  onSelect
}) {
  const cardRef = useRef(null);
  const videoRef = useRef(null);
  const [isHovered, setIsHovered] = useState(false);
  const [videoReady, setVideoReady] = useState(false);
  const [playPct, setPlayPct] = useState(0);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 35 });

  const handleMouseEnter = () => {
    setIsHovered(true);
    loomAudio.playClick(340 + index * 32);
    if (!reducedMotion && videoRef.current) {
      videoRef.current.currentTime = 0;
      videoRef.current.playbackRate = 1.25;
      videoRef.current.play().catch(() => {});
    }
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setTilt({ rx: 0, ry: 0, gx: 50, gy: 35 });
    setPlayPct(0);
    if (videoRef.current) {
      videoRef.current.pause();
      videoRef.current.currentTime = 0;
    }
  };

  const handleMouseMove = (e) => {
    if (reducedMotion || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width;
    const ny = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - ny) * 7,
      ry: (nx - 0.5) * 8,
      gx: Math.round(nx * 100),
      gy: Math.round(ny * 100)
    });
  };

  const handleTimeUpdate = () => {
    const vid = videoRef.current;
    if (vid && vid.duration) {
      setPlayPct((vid.currentTime / vid.duration) * 100);
    }
  };

  return (
    <article
      ref={cardRef}
      data-cursor="WEAVE"
      className={`archive-card ${isActive ? 'is-active' : ''} ${isVisible ? 'is-revealed' : ''} ${
        isHovered ? 'is-hovered' : ''
      }`}
      style={{
        '--card-accent': yarn.accent,
        '--card-glow': yarn.glow,
        '--stagger-delay': `${index * 85}ms`,
        '--gx': `${tilt.gx}%`,
        '--gy': `${tilt.gy}%`,
        transform:
          !reducedMotion && isHovered
            ? `perspective(900px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) translateY(-8px)`
            : undefined
      }}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onMouseMove={handleMouseMove}
    >
      <div className="archive-spotlight" aria-hidden="true" />

      <div className="archive-thumb">
        <img
          src={`/media/images/${yarn.stillPath}`}
          alt={`${yarn.name} woven tartan hoodie`}
          className="archive-still"
          loading="lazy"
        />

        {!reducedMotion && (
          <video
            ref={videoRef}
            src={`/media/videos/${yarn.videoPath}`}
            className={`archive-hover-video ${isHovered && videoReady ? 'is-playing' : ''}`}
            muted
            loop
            playsInline
            preload="metadata"
            onCanPlay={() => setVideoReady(true)}
            onTimeUpdate={handleTimeUpdate}
          />
        )}

        <div className={`archive-live-pill ${isHovered && !reducedMotion ? 'is-visible' : ''}`}>
          <span className="archive-live-dot" />
          WEAVING
        </div>

        <div className="archive-progress-rail" aria-hidden="true">
          <div className="archive-progress-fill" style={{ width: `${playPct}%` }} />
        </div>
      </div>

      <div className="archive-body">
        <div className="archive-lot">
          {yarn.lot} · {yarn.remaining} LEFT
        </div>
        <h3 className="archive-name">{yarn.name}</h3>
        <p className="archive-dye">{yarn.dyeNote}</p>
        <button type="button" className="archive-cta" onClick={() => onSelect(yarn)}>
          <span>{isActive ? 'CURRENTLY ON STAGE' : 'WEAVE THIS YARN'}</span>
          <ArrowUpRight size={14} className="archive-cta-arrow" />
        </button>
      </div>
    </article>
  );
}
