const coins = [
  {
    id: "coin-rome",
    name: "Denarius",
    place: "Rom",
    year: "100 v. Chr.",
    epoch: "Antike",
    image: "assets/coins/1 Coin.png",
  },
  {
    id: "coin-byzantium",
    name: "Solidus",
    place: "Konstantinopel",
    year: "500",
    epoch: "Spätantike",
    image: "assets/coins/2 Coin.png",
  },
  {
    id: "coin-china",
    name: "Kaiyuan Tongbao",
    place: "Chang'an",
    year: "700 n. Chr.",
    epoch: "Frühmittelalter",
    image: "assets/coins/3 Coin.png",
  },
  {
    id: "coin-england",
    name: "Silver Penny",
    place: "London",
    year: "1150",
    epoch: "Hochmittelalter",
    image: "assets/coins/4 Coin.png",
  },
  {
    id: "coin-venice",
    name: "Dukat",
    place: "Venedig",
    year: "1550",
    epoch: "Renaissance",
    image: "assets/coins/5 Coin.png",
  },
  {
    id: "coin-carolus-ii",
    name: "Carolus II",
    place: "Spanien",
    year: "1680",
    epoch: "Barock",
    image: "assets/coins/6 Sound.png",
  },
  {
    id: "coin-austria",
    name: "Taler",
    place: "Wien",
    year: "1770",
    epoch: "Klassik",
    image: "assets/coins/7 Sound.png",
  },
  {
    id: "coin-prussia",
    name: "Vereinstaler",
    place: "Berlin",
    year: "1850",
    epoch: "Romantik",
    image: "assets/coins/8 Sound.png",
  },
  {
    id: "coin-france",
    name: "5 Franc",
    place: "Paris",
    year: "1890",
    epoch: "Industriezeit",
    image: "assets/coins/five-franc.png",
  },
  {
    id: "coin-modern",
    name: "Euro",
    place: "Frankfurt",
    year: "2020",
    epoch: "Moderne",
    image: "https://placehold.co/140x140/BED6F5/1E3A5F?text=Euro",
  },
  {
    id: "coin-future",
    name: "Neo Token",
    place: "Tokio",
    year: "2090",
    epoch: "Zukunft",
    image: "https://placehold.co/140x140/C6FFD9/1C6A3E?text=Neo",
  },
];

const instrumentsByEpoch = {
  Antike: {
    name: "Beale Trumpet",
    image: "assets/instruments/1 Instrument.png",
    sound: "assets/sounds/1 Sound.mp3",
  },
  Spätantike: {
    name: "Adam Beyer Pianoforte",
    image: "assets/instruments/2 Instrument.png",
    sound: "assets/sounds/2 Sound.mp3",
  },
  Frühmittelalter: {
    name: "Military Serpent",
    image: "assets/instruments/3 Instrument.png",
    sound: "assets/sounds/3 Sound.mp3",
  },
  Hochmittelalter: {
    name: "Bressan Treble Recorder",
    image: "assets/instruments/4 Instrument.png",
    sound: "assets/sounds/4 Sound.mp3",
  },
  Renaissance: {
    name: "Edouare Saxophone",
    image: "assets/instruments/5 Instrument.png",
    sound: "assets/sounds/5 Sound.mp3",
  },
  Barock: {
    name: "Bedrossian Oud",
    image: "assets/instruments/6 Instrument.png",
    sound: "assets/sounds/6 Sound.mp3",
  },
  Klassik: {
    name: "Hass Clavichord",
    image: "assets/instruments/7 Instrument.png",
    sound: "assets/sounds/7 Sound.mp3",
  },
  Romantik: {
    name: "Early Romantic Guitar",
    image: "assets/instruments/8 Instrument.png",
    sound: "assets/sounds/8 Sound.mp3",
  },
  Industriezeit: {
    name: "Klavier",
    image: "https://placehold.co/120x120/ECEBFF/4E46A6?text=Klavier",
    sound: "assets/sounds/klavier.wav",
  },
  Moderne: {
    name: "Synthesizer",
    image: "https://placehold.co/120x120/E4FFD9/2F7D32?text=Synth",
    sound: "assets/sounds/synth.wav",
  },
  Zukunft: {
    name: "Laser Harp",
    image: "https://placehold.co/120x120/DDFDFF/247A86?text=Laser",
    sound: "assets/sounds/laser.wav",
  },
};

