require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const bookRoutes = require("./routes/bookRoutes");

const app = express();
app.use(express.json());


app.use(express.urlencoded({ extended: true }));


const connectDB = async () => {
  try {
    await mongoose.connect(process.env.DB_URL);
    console.log("DB Connected");
  } catch (error) {
    console.log(error);
  }
};

connectDB();

app.use("/api", bookRoutes);


app.listen(process.env.PORT || 3000, () =>
  console.log("Library Server Running")
);