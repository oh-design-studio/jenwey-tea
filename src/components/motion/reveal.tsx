import React from "react";

interface RevealProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  delay?: number;
  duration?: number;
  yOffset?: number;
  className?: string;
  once?: boolean;
}

export function Reveal({
  children,
  delay: _delay,
  duration: _duration,
  yOffset: _yOffset,
  once: _once,
  className = "",
  ...props
}: RevealProps) {
  void _delay;
  void _duration;
  void _yOffset;
  void _once;

  return (
    <div className={className} {...props}>
      {children}
    </div>
  );
}

interface StaggerContainerProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  staggerChildren?: number;
  delayChildren?: number;
  className?: string;
  once?: boolean;
}

export function StaggerContainer({
  children,
  staggerChildren: _staggerChildren,
  delayChildren: _delayChildren,
  once: _once,
  className = "",
  ...props
}: StaggerContainerProps) {
  void _staggerChildren;
  void _delayChildren;
  void _once;

  return (
    <div className={className} {...props}>
      {children}
    </div>
  );
}

interface StaggerItemProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  className?: string;
}

export function StaggerItem({
  children,
  className = "",
  ...props
}: StaggerItemProps) {
  return (
    <div className={className} {...props}>
      {children}
    </div>
  );
}
