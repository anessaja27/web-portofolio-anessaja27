"use client";

import { useEffect, useRef, useState } from "react";

type ToolsScrollProgressProps = {
  listId: string;
  steps: string[];
};

export function ToolsScrollProgress({
  listId,
  steps,
}: ToolsScrollProgressProps) {
  const totalSteps = steps.length;
  const progressRef = useRef<HTMLDivElement>(null);
  const fillRef = useRef<HTMLSpanElement>(null);
  const [activeStep, setActiveStep] = useState(1);

  useEffect(() => {
    const list = document.getElementById(listId);
    const progress = progressRef.current;
    const fill = fillRef.current;
    const rows = list
      ? Array.from(list.querySelectorAll<HTMLElement>(".tool-row"))
      : [];

    if (!list || !progress || !fill || rows.length === 0) return;

    let frame = 0;
    let lastActiveIndex = -1;

    const updateProgress = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const bounds = list.getBoundingClientRect();
        const startLine = window.innerHeight * 0.76;
        const endLine = Math.min(104, window.innerHeight * 0.2);
        const scrollRange = Math.max(1, bounds.height + startLine - endLine);
        const amount = Math.min(
          1,
          Math.max(0, (startLine - bounds.top) / scrollRange),
        );
        const percentage = Math.round(amount * 100);
        const activationLine = window.innerHeight * 0.42;
        const activeIndex = rows.findIndex(
          (row) => row.getBoundingClientRect().bottom >= activationLine,
        );
        const currentIndex = activeIndex < 0 ? rows.length - 1 : activeIndex;
        const step = Math.min(totalSteps, currentIndex + 1);

        fill.style.transform = `scaleX(${amount})`;
        progress.setAttribute("aria-valuenow", String(percentage));
        if (lastActiveIndex !== currentIndex) {
          rows.forEach((row, index) => {
            const isActive = index === currentIndex;
            row.classList.toggle("is-active", isActive);

            const heading = row.querySelector("dt");
            if (isActive) {
              heading?.setAttribute("aria-current", "step");
            } else {
              heading?.removeAttribute("aria-current");
            }
          });
          lastActiveIndex = currentIndex;
          setActiveStep(step);
        }
      });
    };

    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress);

    const resizeObserver = new ResizeObserver(updateProgress);
    resizeObserver.observe(list);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
      resizeObserver.disconnect();
    };
  }, [listId, totalSteps]);

  return (
    <div className="tools-progress">
      <div className="tools-progress-label">
        <span>Sedang melihat</span>
        <span className="tools-progress-count">
          {activeStep} dari {totalSteps}
        </span>
      </div>
      <p className="tools-progress-current" aria-live="polite">
        {steps[activeStep - 1] ?? steps[0]}
      </p>
      <div
        ref={progressRef}
        className="tools-progress-track"
        role="progressbar"
        aria-label="Progress menjelajahi alat dan teknologi"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={0}
      >
        <span ref={fillRef} className="tools-progress-fill" />
        <span className="tools-progress-ticks" aria-hidden="true">
          {Array.from({ length: Math.max(0, totalSteps - 1) }, (_, index) => (
            <span key={index} />
          ))}
        </span>
      </div>
    </div>
  );
}
