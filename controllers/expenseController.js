const Expense = require("../models/Expense");

//ADD EXPENSE
exports.addExpense = async (req, res) => {
  try{
    const {amount, category, paymentMethod, description} = req.body;

    if(!amount || !category || !paymentMethod){
      return res.status(400).json({message: "Required Fie;ds are missing"});
    }

    const expense = new Expense({
      userId: req.userId, // cones from Middleware
      amount,
      category,
      paymentMethod,
      description
    });

    await expense.save();

    res.status(201).json({message: "Expense added successfully"});
  }catch(error){
    res.status(500).json({message: "Server error"});
  }

};

//GET USER EXPENSES
exports.getExpenses = async (req, res) => {
  try{
    const expenses = await Expense.find({userId: req.userId}).sort({date: -1});
    res.json(expenses);
  }catch (error){
    res.status(500).json({message: "Server Error"})
  }
};