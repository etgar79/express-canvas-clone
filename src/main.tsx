import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./assets/fonts/heebo.css";
import "@fontsource-variable/frank-ruhl-libre/wght.css";
import "./index.css";
import { restoreMotion } from "./lib/motion";

restoreMotion();

createRoot(document.getElementById("root")!).render(<App />);
