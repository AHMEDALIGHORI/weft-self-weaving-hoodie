import React, { useState } from 'react';
import { Download, Minus, Plus, Trash2, X } from 'lucide-react';
import { PRODUCT } from '../data/yarns';
import { loomAudio } from '../audio/loomAudio';
import HoodieStillPreview from './HoodieStillPreview';

async function downloadDigitalCertificate(cert) {
  const canvas = document.createElement('canvas');
  canvas.width = 1200;
  canvas.height = 760;
  const ctx = canvas.getContext('2d');

  // Deep obsidian background
  ctx.fillStyle = '#09090b';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Accent outer frame
  ctx.strokeStyle = cert.primaryItem.yarn.accent;
  ctx.lineWidth = 2;
  ctx.strokeRect(28, 28, canvas.width - 56, canvas.height - 56);
  ctx.strokeStyle = 'rgba(242,239,233,0.14)';
  ctx.lineWidth = 1;
  ctx.strokeRect(40, 40, canvas.width - 80, canvas.height - 80);

  // Load real Google Flow AI hoodie still on left side
  try {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    await new Promise((resolve, reject) => {
      img.onload = resolve;
      img.onerror = reject;
      img.src = `/media/images/${cert.primaryItem.yarn.stillPath}`;
    });
    ctx.drawImage(img, 76, 86, 420, 560);
    ctx.strokeStyle = 'rgba(255,255,255,0.14)';
    ctx.strokeRect(76, 86, 420, 560);
  } catch {
    // proceed with text-only certificate if image fails
  }

  // Right typography column
  const x = 548;
  ctx.fillStyle = cert.primaryItem.yarn.accent;
  ctx.font = '500 16px "IBM Plex Mono", monospace';
  ctx.fillText('WEFT ATELIER · DIGITAL LOOM CERTIFICATE', x, 130);

  ctx.fillStyle = '#f2efe9';
  ctx.font = '400 54px "Cormorant Garamond", Georgia, serif';
  ctx.fillText('Allocation Confirmed', x, 198);

  ctx.fillStyle = 'rgba(242,239,233,0.68)';
  ctx.font = '400 18px "IBM Plex Mono", monospace';
  const lines = [
    `OWNER           ${cert.ownerName.toUpperCase()}`,
    `DESTINATION     ${cert.city.toUpperCase()}`,
    `GARMENT         ${PRODUCT.name}`,
    `YARN LOT        ${cert.primaryItem.yarn.name.toUpperCase()} (${cert.primaryItem.yarn.lot})`,
    `SIZE            ${cert.primaryItem.size} · OVERSIZED`,
    `MONOGRAM        ${cert.primaryItem.monogram || 'UNMARKED'}`,
    `LOOM SERIAL     ${cert.primaryItem.serial}`,
    `PIECES          ${cert.totalQty} · TOTAL $${cert.subtotal} USD`,
    `ISSUED          ${cert.issuedAt}`
  ];

  lines.forEach((line, idx) => {
    ctx.fillText(line, x, 272 + idx * 38);
  });

  // Woven ecru tape strip at bottom right
  ctx.fillStyle = '#e9e3d5';
  ctx.fillRect(x, 636, 560, 44);
  ctx.fillStyle = cert.primaryItem.yarn.hex;
  ctx.fillRect(x, 636, 12, 44);
  ctx.fillStyle = '#151412';
  ctx.font = '500 15px "IBM Plex Mono", monospace';
  ctx.fillText(
    `WEFT · ${cert.primaryItem.serial} · ${cert.primaryItem.monogram || 'ATELIER RUN 04'}`,
    x + 26,
    664
  );

  const link = document.createElement('a');
  link.download = `WEFT-Certificate-${cert.primaryItem.serial}.png`;
  link.href = canvas.toDataURL('image/png');
  link.click();
}

