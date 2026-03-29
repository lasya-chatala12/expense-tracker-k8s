const mongoose=require("mongoose");
mongoose.connect("mongodb://127.0.0.1:27017/expensetracker")
  .then(()=>console.log("MongoDB Connected"))
  .catch(err=>console.log(err));
const expenseSchema=new mongoose.Schema({
  amount:Number,
  category:String
});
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

app.delete("/deleteExpense/:id",async (req, res)=>{
  await Expense.findByIdAndDelete(req.params.id);
  res.send("Deleted");
});

app.listen(5050,()=>{
    console.log("Server is running on port 5050");
}
);
