interface SearchItem {
  type: "文章" | "收藏";
  title: string;
  description: string;
  url: string;
  category: string;
  tags: string[];
  text: string;
}

type IndexedItem = SearchItem & { haystack: string };

const escapeHtml = (value: string) =>
  value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");

export function initSearch() {
  const dialog = document.querySelector<HTMLDialogElement>("#search-dialog");
  const input = document.querySelector<HTMLInputElement>("#search-input");
  const results = document.querySelector<HTMLDivElement>("#search-results");
  const count = document.querySelector<HTMLSpanElement>("#search-count");

  if (!dialog || !input || !results) {
    return;
  }

  let items: IndexedItem[] = [];
  let current: IndexedItem[] = [];
  let active = 0;
  let loaded = false;
  let loading: Promise<void> | null = null;
  let timer: number | undefined;

  const loadIndex = async () => {
    if (loaded) {
      return;
    }
    loading ??= (async () => {
      try {
        const response = await fetch("/search.json");
        const data = (await response.json()) as SearchItem[];
        items = data.map((item) => {
          const indexed = item as IndexedItem;
          indexed.haystack =
            `${item.title} ${item.description} ${item.category} ${item.tags.join(" ")} ${item.text}`.toLowerCase();
          return indexed;
        });
      } catch {
        items = [];
      }
      loaded = true;
    })();
    await loading;
  };

  const render = (query = "") => {
    const keyword = query.trim().toLowerCase();
    const matches = keyword
      ? items.filter((item) => item.haystack.includes(keyword))
      : items.slice(0, 8);

    current = matches.slice(0, 24);
    active = 0;

    if (count) {
      count.textContent = keyword ? `${matches.length} 条结果` : `${items.length} 条内容`;
    }

    if (current.length === 0) {
      results.innerHTML = `
        <div class="px-4 py-12 text-center">
          <p class="text-sm font-medium text-foreground">没有找到相关内容</p>
          <p class="mt-1 text-xs text-muted">换一个关键词，或去<a href="/archive" class="text-accent hover:underline">归档</a>里翻翻。</p>
        </div>`;
      return;
    }

    results.innerHTML = current
      .map(
        (item, index) => `
        <a
          href="${item.url}"
          data-index="${index}"
          class="search-result flex items-start gap-3 rounded-sm px-3 py-3 transition ${
            index === 0 ? "bg-surface" : "hover:bg-surface/70"
          }"
        >
          <span class="mt-0.5 shrink-0 rounded border border-border bg-background px-1.5 py-0.5 font-mono text-[10px] text-subtle">${item.type}</span>
          <span class="min-w-0 flex-1">
            <span class="block truncate text-sm font-medium text-foreground">${escapeHtml(item.title)}</span>
            <span class="mt-0.5 block truncate text-xs text-muted">${escapeHtml(item.description)}</span>
            <span class="mt-1.5 flex flex-wrap gap-1.5 font-mono text-[10px] text-subtle">
              <span>${escapeHtml(item.category)}</span>
              ${item.tags
                .slice(0, 3)
                .map(
                  (tag) =>
                    `<span class="before:mr-1.5 before:content-['·']">${escapeHtml(tag)}</span>`,
                )
                .join("")}
            </span>
          </span>
          <svg class="mt-1 size-4 shrink-0 text-subtle" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true">
            <path d="M7 17 17 7M9 7h8v8"></path>
          </svg>
        </a>`,
      )
      .join("");
  };

  const setActive = (next: number) => {
    if (current.length === 0) {
      return;
    }
    active = (next + current.length) % current.length;
    const elements = results.querySelectorAll<HTMLAnchorElement>(".search-result");
    for (const [index, element] of [...elements].entries()) {
      element.classList.toggle("bg-surface", index === active);
      if (index === active) {
        element.scrollIntoView({ block: "nearest" });
      }
    }
  };

  const open = async () => {
    dialog.showModal();
    await loadIndex();
    render(input.value);
    input.focus();
  };

  for (const button of document.querySelectorAll("[data-search-open]")) {
    button.addEventListener("click", open);
  }

  for (const button of document.querySelectorAll("[data-search-close]")) {
    button.addEventListener("click", () => dialog.close());
  }

  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) {
      dialog.close();
    }
  });

  dialog.addEventListener("close", () => {
    input.value = "";
    window.clearTimeout(timer);
  });

  input.addEventListener("input", () => {
    window.clearTimeout(timer);
    timer = window.setTimeout(() => render(input.value), 90);
  });

  results.addEventListener("mousemove", (event) => {
    const target = (event.target as HTMLElement).closest<HTMLAnchorElement>(".search-result");
    if (!target) {
      return;
    }
    const index = Number(target.dataset.index ?? 0);
    if (index !== active) {
      setActive(index);
    }
  });

  document.addEventListener("keydown", (event) => {
    const target = event.target as HTMLElement | null;
    const typing =
      target instanceof HTMLInputElement ||
      target instanceof HTMLTextAreaElement ||
      target?.isContentEditable === true;

    if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
      event.preventDefault();
      if (dialog.open) {
        dialog.close();
      } else {
        void open();
      }
      return;
    }

    if (event.key === "/" && !typing && !dialog.open) {
      event.preventDefault();
      void open();
      return;
    }

    if (!dialog.open) {
      return;
    }

    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActive(active + 1);
    }

    if (event.key === "ArrowUp") {
      event.preventDefault();
      setActive(active - 1);
    }

    if (event.key === "Enter") {
      const item = current[active];
      if (item) {
        event.preventDefault();
        window.location.href = item.url;
      }
    }
  });
}
