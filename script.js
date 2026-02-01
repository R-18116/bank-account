
let balance = 1000;


function deposit() {
    let amount = Number(document.getElementById("depositAmount").value);

    if (amount > 0) {
        balance = balance + amount; 
        updateBalance();
    } else {
        alert("Enter valid deposit amount");
    }
}


function withdraw() {
    let amount = Number(document.getElementById("withdrawAmount").value);

    if (amount > 0 && amount <= balance) {
        balance = balance - amount; 
        updateBalance();
    } else {
        alert("Invalid or insufficient balance");
    }
}


function updateBalance() {
    document.getElementById("balance").innerText = "Balance: ₹" + balance;
}
