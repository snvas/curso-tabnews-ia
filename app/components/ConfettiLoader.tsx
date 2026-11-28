"use client";

import dynamic from "next/dynamic";

const Confetti = dynamic(() => import("./Confetti"), { ssr: false });

export default function ConfettiLoader() {
  return <Confetti />;
}
