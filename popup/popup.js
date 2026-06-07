const toggle = document.getElementById("toggle");
const statusText = document.getElementById("status-text");
const optionsBox = document.getElementById("options-box");
const visitorCountEl = document.getElementById("visitor-count");

const OPTION_KEYS = {
  "opt-music": "musicEnabled",
  "opt-construction": "constructionEnabled",
  "opt-counter": "hitCounterEnabled",
  "opt-guestbook": "guestbookEnabled",
  "opt-webring": "webringEnabled",
  "opt-badges": "newBadgesEnabled",
  "opt-popup": "popupAdEnabled",
  "opt-sparkle": "sparkleTrailEnabled",
};

const DEFAULTS = {
  enabled: false,
  musicEnabled: false,
  constructionEnabled: true,
  guestbookEnabled: true,
  hitCounterEnabled: true,
  webringEnabled: true,
  newBadgesEnabled: true,
  popupAdEnabled: true,
  sparkleTrailEnabled: true,
};

function formatCount(n) {
  return String(n).padStart(7, "0").replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

function updateUI(settings) {
  const enabled = !!settings.enabled;
  toggle.checked = enabled;
  optionsBox.disabled = !enabled;

  statusText.textContent = enabled
    ? "★ Y2K MODE ACTIVE ★ Reload page if styles look off."
    : "Y2K mode is OFF. Toggle to time-travel!";
  statusText.className = `status-text ${enabled ? "on" : "off"}`;

  for (const [id, key] of Object.entries(OPTION_KEYS)) {
    const el = document.getElementById(id);
    if (el) el.checked = settings[key] !== false;
  }
}

function reloadActiveTab() {
  chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
    if (tabs[0]?.id) chrome.tabs.reload(tabs[0].id);
  });
}

function saveSettings(patch, reload = false) {
  chrome.storage.sync.set(patch, () => {
    chrome.storage.sync.get(DEFAULTS, (result) => {
      updateUI({ ...result, ...patch });
      if (reload) reloadActiveTab();
    });
  });
}

chrome.storage.sync.get(DEFAULTS, (settings) => {
  updateUI(settings);
});

chrome.storage.local.get({ visitorCount: 42 }, (result) => {
  visitorCountEl.textContent = formatCount(result.visitorCount);
});

toggle.addEventListener("change", () => {
  saveSettings({ enabled: toggle.checked }, true);
});

for (const [id, key] of Object.entries(OPTION_KEYS)) {
  document.getElementById(id)?.addEventListener("change", (e) => {
    saveSettings({ [key]: e.target.checked }, true);
  });
}

document.getElementById("reset-ad")?.addEventListener("click", () => {
  chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
    const tab = tabs[0];
    if (!tab?.id) return;
    chrome.tabs.sendMessage(tab.id, { type: "RESET_POPUP_AD" }).catch(() => {});
  });
});
