const STORAGE_KEY = "theme";

function syncLabel(button: HTMLButtonElement, dark: boolean) {
  button.setAttribute("aria-label", dark ? "切换到浅色模式" : "切换到深色模式");
}

/** 主题切换按钮：所有页面共用一份逻辑。 */
export function initThemeToggle() {
  const dark = document.documentElement.classList.contains("dark");

  for (const button of document.querySelectorAll<HTMLButtonElement>("[data-theme-toggle]")) {
    syncLabel(button, dark);

    button.addEventListener("click", () => {
      const nextDark = document.documentElement.classList.toggle("dark");

      try {
        localStorage.setItem(STORAGE_KEY, nextDark ? "dark" : "light");
      } catch {
        // 隐私模式下 localStorage 可能不可用
      }

      syncLabel(button, nextDark);
    });
  }
}
