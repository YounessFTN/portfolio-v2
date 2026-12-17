"use client";

import { useEffect, useState } from "react";
import { Icon, useTheme } from "@once-ui-system/core";

export const HeroThemeButton = ({ className }: { className?: string }) => {
  const { theme, setTheme } = useTheme();
  const [current, setCurrent] = useState("light");

  useEffect(() => {
    setCurrent(document.documentElement.getAttribute("data-theme") || "light");
  }, [theme]);

  const next = current === "dark" ? "light" : "dark";

  return (
    <button
      type="button"
      className={className}
      onClick={() => setTheme(next)}
      aria-label={next === "dark" ? "Passer en mode sombre" : "Passer en mode clair"}
    >
      <Icon name={current === "dark" ? "light" : "dark"} size="s" />
    </button>
  );
};
