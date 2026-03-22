"use client";

import { useEffect } from "react";

const renderCountRegistry = new Map<string, number>();

export function useRenderCount(label: string) {
  const currentCount = (renderCountRegistry.get(label) ?? 0) + 1;

  useEffect(() => {
    renderCountRegistry.set(label, currentCount);
  });

  return currentCount;
}
