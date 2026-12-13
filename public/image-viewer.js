// The links still open the original images when dialog support is unavailable.
if (typeof HTMLDialogElement !== "undefined") {
  document.addEventListener("click", (event) => {
    const dialog = event.target.closest("main")?.querySelector(".viewer");
    if (!dialog || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const canvas = dialog.querySelector(".canvas");
    const image = canvas.querySelector("img");
    const control = dialog.querySelector(".zoom-control");
    const source = event.target.closest("[data-zoom]");

    if (source) {
      event.preventDefault();
      image.src = source.querySelector("img").src;
      image.alt = source.dataset.zoom;
      canvas.classList.remove("zoomed");
      control.setAttribute("aria-pressed", "false");
      control.textContent = "Zoom in";
      dialog.showModal();
      return;
    }
    if (!dialog.open) return;
    if (event.target === canvas || event.target === dialog) dialog.close();
    if (event.target === image || event.target === control) {
      const x = event.target === image ? event.offsetX / image.width : .5;
      const y = event.target === image ? event.offsetY / image.height : .5;
      canvas.style.setProperty("--zoom-width", Math.max(image.naturalWidth, image.width * 1.75) + "px");
      const enlarged = canvas.classList.toggle("zoomed");
      control.setAttribute("aria-pressed", String(enlarged));
      control.textContent = enlarged ? "Fit image" : "Zoom in";
      canvas.scrollTo(image.width * x - canvas.clientWidth / 2, image.height * y - canvas.clientHeight / 2);
      if (enlarged) canvas.focus({preventScroll: true});
    }
  });
}
