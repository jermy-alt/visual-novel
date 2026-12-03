// === STATE PERMAINAN ===
let gameState = {
  mcName: cleanLoadedName(localStorage.getItem("vn_kodekeras_mcname")),
  episodeId: "ep1",
  currentSceneId: "start",
  affection: 20,
  history: []
};

let settings = {
  bgmVolume: 0.5,
  textSpeed: 30
};

let isTyping = false;
let typingTimer = null;
let currentFullText = "";
let isAutoMode = false;
let autoTimer = null;
let saveLoadMode = "save";

// === ELEMEN DOM ===
const vnContainer = document.getElementById("vn-container");
const screens = {
  title: document.getElementById("title-screen"),
  name: document.getElementById("name-screen"),
  episode: document.getElementById("episode-screen"),
  game: document.getElementById("game-screen")
};

const bgImage = document.getElementById("bg-image");
const charSprite = document.getElementById("char-sprite");
const speakerNameEl = document.getElementById("speaker-name");
const dialogueTextEl = document.getElementById("dialogue-text");
const choicesContainer = document.getElementById("choices-container");

const heartFill = document.getElementById("heart-bar-fill");
const heartPercent = document.getElementById("heart-percent");
const heartDelta = document.getElementById("heart-delta");

const bgmPlayer = document.getElementById("bgm-player");
const sfxPlayer = document.getElementById("sfx-player");
let currentBgmSrc = "";

const DEFAULT_BGM = "assets/audio/santai.mp4";
const DIALOG_SFX = "assets/audio/dialog.mp4";

// === KONTROL AUDIO (BGM & SFX DIALOG) ===
function playBgm(src = DEFAULT_BGM) {
  if (!bgmPlayer || !src) return;
  bgmPlayer.volume = settings.bgmVolume;
  if (currentBgmSrc !== src) {
    currentBgmSrc = src;
    bgmPlayer.src = src;
  }
  if (bgmPlayer.paused) {
    bgmPlayer.play().catch(() => {});
  }
}

function startDialogSfx() {
  if (!sfxPlayer || settings.bgmVolume <= 0) return;
  if (sfxPlayer.getAttribute("src") !== DIALOG_SFX) {
    sfxPlayer.src = DIALOG_SFX;
  }
  sfxPlayer.loop = true;
  sfxPlayer.volume = Math.min(1, settings.bgmVolume * 0.8);
  sfxPlayer.currentTime = 0;
  sfxPlayer.play().catch(() => {});
}

function stopDialogSfx() {
  if (!sfxPlayer) return;
  sfxPlayer.pause();
  sfxPlayer.currentTime = 0;
}

// Pancing BGM pada klik pertama agar tidak diblokir autoplay browser
document.addEventListener("pointerdown", () => {
  playBgm(currentBgmSrc || DEFAULT_BGM);
}, { once: true });

// === CADANGAN LATAR / CG OTOMATIS ===
function generatePixelBackground(bgPath) {
  const canvas = document.createElement("canvas");
  canvas.width = 320;
  canvas.height = 180;
  const ctx = canvas.getContext("2d");
  ctx.imageSmoothingEnabled = false;

  if (bgPath && bgPath.toLowerCase().includes("true")) {
    ctx.fillStyle = "#0284c7";
    ctx.fillRect(0, 0, 320, 180);
    ctx.fillStyle = "#bae6fd";
    ctx.fillRect(20, 20, 280, 140);
  } else if (bgPath && (bgPath.toLowerCase().includes("cafe") || bgPath.toLowerCase().includes("bad"))) {
    ctx.fillStyle = "#0b1833";
    ctx.fillRect(0, 0, 320, 180);
    ctx.fillStyle = "#38bdf8";
    ctx.fillRect(24, 20, 130, 85);
    ctx.fillStyle = "#1e3a5f";
    ctx.fillRect(0, 125, 320, 55);
  } else {
    ctx.fillStyle = "#e0f2fe";
    ctx.fillRect(0, 0, 320, 125);
    ctx.fillStyle = "#38bdf8";
    ctx.fillRect(20, 22, 95, 68);
    ctx.fillStyle = "#94a3b8";
    ctx.fillRect(0, 125, 320, 55);
  }

  return canvas.toDataURL("image/png");
}

