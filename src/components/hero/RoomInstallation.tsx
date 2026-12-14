"use client";

import { useEffect, useRef, type RefObject } from "react";

/**
 * "The Room": the hero's signature installation, drawn on a 2D canvas with a small 3D projection.
 *
 * A double helix of light rises and widens like a growth vortex. The specialists sit on one strand.
 * When they are in the visitor's room they leave the helix and orbit the core (the blue square
 * from the logo), tied to it by threads of light. Drag to turn it; it also follows the pointer.
 */

export type Specialist = { id: string; initials: string; name: string; role: string };

export type Anchors = {
  /** The chat message: placed outside the ring, on the side of whoever is speaking. */
  chat?: RefObject<HTMLElement | null>;
  /** Who is speaking: a specialist id, "core" for the client, or null when no message shows. */
  speaker?: RefObject<string | null>;
  /** Positioned at the hovered specialist every frame. */
  tip?: RefObject<HTMLElement | null>;
};

type V3 = { x: number; y: number; z: number };
type Proj = { x: number; y: number; z: number; s: number };

const BLUE = [75, 163, 236] as const;
const TURNS = 1.55;
const Y0 = -1.05;
const Y1 = 1.2;
const CORE: V3 = { x: 0, y: 0.02, z: 0 };
const RING_R = 0.82;
const CAM_D = 3.4;

const helix = (t: number, phase = 0): V3 => {
  const a = t * TURNS * Math.PI * 2 + phase;
  const r = 0.62 + 0.5 * t; // widens as it rises: growth
  return { x: Math.cos(a) * r, y: Y0 + (Y1 - Y0) * t, z: Math.sin(a) * r };
};

const rgba = (c: readonly number[], a: number) => `rgba(${c[0]},${c[1]},${c[2]},${a})`;
const mix = (a: readonly number[], b: readonly number[], t: number) => a.map((v, i) => Math.round(v + (b[i] - v) * t));
const damp = (cur: number, target: number, rate: number, dt: number) => cur + (target - cur) * (1 - Math.exp(-rate * dt));

