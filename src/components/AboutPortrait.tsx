import { useState } from "react";
import aboutCutout from "../assets/about-cutout.webp";

/** Transparent waist-up placeholder. Replace the asset with Annas's actual cutout when available. */
export function AboutPortrait() {
  const [photoFailed, setPhotoFailed] = useState(false);

  return (
    <div className="about-portrait" data-reveal>
      <div className="portrait-card">
        {photoFailed ? (
          <div
            className="portrait-monogram"
            role="img"
            aria-label="Annas Saeed monogram"
          >
            <span className="portrait-monogram-mark" aria-hidden="true">
              {"</>"}
            </span>
            <span className="portrait-monogram-letters" aria-hidden="true">
              AS
            </span>
            <span className="portrait-monogram-line" aria-hidden="true" />
          </div>
        ) : (
          <img
            className="portrait-figure"
            src={aboutCutout}
            alt="Illustrative portrait placeholder for Annas Saeed"
            decoding="async"
            onError={() => setPhotoFailed(true)}
          />
        )}
      </div>
      <span className="portrait-status">
        <i aria-hidden="true" />
        Available for new projects
      </span>
      <span className="portrait-caption">
        Annas Saeed <i aria-hidden="true">/</i> Freelance web developer
      </span>
    </div>
  );
}