const displayedEpochs = [
  "Antike",
  "Spätantike",
  "Frühmittelalter",
  "Hochmittelalter",
  "Renaissance",
  "Barock",
  "Klassik",
  "Romantik",
];
const displayedEpochSet = new Set(displayedEpochs);

const ledMessageByCoinId = {
  // Hier kannst du die LED-Texte pro Münze direkt selbst ändern.
  // Schlüssel = coin.id aus dem coins-Array oben.
  // Beispiel: "coin-rome": "Dein eigener Text..."
  "coin-rome": "Both this coin and the trumpet originated in London, England, 1667. While the silver coin bears the portrait of King Charles II, this trumpet was crafted and played by his very own British court trumpeter, Simon Beale.",
  "coin-byzantium": "Circulated in 1779, London, Britain, the George III Silver Coin (RMM 981) bears the King’s portrait as a symbol of the 18th-century Empire’s power and wealth. In that same year, the Square Piano was meticulously handcrafted in London by Adam Beyer.",
  "coin-china": "The George III Gold Coin (RMM 10033) was minted in London, Britain in 1815. In that same year, the Military Serpent was handcrafted in London by the maker Thomas Key.",
  "coin-england": "The George I Gold Coin (RMM 348) was minted in London, Britain in 1720. In that same era, the Bressan Recorder was masterfully handcrafted in London by the legendary Peter Bressan, its exceptional tone representing the pinnacle of Baroque woodwind craftsmanship.",
  "coin-venice": "Both objects belong to early 20th-century France. The 100 Francs gold coin was minted in Paris in 1905 during the Third Republic, while Adolphe Sax’s saxophones represent French instrument innovation of the same modern industrial era.",
  "coin-carolus-ii": "Both objects belong to Lebanon in the late 1960s–early 1970s. The 10 Qirush coin circulated between 1968 and 1975, while this Bedrossian oud was made around 1971 in Lebanon.",
  "coin-austria": "Both objects date to 1743 and originate from German-speaking regions. The 4 Heller coin was issued in Aachen, while the Hass clavichord was built in Hamburg in the same year.",
  "coin-prussia": "Both the coin and the Romantic guitar belong to the year 1830. The coin was minted in France in 1830 under Charles X, while the early Romantic guitar reached a stable and widely used form around 1790–1830. This instrument represents the musical soundscape of the same historical moment.",
};

const ledMessageByEpoch = {
  Antike: ledMessageByCoinId["coin-rome"],
  Spätantike: ledMessageByCoinId["coin-byzantium"],
  Frühmittelalter: ledMessageByCoinId["coin-china"],
  Hochmittelalter: ledMessageByCoinId["coin-england"],
  Renaissance: ledMessageByCoinId["coin-venice"],
  Barock: ledMessageByCoinId["coin-carolus-ii"],
  Klassik: ledMessageByCoinId["coin-austria"],
  Romantik: ledMessageByCoinId["coin-prussia"],
};

const slot = document.getElementById("slot");
const statusEl = document.getElementById("status");
const coinDisplayEl = document.getElementById("coinDisplay");
const coinList = document.getElementById("coinList");
const instrumentGrid = document.getElementById("instrumentGrid");
const machineWindow = document.querySelector(".machine-window");
const slotModule = document.querySelector(".machine-right-column");
const introScreen = document.getElementById("introScreen");
const introCoin = document.getElementById("introCoin");
const usedCoinIds = new Set();
const revealedEpochs = new Set();
const soundCache = new Map();
let isInsertingCoin = false;
let draggingCoinId = null;

let audioContext;

function setStatusText(message) {
  if (statusEl) {
    statusEl.textContent = message;
  }
}

function setLedText(message) {
  if (coinDisplayEl) {
    coinDisplayEl.textContent = message;
  }
}

function printReceipt(message) {
  setStatusText(message);
}

function getLedMessage(coin, instrument) {
  return (
    ledMessageByCoinId[coin.id] ||
    ledMessageByEpoch[coin.epoch] ||
    `${coin.name} (${coin.year}) resonates with ${instrument.name} from ${coin.epoch}.`
  );
}

function getAudioContext() {
  if (!audioContext) {
    audioContext = new (window.AudioContext || window.webkitAudioContext)();
  }
  return audioContext;
}

