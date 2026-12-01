/**
 * 分类筛选：文章列表与收藏列表共用。
 * 通过 data-filter 按钮切换，按 getCategory 返回的分类决定显隐。
 */
export function initCategoryFilter(
  itemSelector: string,
  getCategory: (element: HTMLElement) => string | undefined,
  emptySelector?: string,
) {
  const buttons = [...document.querySelectorAll<HTMLButtonElement>("[data-filter]")];
  const items = [...document.querySelectorAll<HTMLElement>(itemSelector)];
  const empty = emptySelector ? document.querySelector<HTMLElement>(emptySelector) : null;

  for (const button of buttons) {
    button.addEventListener("click", () => {
      const filter = button.dataset.filter ?? "all";

      for (const item of buttons) {
        item.dataset.active = String(item === button);
      }

      let visible = 0;

      for (const item of items) {
        const show = filter === "all" || getCategory(item) === filter;
        item.classList.toggle("hidden", !show);
        if (show) {
          visible += 1;
        }
      }

      empty?.classList.toggle("hidden", visible > 0);
    });
  }
}
