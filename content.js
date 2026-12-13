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

function hideShortsinSearchResults() {
  const links = document.querySelectorAll('a[href^="/shorts"]');

  links.forEach((link) => {
    const shelf = link.closest("grid-shelf-view-model");
    if (shelf) {
      shelf.style.display = "none";
    }
  });
}

function hideShortsTabinChannels() {
  const tabs = document.querySelectorAll('yt-tab-shape[tab-title="Shorts"]');

  tabs.forEach((tab) => {
    tab.style.display = "none";
  });
}

function hideShortsBarinChannels() {
  const shelves = document.querySelectorAll("ytd-reel-shelf-renderer");

  shelves.forEach((shelf) => {
    shelf.style.display = "none";
  });
}

function redirectShorts() {
  const path = window.location.pathname;

  if (path.startsWith("/shorts/")) {
    const videoId = path.split("/")[2];
    if (videoId) {
      window.location.replace("https://www.youtube.com/watch?v=" + videoId);
    }
  }
}

function hideAllShorts() {
  redirectShorts();
  hideShortsShelves();
  hideShortsTab();
  hideShortsinSearchResults();
  hideShortsTabinChannels();
  hideShortsBarinChannels();
}

let pending = false;

function scheduleHideAllShorts() {
  if (pending) {
    return;
  }
  pending = true;
  setTimeout(() => {
    pending = false;
    hideAllShorts();
  }, 100);
}


// Run once in the case the page already has Shorts visible when the script is loaded
hideAllShorts();

// Run again whenever YouTube adds or changes elements on the page
const observer = new MutationObserver(() => {
  scheduleHideAllShorts();
});

observer.observe(document.body, { childList: true, subtree: true });