import { renderToString } from "react-dom/server";
import App from "./App";

/** Server entry for scripts/prerender.mjs. The client hydrates this output. */
export const render = () => renderToString(<App />);
