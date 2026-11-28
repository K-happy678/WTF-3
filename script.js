var bankName = "Secure Bank Ltd.";
let accountType = "Savings Account";
const minimumBalance = 1000;

let balance = 10000;

function showScope() {
    var a = "Function Scope";
    let b = "Block Scope";

    if (true) {
        let c = "Block Variable";
        console.log(c);
    }

    console.log(a, b, bankName, accountType);
}

showScope();


function checkEligibility() {
    let income = Number(document.getElementById("income").value);
    let emi = Number(document.getElementById("existingEMI").value);
    let result = document.getElementById("loanResult");

    if (!Number.isFinite(income) || !Number.isFinite(emi) ||
        income <= 0 || emi < 0) {
        result.innerHTML = "Enter valid values";
    }
    else if (income >= 25000 && income - emi >= income * 0.5) {
        result.innerHTML = "You are eligible for a loan";
    }
    else {
        result.innerHTML = "You are not eligible for a loan";
    }
}



function calculateEMIAmount(P, R, T) {
    let r = R / (12 * 100);
    let n = T * 12;

    if (r === 0) {
        return P / n;
    }

    return P * r * Math.pow(1 + r, n) /
           (Math.pow(1 + r, n) - 1);
}

function calculateEMI() {
    let P = Number(document.getElementById("principal").value);
    let R = Number(document.getElementById("rate").value);
    let T = Number(document.getElementById("years").value);

    let result = document.getElementById("emiResult");

    if (!Number.isFinite(P) || !Number.isFinite(R) ||
        !Number.isFinite(T) || P <= 0 || R < 0 || T <= 0) {
        result.innerHTML = "Enter valid values";
        return;
    }

    let emi = calculateEMIAmount(P, R, T);

    result.innerHTML = "Monthly EMI: ₹" + emi;
}



function calculateSimpleInterest(P, R, T) {
    return (P * R * T) / 100;
}

function calculateCompoundInterest(P, R, T) {
    return P * Math.pow(1 + R / 100, T) - P;
}

function calculateInterest() {
    let P = Number(document.getElementById("amount").value);
    let R = Number(document.getElementById("interestRate").value);
    let T = Number(document.getElementById("time").value);

    let type = document.getElementById("interestType").value;
    let result = document.getElementById("interestResult");

    if (!Number.isFinite(P) || !Number.isFinite(R) ||
        !Number.isFinite(T) || P <= 0 || R < 0 || T < 0) {
        result.innerHTML = "Enter valid values";
        return;
    }

    let interest;

    switch (type) {
        case "simple":
            interest = calculateSimpleInterest(P, R, T);
            break;

        case "compound":
            interest = calculateCompoundInterest(P, R, T);
            break;
    }

    result.innerHTML =
        "Interest: ₹" + interest.toFixed(2) +
        "<br>Total Amount: ₹" + (P + interest).toFixed(2);
}


function deposit() {
    let amount = Number(document.getElementById("transactionAmount").value);
    let result = document.getElementById("balanceResult");

    if (!Number.isFinite(amount) || amount <= 0) {
        result.innerHTML = "Enter valid amount";
    }
    else {
        balance += amount;

        result.innerHTML = "Deposited: ₹" + amount +
            "<br>Balance: ₹" + balance;
    }
}


function withdraw() {
    let amount = Number(document.getElementById("transactionAmount").value);
    let result = document.getElementById("balanceResult");

    if (!Number.isFinite(amount) || amount <= 0) {
        result.innerHTML = "Enter valid amount";
    }
    else if (balance - amount >= minimumBalance) {
        balance -= amount;

        result.innerHTML = "Withdrawn: ₹" + amount +
            "<br>Balance: ₹" + balance;
    }
    else {
        result.innerHTML = "Insufficient Balance";
    }
}


function accountCategory() {
    if (balance >= 10000) {
        if (balance >= 50000) {
            return "Premium Account";
        }
        else {
            return "Regular Account";
        }
    }
    else {
        return "Basic Account";
    }
}

let status = balance >= minimumBalance ? "Active" : "Inactive";

console.log("Account Category: " + accountCategory());
console.log("Account Status: " + status);


for (let i = 1; i <= 3; i++) {
    console.log("Account Summary: " + i);
}


let i = 1;

while (i <= 3) {
    console.log("Transaction: " + i);
    i++;
}



let j = 1;

do {
    console.log("Banking Operation: " + j);
    j++;
} while (j <= 3);
