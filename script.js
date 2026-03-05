const coins = [
  {
    id: "athens-owl",
    name: "Athenische Eule",
    date: "ca. 440 v. Chr.",
    region: "Athen",
    epoch: "Antike",
    story:
      "Diese Silbermünze finanzierte Handel im Mittelmeer und trug die Eule der Göttin Athene als Symbol für Weisheit.",
  },
  {
    id: "roman-denarius",
    name: "Römischer Denar",
    date: "ca. 120 v. Chr.",
    region: "Rom",
    epoch: "Antike",
    story:
      "Der Denar war über Jahrhunderte die Leitwährung Roms und begleitete Legionen, Steuern und Fernhandel.",
  },
  {
    id: "byzantine-solidus",
    name: "Byzantinischer Solidus",
    date: "ca. 600 n. Chr.",
    region: "Konstantinopel",
    epoch: "Mittelalter",
    story:
      "Der goldene Solidus galt als besonders stabil und wurde von Europa bis in den Nahen Osten akzeptiert.",
  },
  {
    id: "venetian-ducat",
    name: "Venezianischer Dukat",
    date: "ca. 1450",
    region: "Venedig",
    epoch: "Renaissance",
    story:
      "Mit dem Dukat finanzierte Venedig seine Handelsflotten; die Münze stand für Vertrauen und maritime Macht.",
  },
  {
    id: "english-guinea",
    name: "Englische Guinea",
    date: "ca. 1700",
    region: "London",
    epoch: "Barock",
    story:
      "Die Guinea wurde in Großbritannien zum Prestige-Nennwert, vor allem für Luxusgüter und Auktionen.",
  },
  {
    id: "thaler",
    name: "Maria-Theresien-Taler",
    date: "ca. 1780",
    region: "Wien",
    epoch: "Klassik",
    story:
      "Der Taler wurde weit über Europa hinaus genutzt und blieb im Handel vieler Regionen über lange Zeit präsent.",
  },
];

const instrumentsByEpoch = {
  Antike: {
    name: "Aulos",
    detail: "Doppelrohrblattinstrument",
    sound: "assets/sounds/aulos.wav",
  },
  Mittelalter: {
    name: "Laute",
    detail: "Historische Schalenhalslaute",
    sound: "assets/sounds/laute.wav",
  },
  Renaissance: {
    name: "Viola da Gamba",
    detail: "Bogeninstrument der Renaissance",
    sound: "assets/sounds/viola.wav",
  },
  Barock: {
    name: "Cembalo",
    detail: "Tasteninstrument der Barockzeit",
    sound: "assets/sounds/cembalo.wav",
  },
  Klassik: {
    name: "Fortepiano",
    detail: "Frühes Klavier des 18. Jahrhunderts",
    sound: "assets/sounds/fortepiano.wav",
  },
};

const slot = document.getElementById("slot");
const statusEl = document.getElementById("status");
const coinList = document.getElementById("coinList");
const instrumentGrid = document.getElementById("instrumentGrid");
const usedCoinIds = new Set();

function createCoinSymbol(name) {
  return name
    .split(" ")
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join("");
}

function renderCoins() {
  coinList.innerHTML = "";

  const availableCoins = coins.filter((coin) => !usedCoinIds.has(coin.id));

  availableCoins.forEach((coin) => {
    const item = document.createElement("article");
    item.className = "coin";
    item.draggable = true;
    item.dataset.coinId = coin.id;
    item.innerHTML = `
      <div class="coin-disc" aria-hidden="true">${createCoinSymbol(coin.name)}</div>
      <div class="hover-info" aria-hidden="true">
        <div class="hover-title">${coin.name}</div>
        <div class="hover-meta">${coin.date}, ${coin.region}</div>
        <div class="hover-story">${coin.story}</div>
      </div>
    `;

    item.addEventListener("dragstart", (event) => {
      event.dataTransfer.setData("text/plain", coin.id);
      event.dataTransfer.effectAllowed = "move";
    });

    coinList.appendChild(item);
  });

  if (availableCoins.length === 0) {
    statusEl.textContent = "Alle Münzen wurden eingeworfen. ✨";
  }
}

function renderInstruments() {
  instrumentGrid.innerHTML = "";

  Object.entries(instrumentsByEpoch).forEach(([epoch, instrument]) => {
    const card = document.createElement("article");
    card.className = "instrument";
    card.dataset.epoch = epoch;
    card.innerHTML = `
      <div class="instrument-name">${instrument.name}</div>
      <div class="instrument-meta">${epoch}</div>
      <div class="instrument-meta">${instrument.detail}</div>
    `;

    instrumentGrid.appendChild(card);
  });
}

function highlightInstrument(epoch) {
  document.querySelectorAll(".instrument").forEach((card) => {
    card.classList.toggle("active", card.dataset.epoch === epoch);
  });
}

function playInstrumentSound(epoch) {
  const instrument = instrumentsByEpoch[epoch];
  if (!instrument) {
    return;
  }

  const audio = new Audio(instrument.sound);
  audio.currentTime = 0;
  audio.volume = 0.8;
  audio.play().catch(() => {
    statusEl.textContent = "Audio konnte nicht abgespielt werden. Bitte erneut versuchen.";
  });
}

async function handleCoinInsert(coinId) {
  const coin = coins.find((entry) => entry.id === coinId);

  if (!coin || usedCoinIds.has(coin.id)) {
    return;
  }

  const instrument = instrumentsByEpoch[coin.epoch];
  if (!instrument) {
    statusEl.textContent = "Für diese Münze ist kein Instrument hinterlegt.";
    return;
  }

  usedCoinIds.add(coin.id);
  highlightInstrument(coin.epoch);
  playInstrumentSound(coin.epoch);
  renderCoins();

  statusEl.textContent = `${coin.name} eingeworfen → ${instrument.name} erklingt.`;
}

function setupSlotEvents() {
  slot.addEventListener("dragover", (event) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = "move";
    slot.classList.add("over");
  });

  slot.addEventListener("dragleave", () => {
    slot.classList.remove("over");
  });

  slot.addEventListener("drop", async (event) => {
    event.preventDefault();
    slot.classList.remove("over");

    const droppedCoinId = event.dataTransfer.getData("text/plain");
    await handleCoinInsert(droppedCoinId);
  });
}

renderCoins();
renderInstruments();
setupSlotEvents();