const ROOT_CLASS = "back-to-2000-active";
const BANNER_ID = "back-to-2000-banner";
const DEFAULT_SETTINGS = {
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

const GUESTBOOK_SEED = [
  { name: "CoolDude99", msg: "awesome site!!! sign my guestbook back plz" },
  { name: "xX_Skater_Xx", msg: "first visit here. this rocks \m/" },
  { name: "Webmaster", msg: "Welcome 2 my homepage!! Updated 12/31/1999" },
];

let settings = { ...DEFAULT_SETTINGS };
let sparkleHandler = null;
let musicClickHandler = null;
let dialupShown = false;

function getSettings(keys, cb) {
  chrome.storage.sync.get({ ...DEFAULT_SETTINGS, ...keys }, cb);
}

function formatCount(n) {
  return String(n).padStart(7, "0").replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

function mountWhenReady(fn) {
  if (document.body) {
    fn();
  } else {
    document.addEventListener("DOMContentLoaded", fn, { once: true });
  }
}

function injectAllFeatures() {
  injectBanner();
  if (settings.constructionEnabled) injectConstruction();
  if (settings.hitCounterEnabled) injectHitCounter();
  if (settings.guestbookEnabled) injectGuestbook();
  if (settings.webringEnabled) injectWebring();
  if (settings.newBadgesEnabled) injectNewBadges();
  if (settings.popupAdEnabled) injectPopupAd();
  if (settings.sparkleTrailEnabled) enableSparkleTrail();
  injectMarquees();
  showResolutionToast();
  showDialupOnce();
  setupMusic(settings.musicEnabled);
}

function applyVintage(enabled, opts = settings, { bumpCounter = false } = {}) {
  settings = { ...settings, ...opts, enabled };
  const root = document.documentElement;

  if (enabled) {
    root.classList.add(ROOT_CLASS);
    const activate = () => {
      teardownAll();
      root.classList.add(ROOT_CLASS);
      injectAllFeatures();
    };

    if (bumpCounter) {
      incrementVisitorCount(activate);
    } else {
      activate();
      updateCounterDisplays();
    }
  } else {
    root.classList.remove(ROOT_CLASS);
    teardownAll();
  }
}

function teardownAll() {
  removeBanner();
  removeConstruction();
  removeHitCounter();
  removeGuestbook();
  removeWebring();
  removeNewBadges();
  removePopupAd();
  disableSparkleTrail();
  removeMarquees();
  removeMidiPrompt();
  B2KChiptune.stop();
}

function incrementVisitorCount(cb) {
  chrome.storage.local.get({ visitorCount: 42 }, (result) => {
    const next = result.visitorCount + 1;
    chrome.storage.local.set({ visitorCount: next }, () => {
      settings.visitorCount = next;
      cb?.();
    });
  });
}

function updateCounterDisplays() {
  const formatted = formatCount(settings.visitorCount || 42);
  document.querySelectorAll(".b2k-counter").forEach((el) => {
    el.textContent = formatted;
  });
  const odometer = document.getElementById("b2k-odometer-digits");
  if (odometer) {
    odometer.innerHTML = formatted
      .split("")
      .map((ch) =>
        ch === ","
          ? `<span class="b2k-digit">,</span>`
          : `<span class="b2k-digit">${ch}</span>`
      )
      .join("");
  }
}

/* ── Banner ── */
function injectBanner() {
  if (document.getElementById(BANNER_ID)) {
    updateCounterDisplays();
    return;
  }

  const banner = document.createElement("div");
  banner.id = BANNER_ID;
  banner.className = "b2k-ui";
  banner.setAttribute("aria-hidden", "true");
  banner.innerHTML = `
    <div class="b2k-banner-inner">
      <span class="b2k-banner-star">★</span>
      <marquee scrollamount="4" behavior="scroll" direction="left">
        ★ WELCOME TO THE YEAR 2000 ★ Best viewed in Netscape Navigator 4.0 @ 800×600 ★
        Under Construction ★ You are visitor #<span class="b2k-counter">${formatCount(settings.visitorCount || 42)}</span> ★
        <span class="b2k-blink-text">Sign my Guestbook!!!</span> ★
      </marquee>
      <span class="b2k-banner-star">★</span>
    </div>
  `;
  mountWhenReady(() => document.body.prepend(banner));
}

function removeBanner() {
  document.getElementById(BANNER_ID)?.remove();
}

/* ── Under Construction ── */
function injectConstruction() {
  if (document.getElementById("b2k-construction")) return;

  const el = document.createElement("div");
  el.id = "b2k-construction";
  el.className = "b2k-ui";
  el.setAttribute("aria-hidden", "true");
  el.innerHTML = `
    <div class="b2k-construction-sign">
      <span class="b2k-construction-text">UNDER<br>CONSTRUCTION</span>
      <span class="b2k-construction-worker">👷</span>
    </div>
  `;
  mountWhenReady(() => document.body.appendChild(el));
}

function removeConstruction() {
  document.getElementById("b2k-construction")?.remove();
}

/* ── Hit Counter ── */
function injectHitCounter() {
  if (document.getElementById("b2k-hit-counter")) {
    updateCounterDisplays();
    return;
  }

  const count = formatCount(settings.visitorCount || 42);
  const digits = count
    .split("")
    .map((ch) => `<span class="b2k-digit">${ch}</span>`)
    .join("");

  const el = document.createElement("div");
  el.id = "b2k-hit-counter";
  el.className = "b2k-ui";
  el.setAttribute("aria-hidden", "true");
  el.innerHTML = `
    <span class="b2k-counter-label">You are visitor #</span>
    <div class="b2k-odometer" id="b2k-odometer-digits">${digits}</div>
  `;
  mountWhenReady(() => document.body.appendChild(el));
}

function removeHitCounter() {
  document.getElementById("b2k-hit-counter")?.remove();
}

/* ── Guestbook ── */
function injectGuestbook() {
  if (document.getElementById("b2k-guestbook")) return;

  const entries = GUESTBOOK_SEED.map(
    (e) => `<div class="b2k-gb-entry"><strong>${e.name}:</strong> ${e.msg}</div>`
  ).join("");

  const el = document.createElement("div");
  el.id = "b2k-guestbook";
  el.className = "b2k-ui";
  el.innerHTML = `
    <div class="b2k-gb-titlebar">
      <span>📖 Sign My Guestbook!</span>
      <span style="font-size:9px">v1.0</span>
    </div>
    <div class="b2k-gb-body">
      <div class="b2k-gb-entries" id="b2k-gb-entries">${entries}</div>
      <input type="text" id="b2k-gb-name" placeholder="Your screen name..." maxlength="20" />
      <input type="text" id="b2k-gb-msg" placeholder="Leave a message..." maxlength="60" />
      <button type="button" id="b2k-gb-submit">Sign It!</button>
    </div>
  `;

  mountWhenReady(() => {
    document.body.appendChild(el);
    document.getElementById("b2k-gb-submit")?.addEventListener("click", () => {
      const name = document.getElementById("b2k-gb-name")?.value.trim() || "Anonymous";
      const msg = document.getElementById("b2k-gb-msg")?.value.trim() || "kewl site!";
      const entry = document.createElement("div");
      entry.className = "b2k-gb-entry";
      entry.innerHTML = `<strong>${name}:</strong> ${msg}`;
      document.getElementById("b2k-gb-entries")?.prepend(entry);
      document.getElementById("b2k-gb-name").value = "";
      document.getElementById("b2k-gb-msg").value = "";
    });
  });
}

function removeGuestbook() {
  document.getElementById("b2k-guestbook")?.remove();
}

/* ── Web Ring ── */
const WEBRING_SITES = [
  "Angelfire Homepage",
  "GeoCities Neighborhood",
  "Hotmail Login",
  "Napster Clone",
  "Ask Jeeves",
  "AltaVista Search",
];

function injectWebring() {
  if (document.getElementById("b2k-webring")) return;

  const el = document.createElement("div");
  el.id = "b2k-webring";
  el.className = "b2k-ui";
  el.setAttribute("aria-hidden", "true");
  el.innerHTML = `
    <a href="#" class="b2k-webring-prev">← Prev</a>
    <span class="b2k-webring-badge">⬡ WEB RING ⬡</span>
    <a href="#" class="b2k-webring-random">Random</a>
    <a href="#" class="b2k-webring-next">Next →</a>
  `;

  mountWhenReady(() => {
    document.body.appendChild(el);
    el.querySelector(".b2k-webring-prev")?.addEventListener("click", (e) => {
      e.preventDefault();
      alert("🌐 Navigating to: " + WEBRING_SITES[Math.floor(Math.random() * WEBRING_SITES.length)]);
    });
    el.querySelector(".b2k-webring-next")?.addEventListener("click", (e) => {
      e.preventDefault();
      alert("🌐 Navigating to: " + WEBRING_SITES[Math.floor(Math.random() * WEBRING_SITES.length)]);
    });
    el.querySelector(".b2k-webring-random")?.addEventListener("click", (e) => {
      e.preventDefault();
      alert("🎲 Random site: " + WEBRING_SITES[Math.floor(Math.random() * WEBRING_SITES.length)] + "\n\n(Not really. This is a webring simulation!)");
    });
  });
}

function removeWebring() {
  document.getElementById("b2k-webring")?.remove();
}

/* ── Popup Ad ── */
function injectPopupAd() {
  if (document.getElementById("b2k-popup-ad")) return;
  if (sessionStorage.getItem("b2k-ad-dismissed")) return;

  const el = document.createElement("div");
  el.id = "b2k-popup-ad";
  el.className = "b2k-ui";
  el.innerHTML = `
    <div class="b2k-ad-titlebar">
      <span>Internet Explorer - Advertisement</span>
      <button class="b2k-ad-close" type="button" title="Close">✕</button>
    </div>
    <div class="b2k-ad-body">
      <div class="b2k-ad-headline">🎉 CONGRATULATIONS! 🎉</div>
      <div class="b2k-ad-sub">You are the 1,000,000th visitor to this page!<br>Click below to claim your FREE iPod!</div>
      <button class="b2k-ad-claim" type="button">CLAIM PRIZE NOW!!!</button>
    </div>
  `;

  mountWhenReady(() => {
    document.body.appendChild(el);
    el.querySelector(".b2k-ad-close")?.addEventListener("click", () => {
      sessionStorage.setItem("b2k-ad-dismissed", "1");
      el.remove();
    });
    el.querySelector(".b2k-ad-claim")?.addEventListener("click", () => {
      alert("Just kidding! There is no iPod.\n\nThis is peak year-2000 internet.");
      sessionStorage.setItem("b2k-ad-dismissed", "1");
      el.remove();
    });
  });
}

function removePopupAd() {
  document.getElementById("b2k-popup-ad")?.remove();
}

/* ── NEW badges ── */
function injectNewBadges() {
  const links = document.querySelectorAll("a:not([data-b2k-badged])");
  let count = 0;
  links.forEach((link) => {
    if (count >= 6) return;
    if (link.closest(".b2k-ui")) return;
    const text = link.textContent?.trim();
    if (!text || text.length > 40) return;

    link.setAttribute("data-b2k-badged", "true");
    const badge = document.createElement("span");
    badge.className = "b2k-new-badge b2k-ui";
    badge.textContent = "NEW!";
    link.appendChild(badge);
    count += 1;
  });
}

function removeNewBadges() {
  document.querySelectorAll(".b2k-new-badge").forEach((el) => el.remove());
  document.querySelectorAll("[data-b2k-badged]").forEach((el) => {
    el.removeAttribute("data-b2k-badged");
  });
}

/* ── Marquees ── */
function injectMarquees() {
  const headings = document.querySelectorAll("h1, h2:not([data-b2k-hidden])");
  headings.forEach((heading, index) => {
    if (index > 4 || heading.closest(`#${BANNER_ID}`)) return;

    const text = heading.textContent?.trim();
    if (!text || text.length > 80) return;

    const wrapper = document.createElement("div");
    wrapper.className = "b2k-title-marquee b2k-ui";
    wrapper.setAttribute("data-b2k-injected", "true");
    wrapper.innerHTML = `<marquee scrollamount="3" behavior="alternate">${text.toUpperCase()}</marquee>`;

    heading.setAttribute("data-b2k-hidden", "true");
    heading.style.setProperty("display", "none", "important");
    heading.parentNode?.insertBefore(wrapper, heading);
  });
}

function removeMarquees() {
  document.querySelectorAll("[data-b2k-injected='true']").forEach((el) => el.remove());
  document.querySelectorAll("[data-b2k-hidden='true']").forEach((heading) => {
    heading.removeAttribute("data-b2k-hidden");
    heading.style.removeProperty("display");
  });
}

/* ── Resolution toast ── */
function showResolutionToast() {
  if (sessionStorage.getItem("b2k-toast-shown")) return;

  const el = document.createElement("div");
  el.id = "b2k-resolution-toast";
  el.className = "b2k-ui";
  el.setAttribute("aria-hidden", "true");
  el.textContent = "⚠ BEST VIEWED AT 800×600 IN NETSCAPE NAVIGATOR 4.0 ⚠";
  mountWhenReady(() => {
    document.body.appendChild(el);
    sessionStorage.setItem("b2k-toast-shown", "1");
    setTimeout(() => el.remove(), 4000);
  });
}

/* ── Dial-up sequence ── */
function showDialupOnce() {
  if (dialupShown || sessionStorage.getItem("b2k-dialup-shown")) return;
  dialupShown = true;

  const el = document.createElement("div");
  el.id = "b2k-dialup";
  el.className = "b2k-ui";
  el.innerHTML = `
    <div class="b2k-dialup-text" id="b2k-dialup-status">Dialing 555-0199...</div>
    <div class="b2k-dialup-bar"><div class="b2k-dialup-fill" id="b2k-dialup-fill"></div></div>
  `;

  mountWhenReady(() => {
    document.body.appendChild(el);
    const status = document.getElementById("b2k-dialup-status");
    const fill = document.getElementById("b2k-dialup-fill");
    const steps = [
      { t: 0, text: "Dialing 555-0199...", pct: 10 },
      { t: 600, text: "Connecting... handshake in progress", pct: 35 },
      { t: 1400, text: "Verifying username and password...", pct: 55 },
      { t: 2200, text: "Negotiating PPP protocol...", pct: 75 },
      { t: 3000, text: "Connected at 56.6 Kbps!", pct: 100 },
    ];

    steps.forEach(({ t, text, pct }) => {
      setTimeout(() => {
        if (status) status.textContent = text;
        if (fill) fill.style.width = pct + "%";
      }, t);
    });

    setTimeout(() => {
      sessionStorage.setItem("b2k-dialup-shown", "1");
      el.remove();
    }, 3800);
  });
}

/* ── Sparkle trail ── */
const SPARKLES = ["✦", "★", "✧", "•", "♥"];

function enableSparkleTrail() {
  if (sparkleHandler) return;

  sparkleHandler = (e) => {
    if (Math.random() > 0.4) return;
    const spark = document.createElement("div");
    spark.className = "b2k-sparkle b2k-ui";
    spark.textContent = SPARKLES[Math.floor(Math.random() * SPARKLES.length)];
    spark.style.left = e.clientX + "px";
    spark.style.top = e.clientY + "px";
    spark.style.color = ["#ff00ff", "#00ff00", "#ffff00", "#ff0000"][Math.floor(Math.random() * 4)];
    document.body.appendChild(spark);
    setTimeout(() => spark.remove(), 800);
  };

  document.addEventListener("mousemove", sparkleHandler);
}

function disableSparkleTrail() {
  if (sparkleHandler) {
    document.removeEventListener("mousemove", sparkleHandler);
    sparkleHandler = null;
  }
  document.querySelectorAll(".b2k-sparkle").forEach((el) => el.remove());
}

/* ── MIDI / Chiptune ── */
function removeMidiPrompt() {
  document.getElementById("b2k-midi-prompt")?.remove();
  if (musicClickHandler) {
    document.removeEventListener("click", musicClickHandler);
    musicClickHandler = null;
  }
}

function setupMusic(wantMusic) {
  B2KChiptune.stop();
  removeMidiPrompt();

  if (!wantMusic) return;

  if (B2KChiptune.isPlaying()) return;

  const prompt = document.createElement("button");
  prompt.id = "b2k-midi-prompt";
  prompt.className = "b2k-ui";
  prompt.type = "button";
  prompt.textContent = "🔊 CLICK FOR MIDI MUSIC 🔊";

  mountWhenReady(() => document.body.appendChild(prompt));

  const startMusic = () => {
    B2KChiptune.start();
    removeMidiPrompt();
  };

  prompt.addEventListener("click", startMusic);

  musicClickHandler = (e) => {
    if (e.target.closest(".b2k-ui")) return;
    startMusic();
  };
  document.addEventListener("click", musicClickHandler, { once: true });
}

/* ── Init ── */
function init() {
  getSettings(DEFAULT_SETTINGS, (result) => {
    applyVintage(!!result.enabled, result, { bumpCounter: !!result.enabled });
  });

  chrome.storage.onChanged.addListener((changes, area) => {
    if (area !== "sync") return;

    const patch = {};
    for (const key of Object.keys(changes)) {
      patch[key] = changes[key].newValue;
    }

    getSettings(DEFAULT_SETTINGS, (current) => {
      applyVintage(!!current.enabled, { ...current, ...patch }, { bumpCounter: false });
    });
  });
}

chrome.runtime.onMessage.addListener((message, _sender, sendResponse) => {
  if (message.type === "RESET_POPUP_AD") {
    sessionStorage.removeItem("b2k-ad-dismissed");
    if (settings.enabled && settings.popupAdEnabled) {
      removePopupAd();
      injectPopupAd();
    }
    sendResponse({ ok: true });
  }
  return true;
});

init();
