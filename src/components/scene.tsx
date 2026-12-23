"use client";
import Image from "next/image";
import { useEffect, useRef } from "react";
import { motion, useSpring } from "motion/react";

export default function Scene() {
  const ref = useRef<HTMLCanvasElement>(null);
  const tilt = useSpring(0, { stiffness: 90, damping: 22 });
  const pitch = useSpring(0, { stiffness: 90, damping: 22 });
  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    // Project a cloud of points in camera space around the silhouette.
    const points = Array.from({ length: 300 }, () => ({
      x: Math.random() * 2 - 1,
      y: Math.random() * 2 - 1,
      z: Math.random() * 2 - 1,
    }));
    let frame = 0,
      last = 0,
      time = 0;
    function move(e: PointerEvent) {
      if (e.pointerType !== "mouse") return;
      tilt.set((e.clientX / innerWidth - 0.5) * 14);
      pitch.set((0.5 - e.clientY / innerHeight) * 9);
    }
    const resize = () => {
      const size = Math.min(1400, canvas.clientWidth * devicePixelRatio);
      canvas.width = canvas.height = size;
    };
    const draw = (now: number) => {
      frame = requestAnimationFrame(draw);
      if (now - last < 32) return;
      time += Math.min(now - last, 50) * 0.00013;
      last = now;
      const size = canvas.width;
      ctx.clearRect(0, 0, size, size);
      ctx.fillStyle = "#74ff4c";
      const a = time + tilt.get() * 0.027,
        c = Math.cos(a),
        s = Math.sin(a);
      for (const point of points) {
        const x = point.x * c + point.z * s,
          z = point.z * c - point.x * s;
        const perspective = 1 / (2.3 - z * 0.65);
        const u = x * perspective,
          v = (point.y + pitch.get() * 0.012 * z) * perspective;
        if (u * u + v * v < 0.094 || z < -0.6) continue;
        ctx.globalAlpha = Math.min(0.82, 0.35 + z * 0.25);
        const r = Math.max(1, perspective * size * 0.005);
        ctx.fillRect((0.5 + u) * size, (0.5 + v) * size, r, r);
      }
    };
    let visible = false;
    const sync = () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", move);
      if (visible && !reduced.matches) {
        window.addEventListener("pointermove", move);
        frame = requestAnimationFrame(draw);
      } else {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        tilt.jump(0);
        pitch.jump(0);
      }
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    observer.observe(canvas);
    resize();
    window.addEventListener("resize", resize);
    reduced.addEventListener("change", sync);
    return () => {
      observer.disconnect();
      reduced.removeEventListener("change", sync);
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", move);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    };
  }, [tilt, pitch]);
  return (
    <div className="scene" aria-hidden="true">
      <motion.div
        className="portrait"
        style={{ rotateY: tilt, rotateX: pitch }}
      >
        <Image
          alt=""
          src="/avatar.webp"
          width={1200}
          height={1200}
          sizes="(max-width: 760px) min(100vw, 490px), (max-width: 1000px) 52vw, min(47vw, 817px)"
          preload
        />
      </motion.div>
      <canvas ref={ref} />
    </div>
  );
}
