const API = "http://localhost:5050";

async function addExpense() {
    const amount = document.getElementById("amount").value;
    const category = document.getElementById("category").value;

    if (!amount || !category) {
        alert("Enter all fields");
        return;
    }

    await fetch(API + "/addExpense", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ amount, category })
    });

    document.getElementById("amount").value = "";
    document.getElementById("category").value = "";

    loadExpenses();
}

async function loadExpenses() {
    const res = await fetch(API + "/getExpenses");
    const data = await res.json();

    const list = document.getElementById("list");
    const totalDisplay = document.getElementById("total");

    list.innerHTML = "";

    let total = 0;

    data.forEach((e, index) => {
        total += Number(e.amount);

        const li = document.createElement("li");
        li.innerHTML = `
            ${e.amount} - ${e.category}
            <button onclick="deleteExpense('${e._id}')">X</button>
        `;
        list.appendChild(li);
    });

    totalDisplay.innerText = total;
}

async function deleteExpense(id) {
    await fetch(API+"/deleteExpense/"+id,{
        method: "DELETE"
    });
    loadExpenses();
}

loadExpenses();