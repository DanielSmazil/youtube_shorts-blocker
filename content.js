// Hide every Shorts shelf on the page
function hideShortsShelves() {
  const shelves = document.querySelectorAll("ytd-rich-shelf-renderer[is-shorts]");

  shelves.forEach((shelf) => {
    const section = shelf.closest("ytd-rich-section-renderer");
    if (section) {
      section.style.display = "none";
    }
  });
}

function hideShortsTab() {
  const links = document.querySelectorAll('a[href^="/shorts"], a[title="Shorts"]');

  links.forEach((link) => {
    const entry = link.closest("ytd-mini-guide-entry-renderer, ytd-guide-entry-renderer");
    if (entry) {
      entry.style.display = "none";
    }
  });
}

// Run once in the case the page already has Shorts shelves or a Shorts tab when the script is loaded
hideShortsShelves();
hideShortsTab();

// Run again whenever YouTube adds or changes elements on the page
const observer = new MutationObserver(() => {
  hideShortsShelves();
  hideShortsTab();
});

observer.observe(document.body, { childList: true, subtree: true });