bgImage.onerror = () => {
  if (!bgImage.src.startsWith("data:")) {
    const scene = STORY_DATA[gameState.currentSceneId];
    bgImage.src = generatePixelBackground(scene ? (scene.cg || scene.bg) : "");
  }
};

charSprite.onerror = () => {
  if (!charSprite.src.startsWith("data:")) {
    const scene = STORY_DATA[gameState.currentSceneId];
    const fileName = scene && scene.char ? scene.char.split("/").pop() : "alya_senyum.png";
    if (typeof generateCharacterSprite === "function") {
      charSprite.src = generateCharacterSprite(fileName);
    }
  }
};

// === ANIMASI KARAKTER ===
function triggerCharacterAnimation(expression) {
  charSprite.classList.remove("anim-bounce", "anim-shake", "anim-droop");
  void charSprite.offsetWidth;

  if (expression === "salting" || expression === "senyum" || expression === "manja" || expression === "tengil") {
    charSprite.classList.add("anim-bounce");
  } else if (expression === "ngambek" || expression === "kaget") {
    charSprite.classList.add("anim-shake");
  } else if (expression === "lelah" || expression === "canggung") {
    charSprite.classList.add("anim-droop");
  }
}

// === PROGRES EPISODE ===
const UNLOCK_RULE = "any"; // "any" = ending apa pun dihitung selesai | "true" = harus True Clear
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

function getProgress() {
  try { return JSON.parse(localStorage.getItem("vn_kodekeras_progress")) || {}; }
  catch (err) { return {}; }
}

function markEpisodeDone(episodeId, isTrue) {
  const p = getProgress();
  const prev = p[episodeId] || {};
  p[episodeId] = { done: true, trueClear: !!(prev.trueClear || isTrue) };
  localStorage.setItem("vn_kodekeras_progress", JSON.stringify(p));
}

function isEpisodeUnlocked(ep) {
  if (!ep.available) return false;
  if (!ep.requires) return true;
  const prev = getProgress()[ep.requires];
  if (!prev) return false;
  return UNLOCK_RULE === "true" ? prev.trueClear : prev.done;
}

function getCurrentEpisode() {
  const sceneId = String(gameState.currentSceneId);
  const epMatch = sceneId.match(/^ep(\d+)_/i);
  const id = gameState.episodeId || (epMatch ? `ep${epMatch[1]}` : "ep1");
  return EPISODES_DATA.find(e => e.id === id);
}

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// === PILIH EPISODE ===
function openEpisodeScreen() {
  const savedName = localStorage.getItem("vn_kodekeras_mcname");
  if (savedName) gameState.mcName = savedName;

  document.getElementById("episode-player-label").textContent = `MC: ${gameState.mcName}`;
  const listEl = document.getElementById("episodes-list");
  listEl.innerHTML = "";
  const progress = getProgress();

  EPISODES_DATA.forEach(ep => {
    const unlocked = isEpisodeUnlocked(ep);
    const prereq = EPISODES_DATA.find(e => e.id === ep.requires);
    const done = progress[ep.id];

    let badge = "MAIN", badgeClass = "badge-available", desc = ep.desc;
    if (!ep.available) {
      badge = "COMING SOON";
      badgeClass = "badge-coming-soon";
    } else if (!unlocked) {
      badge = "TERKUNCI";
      badgeClass = "badge-coming-soon";
      desc = UNLOCK_RULE === "true"
        ? `Raih True Clear di ${prereq.number} untuk membuka.`
        : `Selesaikan ${prereq.number} dulu untuk membuka.`;
    } else if (done && done.trueClear) {
      badge = "TRUE CLEAR";
    } else if (done) {
      badge = "SELESAI";
    }

    const card = document.createElement("div");
    card.className = `episode-card ${unlocked ? "" : "locked"}`;
    card.innerHTML = `
      <div class="episode-card-info">
        <h3>${ep.number}: ${ep.title}</h3>
        <p>${desc}</p>
      </div>
      <span class="badge-status ${badgeClass}">${badge}</span>
    `;

    if (unlocked) {
      card.onclick = () => {
        gameState = {
          mcName: gameState.mcName || "Raka",
          episodeId: ep.id,
          currentSceneId: ep.startScene,
          affection: 20,
          history: []
        };
        refreshAffectionHUD(0);
        showScreen("game");
        loadScene(ep.startScene);
      };
    }

    listEl.appendChild(card);
  });

  showScreen("episode");
}

