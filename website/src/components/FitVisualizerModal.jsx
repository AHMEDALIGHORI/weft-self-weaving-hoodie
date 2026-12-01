import React, { useMemo, useState } from 'react';
import { X } from 'lucide-react';
import { SIZE_SPECS } from '../data/yarns';

const DRAPES = [
  { id: 'tailored', label: 'Tailored', offset: -1 },
  { id: 'signature', label: 'Signature Oversized', offset: 0 },
  { id: 'sculptural', label: 'Sculptural', offset: 1 }
];

export default function FitVisualizerModal({ isOpen, onClose, selectedSize, onApplySize }) {
  const [heightCm, setHeightCm] = useState(178);
  const [drape, setDrape] = useState('signature');

  const recommended = useMemo(() => {
    const order = ['S', 'M', 'L', 'XL'];
    let baseIdx = 1;
    if (heightCm < 170) baseIdx = 0;
    else if (heightCm < 180) baseIdx = 1;
    else if (heightCm < 189) baseIdx = 2;
    else baseIdx = 3;

    const drapeObj = DRAPES.find((d) => d.id === drape) || DRAPES[1];
    const finalIdx = Math.max(0, Math.min(order.length - 1, baseIdx + drapeObj.offset));
    return order[finalIdx];
  }, [heightCm, drape]);

  if (!isOpen) return null;

  const specs = SIZE_SPECS[recommended];

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-head">
          <div>
            <div className="section-eyebrow" style={{ marginBottom: '0.2rem' }}>
              SMART FIT &amp; DRAPE VISUALIZER
            </div>
            <h2 className="modal-title">Drop-Shoulder Proportion Guide</h2>
          </div>
          <button type="button" className="icon-close" onClick={onClose} aria-label="Close">
            <X size={16} />
          </button>
        </div>

        <div className="fit-grid">
          <div className="fit-controls">
            <div>
              <div className="fit-label">
                <span>YOUR HEIGHT</span>
                <strong>
                  {heightCm} cm ({Math.floor(heightCm / 30.48)}&apos;
                  {Math.round((heightCm % 30.48) / 2.54)}&quot;)
                </strong>
              </div>
              <input
                type="range"
                min="155"
                max="202"
                value={heightCm}
                onChange={(e) => setHeightCm(Number(e.target.value))}
                className="fit-slider"
              />
            </div>

            <div>
              <div className="fit-label">
                <span>PREFERRED DRAPE</span>
              </div>
              <div className="drape-pills">
                {DRAPES.map((d) => (
                  <button
                    key={d.id}
                    type="button"
                    className={`drape-pill ${drape === d.id ? 'is-active' : ''}`}
                    onClick={() => setDrape(d.id)}
                  >
                    {d.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="spec-rows">
              <div className="spec-row">
                <span className="spec-key">CHEST CIRCUMFERENCE</span>
                <span className="spec-val">{specs.chest} cm</span>
              </div>
              <div className="spec-row">
                <span className="spec-key">BACK LENGTH</span>
                <span className="spec-val">{specs.length} cm</span>
              </div>
              <div className="spec-row">
                <span className="spec-key">DROP SHOULDER WIDTH</span>
                <span className="spec-val">{specs.shoulder} cm</span>
              </div>
              <div className="spec-row">
                <span className="spec-key">SLEEVE LENGTH</span>
                <span className="spec-val">{specs.sleeve} cm</span>
              </div>
            </div>
          </div>

          <div className="fit-result-box">
            <div className="section-eyebrow" style={{ marginBottom: 0 }}>
              RECOMMENDED LOOM SIZE
            </div>
            <div className="fit-recommended-size">{recommended}</div>
            <p style={{ fontSize: '0.84rem', color: 'var(--text-muted)', lineHeight: 1.6 }}>
              Calibrated for {heightCm} cm with a <strong>{drape}</strong> silhouette. Heavyweight
              620 GSM wool relaxes ~1.5 cm along the shoulder after your first three wears.
            </p>
            <button
              type="button"
              className="add-bag-btn"
              onClick={() => {
                onApplySize(recommended);
                onClose();
              }}
            >
              SELECT SIZE {recommended} {selectedSize === recommended ? '(CURRENT)' : ''}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