export function RoomInstallation({
  specialists,
  selected,
  anchors,
  onHover,
  className,
}: {
  specialists: Specialist[];
  selected: string[];
  anchors: Anchors;
  onHover: (id: string | null) => void;
  className?: string;
}) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const selectedRef = useRef<string[]>(selected);
  const pulseRef = useRef(0);

  // Keep the latest selection for the render loop, and send a pulse through the core on change.
  useEffect(() => {
    selectedRef.current = selected;
    pulseRef.current = performance.now();
  }, [selected]);

  useEffect(() => {
    const wrap = wrapRef.current!;
    const canvas = canvasRef.current!;
    const ctx = canvas.getContext("2d")!;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const font = getComputedStyle(document.body).fontFamily;
    // The core is the "e■e" app icon.
    const icon = new Image();
    icon.src = "/brand/icon-192.png";
    let chatLine = 0; // fades the speaker's line in and out

    let w = 0;
    // Where the installation is centred in the canvas; it sits higher on wide screens to clear the board.
    let cxFrac = 0.5;
    let cyFrac = 0.42;
    let h = 0;
    let dpr = 1;
    const resize = () => {
      const r = wrap.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = r.width;
      h = r.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      const wide = w > 640 && window.innerWidth > 1080;
      cxFrac = wide ? 0.58 : 0.5;
      cyFrac = 0.5;
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(wrap);

    // Specialists start on strand A of the helix.
    const nodes = specialists.map((s, i) => {
      const home = helix(0.1 + (i * 0.8) / Math.max(1, specialists.length - 1));
      return { ...s, home, cur: { ...home }, sel: 0, hover: 0, p: { x: 0, y: 0, z: 0, s: 1 } as Proj };
    });

    // Light particles flowing up both strands.
    const N = 150;
    const jitter = Array.from({ length: N * 2 }, () => ({
      r: (Math.random() - 0.5) * 0.06,
      y: (Math.random() - 0.5) * 0.04,
      size: 0.6 + Math.random() * 1.1,
    }));

    // Camera and interaction state.
    let yaw = -0.6;
    let look = 0; // extra turn from the pointer position
    let pitch = 0.44;
    let spin = 0; // drag velocity (rad/s)
    let mouseX = 0;
    let mouseY = 0;
    let dragging = false;
    let lastX = 0;
    let hovered: string | null = null;
    let time = 0;
    let last = performance.now();
    let raf = 0;
    let visible = true;

    const project = (p: V3): Proj => {
      const cy = Math.cos(yaw + look);
      const sy = Math.sin(yaw + look);
      const x1 = p.x * cy - p.z * sy;
      const z1 = p.x * sy + p.z * cy;
      const cp = Math.cos(pitch);
      const sp = Math.sin(pitch);
      const y2 = p.y * cp - z1 * sp;
      const z2 = p.y * sp + z1 * cp;
      const persp = CAM_D / (CAM_D + z2);
      // Width and height scale separately: short stages still get a wide, readable ring.
      const kx = Math.min(w * 0.32, h * 0.56);
      const ky = Math.min(h * 0.36, kx);
      return { x: w * cxFrac + x1 * persp * kx, y: h * cyFrac - y2 * persp * ky, z: z2, s: persp };
    };

    const place = (ref: RefObject<HTMLElement | null> | undefined, x: number, y: number, show = true) => {
      const el = ref?.current;
      if (!el) return;
      el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
      el.style.opacity = show ? "" : "0";
    };

    /**
     * The chat message sits just outside the ring, on the side of whoever is speaking,
     * joined to them by a thin line of light. It never covers the specialists.
     */
    const placeChat = (core: Proj, inRoom: typeof nodes) => {
      const el = anchors.chat?.current;
      const who = anchors.speaker?.current ?? null;
      chatLine = damp(chatLine, who ? 1 : 0, 6, 1 / 60);
      if (!el || !who) return;
      const node = who === "core" ? null : nodes.find((n) => n.id === who);
      const from = node ? node.p : core;

      // How far the ring and the room reach from the core on screen.
      const edge = project({ x: RING_R, y: CORE.y, z: 0 });
      const edge2 = project({ x: 0, y: CORE.y, z: RING_R });
      let reach = Math.max(Math.hypot(edge.x - core.x, edge.y - core.y), Math.hypot(edge2.x - core.x, edge2.y - core.y));
      let top = core.y;
      let bottom = core.y;
      for (const n of inRoom) {
        reach = Math.max(reach, Math.abs(n.p.x - core.x));
        top = Math.min(top, n.p.y);
        bottom = Math.max(bottom, n.p.y);
      }
      top -= 24; // node radius
      bottom += 24;
      const gap = 30;
      const bubble = Math.min(250, w * 0.62);
      const right = w - 24; // keep clear of the viewport edge
      // Prefer the open space to the right, then above or below the ring; the left is the headline's.
      const BUBBLE_H = 64;
      let side = "right";
      if (core.x + reach + gap + bubble > right) {
        if (top - gap - BUBBLE_H > 40) side = "top";
        else if (bottom + gap + BUBBLE_H < h - 8) side = "bottom";
        else if (core.x - reach - gap - bubble > 0) side = "left";
        else side = "top";
      }

      let x: number;
      let y: number;
      if (side === "top" || side === "bottom") {
        x = Math.min(Math.max(core.x, bubble / 2 + 12), right - bubble / 2);
        y = side === "top" ? Math.max(top - gap, BUBBLE_H + 8) : Math.min(bottom + gap, h - BUBBLE_H - 8);
      } else {
        x = side === "right" ? core.x + reach + gap : core.x - reach - gap;
        y = Math.min(Math.max(from.y - 30, 70), h - 70);
      }
      el.dataset.side = side;
      el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;

      // the line from the speaker to the message
      if (chatLine > 0.02) {
        const g = ctx.createLinearGradient(from.x, from.y, x, y);
        g.addColorStop(0, rgba(BLUE, 0.85 * chatLine));
        g.addColorStop(1, rgba(BLUE, 0.25 * chatLine));
        ctx.strokeStyle = g;
        ctx.lineWidth = 1.2;
        ctx.setLineDash([3, 4]);
        const len = Math.hypot(x - from.x, y - from.y) || 1;
        const r0 = (node ? 21 : 30) * from.s; // start at the edge of the node or icon
        ctx.beginPath();
        ctx.moveTo(from.x + ((x - from.x) / len) * r0, from.y + ((y - from.y) / len) * r0);
        ctx.lineTo(x, y);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.fillStyle = rgba(BLUE, chatLine);
        ctx.beginPath();
        ctx.arc(x, y, 3, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      if (!visible) {
        last = now;
        return;
      }
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (!reduced) time += dt;

      const scrollP = Math.min(1, window.scrollY / Math.max(1, window.innerHeight));
      const sel = selectedRef.current;
      const inRoom = nodes.filter((n) => sel.includes(n.id));

      // Camera: slow turn, drag inertia, pointer tilt, and a lean back as the page scrolls.
      if (!dragging) spin = damp(spin, 0, 2.2, dt);
      yaw += ((reduced ? 0 : 0.12) + spin) * dt;
      look = damp(look, mouseX * 0.5, 2.5, dt);
      pitch = damp(pitch, 0.44 + mouseY * 0.14 + scrollP * 0.3, 3, dt);

      // Nodes ease between their place on the helix and the orbit around the core.
      const ringSpin = time * 0.22;
      nodes.forEach((n) => {
        const k = inRoom.indexOf(n);
        let target = n.home;
        if (k >= 0) {
          const a = (k / inRoom.length) * Math.PI * 2 + ringSpin;
          target = {
            x: Math.cos(a) * RING_R,
            y: CORE.y + Math.sin(time * 1.3 + k) * 0.035,
            z: Math.sin(a) * RING_R,
          };
        }
        n.cur.x = damp(n.cur.x, target.x, 3.2, dt);
        n.cur.y = damp(n.cur.y, target.y, 3.2, dt);
        n.cur.z = damp(n.cur.z, target.z, 3.2, dt);
        n.sel = damp(n.sel, k >= 0 ? 1 : 0, 4, dt);
        n.hover = damp(n.hover, hovered === n.id ? 1 : 0, 10, dt);
        n.p = project(n.cur);
      });

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      ctx.globalCompositeOperation = "source-over";

      const core = project(CORE);
      const fill = inRoom.length / Math.max(1, nodes.length);

      // Floor glow beneath the installation.
      const floor = project({ x: 0, y: Y0 - 0.05, z: 0 });
      ctx.save();
      ctx.translate(floor.x, floor.y);
      ctx.scale(1, 0.28);
      const fg = ctx.createRadialGradient(0, 0, 0, 0, 0, w * 0.42);
      fg.addColorStop(0, rgba(BLUE, 0.22 + fill * 0.12));
      fg.addColorStop(1, rgba(BLUE, 0));
      ctx.fillStyle = fg;
      ctx.beginPath();
      ctx.arc(0, 0, w * 0.42, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // Particles on both strands, plus the rungs that tie the strands together.
      const flow = time * 0.025;
      const pts: (Proj & { size: number; glow: number })[] = [];
      for (let strand = 0; strand < 2; strand++) {
        for (let i = 0; i < N; i++) {
          const t = (i / N + flow + strand * 0.003) % 1;
          const j = jitter[strand * N + i];
          const base = helix(t, strand * Math.PI);
          const rr = 1 + j.r;
          const p = project({ x: base.x * rr, y: base.y + j.y, z: base.z * rr });
          const ends = Math.min(1, t * 6, (1 - t) * 6);
          pts.push({ ...p, size: j.size * (strand ? 0.8 : 1), glow: ends * (strand ? 0.6 : 1) });
        }
      }
      ctx.globalCompositeOperation = "lighter";
      ctx.lineWidth = 1;
      for (let i = 0; i < 13; i++) {
        const t = (i + 0.5) / 13;
        const a = project(helix(t));
        const b = project(helix(t, Math.PI));
        const depth = 1 - Math.min(1, Math.max(0, ((a.z + b.z) / 2 + 1.2) / 2.4));
        ctx.strokeStyle = rgba(BLUE, 0.05 + depth * 0.12);
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
      }
      const drawParticles = (front: boolean) => {
        for (const p of pts) {
          if (p.z < 0 !== front) continue;
          const depth = 1 - Math.min(1, Math.max(0, (p.z + 1.4) / 2.8));
          const a = (0.18 + depth * 0.7) * p.glow;
          if (a < 0.02) continue;
          ctx.fillStyle = rgba(mix(BLUE, [220, 236, 255], depth * 0.6), a);
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size * p.s * 1.25, 0, Math.PI * 2);
          ctx.fill();
        }
      };
      drawParticles(false);

      // The orbit ring around the core.
      ctx.globalCompositeOperation = "source-over";
      ctx.setLineDash([2, 6]);
      ctx.lineWidth = 1;
      ctx.strokeStyle = rgba(BLUE, 0.14 + fill * 0.3);
      ctx.beginPath();
      for (let i = 0; i <= 72; i++) {
        const a = (i / 72) * Math.PI * 2;
        const p = project({ x: Math.cos(a) * RING_R, y: CORE.y, z: Math.sin(a) * RING_R });
        if (i) ctx.lineTo(p.x, p.y);
        else ctx.moveTo(p.x, p.y);
      }
      ctx.stroke();
      ctx.setLineDash([]);

      // Threads: every specialist in the room is tied to the core, and to each other.
      ctx.globalCompositeOperation = "lighter";
      inRoom.forEach((n, k) => {
        const a = n.sel;
        const g = ctx.createLinearGradient(n.p.x, n.p.y, core.x, core.y);
        g.addColorStop(0, rgba(BLUE, 0.75 * a));
        g.addColorStop(1, rgba(BLUE, 0.1 * a));
        ctx.strokeStyle = g;
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(n.p.x, n.p.y);
        ctx.lineTo(core.x, core.y);
        ctx.stroke();
        // a spark travelling inward along the thread
        const f = (time * 0.55 + k * 0.23) % 1;
        const sx = n.p.x + (core.x - n.p.x) * f;
        const sy = n.p.y + (core.y - n.p.y) * f;
        const sg = ctx.createRadialGradient(sx, sy, 0, sx, sy, 7);
        sg.addColorStop(0, rgba([230, 244, 255], 0.9 * a));
        sg.addColorStop(1, rgba(BLUE, 0));
        ctx.fillStyle = sg;
        ctx.beginPath();
        ctx.arc(sx, sy, 7, 0, Math.PI * 2);
        ctx.fill();
        // link to the next specialist in the room
        if (inRoom.length > 1) {
          const m = inRoom[(k + 1) % inRoom.length];
          ctx.strokeStyle = rgba(BLUE, 0.22 * Math.min(a, m.sel));
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(n.p.x, n.p.y);
          ctx.lineTo(m.p.x, m.p.y);
          ctx.stroke();
        }
      });

      // The core: the blue square from the logo, glowing brighter as the room fills.
      const coreSize = 19 * core.s * (1 + fill * 0.3);
      const glowR = coreSize * (5.5 + fill * 2.5);
      const cg = ctx.createRadialGradient(core.x, core.y, 0, core.x, core.y, glowR);
      cg.addColorStop(0, rgba([200, 228, 255], 0.55));
      cg.addColorStop(0.18, rgba(BLUE, 0.35 + fill * 0.2));
      cg.addColorStop(1, rgba(BLUE, 0));
      ctx.fillStyle = cg;
      ctx.beginPath();
      ctx.arc(core.x, core.y, glowR, 0, Math.PI * 2);
      ctx.fill();
      // pulse ring when the room changes
      const since = (performance.now() - pulseRef.current) / 1000;
      if (since < 1.4 && !reduced) {
        const pr = coreSize * (1.5 + since * 9);
        ctx.strokeStyle = rgba(BLUE, 0.6 * (1 - since / 1.4));
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(core.x, core.y, pr, 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.globalCompositeOperation = "source-over";
      ctx.save();
      ctx.translate(core.x, core.y + Math.sin(time * 1.1) * 2);
      ctx.rotate(Math.sin(time * 0.6) * 0.06);
      // a slow turn, so the icon reads as an object in the space rather than a sticker
      ctx.scale(0.9 + 0.1 * Math.cos(time * 0.5), 1);
      const tile = coreSize * 2.9;
      const rad = tile * 0.24;
      ctx.shadowColor = rgba(BLUE, 0.9);
      ctx.shadowBlur = 18 + fill * 22;
      ctx.fillStyle = "#1B2130";
      ctx.beginPath();
      ctx.roundRect(-tile / 2, -tile / 2, tile, tile, rad);
      ctx.fill();
      ctx.shadowBlur = 0;
      if (icon.complete && icon.naturalWidth) ctx.drawImage(icon, -tile / 2, -tile / 2, tile, tile);
      ctx.strokeStyle = rgba(BLUE, 0.55 + fill * 0.4);
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.roundRect(-tile / 2, -tile / 2, tile, tile, rad);
      ctx.stroke();
      const hl = ctx.createLinearGradient(-tile / 2, -tile / 2, tile / 2, tile / 2);
      hl.addColorStop(0, "rgba(255,255,255,.18)");
      hl.addColorStop(0.45, "rgba(255,255,255,0)");
      ctx.fillStyle = hl;
      ctx.fill();
      ctx.restore();

      // Specialists, far to near.
      [...nodes]
        .sort((a, b) => b.p.z - a.p.z)
        .forEach((n) => {
          const depth = 1 - Math.min(1, Math.max(0, (n.p.z + 1.4) / 2.8));
          const r = 17 * n.p.s * (1 + n.sel * 0.18 + n.hover * 0.22);
          const alpha = 0.45 + depth * 0.55;
          if (n.sel > 0.05) {
            const hg = ctx.createRadialGradient(n.p.x, n.p.y, 0, n.p.x, n.p.y, r * 3);
            hg.addColorStop(0, rgba(BLUE, 0.35 * n.sel));
            hg.addColorStop(1, rgba(BLUE, 0));
            ctx.fillStyle = hg;
            ctx.beginPath();
            ctx.arc(n.p.x, n.p.y, r * 3, 0, Math.PI * 2);
            ctx.fill();
          }
          ctx.globalAlpha = Math.max(alpha, n.sel);
          ctx.fillStyle = `rgb(${mix([30, 38, 56], BLUE, n.sel).join(",")})`;
          ctx.strokeStyle = rgba(BLUE, 0.45 + n.sel * 0.4 + n.hover * 0.3);
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.arc(n.p.x, n.p.y, r, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
          ctx.fillStyle = n.sel > 0.5 ? "#1B2130" : "#E6EAF0";
          ctx.font = `700 ${Math.max(9, r * 0.72)}px ${font}`;
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          ctx.fillText(n.initials, n.p.x, n.p.y + 0.5);
          ctx.globalAlpha = 1;
        });

      ctx.globalCompositeOperation = "lighter";
      drawParticles(true);
      ctx.globalCompositeOperation = "source-over";

      // Move the floating interface pieces with the installation.
      placeChat(core, inRoom);
      const hn = nodes.find((n) => n.id === hovered);
      if (hn) place(anchors.tip, hn.p.x, hn.p.y - 17 * hn.p.s - 10);
    };
    raf = requestAnimationFrame(frame);

    // Pointer: tilt follows the pointer anywhere in the hero; drag turns the installation.
    const hero = wrap.closest("section") ?? wrap;
    const onMove = (e: PointerEvent) => {
      const r = wrap.getBoundingClientRect();
      mouseX = (e.clientX - r.left) / r.width - 0.5;
      mouseY = (e.clientY - r.top) / r.height - 0.5;
      if (dragging) {
        const dx = e.clientX - lastX;
        lastX = e.clientX;
        yaw += dx * 0.006;
        spin = dx * 0.35;
      }
      if (e.target !== canvas) return;
      const x = e.clientX - r.left;
      const y = e.clientY - r.top;
      let hit: string | null = null;
      let best = Infinity;
      for (const n of nodes) {
        const d = Math.hypot(n.p.x - x, n.p.y - y);
        if (d < 22 * n.p.s && d < best) {
          best = d;
          hit = n.id;
        }
      }
      if (hit !== hovered) {
        hovered = hit;
        canvas.style.cursor = hit ? "pointer" : "grab";
        onHover(hit);
      }
    };
    const onLeave = () => {
      mouseX = 0;
      mouseY = 0;
      if (hovered) {
        hovered = null;
        onHover(null);
      }
    };
    const onDown = (e: PointerEvent) => {
      onMove(e); // a tap on a touch screen picks the specialist under the finger
      dragging = true;
      lastX = e.clientX;
      canvas.style.cursor = "grabbing";
    };
    const onUp = () => {
      dragging = false;
      canvas.style.cursor = hovered ? "pointer" : "grab";
    };
    hero.addEventListener("pointermove", onMove as EventListener, { passive: true });
    hero.addEventListener("pointerleave", onLeave);
    canvas.addEventListener("pointerdown", onDown);
    window.addEventListener("pointerup", onUp);

    // Stop drawing when the hero is off screen or the tab is hidden.
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting && !document.hidden));
    io.observe(wrap);
    const onVis = () => (visible = !document.hidden);
    document.addEventListener("visibilitychange", onVis);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      hero.removeEventListener("pointermove", onMove as EventListener);
      hero.removeEventListener("pointerleave", onLeave);
      canvas.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      document.removeEventListener("visibilitychange", onVis);
    };
    // The loop reads selection through a ref; it only needs to start once.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div ref={wrapRef} className={className}>
      <canvas ref={canvasRef} className="room__canvas" aria-hidden="true" />
    </div>
  );
}
