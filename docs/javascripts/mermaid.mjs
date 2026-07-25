import mermaid from "https://cdn.jsdelivr.net/npm/mermaid@11/dist/mermaid.esm.min.mjs";

mermaid.initialize({
  startOnLoad: false,
  securityLevel: "strict",
  theme: "neutral",
});

document$.subscribe(() => {
  mermaid.run({
    nodes: document.querySelectorAll(".mermaid"),
  });
});