// === KOLEKSI ENDING (UNLOCK & GALLERY) ===
function getUnlockedEndings() {
  const raw = localStorage.getItem("vn_kodekeras_endings");
  return raw ? JSON.parse(raw) : [];
}

function unlockEnding(endingId) {
  if (!endingId) return;
  const unlocked = getUnlockedEndings();
  if (!unlocked.includes(endingId)) {
    unlocked.push(endingId);
    localStorage.setItem("vn_kodekeras_endings", JSON.stringify(unlocked));
  }
}

function openEndingsModal() {
  const unlocked = getUnlockedEndings();
  const grid = document.getElementById("endings-grid");
  const counter = document.getElementById("ending-counter");

  counter.textContent = `${unlocked.length} / ${ENDINGS_CATALOG.length} Terbuka`;
  grid.innerHTML = "";

  ENDINGS_CATALOG.forEach(item => {
    const isUnlocked = unlocked.includes(item.id);
    const card = document.createElement("div");
    card.className = `ending-card ${isUnlocked ? "unlocked" : ""}`;

    if (isUnlocked) {
      card.innerHTML = `
        <img class="ending-thumb" src="${item.cg}" alt="${item.title}">
        <div class="ending-info">
          <h3>${item.title}</h3>
          <p>${item.desc}</p>
        </div>
      `;
      card.onclick = () => {
        document.getElementById("cg-viewer-img").src = item.cg;
        document.getElementById("cg-viewer-title").textContent = `${item.type} — ${item.title}`;
        document.getElementById("modal-cg-viewer").classList.remove("hidden");
      };
    } else {
      card.innerHTML = `
        <div class="ending-thumb" style="display:flex;align-items:center;justify-content:center;color:#38bdf8;">?</div>
        <div class="ending-info">
          <h3 style="color:#94a3b8;">??? (${item.type})</h3>
          <p>Selesaikan rute tertentu di cerita untuk membuka ilustrasi ini.</p>
        </div>
      `;
    }

    grid.appendChild(card);
  });

  document.getElementById("modal-endings").classList.remove("hidden");
}

// === NAVIGASI LAYAR ===
function showScreen(screenKey) {
  Object.values(screens).forEach(s => s.classList.remove("active"));
  screens[screenKey].classList.add("active");
}

function checkContinueButton() {
  const hasName = !!localStorage.getItem("vn_kodekeras_mcname");
  const rawAuto = localStorage.getItem("vn_kodekeras_auto");
  let validAuto = false;

  if (rawAuto) {
    try {
      const parsed = JSON.parse(rawAuto);
      validAuto = !!(parsed && typeof STORY_DATA !== "undefined" && STORY_DATA[parsed.currentSceneId]);
    } catch (e) {
      validAuto = false;
    }
  }

  document.getElementById("btn-continue").disabled = !(hasName && validAuto);
  document.getElementById("btn-open-episodes").disabled = !hasName;
}

