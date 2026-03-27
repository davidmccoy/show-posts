// Core logic: auto-click the "Show N posts" button on Twitter/X home timeline
(function () {
  "use strict";

  const BUTTON_SELECTOR =
    'div[data-testid="cellInnerDiv"] button[type="button"]';
  const SHOW_POSTS_PATTERN = /^Show \d+ posts?$/;
  const SCROLL_THRESHOLD = 100;

  function findAndClickShowPosts() {
    if (window.scrollY > SCROLL_THRESHOLD) return;

    const buttons = document.querySelectorAll(BUTTON_SELECTOR);
    for (const button of buttons) {
      const span = button.querySelector("span");
      if (span && SHOW_POSTS_PATTERN.test(span.textContent.trim())) {
        console.log("[Show Posts] Clicked: %s", span.textContent.trim());
        button.click();
        return;
      }
    }
  }

  // Try immediately in case the button is already present
  findAndClickShowPosts();

  // Watch for the button to appear
  const observer = new MutationObserver(() => {
    findAndClickShowPosts();
  });

  observer.observe(document.body, {
    childList: true,
    subtree: true,
  });
})();
