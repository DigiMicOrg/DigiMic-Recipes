document.addEventListener("DOMContentLoaded", () => {
  for (const image of document.querySelectorAll('main img[src^="_images/"]')) {
    if (image.closest("a")) continue;

    const link = document.createElement("a");
    link.href = image.src;
    link.target = "_blank";
    link.rel = "noopener";
    link.title = "Open full-size image in a new tab";
    link.setAttribute("aria-label", image.alt
      ? `Open full-size image: ${image.alt}`
      : "Open full-size figure in a new tab");
    image.style.cursor = "zoom-in";
    image.before(link);
    link.append(image);
  }
});
