import * as React from "react";
import { createRoot } from "react-dom/client";
import { Toaster } from "../components/toast";
import { TooltipProvider } from "../components/tooltip";
import { BerthsScreen } from "../examples/berths";
import { BookingScreen } from "../examples/booking";
import { InvoicesScreen } from "../examples/invoices";
import { LandingScreen } from "../examples/landing";
import { LettersScreen } from "../examples/letters";
import { useRoute } from "../examples/router";
import { SettingsScreen } from "../examples/settings";
import { SignInScreen } from "../examples/sign-in";
import { TodayScreen } from "../examples/today";
import { Gallery } from "./gallery";
import "./gallery.css";

const screens: Record<string, [React.ComponentType, string]> = {
  "/examples/landing": [LandingScreen, "Quayside"],
  "/examples/sign-in": [SignInScreen, "Sign in"],
  "/examples/today": [TodayScreen, "Today"],
  "/examples/berths": [BerthsScreen, "Berths"],
  "/examples/booking": [BookingScreen, "New booking"],
  "/examples/invoices": [InvoicesScreen, "Invoices"],
  "/examples/letters": [LettersScreen, "Letters"],
  "/examples/settings": [SettingsScreen, "Settings"],
};

function App() {
  const { path } = useRoute();
  const [Screen, title] = screens[path] ?? [Gallery, "Gallery"];
  const first = React.useRef(true);
  React.useEffect(() => {
    document.title = `${title} · UI/UX specialist`;
    if (first.current) { first.current = false; return; }
    // A new page starts at the top, with focus on its heading so screen readers announce it.
    window.scrollTo(0, 0);
    const heading = document.querySelector<HTMLElement>("h1");
    if (heading) { heading.tabIndex = -1; heading.style.outline = "none"; heading.focus(); }
  }, [path, title]);
  return <Screen key={path} />;
}

createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <TooltipProvider>
      <App />
      <Toaster />
    </TooltipProvider>
  </React.StrictMode>,
);
