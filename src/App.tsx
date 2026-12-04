import { useEffect, useState } from "react";
import TabBar, { type Tab } from "./components/TabBar";
import type { QueueItem } from "./lib/deck";
import { requestPersistentStorage } from "./lib/storage";
import Home from "./screens/Home";
import Library from "./screens/Library";
import Review from "./screens/Review";
import Settings from "./screens/Settings";

export default function App() {
  const [tab, setTab] = useState<Tab>("home");
  const [session, setSession] = useState<QueueItem[] | null>(null);

  useEffect(requestPersistentStorage, []);

  if (session) {
    return <Review initialQueue={session} onExit={() => setSession(null)} />;
  }

  return (
    <div className="app">
      <main className="screen">
        {tab === "home" && <Home onStart={setSession} />}
        {tab === "library" && <Library />}
        {tab === "settings" && <Settings />}
      </main>
      <TabBar current={tab} onChange={setTab} />
    </div>
  );
}
