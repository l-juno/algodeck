import { useEffect, useState } from "react";
import TabBar, { type Tab } from "./components/TabBar";
import type { QueueItem } from "./lib/deck";
import { requestPersistentStorage } from "./lib/storage";
import Home from "./screens/Home";
import Library from "./screens/Library";
import ProblemDetail from "./screens/ProblemDetail";
import ProblemEditor from "./screens/ProblemEditor";
import Review from "./screens/Review";
import Settings from "./screens/Settings";

/** Pages pushed on top of the tabs, innermost last. */
export type Page = { kind: "problem"; id: string } | { kind: "edit"; id: string } | { kind: "new" };

export default function App() {
  const [tab, setTab] = useState<Tab>("home");
  const [session, setSession] = useState<QueueItem[] | null>(null);
  const [pages, setPages] = useState<Page[]>([]);

  useEffect(requestPersistentStorage, []);

  if (session) {
    return <Review initialQueue={session} onExit={() => setSession(null)} />;
  }

  const push = (p: Page) => setPages((ps) => [...ps, p]);
  const pop = () => setPages((ps) => ps.slice(0, -1));
  /** Swap the top page, e.g. "Add problem" becomes the new problem's detail page after saving. */
  const replace = (p: Page) => setPages((ps) => [...ps.slice(0, -1), p]);
  const top = pages.at(-1);

  return (
    <div className="app">
      <div className="stage">
        <main className="screen" aria-hidden={top !== undefined}>
          {tab === "home" && <Home onStart={setSession} />}
          {tab === "library" && <Library onOpen={(id) => push({ kind: "problem", id })} onAdd={() => push({ kind: "new" })} />}
          {tab === "settings" && <Settings />}
        </main>
        {top?.kind === "problem" && (
          <ProblemDetail key={top.id} id={top.id} onBack={pop} onEdit={() => push({ kind: "edit", id: top.id })} />
        )}
        {top?.kind === "edit" && (
          <ProblemEditor
            key={`edit:${top.id}`}
            id={top.id}
            backLabel="Cancel"
            onCancel={pop}
            onSaved={pop}
            onDeleted={() => setPages([])}
          />
        )}
        {top?.kind === "new" && (
          <ProblemEditor key="new" backLabel="Cancel" onCancel={pop} onSaved={(id) => replace({ kind: "problem", id })} />
        )}
      </div>
      <TabBar
        current={tab}
        onChange={(t) => {
          setPages([]);
          setTab(t);
        }}
      />
    </div>
  );
}
