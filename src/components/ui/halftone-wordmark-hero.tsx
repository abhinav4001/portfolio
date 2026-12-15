import * as React from "react";

export interface HalftonePalette {
  background: string;
  ink: string;
  warm: string;
}

export interface HalftoneWordmarkHeroProps {
  wordmark?: string;
  palette?: Partial<HalftonePalette>;
  dotGap?: number;
  radius?: number;
  crop?: number;
  grain?: number;
  interactive?: boolean;
  fontFamily?: string;
  fontWeight?: number;
  height?: string;
  className?: string;
  children?: React.ReactNode;
}

const DEFAULT_PALETTE: HalftonePalette = {
  background: "#0c0c0b",
  ink: "#e9e4da",
  warm: "#ef3b43",
};

const SANS_STACK = '"Space Grotesk", "Inter", system-ui, sans-serif';

export function hwfHex(hex: string): [number, number, number] | null {
  const m = /^#?([0-9a-f]{3}|[0-9a-f]{6})$/i.exec((hex || "").trim());
  if (!m || !m[1]) return null;
  const raw = m[1];
  const h = raw.length === 3 ? raw.split("").map((c) => c + c).join("") : raw;
  return [
    parseInt(h.slice(0, 2), 16),
    parseInt(h.slice(2, 4), 16),
    parseInt(h.slice(4, 6), 16),
  ];
}

export function hwfRadius(coverage: number, gap: number): number {
  const c = coverage < 0 ? 0 : coverage > 1 ? 1 : coverage;
  return Math.sqrt(c) * gap * 0.56;
}

export function hwfStep(
  x: number,
  y: number,
  vx: number,
  vy: number,
  hx: number,
  hy: number,
  px: number,
  py: number,
  r: number,
  dtScale = 1,
): [number, number, number, number] {
  const dx = x - px;
  const dy = y - py;
  const d2 = dx * dx + dy * dy;
  if (r > 0 && d2 < r * r) {
    const d = Math.sqrt(d2) + 0.001;
    const f = (1 - d / r) * 1.7 * dtScale;
    vx += (dx / d) * f;
    vy += (dy / d) * f;
  }
  const damp = Math.pow(0.85, dtScale);
  vx = (vx + (hx - x) * 0.048 * dtScale) * damp;
  vy = (vy + (hy - y) * 0.048 * dtScale) * damp;
  return [x + vx * dtScale, y + vy * dtScale, vx, vy];
}

export function hwfWarmth(x: number, y: number, hx: number, hy: number, span: number): number {
  const d = Math.hypot(x - hx, y - hy);
  return span > 0 ? Math.min(1, d / span) : 0;
}

export function hwfFitSize(measured: number, width: number): number {
  return measured > 0 ? (width / measured) * 100 : 0;
}

