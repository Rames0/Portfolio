"use client";

import { useEffect, useRef } from "react";
import { isReducedMotionEnabled } from "@/lib/useReducedMotion";

const technologies = [
  { name: "React 19", color: "#61dafb", icon: "fa-brands fa-react" },
  { name: "Next.js 16", color: "#ffffff", icon: "fa-solid fa-n" },
  { name: "TypeScript", color: "#3178c6", icon: "fa-solid fa-code" },
  { name: "Tailwind CSS", color: "#38bdf8", icon: "fa-solid fa-wind" },
  { name: "JavaScript", color: "#f7df1e", icon: "fa-brands fa-js" },
  { name: "Node.js", color: "#68a063", icon: "fa-brands fa-node-js" },
  { name: "Three.js", color: "#10b981", icon: "fa-solid fa-cube" },
  { name: "WebSockets", color: "#06b6d4", icon: "fa-solid fa-bolt" },
  { name: "MariaDB", color: "#4eb4aa", icon: "fa-solid fa-database" },
  { name: "Java", color: "#ff9166", icon: "fa-brands fa-java" },
  { name: "PostgreSQL", color: "#74a7cf", icon: "fa-solid fa-database" },
  { name: "MySQL", color: "#63b5db", icon: "fa-solid fa-database" },
  { name: "Grails", color: "#8acb70", icon: "fa-solid fa-layer-group" },
  { name: "PHP", color: "#aaa6de", icon: "fa-brands fa-php" },
  { name: "Python", color: "#ffd343", icon: "fa-brands fa-python" },
  { name: "Laravel", color: "#ff7068", icon: "fa-brands fa-laravel" },
  { name: "cPanel", color: "#ff905b", icon: "fa-brands fa-cpanel" },
  { name: "Web servers", color: "#79c8b3", icon: "fa-solid fa-server" },
  { name: "CodeMirror", color: "#ed8796", icon: "fa-solid fa-code" },
];

