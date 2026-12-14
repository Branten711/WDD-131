let expenses = [
    {
        name: "car payment",
        amount: 100
    },
    {
        name: "phone bill",
        amount: 30
    },
    {
        name: "taxes",
        amount: 200
    },
    {
        name: "speeding ticket",
        amount: 75
    },
    {
        name: "Netflix subscription",
        amount: 20
    },
    {
        name: "rent",
        amount: 800
    },
    {
        name: "electric bill",
        amount: 85
    },
    {
        name: "water bill",
        amount: 45
    },
    {
        name: "internet bill",
        amount: 70
    },
    {
        name: "car insurance",
        amount: 140
    },
    {
        name: "gas",
        amount: 60
    },
    {
        name: "groceries",
        amount: 250
    },
    {
        name: "student loan payment",
        amount: 200
    },
    {
        name: "gym membership",
        amount: 35
    },
    {
        name: "medical bill",
        amount: 100
    }
];
let transactions = [];

let randomNumber = Math.floor(Math.random() * expenses.length) + 1;
let groceries = 20;
let balance = 1000;
let alive = true;

let info = document.querySelector("#info");
let message = document.querySelector('#message');
let work = document.querySelector("#work");
let grocery = document.querySelector('#groceries');

function updateDisplay () {
    info.innerHTML = `
    <h2>Balance: $${balance}</h2> 
    <h2>Groceries: ${groceries}/20</h2>
    `;
};

function dead() {

    let totalEarned = transactions.reduce((total, transaction) => {
        return total + transaction.amount;
    },0)

    info.innerHTML = `
        <h2> !!!!!You Died!!!!!</h2>
        <h2> Total Earned: $${totalEarned}</h2>
        `;
    work.style.display = "none"
    grocery.style.display = "none"
    alive = false;
    groceries = 0;

};

updateDisplay();

grocery.addEventListener("click", (e) => {
    if( alive === true && groceries <= 18) {
        groceries += 2;
        balance -= 100;
        updateDisplay();
    }
    
})

work.addEventListener("click", (e) => {
    if( alive === true) {
        balance += 20;
        transactions.push({
            name: "Work",
            amount: 20
        })
        updateDisplay();
        const money = document.createElement("span");
        money.textContent = "+$20";
        money.classList.add("money-pop");

        message.appendChild(money);

        setTimeout(() => {
            money.remove();
        }, 1000);

    }
    else {
        dead();
    }
})

setInterval(() => {
    if (groceries > 0 && balance > 0) {
        groceries -= 1;
        updateDisplay();
    }
    else {
        dead();
    }
}, 3000);

setInterval(() => {
    if (alive === true) {
        let number = Math.floor(Math.random() * expenses.length);
        balance -= expenses[number].amount;
        message.innerHTML = `
        <h3>${expenses[number].name}</h3>
        <h3>-$${expenses[number].amount}</h3> `;
        console.log(number);
    }
}, 3000);