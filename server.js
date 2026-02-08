const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const contactRoutes= require("./routes/contactRoutes.js")

const connectDb = require("./config/db")

dotenv.config()
const app = express();
app.use(cors());
app.use(express.json())
app.use("/api", contactRoutes);
connectDb()

app.get("/", (req, res) => {
  res.send("API Running...");
});

app.listen(process.env.PORT || 5000, () => {
  console.log("Server started");
});