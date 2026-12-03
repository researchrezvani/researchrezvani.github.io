// Keep each project's notes independently accessible through its native disclosure.
const projects = document.querySelectorAll(".project");
for (const project of projects) {
  project.addEventListener("toggle", () => {
    if (project.open) {
      for (const other of projects) {
        if (other !== project) other.open = false;
      }
    }
  });
}