function renderCoins() {
  coinList.innerHTML = "";

  const visibleCoins = coins.filter((coin) => displayedEpochSet.has(coin.epoch));

  visibleCoins.forEach((coin) => {
    const isUsed = usedCoinIds.has(coin.id);
    const item = document.createElement("article");
    item.className = "coin";
    item.draggable = !isUsed;
    item.dataset.coinId = coin.id;
    if (isUsed) {
      item.classList.add("coin-used");
      item.setAttribute("aria-hidden", "true");
    }
    item.innerHTML = `
      <img class="coin-image" src="${coin.image}" alt="Münze ${coin.name}" draggable="false" />
    `;

    if (!isUsed) {
      item.addEventListener("dragstart", (event) => {
        draggingCoinId = coin.id;
        event.dataTransfer.setData("text/plain", coin.id);
        event.dataTransfer.effectAllowed = "move";
        const coinImg = item.querySelector(".coin-image");
        if (coinImg && event.dataTransfer?.setDragImage) {
          const dragProxy = coinImg.cloneNode(true);
          dragProxy.style.position = "fixed";
          dragProxy.style.left = "-9999px";
          dragProxy.style.top = "-9999px";
          dragProxy.style.width = `${coinImg.width}px`;
          dragProxy.style.height = `${coinImg.height}px`;
          dragProxy.style.margin = "0";
          dragProxy.style.opacity = "1";
          dragProxy.style.pointerEvents = "none";
          dragProxy.style.transform = "none";
          dragProxy.style.filter = "none";
          dragProxy.style.zIndex = "9999";
          document.body.appendChild(dragProxy);
          event.dataTransfer.setDragImage(dragProxy, coinImg.width / 2, coinImg.height / 2);
          requestAnimationFrame(() => dragProxy.remove());
        }
        item.classList.add("dragging");
        slot.classList.add("over");
        slotModule?.classList.add("over");
      });

      item.addEventListener("dragend", () => {
        draggingCoinId = null;
        item.classList.remove("dragging");
        slot.classList.remove("over");
        slotModule?.classList.remove("over");
      });

      item.addEventListener("click", async () => {
        if (isInsertingCoin || usedCoinIds.has(coin.id)) return;
        isInsertingCoin = true;

        try {
          await animateCoinToSlot(item);
          await handleCoinInsert(coin.id);
        } finally {
          isInsertingCoin = false;
        }
      });
    }

    coinList.appendChild(item);
  });

  if (visibleCoins.length > 0 && visibleCoins.every((coin) => usedCoinIds.has(coin.id))) {
    printReceipt("All coins inserted. The machine has no more pairings.");
  }
}

function renderInstruments() {
  instrumentGrid.innerHTML = "";
  displayedEpochs.forEach((epoch) => {
    const instrument = instrumentsByEpoch[epoch];
    if (!instrument) {
      return;
    }

    const card = document.createElement("div");
    card.className = "instrument";
    if (!revealedEpochs.has(epoch)) {
      card.classList.add("is-locked");
    }
    card.dataset.epoch = epoch;
    card.innerHTML = `
      <img class="instrument-image" src="${instrument.image}" alt="Instrument ${instrument.name}" />
      <div class="instrument-label" aria-hidden="true">${instrument.name}</div>
    `;
    instrumentGrid.appendChild(card);
  });
}

function revealInstrument(epoch) {
  revealedEpochs.add(epoch);
  const targetCard = document.querySelector(`.instrument[data-epoch="${epoch}"]`);
  if (targetCard) {
    targetCard.classList.remove("just-revealed");
    void targetCard.offsetWidth;
    targetCard.classList.remove("is-locked");
    targetCard.classList.add("just-revealed");
    setTimeout(() => targetCard.classList.remove("just-revealed"), 980);
  }

  if (instrumentGrid) {
    instrumentGrid.classList.remove("reveal-burst");
    void instrumentGrid.offsetWidth;
    instrumentGrid.classList.add("reveal-burst");
    setTimeout(() => instrumentGrid.classList.remove("reveal-burst"), 520);
  }
}

function highlightInstrument(epoch) {
  document.querySelectorAll(".instrument").forEach((card) => {
    card.classList.toggle("active", card.dataset.epoch === epoch);
  });
}

function playTone(ctx, { frequency, type = "sine", start = 0, duration = 0.25, gain = 0.1 }) {
  const oscillator = ctx.createOscillator();
  const gainNode = ctx.createGain();

  oscillator.type = type;
  oscillator.frequency.setValueAtTime(frequency, ctx.currentTime + start);

  gainNode.gain.setValueAtTime(0.0001, ctx.currentTime + start);
  gainNode.gain.exponentialRampToValueAtTime(gain, ctx.currentTime + start + 0.03);
  gainNode.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + start + duration);

  oscillator.connect(gainNode);
  gainNode.connect(ctx.destination);

  oscillator.start(ctx.currentTime + start);
  oscillator.stop(ctx.currentTime + start + duration + 0.05);
}

