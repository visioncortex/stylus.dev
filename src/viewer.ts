import "@visioncortex/xsvg-viewer/interactive";
import { findProject, projectFile } from "./projects";
import "./project-pages.css";

const stage = document.getElementById("stage")!;
const id = new URLSearchParams(location.search).get("file");
const project = findProject(id);

if (id && project) {
  document.title = `${project.title} · Stylus project viewer`;
  document.getElementById("title")!.textContent = project.title;
  document.getElementById("guide")!.setAttribute("href", project.guide);
  const download = document.getElementById("download")!;
  download.setAttribute("href", projectFile(id));
  download.hidden = false;

  const view = document.createElement("xsvg-view-interactive");
  view.setAttribute("src", projectFile(id));
  view.setAttribute("inspector", "");
  stage.append(view);
} else {
  stage.append(Object.assign(document.createElement("p"), { className: "stage-note", textContent: "No such project." }));
}
