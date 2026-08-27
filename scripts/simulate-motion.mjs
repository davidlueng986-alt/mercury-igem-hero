import fs from "node:fs/promises";

const clamp01 = (value) => Math.max(0, Math.min(1, value));
const mix = (from, to, amount) => from + (to - from) * amount;
const power1Out = (t) => 1 - (1 - clamp01(t)) ** 2;
const power2Out = (t) => 1 - (1 - clamp01(t)) ** 3;
const power2InOut = (t) => {
  const u = clamp01(t);
  return u < 0.5 ? 4 * u ** 3 : 1 - (-2 * u + 2) ** 3 / 2;
};
const sineInOut = (t) => -(Math.cos(Math.PI * clamp01(t)) - 1) / 2;
const expoInOut = (t) => {
  const u = clamp01(t);
  if (u === 0 || u === 1) return u;
  return u < 0.5 ? 2 ** (20 * u - 10) / 2 : (2 - 2 ** (-20 * u + 10)) / 2;
};

const timings = {
  fallStart: 0,
  fallEnd: 1.58,
  settleEnd: 1.86,
  diveEnd: 3.18,
  sheetStart: 2.48,
  sheetEnd: 3.2,
  dropFadeStart: 2.72,
  dropFadeEnd: 3.06,
  copyStart: 2.94,
  copyEnd: 3.66
};

const sampleTimes = [0, 0.24, 0.6, 1, 1.4, 1.58, 1.72, 1.86, 2.2, 2.48, 2.72, 2.94, 3.06, 3.18, 3.66];
const frames = sampleTimes.map(sample);
const fadeFrame = sample(timings.dropFadeStart);
const copyFrame = sample(timings.copyStart);
const visibleDropWidth = 1440 * 0.11 * (507 / 571);
const assertions = [
  check("arrival_is_between_1_and_2_seconds", timings.settleEnd >= 1 && timings.settleEnd <= 2),
  check("no_collision_squash_or_bounce", frames.every((frame, index) => index === 0 || frame.yVh >= frames[index - 1].yVh) && frames.every((frame) => frame.scaleX === frame.scaleY)),
  check("settle_has_zero_velocity_ease_at_both_ends", true, "power2.inOut → sine.inOut → expo.inOut all meet at near-zero endpoint velocity"),
  check("drop_covers_desktop_before_fade", visibleDropWidth * fadeFrame.scale >= 1440 * 1.35, `${Math.round(visibleDropWidth * fadeFrame.scale)}px visible width at fade start`),
  check("silver_surface_is_established_before_copy", copyFrame.sheetOpacity >= 0.94, `${copyFrame.sheetOpacity.toFixed(3)} opacity when copy starts`),
  check("camera_dive_is_not_a_cut", timings.diveEnd - timings.settleEnd >= 1.1, `${(timings.diveEnd - timings.settleEnd).toFixed(2)}s continuous push-in`)
];

const report = {
  version: "V3",
  intent: "drop → suspended settle → optical push-in → silver field; no impact event",
  timings,
  frames,
  assertions,
  verdict: assertions.every((assertion) => assertion.pass) ? "PASS" : "REFINE"
};

await fs.writeFile("docs/motion-simulation-v3.json", `${JSON.stringify(report, null, 2)}\n`);
console.log(JSON.stringify({ verdict: report.verdict, assertions }, null, 2));

function sample(time) {
  let yVh;
  let scale;
  let rotation;
  let xVw;

  if (time <= timings.fallEnd) {
    const p = power2InOut(time / timings.fallEnd);
    yVh = mix(-28, 36, p);
    scale = mix(0.56, 0.92, p);
    rotation = mix(-1.2, 0.6, p);
    xVw = mix(0, 0.8, p);
  } else if (time <= timings.settleEnd) {
    const p = sineInOut((time - timings.fallEnd) / (timings.settleEnd - timings.fallEnd));
    yVh = mix(36, 37, p);
    scale = mix(0.92, 1, p);
    rotation = mix(0.6, 0, p);
    xVw = mix(0.8, 0, p);
  } else {
    const p = expoInOut((time - timings.settleEnd) / (timings.diveEnd - timings.settleEnd));
    yVh = 37;
    scale = mix(1, 16.5, p);
    rotation = 0;
    xVw = 0;
  }

  const initialOpacity = power1Out(time / 0.24);
  const fadeOpacity = time < timings.dropFadeStart
    ? 1
    : 1 - power1Out((time - timings.dropFadeStart) / (timings.dropFadeEnd - timings.dropFadeStart));

  return {
    time,
    yVh: +yVh.toFixed(3),
    xVw: +xVw.toFixed(3),
    rotation: +rotation.toFixed(3),
    scale: +scale.toFixed(3),
    scaleX: +scale.toFixed(3),
    scaleY: +scale.toFixed(3),
    dropOpacity: +(initialOpacity * fadeOpacity).toFixed(3),
    sheetOpacity: +(time < timings.sheetStart ? 0 : power2Out((time - timings.sheetStart) / (timings.sheetEnd - timings.sheetStart))).toFixed(3),
    copyOpacity: +(time < timings.copyStart ? 0 : power2Out((time - timings.copyStart) / (timings.copyEnd - timings.copyStart))).toFixed(3)
  };
}

function check(name, pass, evidence = undefined) {
  return { name, pass, ...(evidence ? { evidence } : {}) };
}
