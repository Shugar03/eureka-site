import React from "react";
import { createRoot } from "react-dom/client";
import ChalkboardMathsField from "../components/originkit/ui/chalkflow-geometry-base.tsx";

const target = document.getElementById("chalkflow-geometry");

if (target) {
  let root;
  const mount = () => {
    if (root) return;
    root = createRoot(target);
    root.render(
      <ChalkboardMathsField
        style={{ minWidth: 0, minHeight: 0 }}
      />
    );
  };

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          observer.disconnect();
          mount();
        }
      },
      { rootMargin: "420px 0px" }
    );
    observer.observe(target);
  } else {
    mount();
  }
}
