import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./styles/index.css";

function ArchivedApp() {
  return (
    <main
      style={{
        minHeight: "100dvh",
        display: "grid",
        placeItems: "center",
        padding: "24px",
        boxSizing: "border-box",
        textAlign: "center",
      }}
    >
      <h1
        style={{
          maxWidth: "700px",
          margin: 0,
          fontFamily: "Georgia, Times New Roman, serif",
          fontSize: "clamp(32px, 8vw, 64px)",
          lineHeight: 1.1,
          fontWeight: 400,
          textWrap: "balance",
        }}
      >
        Thanks for coming here, but Sorry, I had to archive this application...
      </h1>
    </main>
  );
}

const container = document.getElementById("root");

if (container) {
  createRoot(container).render(
    <StrictMode>
      <ArchivedApp />
    </StrictMode>,
  );
}
