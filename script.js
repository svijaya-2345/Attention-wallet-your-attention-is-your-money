let tokens = parseInt(localStorage.getItem("tokens")) || 100;
let usage = {};

document.getElementById("kid").innerText =
  localStorage.getItem("kidName") || "Kid";

update();

function earn(amount) {
  tokens += amount;
  save();
}

function spend() {
  let cost = document.getElementById("app").value;
  let minutes = document.getElementById("minutes").value;

  if (minutes === "") return;

  let total = cost * minutes;

  if (tokens >= total) {
    tokens -= total;

    let appName =
      document.getElementById("app")
      .options[document.getElementById("app").selectedIndex].text;

    usage[appName] = (usage[appName] || 0) + total;
    showTopApp();
    save();
  } else {
    alert("❌ Not enough attention tokens!");
  }
}

function save() {
  localStorage.setItem("tokens", tokens);
  update();
}

function update() {
  document.getElementById("tokens").innerText = tokens;
}

function showTopApp() {
  let top = "";
  let max = 0;
  for (let app in usage) {
    if (usage[app] > max) {
      max = usage[app];
      top = app;
    }
  }
  document.getElementById("topApp").innerText = top;
}
