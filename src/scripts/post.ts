const copyText = async (text: string) => {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return false;
  }
};

/** 顶部阅读进度条，滚动时用 rAF 合并更新。 */
export function initReadingProgress() {
  const progress = document.querySelector<HTMLElement>("#reading-progress");

  if (!progress) {
    return;
  }

  let ticking = false;

  const update = () => {
    const height = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = height > 0 ? Math.min(1, Math.max(0, window.scrollY / height)) : 0;
    progress.style.width = `${ratio * 100}%`;
    ticking = false;
  };

  const schedule = () => {
    if (ticking) {
      return;
    }
    ticking = true;
    requestAnimationFrame(update);
  };

  window.addEventListener("scroll", schedule, { passive: true });
  window.addEventListener("resize", schedule);
  update();
}

/** 复制链接 + 代码块复制按钮。 */
export function initCopyButtons() {
  for (const button of document.querySelectorAll<HTMLButtonElement>("[data-copy-link]")) {
    button.addEventListener("click", async () => {
      const label = button.querySelector<HTMLElement>("[data-copy-label]");
      const copied = await copyText(window.location.href);
      if (label) {
        label.textContent = copied ? "已复制" : "复制失败";
      }
      window.setTimeout(() => {
        if (label) {
          label.textContent = "复制链接";
        }
      }, 1800);
    });
  }

  for (const pre of document.querySelectorAll<HTMLPreElement>(".prose pre")) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "code-copy";
    button.textContent = "复制";

    button.addEventListener("click", async () => {
      const code = pre.querySelector("code")?.textContent ?? "";
      const copied = await copyText(code);
      button.textContent = copied ? "已复制" : "复制失败";
      window.setTimeout(() => {
        button.textContent = "复制";
      }, 1600);
    });

    pre.appendChild(button);
  }
}
