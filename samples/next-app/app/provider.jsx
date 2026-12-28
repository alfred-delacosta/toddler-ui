"use client";

import { useEffect } from "react";
import "toddler-ui/css";

export function ToddlerProvider({ children }) {
  useEffect(() => {
    import("toddler-ui");
  }, []);
  return children;
}
