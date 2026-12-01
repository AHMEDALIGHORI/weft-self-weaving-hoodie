import React, { useCallback, useEffect, useState } from 'react';
import { Activity, ArrowLeftRight, Grid, ShoppingBag, Volume2, VolumeX } from 'lucide-react';
import { PRODUCT, YARNS } from './data/yarns';
import { loomAudio } from './audio/loomAudio';
import PreloaderCurtain from './components/PreloaderCurtain';
import HeroWeaveStage from './components/HeroWeaveStage';
import ScrollCinemaSection from './components/ScrollCinemaSection';
import BottomEditorial from './components/BottomEditorial';
import AtelierFooter from './components/AtelierFooter';
import CompareModal from './components/CompareModal';
import CinemaWallModal from './components/CinemaWallModal';
import FitVisualizerModal from './components/FitVisualizerModal';
import GarmentBagDrawer from './components/GarmentBagDrawer';
import ShuttleCursor from './components/ShuttleCursor';

const BAG_STORAGE_KEY = 'weft-garment-bag-v1';

const LIGHTING_MOODS = [
  { id: 'obsidian', label: 'OBSIDIAN' },
  { id: 'tungsten', label: 'TUNGSTEN' },
  { id: 'daylight', label: 'DAYLIGHT' }
];

function loadInitialBag() {
  try {
    const raw = localStorage.getItem(BAG_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return parsed
      .map((entry) => {
        const yarn = YARNS.find((y) => y.id === entry.yarnId);
        return yarn ? { ...entry, yarn } : null;
      })
      .filter(Boolean);
  } catch {
    return [];
  }
}

export default function App() {
  const [activeYarn, setActiveYarn] = useState(YARNS[0]);
  const [selectedSize, setSelectedSize] = useState('L');
  const [lightingMood, setLightingMood] = useState('obsidian');
  const [bagItems, setBagItems] = useState(loadInitialBag);
  const [bagOpen, setBagOpen] = useState(false);
  const [fitOpen, setFitOpen] = useState(false);
  const [compareOpen, setCompareOpen] = useState(false);
  const [cinemaWallOpen, setCinemaWallOpen] = useState(false);
  const [loupeEnabled, setLoupeEnabled] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [telemetryEnabled, setTelemetryEnabled] = useState(false);
  const [replaySignal, setReplaySignal] = useState(0);
  const [preloaderDone, setPreloaderDone] = useState(false);
  const [telemetry, setTelemetry] = useState({
    progress: 0,
    rate: '1.4x',
    source: 'GOOGLE FLOW AI',
    settled: false
  });

  const [reducedMotion, setReducedMotion] = useState(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches || false;
  });

  // Live Yarn Palette Ambient Theme Engine (Feature 8)
  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty('--yarn-hex', activeYarn.hex);
    root.style.setProperty('--yarn-accent', activeYarn.accent);
    root.style.setProperty('--yarn-glow', activeYarn.glow);
  }, [activeYarn]);

  // Studio Lighting Mood Switcher (Upgrade 5)
  useEffect(() => {
    document.documentElement.setAttribute('data-lighting', lightingMood);
  }, [lightingMood]);

  // Persist Garment Bag
  useEffect(() => {
    try {
      const serializable = bagItems.map(({ yarn, ...rest }) => ({ ...rest, yarnId: yarn.id }));
      localStorage.setItem(BAG_STORAGE_KEY, JSON.stringify(serializable));
    } catch {
      // ignore storage quota issues
    }
  }, [bagItems]);

  const handleSelectYarn = useCallback((yarn) => {
    loomAudio.playClothRustle();
    setActiveYarn(yarn);
  }, []);

  const handleSelectYarnAndScroll = useCallback(
    (yarn) => {
      handleSelectYarn(yarn);
      document.getElementById('stage')?.scrollIntoView({ behavior: 'smooth' });
    },
    [handleSelectYarn]
  );

  const handleToggleSound = useCallback(() => {
    setSoundEnabled((prev) => {
      const next = !prev;
      loomAudio.setEnabled(next);
      return next;
    });
  }, []);

  const handleAddToBag = useCallback((yarn, size, monogram = '') => {
    const cleanMono = monogram ? monogram.split('').join('.') + '.' : '';
    const key = `${yarn.id}-${size}-${cleanMono}`;
    setBagItems((prev) => {
      const existing = prev.find((i) => i.key === key);
      if (existing) {
        return prev.map((i) => (i.key === key ? { ...i, qty: i.qty + 1 } : i));
      }
      const serialNum = String(Math.floor(11 + Math.random() * 88)).padStart(3, '0');
      return [
        ...prev,
        {
          key,
          yarn,
          size,
          monogram: cleanMono,
          qty: 1,
          serial: `${PRODUCT.sku}-${yarn.code}-${serialNum}`
        }
      ];
    });
    setBagOpen(true);
  }, []);

  const handleUpdateQty = useCallback((key, nextQty) => {
    if (nextQty <= 0) {
      setBagItems((prev) => prev.filter((i) => i.key !== key));
      return;
    }
    setBagItems((prev) => prev.map((i) => (i.key === key ? { ...i, qty: nextQty } : i)));
  }, []);

  const handleRemoveItem = useCallback((key) => {
    setBagItems((prev) => prev.filter((i) => i.key !== key));
  }, []);

  // Global Keyboard Navigation (Feature 10)
  useEffect(() => {
    const onKeyDown = (e) => {
      const tag = document.activeElement?.tagName?.toLowerCase();
      if (tag === 'input' || tag === 'textarea') return;

      if (e.key === 'Escape') {
        setBagOpen(false);
        setFitOpen(false);
        setCompareOpen(false);
        setCinemaWallOpen(false);
        return;
      }

      if (bagOpen || fitOpen || compareOpen || cinemaWallOpen) return;

      if (e.key === 'ArrowRight') {
        e.preventDefault();
        const next = YARNS[(activeYarn.index + 1) % YARNS.length];
        handleSelectYarn(next);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        const prev = YARNS[(activeYarn.index - 1 + YARNS.length) % YARNS.length];
        handleSelectYarn(prev);
      } else if (e.code === 'Space') {
        e.preventDefault();
        loomAudio.playClothRustle();
        setReplaySignal((n) => n + 1);
      } else if (e.key.toLowerCase() === 'l') {
        setLoupeEnabled((v) => !v);
      } else if (e.key.toLowerCase() === 'c') {
        setCompareOpen(true);
      } else if (e.key.toLowerCase() === 'w') {
        setCinemaWallOpen(true);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeYarn, bagOpen, fitOpen, compareOpen, cinemaWallOpen, handleSelectYarn]);

  const totalBagCount = bagItems.reduce((sum, item) => sum + item.qty, 0);

  return (
    <>
      <div className="ambient-backdrop" aria-hidden="true" />
      <ShuttleCursor enabled={!reducedMotion} />

      {!preloaderDone && (
        <PreloaderCurtain
          firstVideoUrl={`/media/videos/${YARNS[0].videoPath}`}
          onReady={() => setPreloaderDone(true)}
        />
      )}

      {/* Minimal Floating Top Navigation */}
      <header className="top-nav">
        <div className="nav-brand">
          <a href="#stage" className="nav-logo" style={{ color: 'inherit', textDecoration: 'none' }}>
            WEFT
          </a>
          <span className="nav-edition">{PRODUCT.edition}</span>
        </div>

        {/* Studio Lighting Mood Switcher (Upgrade 5) */}
        <div className="nav-center">
          <div className="lighting-bar" role="group" aria-label="Studio lighting mood">
            {LIGHTING_MOODS.map((m) => (
              <button
                key={m.id}
                type="button"
                className={`lighting-chip ${lightingMood === m.id ? 'is-active' : ''}`}
                onClick={() => {
                  loomAudio.playClick(390);
                  setLightingMood(m.id);
                }}
              >
                {m.label}
              </button>
            ))}
          </div>
        </div>

        <div className="nav-actions">
          <button
            type="button"
            className={`nav-pill ${soundEnabled ? 'is-active' : ''}`}
            onClick={handleToggleSound}
            aria-label="Toggle loom soundscape"
          >
            {soundEnabled ? <Volume2 size={13} /> : <VolumeX size={13} />}
            <span>{soundEnabled ? 'SOUND ON' : 'SOUND'}</span>
          </button>

          <button
            type="button"
            className={`nav-pill ${telemetryEnabled ? 'is-active' : ''}`}
            onClick={() => setTelemetryEnabled((v) => !v)}
            aria-label="Toggle loom telemetry HUD"
          >
            <Activity size={13} />
            <span>HUD</span>
          </button>

          <button
            type="button"
            className="nav-pill"
            onClick={() => setCinemaWallOpen(true)}
            aria-label="Open All-5 Synchronized Cinema Wall"
          >
            <Grid size={13} />
            <span>WALL</span>
          </button>

          <button
            type="button"
            className="nav-pill"
            onClick={() => setCompareOpen(true)}
            aria-label="Compare yarns"
          >
            <ArrowLeftRight size={13} />
            <span>COMPARE</span>
          </button>

          <button
            type="button"
            className="nav-pill"
            onClick={() => setBagOpen(true)}
            aria-label="Open garment bag"
          >
            <ShoppingBag size={13} />
            <span>BAG</span>
            {totalBagCount > 0 && <span className="bag-count">{totalBagCount}</span>}
          </button>
        </div>
      </header>

      <main>
        <HeroWeaveStage
          activeYarn={activeYarn}
          onSelectYarn={handleSelectYarn}
          selectedSize={selectedSize}
          onSelectSize={setSelectedSize}
          onAddToBag={handleAddToBag}
          onOpenFitModal={() => setFitOpen(true)}
          onOpenCompareModal={() => setCompareOpen(true)}
          onOpenCinemaWall={() => setCinemaWallOpen(true)}
          reducedMotion={reducedMotion}
          replaySignal={replaySignal}
          loupeEnabled={loupeEnabled}
          onToggleLoupe={() => setLoupeEnabled((v) => !v)}
          onTelemetryChange={setTelemetry}
        />

        {/* Scroll-Scrubbed Unravel & Re-Weave Cinema Interlude (Upgrade 1) */}
        <ScrollCinemaSection activeYarn={activeYarn} reducedMotion={reducedMotion} />

        <BottomEditorial
          activeYarn={activeYarn}
          onSelectYarnAndScroll={handleSelectYarnAndScroll}
          reducedMotion={reducedMotion}
        />
      </main>

      <AtelierFooter
        activeYarn={activeYarn}
        reducedMotion={reducedMotion}
        onToggleReducedMotion={() => setReducedMotion((v) => !v)}
        soundEnabled={soundEnabled}
        onToggleSound={handleToggleSound}
        telemetryEnabled={telemetryEnabled}
        onToggleTelemetry={() => setTelemetryEnabled((v) => !v)}
        onOpenFitModal={() => setFitOpen(true)}
        onOpenCompareModal={() => setCompareOpen(true)}
      />

      {/* Optional Loom Telemetry HUD (Feature 10) */}
      {telemetryEnabled && (
        <aside className="telemetry-hud" aria-label="Loom telemetry">
          <span>YARN</span>
          <strong>
            {activeYarn.name.toUpperCase()} ({activeYarn.hex.toUpperCase()})
          </strong>
          <span>WEAVE</span>
          <strong>
            {telemetry.progress}% · {telemetry.rate}
          </strong>
          <span>LIGHTING</span>
          <strong>{lightingMood.toUpperCase()}</strong>
          <span>FEED</span>
          <strong>{telemetry.source}</strong>
        </aside>
      )}

      {/* Modals & Garment Bag Drawer */}
      <CompareModal
        isOpen={compareOpen}
        onClose={() => setCompareOpen(false)}
        initialLeftYarn={activeYarn}
      />

      <CinemaWallModal
        isOpen={cinemaWallOpen}
        onClose={() => setCinemaWallOpen(false)}
        onPickYarn={handleSelectYarn}
      />

      <FitVisualizerModal
        isOpen={fitOpen}
        onClose={() => setFitOpen(false)}
        selectedSize={selectedSize}
        onApplySize={setSelectedSize}
      />

      <GarmentBagDrawer
        isOpen={bagOpen}
        onClose={() => setBagOpen(false)}
        items={bagItems}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onClearBag={() => setBagItems([])}
      />
    </>
  );
}