export function HalftoneWordmarkHero({
  wordmark = "Abhinav",
  palette,
  dotGap = 5,
  radius = 90,
  crop = 0.08,
  grain = 0.4,
  interactive = true,
  fontFamily = SANS_STACK,
  fontWeight = 700,
  height = "clamp(260px, 38vw, 430px)",
  className,
  children,
}: HalftoneWordmarkHeroProps) {
  const rootRef = React.useRef<HTMLDivElement | null>(null);
  const canvasRef = React.useRef<HTMLCanvasElement | null>(null);

  const colors: HalftonePalette = React.useMemo(
    () => ({
      background: palette?.background ?? DEFAULT_PALETTE.background,
      ink: palette?.ink ?? DEFAULT_PALETTE.ink,
      warm: palette?.warm ?? DEFAULT_PALETTE.warm,
    }),
    [palette?.background, palette?.ink, palette?.warm],
  );

  const opts = React.useRef({
    wordmark,
    colors,
    dotGap,
    radius,
    crop,
    grain,
    interactive,
    fontFamily,
    fontWeight,
  });

  opts.current = {
    wordmark,
    colors,
    dotGap,
    radius,
    crop,
    grain,
    interactive,
    fontFamily,
    fontWeight,
  };

  React.useEffect(() => {
    const root = rootRef.current;
    const canvas = canvasRef.current;
    if (!root || !canvas) return;
    const ctx = canvas.getContext("2d", { alpha: false, desynchronized: true });
    if (!ctx) return;

    const motionQuery = window.matchMedia?.("(prefers-reduced-motion: reduce)");
    let reduced = motionQuery?.matches ?? false;

    let w = 0;
    let h = 0;
    let dpr = 1;
    let dots = new Float32Array(0);
    let count = 0;
    let px = -1e5;
    let py = -1e5;
    let ring = { x: 0, y: 0, t: -1 };
    let raf = 0;
    let lastDraw = 0;
    let awake = false;
    let visible = true;
    let alive = true;

    const layout = () => {
      const rect = root.getBoundingClientRect();
      w = Math.max(1, Math.round(rect.width));
      h = Math.max(1, Math.round(rect.height));
      dpr = Math.min(window.devicePixelRatio || 1, 1.25);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);

      const o = opts.current;
      const gap = w < 640 ? 4 : Math.max(4, o.dotGap);

      const off = document.createElement("canvas");
      off.width = w;
      off.height = h;
      const octx = off.getContext("2d", { willReadFrequently: true });
      if (!octx) return;

      const word = o.wordmark || " ";
      octx.clearRect(0, 0, w, h);
      octx.font = `${o.fontWeight} 100px ${o.fontFamily}`;
      const measured = octx.measureText(word).width;
      const fitW = hwfFitSize(measured, w < 640 ? w * 0.92 : w * 0.97);
      const fitH = (h * (1 - o.crop * 2)) / 0.72;
      const fontSize = Math.max(32, Math.min(fitW, fitH));

      octx.font = `${o.fontWeight} ${fontSize}px ${o.fontFamily}`;
      octx.fillStyle = "#000000";
      octx.strokeStyle = "#000000";
      octx.lineWidth = fontSize * 0.032;
      octx.lineJoin = "round";
      octx.textAlign = "center";
      octx.textBaseline = "middle";
      octx.strokeText(word, w / 2, h / 2);
      octx.fillText(word, w / 2, h / 2);

      const imgData = octx.getImageData(0, 0, w, h).data;
      const cols = Math.ceil(w / gap);
      const rows = Math.ceil(h / gap);
      const temp: number[] = [];

      for (let gy = 0; gy < rows; gy++) {
        for (let gx = 0; gx < cols; gx++) {
          let sum = 0;
          for (let sy = 0; sy < 3; sy++) {
            for (let sx = 0; sx < 3; sx++) {
              const x = Math.min(w - 1, Math.floor(gx * gap + ((sx + 0.5) * gap) / 3));
              const y = Math.min(h - 1, Math.floor(gy * gap + ((sy + 0.5) * gap) / 3));
              sum += imgData[(y * w + x) * 4 + 3] ?? 0;
            }
          }
          const cov = sum / (9 * 255);
          if (cov < 0.06) continue;
          const hx = gx * gap + gap / 2;
          const hy = gy * gap + gap / 2;
          temp.push(hx, hy, 0, 0, hx, hy, hwfRadius(cov, gap));
        }
      }

      count = temp.length / 7;
      dots = new Float32Array(temp);
    };

    const draw = (now: number, dtScale = 1) => {
      const o = opts.current;
      const inkRgb = hwfHex(o.colors.ink) ?? [233, 228, 218];
      const warmRgb = hwfHex(o.colors.warm) ?? [239, 59, 67];

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.fillStyle = o.colors.background;
      ctx.fillRect(0, 0, w, h);

      const baseR = w < 640 ? Math.min(o.radius, Math.max(36, Math.round(w * 0.12))) : o.radius;
      const r = o.interactive && !reduced ? Math.max(0, baseR) : 0;
      const ringAge = ring.t < 0 ? 1e9 : now - ring.t;
      const ringR = ringAge * 0.62;
      let moving = false;

      // Batch resting dots into one path for 120fps performance
      ctx.fillStyle = o.colors.ink;
      ctx.beginPath();
      const warmDots: number[] = [];

      for (let i = 0; i < count; i++) {
        const j = i * 7;
        let x = dots[j] ?? 0;
        let y = dots[j + 1] ?? 0;
        let vx = dots[j + 2] ?? 0;
        let vy = dots[j + 3] ?? 0;
        const hx = dots[j + 4] ?? 0;
        const hy = dots[j + 5] ?? 0;
        const dotR = dots[j + 6] ?? 1;

        if (!reduced) {
          if (ringAge < 1100) {
            const dx = hx - ring.x;
            const dy = hy - ring.y;
            const d = Math.sqrt(dx * dx + dy * dy) + 0.001;
            const band = 1 - Math.min(1, Math.abs(d - ringR) / 26);
            if (band > 0) {
              const f = band * 2.0 * (1 - ringAge / 1100) * dtScale;
              vx += (dx / d) * f;
              vy += (dy / d) * f;
            }
          }
          const s = hwfStep(x, y, vx, vy, hx, hy, px, py, r, dtScale);
          x = s[0];
          y = s[1];
          vx = s[2];
          vy = s[3];
          if (Math.abs(vx) + Math.abs(vy) > 0.06 || Math.abs(x - hx) + Math.abs(y - hy) > 0.12) {
            moving = true;
          } else {
            x = hx;
            y = hy;
            vx = 0;
            vy = 0;
          }
          dots[j] = x;
          dots[j + 1] = y;
          dots[j + 2] = vx;
          dots[j + 3] = vy;
        } else {
          x = hx;
          y = hy;
        }

        const k = hwfWarmth(x, y, hx, hy, 28);
        if (k > 0.02) {
          warmDots.push(x, y, dotR, k);
        } else {
          ctx.moveTo(x + dotR, y);
          ctx.arc(x, y, dotR, 0, Math.PI * 2);
        }
      }
      ctx.fill();

      for (let i = 0; i < warmDots.length; i += 4) {
        const x = warmDots[i]!;
        const y = warmDots[i + 1]!;
        const dotR = warmDots[i + 2]!;
        const k = warmDots[i + 3]!;
        ctx.fillStyle = `rgb(${Math.round(inkRgb[0] + (warmRgb[0] - inkRgb[0]) * k)},${Math.round(
          inkRgb[1] + (warmRgb[1] - inkRgb[1]) * k,
        )},${Math.round(inkRgb[2] + (warmRgb[2] - inkRgb[2]) * k)})`;
        ctx.beginPath();
        ctx.arc(x, y, dotR, 0, Math.PI * 2);
        ctx.fill();
      }

      awake = !reduced && (moving || ringAge < 1100);
    };

    const loop = (now: number) => {
      raf = 0;
      if (!visible) return;
      const elapsed = lastDraw > 0 ? now - lastDraw : 16.667;
      lastDraw = now;
      const dtScale = Math.min(2, Math.max(0.4, elapsed / 16.667));
      draw(now, dtScale);
      if (awake) raf = requestAnimationFrame(loop);
    };

    const wake = () => {
      awake = true;
      if (!raf && visible) {
        lastDraw = performance.now();
        raf = requestAnimationFrame(loop);
      }
    };

    const toLocal = (e: PointerEvent): [number, number] => {
      const b = canvas.getBoundingClientRect();
      return [e.clientX - b.left, e.clientY - b.top];
    };

    const onMove = (e: PointerEvent) => {
      if (!opts.current.interactive || reduced) return;
      const [lx, ly] = toLocal(e);
      px = lx;
      py = ly;
      wake();
    };

    const onLeave = () => {
      px = -1e5;
      py = -1e5;
      wake();
    };

    const onUpOrCancel = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") {
        px = -1e5;
        py = -1e5;
        wake();
      }
    };

    const onDown = (e: PointerEvent) => {
      if (!opts.current.interactive || reduced) return;
      if ((e.target as HTMLElement | null)?.closest("a,button")) return;
      const [lx, ly] = toLocal(e);
      px = lx;
      py = ly;
      if (e.pointerType === "mouse") {
        ring = { x: lx, y: ly, t: performance.now() };
      }
      wake();
    };

    const onMotionChange = (e: MediaQueryListEvent) => {
      reduced = e.matches;
      if (reduced) {
        px = -1e5;
        py = -1e5;
        ring = { x: 0, y: 0, t: -1 };
      }
      draw(performance.now());
    };

    layout();
    draw(performance.now());
    if (!reduced) wake();

    root.addEventListener("pointermove", onMove, { passive: true });
    root.addEventListener("pointerleave", onLeave);
    root.addEventListener("pointerdown", onDown, { passive: true });
    root.addEventListener("pointerup", onUpOrCancel, { passive: true });
    root.addEventListener("pointercancel", onUpOrCancel, { passive: true });
    motionQuery?.addEventListener?.("change", onMotionChange);

    const ro = new ResizeObserver(() => {
      layout();
      draw(performance.now());
      if (!reduced) wake();
    });
    ro.observe(root);

    const io = new IntersectionObserver((entries) => {
      visible = entries[0] ? entries[0].isIntersecting : true;
      if (!visible && raf) {
        cancelAnimationFrame(raf);
        raf = 0;
      } else if (visible) {
        draw(performance.now());
        if (!reduced && awake) wake();
      }
    });
    io.observe(root);

    if (document.fonts) {
      const reloadOnFont = () => {
        if (!alive) return;
        layout();
        draw(performance.now());
        if (!reduced) wake();
      };
      const primaryFamily =
        opts.current.fontFamily.split(",")[0]?.trim() || opts.current.fontFamily;
      document.fonts.ready?.then(reloadOnFont);
      document.fonts
        .load(`${opts.current.fontWeight} 100px ${primaryFamily}`)
        .then(reloadOnFont)
        .catch(() => {});
      document.fonts.addEventListener?.("loadingdone", reloadOnFont);

      return () => {
        alive = false;
        cancelAnimationFrame(raf);
        ro.disconnect();
        io.disconnect();
        root.removeEventListener("pointermove", onMove);
        root.removeEventListener("pointerleave", onLeave);
        root.removeEventListener("pointerdown", onDown);
        root.removeEventListener("pointerup", onUpOrCancel);
        root.removeEventListener("pointercancel", onUpOrCancel);
        motionQuery?.removeEventListener?.("change", onMotionChange);
        document.fonts.removeEventListener?.("loadingdone", reloadOnFont);
      };
    }

    return () => {
      alive = false;
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      root.removeEventListener("pointermove", onMove);
      root.removeEventListener("pointerleave", onLeave);
      root.removeEventListener("pointerdown", onDown);
      root.removeEventListener("pointerup", onUpOrCancel);
      root.removeEventListener("pointercancel", onUpOrCancel);
      motionQuery?.removeEventListener?.("change", onMotionChange);
    };
  }, [wordmark, colors, dotGap, radius, crop, grain, interactive, fontFamily, fontWeight]);

  return (
    <div
      ref={rootRef}
      role="img"
      aria-label={wordmark}
      className={`surface-grain relative w-full overflow-hidden select-none ${className ?? ""}`}
      style={{
        height,
        touchAction: "pan-y",
        backgroundColor: colors.background,
      }}
    >
      <canvas
        ref={canvasRef}
        className="absolute inset-0 block w-full h-full"
        aria-hidden="true"
      />
      <span className="sr-only">{wordmark}</span>
      {children ? <div className="relative z-10 w-full h-full">{children}</div> : null}
    </div>
  );
}

export default HalftoneWordmarkHero;
