let balance = Number(localStorage.getItem("zaadBalance"));
if (!localStorage.getItem("zaadBalance")) balance = 100;
let history = JSON.parse(localStorage.getItem("zaadHistory") || "[]");

function save() {
  localStorage.setItem("zaadBalance", balance);
  localStorage.setItem("zaadHistory", JSON.stringify(history));
}

function show(id) {
  ["menu", "balance", "send", "other"].forEach(p =>
    document.getElementById(p).style.display = "none");
  document.getElementById(id).style.display = "block";
  document.getElementById("msg").textContent = "";

  if (id === "balance")
    document.getElementById("bal").textContent = "Haraagaaga: $" + balance;
  if (id === "other")
    document.getElementById("history").innerHTML =
      history.map(h => "<li>" + h + "</li>").join("");
}

function sendMoney() {
  const phone = document.getElementById("phone").value;
  const amount = Number(document.getElementById("amount").value);
  const msg = document.getElementById("msg");

  if (phone.length < 7) { msg.textContent = "Lambarka sax ma aha"; return; }
  if (amount <= 0)      { msg.textContent = "Qaddarka sax ma aha"; return; }
  if (amount > balance) { msg.textContent = "Haraagaagu ma filna"; return; }

  balance = balance - amount;
  history.unshift("Direy $" + amount + " ka: " + phone);
  save();
  msg.textContent = "Waa la diray $" + amount + " " + phone;
}

show("menu");