export function FloatingTechIcons() {
  const sphereRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const sphere = sphereRef.current;
    if (!sphere) return;
    const tags = Array.from(sphere.querySelectorAll<HTMLElement>(".tech"));
    const touch = window.matchMedia("(hover: none), (pointer: coarse)").matches;
    const n = tags.length;
    if (!n) return;

    tags.forEach((t) => {
      const color = t.dataset.color;
      if (color) t.style.setProperty("--tech-color", color);
    });

    const pts = tags.map((_, i) => {
      const phi = Math.acos(-1 + (2 * i + 1) / n);
      const theta = Math.sqrt(n * Math.PI) * phi;
      return {
        x: Math.cos(theta) * Math.sin(phi),
        y: Math.sin(theta) * Math.sin(phi),
        z: Math.cos(phi),
      };
    });

    const radiusFor = () =>
      sphere.clientWidth / 2 - (window.innerWidth < 600 ? 50 : 25);
    let radius = radiusFor();
    let rotX = 0.25;
    let rotY = 0;

    // Responsive, vibrant base rotation speeds
    const idle = { x: 0.38, y: 0.32 };
    let velX = idle.x;
    let velY = idle.y;
    let targetVelX = idle.x;
    let targetVelY = idle.y;
    let dragging = false;
    let lastX = 0;
    let lastY = 0;
    let dragVX = 0;
    let dragVY = 0;
    let isVisible = false;

    const damp = (c: number, t: number, k: number, dt: number) =>
      c + (t - c) * (1 - Math.exp(-k * dt));

    const rotate = (
      p: { x: number; y: number; z: number },
      ax: number,
      ay: number,
    ) => {
      const y = p.y * Math.cos(ax) - p.z * Math.sin(ax);
      let z = p.y * Math.sin(ax) + p.z * Math.cos(ax);
      const x = p.x * Math.cos(ay) + z * Math.sin(ay);
      z = -p.x * Math.sin(ay) + z * Math.cos(ay);
      return { x, y, z };
    };

    function render() {
      for (let i = 0; i < n; i++) {
        const r = rotate(pts[i], rotX, rotY);
        const depth = (r.z + 1) * 0.5; // 0 (back) to 1 (front)
        const el = tags[i];

        // Hardware-accelerated GPU 3D transform without expensive filter:blur
        const px = (r.x * radius).toFixed(1);
        const py = (r.y * radius).toFixed(1);
        const pz = (r.z * radius).toFixed(1);
        const scale = (0.68 + depth * 0.45).toFixed(3);

        el.style.transform = `translate3d(calc(-50% + ${px}px), calc(-50% + ${py}px), ${pz}px) scale(${scale})`;
        el.style.opacity = (0.35 + depth * 0.65).toFixed(3);
        if (!touch) el.style.zIndex = String(Math.round(depth * 100));
      }
    }

    let frame = 0;
    let last = performance.now();

    function loop(now: number) {
      if (!isVisible) {
        return;
      }

      const elapsed = now - last;
      if (touch && !dragging && elapsed < 1000 / 30 - 1) {
        frame = requestAnimationFrame(loop);
        return;
      }
      const dt = Math.min(0.05, elapsed / 1000);
      last = now;

      if (!dragging) {
        velX = damp(velX, targetVelX, 4.0, dt);
        velY = damp(velY, targetVelY, 4.0, dt);
        rotX += velX * dt;
        rotY += velY * dt;
      }

      render();
      frame = requestAnimationFrame(loop);
    }

    const onPointerMove = (e: PointerEvent) => {
      if (dragging) {
        const dx = (e.clientX - lastX) * 0.007;
        const dy = -(e.clientY - lastY) * 0.007;
        rotY += dx;
        rotX += dy;
        dragVX = Math.max(-5, Math.min(5, dy * 60));
        dragVY = Math.max(-5, Math.min(5, dx * 60));
        lastX = e.clientX;
        lastY = e.clientY;
      } else if (!touch) {
        const rect = sphere.getBoundingClientRect();
        const nx = (e.clientX - rect.left) / rect.width - 0.5;
        const ny = (e.clientY - rect.top) / rect.height - 0.5;
        // Dynamic reactive acceleration when hovering
        targetVelY = idle.y + nx * 2.5;
        targetVelX = idle.x - ny * 2.0;
      }
    };

    const onPointerLeave = () => {
      targetVelX = idle.x;
      targetVelY = idle.y;
    };

    const onPointerDown = (e: PointerEvent) => {
      if (isReducedMotionEnabled()) return;
      dragging = true;
      dragVX = 0;
      dragVY = 0;
      lastX = e.clientX;
      lastY = e.clientY;
      sphere.setPointerCapture(e.pointerId);
    };

    const endDrag = () => {
      if (!dragging) return;
      dragging = false;
      velX = dragVX;
      velY = dragVY;
      targetVelX = idle.x;
      targetVelY = idle.y;
    };

    const onResize = () => {
      radius = radiusFor();
      render();
    };

    // IntersectionObserver to pause when off-screen
    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? false;
        cancelAnimationFrame(frame);
        if (isVisible) {
          last = performance.now();
          frame = requestAnimationFrame(loop);
        }
      },
      { rootMargin: touch ? "0px" : "150px" }
    );
    observer.observe(sphere);

    sphere.addEventListener("pointermove", onPointerMove, { passive: true });
    sphere.addEventListener("pointerleave", onPointerLeave);
    sphere.addEventListener("pointerdown", onPointerDown);
    sphere.addEventListener("pointerup", endDrag);
    sphere.addEventListener("pointercancel", endDrag);
    sphere.addEventListener("lostpointercapture", endDrag);
    window.addEventListener("resize", onResize);

    render();


    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      sphere.removeEventListener("pointermove", onPointerMove);
      sphere.removeEventListener("pointerleave", onPointerLeave);
      sphere.removeEventListener("pointerdown", onPointerDown);
      sphere.removeEventListener("pointerup", endDrag);
      sphere.removeEventListener("pointercancel", endDrag);
      sphere.removeEventListener("lostpointercapture", endDrag);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
      <div className="tag-sphere-wrap" data-reveal="up">
        <div
          ref={sphereRef}
          className="tag-sphere"
          id="tag-sphere"
          aria-hidden="true"
        >
          {technologies.map((tech) => (
            <span
              key={tech.name}
              className="tech"
              data-color={tech.color}
              title={tech.name}
            >
              <i className={tech.icon} aria-hidden="true" />
              <span>{tech.name}</span>
            </span>
          ))}
        </div>
      </div>
  );
}
