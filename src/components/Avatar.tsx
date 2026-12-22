"use client";
import { useEffect, useRef } from "react";
import Image from "next/image";
export default function Avatar({ label }: { label: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    const fine = matchMedia("(pointer: fine)");
    let frame = 0;
    let x = 0,
      y = 0,
      tx = 0,
      ty = 0;
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(tick);
    };
    const reset = () => {
      tx = 0;
      ty = 0;
      schedule();
    };
    const move = (e: PointerEvent) => {
      if (media.matches || !fine.matches) return;
      const box = el.getBoundingClientRect();
      tx = Math.max(
        -1,
        Math.min(1, (e.clientX - box.left - box.width / 2) / (innerWidth / 2)),
      );
      ty = Math.max(
        -1,
        Math.min(1, (e.clientY - box.top - box.height / 2) / (innerHeight / 2)),
      );
      schedule();
    };
    const tick = () => {
      frame = 0;
      if (media.matches) {
        x = 0;
        y = 0;
      } else {
        x += (tx - x) * 0.09;
        y += (ty - y) * 0.09;
      }
      el.style.setProperty("--eye-x", `${x * 7}px`);
      el.style.setProperty("--eye-y", `${y * 4}px`);
      el.style.setProperty("--tilt", `${x * 1.8}deg`);
      if (
        !media.matches &&
        (Math.abs(tx - x) > 0.002 || Math.abs(ty - y) > 0.002)
      ) {
        schedule();
      }
    };
    document.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerleave", reset);
    window.addEventListener("blur", reset);
    media.addEventListener("change", reset);
    schedule();
    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener("pointermove", move);
      document.removeEventListener("pointerleave", reset);
      window.removeEventListener("blur", reset);
      media.removeEventListener("change", reset);
    };
  }, []);
  return (
    <div className="avatarStage">
      <div className="avatarHalo" />
      <div ref={ref} className="avatar" role="img" aria-label={label}>
        {["body", "eyes", "iris", "overlay"].map((layer) => (
          <Image
            key={layer}
            className={"avatarLayer " + layer}
            src={"/avatar/" + layer + ".webp"}
            alt=""
            width={1414}
            height={2000}
            priority={layer === "body"}
            draggable={false}
          />
        ))}
      </div>
    </div>
  );
}
