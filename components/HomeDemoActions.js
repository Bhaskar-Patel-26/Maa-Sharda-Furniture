"use client";

import { useDemo } from "@/components/DemoContext";
import { IconLock, IconArrowRight } from "@/components/Icons";

export function DemoScopeButton({
  title,
  description,
  label = "See Full Build Scope",
  className = "",
}) {
  const { openDemoModal } = useDemo();
  return (
    <button
      type="button"
      onClick={() => openDemoModal(title, description)}
      className={className}
    >
      <IconLock className="w-4 h-4 shrink-0" />
      <span>{label}</span>
    </button>
  );
}

export function DemoArrowButton({
  title,
  description,
  label = "Explore in Full Version",
  className = "",
}) {
  const { openDemoModal } = useDemo();
  return (
    <button
      type="button"
      onClick={() => openDemoModal(title, description)}
      className={className}
    >
      <span>{label}</span>
      <IconArrowRight className="w-4 h-4 shrink-0" />
    </button>
  );
}