function playResonancePing() {
  const ctx = getAudioContext();
  const now = ctx.currentTime;

  const oscillator = ctx.createOscillator();
  const filter = ctx.createBiquadFilter();
  const delay = ctx.createDelay();
  const feedback = ctx.createGain();
  const dryGain = ctx.createGain();
  const wetGain = ctx.createGain();
  const pingGain = ctx.createGain();

  oscillator.type = "triangle";
  oscillator.frequency.setValueAtTime(196, now);
  oscillator.frequency.exponentialRampToValueAtTime(155, now + 0.32);

  filter.type = "lowpass";
  filter.frequency.setValueAtTime(980, now);
  filter.Q.setValueAtTime(1.2, now);

  delay.delayTime.setValueAtTime(0.14, now);
  feedback.gain.setValueAtTime(0.22, now);
  dryGain.gain.setValueAtTime(0.12, now);
  wetGain.gain.setValueAtTime(0.1, now);

  pingGain.gain.setValueAtTime(0.0001, now);
  pingGain.gain.exponentialRampToValueAtTime(0.16, now + 0.03);
  pingGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.9);

  oscillator.connect(filter);
  filter.connect(pingGain);

  pingGain.connect(dryGain);
  dryGain.connect(ctx.destination);

  pingGain.connect(delay);
  delay.connect(feedback);
  feedback.connect(delay);
  delay.connect(wetGain);
  wetGain.connect(ctx.destination);

  oscillator.start(now);
  oscillator.stop(now + 1);
}

function playInstrumentSound(epoch) {
  const instrument = instrumentsByEpoch[epoch];
  if (!instrument) return;

  const soundPath = instrument.sound;
  if (soundPath) {
    let baseAudio = soundCache.get(soundPath);

    if (!baseAudio) {
      baseAudio = new Audio(soundPath);
      baseAudio.preload = "auto";
      soundCache.set(soundPath, baseAudio);
    }

    const sampleAudio = baseAudio.cloneNode();
    sampleAudio.currentTime = 0;
    sampleAudio.volume = 0.8;

    sampleAudio.play().catch(() => {
      playFallbackSynth(epoch);
    });
    return;
  }

  playFallbackSynth(epoch);
}

