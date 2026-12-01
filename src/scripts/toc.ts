/** 文章目录：滚动时高亮当前章节。 */
export function initTableOfContents() {
  const links = [...document.querySelectorAll<HTMLAnchorElement>("[data-toc-link]")];

  if (links.length === 0) {
    return;
  }

  const headings = links
    .map((link) => {
      const id = link.dataset.tocLink ?? "";
      return id ? document.querySelector<HTMLElement>(`#${CSS.escape(id)}`) : null;
    })
    .filter((heading): heading is HTMLElement => heading !== null);

  const setActive = (id: string) => {
    for (const link of links) {
      const isActive = link.dataset.tocLink === id;
      link.classList.toggle("toc-active", isActive);
      if (isActive) {
        link.setAttribute("aria-current", "true");
      } else {
        link.removeAttribute("aria-current");
      }
    }
  };

  const observer = new IntersectionObserver(
    (entries) => {
      const visible = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);

      if (visible[0]) {
        setActive(visible[0].target.id);
      }
    },
    { rootMargin: "-96px 0px -68% 0px", threshold: [0, 1] },
  );

  for (const heading of headings) {
    observer.observe(heading);
  }
}
