
const defaultData = {
  partner: null,
  level: 1,
  hp: 100,
  exp: 0,
  hunger: 100,
  attribute: "---"
};

let data = JSON.parse(
  localStorage.getItem("digivice_data")
) || defaultData;

const partners = {
  agumon: {
    name: "AGUMON",
    attribute: "VACCINE",
    stage: "ROOKIE",
    symbol: "🔥"
  },
  gabumon: {
    name: "GABUMON",
    attribute: "DATA",
    stage: "ROOKIE",
    symbol: "❄️"
  },
  patamon: {
    name: "PATAMON",
    attribute: "DATA",
    stage: "ROOKIE",
    symbol: "🪽"
  }
};

function saveData() {
  localStorage.setItem(
    "digivice_data",
    JSON.stringify(data)
  );
}

function message(text) {
  document.getElementById("message").textContent = text;
}

function updateDisplay() {
  const hp = document.getElementById("hpBar");
  const exp = document.getElementById("expBar");
  const hunger = document.getElementById("hungerBar");

  document.getElementById("hpValue").textContent = data.hp;
  document.getElementById("expValue").textContent = data.exp;
  document.getElementById("hungerValue").textContent = data.hunger;

  hp.style.width = data.hp + "%";
  exp.style.width = data.exp + "%";
  hunger.style.width = data.hunger + "%";

  document.getElementById("levelValue").textContent =
    String(data.level).padStart(2, "0");

  if (data.partner) {
    const p = partners[data.partner];

    document.getElementById("partnerName").textContent = p.name;
    document.getElementById("partnerStage").textContent = p.stage;
    document.getElementById("attributeValue").textContent = p.attribute;

    document.getElementById("partnerImage").innerHTML = `
      <div class="scanline"></div>
      <div class="partner-placeholder">${p.symbol}</div>
      <div class="partner-label">${p.name}</div>
    `;
  } else {
    document.getElementById("partnerName").textContent = "UNKNOWN";
    document.getElementById("partnerStage").textContent = "NOT SELECTED";
    document.getElementById("attributeValue").textContent = "---";
  }

  saveData();
}

function showPage(page) {
  if (page === "partner") {
    if (data.partner) {
      message("YOUR PARTNER: " + partners[data.partner].name);
    } else {
      const choice = prompt(
        "Pilih partner:\n1. Agumon\n2. Gabumon\n3. Patamon"
      );

      const selections = {
        "1": "agumon",
        "2": "gabumon",
        "3": "patamon"
      };

      if (selections[choice]) {
        data.partner = selections[choice];
        data.attribute = partners[data.partner].attribute;
        message("PARTNER INITIALIZED!");
      } else {
        message("PARTNER SELECTION CANCELLED.");
      }
    }
  }

  else if (page === "training") {
    if (!data.partner) {
      message("SELECT A PARTNER FIRST!");
      return;
    }

    if (data.hunger < 10) {
      message("PARTNER IS TOO HUNGRY!");
      return;
    }

    data.exp += 20;
    data.hunger = Math.max(0, data.hunger - 10);
    data.hp = Math.max(0, data.hp - 5);

    if (data.exp >= 100) {
      data.level++;
      data.exp -= 100;
      data.hp = 100;
      message("LEVEL UP! YOUR PARTNER IS STRONGER!");
    } else {
      message("TRAINING COMPLETE! +20 EXP");
    }
  }

  else if (page === "battle") {
    if (!data.partner) {
      message("SELECT A PARTNER FIRST!");
      return;
    }

    if (data.hp < 10) {
      message("NOT ENOUGH HP TO BATTLE!");
      return;
    }

    data.hp = Math.max(0, data.hp - 15);
    data.exp += 25;

    if (data.exp >= 100) {
      data.level++;
      data.exp -= 100;
      message("BATTLE WON! LEVEL UP!");
    } else {
      message("BATTLE WON! +25 EXP");
    }
  }

  else if (page === "collection") {
    message("DIGITAL DATABASE - MORE DATA COMING SOON.");
  }

  updateDisplay();
}

function feedPartner() {
  if (!data.partner) {
    message("SELECT A PARTNER FIRST!");
    return;
  }

  if (data.hunger >= 100) {
    message("YOUR PARTNER IS ALREADY FULL!");
    return;
  }

  data.hunger = Math.min(100, data.hunger + 25);
  data.hp = Math.min(100, data.hp + 10);

  message("PARTNER FED SUCCESSFULLY!");

  updateDisplay();
}

// Jam digital
function updateClock() {
  const now = new Date();

  document.getElementById("clock").textContent =
    now.toLocaleTimeString("id-ID", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: false
    });
}

setInterval(updateClock, 1000);
updateClock();

// Inisialisasi
updateDisplay();
message("SYSTEM READY. SELECT YOUR PARTNER.");
