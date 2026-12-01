import React, { useState } from 'react';
import { X } from 'lucide-react';
import { YARNS } from '../data/yarns';
import HoodieStillPreview from './HoodieStillPreview';

export default function CompareModal({ isOpen, onClose, initialLeftYarn, manifest }) {
  const [leftYarn, setLeftYarn] = useState(initialLeftYarn || YARNS[0]);
  const [rightYarn, setRightYarn] = useState(
    YARNS.find((y) => y.id !== (initialLeftYarn?.id || YARNS[0].id)) || YARNS[4]
  );
  const [splitPct, setSplitPct] = useState(50);

  if (!isOpen) return null;

  const updateSplit = (clientX, el) => {
    const rect = el.getBoundingClientRect();
    const pct = Math.max(4, Math.min(96, ((clientX - rect.left) / rect.width) * 100));
    setSplitPct(pct);
  };

  const handlePointerDown = (e) => {
    const el = e.currentTarget;
    el.setPointerCapture(e.pointerId);
    updateSplit(e.clientX, el);
    const onMove = (ev) => updateSplit(ev.clientX, el);
    const onUp = () => {
      el.removeEventListener('pointermove', onMove);
      el.removeEventListener('pointerup', onUp);
    };
    el.addEventListener('pointermove', onMove);
    el.addEventListener('pointerup', onUp);
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-head">
          <div>
            <div className="section-eyebrow" style={{ marginBottom: '0.2rem' }}>
              SPLIT-SCREEN YARN COMPARATOR
            </div>
            <h2 className="modal-title">
              {leftYarn.name} vs. {rightYarn.name}
            </h2>
          </div>
          <button type="button" className="icon-close" onClick={onClose} aria-label="Close">
            <X size={16} />
          </button>
        </div>

        <div className="compare-controls">
          <div className="compare-select-group">
            <span>LEFT:</span>
            {YARNS.map((y) => (
              <button
                key={y.id}
                type="button"
                className={`compare-chip ${leftYarn.id === y.id ? 'is-active' : ''}`}
                onClick={() => setLeftYarn(y)}
              >
                {y.code}
              </button>
            ))}
          </div>

          <div className="compare-select-group">
            <span>RIGHT:</span>
            {YARNS.map((y) => (
              <button
                key={y.id}
                type="button"
                className={`compare-chip ${rightYarn.id === y.id ? 'is-active' : ''}`}
                onClick={() => setRightYarn(y)}
              >
                {y.code}
              </button>
            ))}
          </div>
        </div>

        <div className="compare-viewport" onPointerDown={handlePointerDown}>
          <div className="compare-layer">
            <HoodieStillPreview yarn={rightYarn} manifest={manifest} width={520} height={693} />
          </div>
          <div
            className="compare-layer"
            style={{ clipPath: `inset(0 ${100 - splitPct}% 0 0)` }}
          >
            <HoodieStillPreview yarn={leftYarn} manifest={manifest} width={520} height={693} />
          </div>
          <div className="compare-divider" style={{ left: `${splitPct}%` }}>
            <div className="compare-handle">⇄</div>
          </div>
        </div>
      </div>
    </div>
  );
}