// === RENDER ADEGAN ===
function formatText(rawText) {
  return rawText.replaceAll("{mc}", gameState.mcName);
}

function loadScene(sceneId, skipAutoSave = false) {
  const scene = STORY_DATA[sceneId];
  if (!scene) return;

  gameState.currentSceneId = sceneId;
  playBgm(scene.bgm || DEFAULT_BGM);
  stopDialogSfx();

  screens.game.classList.toggle("is-cg", !!(STORY_DATA[sceneId] && STORY_DATA[sceneId].cg));
  clearTimeout(autoTimer);
  choicesContainer.classList.add("hidden");
  choicesContainer.innerHTML = "";

  if (scene.cg) {
    bgImage.src = scene.cg;
    charSprite.classList.add("hidden");
    if (scene.endingId) unlockEnding(scene.endingId);
  } else {
    if (scene.bg) bgImage.src = scene.bg;
    if (scene.char) {
      charSprite.classList.remove("hidden");
      charSprite.src = scene.char;
      const fileName = scene.char.split("/").pop();
      const expr = fileName.replace(/^(alya|damar|clarissa|kevin)_/i, "").replace(".png", "");
      triggerCharacterAnimation(expr);
    } else {
      charSprite.classList.add("hidden");
    }
  }

  if (scene.isEnding) {
    const ep = getCurrentEpisode();
    if (ep) markEpisodeDone(ep.id, scene.endingId === ep.trueEndingId);
  }

  const formattedSpeaker = formatText(scene.speaker);
  speakerNameEl.textContent = formattedSpeaker;

  if (scene.thought) {
    dialogueTextEl.classList.add("thought-text");
  } else {
    dialogueTextEl.classList.remove("thought-text");
  }

  currentFullText = formatText(scene.text);
  gameState.history.push({ speaker: formattedSpeaker, text: currentFullText });

  if (!skipAutoSave) {
    if (scene.isEnding) {
      localStorage.removeItem("vn_kodekeras_auto");
    } else {
      localStorage.setItem("vn_kodekeras_auto", JSON.stringify(gameState));
    }
    checkContinueButton();
  }

  startTypewriter(currentFullText, () => {
    if (scene.choices) {
      renderChoices(scene.choices);
    } else if (isAutoMode && !scene.isEnding) {
      autoTimer = setTimeout(() => advanceDialogue(), 1800);
    }
  });
}

function startTypewriter(text, onComplete) {
  clearInterval(typingTimer);
  stopDialogSfx();
  dialogueTextEl.textContent = "";

  if (!text) {
    isTyping = false;
    if (onComplete) onComplete();
    return;
  }

  isTyping = true;
  let index = 0;
  startDialogSfx();

  typingTimer = setInterval(() => {
    dialogueTextEl.textContent += text.charAt(index);
    index++;
    if (index >= text.length) {
      clearInterval(typingTimer);
      isTyping = false;
      stopDialogSfx();
      if (onComplete) onComplete();
    }
  }, settings.textSpeed);
}

function advanceDialogue() {
  const scene = STORY_DATA[gameState.currentSceneId];
  if (!scene) return;

  if (isTyping) {
    clearInterval(typingTimer);
    isTyping = false;
    stopDialogSfx();
    dialogueTextEl.textContent = currentFullText;
    if (scene.choices) renderChoices(scene.choices);
    return;
  }

  if (scene.choices) return;

  if (scene.isEnding) {
    isAutoMode = false;
    const autoBtn = document.getElementById("btn-auto");
    autoBtn.style.background = "";
    autoBtn.style.color = "";
    openEpisodeScreen();
    return;
  }

  if (scene.next) {
    loadScene(scene.next);
  }
}

