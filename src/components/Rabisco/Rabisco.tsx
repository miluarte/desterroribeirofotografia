import "./Rabisco.css";

/** Traço feito à mão que se desenha embaixo do título. */
export default function Rabisco() {
  return (
    <svg className="rabisco" viewBox="0 0 160 16" width={160} height={16} fill="none" aria-hidden="true">
      <path
        pathLength={1}
        d="M4 10C18 2 26 2 34 9s18 5 26-1 18-5 26 1 18 5 26-1 22-5 44 2"
        stroke="currentColor"
        strokeWidth={2}
        strokeLinecap="round"
      />
    </svg>
  );
}
