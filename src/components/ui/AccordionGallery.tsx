"use client";

import Image from "next/image";
import { gsap } from "gsap";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type MouseEvent,
} from "react";

import "./AccordionGallery.css";

export type AccordionGalleryItem = {
  image: string;
  label: string;
  alt?: string;
};

type AccordionGalleryProps = {
  items: readonly AccordionGalleryItem[];
  defaultIndex?: number;
  accentColor?: string;
  overlayColor?: string;
  textColor?: string;
  grayscale?: boolean;
  showLabels?: boolean;
  duration?: number;
  ease?: string;
  parallax?: number;
  tilt?: number;
  stagger?: number;
  trigger?: "hover" | "click";
  height?: number;
  gap?: number;
  radius?: number;
  expandRatio?: number;
};

export function AccordionGallery({
  items,
  defaultIndex = 2,
  accentColor = "#e3b04a",
  overlayColor = "#17233f",
  textColor = "#f4f0e6",
  grayscale = true,
  showLabels = true,
  duration = 0.6,
  ease = "power3.out",
  parallax = 0.5,
  tilt = 8,
  stagger = 0.06,
  trigger = "hover",
  height = 460,
  gap = 10,
  radius = 16,
  expandRatio = 0.52,
}: AccordionGalleryProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const panelRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const mediaRefs = useRef<Array<HTMLSpanElement | null>>([]);
  const barRefs = useRef<Array<HTMLSpanElement | null>>([]);
  const textRefs = useRef<Array<HTMLSpanElement | null>>([]);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);
  const firstRunRef = useRef(true);
  const count = items.length;
  const [active, setActive] = useState(
    Math.min(Math.max(defaultIndex, 0), Math.max(count - 1, 0)),
  );
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const prefersReduced =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const applyLayout = useCallback(
    (animate: boolean) => {
      const panels = panelRefs.current;
      if (!panels.length) return;

      const ratio = Math.min(Math.max(expandRatio, 0.2), 0.9);
      const grow = count > 1 ? (ratio * (count - 1)) / (1 - ratio) : 1;
      timelineRef.current?.kill();
      const durationSeconds = animate && !prefersReduced ? duration : 0;
      const timeline = gsap.timeline();

      panels.forEach((panel, index) => {
        if (!panel) return;
        const isActive = index === active;
        const media = mediaRefs.current[index];
        const bar = barRefs.current[index];
        const text = textRefs.current[index];
        const rotation = isActive ? 0 : index < active ? tilt : -tilt;

        timeline.to(
          panel,
          { flexGrow: isActive ? grow : 1, rotateY: rotation, duration: durationSeconds, ease },
          0,
        );

        if (media) {
          const drift = Math.max(-1.5, Math.min(1.5, active - index));
          const shift = drift * parallax * 160 * 0.06;
          timeline.to(
            media,
            {
              x: isActive ? 0 : shift,
              "--ag-gray": grayscale ? (isActive ? 0 : 1) : 0,
              "--ag-dim": isActive ? 0 : 0.35,
              duration: durationSeconds,
              ease,
            },
            0,
          );
        }

        if (showLabels && bar && text) {
          if (isActive) {
            timeline.to(
              [bar, text],
              {
                opacity: 1,
                x: 0,
                duration: durationSeconds,
                ease,
                stagger: prefersReduced ? 0 : stagger,
              },
              0,
            );
          } else {
            timeline.to(
              [bar, text],
              { opacity: 0, x: -14, duration: durationSeconds * 0.6, ease },
              0,
            );
          }
        }
      });

      timelineRef.current = timeline;
    },
    [
      active,
      count,
      duration,
      ease,
      expandRatio,
      grayscale,
      parallax,
      prefersReduced,
      showLabels,
      stagger,
      tilt,
    ],
  );

  useEffect(() => {
    applyLayout(!firstRunRef.current);
    firstRunRef.current = false;
  }, [applyLayout]);

  useEffect(
    () => () => {
      timelineRef.current?.kill();
    },
    [],
  );

  useEffect(() => {
    if (lightboxIndex === null) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const handleKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.key === "Escape") setLightboxIndex(null);
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [lightboxIndex]);

  const handleEnter = (index: number) => {
    if (trigger === "hover") setActive(index);
  };

  const handleClick = (index: number, event: MouseEvent<HTMLButtonElement>) => {
    event.preventDefault();
    setActive(index);
    setLightboxIndex(index);
  };

  const handleKeyDown = (index: number, event: KeyboardEvent<HTMLButtonElement>) => {
    if (event.key === "ArrowRight" || event.key === "ArrowDown") {
      event.preventDefault();
      setActive((index + 1) % count);
    } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
      event.preventDefault();
      setActive((index - 1 + count) % count);
    }
  };

  return (
    <>
      <div
        ref={rootRef}
        className="accordion-gallery"
        role="list"
        aria-label="Galeria de fotos do Laticínio Vovozinha"
        style={
          {
            "--ag-accent": accentColor,
            "--ag-overlay": overlayColor,
            "--ag-text": textColor,
            "--ag-gap": `${gap}px`,
            "--ag-radius": `${radius}px`,
            height: `${height}px`,
          } as React.CSSProperties
        }
      >
        {items.map((item, index) => {
          const isActive = index === active;
          return (
            <button
              key={item.label}
              ref={(element) => {
                panelRefs.current[index] = element;
              }}
              type="button"
              className={`ag-panel${isActive ? " ag-panel--active" : ""}`}
              onMouseEnter={() => handleEnter(index)}
              onFocus={() => setActive(index)}
              onClick={(event) => handleClick(index, event)}
              onKeyDown={(event) => handleKeyDown(index, event)}
              role="listitem"
              aria-current={isActive ? "true" : undefined}
              aria-label={`Abrir foto: ${item.label}`}
            >
              <span className="ag-panel__frame">
                <span
                  className="ag-panel__media"
                  ref={(element) => {
                    mediaRefs.current[index] = element;
                  }}
                >
                  <Image
                    src={item.image}
                    alt={item.alt || item.label}
                    fill
                    sizes="(max-width: 640px) 100vw, 40vw"
                    quality={75}
                    className="object-cover"
                  />
                </span>
                <span className="ag-panel__overlay" aria-hidden="true" />
              </span>
              {showLabels ? (
                <span className="ag-panel__label" aria-hidden="true">
                  <span
                    className="ag-panel__bar"
                    ref={(element) => {
                      barRefs.current[index] = element;
                    }}
                  />
                  <span
                    className="ag-panel__text"
                    ref={(element) => {
                      textRefs.current[index] = element;
                    }}
                  >
                    {item.label}
                  </span>
                </span>
              ) : null}
            </button>
          );
        })}
      </div>

      {lightboxIndex !== null ? (
        <div
          className="ag-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={items[lightboxIndex].label}
          onMouseDown={(event) => {
            if (event.currentTarget === event.target) setLightboxIndex(null);
          }}
        >
          <button
            type="button"
            className="ag-lightbox__close"
            onClick={() => setLightboxIndex(null)}
            aria-label="Fechar foto"
            autoFocus
          >
            ×
          </button>
          <div className="ag-lightbox__frame">
            <Image
              src={items[lightboxIndex].image}
              alt={items[lightboxIndex].alt || items[lightboxIndex].label}
              fill
              sizes="100vw"
              quality={85}
              className="object-contain"
              priority
            />
          </div>
          <p className="ag-lightbox__label">{items[lightboxIndex].label}</p>
        </div>
      ) : null}
    </>
  );
}