function playFallbackSynth(epoch) {
  const ctx = getAudioContext();
  const now = ctx.currentTime;

  const filter = ctx.createBiquadFilter();
  filter.type = "lowpass";
  filter.frequency.setValueAtTime(1400, now);
  filter.Q.setValueAtTime(0.8, now);

  const delay = ctx.createDelay();
  delay.delayTime.setValueAtTime(0.19, now);

  const feedback = ctx.createGain();
  feedback.gain.setValueAtTime(0.2, now);

  const dry = ctx.createGain();
  dry.gain.setValueAtTime(0.12, now);

  const wet = ctx.createGain();
  wet.gain.setValueAtTime(0.08, now);

  filter.connect(dry);
  dry.connect(ctx.destination);
  filter.connect(delay);
  delay.connect(feedback);
  feedback.connect(delay);
  delay.connect(wet);
  wet.connect(ctx.destination);

  const patterns = {
    Antike: [
      { frequency: 440, type: "triangle", duration: 0.24 },
      { frequency: 523.25, type: "triangle", start: 0.25, duration: 0.24 },
      { frequency: 659.25, type: "triangle", start: 0.5, duration: 0.34 },
    ],
    Spätantike: [
      { frequency: 349.23, type: "triangle", duration: 0.22 },
      { frequency: 440, type: "triangle", start: 0.22, duration: 0.22 },
      { frequency: 523.25, type: "triangle", start: 0.46, duration: 0.3 },
    ],
    Frühmittelalter: [
      { frequency: 293.66, type: "sawtooth", duration: 0.22, gain: 0.07 },
      { frequency: 349.23, type: "sawtooth", start: 0.2, duration: 0.22, gain: 0.07 },
      { frequency: 440, type: "sawtooth", start: 0.42, duration: 0.3, gain: 0.07 },
    ],
    Hochmittelalter: [
      { frequency: 261.63, type: "sawtooth", duration: 0.2, gain: 0.07 },
      { frequency: 329.63, type: "sawtooth", start: 0.2, duration: 0.2, gain: 0.07 },
      { frequency: 392, type: "sawtooth", start: 0.42, duration: 0.3, gain: 0.07 },
    ],
    Renaissance: [
      { frequency: 392, type: "triangle", duration: 0.2 },
      { frequency: 493.88, type: "triangle", start: 0.18, duration: 0.2 },
      { frequency: 587.33, type: "triangle", start: 0.36, duration: 0.28 },
    ],
    Barock: [
      { frequency: 329.63, type: "square", duration: 0.2, gain: 0.05 },
      { frequency: 392, type: "square", start: 0.2, duration: 0.2, gain: 0.05 },
      { frequency: 523.25, type: "square", start: 0.42, duration: 0.3, gain: 0.05 },
    ],
    Klassik: [
      { frequency: 261.63, type: "sine", duration: 0.24 },
      { frequency: 329.63, type: "sine", start: 0.24, duration: 0.24 },
      { frequency: 493.88, type: "sine", start: 0.5, duration: 0.32 },
    ],
    Romantik: [
      { frequency: 293.66, type: "triangle", duration: 0.24 },
      { frequency: 440, type: "triangle", start: 0.24, duration: 0.24 },
      { frequency: 587.33, type: "triangle", start: 0.5, duration: 0.34 },
    ],
    Industriezeit: [
      { frequency: 261.63, type: "sine", duration: 0.3 },
      { frequency: 329.63, type: "sine", start: 0.31, duration: 0.3 },
      { frequency: 392, type: "sine", start: 0.62, duration: 0.38 },
    ],
    Moderne: [
      { frequency: 220, type: "square", duration: 0.2, gain: 0.05 },
      { frequency: 440, type: "square", start: 0.2, duration: 0.2, gain: 0.05 },
      { frequency: 880, type: "square", start: 0.4, duration: 0.28, gain: 0.05 },
    ],
    Zukunft: [
      { frequency: 330, type: "square", duration: 0.14, gain: 0.04 },
      { frequency: 660, type: "square", start: 0.14, duration: 0.14, gain: 0.04 },
      { frequency: 990, type: "square", start: 0.28, duration: 0.14, gain: 0.04 },
      { frequency: 1320, type: "triangle", start: 0.42, duration: 0.24, gain: 0.05 },
    ],
  };

  const notes = patterns[epoch];
  if (!notes) return;

  notes.forEach((note) => {
    const oscillator = ctx.createOscillator();
    const gainNode = ctx.createGain();

    oscillator.type = note.type || "sine";
    oscillator.frequency.setValueAtTime(note.frequency, now + (note.start || 0));

    const start = now + (note.start || 0);
    const duration = note.duration || 0.25;
    const gain = note.gain || 0.08;

    gainNode.gain.setValueAtTime(0.0001, start);
    gainNode.gain.exponentialRampToValueAtTime(gain, start + 0.02);
    gainNode.gain.exponentialRampToValueAtTime(0.0001, start + duration + 0.25);

    oscillator.connect(gainNode);
    gainNode.connect(filter);
    oscillator.start(start);
    oscillator.stop(start + duration + 0.3);
  });
}

function triggerCalculationPulse() {
  if (machineWindow) {
    machineWindow.classList.remove("calculating");
    void machineWindow.offsetWidth;
    machineWindow.classList.add("calculating");
  }

  if (slot) {
    slot.classList.remove("pulse");
    void slot.offsetWidth;
    slot.classList.add("pulse");
    setTimeout(() => slot.classList.remove("pulse"), 800);
  }
}

