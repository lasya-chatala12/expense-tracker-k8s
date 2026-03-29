const API="http://localhost:5050";
async function addExpense(){
    const amount=document.getElementById("amount").value;
    const category=document.getElementById("category").value;

    await fetch(API + "/addExpense",{
        method:"POST",
        headers:{"Content-Type":"application/json"},
        body:JSON.stringify({amount,category})
    });
    loadExpenses();
}
async function loadExpenses(){
    const res=await fetch(API + "/getExpenses");
    const data=await res.json();
    const list=document.getElementById("list");
    list.innerHTML="";
    
    data.forEach((e, index) => {
    const li=document.createElement("li");
    li.innerHTML = `
    ${e.amount} - ${e.category}
    <button onclick="deleteExpense(${index})">Delete</button>
    `;
    list.appendChild(li);
});
}

async function deleteExpense(id){
  await fetch(API+"/deleteExpense/"+id,{
    method: "DELETE"
  });
  loadExpenses();
}