// === PILIHAN & BAR HATI ===
function renderChoices(choices) {
  choicesContainer.innerHTML = "";
  choicesContainer.classList.remove("hidden");

  const overScene = (getCurrentEpisode() || {}).gameOverScene || "bad_ending_polos";

  shuffle(choices).forEach(choice => {
    const btn = document.createElement("button");
    btn.textContent = formatText(choice.text);
    btn.onclick = (e) => {
      e.stopPropagation();
      updateAffection(choice.affection || 0);
      const targetScene = STORY_DATA[choice.target];
      const nextSceneId = (gameState.affection <= 0 && (!targetScene || !targetScene.isEnding))
        ? overScene
        : choice.target;
      loadScene(nextSceneId);
    };
    choicesContainer.appendChild(btn);
  });
}

function updateAffection(delta) {
  gameState.affection = Math.max(0, Math.min(100, gameState.affection + delta));
  refreshAffectionHUD(delta);

  if (delta < 0) {
    vnContainer.classList.remove("screen-shake");
    void vnContainer.offsetWidth;
    vnContainer.classList.add("screen-shake");
  }
}

function refreshAffectionHUD(delta = 0) {
  heartFill.style.width = `${gameState.affection}%`;
  heartPercent.textContent = `${gameState.affection}%`;
  heartFill.style.background = gameState.affection <= 25
    ? "linear-gradient(90deg, #dc2626 0%, #f87171 100%)"
    : "linear-gradient(90deg, #0284c7 0%, #38bdf8 100%)";

  if (delta !== 0) {
    heartDelta.textContent = delta > 0 ? `+${delta}%` : `${delta}%`;
    heartDelta.className = delta > 0 ? "delta-up" : "delta-down";
    setTimeout(() => {
      heartDelta.className = "hidden";
    }, 1500);
  }
}

// === SISTEM SAVE & LOAD ===
function openSaveLoadModal(mode) {
  saveLoadMode = mode;
  document.getElementById("saveload-title").textContent = mode === "save" ? "Save Game" : "Load Game";
  const slotsList = document.getElementById("save-slots-list");
  slotsList.innerHTML = "";

  for (let i = 1; i <= 4; i++) {
    const raw = localStorage.getItem(`vn_kodekeras_slot_${i}`);
    const slotDiv = document.createElement("div");
    slotDiv.className = "save-slot-item";

    if (raw) {
      const data = JSON.parse(raw);
      slotDiv.innerHTML = `
        <div>
          <strong>Slot ${i} - ${esc(data.chapterName)}</strong><br>
          <small style="color:#94a3b8;">MC: ${esc(cleanLoadedName(data.mcName))} | Hati: ${data.state.affection}%</small>
        </div>
        <small style="color:#38bdf8;">${data.timestamp}</small>
      `;
    } else {
      slotDiv.innerHTML = `<span style="color:#94a3b8;">Slot ${i} — [ Kosong ]</span>`;
    }

    slotDiv.onclick = () => {
      if (mode === "save") {
        const scene = STORY_DATA[gameState.currentSceneId];
        const savePayload = {
          chapterName: scene ? scene.chapter : "Episode 1",
          mcName: gameState.mcName,
          timestamp: new Date().toLocaleString("id-ID", { dateStyle: "short", timeStyle: "short" }),
          state: gameState
        };
        localStorage.setItem(`vn_kodekeras_slot_${i}`, JSON.stringify(savePayload));
        openSaveLoadModal("save");
      } else if (mode === "load" && raw) {
        try {
          const data = JSON.parse(raw);
          if (!data || !data.state || !STORY_DATA[data.state.currentSceneId]) {
            alert("Data save ini berasal dari versi cerita lama dan sudah tidak kompatibel.");
            return;
          }
          gameState = data.state;
          gameState.mcName = cleanLoadedName(gameState.mcName);
          refreshAffectionHUD(0);
          document.getElementById("modal-saveload").classList.add("hidden");
          showScreen("game");
          loadScene(gameState.currentSceneId, true);
        } catch (e) {
          alert("Data save rusak atau tidak dapat dibaca.");
        }
      }
    };

    slotsList.appendChild(slotDiv);
  }

  document.getElementById("modal-saveload").classList.remove("hidden");
}

