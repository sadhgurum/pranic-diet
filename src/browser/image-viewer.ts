import type { Language } from "../domain/types.ts";

const labels = {
  en: {
    close: "Close image",
    enlarge: "Enlarge image",
    view: "Enlarged image",
    zoomIn: "Zoom in",
    zoomOut: "Zoom out",
  },
  ru: {
    close: "Закрыть изображение",
    enlarge: "Увеличить изображение",
    view: "Увеличенное изображение",
    zoomIn: "Увеличить",
    zoomOut: "Уменьшить",
  },
} satisfies Record<
  Language,
  {
    close: string;
    enlarge: string;
    view: string;
    zoomIn: string;
    zoomOut: string;
  }
>;

const addZoomControls = (
  dialog: HTMLDialogElement,
  frame: HTMLElement,
  language: Language,
): (() => void) => {
  const controls = document.createElement("div");
  controls.className = "image-viewer-controls";
  const out = document.createElement("button");
  const into = document.createElement("button");
  out.type = "button";
  into.type = "button";
  out.textContent = "−";
  into.textContent = "+";
  out.setAttribute("aria-label", labels[language].zoomOut);
  into.setAttribute("aria-label", labels[language].zoomIn);
  controls.append(out, into);
  dialog.append(controls);
  let zoom = 1;
  const update = (): void => {
    frame.style.setProperty("--image-zoom", String(zoom));
    out.disabled = zoom <= 1;
    into.disabled = zoom >= 3;
  };
  const changeZoom = (next: number): void => {
    const ratio = next / zoom;
    const centreX = dialog.scrollLeft + dialog.clientWidth / 2;
    const centreY = dialog.scrollTop + dialog.clientHeight / 2;
    zoom = next;
    update();
    dialog.scrollTo(
      centreX * ratio - dialog.clientWidth / 2,
      centreY * ratio - dialog.clientHeight / 2,
    );
  };
  out.addEventListener("click", () => {
    changeZoom(Math.max(1, zoom - 0.5));
  });
  into.addEventListener("click", () => {
    changeZoom(Math.min(3, zoom + 0.5));
  });
  return () => {
    zoom = 1;
    update();
  };
};

const createViewer = (
  language: Language,
): {
  dialog: HTMLDialogElement;
  enlarged: HTMLImageElement;
  resetZoom: () => void;
} => {
  const dialog = document.createElement("dialog");
  dialog.className = "image-viewer";
  dialog.setAttribute("aria-label", labels[language].view);
  const close = document.createElement("button");
  close.type = "button";
  close.className = "image-viewer-close";
  close.setAttribute("aria-label", labels[language].close);
  close.textContent = "×";
  const frame = document.createElement("div");
  frame.className = "image-viewer-frame";
  const enlarged = document.createElement("img");
  enlarged.alt = "";
  frame.append(enlarged);
  dialog.append(close, frame);
  const resetZoom = addZoomControls(dialog, frame, language);
  document.body.append(dialog);
  close.addEventListener("click", () => {
    dialog.close();
  });
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog || event.target === frame) dialog.close();
  });
  return { dialog, enlarged, resetZoom };
};

export const setUpImageViewer = (language: Language): void => {
  const article = document.querySelector<HTMLElement>("[data-article-images]");
  if (
    article === null ||
    typeof HTMLDialogElement.prototype.showModal !== "function"
  )
    return;
  const images = [
    ...article.querySelectorAll<HTMLImageElement>(".article-photo, .prose img"),
  ].filter((image) => image.closest("a") === null);
  if (images.length === 0) return;
  const { dialog, enlarged, resetZoom } = createViewer(language);
  const title = article.querySelector("h1")?.textContent ?? "";
  for (const image of images) {
    image.classList.add("zoomable");
    image.tabIndex = 0;
    image.setAttribute("role", "button");
    image.setAttribute(
      "aria-label",
      `${labels[language].enlarge}: ${image.alt || title}`,
    );
    const open = (): void => {
      enlarged.src = image.currentSrc || image.src;
      enlarged.alt = image.alt;
      resetZoom();
      dialog.showModal();
      dialog.scrollTo(0, 0);
    };
    image.addEventListener("click", open);
    image.addEventListener("keydown", (event) => {
      if (event.key !== "Enter" && event.key !== " ") return;
      event.preventDefault();
      open();
    });
  }
};
