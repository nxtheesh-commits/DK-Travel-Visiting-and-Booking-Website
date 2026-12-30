export const ORBIT_FRAME_COUNT = 72;
export const ORBIT_ZOOM_MIN = 1.0;
export const ORBIT_ZOOM_MAX = 2.25;
export const ORBIT_ZOOM_STEP = 0.25;

export function getOrbitFrameUrl(index: number): string {
  const clamped = clampFrameIndex(index);
  const padded = String(clamped + 1).padStart(3, '0');
  return `/assets/dk/orbit/frame_${padded}.webp`;
}

export function clampFrameIndex(index: number, total: number = ORBIT_FRAME_COUNT): number {
  if (!Number.isFinite(index) || total <= 1) return 0;
  return Math.min(total - 1, Math.max(0, Math.round(index)));
}

export function clampFloatFrame(position: number, total: number = ORBIT_FRAME_COUNT): number {
  if (!Number.isFinite(position) || total <= 1) return 0;
  return Math.min(total - 1, Math.max(0, position));
}

export function clampZoom(zoom: number): number {
  if (!Number.isFinite(zoom)) return ORBIT_ZOOM_MIN;
  return Math.min(ORBIT_ZOOM_MAX, Math.max(ORBIT_ZOOM_MIN, Number(zoom.toFixed(3))));
}

/**
 * Computes progressive loading order: frame 0 first, then coarse evenly spaced
 * keyframes for immediate scrubbing, then every remaining intermediate frame.
 */
export function buildProgressiveLoadOrder(total: number = ORBIT_FRAME_COUNT): number[] {
  const order: number[] = [];
  const seen = new Set<number>();

  const push = (idx: number) => {
    if (idx >= 0 && idx < total && !seen.has(idx)) {
      seen.add(idx);
      order.push(idx);
    }
  };

  push(0);
  for (const stride of [12, 6, 3, 1]) {
    for (let i = 0; i < total; i += stride) {
      push(i);
    }
  }
  push(total - 1);
  return order;
}

/**
 * Finds the nearest already-loaded frame index when scrubbing before all frames finish loading.
 */
export function findNearestLoadedFrame(
  targetIndex: number,
  loadedFlags: ReadonlyArray<boolean>,
): number {
  const target = clampFrameIndex(targetIndex, loadedFlags.length);
  if (loadedFlags[target]) return target;

  for (let offset = 1; offset < loadedFlags.length; offset++) {
    const left = target - offset;
    if (left >= 0 && loadedFlags[left]) return left;
    const right = target + offset;
    if (right < loadedFlags.length && loadedFlags[right]) return right;
  }
  return -1;
}

/**
 * Advances ping-pong auto-orbit smoothly along the real ~245° continuous video arc
 * so playback never jumps abruptly from the right side back to front-left.
 */
export function stepPingPongPosition(
  position: number,
  direction: 1 | -1,
  deltaFrames: number,
  total: number = ORBIT_FRAME_COUNT,
): { position: number; direction: 1 | -1 } {
  const maxIdx = Math.max(0, total - 1);
  let nextPos = position + direction * deltaFrames;
  let nextDir: 1 | -1 = direction;

  if (nextPos >= maxIdx) {
    nextPos = maxIdx;
    nextDir = -1;
  } else if (nextPos <= 0) {
    nextPos = 0;
    nextDir = 1;
  }
  return { position: nextPos, direction: nextDir };
}

export type OrbitViewKey = 'frontLeft' | 'leftSide' | 'rear' | 'rightSide';

/**
 * Maps current frame progress (0..1) along the real video arc to the nearest exterior label.
 */
export function getOrbitViewKey(
  frameIndex: number,
  total: number = ORBIT_FRAME_COUNT,
): OrbitViewKey {
  const ratio = total <= 1 ? 0 : clampFloatFrame(frameIndex, total) / (total - 1);
  if (ratio < 0.2) return 'frontLeft';
  if (ratio < 0.46) return 'leftSide';
  if (ratio < 0.76) return 'rear';
  return 'rightSide';
}

export function getOrbitPercent(
  frameIndex: number,
  total: number = ORBIT_FRAME_COUNT,
): number {
  if (total <= 1) return 0;
  return Math.round((clampFloatFrame(frameIndex, total) / (total - 1)) * 100);
}
