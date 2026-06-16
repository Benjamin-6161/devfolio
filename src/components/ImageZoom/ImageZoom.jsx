/*
 * ImageZoom.jsx
 * ──────────────────────────────────────────────────────────────
 * Wrap any <img> with <ImageZoom> to make it expand to a
 * fullscreen lightbox when clicked.
 *
 * Usage:
 *   import ImageZoom from "../../components/ImageZoom/ImageZoom.jsx";
 *
 *   <ImageZoom>
 *     <img src={screenshot1} alt="App screenshot" className="pd-img" />
 *   </ImageZoom>
 *
 * The child <img> renders exactly as-is in its normal position.
 * Clicking it opens a fullscreen overlay showing the same image.
 * Dismiss by: clicking the overlay, clicking ✕, or pressing Escape.
 * ──────────────────────────────────────────────────────────────
 */

import { useState, useEffect, cloneElement } from "react";
import "./ImageZoom.css";

function ImageZoom({ children }) {
  const [open, setOpen] = useState(false);

  // Close on Escape key
  useEffect(() => {
    if (!open) return;
    const handler = (e) => { if (e.key === "Escape") setOpen(false); };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [open]);

  // Prevent background scroll while overlay is open
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  // Clone the child element, injecting the trigger styles + onClick
  const trigger = cloneElement(children, {
    className: `${children.props.className ?? ""} iz-trigger`.trim(),
    onClick: (e) => {
      e.stopPropagation();
      setOpen(true);
      // Also call any existing onClick the child had
      children.props.onClick?.(e);
    },
  });

  return (
    <>
      {/* Render the image in-place, now with a pointer cursor */}
      {trigger}

      {/* Fullscreen overlay — only mounted when open */}
      {open && (
        <div
          className="iz-overlay"
          onClick={() => setOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Image fullscreen view"
        >
          {/* Close button */}
          <button
            className="iz-close"
            onClick={() => setOpen(false)}
            aria-label="Close fullscreen image"
          >
            ✕
          </button>

          {/* Zoomed image — stopPropagation so clicking the img itself
              doesn't close the overlay */}
          <img
            className="iz-zoomed"
            src={children.props.src}
            alt={children.props.alt ?? ""}
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </>
  );
}

export default ImageZoom;
