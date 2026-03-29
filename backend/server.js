const express=require("express");
const cors=require("cors");

const app=express();
app.use(cors());
app.use(express.json());

let records = [];

app.post("/addExpense", (req, res) => {
  records.push(req.body);
  res.send("Added");
});

app.get("/getExpenses", (req, res) => {
  res.json(records);
});

app.listen(5050,()=>{
    console.log("Server is running on port 5050");
}
);