export default function GarmentBagDrawer({
  isOpen,
  onClose,
  items,
  onUpdateQty,
  onRemoveItem,
  onClearBag
}) {
  const [step, setStep] = useState('bag'); // 'bag' | 'checkout' | 'certificate'
  const [ownerName, setOwnerName] = useState('');
  const [city, setCity] = useState('');
  const [certificate, setCertificate] = useState(null);

  if (!isOpen) return null;

  const subtotal = items.reduce((acc, item) => acc + item.qty * PRODUCT.price, 0);
  const totalQty = items.reduce((a, i) => a + i.qty, 0);

  const handleConfirmAllocation = (e) => {
    e.preventDefault();
    if (!items.length) return;
    loomAudio.playBagChime();
    setCertificate({
      ownerName: ownerName.trim() || 'Atelier Collector',
      city: city.trim() || 'Worldwide Express',
      primaryItem: items[0],
      totalQty,
      subtotal,
      issuedAt: new Date().toISOString().slice(0, 10)
    });
    onClearBag();
    setStep('certificate');
  };

  const handleClose = () => {
    if (step === 'certificate') setStep('bag');
    onClose();
  };

  return (
    <div className="drawer-backdrop" onClick={handleClose}>
      <aside className="drawer-panel" onClick={(e) => e.stopPropagation()} aria-label="Garment bag">
        <div className="modal-head">
          <div>
            <div className="section-eyebrow" style={{ marginBottom: '0.15rem' }}>
              {step === 'bag'
                ? 'ATELIER GARMENT BAG'
                : step === 'checkout'
                ? 'ALLOCATION DISPATCH'
                : 'DIGITAL LOOM CERTIFICATE'}
            </div>
            <h2 className="modal-title" style={{ fontSize: '1.45rem' }}>
              {step === 'certificate' ? 'Allocation Reserved' : `${totalQty} Piece(s)`}
            </h2>
          </div>
          <button type="button" className="icon-close" onClick={handleClose} aria-label="Close bag">
            <X size={16} />
          </button>
        </div>

        <div className="bag-items">
          {step === 'certificate' && certificate ? (
            <div className="cert-preview-card">
              <div className="section-eyebrow" style={{ marginBottom: 0 }}>
                CERTIFIED RUN 04 · {certificate.primaryItem.serial}
              </div>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.65rem' }}>
                {certificate.ownerName}
              </div>
              <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)', lineHeight: 1.6 }}>
                Your {certificate.primaryItem.yarn.name} hoodie (Size {certificate.primaryItem.size}
                {certificate.primaryItem.monogram
                  ? `, Monogram ${certificate.primaryItem.monogram}`
                  : ''}
                ) has been allocated for dispatch to {certificate.city}.
              </p>
              <button
                type="button"
                className="add-bag-btn"
                onClick={() => downloadDigitalCertificate(certificate)}
              >
                <Download size={14} />
                DOWNLOAD PNG CERTIFICATE
              </button>
            </div>
          ) : step === 'checkout' ? (
            <form id="weft-checkout-form" className="checkout-form" onSubmit={handleConfirmAllocation}>
              <label className="checkout-field">
                COLLECTOR FULL NAME
                <input
                  type="text"
                  required
                  value={ownerName}
                  onChange={(e) => setOwnerName(e.target.value)}
                  placeholder="e.g. Elena Vance"
                  className="checkout-input"
                />
              </label>
              <label className="checkout-field">
                DISPATCH CITY &amp; COUNTRY
                <input
                  type="text"
                  required
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="e.g. Tokyo, Japan"
                  className="checkout-input"
                />
              </label>
              <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)', lineHeight: 1.55 }}>
                Your name and woven Loom Serial will be inscribed on your downloadable Digital Loom
                Certificate.
              </p>
            </form>
          ) : items.length === 0 ? (
            <p
              style={{
                color: 'var(--text-muted)',
                fontSize: '0.88rem',
                lineHeight: 1.6,
                marginTop: '1rem'
              }}
            >
              Your garment bag is empty. Select a yarn colorway, size, and optional monogram to
              allocate a numbered piece from Run 04.
            </p>
          ) : (
            items.map((item) => (
              <div key={item.key} className="bag-item">
                <div className="bag-thumb">
                  <HoodieStillPreview yarn={item.yarn} />
                </div>
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', gap: '0.5rem' }}>
                    <strong style={{ fontWeight: 500, fontSize: '0.92rem' }}>
                      {item.yarn.name} · Size {item.size}
                    </strong>
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.82rem' }}>
                      ${item.qty * PRODUCT.price}
                    </span>
                  </div>
                  <div className="bag-serial">
                    SERIAL: {item.serial}
                    {item.monogram ? ` · ${item.monogram}` : ''}
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <div className="qty-controls">
                      <button
                        type="button"
                        onClick={() => onUpdateQty(item.key, item.qty - 1)}
                        aria-label="Decrease quantity"
                      >
                        <Minus size={12} />
                      </button>
                      <span>{item.qty}</span>
                      <button
                        type="button"
                        onClick={() => onUpdateQty(item.key, item.qty + 1)}
                        aria-label="Increase quantity"
                      >
                        <Plus size={12} />
                      </button>
                    </div>
                    <button
                      type="button"
                      onClick={() => onRemoveItem(item.key)}
                      aria-label="Remove item"
                      style={{ color: 'var(--text-dim)', marginTop: '0.55rem' }}
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {step !== 'certificate' && (
          <div
            style={{
              borderTop: '1px solid var(--border)',
              paddingTop: '1rem',
              display: 'flex',
              flexDirection: 'column',
              gap: '0.85rem'
            }}
          >
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.78rem'
              }}
            >
              <span style={{ color: 'var(--text-muted)' }}>COMPLIMENTARY CEDAR BRUSH</span>
              <span>INCLUDED</span>
            </div>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.95rem'
              }}
            >
              <span>SUBTOTAL</span>
              <strong>${subtotal} USD</strong>
            </div>

            {step === 'bag' ? (
              <button
                type="button"
                className="add-bag-btn"
                disabled={items.length === 0}
                style={{ opacity: items.length === 0 ? 0.4 : 1 }}
                onClick={() => setStep('checkout')}
              >
                PROCEED TO ALLOCATION
              </button>
            ) : (
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                <button
                  type="button"
                  className="stage-btn"
                  style={{ borderRadius: '4px', padding: '0 1rem' }}
                  onClick={() => setStep('bag')}
                >
                  BACK
                </button>
                <button type="submit" form="weft-checkout-form" className="add-bag-btn">
                  CONFIRM &amp; ISSUE CERTIFICATE
                </button>
              </div>
            )}
          </div>
        )}
      </aside>
    </div>
  );
}
