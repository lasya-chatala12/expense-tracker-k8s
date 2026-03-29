const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");

const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect("mongodb://mongo:27017/expensetracker")
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

const Expense = mongoose.model("Expense", {
    amount: Number,
    category: String
});

app.post("/addExpense", async (req, res) => {
    const newExpense = new Expense(req.body);
    await newExpense.save();
    res.send("Added");
});

app.get("/", async (req, res) => {
    res.sendFile(path.join(__dirname, "public/index.html"));
});

app.get("/getExpenses", async (req, res) => {
    const data = await Expense.find();
    res.json(data);
});

app.delete("/deleteExpense/:id", async (req, res) => {
    await Expense.findByIdAndDelete(req.params.id);
    res.send("Deleted");
});

app.listen(5050, () => {
    console.log("Server running on port 5050");
});

const path=require("path");

app.use(express.static(path.join(__dirname, "public")));