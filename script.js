const intro = document.getElementById("intro");
const website = document.getElementById("website");
const langToggle = document.getElementById("langToggle");
const muteBtn = document.getElementById("muteBtn");
const bgMusic = document.getElementById("bgMusic");
const guestForm = document.getElementById("guestForm");
const guestName = document.getElementById("guestName");
const guestMessage = document.getElementById("guestMessage");
const guestStatus = document.getElementById("guestStatus");
const messageBoxTitle = document.getElementById("messageBoxTitle");
const messageBoxText = document.getElementById("messageBoxText");
const sendMessageBtn = document.getElementById("sendMessageBtn");
const GUESTS_KEY = "weddingGuestMessages";
const elementsToTranslate = [
  "introTitle",
  "openBtnText",
  "name",
  "welcome",
  "navHome",
  "navDetails",
  "navMap",
  "navMessage",
  "monthSpan",
  "detailsHeading",
  "item1",
  "item2",
  "item3",
  "item4",
  "storyHeading",
  "storyText",
  "mapHeading",
  "mapSubtitle",
  "messageBoxTitle",
  "messageBoxText",
  "sendMessageBtn",
  "countdownHeading",
  "daysLabel",
  "hoursLabel",
  "minutesLabel",
  "secondsLabel"
];
let currentLang = "en";

const weddingDate = new Date("July 22, 2026 19:00:00");

function updateCountdown() {
  const now = new Date();
  const diff = weddingDate - now;
  const days = diff > 0 ? Math.floor(diff / (1000 * 60 * 60 * 24)) : 0;
  const hours = diff > 0 ? Math.floor((diff / (1000 * 60 * 60)) % 24) : 0;
  const minutes = diff > 0 ? Math.floor((diff / (1000 * 60)) % 60) : 0;
  const seconds = diff > 0 ? Math.floor((diff / 1000) % 60) : 0;

  document.getElementById("days").textContent = days.toString().padStart(2, "0");
  document.getElementById("hours").textContent = hours.toString().padStart(2, "0");
  document.getElementById("minutes").textContent = minutes.toString().padStart(2, "0");
  document.getElementById("seconds").textContent = seconds.toString().padStart(2, "0");
}

updateCountdown();
setInterval(updateCountdown, 1000);

let ticking = false;
window.addEventListener("scroll", () => {
  if (!ticking) {
    window.requestAnimationFrame(() => {
      document.documentElement.style.setProperty("--bg-scroll", `${window.scrollY}`);
      ticking = false;
    });
    ticking = true;
  }
});

document.getElementById("openBtn").addEventListener("click", async () => {
  intro.classList.add("hide");
  if (bgMusic) {
    bgMusic.loop = true;
    bgMusic.volume = 0.35;
    try {
      await bgMusic.play();
    } catch (error) {
      console.log("Audio autoplay was blocked:", error);
    }
  }
  setTimeout(() => {
    intro.style.display = "none";
    website.classList.add("show");
    document.body.classList.add("opened");
  }, 1000);
});

if (muteBtn && bgMusic) {
  muteBtn.addEventListener("click", () => {
    bgMusic.muted = !bgMusic.muted;
    muteBtn.textContent = bgMusic.muted ? "🔇" : "🔊";
  });
}

function getGuestMessages() {
  try {
    return JSON.parse(localStorage.getItem(GUESTS_KEY) || "[]");
  } catch (error) {
    return [];
  }
}

function saveGuestMessage(message) {
  const messages = getGuestMessages();
  messages.push(message);
  localStorage.setItem(GUESTS_KEY, JSON.stringify(messages));
}

if (guestForm && guestName && guestMessage) {
  guestForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = guestName.value.trim();
    const message = guestMessage.value.trim();

    if (!name || !message) {
      if (guestStatus) guestStatus.textContent = "Please enter both your name and a message.";
      return;
    }

    saveGuestMessage({
      name,
      message,
      createdAt: new Date().toLocaleString()
    });

    guestForm.reset();
    if (guestStatus) guestStatus.textContent = "Your message was saved.";
  });
}

langToggle.addEventListener("click", () => {
  currentLang = currentLang === "en" ? "ar" : "en";
  document.documentElement.lang = currentLang === "en" ? "en" : "ar";
  document.documentElement.dir = currentLang === "en" ? "ltr" : "rtl";
  langToggle.textContent = currentLang === "en" ? "عربي" : "انجليزي";
  elementsToTranslate.forEach((id) => {
    const element = document.getElementById(id);
    if (!element) return;

    const text = element.dataset[currentLang];
    if (text) {
      element.textContent = text;
    }

    const placeholderKey = currentLang === "en" ? "enPlaceholder" : "arPlaceholder";
    if (element.hasAttribute(`data-${placeholderKey}`)) {
      element.placeholder = element.getAttribute(`data-${placeholderKey}`);
    }
  });
});
