import { useState } from "react";
import {
  HelpText,
  LaunchButton,
  StatusBadge,
  createSdkVersionLabel
} from "@acme/react-widget-sdk";

export default function App() {
  const [launchCount, setLaunchCount] = useState(0);

  return (
    <main className="playground-shell">
      <section className="playground-card">
        <p className="playground-kicker">Consumer app</p>
        <h1>React SDK training playground</h1>
        <p>
          This app acts like a downstream customer. It imports your package the
          same way a real product team would.
        </p>

        <HelpText>
          Use the launch button to simulate opening your widget; the badge
          reflects whether a launch has occurred.
        </HelpText>

        <div className="playground-row">
          <LaunchButton label="Launch chat widget" onLaunch={setLaunchCount} />
          <StatusBadge status={launchCount > 0 ? "success" : "idle"} />
        </div>

        <p className="playground-meta">Launches: {launchCount}</p>
        <p className="playground-meta">{createSdkVersionLabel("0.1.0")}</p>
      </section>
    </main>
  );
}
