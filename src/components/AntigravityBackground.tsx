"use client";

import { useEffect, useRef } from "react";
import { isReducedMotionEnabled } from "@/lib/useReducedMotion";

type SceneControls = {
  warpIn: () => void;
  setIntroMode: (value: boolean) => void;
};

// Nested survey lines: a single composed landscape, rather than scattered objects.
function contourPoint(angle: number, ring: number) {
  const radius = 105 + ring * 15;
  const relief =
    Math.sin(angle * 3 + ring * 0.045) * 23 +
    Math.cos(angle * 5 - ring * 0.025) * 12 +
    Math.sin(angle * 2 + 0.8) * 32;
  return {
    x: Math.cos(angle) * (radius + relief) * 0.8,
    y: Math.sin(angle) * (radius + relief) * 1.18,
  };
}

export function AntigravityBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d", { alpha: true });
    const host = window as unknown as { Scene3D?: SceneControls };
    const previousControls = host.Scene3D;
    if (!canvas || !context) {
      host.Scene3D = { warpIn() {}, setIntroMode() {} };
      window.dispatchEvent(new CustomEvent("scene3d:ready"));
      return () => {
        host.Scene3D = previousControls;
      };
    }

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let reducedMotion = isReducedMotionEnabled() || motionQuery.matches;
    let width = 1;
    let height = 1;
    let light = false;
    let frame = 0;
    let lastTime = 0;
    let elapsed = 0;
    let scroll = window.scrollY;
    let intro = !document.documentElement.dataset.portfolioEntered;
    let reveal = intro ? 0 : 1;
    const pointer = { x: 0, y: 0, targetX: 0, targetY: 0 };
    let contours: Path2D[] = [];

    const draw = () => {
      context.clearRect(0, 0, width, height);
      const scale = Math.min(width / 1250, height / 850);
      const offset = reducedMotion ? 0 : Math.sin(elapsed * 0.12) * 7;
      context.save();
      // Crop the landscape against the right edge; preserve space behind copy.
      context.translate(
        width * (width < 760 ? 1.12 : 0.93) + pointer.x * 10,
        height * 0.49 + offset + pointer.y * 9 - scroll * 0.018,
      );
      context.scale(scale, scale);
      context.rotate(-0.28 + pointer.x * 0.008);
      contours.forEach((path, index) => {
        const major = index % 5 === 0;
        context.strokeStyle = light ? "#426b62" : "#83b6a5";
        context.globalAlpha = (major ? 0.24 : 0.105) * (0.6 + reveal * 0.4);
        context.lineWidth = (major ? 0.95 : 0.65) / scale;
        context.stroke(path);
      });

      // Sparse survey marks give the drawing a measured, editorial character.
      context.globalAlpha = light ? 0.36 : 0.32;
      context.strokeStyle = light ? "#66786b" : "#b9b59c";
      context.fillStyle = context.strokeStyle;
      context.font = "9px monospace";
      context.lineWidth = 0.7 / scale;
      for (const [ring, angle, label] of [
        [7, 3.7, "01 / RELIEF"],
        [17, 2.6, "02 / STRATA"],
        [28, 4.1, "03 / FIELD"],
      ] as const) {
        const point = contourPoint(angle, ring);
        context.beginPath();
        context.moveTo(point.x - 4, point.y);
        context.lineTo(point.x + 4, point.y);
        context.moveTo(point.x, point.y - 4);
        context.lineTo(point.x, point.y + 4);
        context.stroke();
        context.fillText(label, point.x + 12, point.y + 3);
      }
      context.restore();

      // Fade the drawing into the page instead of competing with the text.
      context.save();
      context.globalCompositeOperation = "destination-in";
      const fade = context.createLinearGradient(0, 0, width, 0);
      fade.addColorStop(0, "rgba(0,0,0,0)");
      fade.addColorStop(0.35, "rgba(0,0,0,0.08)");
      fade.addColorStop(0.75, "rgba(0,0,0,0.8)");
      fade.addColorStop(1, "rgba(0,0,0,1)");
      context.fillStyle = fade;
      context.fillRect(0, 0, width, height);
      context.restore();
    };

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      const ratio = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      // Cache paths: animation only changes the composition's transform.
      contours = Array.from({ length: width < 760 ? 30 : 42 }, (_, ring) => {
        const path = new Path2D();
        for (let step = 0; step <= 240; step++) {
          const point = contourPoint((step / 240) * Math.PI * 2, ring);
          if (step === 0) path.moveTo(point.x, point.y);
          else path.lineTo(point.x, point.y);
        }
        path.closePath();
        return path;
      });
      draw();
    };
    const updateTheme = () => {
      light = document.documentElement.getAttribute("data-theme") === "light";
      draw();
    };
    const tick = (time: number) => {
      frame = 0;
      if (document.hidden || reducedMotion) return;
      // A quiet background needs only 30fps; movement is time based.
      if (time - lastTime >= 1000 / 30) {
        const dt = Math.min((time - lastTime) / 1000, 0.05);
        lastTime = time;
        elapsed += dt;
        const damping = 1 - Math.exp(-3 * dt);
        pointer.x += (pointer.targetX - pointer.x) * damping;
        pointer.y += (pointer.targetY - pointer.y) * damping;
        reveal += ((intro ? 0 : 1) - reveal) * damping;
        draw();
      }
      frame = requestAnimationFrame(tick);
    };
    const resume = () => {
      if (frame) cancelAnimationFrame(frame);
      frame = 0;
      lastTime = performance.now();
      if (!document.hidden && !reducedMotion)
        frame = requestAnimationFrame(tick);
      else draw();
    };
    const onMotionChange = () => {
      reducedMotion = isReducedMotionEnabled() || motionQuery.matches;
      pointer.x = pointer.y = pointer.targetX = pointer.targetY = 0;
      resume();
    };
    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse" || reducedMotion) return;
      pointer.targetX = (event.clientX / width - 0.5) * 2;
      pointer.targetY = (event.clientY / height - 0.5) * 2;
    };
    const onScroll = () => {
      if (reducedMotion) return;
      scroll = Math.min(window.scrollY, height * 3);
    };
    const controls: SceneControls = {
      warpIn() {
        intro = false;
        if (reducedMotion) draw();
      },
      setIntroMode(value) {
        intro = value;
        if (reducedMotion) draw();
      },
    };
    host.Scene3D = controls;
    resize();
    updateTheme();
    resume();
    const observer = new MutationObserver(updateTheme);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("theme:change", updateTheme);
    document.addEventListener("visibilitychange", resume);
    motionQuery.addEventListener("change", onMotionChange);
    window.dispatchEvent(new CustomEvent("scene3d:ready"));

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("theme:change", updateTheme);
      document.removeEventListener("visibilitychange", resume);
      motionQuery.removeEventListener("change", onMotionChange);
      if (host.Scene3D === controls) host.Scene3D = previousControls;
    };
  }, []);

  return (
    <canvas
      id="scene-canvas"
      className="scene-canvas"
      ref={canvasRef}
      tabIndex={-1}
      aria-hidden="true"
    />
  );
}
