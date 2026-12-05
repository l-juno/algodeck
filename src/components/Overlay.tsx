import type { ReactNode } from "react";

/**
 * A full-screen page pushed over the tabs. The screen underneath stays mounted,
 * so the Library keeps its scroll position and search while you look at a problem.
 */
export default function Overlay({
  backLabel,
  onBack,
  action,
  children,
}: {
  backLabel: string;
  onBack: () => void;
  action?: ReactNode;
  children: ReactNode;
}) {
  return (
    <div className="overlay">
      <header className="overlay-top">
        <button className="link back" onClick={onBack}>
          ‹ {backLabel}
        </button>
        {action}
      </header>
      <section>{children}</section>
    </div>
  );
}
