import { createRoot } from "react-dom/client";
import { createThemeStore, START_THEME_KEY } from "@/lib/theme-store";
import { StartPage } from "./start-page";

declare const APP_VERSION: string;

const theme = createThemeStore(document.documentElement, {
  key: START_THEME_KEY,
});
createRoot(document.getElementById("root") as HTMLElement).render(
  <StartPage version={APP_VERSION} theme={theme} />,
);
