import React from "react";
import { createRoot } from "react-dom/client";
import { AISearchInput } from "./AISearchInput";

// Mount into Shadow DOM to avoid CSS conflicts
export function render(
  el: HTMLElement,
  options: {
    projectId: string;
    apiKey: string;
    readUrl?: string;
    placeholder?: string;
    position?: "default" | "top-right";
    className?: string;
  }
) {
  const host = el.attachShadow ? el.attachShadow({ mode: "open" }) : el;
  const mount = document.createElement("div");
  host.appendChild(mount);

  const root = createRoot(mount);
  root.render(
    <AISearchInput
      projectId={options.projectId}
      apiKey={options.apiKey}
      readUrl={options.readUrl}
      placeholder={options.placeholder}
      position={options.position}
      className={options.className}
    />
  );
}

// expose global
(window as any).OramaWidget = { render };
