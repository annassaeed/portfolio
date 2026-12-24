import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
  type PointerEvent,
} from "react";
import { platformLabels, type Project } from "../data/projects";
import { prefersReducedMotion } from "../hooks";
import { PreviewFrame } from "./PreviewFrame";

const EXIT_MS = 460;

interface HeroDeckProps {
  items: Project[];
  onSelect: (project: Project) => void;
  paused?: boolean;
}

/** Draggable, auto-advancing stack of featured project previews in the hero. */
export function HeroDeck({ items, onSelect, paused = false }: HeroDeckProps) {
  const count = items.length;
  const [index, setIndex] = useState(0);
  const [dragX, setDragX] = useState(0);
  const [dragging, setDragging] = useState(false);
  const [exiting, setExiting] = useState<{ index: number; direction: number } | null>(
    null,
  );
  const [entering, setEntering] = useState<number | null>(null);
  const [hovered, setHovered] = useState(false);

  const busy = useRef(false);
  const gesture = useRef<{ x: number; time: number; id: number } | null>(null);
  const moved = useRef(false);
  const deckRef = useRef<HTMLDivElement>(null);

  const release = (callback: () => void, delay: number) => {
    window.setTimeout(() => {
      busy.current = false;
      callback();
    }, delay);
  };

  const advance = useCallback(
    (direction = -1) => {
      if (busy.current || count < 2) return;
      busy.current = true;
      setExiting({ index, direction });
      setIndex((current) => (current + 1) % count);
      setDragX(0);
      setDragging(false);
      release(() => setExiting(null), EXIT_MS);
    },
    [index, count],
  );

  const goBack = useCallback(() => {
    if (busy.current || count < 2) return;
    busy.current = true;
    const previous = (index - 1 + count) % count;
    setEntering(previous);
    setIndex(previous);
    release(() => setEntering(null), 520);
  }, [index, count]);

  const goTo = (target: number) => {
    if (target === index || busy.current) return;
    if (target === (index + 1) % count) {
      advance(-1);
      return;
    }
    if (target === (index - 1 + count) % count) {
      goBack();
      return;
    }
    busy.current = true;
    setEntering(target);
    setIndex(target);
    release(() => setEntering(null), 520);
  };

  useEffect(() => {
    if (hovered || dragging || paused || count < 2 || prefersReducedMotion()) return;
    const timer = window.setInterval(() => {
      if (document.visibilityState === "visible") advance(-1);
    }, 4800);
    return () => window.clearInterval(timer);
  }, [hovered, dragging, paused, count, advance]);

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (busy.current) return;
    if (event.pointerType === "mouse" && event.button !== 0) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    gesture.current = {
      x: event.clientX,
      time: performance.now(),
      id: event.pointerId,
    };
    moved.current = false;
    setDragging(true);
    setDragX(0);
  };

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const start = gesture.current;
    if (!start || start.id !== event.pointerId) return;
    const offset = event.clientX - start.x;
    if (Math.abs(offset) > 6) moved.current = true;
    setDragX(offset);
  };

  const handlePointerEnd = (
    event: PointerEvent<HTMLDivElement>,
    cancelled = false,
  ) => {
    const start = gesture.current;
    if (!start || start.id !== event.pointerId) return;
    gesture.current = null;
    const offset = event.clientX - start.x;
    const elapsed = Math.max(1, performance.now() - start.time);
    const velocity = Math.abs(offset) / elapsed;
    const width = event.currentTarget.offsetWidth || 400;
    const isSwipe =
      Math.abs(offset) > width * 0.22 ||
      (velocity > 0.45 && Math.abs(offset) > 30);

    if (!cancelled && isSwipe) {
      advance(offset > 0 ? 1 : -1);
      return;
    }
    setDragging(false);
    setDragX(0);
    if (!cancelled && !moved.current && elapsed < 600) onSelect(items[index]);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      advance(-1);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      goBack();
    }
  };

  const current = items[index];
  const cardWidth =
    deckRef.current?.querySelector<HTMLElement>(".deck-card")?.offsetWidth ?? 420;
  const progress = Math.min(1, Math.abs(dragX) / (cardWidth * 0.5));

  return (
    <div
      className={`hero-showcase${dragging ? " is-dragging" : ""}`}
      role="region"
      aria-roledescription="carousel"
      aria-label="Featured website previews"
      onPointerEnter={() => setHovered(true)}
      onPointerLeave={() => setHovered(false)}
      onFocus={() => setHovered(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setHovered(false);
      }}
      onKeyDown={handleKeyDown}
    >
      <div
        className="deck"
        ref={deckRef}
        style={{ "--p": progress } as CSSProperties}
      >
        {items.map((item, itemIndex) => {
          const depth = (itemIndex - index + count) % count;
          const isFront = depth === 0;
          const isExiting = exiting?.index === itemIndex;
          const isEntering = entering === itemIndex;
          const style: CSSProperties = {};

          if (isExiting && exiting) {
            style.transform = `translateX(${exiting.direction * 125}%) rotate(${exiting.direction * 16}deg)`;
            style.opacity = 0;
            style.zIndex = 9;
          } else if (isFront && dragging) {
            style.transform = `translateX(${dragX}px) rotate(${-2.5 + dragX / 18}deg)`;
          }

          return (
            <div
              key={item.id}
              className={`deck-card${isFront ? " is-front" : ""}${
                isFront && dragging ? " is-grabbing" : ""
              }${isExiting ? " is-exiting" : ""}${isEntering ? " is-entering" : ""}`}
              data-depth={isExiting ? 0 : Math.min(depth, 3)}
              style={style}
              role="group"
              aria-roledescription="slide"
              aria-label={`${itemIndex + 1} of ${count}: ${item.name}`}
              aria-hidden={!isFront}
              onPointerDown={isFront ? handlePointerDown : undefined}
              onPointerMove={isFront ? handlePointerMove : undefined}
              onPointerUp={isFront ? (event) => handlePointerEnd(event) : undefined}
              onPointerCancel={
                isFront ? (event) => handlePointerEnd(event, true) : undefined
              }
            >
              <PreviewFrame title={item.name} image={item.image} eager />
            </div>
          );
        })}
      </div>

      <div className="deck-controls">
        <div className="deck-caption" aria-live="polite">
          <strong>{current.name}</strong>
          <span>
            {current.domain} <i aria-hidden="true">/</i>{" "}
            {platformLabels[current.platform]}
          </span>
        </div>
        <div className="deck-nav">
          <div className="deck-dots" role="tablist" aria-label="Choose a preview">
            {items.map((item, itemIndex) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={itemIndex === index}
                aria-label={item.name}
                className={itemIndex === index ? "is-active" : ""}
                onClick={() => goTo(itemIndex)}
              />
            ))}
          </div>
          <button
            type="button"
            className="deck-arrow"
            onClick={goBack}
            aria-label="Previous website"
          >
            <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
              <path
                d="M12.5 4.5 7 10l5.5 5.5"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
          <button
            type="button"
            className="deck-arrow"
            onClick={() => advance(-1)}
            aria-label="Next website"
          >
            <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
              <path
                d="m7.5 4.5 5.5 5.5-5.5 5.5"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </div>
      </div>

      <p className="deck-hint" aria-hidden="true">
        Swipe or drag the window to browse · tap for details
      </p>
    </div>
  );
}
