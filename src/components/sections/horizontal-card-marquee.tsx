"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { useReducedMotion } from "framer-motion";

const AUTO_SCROLL_SPEED = 1.4;
const MOUSE_MAX_SPEED = 4;
const MOUSE_DEAD_ZONE = 0.12;
const RESUME_DELAY_MS = 3500;
const DRAG_THRESHOLD = 10;

type HorizontalCardMarqueeProps<T> = {
  items: T[];
  getKey: (item: T) => string;
  renderCard: (item: T) => ReactNode;
  slideClassName?: string;
};

export function HorizontalCardMarquee<T>({
  items,
  getKey,
  renderCard,
  slideClassName = "w-[min(85vw,320px)] shrink-0 sm:w-[340px]",
}: HorizontalCardMarqueeProps<T>) {
  const shouldReduceMotion = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const loopWidthRef = useRef(0);
  const offsetRef = useRef(0);
  const isPausedRef = useRef(false);
  const isHoveringRef = useRef(false);
  const mouseRatioRef = useRef(0);
  const isPointerDown = useRef(false);
  const isDragging = useRef(false);
  const dragMoved = useRef(false);
  const dragStart = useRef({ x: 0, offset: 0 });
  const resumeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [isReady, setIsReady] = useState(false);

  const loopItems = [...items, ...items];

  const measureLoop = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    loopWidthRef.current = track.scrollWidth / 2;
    if (loopWidthRef.current > 0) {
      setIsReady(true);
    }
  }, []);

  const normalizeOffset = useCallback(() => {
    const loop = loopWidthRef.current;
    if (loop <= 0) return;
    while (offsetRef.current <= -loop) {
      offsetRef.current += loop;
    }
    while (offsetRef.current > 0) {
      offsetRef.current -= loop;
    }
  }, []);

  const applyOffset = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    track.style.transform = `translate3d(${offsetRef.current}px, 0, 0)`;
  }, []);

  const scheduleResume = useCallback((delay = RESUME_DELAY_MS) => {
    if (resumeTimer.current) clearTimeout(resumeTimer.current);
    resumeTimer.current = setTimeout(() => {
      isPausedRef.current = false;
    }, delay);
  }, []);

  const updateMouseRatio = useCallback((clientX: number) => {
    const container = containerRef.current;
    if (!container) return;

    const rect = container.getBoundingClientRect();
    const normalized = (clientX - rect.left) / rect.width;
    const centered = normalized - 0.5;

    if (Math.abs(centered) < MOUSE_DEAD_ZONE) {
      mouseRatioRef.current = 0;
      return;
    }

    const sign = centered > 0 ? 1 : -1;
    const magnitude = (Math.abs(centered) - MOUSE_DEAD_ZONE) / (0.5 - MOUSE_DEAD_ZONE);
    mouseRatioRef.current = sign * Math.min(1, magnitude);
  }, []);

  useEffect(() => {
    measureLoop();
    const track = trackRef.current;
    if (!track) return;

    const observer = new ResizeObserver(() => measureLoop());
    observer.observe(track);

    window.addEventListener("resize", measureLoop);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measureLoop);
    };
  }, [measureLoop, items]);

  useEffect(() => {
    if (shouldReduceMotion || !isReady) return;

    let rafId = 0;
    const tick = () => {
      if (!isPausedRef.current && !isDragging.current) {
        if (isHoveringRef.current) {
          offsetRef.current -= mouseRatioRef.current * MOUSE_MAX_SPEED;
        } else {
          offsetRef.current -= AUTO_SCROLL_SPEED;
        }
        normalizeOffset();
        applyOffset();
      }
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(rafId);
      if (resumeTimer.current) clearTimeout(resumeTimer.current);
    };
  }, [shouldReduceMotion, isReady, applyOffset, normalizeOffset]);

  const handleMouseEnter = () => {
    isHoveringRef.current = true;
  };

  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    isHoveringRef.current = true;
    updateMouseRatio(event.clientX);
  };

  const handleMouseLeave = () => {
    isHoveringRef.current = false;
    mouseRatioRef.current = 0;
  };

  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.button !== 0) return;

    const target = event.target as HTMLElement;
    if (target.closest("a, button, [role='button']")) return;

    isPointerDown.current = true;
    isDragging.current = false;
    dragMoved.current = false;
    dragStart.current = { x: event.clientX, offset: offsetRef.current };
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!isPointerDown.current) return;

    const delta = event.clientX - dragStart.current.x;
    if (!isDragging.current && Math.abs(delta) > DRAG_THRESHOLD) {
      isDragging.current = true;
      isPausedRef.current = true;
      if (resumeTimer.current) clearTimeout(resumeTimer.current);
    }

    if (!isDragging.current) return;

    dragMoved.current = true;
    offsetRef.current = dragStart.current.offset + delta;
    normalizeOffset();
    applyOffset();
  };

  const endDrag = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!isPointerDown.current) return;

    isPointerDown.current = false;
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }

    if (isDragging.current) {
      isDragging.current = false;
      scheduleResume();
    }
  };

  const handleClickCapture = (event: React.MouseEvent<HTMLDivElement>) => {
    if (dragMoved.current) {
      event.preventDefault();
      event.stopPropagation();
      dragMoved.current = false;
    }
  };

  if (shouldReduceMotion) {
    return (
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => (
          <div key={getKey(item)}>{renderCard(item)}</div>
        ))}
      </div>
    );
  }

  return (
    <div className="relative -mx-4 w-[calc(100%+2rem)] sm:-mx-6 sm:w-[calc(100%+3rem)] lg:-mx-8 lg:w-[calc(100%+4rem)]">
      <div
        ref={containerRef}
        className="overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)]"
        onMouseEnter={handleMouseEnter}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onClickCapture={handleClickCapture}
      >
        <div
          ref={trackRef}
          className="flex w-max cursor-grab gap-6 py-1 will-change-transform active:cursor-grabbing"
        >
          {loopItems.map((item, index) => (
            <div
              key={`${getKey(item)}-${index}`}
              data-marquee-slide
              className={slideClassName}
            >
              {renderCard(item)}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
