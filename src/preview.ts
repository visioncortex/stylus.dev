import { createPreview } from "@visioncortex/xsvg-viewer";
import { findProject, projectFile } from "./projects";
import "./project-pages.css";

const stage = document.getElementById("stage")!;
const id = new URLSearchParams(location.search).get("file");
const project = findProject(id);

async function show() {
  if (!id || !project) throw new Error("No such project.");
  document.title = `${project.title} · Stylus`;
  const response = await fetch(projectFile(id));
  if (!response.ok) throw new Error("The project could not be loaded.");
  // In an article the thumbnails leave too little room for the artwork, so
  // they start closed; a button opens them.
  const slides = innerWidth >= 900;
  await createPreview(stage, { hashDeepLink: true, slides }).render(await response.text());
  const drawing = stage.querySelector<SVGSVGElement>(".xsvg-stage > svg");
  if (drawing) frame(drawing);
}

/**
 * Artboards sit side by side in one drawing, and the preview moves its viewBox
 * from one to the next. Keep the drawing the shape of the current artboard, or
 * a tall one shows part of its neighbours on either side.
 */
function frame(drawing: SVGSVGElement) {
  const fit = () => {
    const { width, height } = drawing.viewBox.baseVal;
    if (width && height) drawing.style.setProperty("--ratio", String(width / height));
  };
  fit();
  new MutationObserver(fit).observe(drawing, { attributeFilter: ["viewBox"] });
}

show().catch((error: Error) => {
  stage.replaceChildren(Object.assign(document.createElement("p"), { className: "stage-note", textContent: error.message }));
});
