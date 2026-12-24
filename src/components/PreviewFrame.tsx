import { useState } from "react";

interface PreviewFrameProps {
  title?: string;
  domain?: string;
  image: string;
  alt?: string;
  eager?: boolean;
}

/** A browser-window mockup that frames a project screenshot. */
export function PreviewFrame({
  title,
  domain,
  image,
  alt = "",
  eager = false,
}: PreviewFrameProps) {
  const [status, setStatus] = useState<"loading" | "loaded" | "error">("loading");

  return (
    <div className="preview-frame">
      <div className="preview-toolbar" aria-hidden="true">
        <span className="preview-dots">
          <i />
          <i />
          <i />
        </span>
        <span className={domain ? "preview-address" : "preview-title"}>
          {domain ?? title}
        </span>
      </div>
      <div className={`preview-screen preview-screen--${status}`}>
        {status !== "error" && (
          <img
            src={image}
            alt={alt}
            loading={eager ? "eager" : "lazy"}
            decoding="async"
            onLoad={() => setStatus("loaded")}
            onError={() => setStatus("error")}
          />
        )}
        {status === "error" && (
          <div
            className="preview-fallback"
            role="img"
            aria-label={alt || "Preview unavailable"}
          >
            <span className="preview-fallback-icon" aria-hidden="true">
              <svg
                viewBox="0 0 20 20"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <rect x="2.5" y="4" width="15" height="12" rx="2" />
                <path d="M2.5 8h15M6 6h.01M8.5 6h.01" />
              </svg>
            </span>
            <span>Preview unavailable</span>
            {domain && <small>{domain}</small>}
          </div>
        )}
      </div>
    </div>
  );
}
