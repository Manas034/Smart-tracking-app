
const express = require("express");
const app = express();

app.use(express.json());

app.get("/", (req, res) => {
  res.send("Server is running");
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});




const mongoose = require('mongoose');
require('dotenv').config();

mongoose.connect(process.env.MONGO_URI, )
.then(() => console.log("Connected to MongoDB"))
.catch(err => console.log(err));

app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/expenses",require("./routes/expenseRoutes"));