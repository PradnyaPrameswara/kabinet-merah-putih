let observer: IntersectionObserver | undefined;

export function initHeader(): void {
  observer?.disconnect();
  const header = document.querySelector<HTMLElement>("[data-header]");
  const sentinel = document.querySelector<HTMLElement>("[data-header-sentinel]");

  if (!header || !sentinel) return;

  observer = new IntersectionObserver(([entry]) => {
    header.toggleAttribute("data-overlay", entry?.isIntersecting ?? false);
  });
  observer.observe(sentinel);
}