// === RESET SEMUA PROGRES DARI 0 ===
function resetAllProgress() {
  const yakin = confirm(
    "Reset semua progres dari 0?\n\nNama MC, progres episode, koleksi ending, auto-save, dan seluruh slot save (1–4) akan dihapus permanen."
  );
  if (!yakin) return;

  const keysToRemove = [
    "vn_kodekeras_mcname",
    "vn_kodekeras_auto",
    "vn_kodekeras_progress",
    "vn_kodekeras_endings",
    "vn_kodekeras_slot_1",
    "vn_kodekeras_slot_2",
    "vn_kodekeras_slot_3",
    "vn_kodekeras_slot_4"
  ];
  keysToRemove.forEach(key => localStorage.removeItem(key));

  isAutoMode = false;
  clearTimeout(autoTimer);
  clearInterval(typingTimer);
  isTyping = false;
  stopDialogSfx();

  const autoBtn = document.getElementById("btn-auto");
  autoBtn.style.background = "";
  autoBtn.style.color = "";

  gameState = {
    mcName: "Raka",
    episodeId: "ep1",
    currentSceneId: "start",
    affection: 20,
    history: []
  };

  document.getElementById("mc-name-input").value = "";
  refreshAffectionHUD(0);
  checkContinueButton();

  document.querySelectorAll(".modal").forEach(m => m.classList.add("hidden"));
  showScreen("title");
}

// === EVENT LISTENERS ===
document.getElementById("btn-new-game").onclick = () => {
  const savedName = localStorage.getItem("vn_kodekeras_mcname") || "";
  document.getElementById("mc-name-input").value = savedName;
  showNameError("");
  showScreen("name");
};

document.getElementById("btn-cancel-name").onclick = () => showScreen("title");

// Pesan error di layar nama (dengan getar layar yang sama seperti salah jawab)
function showNameError(message) {
  const el = document.getElementById("name-error");
  if (!el) return;
  el.textContent = message;
  el.classList.toggle("hidden", !message);
  if (message) {
    const box = document.getElementById("vn-container");
    box.classList.remove("screen-shake");
    void box.offsetWidth;
    box.classList.add("screen-shake");
  }
}

document.getElementById("mc-name-input").addEventListener("input", () => showNameError(""));

document.getElementById("btn-confirm-name").onclick = () => {
  const input = document.getElementById("mc-name-input");
  const raw = input.value.trim();
  let inputName = "Raka"; // dikosongkan = nama bawaan

  if (raw) {
    const result = validateMcName(raw); // dari namefilter.js
    if (!result.ok) {
      showNameError(result.message);
      input.focus();
      return;
    }
    inputName = result.name;
  }

  showNameError("");
  gameState.mcName = inputName;
  localStorage.setItem("vn_kodekeras_mcname", inputName);
  checkContinueButton();
  openEpisodeScreen();
};

document.getElementById("btn-open-episodes").onclick = () => openEpisodeScreen();
document.getElementById("btn-back-from-episodes").onclick = () => showScreen("title");

document.getElementById("btn-continue").onclick = () => {
  const raw = localStorage.getItem("vn_kodekeras_auto");
  if (!raw) return;
  try {
    const parsed = JSON.parse(raw);
    if (!parsed || !STORY_DATA[parsed.currentSceneId]) {
      localStorage.removeItem("vn_kodekeras_auto");
      checkContinueButton();
      return;
    }
    gameState = parsed;
    gameState.mcName = cleanLoadedName(gameState.mcName);
    refreshAffectionHUD(0);
    showScreen("game");
    loadScene(gameState.currentSceneId, true);
  } catch (e) {
    localStorage.removeItem("vn_kodekeras_auto");
    checkContinueButton();
  }
};

