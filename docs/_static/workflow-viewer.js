document.addEventListener("DOMContentLoaded", () => {
  const diagram = document.querySelector("#workflow-overview svg.workflow-topology");
  if (!diagram) return;

  const viewport = diagram.parentElement;
  viewport.classList.add("workflow-viewport");
  viewport.setAttribute("aria-label", "Workflow diagram. Use arrow keys to pan.");

  const toolbar = document.createElement("div");
  toolbar.className = "workflow-toolbar";
  toolbar.setAttribute("role", "group");
  toolbar.setAttribute("aria-label", "Workflow diagram controls");
  viewport.before(toolbar);

  let zoom = 1;
  function button(label, title, action) {
    const control = document.createElement("button");
    control.type = "button";
    control.textContent = label;
    control.setAttribute("aria-label", title);
    control.title = title;
    control.addEventListener("click", action);
    toolbar.append(control);
    return control;
  }

  const minus = button("−", "Zoom out", () => resize(zoom / 1.25));
  const plus = button("+", "Zoom in", () => resize(zoom * 1.25));
  button("Fit", "Fit the complete workflow in the viewer", () => resize(1, false));
  const level = document.createElement("output");
  level.setAttribute("aria-live", "polite");
  toolbar.append(level);

  function resize(next, center = true) {
    const oldWidth = diagram.getBoundingClientRect().width;
    const oldHeight = diagram.getBoundingClientRect().height;
    const x = (viewport.scrollLeft + viewport.clientWidth / 2) / oldWidth;
    const y = (viewport.scrollTop + viewport.clientHeight / 2) / oldHeight;
    zoom = Math.max(0.5, Math.min(4, next));
    const {width, height} = diagram.viewBox.baseVal;
    const fitHeight = Math.min(window.innerHeight * 0.68, 820);
    const fitWidth = Math.min(viewport.clientWidth, fitHeight * width / height);
    diagram.style.width = `${fitWidth * zoom}px`;
    diagram.style.marginInline = fitWidth * zoom <= viewport.clientWidth ? "auto" : "0";
    const bounds = diagram.getBoundingClientRect();
    viewport.scrollTo(
      center ? x * bounds.width - viewport.clientWidth / 2 : 0,
      center ? y * bounds.height - viewport.clientHeight / 2 : 0,
    );
    level.textContent = `${Math.round(zoom * 100)}%`;
    minus.disabled = zoom === 0.5;
    plus.disabled = zoom === 4;
  }

  let drag;
  viewport.addEventListener("pointerdown", event => {
    if (!event.isPrimary || event.button !== 0) return;
    drag = {id: event.pointerId, x: event.clientX + viewport.scrollLeft,
            y: event.clientY + viewport.scrollTop};
    viewport.setPointerCapture(event.pointerId);
    viewport.classList.add("is-dragging");
  });
  viewport.addEventListener("pointermove", event => {
    if (drag?.id !== event.pointerId) return;
    viewport.scrollTo(drag.x - event.clientX, drag.y - event.clientY);
  });
  viewport.addEventListener("lostpointercapture", () => {
    drag = undefined;
    viewport.classList.remove("is-dragging");
  });
  window.addEventListener("resize", () => resize(zoom, false));
  resize(1, false);
});
