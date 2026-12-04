import { useState } from "react";
import TabBar, { type Tab } from "./components/TabBar";
import Home from "./screens/Home";
import Library from "./screens/Library";
import Settings from "./screens/Settings";

export default function App() {
  const [tab, setTab] = useState<Tab>("home");

  return (
    <div className="app">
      <main className="screen">
        {tab === "home" && <Home />}
        {tab === "library" && <Library />}
        {tab === "settings" && <Settings />}
      </main>
      <TabBar current={tab} onChange={setTab} />
    </div>
  );
}
