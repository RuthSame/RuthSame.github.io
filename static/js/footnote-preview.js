(() => {
  "use strict";

  let preview = null;
  let trigger = null;
  let nextId = 0;
  let closeTimer = null;

  const isTouch = () => window.matchMedia("(hover: none)").matches;

  function closePreview() {
    window.clearTimeout(closeTimer);
    if (preview) preview.remove();
    if (trigger) trigger.removeAttribute("aria-describedby");
    preview = null;
    trigger = null;
  }

  function scheduleClose() {
    window.clearTimeout(closeTimer);
    closeTimer = window.setTimeout(closePreview, 140);
  }

  function getFootnoteLink(node) {
    if (!(node instanceof Element)) return null;
    const link = node.closest("a[href^='#fn:']");
    if (!link) return null;
    const ref = link.closest(".footnote-ref");
    return ref ? link : null;
  }

  function showPreview(link) {
    if (trigger === link && preview) {
      window.clearTimeout(closeTimer);
      return;
    }
    closePreview();

    const id = decodeURIComponent(link.getAttribute("href").slice(1));
    const note = document.getElementById(id);
    if (!note) return;

    const content = note.cloneNode(true);
    content.querySelectorAll(
      ".footnote-backref, a[href^='#fnref:']"
    ).forEach(el => el.remove());

    const box = document.createElement("div");
    box.className = "footnote-preview";
    box.id = "footnote-preview-" + (++nextId);
    box.setAttribute("role", "tooltip");
    box.append(...Array.from(content.childNodes));

    document.body.appendChild(box);
    preview = box;
    trigger = link;
    link.setAttribute("aria-describedby", box.id);

    const rect = link.getBoundingClientRect();
    const margin = 12;
    const width = Math.min(420, window.innerWidth - margin * 2);
    box.style.width = width + "px";

    // Measure after attaching, then keep the preview inside the viewport.
    const boxRect = box.getBoundingClientRect();
    let left = rect.left + rect.width / 2 - boxRect.width / 2;
    left = Math.max(margin, Math.min(left, window.innerWidth - boxRect.width - margin));

    let top = rect.top - boxRect.height - 10;
    if (top < margin) top = rect.bottom + 10;
    top = Math.max(margin, Math.min(top, window.innerHeight - boxRect.height - margin));

    box.style.left = left + "px";
    box.style.top = top + "px";

    box.addEventListener("pointerenter", () => window.clearTimeout(closeTimer));
    box.addEventListener("pointerleave", scheduleClose);
  }

  document.addEventListener("pointerover", event => {
    if (event.pointerType === "touch") return;
    const link = getFootnoteLink(event.target);
    if (link) showPreview(link);
  });

  document.addEventListener("pointerout", event => {
    const link = getFootnoteLink(event.target);
    if (!link) return;
    if (event.relatedTarget && preview?.contains(event.relatedTarget)) return;
    scheduleClose();
  });

  document.addEventListener("focusin", event => {
    const link = getFootnoteLink(event.target);
    if (link) showPreview(link);
  });

  document.addEventListener("focusout", event => {
    if (getFootnoteLink(event.target)) scheduleClose();
  });

  document.addEventListener("click", event => {
    const link = getFootnoteLink(event.target);
    if (link && isTouch()) {
      if (trigger !== link || !preview) {
        event.preventDefault();
        showPreview(link);
        return;
      }
      // Second tap follows the original footnote link.
      closePreview();
      return;
    }
    if (!preview?.contains(event.target)) closePreview();
  });

  document.addEventListener("keydown", event => {
    if (event.key === "Escape") closePreview();
  });

  window.addEventListener("scroll", closePreview, { passive: true });
  window.addEventListener("resize", closePreview);
})();
