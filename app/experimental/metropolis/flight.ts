import { Euler, Vector3 } from "three";

// Fold a point on the paper around the wing root, then bank the whole bird.
// Local X runs from beak to tail. Positive Z points towards the viewer.
function swift(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  size: number,
  bank: number,
  turn: number,
  heading: number,
  flap: number,
) {
  const pose = new Euler(bank, turn, heading, "ZYX");
  const at = (a: number, b: number, c: number) => new Vector3(a, b, c).applyEuler(pose);
  const tip = at(-0.98, 0, 0.02);
  const breast = at(-0.36, 0, -0.23);
  const back = at(0.27, 0, -0.055);
  const tail = at(0.92, 0, -0.14);
  const paper: { points: Vector3[]; ink: string; depth: number }[] = [];
  function fold(ink: string, ...points: Vector3[]) {
    paper.push({ points, ink, depth: points.reduce((a, b) => a + b.z, 0) / points.length });
  }
  for (const side of [-1, 1]) {
    const wing = (a: number, b: number, c: number) =>
      at(a, side * (0.08 + b * Math.cos(flap)), c + b * Math.sin(flap));
    const joint = wing(-0.5, 0, 0.025);
    const root = wing(0.36, 0, 0.01);
    const wrist = wing(-0.16, 0.65, 0.115);
    const edge = wing(0.55, 1.31, 0.055);
    const rear = wing(0.18, 0.47, 0);
    const fin = wing(0.96, 0.16, -0.08);
    fold("#1857cb", tip, breast, joint);
    fold("#357af0", joint, breast, back, root);
    fold("#0751c7", tail, back, root, fin);
    fold("#f4fbff", joint, root, fin);
    fold("#bbddff", joint, root, rear);
    fold(side === 1 ? "#ecf7ff" : "#ffffff", joint, wrist, rear);
    fold(side === 1 ? "#7fb7ff" : "#cee8ff", wrist, rear, edge);
    fold("#ffffff", wrist, wing(0.02, 0.56, 0.1), edge);
  }
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(size, size);
  ctx.lineJoin = "round";
  ctx.lineWidth = 0.006;
  for (const face of paper.sort((a, b) => a.depth - b.depth)) {
    ctx.beginPath();
    for (const p of face.points) {
      const perspective = 6 / (6 - p.z);
      ctx.lineTo(p.x * perspective, p.y * perspective);
    }
    ctx.closePath();
    ctx.fillStyle = ctx.strokeStyle = face.ink;
    ctx.fill();
    ctx.stroke();
  }
  ctx.restore();
}

export function flight(canvas: HTMLCanvasElement) {
  const ctx = canvas.getContext("2d");
  return (time: number, scroll: number, px: number, py: number, entrance: number) => {
    if (!ctx) return;
    const w = canvas.clientWidth,
      h = canvas.clientHeight,
      dpr = Math.min(devicePixelRatio, 2);
    if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    ctx.clearRect(0, 0, w, h);
    if (scroll > 0.72) return;
    const narrow = w / h <= 1.08;
    for (let i = 2; i >= 0; i--) {
      const t = time * 0.78 + i * 1.6;
      const p = scroll;
      // Start as small paper silhouettes, then arc across the city and past the camera.
      const pass = i === 0 ? Math.pow(p / 0.72, 2.6) : 0;
      const u =
        (narrow ? 0.79 : 0.533) + i * 0.049 + 0.021 * Math.cos(t * 0.5) + px * 0.025 + (1 - entrance) * 0.53;
      const v = (narrow ? 0.49 : 0.201) + [0, -0.069, 0.019][i] + 0.021 * Math.sin(t * 0.83) + py * 0.035;
      const x = w * (u + (i ? -p * 0.26 : 0.035 * Math.sin(p * 6)) - pass * (narrow ? 2.35 : 1.65));
      const y = h * (v + (i ? -p * p * 2.1 : (narrow ? -0.18 : 0.67) * p + 0.09 * Math.sin(p * 5)));
      const size = Math.min(w * (narrow ? 0.067 : 0.039), h * 0.066) * [1, 0.38, 0.23][i] * (1 + pass * 9);
      swift(
        ctx,
        x,
        y,
        size,
        0.67 + 0.22 * Math.sin(t) + p * 4.35,
        0.34 + px * 0.42 - p * 0.58,
        -0.31 + 0.11 * Math.sin(t * 0.7) + p * 0.94,
        0.18 + 0.31 * Math.sin(2 * t),
      );
    }
  };
}
