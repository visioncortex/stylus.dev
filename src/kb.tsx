import { StrictMode, type ReactNode } from "react";
import { createRoot } from "react-dom/client";
import Footer from "./components/Footer";
import Nav from "./components/Nav";
import "./index.css";
import "./kb.css";

// Knowledge base pages arrive fully rendered (src/kb/render.tsx); only the
// nav and footer need React. They are rendered afresh rather than hydrated,
// since the server cannot know the visitor's platform or theme.
function mount(id: string, node: ReactNode) {
  const el = document.getElementById(id);
  if (el) createRoot(el).render(<StrictMode>{node}</StrictMode>);
}

mount("kb-nav", <Nav />);
mount("kb-footer", <Footer />);

// The sidebar scrolls on its own; start it with this page's link in view.
const side = document.querySelector<HTMLElement>(".kb-side");
const here = side?.querySelector<HTMLElement>('li a[aria-current="page"]');
if (side && here) {
  const below = here.getBoundingClientRect().bottom - side.getBoundingClientRect().bottom;
  if (below > 0) side.scrollTop = below + side.clientHeight / 2;
}
