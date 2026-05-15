import { useEffect, useRef, useState } from "react";

const InteractiveLightCursor = () => {
  const sunRef = useRef(null);
  const glowRef = useRef(null);
  const [touchBursts, setTouchBursts] = useState([]);
  const isCoarsePointer = useRef(false);

  useEffect(() => {
    const coarseQuery = window.matchMedia("(pointer: coarse)");
    isCoarsePointer.current = coarseQuery.matches;

    const handlePointerModeChange = (event) => {
      isCoarsePointer.current = event.matches;
    };

    if (coarseQuery.addEventListener) {
      coarseQuery.addEventListener("change", handlePointerModeChange);
    } else {
      coarseQuery.addListener(handlePointerModeChange);
    }

    return () => {
      if (coarseQuery.removeEventListener) {
        coarseQuery.removeEventListener("change", handlePointerModeChange);
      } else {
        coarseQuery.removeListener(handlePointerModeChange);
      }
    };
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    const body = document.body;

    if (!isCoarsePointer.current) {
      root.classList.add("sun-cursor-active");
      body.classList.add("sun-cursor-active");
    }

    const moveSun = (x, y) => {
      if (sunRef.current) {
        sunRef.current.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      }
      if (glowRef.current) {
        glowRef.current.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      }
    };

    const handlePointerMove = (event) => {
      if (isCoarsePointer.current) return;
      moveSun(event.clientX, event.clientY);
    };

    const handlePointerDown = (event) => {
      if (!isCoarsePointer.current && event.pointerType !== "touch") return;

      const id = Date.now() + Math.random();
      setTouchBursts((prev) => [
        ...prev,
        { id, x: event.clientX, y: event.clientY },
      ]);

      window.setTimeout(() => {
        setTouchBursts((prev) => prev.filter((burst) => burst.id !== id));
      }, 700);
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("pointerdown", handlePointerDown, { passive: true });

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerdown", handlePointerDown);
      root.classList.remove("sun-cursor-active");
      body.classList.remove("sun-cursor-active");
    };
  }, []);

  return (
    <>
      <div ref={glowRef} className="sun-cursor-glow" />
      <div ref={sunRef} className="sun-cursor" />

      <div className="touch-light-layer">
        {touchBursts.map((burst) => (
          <span
            key={burst.id}
            className="touch-light-burst"
            style={{ left: `${burst.x}px`, top: `${burst.y}px` }}
          />
        ))}
      </div>
    </>
  );
};

export default InteractiveLightCursor;