function animateCoinToSlot(coinElement) {
  return new Promise((resolve) => {
    const coinImage = coinElement.querySelector(".coin-image");
    if (!coinImage || !slot) {
      resolve();
      return;
    }

    const coinRect = coinImage.getBoundingClientRect();
    const slotRect = slot.getBoundingClientRect();

    const ghost = coinImage.cloneNode(true);
    ghost.style.position = "fixed";
    ghost.style.left = `${coinRect.left}px`;
    ghost.style.top = `${coinRect.top}px`;
    ghost.style.width = `${coinRect.width}px`;
    ghost.style.height = `${coinRect.height}px`;
    ghost.style.margin = "0";
    ghost.style.zIndex = "9999";
    ghost.style.pointerEvents = "none";
    ghost.style.transition = "transform 420ms ease-in, opacity 420ms ease-in";
    document.body.appendChild(ghost);

    const targetX = slotRect.left + slotRect.width / 2 - (coinRect.left + coinRect.width / 2);
    const targetY = slotRect.top + slotRect.height / 2 - (coinRect.top + coinRect.height / 2);

    const viewportCenterX = window.innerWidth / 2;
    const viewportCenterY = window.innerHeight / 2;
    const centerX = viewportCenterX - (coinRect.left + coinRect.width / 2);
    const centerY = viewportCenterY - (coinRect.top + coinRect.height / 2);

    const centerScale = Math.max(2.8, Math.min(4.2, Math.min(window.innerWidth, window.innerHeight) / 220));

    const animation = ghost.animate(
      [
        { transform: "translate3d(0, 0, 0) scale(1)", opacity: 1, offset: 0 },
        { transform: `translate3d(${centerX}px, ${centerY}px, 0) scale(${centerScale})`, opacity: 1, offset: 0.55 },
        { transform: `translate3d(${centerX}px, ${centerY}px, 0) scale(${centerScale})`, opacity: 1, offset: 0.82 },
        {
          transform: `translate3d(${centerX + (targetX - centerX) * 0.82}px, ${centerY + (targetY - centerY) * 0.82}px, 0) scale(0.72)`,
          opacity: 0.92,
          offset: 0.94,
        },
        { transform: `translate3d(${targetX}px, ${targetY}px, 0) scale(0.25)`, opacity: 0.12, offset: 1 },
      ],
      {
        duration: 1680,
        easing: "cubic-bezier(0.18, 0.72, 0.28, 1)",
        fill: "forwards",
      }
    );

    animation.addEventListener("finish", () => {
      ghost.remove();
      resolve();
    });
  });
}

async function handleCoinInsert(coinId) {
  const coin = coins.find((entry) => entry.id === coinId);

  if (!coin) {
    printReceipt("Unknown coin. Please try again.");
    return;
  }

  if (usedCoinIds.has(coin.id)) {
    printReceipt("This coin was already used.");
    return;
  }

  const instrument = instrumentsByEpoch[coin.epoch];
  if (!instrument) {
    printReceipt(`No instrument was mapped for ${coin.epoch}.`);
    return;
  }

  if (audioContext?.state === "suspended") {
    await audioContext.resume();
  }

  playResonancePing();
  revealInstrument(coin.epoch);
  highlightInstrument(coin.epoch);
  playInstrumentSound(coin.epoch);
  triggerCalculationPulse();
  usedCoinIds.add(coin.id);
  renderCoins();

  setLedText(getLedMessage(coin, instrument));
  printReceipt(`${coin.name} inserted.`);
}

function setupSlotEvents() {
  const dropTargets = [slot, slotModule].filter(Boolean);

  dropTargets.forEach((target) => {
    target.addEventListener("dragover", (event) => {
      event.preventDefault();
      if (event.dataTransfer) {
        event.dataTransfer.dropEffect = "move";
      }
      slot.classList.add("over");
      slotModule?.classList.add("over");
    });

    target.addEventListener("dragleave", () => {
      slot.classList.remove("over");
      slotModule?.classList.remove("over");
    });

    target.addEventListener("drop", async (event) => {
      event.preventDefault();
      slot.classList.remove("over");
      slotModule?.classList.remove("over");

      const droppedCoinId = event.dataTransfer?.getData("text/plain") || draggingCoinId;
      draggingCoinId = null;
      if (!droppedCoinId) {
        return;
      }

      await handleCoinInsert(droppedCoinId);
    });
  });

  slot.addEventListener("dragenter", (event) => {
    event.preventDefault();
    slot.classList.add("over");
  });
}

function setupIntroTransition() {
  if (!introScreen || !introCoin) {
    document.body.classList.remove("intro-active");
    document.body.classList.add("intro-done");
    return;
  }

  const start = () => {
    if (document.body.classList.contains("intro-transition") || document.body.classList.contains("intro-done")) {
      return;
    }

    document.body.classList.add("intro-transition");

    setTimeout(() => {
      document.body.classList.remove("intro-active", "intro-transition");
      document.body.classList.add("intro-done");
      introScreen.remove();
    }, 1120);
  };

  introCoin.addEventListener("click", start);
  introCoin.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      start();
    }
  });
}

renderCoins();
renderInstruments();
setupSlotEvents();
setupIntroTransition();
