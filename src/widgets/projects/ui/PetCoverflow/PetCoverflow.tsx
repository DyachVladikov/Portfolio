import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import cn from "classnames";
import {
  ChevronLeft,
  ChevronRight,
  Github,
  Image as ImageIcon,
  Maximize2,
  X,
} from "lucide-react";
import type { PetProject } from "@/shared/config/types";
import "./PetCoverflow.scss";

type PetCoverflowProps = {
  items: PetProject[];
};

const SWIPE_THRESHOLD = 40;

const getOffset = (index: number, active: number, total: number) => {
  let offset = index - active;
  const half = Math.floor(total / 2);

  if (offset > half) offset -= total;
  if (offset < -half) offset += total;

  return offset;
};

const PetCoverflow = ({ items }: PetCoverflowProps) => {
  const [active, setActive] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [viewer, setViewer] = useState<number | null>(null);

  const stageStartX = useRef<number | null>(null);
  const viewerStartX = useRef<number | null>(null);
  const swiped = useRef(false);

  const total = items.length;
  const activeImages = items[active].images;

  const select = (index: number) => {
    setActive(index);
    setHovered(false);
  };

  const move = (step: number) => {
    setActive((current) => (current + step + total) % total);
    setHovered(false);
  };

  const openViewer = () => {
    if (activeImages.length > 0) setViewer(0);
  };

  const stepViewer = (step: number) =>
    setViewer((current) =>
      current === null
        ? current
        : (current + step + activeImages.length) % activeImages.length
    );

  const handleCardClick = (index: number, isActive: boolean) => {
    if (swiped.current) {
      swiped.current = false;
      return;
    }
    if (isActive) openViewer();
    else select(index);
  };

  const onStageTouchStart = (event: React.TouchEvent) => {
    stageStartX.current = event.touches[0].clientX;
    swiped.current = false;
  };

  const onStageTouchEnd = (event: React.TouchEvent) => {
    if (stageStartX.current === null) return;
    const delta = event.changedTouches[0].clientX - stageStartX.current;
    stageStartX.current = null;
    if (Math.abs(delta) > SWIPE_THRESHOLD) {
      swiped.current = true;
      move(delta < 0 ? 1 : -1);
    }
  };

  const onViewerTouchStart = (event: React.TouchEvent) => {
    viewerStartX.current = event.touches[0].clientX;
  };

  const onViewerTouchEnd = (event: React.TouchEvent) => {
    if (viewerStartX.current === null) return;
    const delta = event.changedTouches[0].clientX - viewerStartX.current;
    viewerStartX.current = null;
    if (Math.abs(delta) > SWIPE_THRESHOLD) stepViewer(delta < 0 ? 1 : -1);
  };

  useEffect(() => {
    if (viewer === null) return;

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setViewer(null);
      if (event.key === "ArrowRight") stepViewer(1);
      if (event.key === "ArrowLeft") stepViewer(-1);
    };

    window.addEventListener("keydown", onKey);
    document.documentElement.classList.add("is-lock");

    return () => {
      window.removeEventListener("keydown", onKey);
      document.documentElement.classList.remove("is-lock");
    };
  }, [viewer]);

  return (
    <div className="coverflow">
      <div
        className="coverflow__stage"
        onTouchStart={onStageTouchStart}
        onTouchEnd={onStageTouchEnd}
      >
        {items.map((item, index) => {
          const offset = getOffset(index, active, total);
          const isActive = offset === 0;
          const abs = Math.abs(offset);
          const isVisible = abs <= 1;
          const hasImages = item.images.length > 0;

          const thumbs = item.images.slice(1, 4);
          const thumbSlots = thumbs.length > 0 ? thumbs : [null, null, null];

          return (
            <motion.article
              key={item.name}
              className={cn("coverflow__card", {
                "coverflow__card--active": isActive,
              })}
              style={{
                zIndex: 20 - abs * 5,
                pointerEvents: isVisible ? "auto" : "none",
              }}
              animate={{
                x: `${offset * 62}%`,
                rotateY: isActive ? 0 : offset > 0 ? -42 : 42,
                scale: isActive ? (hovered ? 1.03 : 1) : abs === 1 ? 0.82 : 0.7,
                opacity: isActive ? 1 : isVisible ? 0.75 : 0,
              }}
              transition={{ type: "spring", stiffness: 260, damping: 30 }}
              onClick={() => handleCardClick(index, isActive)}
              onHoverStart={() => isActive && setHovered(true)}
              onHoverEnd={() => setHovered(false)}
            >
              <motion.div
                className="coverflow__frame"
                animate={{ opacity: hovered ? 0.6 : 1 }}
              >
                {item.images[0] ? (
                  <img
                    src={item.images[0]}
                    alt={`Превью — ${item.name}`}
                    loading="lazy"
                  />
                ) : (
                  <span className="coverflow__placeholder">
                    <span className="coverflow__placeholder-text">
                      {item.name}
                    </span>
                  </span>
                )}

                {isActive && hasImages && (
                  <span className="coverflow__zoom" aria-hidden="true">
                    <Maximize2 size={18} />
                  </span>
                )}
              </motion.div>

              <AnimatePresence>
                {isActive &&
                  hovered &&
                  thumbSlots.map((src, thumbIndex) => (
                    <motion.div
                      key={thumbIndex}
                      className={cn(
                        "coverflow__thumb",
                        `coverflow__thumb--${thumbIndex}`
                      )}
                      initial={{ opacity: 0, scale: 0.5 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.5 }}
                      transition={{ duration: 0.28, delay: thumbIndex * 0.06 }}
                    >
                      {src ? (
                        <img
                          src={src}
                          alt={`${item.name} — скриншот ${thumbIndex + 2}`}
                          loading="lazy"
                        />
                      ) : (
                        <ImageIcon size={20} />
                      )}
                    </motion.div>
                  ))}
              </AnimatePresence>

              <div className="coverflow__meta">
                <h4 className="coverflow__name">{item.name}</h4>
                <p className="coverflow__desc">{item.description}</p>
                <a
                  className="coverflow__github"
                  href={item.github}
                  target="_blank"
                  rel="noreferrer"
                  onClick={(event) => event.stopPropagation()}
                >
                  <Github size={16} />
                  GitHub
                </a>
              </div>
            </motion.article>
          );
        })}
      </div>

      <div className="coverflow__nav">
        <button
          type="button"
          className="coverflow__arrow"
          onClick={() => move(-1)}
          aria-label="Предыдущий проект"
        >
          <ChevronLeft size={20} />
        </button>

        <div className="coverflow__dots">
          {items.map((item, index) => (
            <button
              key={item.name}
              type="button"
              className={cn("coverflow__dot", {
                "coverflow__dot--active": index === active,
              })}
              onClick={() => select(index)}
              aria-label={`Показать проект ${item.name}`}
            />
          ))}
        </div>

        <button
          type="button"
          className="coverflow__arrow"
          onClick={() => move(1)}
          aria-label="Следующий проект"
        >
          <ChevronRight size={20} />
        </button>
      </div>

      {createPortal(
        <AnimatePresence>
          {viewer !== null && (
            <motion.div
              className="coverflow__viewer"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setViewer(null)}
              role="dialog"
              aria-modal="true"
            >
              <button
                type="button"
                className="coverflow__viewer-close"
                onClick={() => setViewer(null)}
                aria-label="Закрыть"
              >
                <X size={22} />
              </button>

              <div className="coverflow__viewer-stage">
                <div
                  className="coverflow__viewer-blur"
                  style={{ backgroundImage: `url("${activeImages[viewer]}")` }}
                  aria-hidden="true"
                />
                <motion.img
                  key={viewer}
                  className="coverflow__viewer-img"
                  src={activeImages[viewer]}
                  alt={`${items[active].name} — фото ${viewer + 1}`}
                  onClick={(event) => event.stopPropagation()}
                  onTouchStart={onViewerTouchStart}
                  onTouchEnd={onViewerTouchEnd}
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.2 }}
                />
              </div>

              {activeImages.length > 1 && (
                <div
                  className="coverflow__viewer-controls"
                  onClick={(event) => event.stopPropagation()}
                >
                  <button
                    type="button"
                    className="coverflow__viewer-arrow"
                    onClick={() => stepViewer(-1)}
                    aria-label="Предыдущее фото"
                  >
                    <ChevronLeft size={24} />
                  </button>

                  <span className="coverflow__viewer-count">
                    {viewer + 1} / {activeImages.length}
                  </span>

                  <button
                    type="button"
                    className="coverflow__viewer-arrow"
                    onClick={() => stepViewer(1)}
                    aria-label="Следующее фото"
                  >
                    <ChevronRight size={24} />
                  </button>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>,
        document.body
      )}
    </div>
  );
};

export default PetCoverflow;
