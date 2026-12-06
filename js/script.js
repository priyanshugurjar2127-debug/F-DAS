"use strict";

const form = document.getElementById("transactionForm");

const totalElement = document.getElementById("totalTransactions");
const safeElement = document.getElementById("safeTransactions");
const fraudElement = document.getElementById("fraudTransactions");

const historyElement = document.getElementById("transactionHistory");
const resultElement = document.getElementById("result");

let total = 0;
let safe = 0;
let fraud = 0;
let transactionNumber = 1;

form.addEventListener("submit", function(event) {

event.preventDefault();

const amount = Number(document.getElementById("amount").value);
const frequency = Number(document.getElementById("frequency").value);
const location = document.getElementById("location").value;

if (!Number.isFinite(amount) || !Number.isFinite(frequency) ||
    amount <= 0 || frequency <= 0) {
    alert("Please enter valid transaction details.");
    return;
}

let risk = 0;

if (amount > 25000) {
    risk += 40;
}

if (frequency > 5) {
    risk += 30;
}

if (location === "unusual") {
    risk += 30;
}

const isFraud = risk >= 50;
const status = isFraud ? "Suspicious" : "Safe";

total++;

if (isFraud) {
    fraud++;
} else {
    safe++;
}

totalElement.textContent = total;
safeElement.textContent = safe;
fraudElement.textContent = fraud;

const transactionId = "TXN" + String(transactionNumber).padStart(4, "0");
transactionNumber++;

resultElement.classList.remove("hidden");

resultElement.innerHTML = `
    <h2 class="${isFraud ? "fraud" : "safe"}">
        ${status} Transaction
    </h2>
    <p>Transaction ID: ${transactionId}</p>
    <p>Risk Score: ${risk}/100</p>
    <p>${isFraud
        ? "Warning: Further verification is recommended."
        : "No major risk indicators detected."}
    </p>
`;

const row = document.createElement("tr");

const values = [
    transactionId,
    "₹" + amount.toLocaleString("en-IN"),
    risk + "/100",
    status
];

values.forEach(function(value, index) {
    const cell = document.createElement("td");
    cell.textContent = value;

    if (index === 3) {
        cell.className = isFraud ? "fraud" : "safe";
    }

    row.appendChild(cell);
});

historyElement.prepend(row);

form.reset();

});
