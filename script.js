const leftQR = document.getElementById("left-qr");
const rightQR = document.getElementById("right-qr");

const terminalA = document.getElementById("terminal-a");
const terminalB = document.getElementById("terminal-b");

const centerZone = document.getElementById("center-zone");

const carrotImages = [
  "assets/qr_assets/carrot/01_carrot_micro_00flips.png",
  "assets/qr_assets/carrot/02_carrot_micro_01flips.png",
  "assets/qr_assets/carrot/03_carrot_micro_02flips.png",
  "assets/qr_assets/carrot/04_carrot_micro_03flips.png",
  "assets/qr_assets/carrot/05_carrot_micro_04flips.png",
  "assets/qr_assets/carrot/06_carrot_micro_05flips.png",
  "assets/qr_assets/carrot/07_carrot_micro_07flips.png",
  "assets/qr_assets/carrot/08_carrot_micro_09flips.png",
  "assets/qr_assets/carrot/09_carrot_micro_11flips.png",
  "assets/qr_assets/carrot/10_carrot_micro_13flips.png",
  "assets/qr_assets/carrot/11_carrot_micro_16flips.png",
  "assets/qr_assets/carrot/12_carrot_micro_19flips.png",
  "assets/qr_assets/carrot/13_carrot_micro_22flips.png",
  "assets/qr_assets/carrot/14_carrot_micro_26flips.png",
  "assets/qr_assets/carrot/15_carrot_micro_30flips.png"
];

const turnipImages = [
  "assets/qr_assets/turnip/01_turnip_micro_00flips.png",
  "assets/qr_assets/turnip/02_turnip_micro_01flips.png",
  "assets/qr_assets/turnip/03_turnip_micro_02flips.png",
  "assets/qr_assets/turnip/04_turnip_micro_03flips.png",
  "assets/qr_assets/turnip/05_turnip_micro_04flips.png",
  "assets/qr_assets/turnip/06_turnip_micro_05flips.png",
  "assets/qr_assets/turnip/07_turnip_micro_07flips.png",
  "assets/qr_assets/turnip/08_turnip_micro_09flips.png",
  "assets/qr_assets/turnip/09_turnip_micro_11flips.png",
  "assets/qr_assets/turnip/10_turnip_micro_13flips.png",
  "assets/qr_assets/turnip/11_turnip_micro_16flips.png",
  "assets/qr_assets/turnip/12_turnip_micro_19flips.png",
  "assets/qr_assets/turnip/13_turnip_micro_22flips.png",
  "assets/qr_assets/turnip/14_turnip_micro_26flips.png",
  "assets/qr_assets/turnip/15_turnip_micro_30flips.png"
];

const unreadableImages = [
  "assets/qr_assets/unreadable/01_unreadable_micro_00flips.png",
  "assets/qr_assets/unreadable/02_unreadable_micro_01flips.png",
  "assets/qr_assets/unreadable/03_unreadable_micro_02flips.png",
  "assets/qr_assets/unreadable/04_unreadable_micro_03flips.png",
  "assets/qr_assets/unreadable/05_unreadable_micro_04flips.png",
  "assets/qr_assets/unreadable/06_unreadable_micro_05flips.png",
  "assets/qr_assets/unreadable/07_unreadable_micro_07flips.png",
  "assets/qr_assets/unreadable/08_unreadable_micro_09flips.png",
  "assets/qr_assets/unreadable/09_unreadable_micro_11flips.png",
  "assets/qr_assets/unreadable/10_unreadable_micro_13flips.png",
  "assets/qr_assets/unreadable/11_unreadable_micro_16flips.png",
  "assets/qr_assets/unreadable/12_unreadable_micro_19flips.png",
  "assets/qr_assets/unreadable/13_unreadable_micro_22flips.png",
  "assets/qr_assets/unreadable/14_unreadable_micro_26flips.png",
  "assets/qr_assets/unreadable/15_unreadable_micro_30flips.png"
];

const carrotVoice = "assets/voice/carrot.mp3";
const turnipVoice = "assets/voice/turnip.mp3";

const estragonLines = [
  "배가 고프다.",
  "다른 건 없냐?",
  "그럼 당근이나 하나 다오.",
  "이건 순무 아냐?"
];

const vladimirLines = [
  "당근 먹을래?",
  "순무가 몇 개 있을 거다.",
  "난 당근인 줄 알았지."
];

let leftState = "";
let rightState = "";

let currentEstragonLine = randomItem(estragonLines);
let currentVladimirLine = randomItem(vladimirLines);

let lastA = "";
let lastB = "";

let currentAudio = null;
let mouseTarget = null;

function randomItem(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function chooseLeft() {
  if (Math.random() < 0.75) {
    return {
      img: randomItem(carrotImages),
      state: "decoded: 당근"
    };
  }

  return {
    img: randomItem(unreadableImages),
    state: "unreadable"
  };
}

function chooseRight() {
  if (Math.random() < 0.75) {
    return {
      img: randomItem(turnipImages),
      state: "decoded: 순무"
    };
  }

  return {
    img: randomItem(unreadableImages),
    state: "unreadable"
  };
}

function setLeft() {
  const chosen = chooseLeft();
  leftQR.src = chosen.img;
  leftState = chosen.state;
}

function setRight() {
  const chosen = chooseRight();
  rightQR.src = chosen.img;
  rightState = chosen.state;
}

function updateCenterLines() {
  currentEstragonLine = randomItem(estragonLines);
  currentVladimirLine = randomItem(vladimirLines);
}

function playVoice(text) {
  let src = null;

  if (text === "decoded: 당근") src = carrotVoice;
  if (text === "decoded: 순무") src = turnipVoice;

  if (!src) return;

  if (currentAudio) {
    currentAudio.pause();
    currentAudio.currentTime = 0;
  }

  currentAudio = new Audio(src);
  currentAudio.play().catch(() => {});
}

function writeA(text) {
  if (text === lastA) return;

  terminalA.textContent = text;
  playVoice(text);

  lastA = text;
}

function writeB(text) {
  if (text === lastB) return;

  terminalB.textContent = text;
  playVoice(text);

  lastB = text;
}

function updateOutput() {
  if (mouseTarget === "center") {
    writeA(currentEstragonLine);
    writeB(currentVladimirLine);
    return;
  }

  if (mouseTarget === "left") {
    writeA(leftState);
    writeB("");
    return;
  }

  if (mouseTarget === "right") {
    writeA("");
    writeB(rightState);
    return;
  }

  writeA("");
  writeB("");
}

leftQR.addEventListener("mouseenter", () => {
  mouseTarget = "left";
});

leftQR.addEventListener("mouseleave", () => {
  mouseTarget = null;
});

rightQR.addEventListener("mouseenter", () => {
  mouseTarget = "right";
});

rightQR.addEventListener("mouseleave", () => {
  mouseTarget = null;
});

centerZone.addEventListener("mouseenter", () => {
  mouseTarget = "center";
});

centerZone.addEventListener("mouseleave", () => {
  mouseTarget = null;
});

setLeft();
setRight();

setInterval(() => {
  setLeft();
}, randomInterval(120, 280));

setInterval(() => {
  setRight();
}, randomInterval(120, 280));

setInterval(() => {
  updateCenterLines();
}, randomInterval(450, 900));

function randomInterval(min, max) {
  return Math.floor(
    Math.random() * (max - min + 1)
  ) + min;
}

function loop() {
  updateOutput();
  requestAnimationFrame(loop);
}

loop();