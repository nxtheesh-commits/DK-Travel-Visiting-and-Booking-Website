import { useCallback, useEffect, useRef, useState } from 'react';
import {
  Maximize2,
  Minimize2,
  MoveHorizontal,
  Pause,
  Play,
  RotateCcw,
  RotateCw,
  Undo2,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import type { SiteContent } from '../data/content';
import {
  ORBIT_FRAME_COUNT,
  ORBIT_ZOOM_MAX,
  ORBIT_ZOOM_MIN,
  ORBIT_ZOOM_STEP,
  buildProgressiveLoadOrder,
  clampFloatFrame,
  clampFrameIndex,
  clampZoom,
  findNearestLoadedFrame,
  getOrbitFrameUrl,
  getOrbitPercent,
  getOrbitViewKey,
  stepPingPongPosition,
} from '../utils/orbitViewer';

interface Vehicle360ViewerProps {
  content: SiteContent;
}

const PIXELS_PER_FULL_SWEEP = 780;
const AUTO_FRAMES_PER_SECOND = 16;

export function Vehicle360Viewer({ content }: Vehicle360ViewerProps) {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const imagesRef = useRef<Array<HTMLImageElement | null>>(
    Array.from({ length: ORBIT_FRAME_COUNT }, () => null),
  );
  const loadedFlagsRef = useRef<boolean[]>(
    Array.from({ length: ORBIT_FRAME_COUNT }, () => false),
  );

  const framePosRef = useRef<number>(0);
  const velocityRef = useRef<number>(0);
  const directionRef = useRef<1 | -1>(1);
  const zoomRef = useRef<number>(ORBIT_ZOOM_MIN);
  const autoPlayRef = useRef<boolean>(false);
  const isDraggingRef = useRef<boolean>(false);
  const dragStartXRef = useRef<number>(0);
  const lastMoveXRef = useRef<number>(0);
  const lastMoveTimeRef = useRef<number>(0);
  const lastUiSyncRef = useRef<number>(0);
  const pinchStartDistRef = useRef<number | null>(null);
  const pinchStartZoomRef = useRef<number>(ORBIT_ZOOM_MIN);

  const [activeFrame, setActiveFrame] = useState<number>(0);
  const [loadedCount, setLoadedCount] = useState<number>(0);
  const [firstFrameReady, setFirstFrameReady] = useState<boolean>(false);
  const [zoom, setZoom] = useState<number>(ORBIT_ZOOM_MIN);
  const [isAutoPlaying, setIsAutoPlaying] = useState<boolean>(false);
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);

  // Draws the nearest loaded real vehicle frame cleanly onto the crisp DPR-scaled canvas
  const drawFrame = useCallback((targetPos: number, zoomLevel: number = zoomRef.current) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const nearestIdx = findNearestLoadedFrame(
      Math.round(targetPos),
      loadedFlagsRef.current,
    );
    if (nearestIdx < 0) return;

    const img = imagesRef.current[nearestIdx];
    if (!img || !img.complete || img.naturalWidth === 0) return;

    const rect = canvas.getBoundingClientRect();
    const cssW = Math.max(1, rect.width);
    const cssH = Math.max(1, rect.height);
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const pixelW = Math.round(cssW * dpr);
    const pixelH = Math.round(cssH * dpr);

    if (canvas.width !== pixelW || canvas.height !== pixelH) {
      canvas.width = pixelW;
      canvas.height = pixelH;
    }

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, cssW, cssH);

    // Compute cover scaling so the real vehicle fills the showroom frame with natural framing
    const imgRatio = img.naturalWidth / img.naturalHeight;
    const boxRatio = cssW / cssH;
    let drawW: number;
    let drawH: number;

    if (boxRatio > imgRatio) {
      drawW = cssW;
      drawH = cssW / imgRatio;
    } else {
      drawH = cssH;
      drawW = cssH * imgRatio;
    }

    const scaledW = drawW * zoomLevel;
    const scaledH = drawH * zoomLevel;
    const offsetX = (cssW - scaledW) / 2;
    // Slight vertical bias downward (0.54) keeps roof crown and grassy foreground balanced
    const offsetY = (cssH - scaledH) * 0.54;

    ctx.drawImage(img, offsetX, offsetY, scaledW, scaledH);
  }, []);

  const syncUiFrame = useCallback((pos: number, force = false) => {
    const now = performance.now();
    if (!force && now - lastUiSyncRef.current < 45) return;
    lastUiSyncRef.current = now;
    setActiveFrame(clampFrameIndex(Math.round(pos)));
  }, []);

  const setFrameImmediate = useCallback(
    (nextPos: number, forceUi = false) => {
      const clamped = clampFloatFrame(nextPos);
      framePosRef.current = clamped;
      drawFrame(clamped, zoomRef.current);
      syncUiFrame(clamped, forceUi);
    },
    [drawFrame, syncUiFrame],
  );

  // Progressive background frame preloader: frame 0 first, then coarse stride, then all 72 frames
  useEffect(() => {
    let cancelled = false;
    const order = buildProgressiveLoadOrder(ORBIT_FRAME_COUNT);
    let nextQueueIdx = 0;
    let activeLoads = 0;
    const maxConcurrency = 6;
    let doneCount = 0;

    const loadNext = () => {
      if (cancelled) return;
      while (activeLoads < maxConcurrency && nextQueueIdx < order.length) {
        const frameIndex = order[nextQueueIdx++];
        if (loadedFlagsRef.current[frameIndex]) continue;

        activeLoads += 1;
        const img = new Image();
        img.decoding = 'async';
        img.src = getOrbitFrameUrl(frameIndex);

        const handleDone = (ok: boolean) => {
          activeLoads -= 1;
          if (cancelled) return;
          if (ok) {
            imagesRef.current[frameIndex] = img;
            loadedFlagsRef.current[frameIndex] = true;
            doneCount += 1;
            setLoadedCount(doneCount);

            if (frameIndex === 0) {
              setFirstFrameReady(true);
              drawFrame(framePosRef.current, zoomRef.current);
            } else if (Math.abs(Math.round(framePosRef.current) - frameIndex) <= 2) {
              drawFrame(framePosRef.current, zoomRef.current);
            }
          }
          loadNext();
        };

        img.onload = () => handleDone(true);
        img.onerror = () => handleDone(false);
      }
    };

    loadNext();
    return () => {
      cancelled = true;
    };
  }, [drawFrame]);

  // Redraw crisp image when container resizes or enters/exits fullscreen
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ro = new ResizeObserver(() => {
      drawFrame(framePosRef.current, zoomRef.current);
    });
    ro.observe(canvas);
    return () => ro.disconnect();
  }, [drawFrame]);

  // Track browser fullscreen transitions
  useEffect(() => {
    const onFsChange = () => {
      setIsFullscreen(document.fullscreenElement === stageRef.current);
      window.setTimeout(() => drawFrame(framePosRef.current, zoomRef.current), 60);
    };
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, [drawFrame]);

  // Animation loop for smooth inertial glide & ping-pong auto-orbit
  useEffect(() => {
    let rafId = 0;
    let lastTs = performance.now();

    const tick = (now: number) => {
      const dtSec = Math.min(0.05, Math.max(0.001, (now - lastTs) / 1000));
      lastTs = now;

      if (autoPlayRef.current && !isDraggingRef.current) {
        const stepped = stepPingPongPosition(
          framePosRef.current,
          directionRef.current,
          AUTO_FRAMES_PER_SECOND * dtSec,
        );
        directionRef.current = stepped.direction;
        setFrameImmediate(stepped.position);
      } else if (!isDraggingRef.current && Math.abs(velocityRef.current) > 0.04) {
        const nextPos = framePosRef.current + velocityRef.current * dtSec;
        if (nextPos <= 0 || nextPos >= ORBIT_FRAME_COUNT - 1) {
          velocityRef.current = 0;
          setFrameImmediate(nextPos, true);
        } else {
          velocityRef.current *= Math.pow(0.04, dtSec);
          setFrameImmediate(nextPos);
        }
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [setFrameImmediate]);

  const stopAutoPlay = useCallback(() => {
    autoPlayRef.current = false;
    setIsAutoPlaying(false);
  }, []);

  const updateZoom = useCallback(
    (nextZoom: number) => {
      const clamped = clampZoom(nextZoom);
      zoomRef.current = clamped;
      setZoom(clamped);
      drawFrame(framePosRef.current, clamped);
    },
    [drawFrame],
  );

  // Mouse drag handlers (desktop)
  const handlePointerDown = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      if (e.pointerType === 'touch') return; // Touch handled separately for 2-finger pinch support
      stopAutoPlay();
      velocityRef.current = 0;
      isDraggingRef.current = true;
      setIsDragging(true);
      dragStartXRef.current = e.clientX;
      lastMoveXRef.current = e.clientX;
      lastMoveTimeRef.current = performance.now();
      e.currentTarget.setPointerCapture(e.pointerId);
    },
    [stopAutoPlay],
  );

  const handlePointerMove = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      if (e.pointerType === 'touch' || !isDraggingRef.current) return;
      const now = performance.now();
      const dx = e.clientX - lastMoveXRef.current;
      const dtSec = Math.max(0.008, (now - lastMoveTimeRef.current) / 1000);
      lastMoveXRef.current = e.clientX;
      lastMoveTimeRef.current = now;

      const stageW = Math.max(260, stageRef.current?.clientWidth || PIXELS_PER_FULL_SWEEP);
      const sensitivity = ORBIT_FRAME_COUNT / Math.min(PIXELS_PER_FULL_SWEEP, stageW * 0.82);
      // Dragging LEFT reveals the rear/right side (advances frames); dragging RIGHT returns to front-left
      const deltaFrames = -dx * sensitivity;
      velocityRef.current = deltaFrames / dtSec;
      setFrameImmediate(framePosRef.current + deltaFrames);
    },
    [setFrameImmediate],
  );

  const handlePointerUp = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      if (e.pointerType === 'touch') return;
      isDraggingRef.current = false;
      setIsDragging(false);
      if (e.currentTarget.hasPointerCapture(e.pointerId)) {
        e.currentTarget.releasePointerCapture(e.pointerId);
      }
      if (Math.abs(e.clientX - dragStartXRef.current) < 4) {
        velocityRef.current = 0;
      }
      syncUiFrame(framePosRef.current, true);
    },
    [syncUiFrame],
  );

  // Touch handlers supporting smooth 1-finger orbit drag + 2-finger pinch zoom
  const handleTouchStart = useCallback(
    (e: React.TouchEvent<HTMLDivElement>) => {
      if (e.touches.length === 2) {
        isDraggingRef.current = false;
        setIsDragging(false);
        const dx = e.touches[0].clientX - e.touches[1].clientX;
        const dy = e.touches[0].clientY - e.touches[1].clientY;
        pinchStartDistRef.current = Math.hypot(dx, dy);
        pinchStartZoomRef.current = zoomRef.current;
        return;
      }
      if (e.touches.length === 1) {
        pinchStartDistRef.current = null;
        stopAutoPlay();
        velocityRef.current = 0;
        isDraggingRef.current = true;
        setIsDragging(true);
        lastMoveXRef.current = e.touches[0].clientX;
        lastMoveTimeRef.current = performance.now();
      }
    },
    [stopAutoPlay],
  );

  const handleTouchMove = useCallback(
    (e: React.TouchEvent<HTMLDivElement>) => {
      if (e.touches.length === 2 && pinchStartDistRef.current) {
        const dx = e.touches[0].clientX - e.touches[1].clientX;
        const dy = e.touches[0].clientY - e.touches[1].clientY;
        const dist = Math.hypot(dx, dy);
        updateZoom(pinchStartZoomRef.current * (dist / pinchStartDistRef.current));
        return;
      }
      if (e.touches.length === 1 && isDraggingRef.current) {
        const now = performance.now();
        const x = e.touches[0].clientX;
        const dx = x - lastMoveXRef.current;
        const dtSec = Math.max(0.008, (now - lastMoveTimeRef.current) / 1000);
        lastMoveXRef.current = x;
        lastMoveTimeRef.current = now;

        const stageW = Math.max(240, stageRef.current?.clientWidth || 360);
        const sensitivity = ORBIT_FRAME_COUNT / Math.max(260, stageW * 0.92);
        const deltaFrames = -dx * sensitivity;
        velocityRef.current = deltaFrames / dtSec;
        setFrameImmediate(framePosRef.current + deltaFrames);
      }
    },
    [setFrameImmediate, updateZoom],
  );

  const handleTouchEnd = useCallback(() => {
    pinchStartDistRef.current = null;
    isDraggingRef.current = false;
    setIsDragging(false);
    syncUiFrame(framePosRef.current, true);
  }, [syncUiFrame]);

  // Double-click toggles comfortable detail zoom (1.6x <-> 1.0x)
  const handleDoubleClick = useCallback(() => {
    updateZoom(zoomRef.current > 1.15 ? ORBIT_ZOOM_MIN : 1.6);
  }, [updateZoom]);

  // Button controls
  const handleStepLeft = useCallback(() => {
    stopAutoPlay();
    velocityRef.current = 0;
    setFrameImmediate(framePosRef.current - 9, true);
  }, [setFrameImmediate, stopAutoPlay]);

  const handleStepRight = useCallback(() => {
    stopAutoPlay();
    velocityRef.current = 0;
    setFrameImmediate(framePosRef.current + 9, true);
  }, [setFrameImmediate, stopAutoPlay]);

  const handleZoomIn = useCallback(() => {
    updateZoom(zoomRef.current + ORBIT_ZOOM_STEP);
  }, [updateZoom]);

  const handleZoomOut = useCallback(() => {
    updateZoom(zoomRef.current - ORBIT_ZOOM_STEP);
  }, [updateZoom]);

  const handleToggleAutoPlay = useCallback(() => {
    velocityRef.current = 0;
    setIsAutoPlaying((prev) => {
      const next = !prev;
      autoPlayRef.current = next;
      return next;
    });
  }, []);

  const handleReset = useCallback(() => {
    stopAutoPlay();
    velocityRef.current = 0;
    directionRef.current = 1;
    updateZoom(ORBIT_ZOOM_MIN);
    setFrameImmediate(0, true);
  }, [setFrameImmediate, stopAutoPlay, updateZoom]);

  const handleToggleFullscreen = useCallback(async () => {
    const stage = stageRef.current;
    if (!stage) return;
    try {
      if (document.fullscreenElement === stage) {
        await document.exitFullscreen();
      } else if (stage.requestFullscreen) {
        await stage.requestFullscreen();
      }
    } catch {
      // Ignore fullscreen denial inside restricted iframes
    }
  }, []);

  const handleSliderChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      stopAutoPlay();
      velocityRef.current = 0;
      setFrameImmediate(Number(e.target.value), true);
    },
    [setFrameImmediate, stopAutoPlay],
  );

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent<HTMLDivElement>) => {
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        handleStepLeft();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        handleStepRight();
      } else if (e.key === '+' || e.key === '=') {
        e.preventDefault();
        handleZoomIn();
      } else if (e.key === '-' || e.key === '_') {
        e.preventDefault();
        handleZoomOut();
      } else if (e.key.toLowerCase() === 'r') {
        e.preventDefault();
        handleReset();
      } else if (e.key === ' ') {
        e.preventDefault();
        handleToggleAutoPlay();
      }
    },
    [
      handleReset,
      handleStepLeft,
      handleStepRight,
      handleToggleAutoPlay,
      handleZoomIn,
      handleZoomOut,
    ],
  );

  const viewKey = getOrbitViewKey(activeFrame);
  const viewLabel = content.viewer360.views[viewKey];
  const progressPct = getOrbitPercent(activeFrame);
  const preloadPct = Math.round((loadedCount / ORBIT_FRAME_COUNT) * 100);

  return (
    <section
      id="explore-360"
      className="py-12 lg:py-14 bg-dk-bg-alt border-y border-dk-border transition-colors duration-250"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading preserving DK Travels typography and aesthetic coral glow */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6 lg:mb-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-dk-coral-text dk-coral-text-glow-subtle mb-2">
              {content.viewer360.kicker}
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-dk-text dk-coral-text-glow">
              {content.viewer360.heading}
            </h2>
            <p className="mt-2.5 text-base text-dk-muted leading-relaxed">
              {content.viewer360.subtitle}
            </p>
          </div>
          <p className="text-sm font-medium text-dk-muted shrink-0">
            {content.viewer360.metaLabel}
          </p>
        </div>

        {/* Real-Vehicle Interactive 360° Orbit Stage (exact 16:9 preserves full roof & tyres uncropped) */}
        <div
          ref={stageRef}
          tabIndex={0}
          onKeyDown={handleKeyDown}
          aria-label={`${content.viewer360.heading} — ${content.viewer360.dragInstruction}`}
          className={`relative mx-auto rounded-3xl overflow-hidden border border-dk-border-strong bg-dk-surface dk-coral-glow focus:outline-none focus:ring-2 focus:ring-dk-coral/60 ${
            isFullscreen
              ? 'max-w-none rounded-none border-0 h-screen flex flex-col'
              : 'max-w-[860px]'
          }`}
        >
          {/* Interactive High-Res Real-Photo Canvas */}
          <div
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
            onTouchCancel={handleTouchEnd}
            onDoubleClick={handleDoubleClick}
            className={`relative w-full overflow-hidden select-none touch-pan-y bg-dk-bg ${
              isFullscreen ? 'flex-1 min-h-0' : 'aspect-[16/9]'
            } ${isDragging ? 'cursor-grabbing' : 'cursor-grab'}`}
          >
            {/* Initial hero image fallback until canvas draws frame 0 */}
            {!firstFrameReady && (
              <img
                src={getOrbitFrameUrl(0)}
                alt="DK Travels Force Traveller AC TN.97.D.7725 front-left exterior"
                className="w-full h-full object-cover object-[50%_54%] pointer-events-none"
                draggable={false}
              />
            )}

            <canvas
              ref={canvasRef}
              role="img"
              aria-label={`DK Travels Force Traveller AC TN.97.D.7725 — ${viewLabel}`}
              className={`block w-full h-full pointer-events-none ${
                firstFrameReady ? 'opacity-100' : 'opacity-0'
              }`}
            />

            {/* Minimal top-left live angle readout pill */}
            <div className="pointer-events-none absolute top-4 left-4 flex items-center gap-2 rounded-full bg-dk-navy/85 text-dk-cream px-3.5 py-1.5 text-xs font-semibold border border-white/15">
              <MoveHorizontal className="w-3.5 h-3.5 text-dk-coral shrink-0" />
              <span>{viewLabel}</span>
              <span className="text-dk-cream/65 tabular-nums">· {progressPct}%</span>
            </div>

            {/* Subtle top-right zoom badge when magnified */}
            {zoom > 1.02 && (
              <div className="pointer-events-none absolute top-4 right-4 rounded-full bg-dk-navy/85 text-dk-cream px-3 py-1.5 text-xs font-semibold tabular-nums border border-white/15">
                {zoom.toFixed(1)}×
              </div>
            )}

            {/* Slim bottom progress preload strip (hides cleanly once all 72 frames are ready) */}
            {loadedCount < ORBIT_FRAME_COUNT && (
              <div className="pointer-events-none absolute bottom-0 inset-x-0 h-1 bg-black/25">
                <div
                  className="h-full bg-dk-coral transition-all duration-150"
                  style={{ width: `${preloadPct}%` }}
                />
              </div>
            )}
          </div>

          {/* Interactive Angle Scrubber Bar */}
          <div className="bg-dk-surface px-4 sm:px-6 pt-3 pb-1 border-t border-dk-border">
            <div className="flex items-center gap-3">
              <span className="hidden sm:inline text-[11px] font-semibold uppercase tracking-wider text-dk-muted shrink-0">
                {content.viewer360.views.frontLeft}
              </span>
              <input
                type="range"
                min={0}
                max={ORBIT_FRAME_COUNT - 1}
                step={1}
                value={activeFrame}
                onChange={handleSliderChange}
                aria-label={content.viewer360.scrubAria}
                className="w-full h-1.5 rounded-full appearance-none bg-dk-border-strong accent-[#FF6B5B] cursor-pointer"
              />
              <span className="hidden sm:inline text-[11px] font-semibold uppercase tracking-wider text-dk-muted shrink-0">
                {content.viewer360.views.rightSide}
              </span>
            </div>
          </div>

          {/* Unified Bottom Control Dock */}
          <div className="bg-dk-surface px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-xs sm:text-sm font-medium text-dk-muted">
              <MoveHorizontal className="w-4 h-4 text-dk-coral-text shrink-0" />
              <span>{content.viewer360.dragInstruction}</span>
            </div>

            <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
              <button
                type="button"
                onClick={handleStepLeft}
                aria-label={content.viewer360.rotateLeftAria}
                title={content.viewer360.rotateLeftAria}
                className="w-9 h-9 inline-flex items-center justify-center rounded-xl border border-dk-border bg-dk-bg text-dk-text hover:border-dk-coral hover:text-dk-coral-text transition-colors cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={handleStepRight}
                aria-label={content.viewer360.rotateRightAria}
                title={content.viewer360.rotateRightAria}
                className="w-9 h-9 inline-flex items-center justify-center rounded-xl border border-dk-border bg-dk-bg text-dk-text hover:border-dk-coral hover:text-dk-coral-text transition-colors cursor-pointer"
              >
                <RotateCw className="w-4 h-4" />
              </button>

              <span className="h-5 w-px bg-dk-border mx-0.5 hidden sm:inline-block" />

              <button
                type="button"
                onClick={handleZoomIn}
                disabled={zoom >= ORBIT_ZOOM_MAX}
                aria-label={content.viewer360.zoomInAria}
                title={content.viewer360.zoomInAria}
                className="w-9 h-9 inline-flex items-center justify-center rounded-xl border border-dk-border bg-dk-bg text-dk-text hover:border-dk-coral hover:text-dk-coral-text transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
              >
                <ZoomIn className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={handleZoomOut}
                disabled={zoom <= ORBIT_ZOOM_MIN}
                aria-label={content.viewer360.zoomOutAria}
                title={content.viewer360.zoomOutAria}
                className="w-9 h-9 inline-flex items-center justify-center rounded-xl border border-dk-border bg-dk-bg text-dk-text hover:border-dk-coral hover:text-dk-coral-text transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
              >
                <ZoomOut className="w-4 h-4" />
              </button>

              <span className="h-5 w-px bg-dk-border mx-0.5 hidden sm:inline-block" />

              <button
                type="button"
                onClick={handleToggleAutoPlay}
                aria-pressed={isAutoPlaying}
                aria-label={
                  isAutoPlaying
                    ? content.viewer360.pauseLabel
                    : content.viewer360.autoPlayLabel
                }
                className={`h-9 px-3 inline-flex items-center gap-1.5 rounded-xl border text-xs font-semibold transition-colors cursor-pointer ${
                  isAutoPlaying
                    ? 'border-dk-coral bg-dk-coral text-dk-on-coral'
                    : 'border-dk-border bg-dk-bg text-dk-text hover:border-dk-coral hover:text-dk-coral-text'
                }`}
              >
                {isAutoPlaying ? (
                  <>
                    <Pause className="w-3.5 h-3.5" />
                    <span className="hidden sm:inline">
                      {content.viewer360.pauseLabel}
                    </span>
                  </>
                ) : (
                  <>
                    <Play className="w-3.5 h-3.5" />
                    <span className="hidden sm:inline">
                      {content.viewer360.autoPlayLabel}
                    </span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={handleReset}
                aria-label={content.viewer360.resetLabel}
                title={content.viewer360.resetLabel}
                className="h-9 px-3 inline-flex items-center gap-1.5 rounded-xl border border-dk-border bg-dk-bg text-xs font-semibold text-dk-text hover:border-dk-coral hover:text-dk-coral-text transition-colors cursor-pointer"
              >
                <Undo2 className="w-3.5 h-3.5" />
                <span className="hidden md:inline">
                  {content.viewer360.resetLabel}
                </span>
              </button>

              <button
                type="button"
                onClick={handleToggleFullscreen}
                aria-label={
                  isFullscreen
                    ? content.viewer360.exitFullscreenAria
                    : content.viewer360.fullscreenAria
                }
                title={
                  isFullscreen
                    ? content.viewer360.exitFullscreenAria
                    : content.viewer360.fullscreenAria
                }
                className="w-9 h-9 inline-flex items-center justify-center rounded-xl border border-dk-border bg-dk-bg text-dk-text hover:border-dk-coral hover:text-dk-coral-text transition-colors cursor-pointer"
              >
                {isFullscreen ? (
                  <Minimize2 className="w-4 h-4" />
                ) : (
                  <Maximize2 className="w-4 h-4" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Concise caption */}
        <p className="mt-4 text-xs text-dk-muted leading-relaxed text-center max-w-3xl mx-auto">
          {content.viewer360.assetNote}
        </p>
      </div>
    </section>
  );
}
