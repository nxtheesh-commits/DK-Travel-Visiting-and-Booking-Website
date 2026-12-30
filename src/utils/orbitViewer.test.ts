import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  ORBIT_FRAME_COUNT,
  ORBIT_ZOOM_MAX,
  ORBIT_ZOOM_MIN,
  buildProgressiveLoadOrder,
  clampFloatFrame,
  clampFrameIndex,
  clampZoom,
  findNearestLoadedFrame,
  getOrbitFrameUrl,
  getOrbitPercent,
  getOrbitViewKey,
  stepPingPongPosition,
} from './orbitViewer';

test('getOrbitFrameUrl pads 1-based frame filenames safely within bounds', () => {
  assert.equal(getOrbitFrameUrl(0), '/assets/dk/orbit/frame_001.webp');
  assert.equal(getOrbitFrameUrl(35), '/assets/dk/orbit/frame_036.webp');
  assert.equal(getOrbitFrameUrl(999), '/assets/dk/orbit/frame_072.webp');
  assert.equal(getOrbitFrameUrl(-5), '/assets/dk/orbit/frame_001.webp');
});

test('clampFrameIndex and clampFloatFrame enforce exact frame boundaries', () => {
  assert.equal(clampFrameIndex(-1), 0);
  assert.equal(clampFrameIndex(ORBIT_FRAME_COUNT + 4), ORBIT_FRAME_COUNT - 1);
  assert.equal(clampFloatFrame(12.4), 12.4);
  assert.equal(clampFloatFrame(Number.NaN), 0);
});

test('clampZoom constrains magnification cleanly between 1.0x and 2.25x', () => {
  assert.equal(clampZoom(0.2), ORBIT_ZOOM_MIN);
  assert.equal(clampZoom(5), ORBIT_ZOOM_MAX);
  assert.equal(clampZoom(1.5), 1.5);
});

test('buildProgressiveLoadOrder includes every frame once starting with frame 0', () => {
  const order = buildProgressiveLoadOrder(ORBIT_FRAME_COUNT);
  assert.equal(order[0], 0);
  assert.equal(order.length, ORBIT_FRAME_COUNT);
  assert.equal(new Set(order).size, ORBIT_FRAME_COUNT);
});

test('findNearestLoadedFrame falls back to closest decoded image during preload', () => {
  const flags = [true, false, false, false, true];
  assert.equal(findNearestLoadedFrame(0, flags), 0);
  assert.equal(findNearestLoadedFrame(1, flags), 0);
  assert.equal(findNearestLoadedFrame(3, flags), 4);
  assert.equal(findNearestLoadedFrame(2, [false, false, false]), -1);
});

test('stepPingPongPosition reverses smoothly at ends of continuous orbit arc', () => {
  const high = stepPingPongPosition(70.5, 1, 2.0, 72);
  assert.equal(high.position, 71);
  assert.equal(high.direction, -1);

  const low = stepPingPongPosition(0.5, -1, 1.5, 72);
  assert.equal(low.position, 0);
  assert.equal(low.direction, 1);
});

test('getOrbitViewKey and getOrbitPercent map arc progress accurately', () => {
  assert.equal(getOrbitViewKey(0), 'frontLeft');
  assert.equal(getOrbitViewKey(24), 'leftSide');
  assert.equal(getOrbitViewKey(45), 'rear');
  assert.equal(getOrbitViewKey(71), 'rightSide');
  assert.equal(getOrbitPercent(0), 0);
  assert.equal(getOrbitPercent(71), 100);
});