document.getElementById("dialogue-box").onclick = (e) => {
  if (e.target.closest("#quick-menu")) return;
  advanceDialogue();
};

document.getElementById("btn-save").onclick = () => openSaveLoadModal("save");
document.getElementById("btn-load-ingame").onclick = () => openSaveLoadModal("load");
document.getElementById("btn-open-load").onclick = () => openSaveLoadModal("load");
document.getElementById("btn-close-saveload").onclick = () => {
  document.getElementById("modal-saveload").classList.add("hidden");
};

document.getElementById("btn-open-endings").onclick = () => openEndingsModal();
document.getElementById("btn-close-endings").onclick = () => {
  document.getElementById("modal-endings").classList.add("hidden");
};
document.getElementById("btn-close-cg").onclick = () => {
  document.getElementById("modal-cg-viewer").classList.add("hidden");
};

document.getElementById("btn-open-settings").onclick = () => {
  document.getElementById("modal-settings").classList.remove("hidden");
};
document.getElementById("btn-settings-ingame").onclick = () => {
  document.getElementById("modal-settings").classList.remove("hidden");
};
document.getElementById("btn-close-settings").onclick = () => {
  document.getElementById("modal-settings").classList.add("hidden");
};

const resetAllBtn = document.getElementById("btn-reset-all");
if (resetAllBtn) {
  resetAllBtn.onclick = () => resetAllProgress();
}

document.getElementById("bgm-volume").oninput = (e) => {
  settings.bgmVolume = parseFloat(e.target.value);
  if (bgmPlayer) bgmPlayer.volume = settings.bgmVolume;
  if (sfxPlayer) {
    sfxPlayer.volume = Math.min(1, settings.bgmVolume * 0.8);
    if (settings.bgmVolume <= 0) stopDialogSfx();
  }
};

document.getElementById("text-speed").oninput = (e) => {
  settings.textSpeed = parseInt(e.target.value, 10);
};

document.getElementById("btn-auto").onclick = (e) => {
  isAutoMode = !isAutoMode;
  e.target.style.background = isAutoMode ? "linear-gradient(135deg, #0284c7 0%, #38bdf8 100%)" : "";
  e.target.style.color = isAutoMode ? "#031024" : "";
  if (isAutoMode && !isTyping) advanceDialogue();
};

document.getElementById("btn-home").onclick = () => {
  isAutoMode = false;
  clearTimeout(autoTimer);
  clearInterval(typingTimer);
  isTyping = false;
  stopDialogSfx();
  const autoBtn = document.getElementById("btn-auto");
  autoBtn.style.background = "";
  autoBtn.style.color = "";
  showScreen("title");
};

document.getElementById("btn-history").onclick = () => {
  const logText = gameState.history
    .slice(-10)
    .map(item => `[${item.speaker}]: ${item.text}`)
    .join("\n\n");
  alert("=== RIWAYAT DIALOG TERAKHIR ===\n\n" + (logText || "Belum ada percakapan."));
};

document.getElementById("mc-name-input").addEventListener("keydown", (e) => {
  if (e.key === "Enter") document.getElementById("btn-confirm-name").click();
});

// Migrasi: pemain lama yang sudah True Clear tidak ikut terkunci
(function migrateProgress() {
  const e = getUnlockedEndings();
  if (e.includes("true_ep1")) markEpisodeDone("ep1", true);
  if (e.includes("true_ep2")) markEpisodeDone("ep2", true);
  if (e.includes("true_ep3")) markEpisodeDone("ep3", true);
})();

// Nama lama di localStorage yang tidak lolos filter dihapus, pemain diminta isi ulang
(function sanitizeStoredName() {
  const stored = localStorage.getItem("vn_kodekeras_mcname");
  if (stored && isMcNameBlocked(stored)) localStorage.removeItem("vn_kodekeras_mcname");
})();

// Inisialisasi Awal
refreshAffectionHUD(0);
checkContinueButton();