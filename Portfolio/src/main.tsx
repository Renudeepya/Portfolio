
  import { createRoot } from "react-dom/client";
  import App from "./app/App";
  import "./styles/index.css";
  import favicon from "./assets/apple-touch-icon.png";

// ✅ Dynamically set favicon
const link: HTMLLinkElement | null = document.querySelector("link[rel~='icon']");
if (link) {
  link.href = favicon;
} else {
  const newLink = document.createElement("link");
  newLink.rel = "icon";
  newLink.href = favicon;
  document.head.appendChild(newLink);
}





  createRoot(document.getElementById("root")!).render(<App />);
  