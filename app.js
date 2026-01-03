const overlay = document.getElementById("overlay");
const closeReveal = document.getElementById("closeReveal");
const backBtn = document.getElementById("backBtn");

const revealEmoji = document.getElementById("revealEmoji");
const revealKicker = document.getElementById("revealKicker");
const revealTitle = document.getElementById("revealTitle");
const revealBody = document.getElementById("revealBody");

const bgMusic = document.getElementById("bgMusic");

let musicStarted = false;

function startMusicIfAllowed() {
  if (musicStarted) return;
  musicStarted = true;

  // iOS requires user gesture; this is called from user interactions.
  const p = bgMusic.play();
  if (p && typeof p.catch === "function") {
    p.catch(() => {
      // If it fails, we just keep the experience smooth (no alerts).
      musicStarted = false;
    });
  }
}

function escapeHtml(str) {
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function openOverlay() {
  overlay.hidden = false;
  document.body.style.overflow = "hidden";
}

function closeOverlayFn() {
  overlay.hidden = true;
  document.body.style.overflow = "";
  // Reset spicy class each time
  document.querySelector(".overlay-card")?.classList.remove("spicy");
}

function setReveal({ emoji, kicker, title, bodyHtml, spicy = false }) {
  revealEmoji.textContent = emoji;
  revealKicker.textContent = kicker;
  revealTitle.textContent = title;
  revealBody.innerHTML = bodyHtml;

  const card = document.querySelector(".overlay-card");
  if (spicy) card.classList.add("spicy");
  else card.classList.remove("spicy");
}

function showMovieChoiceDetails(which) {
  if (which === "kfp2") {
    setReveal({
      emoji: "🐼",
      kicker: "Cute Movie",
      title: "Kung Fu Panda 2",
      bodyHtml: `
        <p>
          This one is pure comfort — cozy, funny, and surprisingly warm.
          It’s the kind of movie that makes you smile without trying… like you do to me.
        </p>
        <p class="soft">
          We’ll watch it like a proper couple: snacks, blankets, and you being adorable the whole time.
        </p>
      `
    });
    return;
  }

  setReveal({
    emoji: "🌙",
    kicker: "Cute Movie",
    title: "Before Midnight",
    bodyHtml: `
      <p>
        This is the “let’s feel love” option — calm, deep, and intimate in the sweetest way.
        And yes… it means we’re continuing the love trilogy together.
      </p>
      <p class="soft">
        I love the idea that we watch it as a couple, then talk after like it’s our little tradition.
      </p>
    `
  });
}

function onTileClick(type) {
  startMusicIfAllowed();

  if (type === "movie") {
    setReveal({
      emoji: "🎬",
      kicker: "Cute Movie",
      title: "Choose our vibe",
      bodyHtml: `
        <p>
          
          Pick what you feel like today, my love 💗
        </p>

        <div class="choices">
          <button class="choice" type="button" data-movie="kfp2">
            <div class="choice-title">Kung Fu Panda 2</div>
            <p class="choice-desc">For the sweet youthful side of you.</p>
          </button>

          <button class="choice" type="button" data-movie="bm">
            <div class="choice-title">Before Midnight</div>
            <p class="choice-desc">For the romantic side of you.</p>
          </button>
        </div>

        <p class="soft" style="margin-top:12px;">
          I’ll watch whichever you choose — I just want the “with you” part.
        </p>
      `
    });
    openOverlay();
    return;
  }

  if (type === "delivered") {
    setReveal({
      emoji: "🎁",
      kicker: "Cute Surprise",
      title: "It’s coming today",
      bodyHtml: `
        <p>
          This one is simple… and it’s meant to make you smile the moment it arrives.
        </p>
        <p>
          <strong>It’ll be delivered today.</strong>
        </p>
        <p class="soft">
          Consider it one more tiny reminder that you’re loved — a lot.
        </p>
      `
    });
    openOverlay();
    return;
  }

  if (type === "dress") {
    setReveal({
      emoji: "👗",
      kicker: "Cute Surprise",
      title: "For you, my love",
      bodyHtml: `
        <p>
          I wanted to get you something that matches how sweet you are.
        </p>
        <p>
          <strong>A cute pink dress is coming on its way for you my love.</strong>
        </p>
        <p class="soft">
          I can already imagine you in it… and I’m smiling just thinking about it.
        </p>
      `
    });
    openOverlay();
    return;
  }

    if (type === "eyes") {
    setReveal({
      emoji: "👁️✨",
      kicker: "Surprise for the eyes!",
      title: "Eyelashes pamper time",
      bodyHtml: `
        <p>
          You deserve to feel extra pretty — just because.
        </p>
        <p>
          <strong>Go get your eyelashes done</strong> ✨
        </p>
        <p class="soft">
          Consider it a tiny reminder that you’re stunning… always.
        </p>
      `
    });
    openOverlay();
    return;
  }

  if (type === "coffee") {
    setReveal({
      emoji: "☕🍰",
      kicker: "Coffee & Dessert",
      title: "A sweet little date",
      bodyHtml: `
        <p>
          يا حظ الحلى فيك
        </p>
        <p>
        </p>
        <p class="soft">
        </p>
      `
    });
    openOverlay();
    return;
  }

  if (type === "spicy") {
    setReveal({
      emoji: "🔥",
      kicker: "Not Cute Surprise",
      title: "Playful mode",
      spicy: true,
      bodyHtml: `
        <p>
          Okay… this one is not the “cute” kind of surprise 😌
        </p>
        <p>
          <strong>Wear what I got you.</strong>
        </p>
        <p class="soft">
          That’s all I’m saying… for now.
        </p>
      `
    });
    openOverlay();
    return;
  }
}

function wireMovieButtons() {
  // Delegate inside reveal body
  revealBody.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-movie]");
    if (!btn) return;

    const which = btn.getAttribute("data-movie");
    if (which === "kfp2") showMovieChoiceDetails("kfp2");
    else showMovieChoiceDetails("bm");
  });
}

function wireTiles() {
  document.querySelectorAll(".tile").forEach((btn) => {
    btn.addEventListener("click", () => {
      const type = btn.getAttribute("data-surprise");
      onTileClick(type);
    });
  });
}

function wireOverlayClose() {
  closeReveal.addEventListener("click", closeOverlayFn);
  backBtn.addEventListener("click", closeOverlayFn);

  // Click outside card closes
  overlay.addEventListener("click", (e) => {
    if (e.target === overlay) closeOverlayFn();
  });

  // ESC closes (desktop)
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !overlay.hidden) closeOverlayFn();
  });
}

function wireMusicStartHint() {
  // Start music on first interaction anywhere
  const handler = () => {
    startMusicIfAllowed();
    window.removeEventListener("pointerdown", handler);
    window.removeEventListener("keydown", handler);
  };
  window.addEventListener("pointerdown", handler, { passive: true });
  window.addEventListener("keydown", handler);
}

wireTiles();
wireOverlayClose();
wireMovieButtons();
wireMusicStartHint();