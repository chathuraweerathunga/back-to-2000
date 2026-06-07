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

chrome.runtime.onInstalled.addListener(() => {
  chrome.storage.sync.get(DEFAULTS, (result) => {
    const patch = {};
    for (const [key, value] of Object.entries(DEFAULTS)) {
      if (result[key] === undefined) patch[key] = value;
    }
    if (Object.keys(patch).length) {
      chrome.storage.sync.set(patch);
    }
  });

  chrome.storage.local.get({ visitorCount: 42 }, (result) => {
    if (result.visitorCount === undefined) {
      chrome.storage.local.set({ visitorCount: 42 });
    }
  });
});
