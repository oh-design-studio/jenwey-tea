import React from "react";

interface HeroInteractiveProps {
  children: React.ReactNode;
}

export function HeroInteractive({ children }: HeroInteractiveProps) {
  return <div>{children}</div>;
}
