const form = document.getElementById("form");
const text = document.getElementById("text");
const amount = document.getElementById("amount");
const list = document.getElementById("list");

const balance = document.getElementById("balance");
const income = document.getElementById("income");
const expense = document.getElementById("expense");

let transactions = [];

function addTransactionToDOM(transaction) {

    const li = document.createElement("li");

    li.innerHTML =
        `${transaction.text} : ₹${transaction.amount}`;

    list.appendChild(li);
}

function updateValues() {

    const amounts =
        transactions.map(transaction => transaction.amount);

    const total =
        amounts.reduce((acc, item) => acc + item, 0);

    const incomeTotal =
        amounts
            .filter(item => item > 0)
            .reduce((acc, item) => acc + item, 0);

    const expenseTotal =
        amounts
            .filter(item => item < 0)
            .reduce((acc, item) => acc + item, 0);

    balance.innerText = `₹${total}`;
    income.innerText = `₹${incomeTotal}`;
    expense.innerText = `₹${Math.abs(expenseTotal)}`;
}

form.addEventListener("submit", function (event) {

    event.preventDefault();

    if (text.value === "" || amount.value === "") {
        alert("Please fill all fields");
        return;
    }

    const transaction = {
        text: text.value,
        amount: Number(amount.value)
    };

    transactions.push(transaction);

    addTransactionToDOM(transaction);

    updateValues();

    text.value = "";
    amount.value = "";
});