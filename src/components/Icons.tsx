import type { ServiceIconName } from "../data/projects";

/** Arrow used on buttons and links. `diagonal` renders the "open external" version. */
export function ArrowIcon({ diagonal = false }: { diagonal?: boolean }) {
  return diagonal ? (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path
        d="M4.5 15.5 15.5 4.5M6.5 4.5h9V13.5"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  ) : (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path
        d="M3.5 10h12m-5-5 5 5-5 5"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function BrandMark() {
  return (
    <span className="brand-mark" aria-hidden="true">
      {"</>"}
    </span>
  );
}

export function ServiceIcon({ name }: { name: ServiceIconName }) {
  const paths = {
    code: <path d="m9.5 2-5 8h5l-1 8 7-10h-5l2-6" />,
    edit: (
      <>
        <path d="M4 3.5h9l3 3v10H4z" />
        <path d="M13 3.5v3h3M6.5 13h5M6.5 10h5" />
        <path d="m12.5 15 3.5-3.5" />
      </>
    ),
    shop: (
      <>
        <path d="M4 7h12l-1 11H5L4 7Z" />
        <path d="M7 8V6a3 3 0 0 1 6 0v2" />
      </>
    ),
    design: (
      <>
        <path d="M10 2.5a7.5 7.5 0 1 0 0 15h1.6a1.9 1.9 0 0 0 1.3-3.3 1.5 1.5 0 0 1 1.1-2.6h1a2.6 2.6 0 0 0 2.5-2.7A7.5 7.5 0 0 0 10 2.5Z" />
        <circle cx="6.2" cy="9.2" r=".7" fill="currentColor" stroke="none" />
        <circle cx="8.4" cy="5.9" r=".7" fill="currentColor" stroke="none" />
        <circle cx="12.5" cy="6.2" r=".7" fill="currentColor" stroke="none" />
      </>
    ),
  };

  return (
    <span className="service-icon" aria-hidden="true">
      <svg
        viewBox="0 0 20 20"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {paths[name]}
      </svg>
    </span>
  );
}
