"use client";

import { useCallback, useEffect, useState } from "react";
import ReactConfetti from "react-confetti";

const RESIZE_DEBOUNCE_MS = 150;
const CONFETTI_FRAME_RATE = 30;

const confettiStyle = {
  pointerEvents: "none",
  position: "fixed",
  inset: 0,
  zIndex: 0,
} as const;

function readViewportSize() {
  if (typeof window === "undefined") {
    return { width: 0, height: 0 };
  }

  return { width: window.innerWidth, height: window.innerHeight };
}

export default function Confetti() {
  const [size, setSize] = useState(readViewportSize);
  const [finished, setFinished] = useState(false);
  const handleComplete = useCallback(() => {
    setFinished(true);
  }, []);

  useEffect(() => {
    let timeoutId = 0;

    const update = () => {
      window.clearTimeout(timeoutId);
      timeoutId = window.setTimeout(() => {
        const next = readViewportSize();
        setSize((current) =>
          current.width === next.width && current.height === next.height
            ? current
            : next,
        );
      }, RESIZE_DEBOUNCE_MS);
    };

    window.addEventListener("resize", update);
    return () => {
      window.clearTimeout(timeoutId);
      window.removeEventListener("resize", update);
    };
  }, []);

  if (finished || size.width === 0 || size.height === 0) {
    return null;
  }

  return (
    <ReactConfetti
      width={size.width}
      height={size.height}
      recycle={false}
      numberOfPieces={250}
      frameRate={CONFETTI_FRAME_RATE}
      onConfettiComplete={handleComplete}
      style={confettiStyle}
    />
  );
}
